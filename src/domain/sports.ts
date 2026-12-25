import type { AppState, Exercise, Level } from './types';

/**
 * Dépense en MET (1 = repos) pour un effort doux, modéré et intense.
 * Source : Compendium des activités physiques 2024 (pacompendium.com).
 */
export const SPORTS = [
  { id: 'marche', name: 'Marche', met: [2.8, 3.8, 4.8] },
  { id: 'course', name: 'Course', met: [6.5, 9.3, 11.8] },
  { id: 'velo', name: 'Vélo', met: [4, 6.8, 8] },
  { id: 'musculation', name: 'Musculation', met: [3.5, 5, 6] },
  { id: 'natation', name: 'Natation', met: [4.8, 5.8, 8] },
  { id: 'randonnee', name: 'Randonnée', met: [3.8, 5.3, 7.8] },
  { id: 'renforcement', name: 'Gym et circuit', met: [3.5, 5, 7.5] },
  { id: 'yoga', name: 'Yoga', met: [2.3, 2.7, 4] },
  { id: 'rameur', name: 'Rameur', met: [5, 7.5, 11] },
  { id: 'danse', name: 'Danse', met: [3, 5, 7.3] },
  { id: 'football', name: 'Football', met: [3.5, 7, 9.5] },
  { id: 'tennis', name: 'Tennis', met: [4.5, 6.8, 8] },
  { id: 'basket', name: 'Basket', met: [5, 7.5, 8] },
  { id: 'escalade', name: 'Escalade', met: [5, 5.8, 7.3] },
  { id: 'jardinage', name: 'Jardinage', met: [2, 3.8, 5.8] },
] as const satisfies readonly { id: string; name: string; met: readonly [number, number, number] }[];

export const LEVELS: { value: Level; name: string }[] = [
  { value: 'easy', name: 'Doux' }, { value: 'medium', name: 'Modéré' }, { value: 'hard', name: 'Intense' },
];

/** Calories en plus du repos, qui est déjà compté dans l'objectif quotidien : d'où le « - 1 ». */
export function burned(sportId: string, level: Level, minutes: number, weight: number): number | null {
  const sport = SPORTS.find((s) => s.id === sportId);
  if (!sport) return null;
  const met = sport.met[LEVELS.findIndex((l) => l.value === level)];
  return Math.round(((met - 1) * weight * minutes) / 60);
}

/** Le dernier poids connu à cette date, sinon le premier noté ensuite. */
export function weightOn(state: AppState, key: string): number {
  const keys = Object.keys(state.weights).sort();
  const best = keys.filter((k) => k <= key).at(-1) ?? keys[0];
  return best ? state.weights[best] : (state.profile?.targetWeight ?? 70);
}

export const sum = (list: Exercise[] | undefined, what: 'kcal' | 'minutes') => (list ?? []).reduce((n, e) => n + e[what], 0);

/** Le sport noté le plus récemment, pour préremplir le formulaire. */
export function lastExercise(state: AppState): Exercise | undefined {
  const key = Object.keys(state.days).sort().reverse().find((k) => state.days[k].exercises.length);
  return key ? state.days[key].exercises.at(-1) : undefined;
}
