import { addDays, daysBetween } from './dates';
import { computeTarget, currentTarget, dayEntries, formulaNeed, latestWeight, total } from './nutrition';
import { sum } from './sports';
import type { AppState } from './types';

/** Énergie d'un kilo de poids corporel gagné ou perdu, valeur usuelle. */
const KCAL_PER_KG = 7700;
const LONGEST = 35;
export const MIN_DAYS = 14;
export const MIN_WEIGHINGS = 8;
/** Part des jours qui doivent avoir des repas notés. */
const COVERAGE = 0.75;
/** Au-delà de cette incertitude, la mesure ne vaut pas mieux que la formule. */
const MAX_MARGIN = 350;
/** Variation courante du poids d'un jour à l'autre, en kg : évite de croire à une précision de hasard. */
const MIN_NOISE = 0.3;

export interface Measure {
  /** Besoin quotidien sans les séances, en kcal. */
  need: number;
  /** Incertitude (environ 95 %) venant des pesées. */
  margin: number;
  days: number;
  eaten: number;
  exercise: number;
  /** En kg par semaine. */
  trend: number;
}
export type Adjustment =
  | { status: 'waiting'; days: number; weighings: number }
  | { status: 'noisy' }
  /** Écart peu crédible : des repas manquent sans doute. */
  | { status: 'odd' }
  | { status: 'ready'; measure: Measure; target: number; change: boolean };

/** Droite des moindres carrés : pente en kg par jour et son erreur type. */
function slope(points: { x: number; y: number }[]) {
  const n = points.length;
  const mx = points.reduce((a, p) => a + p.x, 0) / n;
  const my = points.reduce((a, p) => a + p.y, 0) / n;
  const sxx = points.reduce((a, p) => a + (p.x - mx) ** 2, 0);
  const b = points.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / sxx;
  const gaps = points.map((p) => p.y - my - b * (p.x - mx));
  const rest = gaps.reduce((a, g) => a + g * g, 0);
  // L'eau et le sel décalent le poids plusieurs jours de suite : des pesées qui se ressemblent en disent
  // moins que des pesées indépendantes. L'incertitude est élargie d'autant, et toujours un peu.
  const linked = rest ? gaps.slice(1).reduce((a, g, i) => a + g * gaps[i], 0) / rest : 0;
  const r = Math.min(0.7, Math.max(0.2, linked + 0.1));
  return { b, error: (Math.max(MIN_NOISE, Math.sqrt(rest / (n - 2))) / Math.sqrt(sxx)) * Math.sqrt((1 + r) / (1 - r)) };
}

function median(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

/** Repas notés entre deux dates incluses, sans les jours manifestement incomplets. */
function intake(state: AppState, from: string, to: string) {
  const days = [];
  for (let k = from; k <= to; k = addDays(k, 1)) {
    const kcal = total(dayEntries(state.days[k])).kcal;
    if (kcal > 0) days.push({ kcal, exercise: sum(state.days[k].exercises, 'kcal') });
  }
  if (!days.length) return days;
  const usual = median(days.map((d) => d.kcal));
  return days.filter((d) => d.kcal >= usual / 2);
}

function measure(state: AppState, from: string, today: string): Measure | null {
  const keys = Object.keys(state.weights).filter((k) => k >= from && k <= today).sort();
  if (keys.length < MIN_WEIGHINGS) return null;
  const [first, last] = [keys[0], keys[keys.length - 1]];
  const span = daysBetween(first, last);
  if (span < MIN_DAYS) return null;
  // La pesée du dernier jour reflète ce qui a été mangé jusqu'à la veille.
  const days = intake(state, first, addDays(last, -1));
  if (days.length < span * COVERAGE) return null;
  const { b, error } = slope(keys.map((k) => ({ x: daysBetween(first, k), y: state.weights[k] })));
  const eaten = days.reduce((n, d) => n + d.kcal, 0) / days.length;
  const exercise = days.reduce((n, d) => n + d.exercise, 0) / days.length;
  return { need: eaten - exercise - b * KCAL_PER_KG, margin: 2 * error * KCAL_PER_KG, days: span, eaten, exercise, trend: b * 7 };
}

/** Compare l'objectif actuel au besoin mesuré sur la plus longue période récente bien remplie. */
export function adjustment(state: AppState, today: string, year: number): Adjustment {
  const { profile } = state;
  const weight = latestWeight(state.weights);
  const start = addDays(today, -LONGEST);
  const waiting: Adjustment = {
    status: 'waiting',
    days: intake(state, start, addDays(today, -1)).length,
    weighings: Object.keys(state.weights).filter((k) => k >= start && k <= today).length,
  };
  if (!profile || weight === null) return waiting;
  let found: Measure | null = null;
  for (let back = LONGEST; back >= MIN_DAYS && !found; back--) found = measure(state, addDays(today, -back), today);
  if (!found) return waiting;
  if (found.margin > MAX_MARGIN) return { status: 'noisy' };
  const ratio = found.need / formulaNeed(profile, weight, year);
  if (ratio < 0.7 || ratio > 1.4) return { status: 'odd' };
  const target = computeTarget(profile, weight, year, found.need).kcal;
  // Un écart plus petit que l'incertitude ne prouve rien.
  const change = Math.abs(target - currentTarget(state, year).kcal) >= Math.max(100, found.margin);
  return { status: 'ready', measure: found, target, change };
}

/** Proposition à signaler dans le journal : pas à qui a fixé son objectif, ni dans les deux semaines après un refus. */
export function shouldNotify(state: AppState, a: Adjustment, today: string): boolean {
  if (a.status !== 'ready' || !a.change || state.customTarget) return false;
  return !state.needLater || daysBetween(state.needLater, today) >= 14;
}
