import { toKey } from './dates';
import { dayTarget, dayEntries, proteinActive, total } from './nutrition';
import { MEALS, type AppState, type MealId } from './types';

/** Heure après laquelle un repas encore vide est considéré comme sauté. La collation reste possible toute la journée. */
const UNTIL: Record<MealId, number> = { breakfast: 11, lunch: 15, dinner: 24, snacks: 24 };
const WEIGHT: Record<MealId, number> = { breakfast: 1, lunch: 1, dinner: 1, snacks: 0.5 };
/** Au-delà, la quantité devient difficile à manger en un repas. */
const MEAL_MAX = 60;

/**
 * Protéines à viser à ce repas, en grammes : ce qui manque encore, réparti sur les repas à venir.
 * null si le réglage est inactif, si ce n'est pas aujourd'hui ou si l'objectif est atteint.
 */
export function proteinAim(state: AppState, key: string, meal: MealId, now: Date): number | null {
  if (!proteinActive(state, now.getFullYear()) || key !== toKey(now)) return null;
  const day = state.days[key];
  const others = total(dayEntries(day)).protein - total(day?.meals[meal] ?? []).protein;
  const missing = dayTarget(state, key, now.getFullYear()).protein - others;
  const open = MEALS.filter((m) => m.id === meal || (!day?.meals[m.id].length && now.getHours() < UNTIL[m.id]));
  const share = (missing * WEIGHT[meal]) / open.reduce((n, m) => n + WEIGHT[m.id], 0);
  const aim = Math.min(MEAL_MAX, Math.round(share / 5) * 5);
  return aim >= 5 ? aim : null;
}

/** Un repas vide dont l'heure est passée ne reçoit plus de conseil. */
export const mealPassed = (meal: MealId, now: Date) => now.getHours() >= UNTIL[meal];
