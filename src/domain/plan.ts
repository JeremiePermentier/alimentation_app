import { addDays, toKey } from './dates';
import { findFood, FOODS } from './foods';
import { ENOUGH, ideas } from './ideas';
import { available, inStock, isBasic, isFrozen, foodsIn, frozenOn, SHELVES, staples, stockCheck, stockLeft, stocksFor, take } from './pantry';
import { perServing, allRecipes, findRecipe, recipeEntry } from './recipes';
import { avoidedIn } from './avoid';
import { offSeason } from './season';
import { matching } from './savedMeals';
import { total } from './nutrition';
import type { StockUp } from './stockUp';
import { MEALS } from './types';
import type { AppState, Entry, MealId, PlannedMeal, Recipe, SavedMeal, StockItem } from './types';

/** Les menus couvrent aujourd'hui et les six jours suivants. */
export const PLAN_DAYS = 7;
export const planDates = (today: string) => Array.from({ length: PLAN_DAYS }, (_, i) => addDays(today, i));

export const plannedFor = (state: AppState, date: string, meal?: MealId) =>
  state.plan.filter((p) => p.date === date && (!meal || p.meal === meal));

/** Les entrées du journal qui correspondent au repas prévu, ou null s'il n'a pas encore été noté. */
export const eatenIds = (state: AppState, p: PlannedMeal) =>
  matching(state.days[p.date]?.meals[p.meal] ?? [], { id: p.id, name: p.name, meal: p.meal, entries: p.entries });

export interface Choice { id: string; name: string; kcal: number; protein: number; servings: number; recipe?: Recipe; saved?: SavedMeal;
  /** Ce qui n'est pas en réserve ; absent si on ne regarde pas les réserves. */
  missing?: string[];
  /** Convient à ce repas. */
  suited?: boolean;
}

/** Les réserves, une fois mis de côté ce que mangeront les autres repas prévus. */
function spare(state: AppState, date: string, meal: MealId, today: string): AppState {
  const here = new Set(plannedFor(state, date, meal).map((p) => p.id));
  const left = stockLeft(state);
  for (const { key, e, factor } of planned(state, today)) {
    const stocks = here.has(key) ? [] : stocksFor(state, e.foodId);
    if (stocks.length) take(left, stocks, e.grams * factor);
  }
  return { ...state, pantry: state.pantry.map((s) => ({ ...s, grams: Math.max(0, left.get(s.id)!) })) };
}

/** Les ingrédients d'un repas, pour toute la table. Une recette supprimée compte comme un ingrédient inconnu. */
const needs = (state: AppState, entries: Entry[]) => entries.flatMap((e) => {
  const foods = foodsIn(state, e);
  return (foods.length ? foods : [e]).map((f) => ({ foodId: f.foodId, name: f.name, grams: f.grams * state.shopping.people }));
});

/** Pour chaque repas prévu et pas encore noté, ce qui manque en réserve ; les premiers repas se servent d'abord. */
export function planMissing(state: AppState, today: string): Map<string, string[]> {
  if (!state.pantry.length) return new Map();
  const check = stockCheck(state);
  const left = stockLeft(state);
  const order = (m: MealId) => MEALS.findIndex((x) => x.id === m);
  return new Map(planDates(today)
    .flatMap((date) => [...plannedFor(state, date)].sort((a, b) => order(a.meal) - order(b.meal)))
    .filter((p) => !eatenIds(state, p))
    .map((p) => [p.id, check(needs(state, p.entries), left).missing]));
}

/** Les plats à montrer d'emblée, selon les réserves ; null s'il n'y a pas lieu d'en tenir compte. */
export function byStock(list: Choice[]): { ready: Choice[]; others: Choice[] } | null {
  const suited = list.filter((c) => c.suited && c.missing);
  if (!suited.length) return null;
  const ready = suited.filter((c) => !c.missing!.length);
  return { ready, others: ready.length >= ENOUGH ? [] : suited.filter((c) => c.missing!.length) };
}

/** Tout ce qu'on peut prévoir : d'abord ce qui convient à ce repas, puis le reste. Les réserves comptent, s'il y en a. */
export function choices(state: AppState, date: string, meal: MealId, now: Date): Choice[] {
  // Un menu se prévoit pour une journée normale : on fait comme si aucun repas n'était encore passé,
  // et on propose une part, ou une et demie.
  const morning = new Date(now);
  morning.setHours(0, 0, 0, 0);
  const pantry = state.pantry.length > 0;
  const free = pantry ? spare(state, date, meal, toKey(now)) : state;
  const check = pantry ? stockCheck(free) : null;
  const withStock = (c: Choice): Choice =>
    (check ? { ...c, missing: check(needs(state, c.recipe ? [recipeEntry(c.recipe, c.servings, '')] : c.saved!.entries)).missing } : c);
  const best: Choice[] = ideas(free, date, meal, morning, 'all', pantry).map((i) => {
    const servings = i.servings ? Math.min(1.5, Math.max(1, i.servings)) : 1;
    const k = i.servings ? servings / i.servings : 1;
    return { id: i.id, name: i.name, kcal: i.kcal * k, protein: i.protein * k, servings, recipe: i.recipe, saved: i.recipe ? undefined : state.savedMeals.find((m) => m.id === i.id), suited: true };
  }).map(withStock);
  const seen = new Set(best.map((c) => c.id));
  const rest: Choice[] = [
    ...state.savedMeals.map((m) => ({ id: m.id, name: m.name, kcal: total(m.entries).kcal, protein: total(m.entries).protein, servings: 1, saved: m })),
    ...allRecipes(state).map((r) => ({ id: r.id, name: r.name, kcal: perServing(r).kcal, protein: perServing(r).protein, servings: 1, recipe: r })),
  ].filter((c) => !seen.has(c.id)).map(withStock);
  const off = new Set(rest.filter((c) => c.recipe && offSeason(state, c.recipe, date).length));
  // Écartés : tout en bas, pour qui cuisine aussi pour d'autres.
  const avoided = avoidedIn(state);
  const out = new Set(rest.filter((c) => c.recipe && !c.recipe.custom && avoided(c.recipe).length));
  return [...best, ...rest.filter((c) => !off.has(c) && !out.has(c)), ...[...off].filter((c) => !out.has(c)), ...out];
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
  return withBought({ ...state, plan: list }, state.shopping.bought.filter((k) => kept.has(k.split('|')[0])));
}

/** Oublie aussi ce qui avait été rangé pour les achats qui ne sont plus cochés. */
function withBought(state: AppState, bought: string[], added: Record<string, number> = {}): AppState {
  const { put, ...shopping } = state.shopping;
  const kept = Object.entries({ ...put, ...added }).filter(([k]) => bought.includes(k));
  return { ...state, shopping: { ...shopping, bought, ...(kept.length && { put: Object.fromEntries(kept) }) } };
}

export const AISLES = ['Fruits et légumes', 'Viandes et poissons', 'Frais', 'Boulangerie', 'Épicerie', 'Surgelés', 'À vérifier dans vos placards', 'Autres'] as const;
export type Aisle = (typeof AISLES)[number];

const CODES = new Map(FOODS.map((f) => [f.id, f.code ?? '']));
/** Le début du code Ciqual indique la famille de l'aliment ; le nom départage le frais, le sec et la conserve. */
export function aisleOf(foodId: string, name: string, frozen = false): Aisle {
  const code = CODES.get(foodId);
  // L'oignon rouge se mange cru : il reste au rayon frais.
  if (/surgel/i.test(name) || (frozen && code && code !== '20238' && isFrozen(code))) return 'Surgelés';
  if (code === undefined) return 'Autres';
  if (foodId === 'skyr-nature') return 'Frais';
  if (foodId === 'salade-verte') return 'Fruits et légumes';
  if (/gnocchi|pâte (à pizza|brisée|feuilletée)|houmous/i.test(name)) return 'Frais';
  if (/chapelure|concentré/i.test(name)) return 'Épicerie';
  const family = code.padStart(5, '0').slice(0, 2);
  const dry = /bo[iî]te|conserve|égoutt|\bsec(s|he|hes)?\b|sèche|coulis|au naturel|à l.huile|appertis/i.test(name);
  if (family === '11') return /^ail$|frais|fraîche/i.test(name) ? 'Fruits et légumes' : 'À vérifier dans vos placards';
  if (family === '17' || foodId === 'miel' || ['31016', '31017'].includes(code)) return 'À vérifier dans vos placards';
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
  /** Ce qui reste à acheter, repas par repas. */
  todo: { key: string; grams: number }[];
  /** Recette supprimée depuis : on n'a plus ses ingrédients. */
  missing?: boolean;
}

const COUNT = / \((\d+)\)$/;

/** Ingrédients des repas prévus et pas encore notés, pour tout le monde. */
function planned(state: AppState, today: string): { key: string; e: Entry; factor: number; missing: boolean }[] {
  const dates = planDates(today);
  const { people } = state.shopping;
  return state.plan.filter((p) => dates.includes(p.date) && !eatenIds(state, p)).flatMap((p) => p.entries.flatMap((e) => {
    const recipe = e.unit === 'serving' ? findRecipe(state, e.foodId) : undefined;
    if (!recipe) return [{ key: p.id, e, factor: people, missing: e.unit === 'serving' }];
    return recipe.ingredients.map((i) => ({ key: p.id, e: i, factor: ((e.grams / 100) * people) / recipe.servings, missing: false }));
  }));
}

/** Les réserves une fois mangés les repas prévus et rachetées celles qui sont basses. */
export function afterPlan(state: AppState, today: string): AppState {
  const left = stockLeft(state);
  for (const { e, factor } of planned(state, today)) {
    const stocks = stocksFor(state, e.foodId);
    if (stocks.length) take(left, stocks, e.grams * factor);
  }
  for (const { item, packs } of restock(state, today)) left.set(item.id, left.get(item.id)! + packs * item.pack);
  return { ...state, pantry: state.pantry.map((s) => ({ ...s, grams: Math.max(0, left.get(s.id)!) })) };
}

export interface Restock { item: StockItem; stock: number; need: number; packs: number }

/** Réserves à racheter : sous leur seuil, une fois retirés les repas prévus. */
export function restock(state: AppState, today: string): Restock[] {
  const need = new Map<string, number>();
  const left = new Map(state.pantry.map((s) => [s.id, inStock(s)]));
  for (const { e, factor } of planned(state, today)) {
    const stocks = stocksFor(state, e.foodId);
    if (stocks.every((s) => s.item.auto)) continue;
    for (const [id, g] of take(left, stocks, e.grams * factor)) need.set(id, (need.get(id) ?? 0) + g);
  }
  return state.pantry.flatMap((item) => {
    if (item.auto) return [];
    const stock = inStock(item);
    const n = need.get(item.id) ?? 0;
    if (stock - n > item.min) return [];
    return [{ item, stock, need: n, packs: Math.max(1, Math.ceil((n + item.min - stock) / item.pack - 1e-6)) }];
  });
}

/** Ce que demandent les menus, moins ce qui reste des courses. Les autres réserves sont gérées par `restock`. */
export function shoppingList(state: AppState, today: string): Line[] {
  const bought = new Set(state.shopping.bought);
  const left = new Map(state.pantry.map((s) => [s.id, inStock(s)]));
  const sources = new Map<string, { name: string; grams: number; count: number | null; key: string; missing: boolean }[]>();
  for (const { key, e, factor, missing } of planned(state, today)) {
    const stocks = stocksFor(state, e.foodId);
    if (stocks.some((s) => !s.item.auto)) continue;
    // Déjà promis à un repas dont les achats sont faits.
    if (stocks.length && state.shopping.put?.[`${key}|${e.foodId}`] !== undefined) take(left, stocks, e.grams * factor);
    const n = e.name.match(COUNT);
    const list = sources.get(e.foodId) ?? [];
    list.push({ name: e.name.replace(COUNT, ''), grams: e.grams * factor, count: n ? Number(n[1]) * factor : null, key: `${key}|${e.foodId}`, missing });
    sources.set(e.foodId, list);
  }
  return [...sources].flatMap(([id, list]): Line[] => {
    let todo = list.filter((s) => !bought.has(s.key));
    const sum = todo.reduce((n, s) => n + s.grams, 0);
    const stocks = stocksFor(state, id);
    const cover = todo.some((s) => s.missing) ? 0 : Math.min(sum, available(left, stocks));
    if (cover) take(left, stocks, cover);
    if (cover && sum - cover < 0.5) {
      if (todo.length === list.length) return [];
      todo = [];
    }
    const rest = todo.length && sum ? (sum - cover) / sum : 1;
    const shown = todo.length ? todo : list;
    const name = shown.reduce((a, s) => (s.name.length > a.length ? s.name : a), '');
    return [{
      id, name, aisle: aisleOf(id, name, frozenOn(state)),
      grams: rest * shown.reduce((n, s) => n + s.grams, 0),
      count: shown.every((s) => s.count !== null) ? rest * shown.reduce((n, s) => n + s.count!, 0) : null,
      done: !todo.length, keys: [...new Set(list.map((s) => s.key))], missing: shown.some((s) => s.missing), todo: todo.map(({ key, grams }) => ({ key, grams })),
    }];
  }).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
}

const kilos = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
export const weight = (g: number) => (g >= 1000 ? `${kilos.format(g / 1000)} kg` : `${Math.round(g)} g`);
/** Arrondi vers le haut : mieux vaut un peu trop que pas assez. */
function rounded(l: Pick<Line, 'grams' | 'count'>): number {
  if (l.count) return (l.grams * Math.ceil(l.count - 1e-6)) / l.count;
  const step = l.grams < 100 ? 5 : l.grams < 1000 ? 10 : 50;
  return Math.ceil((l.grams - 1e-6) / step) * step;
}
export function amount(l: Pick<Line, 'grams' | 'count' | 'missing'>): string {
  if (l.missing) return 'recette supprimée';
  if (l.count !== null) return String(Math.ceil(l.count - 1e-6));
  const g = rounded(l);
  return g >= 1000 ? `${kilos.format(g / 1000)} kg` : `${g} g`;
}

/** Coche ou décoche une ligne. Ce qui est acheté rejoint les réserves, sauf huile et épices, qu'on ne compte pas. */
export function toggleLine(state: AppState, line: Line, today: string): AppState {
  const rest = state.shopping.bought.filter((k) => !line.keys.includes(k));
  const stock = stocksFor(state, line.id)[0];
  const store = (grams: number): StockItem[] => {
    if (stock) return state.pantry.map((s) => (s.id === stock.item.id ? { ...s, grams: Math.round(((grams > 0 ? inStock(s) : s.grams) + grams * stock.factor) * 100) / 100 } : s));
    if (grams <= 0) return state.pantry;
    const usual = staples(state).find((s) => s.food.id === line.id);
    return [...state.pantry, { id: `achat-${line.id}`, foodId: line.id, name: usual?.name ?? line.name, grams, pack: usual?.pack ?? grams, min: 0, since: today, auto: true }];
  };
  if (line.done) {
    const back = line.keys.reduce((n, k) => n + (state.shopping.put?.[k] ?? 0), 0);
    return withBought(back ? { ...state, pantry: store(-back) } : state, rest);
  }
  const sum = line.todo.reduce((n, s) => n + s.grams, 0);
  if (line.missing || !sum || isBasic(findFood(state, line.id)?.code)) return withBought(state, [...rest, ...line.keys]);
  const grams = Math.round(rounded(line) * 100) / 100;
  const put: Record<string, number> = {};
  for (const s of line.todo) put[s.key] = (put[s.key] ?? 0) + (grams * s.grams) / sum;
  return withBought({ ...state, pantry: store(grams) }, [...rest, ...line.keys], put);
}

/** Ce qu'il reste à acheter, en texte, pour l'envoyer ; `more` : les achats conseillés pour tenir la période. */
export function shoppingText(state: AppState, today: string, more: StockUp[] = []): string {
  const lines = shoppingList(state, today).filter((l) => !l.done);
  const groups = AISLES.flatMap((a) => {
    const items = lines.filter((l) => l.aisle === a).map((l) => `- ${l.name} : ${amount(l)}`);
    return items.length ? [`${a}\n${items.join('\n')}`] : [];
  });
  const again = restock(state, today);
  const low = again.map((r) => `- ${r.item.name} : ${r.packs + (more.find((s) => s.foodId === r.item.foodId)?.packs ?? 0)} × ${weight(r.item.pack)}`);
  const rest = more.filter((s) => !again.some((r) => r.item.foodId === s.foodId));
  if (low.length) groups.unshift(`Réserves à racheter\n${low.join('\n')}`);
  const extras = state.shopping.extras.filter((x) => !x.done).map((x) => `- ${x.name}`);
  if (extras.length) groups.push(`Mes ajouts\n${extras.join('\n')}`);
  for (const { id, name } of SHELVES) {
    const items = rest.filter((s) => s.shelf === id);
    if (items.length) groups.push(`Pour tenir la période, ${name.toLowerCase()}\n${items.map((s) => `- ${s.name} : ${s.packs} × ${weight(s.pack)}`).join('\n')}`);
  }
  return groups.join('\n\n');
}
