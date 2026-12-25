import { addDays, daysBetween, fromKey, weekdayName } from './dates';
import { extrasOf } from './extras';
import { dayEntries, dayTarget, EXTRAS, latestWeight, proteinActive, proteinAllowed, type ExtraKey, total } from './nutrition';
import { sum } from './sports';
import { isCreatine } from './supplements';
import { MEALS, type AppState, type Entry, type MealId, type Nutrients } from './types';

export const mondayOf = (key: string) => addDays(key, -((fromKey(key).getDay() + 6) % 7));

export interface Review {
  /** Jours terminés de cette semaine : aujourd'hui n'est pas compté. */
  elapsed: number;
  tracked: number;
  /** Jours notés à moitié, laissés hors des moyennes. */
  partial: number;
  eaten: Nutrients | null;
  /** Moyennes par jour ; null si trop d'aliments ont une valeur inconnue. */
  extras: Record<ExtraKey, number | null>;
  budget: { kcal: number; protein: number } | null;
  /** Jour qui dépasse le plus son budget. */
  top: { key: string; over: number } | null;
  weighings: number;
  weight: number | null;
  /** Écart entre les moyennes des deux semaines, en kg : null sans deux pesées dans chacune. */
  change: number | null;
  minutes: number;
  activeDays: number;
  burned: number;
  supplements: { id: string; name: string; taken: number; days: number }[];
}

const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;

function weekWeights(state: AppState, monday: string, today: string) {
  return Object.keys(state.weights).filter((k) => k >= monday && k <= addDays(monday, 6) && k <= today).map((k) => state.weights[k]);
}

/** Les jours assez remplis pour compter dans les moyennes : au moins la moitié d'un jour habituel. */
function fullDays(state: AppState, keys: string[]) {
  const days = keys.map((key) => ({ key, eaten: total(dayEntries(state.days[key])) })).filter((d) => d.eaten.kcal > 0);
  const usual = days.map((d) => d.eaten.kcal).sort((a, b) => a - b)[Math.floor(days.length / 2)];
  return { tracked: days.length, days: days.filter((d) => d.eaten.kcal >= usual / 2) };
}

/** Une moyenne n'a de sens que si les aliments sans valeur pèsent peu : moins de 10 % des calories. */
function extraMean(state: AppState, days: Entry[][], key: ExtraKey): number | null {
  const all = days.flat();
  if (!all.length) return null;
  const missing = all.filter((e) => extrasOf(state, [e])[key].unknown.length);
  if (total(missing).kcal > 0.1 * total(all).kcal) return null;
  return extrasOf(state, all)[key].value / days.length;
}

const pastDays = (monday: string, today: string) => Array.from({ length: 7 }, (_, i) => addDays(monday, i)).filter((k) => k < today);

export function weekReview(state: AppState, monday: string, today: string): Review {
  const year = fromKey(monday).getFullYear();
  const keys = pastDays(monday, today);
  const { tracked, days } = fullDays(state, keys);
  const target = days.map((d) => dayTarget(state, d.key, year));
  const gaps = days.map((d, i) => ({ key: d.key, over: d.eaten.kcal - target[i].kcal })).sort((a, b) => b.over - a.over);
  const now = weekWeights(state, monday, today);
  const before = weekWeights(state, addDays(monday, -7), today);
  // L'activité d'aujourd'hui est déjà faite : elle compte.
  const active = [...keys, ...(mondayOf(today) === monday ? [today] : [])].map((k) => state.days[k]?.exercises ?? []).filter((l) => l.length);
  return {
    elapsed: keys.length,
    tracked,
    partial: tracked - days.length,
    eaten: days.length ? {
      kcal: mean(days.map((d) => d.eaten.kcal)), protein: mean(days.map((d) => d.eaten.protein)),
      carbs: mean(days.map((d) => d.eaten.carbs)), fat: mean(days.map((d) => d.eaten.fat)),
    } : null,
    extras: Object.fromEntries(EXTRAS.map((k) => [k, extraMean(state, days.map((d) => dayEntries(state.days[d.key])), k)])) as Review['extras'],
    budget: days.length ? { kcal: mean(target.map((t) => t.kcal)), protein: mean(target.map((t) => t.protein)) } : null,
    top: gaps[0] ?? null,
    weighings: now.length,
    weight: now.length ? mean(now) : null,
    change: now.length > 1 && before.length > 1 ? mean(now) - mean(before) : null,
    minutes: active.reduce((n, l) => n + sum(l, 'minutes'), 0),
    activeDays: active.length,
    burned: active.reduce((n, l) => n + sum(l, 'kcal'), 0),
    supplements: state.supplements.flatMap((s) => {
      // On ne compte qu'à partir de la première prise : avant, le complément n'existait pas encore.
      const first = Object.keys(state.days).filter((k) => state.days[k].taken.includes(s.id)).sort()[0];
      const since = first ? keys.filter((k) => k >= first) : [];
      return since.length ? [{ id: s.id, name: s.name, days: since.length, taken: since.filter((k) => state.days[k]?.taken.includes(s.id)).length }] : [];
    }),
  };
}

/** Le repas principal qui apporte le moins de protéines, parmi ceux notés au moins un jour sur deux. */
function weakestMeal(state: AppState, monday: string, today: string): { meal: MealId; protein: number } | null {
  const { days } = fullDays(state, pastDays(monday, today));
  const list = MEALS.filter((m) => m.id !== 'snacks').flatMap((m) => {
    const eaten = days.map((d) => state.days[d.key].meals[m.id]).filter((l) => l.length).map((l) => total(l).protein);
    return eaten.length >= days.length / 2 ? [{ meal: m.id, protein: mean(eaten) }] : [];
  });
  return list.length > 1 ? list.reduce((a, b) => (b.protein < a.protein ? b : a)) : null;
}

export interface Advice { title: string; text: string; action?: { to: string; name: string } }

const MEAL: Record<MealId, string> = { breakfast: 'Le petit-déjeuner', lunch: 'Le déjeuner', dinner: 'Le dîner', snacks: 'La collation' };
const EXAMPLE: Record<MealId, string> = {
  breakfast: 'deux œufs ou 200 g de fromage blanc y ajoutent environ 15 g', lunch: 'une demi-boîte de thon y ajoute environ 17 g',
  dinner: 'une demi-boîte de thon y ajoute environ 17 g', snacks: '',
};
const round = (n: number, step: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n / step) * step);

/** Un seul conseil : le plus utile cette semaine. */
export function weekAdvice(state: AppState, monday: string, today: string): Advice {
  const r = weekReview(state, monday, today);
  const goal = state.profile?.goal ?? 'maintain';
  if (r.elapsed < 3) return { title: 'La semaine commence', text: 'Le conseil arrive après trois jours.' };
  if (!r.eaten || !r.budget || r.tracked < r.elapsed * 0.6) {
    return { title: 'Notez un peu plus de jours', text: `Repas notés ${r.tracked} ${r.tracked > 1 ? 'jours' : 'jour'} sur ${r.elapsed}. Un repas enregistré s’ajoute en un geste : commencez par votre petit-déjeuner habituel.` };
  }
  const weight = latestWeight(state.weights) ?? 70;
  if (r.change !== null && r.change < -0.01 * weight) {
    return { title: 'Votre poids baisse vite', text: 'Plus de 1 % en une semaine. Une partie est souvent de l’eau, mais si cela continue, mangez un peu plus pour préserver vos muscles. Si vous ne cherchez pas à maigrir, parlez-en à un médecin.' };
  }
  const gap = r.eaten.kcal - r.budget.kcal;
  if (goal === 'lose' && gap < -0.2 * r.budget.kcal) {
    return { title: 'Mangez un peu plus', text: `Vous êtes en moyenne ${round(-gap, 10)} kcal sous votre objectif, qui prévoit déjà un déficit. Aller plus bas fait surtout perdre du muscle et de l’énergie.` };
  }
  if ((proteinActive(state, fromKey(monday).getFullYear()) || state.customTarget) && r.eaten.protein < 0.85 * r.budget.protein) {
    const weak = weakestMeal(state, monday, today);
    return {
      title: 'Ajoutez des protéines',
      text: `Il vous manque en moyenne ${round(r.budget.protein - r.eaten.protein, 1)} g par jour.${weak ? ` ${MEAL[weak.meal]} en apporte le moins (${round(weak.protein, 1)} g) : ${EXAMPLE[weak.meal]}.` : ''}`,
    };
  }
  // Si le poids va dans le sens voulu, l'écart de calories n'a pas besoin d'être corrigé.
  const onTrack = r.change !== null && (goal === 'lose' ? r.change < -0.1 : goal === 'gain' ? r.change > 0.1 : Math.abs(r.change) < 0.3);
  if (!onTrack && goal !== 'gain' && gap > 0.1 * r.budget.kcal) {
    const peak = r.top && r.top.over > 1.5 * gap ? ` ${weekdayName(r.top.key)} compte le plus, avec ${round(r.top.over, 10)} kcal de plus : prévoir ce repas-là suffit souvent.` : ' « Que manger ? » vous propose des plats qui rentrent dans votre budget.';
    return { title: 'Un peu au-dessus de l’objectif', text: `En moyenne ${round(gap, 10)} kcal de plus par jour.${peak}` };
  }
  if (!onTrack && goal !== 'lose' && gap < -0.1 * r.budget.kcal) {
    return { title: 'Mangez un peu plus', text: `Il vous manque en moyenne ${round(-gap, 10)} kcal par jour${goal === 'gain' ? ' pour prendre du poids' : ''}. Une collation régulière est le plus simple à tenir.` };
  }
  const missed = r.supplements.filter((s) => s.days >= 3 && s.taken < 0.8 * s.days).sort((a, b) => Number(isCreatine(b.name)) - Number(isCreatine(a.name)))[0];
  if (missed) {
    return {
      title: `${missed.name} : plus de régularité`,
      text: `Pris ${missed.taken} ${missed.taken > 1 ? 'jours' : 'jour'} sur ${missed.days}.${isCreatine(missed.name) ? ' La créatine agit par accumulation : la prendre tous les jours compte plus que l’heure.' : ''} Un rappel peut aider.`,
      action: { to: `/complement/${missed.id}`, name: 'Régler un rappel' },
    };
  }
  if (proteinAllowed(state, fromKey(monday).getFullYear()) && r.extras.fiber !== null && r.extras.fiber < 20) {
    return { title: 'Un peu plus de fibres', text: `En moyenne ${round(r.extras.fiber, 1)} g par jour, pour 30 g conseillés. Une portion de lentilles, du pain complet à la place du blanc ou un fruit entier par jour aident vite. Augmentez petit à petit, en buvant assez.` };
  }
  if (r.weighings < 3) return { title: 'Pesez-vous un peu plus souvent', text: 'Trois pesées par semaine, le matin, suffisent pour voir une vraie tendance et mesurer votre besoin réel.', action: { to: '/progres', name: 'Noter mon poids' } };
  return { title: 'Continuez comme ça', text: 'Vos repas et votre poids vont dans le sens de votre but. Rien à changer cette semaine.' };
}

/** Le bilan de la semaine finie s'annonce du lundi au mercredi, une seule fois. */
export function reviewToAnnounce(state: AppState, today: string): string | null {
  const monday = mondayOf(today);
  const last = addDays(monday, -7);
  if (daysBetween(monday, today) > 2 || state.reviewSeen === last) return null;
  return weekReview(state, last, today).tracked >= 3 ? last : null;
}
