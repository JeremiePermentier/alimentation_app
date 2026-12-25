import { addDays, toKey } from './dates';

export interface Reminder {
  id: string;
  name: string;
  title: string;
  time: string;
  every: 'day' | 'week' | 'month';
}

/** Rappels proposés. L'identifiant entre dans l'UID : le changer créerait des doublons au prochain import. */
export const REMINDERS: Reminder[] = [
  { id: 'breakfast', name: 'Petit-déjeuner', title: 'Noter le petit-déjeuner', time: '08:30', every: 'day' },
  { id: 'water-am', name: 'Eau, matin', title: 'Boire un verre d’eau', time: '10:30', every: 'day' },
  { id: 'lunch', name: 'Déjeuner', title: 'Noter le déjeuner', time: '13:30', every: 'day' },
  { id: 'water-pm', name: 'Eau, après-midi', title: 'Boire un verre d’eau', time: '16:00', every: 'day' },
  { id: 'dinner', name: 'Dîner', title: 'Noter le dîner', time: '20:30', every: 'day' },
  { id: 'fast', name: 'Début du jeûne', title: 'Commencer le jeûne', time: '21:00', every: 'day' },
  { id: 'weight', name: 'Pesée', title: 'Se peser', time: '07:30', every: 'week' },
  { id: 'backup', name: 'Sauvegarde', title: 'Sauvegarder l’application Alimentation', time: '19:00', every: 'month' },
];

/** 1 = lundi … 7 = dimanche. */
export const WEEKDAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const CODES = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

export const isTime = (v: unknown): v is string => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

export const rule = (r: Reminder, weekday: number) =>
  r.every === 'day' ? 'RRULE:FREQ=DAILY'
    : r.every === 'week' ? `RRULE:FREQ=WEEKLY;BYDAY=${CODES[weekday - 1]}`
      : 'RRULE:FREQ=MONTHLY;BYMONTHDAY=1';

/** Première échéance à venir : elle doit respecter la règle de répétition. */
export function firstDate(r: Reminder, time: string, weekday: number, now: Date): string {
  const clock = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  let key = toKey(now);
  if (time <= clock) key = addDays(key, 1);
  const fits = (k: string) => {
    if (r.every === 'day') return true;
    if (r.every === 'month') return k.endsWith('-01');
    return (new Date(`${k}T12:00:00Z`).getUTCDay() || 7) === weekday;
  };
  while (!fits(key)) key = addDays(key, 1);
  return key;
}

const stamp = (key: string, time: string) => `${key.replaceAll('-', '')}T${time.replace(':', '')}00`;
const escape = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

/**
 * Même horaire, même UID : pas de doublon. L'horaire en fait partie car le calendrier d'iOS ignore
 * sans rien dire un événement déjà connu, même si son heure a changé.
 */
const uid = (r: Reminder, time: string, weekday: number) =>
  `${r.id}-${time.replace(':', '')}${r.every === 'week' ? `-${weekday}` : ''}@app-alimentation`;

/** Fichier iCalendar (RFC 5545). L'heure est « flottante » : elle suit le fuseau du téléphone. */
export function calendarFile(reminders: Reminder[], times: Record<string, string>, weekday: number, now: Date): string {
  const utc = now.toISOString().replace(/[-:]|\.\d+/g, '');
  const events = reminders.filter((r) => times[r.id]).flatMap((r) => [
    'BEGIN:VEVENT',
    `UID:${uid(r, times[r.id], weekday)}`,
    `DTSTAMP:${utc}`,
    `DTSTART:${stamp(firstDate(r, times[r.id], weekday, now), times[r.id])}`,
    'DURATION:PT5M',
    rule(r, weekday),
    `SUMMARY:${escape(r.title)}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escape(r.title)}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
  ]);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mon alimentation//Rappels//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...events, 'END:VCALENDAR', ''].join('\r\n');
}

/** Lien qui ouvre Google Agenda sur un rappel prérempli. */
export function googleLink(r: Reminder, time: string, weekday: number, now: Date, zone: string): string {
  const start = stamp(firstDate(r, time, weekday, now), time);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: r.title, dates: `${start}/${start}`, ctz: zone, recur: rule(r, weekday), trp: 'false' });
  return `https://calendar.google.com/calendar/render?${q}`;
}
