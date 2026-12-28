import { isKey } from './dates';
import { emptyDay } from './nutrition';
import { isTime, REMINDERS } from './reminders';
import { reminderId } from './supplements';
import { DEFAULT_SHARES, MEALS, type AppState, type Day, type Entry, type Exercise, type Extra, type Fast, type Food, type MealShares, type Nutrients, type PlannedMeal, type Profile, type Recipe, type SavedMeal, type StockItem, type Supplement } from './types';

export const initialState = (): AppState => ({
  version: 1,
  profile: null,
  customTarget: null,
  need: null,
  needLater: null,
  proteinPerKg: null,
  reviewSeen: null,
  mealShares: DEFAULT_SHARES,
  waterGoal: 2000,
  weights: {},
  days: {},
  customFoods: [],
  favorites: [],
  avoid: [],
  recipes: [],
  savedMeals: [],
  plan: [],
  shopping: { people: 1, bought: [], extras: [] },
  pantry: [],
  supplements: [],
  muscuSeen: [],
  reminders: { times: {}, weekday: 1 },
  fasting: { hours: 16, current: null, history: [] },
});

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
const isDate = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const oneOf = <T extends string>(v: unknown, list: readonly T[]): v is T => list.includes(v as T);

function nutrients(v: unknown): Nutrients | null {
  if (!isObj(v)) return null;
  const { kcal, protein, carbs, fat } = v;
  if (!num(kcal, 0, 20000) || !num(protein, 0, 5000) || !num(carbs, 0, 5000) || !num(fat, 0, 5000)) return null;
  return { kcal, protein, carbs, fat };
}

/** Valeurs facultatives : illisibles ou absentes, elles restent inconnues. */
function extraValues(v: Obj, max: number): Extra {
  const e: Extra = {};
  for (const k of ['fiber', 'sugars', 'salt'] as const) { const n = v[k]; if (num(n, 0, max)) e[k] = n; }
  return e;
}

function entry(v: unknown): Entry | null {
  if (!isObj(v)) return null;
  const per100 = nutrients(v.per100);
  if (!per100 || typeof v.id !== 'string' || typeof v.foodId !== 'string' || typeof v.name !== 'string') return null;
  if (!num(v.grams, 0, 10000)) return null;
  const e: Entry = { id: v.id, foodId: v.foodId, name: v.name, grams: v.grams, per100: { ...per100, ...extraValues(v.per100 as Obj, 5000) } };
  return v.unit === 'serving' ? { ...e, unit: 'serving' } : e;
}

function exercise(v: unknown): Exercise | null {
  if (!isObj(v) || typeof v.id !== 'string' || typeof v.sport !== 'string' || typeof v.name !== 'string') return null;
  if (!oneOf(v.level, ['easy', 'medium', 'hard'] as const) || !num(v.minutes, 1, 1440) || !num(v.kcal, 0, 10000)) return null;
  return { id: v.id, sport: v.sport, name: v.name, level: v.level, minutes: v.minutes, kcal: v.kcal };
}

function food(v: unknown): Food | null {
  const n = nutrients(v);
  if (!n || !isObj(v) || typeof v.id !== 'string' || typeof v.name !== 'string' || !num(v.portion, 1, 10000)) return null;
  const f: Food = { ...n, ...extraValues(v, 100), id: v.id, name: v.name, portion: v.portion, portionLabel: String(v.portionLabel ?? 'portion'), custom: true };
  if (num(v.pack, 1, 50000)) f.pack = v.pack;
  if (typeof v.like === 'string') f.like = v.like;
  return typeof v.barcode === 'string' && /^\d{8,13}$/.test(v.barcode) ? { ...f, barcode: v.barcode } : f;
}

function recipe(v: unknown): Recipe | null {
  if (!isObj(v) || typeof v.id !== 'string' || typeof v.name !== 'string' || !num(v.servings, 1, 50)) return null;
  const ingredients = list(v.ingredients, entry);
  if (!ingredients.length) return null;
  return {
    id: v.id, name: v.name, servings: v.servings, minutes: num(v.minutes, 0, 2000) ? v.minutes : 0, ingredients,
    steps: list(v.steps, text), vegetarian: v.vegetarian === true, custom: true,
  };
}

function savedMeal(v: unknown): SavedMeal | null {
  if (!isObj(v) || typeof v.id !== 'string' || typeof v.name !== 'string' || !v.name.trim() || !MEALS.some((m) => m.id === v.meal)) return null;
  const entries = list(v.entries, entry);
  return entries.length ? { id: v.id, name: v.name, meal: v.meal as SavedMeal['meal'], entries } : null;
}

function plannedMeal(v: unknown): PlannedMeal | null {
  const m = savedMeal(v);
  if (!m || !isObj(v) || !isKey(v.date) || typeof v.source !== 'string') return null;
  return { id: m.id, date: v.date, meal: m.meal, source: v.source, name: m.name, entries: m.entries };
}

const extra = (v: unknown) =>
  isObj(v) && typeof v.id === 'string' && typeof v.name === 'string' ? { id: v.id, name: v.name, done: v.done === true } : null;

function stockItem(v: unknown): StockItem | null {
  if (!isObj(v) || typeof v.id !== 'string' || typeof v.foodId !== 'string' || typeof v.name !== 'string' || !v.name.trim() || !isKey(v.since)) return null;
  if (!num(v.grams, -1e6, 1e6) || !num(v.pack, 1, 50000) || !num(v.min, 0, 1e6)) return null;
  return { id: v.id, foodId: v.foodId, name: v.name, grams: v.grams, pack: v.pack, min: v.min, since: v.since, ...(v.auto === true && { auto: true }), ...(typeof v.as === 'string' && { as: v.as }) };
}

function supplement(v: unknown): Supplement | null {
  if (!isObj(v) || typeof v.id !== 'string' || typeof v.name !== 'string' || !v.name.trim() || !MEALS.some((m) => m.id === v.meal)) return null;
  return { id: v.id, name: v.name, dose: typeof v.dose === 'string' ? v.dose : '', meal: v.meal as Supplement['meal'] };
}

const text = (x: unknown) => (typeof x === 'string' ? x : null);

function profile(v: unknown): Profile | null {
  if (!isObj(v)) return null;
  const { sex, birthYear, height, activity, goal, targetWeight } = v;
  if (!oneOf(sex, ['female', 'male', 'unspecified'] as const)) return null;
  if (!oneOf(activity, ['low', 'light', 'moderate', 'high'] as const)) return null;
  if (!oneOf(goal, ['lose', 'maintain', 'gain'] as const)) return null;
  if (!num(birthYear, 1900, 2100) || !num(height, 100, 250) || !num(targetWeight, 25, 350)) return null;
  return { sex, birthYear, height, activity, goal, targetWeight };
}

function fast(v: unknown): Fast | null {
  if (!isObj(v) || typeof v.id !== 'string' || !isDate(v.start) || !isDate(v.end) || !num(v.hours, 1, 48)) return null;
  return { id: v.id, start: v.start, end: v.end, hours: v.hours };
}

const list = <T>(v: unknown, parse: (x: unknown) => T | null): T[] =>
  Array.isArray(v) ? v.map(parse).filter((x): x is T => x !== null) : [];

/**
 * Relit un état enregistré ou importé. Renvoie null si ce n'est pas une sauvegarde
 * de l'application ; sinon, écarte seulement les éléments illisibles.
 */
export function parseState(v: unknown): AppState | null {
  if (!isObj(v) || v.version !== 1 || !isObj(v.days) || !isObj(v.weights) || !isObj(v.fasting)) return null;
  const s = initialState();
  s.profile = profile(v.profile);
  s.customTarget = nutrients(v.customTarget);
  if (num(v.need, 500, 8000)) s.need = v.need;
  if (num(v.proteinPerKg, 1, 2.5)) s.proteinPerKg = v.proteinPerKg;
  if (isKey(v.needLater)) s.needLater = v.needLater;
  if (isKey(v.reviewSeen)) s.reviewSeen = v.reviewSeen;
  if (isObj(v.mealShares)) {
    const m = v.mealShares;
    const read = MEALS.map(({ id }) => m[id]);
    if (read.every((n): n is number => num(n, 0, 100)) && read.reduce((a, b) => a + b, 0) === 100) s.mealShares = Object.fromEntries(MEALS.map(({ id }, i) => [id, read[i]])) as MealShares;
  }
  if (num(v.waterGoal, 250, 6000)) s.waterGoal = v.waterGoal;
  for (const [key, w] of Object.entries(v.weights)) if (isKey(key) && num(w, 25, 350)) s.weights[key] = w;
  for (const [key, d] of Object.entries(v.days)) {
    if (!isKey(key) || !isObj(d)) continue;
    const day: Day = emptyDay();
    if (num(d.water, 0, 20000)) day.water = d.water;
    if (isObj(d.meals)) for (const m of MEALS) day.meals[m.id] = list(d.meals[m.id], entry);
    day.exercises = list(d.exercises, exercise);
    day.taken = list(d.taken, text);
    s.days[key] = day;
  }
  s.customFoods = list(v.customFoods, food);
  s.favorites = list(v.favorites, text);
  s.avoid = list(v.avoid, text);
  if (typeof v.lunchbox === 'boolean') s.lunchbox = v.lunchbox;
  s.recipes = list(v.recipes, recipe);
  s.savedMeals = list(v.savedMeals, savedMeal);
  s.plan = list(v.plan, plannedMeal);
  if (isObj(v.shopping)) {
    const { people, bought, extras, put, days, frozen, week, mains, mornings } = v.shopping;
    s.shopping = { people: num(people, 1, 12) && Number.isInteger(people) ? people : 1, bought: list(bought, text), extras: list(extras, extra) };
    const daily = (x: unknown): x is number => num(x, 0, 7) && Number.isInteger(x);
    if (isObj(week) && daily(week.breakfast) && daily(week.lunch) && daily(week.dinner)) s.shopping.week = { breakfast: week.breakfast, lunch: week.lunch, dinner: week.dinner };
    else if (num(mains, 0, 14) || daily(mornings)) {
      // Ancien réglage : déjeuners et dîners ensemble.
      const both = num(mains, 0, 14) ? Math.round(mains) : 14;
      s.shopping.week = { breakfast: daily(mornings) ? mornings : 7, lunch: Math.floor(both / 2), dinner: Math.ceil(both / 2) };
    }
    if (typeof frozen === 'boolean') s.shopping.frozen = frozen;
    if (days === 7 || days === 14 || days === 30) s.shopping.days = days;
    if (isObj(put)) s.shopping.put = Object.fromEntries(Object.entries(put).filter((x): x is [string, number] => num(x[1], 0, 1e6)));
  }
  s.pantry = list(v.pantry, stockItem);
  s.supplements = list(v.supplements, supplement);
  s.muscuSeen = list(v.muscuSeen, text);
  if (isObj(v.reminders)) {
    const { times, weekday } = v.reminders;
    if (isObj(times)) for (const id of [...REMINDERS.map((r) => r.id), ...s.supplements.map(reminderId)]) { const t = times[id]; if (isTime(t)) s.reminders.times[id] = t; }
    if (num(weekday, 1, 7) && Number.isInteger(weekday)) s.reminders.weekday = weekday;
  }
  const f = v.fasting;
  if (num(f.hours, 1, 48)) s.fasting.hours = f.hours;
  if (isDate(f.current)) s.fasting.current = f.current;
  s.fasting.history = list(f.history, fast);
  return s;
}
