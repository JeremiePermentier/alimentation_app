import { avoidedIn, avoids } from './avoid';
import { boxedLunch, boxOf } from './cuisine';
import { addDays } from './dates';
import { findFood, FOODS, usualGrams } from './foods';
import { ideas, mealAim, type Aim } from './ideas';
import { dayEntries, total } from './nutrition';
import { foodsIn, inStock, isBasic, stockCheck } from './pantry';
import { allRecipes, recipeEntry, toIngredient } from './recipes';
import { inSeason, monthOf, offSeason } from './season';
import type { AppState, Entry, Food, MealId, Recipe } from './types';

const CODE = new Map(FOODS.map((f) => [f.id, f.code]));

export type Part = 'starter' | 'main' | 'dessert';
export interface Course {
  id: string;
  name: string;
  kcal: number;
  protein: number;
  /** Fruits et légumes, en grammes. */
  greens: number;
  entries: Entry[];
  recipe?: Recipe;
  servings?: number;
  /** Ce qui n'est pas en réserve ; vide si on ne suit pas les réserves. */
  missing: string[];
  /** Défaut propre à ce choix : achats, sucre ajouté, déjà mangé hier. */
  cost: number;
}
export type Courses = Record<Part, Course[]> & { aim: Aim };
export interface Menu { starter: Course | null; main: Course | null; dessert: Course | null; kcal: number; protein: number; greens: number }

/** La moitié des cinq portions de 80 g recommandées par jour. */
export const GREENS = 200;
/** Part des calories du repas laissée au plat, le reste allant à l'entrée et au dessert. */
const MAIN_SHARE = 0.7;
const MAINS = 24;

const RAW = ['carotte-crue', 'betterave-cuite', 'endive', 'tomates-cerises', 'concombre', 'radis'];
const DESSERTS = ['yaourt-nature', 'skyr-nature', 'fromage-blanc-0', 'petit-suisse', 'pomme', 'poire', 'banane', 'orange', 'clementine', 'kiwi', 'raisin', 'peche', 'abricot', 'fraises', 'compote-sans-sucre-ajoute'];

/** Fruits à manger tels quels ; ni avocat, ni citron, ni olives, ni jus, ni conserves. */
const FRUIT = /^13(?!004|009|032|033|047|051|067|080|125|131|147|15|16|17[0-4]|18[2-46]|406|4[12]|7)\d{3}$/;
/** Yaourts, fromages blancs, petits-suisses et desserts lactés ou au soja ; ni ricotta, ni mascarpone, ni mozzarella. */
const DAIRY = /^(19(50[18]|5[3-57]\d|58(?![45])\d|59(?![01])\d|6\d\d|7\d\d|86[02]|882|852)|20911|2092[1-35-9])$/;
/** Légumes et fruits ; ni pommes de terre, ni légumes secs, ni maïs, ni soja, ni algues, ni olives. */
const isGreen = (code: string) => (/^20\d{3}$/.test(code) && (code === '20584' || !/^20(5\d\d|9\d\d|066|049|108|233|35[0-9]|360)$/.test(code))) || code === '13004' || FRUIT.test(code);
const DRIED = /^13(001|011|013|042|046|089|111|118|178|183|523|623|996)$/;

export function greensOf(state: AppState, entries: Entry[]): number {
  return entries.flatMap((e) => foodsIn(state, e)).reduce((n, f) => {
    const food = findFood(state, f.foodId);
    const code = (food?.like ? findFood(state, food.like) : food)?.code ?? '';
    return n + (isGreen(code) && !DRIED.test(code) ? f.grams : 0);
  }, 0);
}

/** Tout ce qui peut entrer dans le menu d'un repas, avec ce qui manque dans les réserves. */
export function coursesFor(state: AppState, key: string, meal: MealId, now: Date): Courses {
  const aim = mealAim(state, key, meal, now);
  const check = state.pantry.length ? stockCheck(state) : null;
  const { people } = state.shopping;
  const missingOf = (entries: Entry[]) => (check ? check(entries.flatMap((e) => foodsIn(state, e)).map((f) => ({ ...f, grams: f.grams * people }))).missing : []);
  const before = new Set([1, 2].flatMap((i) => dayEntries(state.days[addDays(key, -i)])).map((e) => e.foodId));
  const boxed = boxedLunch(state, key, meal);
  const course = (id: string, name: string, entries: Entry[], extra: Partial<Course> = {}): Course => {
    const n = total(entries);
    const missing = missingOf(entries);
    return { id, name, entries, kcal: n.kcal, protein: n.protein, greens: greensOf(state, entries), missing, cost: (missing.length ? 0.3 + 0.05 * missing.length : 0) + (before.has(id) ? 0.2 : 0), ...extra };
  };
  const simple = (f: Food, grams = usualGrams(state, f, meal), name = f.name) => course(f.id, name, [toIngredient(f, grams, f.id)]);

  const part: Aim = { kcal: aim.kcal * MAIN_SHARE, protein: aim.protein * 0.8 };
  // Déjà classés : saison, style et réserves. On garde cet ordre, un peu.
  const main = ideas(state, key, meal, now, 'all', !!check, part).slice(0, MAINS).map((i, rank) => {
    const missing = i.missing ?? [];
    return course(i.id, i.name, i.entries, { recipe: i.recipe, servings: i.servings, missing, cost: rank * 0.03 + (missing.length ? 1 + 0.1 * missing.length : 0) });
  });

  const no = avoids(state);
  const avoided = avoidedIn(state);
  const good = (f: Food | undefined): f is Food => !!f && !no(f.id) && inSeason(f.code ?? '', monthOf(key));
  const starter = [
    ...allRecipes(state).filter((r) => r.starter && !avoided(r).length && !offSeason(state, r, key).length && (!boxed || boxOf(r))).map((recipe) => course(recipe.id, recipe.name, [recipeEntry(recipe, 1, recipe.id)], { recipe, servings: 1 })),
    ...RAW.map((id) => findFood(state, id)).filter(good).map((f) => simple(f)),
  ];

  // Les yaourts et les fruits du frigo d'abord, sous le nom qu'on leur a donné.
  const home = state.pantry.filter((s) => inStock(s) > 0).flatMap((s): Course[] => {
    const code = findFood(state, s.as ?? s.foodId)?.code ?? '';
    const food = findFood(state, s.foodId);
    if (!food || no(food.id) || (food.id !== 'skyr-nature' && !FRUIT.test(code) && !DAIRY.test(code))) return [];
    const grams = s.pack <= 200 ? s.pack : usualGrams(state, food, meal);
    const c = simple(food, grams, s.name);
    // Un dessert très sucré, autre qu'un fruit : possible, mais après les autres.
    return [{ ...c, cost: c.cost + (!FRUIT.test(code) && ((food.sugars ?? 0) * grams) / 100 > 12 ? 0.25 : 0) }];
  });
  const have = new Set(home.map((c) => c.id));
  const dessert = [...home, ...DESSERTS.map((id) => findFood(state, id)).filter(good).filter((f) => !have.has(f.id)).map((f) => simple(f))];
  return { starter, main, dessert, aim };
}

/** Ce que l'utilisateur a fixé : un choix, « sans », ou rien. */
export type Kept = Partial<Record<Part, string | null>>;

/**
 * Le meilleur menu : proche des calories du repas, assez de protéines, de fruits et de légumes,
 * sans remettre dans l'entrée ce qui est déjà dans le plat. `skip` : déjà vus ; `need` : cette partie ne peut pas rester vide.
 */
export function compose({ starter, main, dessert, aim }: Courses, kept: Kept = {}, skip: ReadonlySet<string> = new Set(), need: Part = 'main'): Menu {
  const options = (part: Part, list: Course[]): (Course | null)[] => {
    if (kept[part] === null) return [null];
    const fixed = list.find((c) => c.id === kept[part]);
    if (fixed) return [fixed];
    const left = list.filter((c) => !skip.has(c.id));
    const open = left.length ? left : list;
    return (part === 'main' || part === need) && open.length ? open : [...open, null];
  };
  const foods = new Map([...starter, ...main].map((c) => [c.id, new Set((c.recipe?.ingredients ?? c.entries).filter((i) => !isBasic(CODE.get(i.foodId))).map((i) => i.foodId))]));
  const shared = (a: Course | null, b: Course | null) => (a && b ? [...foods.get(a.id)!].filter((id) => foods.get(b.id)!.has(id)).length : 0);
  let best: { menu: Menu; score: number } | null = null;
  const desserts = options('dessert', dessert);
  const starters = options('starter', starter);
  for (const m of options('main', main)) for (const s of starters) {
    const same = shared(s, m) * 0.15;
    for (const d of desserts) {
      const parts = [s, m, d].filter((c): c is Course => !!c);
      const kcal = parts.reduce((n, c) => n + c.kcal, 0);
      const protein = parts.reduce((n, c) => n + c.protein, 0);
      const greens = parts.reduce((n, c) => n + c.greens, 0);
      const gap = Math.abs(kcal - aim.kcal) / Math.max(1, aim.kcal);
      const score = 2 * gap + (kcal > aim.kcal * 1.1 ? 1 : 0) + (aim.protein ? Math.max(0, aim.protein - protein) / aim.protein : 0)
        + Math.max(0, GREENS - greens) / GREENS + same + parts.reduce((n, c) => n + c.cost, 0) + (s ? 0 : 0.2) + (d ? 0 : 0.3);
      if (!best || score < best.score) best = { score, menu: { starter: s, main: m, dessert: d, kcal, protein, greens } };
    }
  }
  return best!.menu;
}
