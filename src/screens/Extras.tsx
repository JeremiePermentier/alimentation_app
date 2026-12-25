import { EXTRA_INFO, extrasOf, type Extras } from '../domain/extras';
import { EXTRAS, proteinAllowed } from '../domain/nutrition';
import type { Entry } from '../domain/types';
import { useAppState } from '../store';
import { dec, int, useNow } from '../ui';

const grams = (key: string, n: number) => (key === 'salt' ? dec(n) : int(n));
const names = (list: string[]) => (list.length > 3 ? `${list.slice(0, 3).join(', ')} et ${list.length - 3} de plus` : list.join(', '));

/** Les aliments sans valeur connue, à dire plutôt qu'à compter pour zéro. */
function Unknown({ extras }: { extras: Extras }) {
  const list = [...new Set(EXTRAS.flatMap((k) => extras[k].unknown))];
  return list.length > 0 && <p className="muted">Valeurs en partie inconnues, donc total incomplet : {names(list)}.</p>;
}

/** Le suivi du jour, avec les repères pour un adulte. */
export function ExtrasCard({ entries }: { entries: Entry[] }) {
  const state = useAppState();
  const adult = proteinAllowed(state, useNow().getFullYear());
  if (!entries.length) return null;
  const extras = extrasOf(state, entries);
  return (
    <section className="card extras" aria-label="Fibres, sucres et sel">
      <div className="macros">
        {EXTRAS.map((k) => {
          const { name, limit, least } = EXTRA_INFO[k];
          const { value } = extras[k];
          return (
            <div key={k}>
              <span>{name}</span>
              {adult && <div className="bar"><div className={!least && value > limit ? 'over' : ''} style={{ width: `${Math.min(100, (value / limit) * 100)}%` }} /></div>}
              <b>{grams(k, value)} g</b>
              {adult && <small>{least ? 'viser' : 'maximum'} {limit} g</small>}
            </div>
          );
        })}
      </div>
      <Unknown extras={extras} />
    </section>
  );
}

/** Les trois lignes d'une fiche, pour une quantité donnée. */
export function ExtraRows({ entry }: { entry: Entry }) {
  const extras = extrasOf(useAppState(), [entry]);
  return EXTRAS.map((k) => {
    const { value, unknown } = extras[k];
    const none = unknown.length > 0 && (entry.unit !== 'serving' || value === 0);
    return <div key={k}><dt>{EXTRA_INFO[k].name}</dt><dd>{none ? 'non connu' : `${unknown.length ? 'au moins ' : ''}${dec(value)} g`}</dd></div>;
  });
}

export function MealExtras({ entries }: { entries: Entry[] }) {
  const extras = extrasOf(useAppState(), entries);
  return EXTRAS.map((k) => <div key={k}><dt>{EXTRA_INFO[k].name}</dt><dd>{extras[k].unknown.length && !extras[k].value ? 'non connu' : `${extras[k].unknown.length ? 'au moins ' : ''}${dec(extras[k].value)} g`}</dd></div>);
}
