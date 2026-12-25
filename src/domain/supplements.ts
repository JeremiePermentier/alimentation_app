import { addDays } from './dates';
import { total } from './nutrition';
import type { Reminder } from './reminders';
import { MEALS, type AppState, type MealId, type Supplement } from './types';

/** Propositions du formulaire. La dose reste à vérifier sur l'emballage, sauf pour la créatine. */
export const SUGGESTIONS = [
  { name: 'Créatine', dose: '3 g' },
  { name: 'Vitamine D', dose: '' },
  { name: 'Oméga-3', dose: '' },
  { name: 'Magnésium', dose: '' },
] as const;

export const isCreatine = (name: string) => /^cr[ée]atine/i.test(name.trim());

export const MEAL_TIMES: Record<MealId, string> = { breakfast: '08:00', lunch: '12:30', dinner: '19:30', snacks: '16:30' };
export const WITH_MEAL: Record<MealId, string> = {
  breakfast: 'avec le petit-déjeuner', lunch: 'avec le déjeuner', dinner: 'avec le dîner', snacks: 'avec la collation',
};

export const reminderId = (s: Supplement) => `s-${s.id}`;
export const supplementReminder = (s: Supplement): Reminder =>
  ({ id: reminderId(s), name: s.name, title: `Prendre : ${s.name}`, time: MEAL_TIMES[s.meal], every: 'day' });

const DAYS = 14;
/**
 * Le repas qui apporte le plus de protéines au total sur les deux dernières semaines : il est donc
 * à la fois riche et rarement sauté. null si moins de trois jours sont notés.
 */
export function proteinMeal(state: AppState, today: string): MealId | null {
  const sums = MEALS.map((m) => ({ id: m.id, protein: 0 }));
  let tracked = 0;
  for (let i = 1; i <= DAYS; i++) {
    const day = state.days[addDays(today, -i)];
    if (!day || !MEALS.some((m) => day.meals[m.id].length)) continue;
    tracked++;
    for (const s of sums) s.protein += total(day.meals[s.id]).protein;
  }
  const best = sums.reduce((a, b) => (b.protein > a.protein ? b : a));
  return tracked >= 3 && best.protein > 0 ? best.id : null;
}
