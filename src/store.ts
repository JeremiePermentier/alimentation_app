import { useSyncExternalStore } from 'react';
import { emptyDay, pickExtra } from './domain/nutrition';
import { followJournal } from './domain/pantry';
import { initialState, parseState } from './domain/state';
import type { AppState, Day, Entry, Food, MealId } from './domain/types';

const KEY = 'app-alimentation';

function load(): AppState {
  const raw = localStorage.getItem(KEY);
  if (!raw) return initialState();
  try {
    const parsed = parseState(JSON.parse(raw));
    if (parsed) return parsed;
  } catch {
    /* traité ci-dessous */
  }
  // Données illisibles : on les met de côté plutôt que de les écraser.
  localStorage.setItem(`${KEY}-illisible`, raw);
  return initialState();
}

let state = load();
let saveFailed = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

// Un autre onglet a modifié les données.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    state = load();
    emit();
  }
});

export const getState = () => state;
export const useAppState = () => useSyncExternalStore(subscribe, () => state);
export const useSaveFailed = () => useSyncExternalStore(subscribe, () => saveFailed);

export function update(change: (s: AppState) => AppState) {
  state = followJournal(state, change(state));
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    saveFailed = false;
  } catch {
    saveFailed = true;
  }
  emit();
}

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function updateDay(key: string, change: (d: Day) => Day) {
  update((s) => ({ ...s, days: { ...s.days, [key]: change(s.days[key] ?? emptyDay()) } }));
}

export function updateMeal(key: string, meal: MealId, change: (entries: Entry[]) => Entry[]) {
  updateDay(key, (d) => ({ ...d, meals: { ...d.meals, [meal]: change(d.meals[meal]) } }));
}

export function addFood(key: string, meal: MealId, food: Food, grams: number) {
  const { kcal, protein, carbs, fat } = food;
  const entry: Entry = { id: newId(), foodId: food.id, name: food.name, grams, per100: { kcal, protein, carbs, fat, ...pickExtra(food) } };
  updateMeal(key, meal, (list) => [...list, entry]);
}

export function toggleFavorite(id: string) {
  update((s) => ({
    ...s,
    favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
  }));
}
