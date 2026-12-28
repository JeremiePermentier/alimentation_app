import { findFood, normalize } from './foods';
import { addDays } from './dates';
import { recipeSuits } from './ideas';
import { available, CLOSE, isBasic, staples, stockLeft, stocksFor, take, type Shelf, type Stock } from './pantry';
import { afterPlan, plannedFor } from './plan';
import { avoidedIn } from './avoid';
import { allRecipes } from './recipes';
import { offSeason } from './season';
import type { AppState, MealId, Recipe, StockItem, Week } from './types';

/** Durées proposées pour les courses, en jours. */
export const PERIODS = [7, 14, 30] as const;
export const DEFAULT_PERIOD = 30;
export const periodOf = (state: AppState) => state.shopping.days ?? DEFAULT_PERIOD;

/** Pour varier sans tout acheter : plats différents à pouvoir faire, et nouveaux produits proposés au plus. */
const goals = (days: number): { meals: MealId[]; dishes: number; max: number }[] => {
  const k = days <= 7 ? 0 : days <= 14 ? 1 : 2;
  return [
    { meals: ['lunch', 'dinner'], dishes: [6, 10, 20][k], max: [10, 14, 24][k] },
    { meals: ['breakfast'], dishes: [3, 4, 6][k], max: [4, 5, 8][k] },
  ];
};
/** Refaire un plat coûte autant que d'acheter un produit de plus : les réserves d'abord, sans manger toujours pareil. */
const REPEAT_COST = 1;
/** Au-delà, les réserves suffisent : inutile de retourner aux courses pour un ou deux repas. */
const COVERED = 0.8;
/** Un produit frais se garde moins bien : à service égal, on préfère le placard. */
const FRESH_COST = 2;
export interface StockUp {
  /** Aliment à ranger en réserve. */
  foodId: string;
  name: string;
  pack: number;
  packs: number;
  shelf: Shelf;
  /** Plats de la période qui s'en servent. */
  dishes: string[];
}

type Product = Pick<StockUp, 'foodId' | 'name' | 'pack'> & { cost: number };
interface Dish { recipe: Recipe; lacks: Map<string, number> }


/** Repas préparés à la maison sur 7 jours, gamelles comprises. */
export const weekOf = (state: AppState): Week => state.shopping.week ?? { breakfast: 7, lunch: 7, dinner: 7 };
/** Ce que ces repas font sur la période. */
export const overPeriod = (state: AppState, perWeek: number) => Math.round((perWeek * periodOf(state)) / 7);

/** Repas à la maison, sur la période, qui ne sont ni prévus ni déjà notés. */
export function openMeals(state: AppState, today: string, meals: MealId[]): number {
  const days = periodOf(state);
  const taken = Array.from({ length: days }, (_, i) => addDays(today, i))
    .reduce((n, date) => n + meals.filter((m) => plannedFor(state, date, m).length || state.days[date]?.meals[m].length).length, 0);
  const week = weekOf(state);
  return Math.max(0, overPeriod(state, meals.reduce((n, m) => n + (m === 'snacks' ? 0 : week[m]), 0)) - taken);
}

/**
 * Ce qu'il faut acheter pour cuisiner toute la période : d'abord quels produits, pour ouvrir assez de plats complets,
 * puis combien, en déroulant les repas un par un sur les réserves. Les menus prévus et les réserves à racheter sont comptés comme faits.
 */
export function stockUp(state: AppState, today: string): StockUp[] {
  // Sans réserves suivies, on ne sait pas ce qui manque.
  if (!state.pantry.length) return [];
  const home = afterPlan(state, today);
  // Les produits courants, vus comme des réserves pour profiter des mêmes équivalences.
  const shop: AppState = { ...state, pantry: staples(state).map(({ food, name, pack }): StockItem => ({ id: food.id, foodId: food.id, name, pack, grams: 0, min: 0, since: '' })) };
  const shelves = new Map(staples(state).map((s) => [s.food.id, s.shelf]));
  const products = new Map<string, Product>();
  const asked = new Set(state.shopping.extras.map((x) => normalize(x.name)));

  const productFor = (foodId: string) => {
    // Un produit déjà suivi garde son nom et son paquet.
    const own = stocksFor(home, foodId).find((s) => !s.item.auto);
    const found = own ?? stocksFor(shop, foodId)[0];
    if (!found) return null;
    const { item, factor } = found;
    if (!products.has(item.foodId)) products.set(item.foodId, { foodId: item.foodId, name: item.name, pack: item.pack, cost: shelves.get(item.foodId) === 'fresh' ? FRESH_COST : 1 });
    return { id: item.foodId, factor };
  };
  /** Ce qui manque pour un plat, en grammes de produit à acheter ; null si un ingrédient n'est pas un produit courant. */
  const lacks = (recipe: Recipe): Map<string, number> | null => {
    const left = stockLeft(home);
    const result = new Map<string, number>();
    for (const i of recipe.ingredients) {
      const stocks = stocksFor(home, i.foodId);
      if (!stocks.length && isBasic(findFood(state, i.foodId)?.code)) continue;
      const need = ((i.grams * state.shopping.people) / recipe.servings) * CLOSE;
      const have = stocks.length ? available(left, stocks) : 0;
      if (have) take(left, stocks, Math.min(need, have));
      if (have && have >= need) continue;
      const product = productFor(i.foodId);
      if (!product) return null;
      result.set(product.id, (result.get(product.id) ?? 0) + (need - have) * product.factor);
    }
    return result;
  };

  // On ne fait jamais acheter un aliment écarté, même pour ses propres recettes.
  const avoided = avoidedIn(state);
  const recipes = allRecipes(state).filter((r) => !avoided(r).length);
  const bought = new Set<string>();
  // Hors saison, un plat ne sert que s'il se fait sans rien acheter.
  const off = new Set(recipes.filter((r) => offSeason(state, r, today, 1).length));
  const menus: { slots: number; goal: number; dishes: Recipe[] }[] = [];
  for (const { meals, dishes, max } of goals(periodOf(state))) {
    const all = recipes.filter((r) => r.ingredients.length && meals.some((m) => recipeSuits(r, m)))
      .flatMap((recipe): Dish[] => { const l = lacks(recipe); return l && !(l.size && off.has(recipe)) ? [{ recipe, lacks: l }] : []; });
    const possible = (d: Dish) => [...d.lacks.keys()].every((id) => bought.has(id));
    /** 1 pour un plat complet, un peu moins à chaque ingrédient qui manque encore : un produit utile partout passe devant. */
    const progress = (d: Dish, extra?: Dish) => 1 / (1 + [...d.lacks.keys()].filter((id) => !bought.has(id) && !extra?.lacks.has(id)).length) ** 2;
    const start = bought.size;
    for (;;) {
      if (all.filter((d) => possible(d)).length >= dishes) break;
      const waiting = all.filter((d) => !possible(d));
      // L'achat groupé qui ouvre le plus de plats pour ce qu'il demande.
      let best: { dish: Dish; value: number } | null = null;
      for (const dish of waiting) {
        const added = [...dish.lacks.keys()].filter((id) => !bought.has(id));
        if (bought.size - start + added.length > max) continue;
        const value = waiting.reduce((n, d) => n + progress(d, dish) - progress(d), 0) / added.reduce((n, id) => n + products.get(id)!.cost, 0);
        if (!best || value > best.value) best = { dish, value };
      }
      if (!best) break;
      for (const id of best.dish.lacks.keys()) bought.add(id);
    }
    menus.push({ slots: openMeals(state, today, meals), goal: dishes, dishes: all.filter(possible).map((d) => d.recipe) });
  }

  // Les réserves, avec une place vide pour chaque produit à acheter.
  const have = new Set(home.pantry.map((x) => x.foodId));
  const kitchen: AppState = { ...home, pantry: [...home.pantry, ...[...products.values()].filter((x) => !have.has(x.foodId)).map(({ foodId, name, pack }) => ({ id: foodId, foodId, name, pack, grams: 0, min: 0, since: '', auto: true as const }))] };
  const place = new Map(kitchen.pantry.map((x) => [x.foodId, x.id]));
  const lines = new Map<string, { stocks: Stock[]; product: ReturnType<typeof productFor> }>();
  const line = (foodId: string) => {
    if (!lines.has(foodId)) lines.set(foodId, { stocks: stocksFor(kitchen, foodId), product: productFor(foodId) });
    return lines.get(foodId)!;
  };
  let left = stockLeft(kitchen);
  /** Cuisine un plat : ce qui reste ensuite, et les paquets à acheter pour y arriver. */
  const cook = (recipe: Recipe) => {
    const after = new Map(left);
    const packs = new Map<string, number>();
    const used = new Set<string>();
    for (const i of recipe.ingredients) {
      const { stocks, product } = line(i.foodId);
      if (!stocks.length) continue;
      const need = (i.grams * state.shopping.people) / recipe.servings;
      const there = available(after, stocks);
      if (there < need * CLOSE) {
        if (!product || off.has(recipe) || !(bought.has(product.id) || have.has(product.id))) return null;
        const { pack } = products.get(product.id)!;
        const n = Math.ceil(((need - there) * product.factor) / pack - 1e-6);
        packs.set(product.id, (packs.get(product.id) ?? 0) + n);
        const id = place.get(product.id)!;
        after.set(id, after.get(id)! + n * pack);
      }
      if (product) used.add(product.id);
      take(after, stocks, Math.min(need, available(after, stocks)));
    }
    return { after, packs, used };
  };
  /** Déroule les repas : le plat le moins répété et qui demande le moins d'achats, à chaque fois. */
  const serve = (menu: (typeof menus)[number], shopping: boolean) => {
    const times = new Map<Recipe, number>();
    const cooked: { recipe: Recipe; packs: Map<string, number>; used: Set<string> }[] = [];
    while (cooked.length < menu.slots) {
      let best: { recipe: Recipe; score: number; result: NonNullable<ReturnType<typeof cook>> } | null = null;
      for (const recipe of menu.dishes) {
        const result = cook(recipe);
        if (!result || (!shopping && result.packs.size)) continue;
        const score = (times.get(recipe) ?? 0) * REPEAT_COST + [...result.packs.keys()].reduce((n, id) => n + products.get(id)!.cost, 0);
        if (!best || score < best.score) best = { recipe, score, result };
      }
      if (!best) break;
      left = best.result.after;
      times.set(best.recipe, (times.get(best.recipe) ?? 0) + 1);
      cooked.push({ recipe: best.recipe, ...best.result });
    }
    return { cooked, variety: times.size };
  };
  // Le partage dépend de qui se sert d'abord : on essaie dans les deux sens.
  const enough = [menus, [...menus].reverse()].some((order) => {
    left = stockLeft(kitchen);
    return order.every((menu) => {
      const { cooked, variety } = serve(menu, false);
      return cooked.length >= menu.slots * COVERED && variety >= Math.min(menu.slots, menu.goal) / 2;
    });
  });
  if (enough) return [];
  left = stockLeft(kitchen);
  const total = new Map<string, number>();
  const dishes = new Map<string, Set<string>>();
  for (const { recipe, packs, used } of menus.flatMap((menu) => serve(menu, true).cooked)) {
    for (const [id, n] of packs) total.set(id, (total.get(id) ?? 0) + n);
    for (const id of used) dishes.set(id, (dishes.get(id) ?? new Set()).add(recipe.name));
  }
  return [...total].map(([id, packs]): StockUp => {
    const { foodId, name, pack } = products.get(id)!;
    return { foodId, name, pack, packs, shelf: shelves.get(id) ?? 'dry', dishes: [...dishes.get(id)!] };
  }).filter((s) => !asked.has(normalize(s.name)));
}

/** Range l'achat en réserve, ou l'en retire. Une fois fini, il n'est racheté que s'il sert encore. */
export function buy(state: AppState, s: StockUp, today: string, undo = false): AppState {
  const grams = s.packs * s.pack;
  const old = state.pantry.find((x) => x.foodId === s.foodId);
  if (old) return { ...state, pantry: state.pantry.map((x) => (x === old ? { ...x, grams: undo ? x.grams - grams : Math.max(0, x.grams) + grams } : x)) };
  if (undo) return state;
  return { ...state, pantry: [...state.pantry, { id: `achat-${s.foodId}`, foodId: s.foodId, name: s.name, grams, pack: s.pack, min: 0, since: today, auto: true }] };
}
