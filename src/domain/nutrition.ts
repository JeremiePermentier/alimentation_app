import { addDays } from './dates';
import { MEALS, type AppState, type Day, type Entry, type Extra, type Nutrients, type Profile } from './types';

export const ZERO: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

export const EXTRAS = ['fiber', 'sugars', 'salt'] as const;
export type ExtraKey = (typeof EXTRAS)[number];

/** Les valeurs connues seulement, pour les copier avec les macros. */
export function pickExtra(v: Extra): Extra {
  return Object.fromEntries(EXTRAS.filter((k) => v[k] !== undefined).map((k) => [k, v[k]]));
}

export function scale(n: Nutrients, grams: number): Nutrients {
  const k = grams / 100;
  return { kcal: n.kcal * k, protein: n.protein * k, carbs: n.carbs * k, fat: n.fat * k };
}

export function total(entries: Entry[]): Nutrients {
  return entries.reduce((sum, e) => {
    const v = scale(e.per100, e.grams);
    return {
      kcal: sum.kcal + v.kcal,
      protein: sum.protein + v.protein,
      carbs: sum.carbs + v.carbs,
      fat: sum.fat + v.fat,
    };
  }, ZERO);
}

export const emptyDay = (): Day => ({ meals: { breakfast: [], lunch: [], dinner: [], snacks: [] }, water: 0, exercises: [], taken: [] });
export const dayEntries = (day: Day | undefined) => (day ? MEALS.flatMap((m) => day.meals[m.id]) : []);

const ACTIVITY = { low: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };
const SEX = { male: 5, female: -161, unspecified: -78 };
const FLOOR = { male: 1500, female: 1200, unspecified: 1350 };

export const macrosFor = (kcal: number): Nutrients => ({
  kcal,
  carbs: Math.round((kcal * 0.45) / 4),
  protein: Math.round((kcal * 0.25) / 4),
  fat: Math.round((kcal * 0.3) / 9),
});

/** Pas de déficit proposé à un mineur ni à une personne déjà en dessous d'un IMC de 18,5. */
export function deficitBlocked(profile: Profile, weight: number, year: number): 'age' | 'bmi' | null {
  if (profile.goal !== 'lose') return null;
  // On ne connaît que l'année : l'âge minimal possible est retenu.
  if (year - profile.birthYear - 1 < 18) return 'age';
  if (weight / (profile.height / 100) ** 2 < 18.5) return 'bmi';
  return null;
}

/** Besoin quotidien estimé (Mifflin-St Jeor). */
export function formulaNeed(profile: Profile, weight: number, year: number): number {
  const rest = 10 * weight + 6.25 * profile.height - 5 * (year - profile.birthYear) + SEX[profile.sex];
  return rest * ACTIVITY[profile.activity];
}

/** Besoin mesuré, sinon estimé, ajusté selon le but. */
export function computeTarget(profile: Profile, weight: number, year: number, measured: number | null = null): Nutrients {
  const need = measured ?? formulaNeed(profile, weight, year);
  let delta = 0;
  if (profile.goal === 'gain') delta = 300;
  if (profile.goal === 'lose' && !deficitBlocked(profile, weight, year)) delta = -400;
  return macrosFor(Math.max(FLOOR[profile.sex], Math.round((need + delta) / 10) * 10));
}

export function latestWeight(weights: Record<string, number>): number | null {
  const last = Object.keys(weights).sort().at(-1);
  return last ? weights[last] : null;
}

/** De quoi progresser en musculation : 1,6 g par kilo suffit le plus souvent, 2 est le haut de la fourchette. */
export const PROTEIN_CHOICES = [1.6, 1.8, 2] as const;
const PROTEIN_MAX = 0.35;

/** Réservé aux adultes. On ne connaît que l'année : l'âge minimal possible est retenu. */
export const proteinAllowed = (state: AppState, year: number) => !!state.profile && year - state.profile.birthYear - 1 >= 18;
export const proteinActive = (state: AppState, year: number) =>
  state.proteinPerKg !== null && !state.customTarget && proteinAllowed(state, year);

/** Au-delà d'un IMC de 30, le poids en trop n'augmente pas le besoin en protéines. */
function proteinWanted(state: AppState): number {
  const { height, targetWeight } = state.profile!;
  const weight = latestWeight(state.weights) ?? targetWeight;
  return Math.min(weight, 30 * (height / 100) ** 2) * state.proteinPerKg!;
}
export const proteinCapped = (state: AppState, year: number) =>
  proteinActive(state, year) && proteinWanted(state) * 4 > currentTarget(state, year).kcal * PROTEIN_MAX;

/** Mêmes calories et mêmes lipides : les glucides prennent ce qui reste. */
function withProtein(target: Nutrients, state: AppState): Nutrients {
  const protein = Math.round(Math.min(proteinWanted(state), (target.kcal * PROTEIN_MAX) / 4));
  return { ...target, protein, carbs: Math.round((target.kcal - 4 * protein - 9 * target.fat) / 4) };
}

export function currentTarget(state: AppState, year: number): Nutrients {
  if (state.customTarget) return state.customTarget;
  if (!state.profile) return macrosFor(2000);
  const target = computeTarget(state.profile, latestWeight(state.weights) ?? state.profile.targetWeight, year, state.need);
  return proteinActive(state, year) ? withProtein(target, state) : target;
}

/** Budget d'un jour : l'objectif plus les calories des activités, macros augmentées en proportion (protéines fixes en mode musculation). */
export function dayTarget(state: AppState, key: string, year: number): Nutrients {
  const base = currentTarget(state, year);
  const extra = (state.days[key]?.exercises ?? []).reduce((n, e) => n + e.kcal, 0);
  if (!extra) return base;
  const k = (base.kcal + extra) / base.kcal;
  if (proteinActive(state, year)) {
    // Les grammes par kilo tiennent déjà compte de l'entraînement : l'énergie en plus va aux glucides et aux lipides.
    const fat = base.fat * k;
    return { kcal: base.kcal + extra, protein: base.protein, fat, carbs: base.carbs + (extra - 9 * (fat - base.fat)) / 4 };
  }
  return { kcal: base.kcal + extra, protein: base.protein * k, carbs: base.carbs * k, fat: base.fat * k };
}

const tracked = (state: AppState, key: string) => dayEntries(state.days[key]).length > 0;

/** Jours suivis d'affilée. La journée en cours ne casse pas la série tant qu'elle n'est pas finie. */
export function streak(state: AppState, today: string): number {
  let key = tracked(state, today) ? today : addDays(today, -1);
  let n = 0;
  while (tracked(state, key)) {
    n++;
    key = addDays(key, -1);
  }
  return n;
}

export function bestStreak(state: AppState, today: string): number {
  let best = 0;
  let run = 0;
  let previous = '';
  for (const key of Object.keys(state.days).sort()) {
    if (key > today || !tracked(state, key)) continue;
    run = previous && addDays(previous, 1) === key ? run + 1 : 1;
    best = Math.max(best, run);
    previous = key;
  }
  return best;
}
