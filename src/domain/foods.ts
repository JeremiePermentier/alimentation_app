import { FOOD_TABLE } from './foodTable';
import { dayEntries } from './nutrition';
import type { AppState, Food } from './types';

export const normalize = (s: string) =>
  s.toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const slug = (s: string) => normalize(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const FOODS: Food[] = FOOD_TABLE.trim()
  .split('\n')
  .map((line) => {
    const [name, kcal, protein, carbs, fat, portion, portionLabel] = line.split('|');
    return {
      id: slug(name),
      name,
      kcal: Number(kcal),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      portion: Number(portion),
      portionLabel,
    };
  });

const STARTERS = ['pomme', 'banane', 'oeuf-dur', 'pain-complet', 'yaourt-nature', 'riz-blanc-cuit', 'pates-cuites', 'poulet-blanc-cuit', 'saumon-cuit', 'salade-verte', 'avocat', 'comte'];

export function findFood(state: AppState, id: string): Food | undefined {
  return state.customFoods.find((f) => f.id === id) ?? FOODS.find((f) => f.id === id);
}

export function searchFoods(foods: Food[], query: string): Food[] {
  const q = normalize(query);
  if (!q) return foods;
  const words = q.split(/\s+/);
  const rank = (name: string) => (name.startsWith(q) ? 0 : name.split(/[^a-z0-9]+/).some((w) => w.startsWith(q)) ? 1 : 2);
  return foods
    .map((food) => ({ food, name: normalize(food.name) }))
    .filter(({ name }) => words.every((w) => name.includes(w)))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.length - b.name.length)
    .map(({ food }) => food);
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
