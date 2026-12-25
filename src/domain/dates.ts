/** Une journée est identifiée par sa date locale, au format AAAA-MM-JJ. */
export function toKey(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** Midi, pour ne jamais changer de jour lors d'un passage à l'heure d'été ou d'hiver. */
export function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function isKey(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && toKey(fromKey(value)) === value;
}

export function addDays(key: string, n: number): string {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return toKey(d);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86_400_000);
}

const long = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const short = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
const weekday = new Intl.DateTimeFormat('fr-FR', { weekday: 'long' });
const time = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const longDate = (key: string) => cap(long.format(fromKey(key)));
export const shortDate = (key: string) => short.format(fromKey(key));
export const weekdayName = (key: string) => cap(weekday.format(fromKey(key)));
export const clock = (d: Date) => time.format(d);

export function relativeDay(key: string, today: string): string {
  const n = daysBetween(today, key);
  if (n === 0) return 'Aujourd’hui';
  if (n === -1) return 'Hier';
  if (n === 1) return 'Demain';
  return cap(short.format(fromKey(key)));
}
