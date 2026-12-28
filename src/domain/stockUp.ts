import { findFood, normalize } from './foods';
import { recipeSuits } from './ideas';
import { available, CLOSE, isBasic, STAPLES, stockLeft, stocksFor, take } from './pantry';
import { afterPlan } from './plan';
import { allRecipes } from './recipes';
import type { AppState, MealId, Recipe, StockItem } from './types';

/** De quoi varier jusqu'aux prochaines grandes courses : plats différents à pouvoir faire, et achats proposés au plus. */
const GOALS: { meal: MealId; dishes: number; max: number }[] = [
  { meal: 'dinner', dishes: 8, max: 8 },
  { meal: 'breakfast', dishes: 3, max: 3 },
];
/** Un produit frais se garde moins bien : à service égal, on préfère le placard. */
const FRESH_COST = 2;
/** On prévoit une part et demie, le plus que proposent les menus. */
const LARGE = 1.5;

export interface StockUp {
  /** Aliment à ranger en réserve. */
  foodId: string;
  name: string;
  pack: number;
  packs: number;
  /** Plats que ces achats rendent possibles et qui s'en servent. */
  dishes: string[];
}

type Product = Pick<StockUp, 'foodId' | 'name' | 'pack'> & { cost: number };
interface Dish { recipe: Recipe; lacks: Map<string, number> }

/** Les produits courants, vus comme des réserves pour profiter des mêmes équivalences. */
const SHOP: StockItem[] = STAPLES.map(({ food, name, pack }) => ({ id: food.id, foodId: food.id, name, pack, grams: 0, min: 0, since: '' }));
const FRESH = new Set(STAPLES.filter((s) => s.fresh).map((s) => s.food.id));

/**
 * Quand les réserves permettent trop peu de plats, ce qu'il vaut mieux acheter. Chaque achat sert à au moins un plat complet.
 * Les menus prévus et les réserves à racheter sont comptés comme faits.
 */
export function stockUp(state: AppState, today: string): StockUp[] {
  // Sans réserves suivies, on ne sait pas ce qui manque.
  if (!state.pantry.length) return [];
  const home = afterPlan(state, today);
  const shop = { ...state, pantry: SHOP };
  const products = new Map<string, Product>();
  const asked = new Set(state.shopping.extras.map((x) => normalize(x.name)));

  const productFor = (foodId: string) => {
    // Un produit déjà suivi garde son nom et son paquet.
    const own = stocksFor(home, foodId).find((s) => !s.item.auto);
    const found = own ?? stocksFor(shop, foodId)[0];
    if (!found) return null;
    const { item, factor } = found;
    if (!products.has(item.foodId)) products.set(item.foodId, { foodId: item.foodId, name: item.name, pack: item.pack, cost: FRESH.has(item.foodId) ? FRESH_COST : 1 });
    return { id: item.foodId, factor };
  };
  /** Ce qui manque pour un plat, en grammes de produit à acheter ; null si un ingrédient n'est pas un produit courant. */
  const lacks = (recipe: Recipe, servings: number): Map<string, number> | null => {
    const left = stockLeft(home);
    const result = new Map<string, number>();
    for (const i of recipe.ingredients) {
      const stocks = stocksFor(home, i.foodId);
      if (!stocks.length && isBasic(findFood(state, i.foodId)?.code)) continue;
      const need = ((i.grams * servings * state.shopping.people) / recipe.servings) * CLOSE;
      const have = stocks.length ? available(left, stocks) : 0;
      if (have) take(left, stocks, Math.min(need, have));
      if (have && have >= need) continue;
      const product = productFor(i.foodId);
      if (!product) return null;
      result.set(product.id, (result.get(product.id) ?? 0) + (need - have) * product.factor);
    }
    return result;
  };

  const bought = new Set<string>();
  const unlocked: Recipe[] = [];
  for (const { meal, dishes, max } of GOALS) {
    const all = allRecipes(state).filter((r) => r.ingredients.length && recipeSuits(r, meal))
      .flatMap((recipe): Dish[] => { const l = lacks(recipe, 1); return l ? [{ recipe, lacks: l }] : []; });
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
    unlocked.push(...all.filter((d) => d.lacks.size && possible(d)).map((d) => d.recipe));
  }

  // De quoi faire chacun de ces plats une fois, et n'importe lequel en grande part.
  const uses = new Map([...bought].map((id) => [id, { large: 0, sum: 0, dishes: [] as string[] }]));
  for (const recipe of unlocked) {
    const once = lacks(recipe, 1)!;
    for (const [id, grams] of lacks(recipe, LARGE)!) {
      const use = uses.get(id);
      if (!use) continue;
      use.large = Math.max(use.large, grams);
      use.sum += once.get(id) ?? 0;
      if (once.has(id)) use.dishes.push(recipe.name);
    }
  }
  return [...uses].map(([id, { large, sum, dishes }]): StockUp => {
    const { foodId, name, pack } = products.get(id)!;
    return { foodId, name, pack, packs: Math.max(1, Math.ceil(Math.max(large, sum) / pack - 1e-6)), dishes };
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
