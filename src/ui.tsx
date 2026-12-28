import { useEffect, useState, type ReactNode } from 'react';
import type { Entry } from './domain/types';
import { back, navigate } from './router';

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
export const int = (n: number) => nf.format(Math.round(n));
export const dec = (n: number) => nf1.format(n);
/** Un volume en ml, affiché en litres (les verres font 0,25 L). */
const nf2 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
export const litres = (ml: number) => nf2.format(ml / 1000);

export const portions = (n: number) => `${dec(n)} ${n >= 2 ? 'parts' : 'part'}`;
export const quantity = (e: Entry) => (e.unit === 'serving' ? portions(e.grams / 100) : `${dec(e.grams)} g`);

/** Un état gardé dans l'historique : il est encore là quand on revient sur la page. */
export function useHistoryState<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => history.state?.[key] ?? initial);
  return [value, (v) => {
    setValue(v);
    history.replaceState({ ...history.state, [key]: v }, '');
  }];
}

/** Accepte la virgule comme le point. Renvoie null si la saisie n'est pas un nombre entre min et max. */
export function parseNum(text: string, min: number, max: number): number | null {
  const clean = text.replace(/[\s\u202f\u00a0]/g, '').replace(',', '.');
  if (!/^\d+(\.\d*)?$/.test(clean)) return null;
  const n = Number(clean);
  return n >= min && n <= max ? n : null;
}

/** L'heure courante, rafraîchie régulièrement et au retour dans l'application. */
export function useNow(interval = 30_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, interval);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [interval]);
  return now;
}

const PATHS = {
  journal: 'M5 4h11l3 3v13H5zM9 11h6M9 15h6',
  fast: 'M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9v4l3 2M9 2h6',
  progress: 'M4 19h16M5 15l5-5 4 3 6-7',
  scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9v6M12 9v6M16 9v6',
  sport: 'M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10',
  recipes: 'M4 11h16a8 8 0 0 1-16 0zM8 7V4M12 7V3M16 7V4',
  target: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-5 4-7 8-7s7 2 8 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  swap: 'M4 8h14l-4-4M20 16H6l4 4',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l5 5 9-10',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 16l4 4',
  heart: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
  paste: 'M9 5H6v15h12V5h-3M9 3h6v4H9zM12 10v6M9 14l3 3 3-3',
  edit: 'M4 20l1-5L16 4l4 4L9 19z',
};

export function Icon({ name, size = 22, className }: { name: keyof typeof PATHS; size?: number; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function IconButton({ icon, label, onClick, tone = '', disabled, pressed }: {
  icon: keyof typeof PATHS; label: string; onClick: () => void; tone?: string; disabled?: boolean; pressed?: boolean;
}) {
  // L'icône rebondit quand le bouton change d'état (ajouté, favori), pas à l'arrivée sur la page.
  const look = icon + tone;
  const [first] = useState(look);
  return (
    <button type="button" className={`icon-btn ${tone}`} aria-label={label} aria-pressed={pressed} onClick={onClick} disabled={disabled}>
      <Icon key={look} name={icon} className={look === first ? undefined : 'pop'} />
    </button>
  );
}

export function PageHeader({ title, sub, parent, children }: { title: string; sub?: string; parent: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      <IconButton icon="back" label="Retour" tone="white" onClick={() => back(parent)} />
      <div className="grow">
        <h1>{title}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {children}
    </header>
  );
}

export function Choices<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; name: string; sub?: string }[]; onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="choices">
      {options.map((o) => (
        <button type="button" key={o.value} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          <span>{o.name}</span>
          {o.sub && <small>{o.sub}</small>}
        </button>
      ))}
    </div>
  );
}

export function Field({ label, unit, value, onChange, error, text }: {
  label: string; unit?: string; value: string; onChange: (v: string) => void; error?: string | false; text?: boolean;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-input">
        <input inputMode={text ? 'text' : 'decimal'} autoComplete="off" value={value} aria-invalid={!!error} onChange={(e) => onChange(e.target.value)} />
        {unit && <span className="muted">{unit}</span>}
      </span>
      {error && <span className="error">{error}</span>}
    </label>
  );
}

const TABS = [
  { to: '/', icon: 'journal', name: 'Journal' },
  { to: '/jeune', icon: 'fast', name: 'Jeûne' },
  { to: '/recettes', icon: 'recipes', name: 'Recettes' },
  { to: '/progres', icon: 'progress', name: 'Progrès' },
  { to: '/objectifs', icon: 'target', name: 'Objectifs' },
] as const;

export function Tabs({ active }: { active: string }) {
  return (
    <nav className="tabs" aria-label="Navigation principale">
      {TABS.map((t) => (
        <button type="button" key={t.to} aria-current={t.to === active ? 'page' : undefined} onClick={() => navigate(t.to)}>
          <Icon name={t.icon} />
          {t.name}
        </button>
      ))}
    </nav>
  );
}
