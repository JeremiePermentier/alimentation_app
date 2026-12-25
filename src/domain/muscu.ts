import { toKey } from './dates';
import { emptyDay } from './nutrition';
import { burned, weightOn } from './sports';
import type { AppState, Exercise } from './types';

const SPORT = 'musculation';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null;
const isTime = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0 && v < 8e15;
const items = (v: unknown) => (Array.isArray(v) ? v.filter(isObj) : []);

/** Au-delà, la séance est sans doute restée ouverte : on compte trois minutes par série. */
const LONGEST = 180;
function minutesOf(s: Obj): number {
  const minutes = Math.round((Number(s.end) - Number(s.start)) / 60_000);
  if (minutes <= LONGEST) return Math.max(1, minutes);
  const sets = typeof s.sets === 'number' ? s.sets : items(s.exercises).reduce((n, e) => n + items(e.sets).length, 0);
  return Math.min(LONGEST, Math.max(10, sets * 3));
}

/**
 * Reprend les séances et les pesées encore inconnues. Chacune n'est lue qu'une fois : ce que l'on
 * modifie ou supprime ensuite dans le journal n'est pas rétabli. Renvoie le même état s'il n'y a rien de neuf.
 */
export function importMuscu(state: AppState, data: unknown, today: string): AppState {
  if (!isObj(data)) return state;
  const seen = new Set(state.muscuSeen);
  const isNew = (v: Obj) => typeof v.id === 'string' && !seen.has(v.id);
  const weighings = items(data.weights).filter((w) => isNew(w) && isTime(w.d) && typeof w.kg === 'number' && w.kg >= 25 && w.kg <= 350);
  const sessions = items(data.history).filter((s) => isNew(s) && isTime(s.start) && isTime(s.end) && s.end >= s.start);
  if (!weighings.length && !sessions.length) return state;

  const next: AppState = { ...state, weights: { ...state.weights }, days: { ...state.days } };
  for (const w of weighings) {
    seen.add(w.id as string);
    const key = toKey(new Date(w.d as number));
    // Une pesée passée déjà notée ici est gardée ; celle du jour suit la dernière saisie.
    if (key === today || next.weights[key] === undefined) next.weights[key] = w.kg as number;
  }
  for (const s of sessions) {
    seen.add(s.id as string);
    const key = toKey(new Date(s.start as number));
    const day = next.days[key] ?? emptyDay();
    // Séance déjà notée à la main ce jour-là : la reprendre la compterait deux fois.
    if (day.exercises.some((e) => e.sport === SPORT && !fromMuscu(e))) continue;
    const minutes = minutesOf(s);
    const name = typeof s.name === 'string' && s.name.trim() ? `Muscu : ${s.name.trim().slice(0, 50)}` : 'Musculation';
    const exercise: Exercise = {
      id: `${PREFIX}${s.id}`, sport: SPORT, name, level: 'medium', minutes, kcal: burned(SPORT, 'medium', minutes, weightOn(next, key)) ?? 0,
    };
    next.days[key] = { ...day, exercises: [...day.exercises, exercise] };
  }
  next.muscuSeen = [...seen];
  return next;
}

const PREFIX = 'muscu-';
export const fromMuscu = (e: Exercise) => e.id.startsWith(PREFIX);

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`;

/**
 * Lit le texte copié par Muscu (« Copier pour Alimentation »), ou le contenu d'une de ses sauvegardes.
 * Il contient tout l'historique : une séance oubliée est donc rattrapée la fois suivante.
 * Renvoie null si le texte vient d'ailleurs.
 */
export function readPaste(state: AppState, text: string, today: string): { state: AppState; message: string } | null {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObj(data) || !Array.isArray(data.history)) return null;
  const next = importMuscu(state, data, today);
  if (next === state) return { state, message: 'Tout est déjà à jour.' };
  const count = (s: AppState) => Object.values(s.days).reduce((n, d) => n + d.exercises.filter(fromMuscu).length, 0);
  const sessions = count(next) - count(state);
  const weighings = Object.keys(next.weights).filter((k) => next.weights[k] !== state.weights[k]).length;
  const added = [sessions && plural(sessions, 'séance'), weighings && plural(weighings, 'pesée')].filter(Boolean).join(' et ');
  if (!added) return { state: next, message: 'Rien à ajouter : c’est déjà noté dans votre journal.' };
  return { state: next, message: `${added} ajoutée${sessions + weighings > 1 ? 's' : ''}.` };
}
