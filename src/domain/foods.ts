import { CIQUAL_GROUPS, CIQUAL_TABLE } from './ciqualTable';
import { COMMON_FOODS } from './commonFoods';
import { dayEntries } from './nutrition';
import type { AppState, Food, MealId } from './types';

export const normalize = (s: string) =>
  s.toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

/** Ciqual ne donne pas de portions : estimation par groupe d'aliments, 100 g à défaut. */
const PORTIONS: [RegExp, number][] = [
  [/^(huiles|beurres|margarines|autres matières grasses|sucres|confitures)/, 10],
  [/^(épices|herbes|sels|condiments|aides culinaires|algues)/, 5],
  [/^sauces froides|^crèmes/, 20],
  [/^(fromages à|autres fromages|fromage fondus|alternatives végétales aux fromages|saucisson|jambons secs|rillettes|pâtés|chocolats|confiseries|biscuits apéritifs|fruits à coque|fruits séchés|barres)/, 30],
  [/^(biscuits sucrés|biscottes|liqueurs)/, 40],
  [/^(pains|céréales de petit|jambons cuits|autres spécialités charc)/, 50],
  [/^(viennoiseries|glaces|sorbets|desserts glacés|œufs|oeufs)/, 60],
  [/^(vins|yaourts|desserts lactés|desserts végétaux|autres desserts)/, 125],
  [/^(légumes|plats de légumes|fruits crus|pommes de terre)/, 150],
  [/^(pâtes, riz et céréales cuits|légumineuses cuites|sandwichs|pizzas)/, 180],
  [/^(eaux|jus|nectars|boissons (raf|vég)|café|laits de vaches|laits autres|cocktails)/, 200],
  [/^(bières|soupes|salades composées)/, 250],
  [/^(plats|autres plats)/, 300],
];
const groupPortion = CIQUAL_GROUPS.map((g) => PORTIONS.find(([re]) => re.test(g))?.[1] ?? 100);

/** Absent de Ciqual 2025 : valeurs moyennes d'étiquettes. */
const EXTRA: Food[] = [
  { id: 'skyr-nature', name: 'Skyr nature', kcal: 60, protein: 10.5, carbs: 4, fat: 0.2, sugars: 4, fiber: 0, salt: 0.1, portion: 150, portionLabel: '1 pot' },
  { id: 'feuille-de-riz', name: 'Galette de riz à rouler', alias: 'feuille de riz, nems, rouleaux de printemps', kcal: 340, protein: 3, carbs: 80, fat: 0.5, sugars: 0.5, fiber: 1, salt: 1, portion: 8, portionLabel: '1 feuille' },
];

function buildFoods(): Food[] {
  const official = new Map<string, Food>();
  for (const line of CIQUAL_TABLE.trim().split('\n')) {
    const [code, name, alias, group, kcal, protein, carbs, fat, sugars, fiber, salt] = line.split('|');
    official.set(code, {
      id: `ciqual-${code}`, name, alias, kcal: +kcal, protein: +protein, carbs: +carbs, fat: +fat,
      ...(sugars && { sugars: +sugars }), ...(fiber && { fiber: +fiber }), ...(salt && { salt: +salt }),
      portion: groupPortion[+group], portionLabel: 'portion', official: name, code,
      raw: /\bcrue?s?\b/.test(name) && !/^(fruits|légumes|jambons|herbes|salades)/.test(CIQUAL_GROUPS[+group]),
    });
  }
  const common = COMMON_FOODS.trim().split('\n').map((line): Food => {
    const [id, name, code, portion, portionLabel] = line.split('|');
    const base = official.get(code);
    if (!base) throw new Error(`Code Ciqual inconnu : ${code} (${name})`);
    official.delete(code);
    return { ...base, id, name, portion: +portion, portionLabel, common: true };
  });
  return [...common, ...EXTRA.map((f) => ({ ...f, common: true })), ...official.values()];
}

export const FOODS = buildFoods();
const BY_ID = new Map(FOODS.map((f) => [f.id, f]));

const STARTERS = ['pomme', 'banane', 'oeuf-dur', 'pain-complet', 'yaourt-nature', 'riz-blanc-cuit', 'pates-cuites', 'poulet-blanc-cuit', 'saumon-cuit', 'salade-verte', 'avocat', 'comte'];

export const findFood = (state: AppState, id: string): Food | undefined => state.customFoods.find((f) => f.id === id) ?? BY_ID.get(id);

/** Texte de recherche, calculé une seule fois par aliment : « nom court » puis « tous les noms ». */
const indexed = new WeakMap<Food, { name: string; all: string }>();
const words = (s: string) => ` ${normalize(s).split(/[^a-z0-9%]+/).filter(Boolean).join(' ')}`;
function textOf(food: Food) {
  let t = indexed.get(food);
  if (!t) {
    t = { name: words(food.name), all: words(`${food.name} ${food.alias ?? ''} ${food.official ?? ''}`) };
    indexed.set(food, t);
  }
  return t;
}

/** Chaque mot saisi doit commencer un mot de l'aliment ; le pluriel est ignoré. */
export function searchFoods(foods: Food[], query: string): Food[] {
  const terms = words(query).trim().split(' ').filter(Boolean).map((w) => ` ${w.length > 3 ? w.replace(/[sx]$/, '') : w}`);
  if (!terms.length) return foods;
  const start = terms[0];
  const score = (f: Food) => {
    const { name } = textOf(f);
    const own = f.common || f.custom ? 0 : 3;
    return own + (f.raw && !f.common ? 0.5 : 0) + (name.startsWith(start) ? 0 : terms.every((t) => name.includes(t)) ? 1 : 2);
  };
  return foods
    .filter((f) => terms.every((t) => textOf(f).all.includes(t)))
    .map((food) => ({ food, rank: score(food) }))
    .sort((a, b) => a.rank - b.rank || a.food.name.length - b.food.name.length)
    .map(({ food }) => food);
}

/** La quantité proposée : celle de la dernière fois, d'abord au même repas ; sinon la portion usuelle. */
export function usualGrams(state: AppState, food: Food, meal: MealId): number {
  let other: number | undefined;
  for (const key of Object.keys(state.days).sort().reverse()) {
    const { meals } = state.days[key];
    const same = meals[meal].findLast((e) => e.foodId === food.id);
    if (same) return same.grams;
    other ??= dayEntries(state.days[key]).findLast((e) => e.foodId === food.id)?.grams;
  }
  return other ?? food.portion;
}

/** Les aliments les plus consignés, complétés par quelques classiques. */
export function frequentFoods(state: AppState, max = 20): Food[] {
  const counts = new Map<string, number>();
  for (const day of Object.values(state.days))
    for (const e of dayEntries(day)) counts.set(e.foodId, (counts.get(e.foodId) ?? 0) + 1);
  const ids = [...counts].sort((a, b) => b[1] - a[1]).map(([id]) => id);
  return [...new Set([...ids, ...STARTERS])]
    .map((id) => findFood(state, id))
    .filter((f): f is Food => f !== undefined)
    .slice(0, max);
}
