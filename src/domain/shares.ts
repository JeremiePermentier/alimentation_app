import { toKey } from './dates';
import { dayEntries, dayTarget, total } from './nutrition';
import { mealPassed } from './protein';
import { DEFAULT_SHARES, MEALS, type AppState, type MealId, type MealShares } from './types';

/** Un repas sauté se reporte en partie seulement : pas de repas au-delà d'une fois et demie sa part. */
const MOST = 1.5;

export const sharesTotal = (s: MealShares) => MEALS.reduce((n, m) => n + s[m.id], 0);
export const sharesChanged = (s: MealShares) => MEALS.some((m) => s[m.id] !== DEFAULT_SHARES[m.id]);

/**
 * Calories à viser à ce repas : sa part de l'objectif, corrigée de ce qui a été mangé aux autres repas.
 * Une fois le repas noté, ceux qui le suivent ne changent plus son repère.
 */
export function kcalGoal(state: AppState, key: string, meal: MealId, now: Date): number {
  const day = state.days[key];
  const today = toKey(now);
  const target = dayTarget(state, key, now.getFullYear()).kcal;
  const planned = (target * state.mealShares[meal]) / 100;
  const filled = (m: MealId) => !!day?.meals[m].length;
  if (meal === 'snacks' && filled(meal)) return planned;
  const at = MEALS.findIndex((m) => m.id === meal);
  const open = MEALS.filter((m, i) => {
    if (m.id === meal) return true;
    if (filled(meal) && i > at) return m.id !== 'snacks' || !filled('snacks');
    return !filled(m.id) && key >= today && !(key === today && mealPassed(m.id, now));
  });
  const eaten = MEALS.filter((m) => !open.includes(m)).reduce((n, m) => n + total(day?.meals[m.id] ?? []).kcal, 0);
  const sum = open.reduce((n, m) => n + state.mealShares[m.id], 0);
  if (!sum) return 0;
  return Math.max(0, Math.min(planned * MOST, ((target - eaten) * state.mealShares[meal]) / sum));
}

/** Ce que ce repas peut encore apporter, sans dépasser ce qui reste pour la journée. */
export function kcalLeft(state: AppState, key: string, meal: MealId, now: Date): number {
  const day = state.days[key];
  const rest = dayTarget(state, key, now.getFullYear()).kcal - total(dayEntries(day)).kcal;
  return Math.max(0, Math.min(rest, kcalGoal(state, key, meal, now) - total(day?.meals[meal] ?? []).kcal));
}

/** Arrondi à 10 : le repère est approximatif. */
export const tens = (n: number) => Math.round(n / 10) * 10;
