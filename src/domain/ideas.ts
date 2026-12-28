import { avoidedIn, avoids } from './avoid';
import { alternate, boxedLunch, boxOf, cuisineOf, type Cuisine } from './cuisine';
import { addDays } from './dates';
import { findFood, usualGrams } from './foods';
import { dayEntries, dayTarget, scale, total } from './nutrition';
import { foodsIn, stockCheck } from './pantry';
import { mealShare } from './protein';
import { allRecipes, matchesFilter, perServing, recipeEntry } from './recipes';
import { inSeason, monthOf, offSeason } from './season';
import { kcalLeft } from './shares';
import type { AppState, Entry, Food, MealId, Recipe } from './types';

export type IdeaFilter = 'all' | 'quick' | 'vegetarian' | 'hand' | Cuisine;
export interface Idea {
  id: string;
  name: string;
  kcal: number;
  protein: number;
  /** À copier dans le journal. */
  entries: Entry[];
  recipe?: Recipe;
  servings?: number;
  /** Ce qui n'est pas en réserve ; absent si on ne regarde pas les réserves. */
  missing?: string[];
}
export interface Aim { kcal: number; protein: number }

/** En dessous, le budget est presque atteint : on propose du léger plutôt que rien. */
const LIGHT = 150;
const OVER = 1.15;
/** Part et défaut de confort : une part entière est préférée. */
const SERVINGS = [[1, 0], [1.5, 0.1], [0.5, 0.25], [2, 0.25]] as const;

/** Ce que ce repas peut encore apporter, d'après ce qui reste pour la journée. */
export function mealAim(state: AppState, key: string, meal: MealId, now: Date): Aim {
  const day = state.days[key];
  const here = total(day?.meals[meal] ?? []);
  const all = total(dayEntries(day));
  const target = dayTarget(state, key, now.getFullYear());
  const share = mealShare(state, key, meal, now);
  return { kcal: kcalLeft(state, key, meal, now), protein: Math.max(0, (target.protein - all.protein + here.protein) * share - here.protein) };
}

function suits(meal: MealId, kind: MealId): boolean {
  const main = (m: MealId) => m === 'lunch' || m === 'dinner';
  return meal === kind || (main(meal) && main(kind));
}

/** Les recettes du catalogue ont leur moment, celles du matin et les desserts allant aussi en collation ; celles de l'utilisateur vont partout. */
export const recipeSuits = (r: Recipe, meal: MealId) =>
  !!r.custom || (meal === 'snacks' ? !!r.snack || !!r.breakfast || !!r.dessert : meal === 'breakfast' ? !!r.breakfast : !r.breakfast && !r.snack && !r.dessert && !r.starter);

/** Au-delà de tout écart de calories : un plat réalisable passe toujours devant. */
const TO_BUY = 10;
/** Hors saison, un plat passe après les autres, sauf si tout est déjà à la maison. */
const OFF_SEASON = 5;

/**
 * Idées de la plus à la moins adaptée : calories proches, protéines suffisantes, et du changement.
 * `aim` : pour ne remplir qu'une partie du repas. Avec `pantry`, ce qui se prépare avec les réserves passe devant, puis ce qui demande le moins d'achats.
 */
export function ideas(state: AppState, key: string, meal: MealId, now: Date, filter: IdeaFilter = 'all', pantry = false, aim: Aim = mealAim(state, key, meal, now)): Idea[] {
  const check = pantry ? stockCheck(state) : null;
  const { people } = state.shopping;
  const shop = (c: { missing: string[]; used: number } | undefined) => (c?.missing.length ? TO_BUY + (2 * c.missing.length) / (c.missing.length + c.used) : 0);
  const light = aim.kcal < LIGHT;
  const main = meal === 'lunch' || meal === 'dinner';
  const recent = new Set([0, 1, 2].flatMap((i) => dayEntries(state.days[addDays(key, -i)])).map((e) => e.foodId));
  const scored: { idea: Idea; score: number }[] = [];
  const score = (kcal: number, protein: number) =>
    light ? kcal / 100 : Math.abs(kcal - aim.kcal) / aim.kcal + (aim.protein ? Math.max(0, aim.protein - protein) / aim.protein : 0);
  const fits = (kcal: number) => (light ? kcal <= 350 : kcal <= aim.kcal * OVER);

  const avoided = avoidedIn(state);
  const boxed = boxedLunch(state, key, meal);
  for (const recipe of allRecipes(state)) {
    if (!recipe.custom && (avoided(recipe).length || (boxed && !boxOf(recipe)))) continue;
    if (!recipeSuits(recipe, meal) || !matchesFilter(recipe, filter)) continue;
    const one = perServing(recipe);
    let best: { idea: Idea; score: number } | null = null;
    const off = offSeason(state, recipe, key).length > 0;
    for (const [servings, cost] of SERVINGS) {
      const kcal = one.kcal * servings;
      if (!fits(kcal) || (light && (servings > 1 || (main && servings < 1)))) continue;
      const stock = check?.(recipe.ingredients.map((i) => ({ ...i, grams: (i.grams * servings * people) / recipe.servings })));
      const s = score(kcal, one.protein * servings) + cost + (recent.has(recipe.id) ? 0.4 : 0) + shop(stock) + (off && (!stock || stock.missing.length) ? OFF_SEASON : 0);
      if (best && s >= best.score) continue;
      best = { score: s, idea: { id: recipe.id, name: recipe.name, kcal, protein: one.protein * servings, entries: [recipeEntry(recipe, servings, recipe.id)], recipe, servings, missing: stock?.missing } };
    }
    if (best) scored.push(best);
  }
  // Le temps et la viande d'un repas enregistré ne sont pas connus.
  if (filter === 'all') {
    for (const m of state.savedMeals) {
      const t = total(m.entries);
      if (!suits(meal, m.meal) || !fits(t.kcal)) continue;
      // Une recette supprimée n'a plus d'ingrédients : on ne peut pas dire qu'on a tout.
      const foods = m.entries.flatMap((e) => { const f = foodsIn(state, e); return f.length ? f : [e]; }).map((f) => ({ ...f, grams: f.grams * people }));
      const stock = check?.(foods);
      scored.push({ score: score(t.kcal, t.protein) - 0.1 + shop(stock), idea: { id: m.id, name: m.name, kcal: t.kcal, protein: t.protein, entries: m.entries, missing: stock?.missing } });
    }
  }
  // D'un style à l'autre, sauf si on en a choisi un.
  return alternate(scored.map(({ idea, score }) => ({ item: idea, score, cuisine: idea.recipe && cuisineOf(idea.recipe) })));
}

/** À partir de ce nombre de plats réalisables, inutile de proposer des achats. */
export const ENOUGH = 3;

/** Les plats que permettent les réserves et, tant qu'il y en a trop peu, d'autres à compléter. */
export function pantryIdeas(state: AppState, key: string, meal: MealId, now: Date, filter: IdeaFilter = 'all'): { ready: Idea[]; others: Idea[] } {
  if (!state.pantry.length) return { ready: [], others: ideas(state, key, meal, now, filter) };
  const list = ideas(state, key, meal, now, filter, true);
  const ready = list.filter((i) => !i.missing!.length);
  return { ready, others: ready.length >= ENOUGH ? [] : list.filter((i) => i.missing!.length) };
}

/** Aliments simples, sans vraie préparation. Les autres viennent des habitudes ou des aliments créés. */
const EASY = ['fromage-blanc-0', 'oeuf-dur', 'jambon-blanc', 'blanc-de-dinde-en-tranches', 'yaourt-grec', 'petit-suisse'];
const MAIN = ['poulet-blanc-cuit', 'thon-en-conserve-au-naturel', 'oeuf-dur', 'cabillaud-cuit', 'tofu-nature', 'crevettes-cuites', 'steak-hache-5-cuit', 'fromage-blanc-0'];

/** Pour compléter en protéines : ceux que l'on mange déjà d'abord. */
export function proteinFoods(state: AppState, aim: Aim, meal: MealId, max = 4): Food[] {
  if (aim.protein < 10) return [];
  const list = meal === 'lunch' || meal === 'dinner' ? MAIN : EASY;
  const eaten = new Map<string, number>();
  for (const day of Object.values(state.days)) for (const e of dayEntries(day)) eaten.set(e.foodId, (eaten.get(e.foodId) ?? 0) + 1);
  const no = avoids(state);
  const rich = (f: Food) => {
    if (no(f.id)) return false;
    const n = scale(f, f.portion);
    return n.protein >= 5 && 4 * n.protein >= n.kcal * 0.3 && n.kcal <= Math.max(LIGHT, aim.kcal);
  };
  return [...state.customFoods, ...list.map((id) => findFood(state, id)).filter((f): f is Food => !!f)]
    .filter(rich)
    .map((food, i) => ({ food, rank: i - 100 * (eaten.get(food.id) ?? 0) }))
    .sort((a, b) => a.rank - b.rank).slice(0, max).map((x) => x.food);
}

/** De quoi compléter un repas sans rien cuisiner, et qui s'emporte : on propose le meilleur de chaque groupe. */
const EXTRAS = [
  ['skyr-nature', 'yaourt-nature', 'fromage-blanc-0', 'petit-suisse', 'yaourt-au-soja-nature'],
  ['banane', 'pomme', 'poire', 'orange', 'clementine', 'kiwi', 'raisin', 'peche', 'abricot', 'fraises', 'compote-sans-sucre-ajoute'],
  ['oeuf-dur', 'pain-complet', 'houmous', 'comte'],
  ['carotte-crue', 'betterave-cuite', 'tomates-cerises', 'concombre', 'radis'],
  ['amandes', 'noix', 'noix-de-cajou', 'pistaches'],
];
/** Reste trop faible pour valoir un complément. */
const SMALL = 80;

/** Pour un repas déjà commencé : ce qui comble le mieux les calories et les protéines qui restent, d'abord ce qu'on a chez soi. */
export function complements(state: AppState, key: string, meal: MealId, now: Date): Food[] {
  const here = state.days[key]?.meals[meal] ?? [];
  const aim = mealAim(state, key, meal, now);
  if (!here.length || aim.kcal < SMALL) return [];
  const no = avoids(state);
  const taken = new Set(here.map((e) => e.foodId));
  const check = state.pantry.length ? stockCheck(state) : null;
  const score = (f: Food) => {
    const grams = usualGrams(state, f, meal);
    const n = scale(f, grams);
    const home = check && !check([{ foodId: f.id, name: f.name, grams }]).missing.length;
    return Math.abs(aim.kcal - n.kcal) / aim.kcal + (aim.protein >= 5 ? Math.max(0, aim.protein - n.protein) / aim.protein : 0) - (home ? 0.5 : 0);
  };
  return EXTRAS.flatMap((ids) => ids.map((id) => findFood(state, id))
    .filter((f): f is Food => !!f && !taken.has(f.id) && !no(f.id) && inSeason(f.code ?? '', monthOf(key)) && scale(f, usualGrams(state, f, meal)).kcal <= aim.kcal * OVER)
    .map((food) => ({ food, score: score(food) })).sort((a, b) => a.score - b.score).slice(0, 1))
    .sort((a, b) => a.score - b.score).map((x) => x.food);
}
