import { addDays } from './dates';
import { FOODS } from './foods';
import { ideas } from './ideas';
import { perServing, allRecipes, findRecipe, recipeEntry } from './recipes';
import { matching } from './savedMeals';
import { total } from './nutrition';
import type { AppState, Entry, MealId, PlannedMeal, Recipe, SavedMeal } from './types';

/** Les menus couvrent aujourd'hui et les six jours suivants. */
export const PLAN_DAYS = 7;
export const planDates = (today: string) => Array.from({ length: PLAN_DAYS }, (_, i) => addDays(today, i));

export const plannedFor = (state: AppState, date: string, meal?: MealId) =>
  state.plan.filter((p) => p.date === date && (!meal || p.meal === meal));

/** Les entrées du journal qui correspondent au repas prévu, ou null s'il n'a pas encore été noté. */
export const eatenIds = (state: AppState, p: PlannedMeal) =>
  matching(state.days[p.date]?.meals[p.meal] ?? [], { id: p.id, name: p.name, meal: p.meal, entries: p.entries });

export interface Choice { id: string; name: string; kcal: number; protein: number; servings: number; recipe?: Recipe; saved?: SavedMeal }

/** Tout ce qu'on peut prévoir : d'abord ce qui convient à ce repas, puis le reste. */
export function choices(state: AppState, date: string, meal: MealId, now: Date): Choice[] {
  // Un menu se prévoit pour une journée normale : on fait comme si aucun repas n'était encore passé,
  // et on propose une part, ou une et demie.
  const morning = new Date(now);
  morning.setHours(0, 0, 0, 0);
  const best: Choice[] = ideas(state, date, meal, morning).map((i) => {
    const servings = i.servings ? Math.min(1.5, Math.max(1, i.servings)) : 1;
    const k = i.servings ? servings / i.servings : 1;
    return { id: i.id, name: i.name, kcal: i.kcal * k, protein: i.protein * k, servings, recipe: i.recipe, saved: i.recipe ? undefined : state.savedMeals.find((m) => m.id === i.id) };
  });
  const seen = new Set(best.map((c) => c.id));
  const rest: Choice[] = [
    ...state.savedMeals.map((m) => ({ id: m.id, name: m.name, kcal: total(m.entries).kcal, protein: total(m.entries).protein, servings: 1, saved: m })),
    ...allRecipes(state).map((r) => ({ id: r.id, name: r.name, kcal: perServing(r).kcal, protein: perServing(r).protein, servings: 1, recipe: r })),
  ].filter((c) => !seen.has(c.id));
  return [...best, ...rest];
}

/** Ajoute, change la quantité (0 enlève) ; les achats déjà cochés pour ce repas sont à revoir. */
export function plan(state: AppState, date: string, meal: MealId, choice: Choice, servings: number, id: string, today: string): AppState {
  const old = state.plan.find((p) => p.date === date && p.meal === meal && p.source === choice.id);
  const entries: Entry[] = choice.recipe ? [recipeEntry(choice.recipe, servings, choice.id)] : (choice.saved?.entries ?? []);
  const item: PlannedMeal = { id: old?.id ?? id, date, meal, source: choice.id, name: choice.name, entries };
  const others = state.plan.filter((p) => p !== old && p.date >= addDays(today, -PLAN_DAYS));
  return withPlan(state, servings > 0 ? [...others, item] : others, item.id);
}

export const unplan = (state: AppState, id: string) => withPlan(state, state.plan.filter((p) => p.id !== id), id);

function withPlan(state: AppState, list: PlannedMeal[], changed: string): AppState {
  const kept = new Set(list.filter((p) => p.id !== changed).map((p) => p.id));
  return { ...state, plan: list, shopping: { ...state.shopping, bought: state.shopping.bought.filter((k) => kept.has(k.split('|')[0])) } };
}

export const AISLES = ['Fruits et légumes', 'Viandes et poissons', 'Frais', 'Boulangerie', 'Épicerie', 'À vérifier dans vos placards', 'Autres'] as const;
export type Aisle = (typeof AISLES)[number];

const CODES = new Map(FOODS.map((f) => [f.id, f.code ?? '']));
/** Le début du code Ciqual indique la famille de l'aliment ; le nom départage le frais, le sec et la conserve. */
export function aisleOf(foodId: string, name: string): Aisle {
  const code = CODES.get(foodId);
  if (code === undefined) return 'Autres';
  if (foodId === 'skyr-nature') return 'Frais';
  if (foodId === 'salade-verte') return 'Fruits et légumes';
  if (/gnocchi/i.test(name)) return 'Frais';
  const family = code.padStart(5, '0').slice(0, 2);
  const dry = /bo[iî]te|conserve|égoutt|\bsec(s|he|hes)?\b|sèche|coulis|au naturel|à l.huile|appertis/i.test(name);
  if (family === '11') return /^ail$|frais|fraîche/i.test(name) ? 'Fruits et légumes' : 'À vérifier dans vos placards';
  if (family === '17' || foodId === 'miel') return 'À vérifier dans vos placards';
  if (family === '20' && /tofu/i.test(name)) return 'Frais';
  if (['04', '13', '20', '53', '54', '58'].includes(family)) return dry ? 'Épicerie' : 'Fruits et légumes';
  if (['06', '08', '10', '14', '21', '26', '27', '28', '30', '34', '36', '40'].includes(family)) return dry || /confiture/i.test(name) ? 'Épicerie' : 'Viandes et poissons';
  if (['12', '16', '19', '22', '39'].includes(family)) return 'Frais';
  if (family === '07') return 'Boulangerie';
  return 'Épicerie';
}

export interface Line {
  id: string;
  name: string;
  aisle: Aisle;
  /** Ce qu'il reste à acheter ; tout si la ligne est cochée. */
  grams: number;
  /** Nombre d'unités (œufs), si toutes les recettes le précisent. */
  count: number | null;
  done: boolean;
  /** Repas concernés, pour cocher la ligne. */
  keys: string[];
  /** Recette supprimée depuis : on n'a plus ses ingrédients. */
  missing?: boolean;
}

const COUNT = / \((\d+)\)$/;

export function shoppingList(state: AppState, today: string): Line[] {
  const dates = planDates(today);
  const bought = new Set(state.shopping.bought);
  const sources = new Map<string, { name: string; grams: number; count: number | null; key: string; missing: boolean }[]>();
  const add = (key: string, e: Entry, factor: number, missing = false) => {
    const n = e.name.match(COUNT);
    const list = sources.get(e.foodId) ?? [];
    list.push({ name: e.name.replace(COUNT, ''), grams: e.grams * factor, count: n ? Number(n[1]) * factor : null, key: `${key}|${e.foodId}`, missing });
    sources.set(e.foodId, list);
  };
  for (const p of state.plan) {
    if (!dates.includes(p.date) || eatenIds(state, p)) continue;
    for (const e of p.entries) {
      if (e.unit !== 'serving') { add(p.id, e, state.shopping.people); continue; }
      const recipe = findRecipe(state, e.foodId);
      if (!recipe) { add(p.id, e, state.shopping.people, true); continue; }
      for (const i of recipe.ingredients) add(p.id, i, ((e.grams / 100) * state.shopping.people) / recipe.servings);
    }
  }
  return [...sources].map(([id, list]) => {
    const todo = list.filter((s) => !bought.has(s.key));
    const shown = todo.length ? todo : list;
    const name = shown.reduce((a, s) => (s.name.length > a.length ? s.name : a), '');
    return {
      id, name, aisle: aisleOf(id, name),
      grams: shown.reduce((n, s) => n + s.grams, 0),
      count: shown.every((s) => s.count !== null) ? shown.reduce((n, s) => n + s.count!, 0) : null,
      done: !todo.length, keys: [...new Set(list.map((s) => s.key))], missing: shown.some((s) => s.missing),
    };
  }).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
}

const kilos = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
/** Arrondi vers le haut : mieux vaut un peu trop que pas assez. */
export function amount(l: Pick<Line, 'grams' | 'count' | 'missing'>): string {
  if (l.missing) return 'recette supprimée';
  if (l.count !== null) return String(Math.ceil(l.count - 1e-6));
  const step = l.grams < 100 ? 5 : l.grams < 1000 ? 10 : 50;
  const g = Math.ceil((l.grams - 1e-6) / step) * step;
  return g >= 1000 ? `${kilos.format(g / 1000)} kg` : `${g} g`;
}

export function toggleLine(state: AppState, line: Line): AppState {
  const rest = state.shopping.bought.filter((k) => !line.keys.includes(k));
  return { ...state, shopping: { ...state.shopping, bought: line.done ? rest : [...rest, ...line.keys] } };
}

/** Ce qu'il reste à acheter, en texte, pour l'envoyer. */
export function shoppingText(state: AppState, today: string): string {
  const lines = shoppingList(state, today).filter((l) => !l.done);
  const groups = AISLES.flatMap((a) => {
    const items = lines.filter((l) => l.aisle === a).map((l) => `- ${l.name} : ${amount(l)}`);
    return items.length ? [`${a}\n${items.join('\n')}`] : [];
  });
  const extras = state.shopping.extras.filter((x) => !x.done).map((x) => `- ${x.name}`);
  return [...groups, ...(extras.length ? [`Mes ajouts\n${extras.join('\n')}`] : [])].join('\n\n');
}
