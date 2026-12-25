import { normalize } from './foods';
import type { AppState, Entry, MealId, SavedMeal } from './types';

const same = (a: Entry, b: Entry) => a.foodId === b.foodId && a.name === b.name && a.grams === b.grams && a.unit === b.unit;

/** Nom proposé : les deux premiers aliments. */
export const suggestName = (entries: Entry[]) => entries.slice(0, 2).map((e) => e.name.split(',')[0]).join(' et ').slice(0, 40);

export const byName = (list: SavedMeal[], name: string) => list.find((m) => normalize(m.name) === normalize(name));

/** Enregistre un repas ; un repas du même nom est remplacé. */
export function saveMeal(state: AppState, item: SavedMeal): AppState {
  const old = byName(state.savedMeals, item.name);
  return {
    ...state,
    savedMeals: old ? state.savedMeals.map((m) => (m === old ? { ...item, id: old.id } : m)) : [...state.savedMeals, item],
  };
}

/** Les repas pris d'habitude à ce moment de la journée d'abord. */
export function savedFor(state: AppState, meal: MealId, query = ''): SavedMeal[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return state.savedMeals
    .filter((m) => words.every((w) => normalize(m.name).includes(w)))
    .sort((a, b) => Number(b.meal === meal) - Number(a.meal === meal) || a.name.localeCompare(b.name, 'fr'));
}

/** Les entrées du journal qui correspondent au repas enregistré, ou null s'il n'y est pas en entier. */
export function matching(entries: Entry[], saved: SavedMeal): string[] | null {
  const rest = [...entries];
  const ids: string[] = [];
  for (const item of saved.entries) {
    const i = rest.findLastIndex((e) => same(e, item));
    if (i < 0) return null;
    ids.push(rest.splice(i, 1)[0].id);
  }
  return ids;
}
