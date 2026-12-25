import { addDays, daysBetween, longDate, relativeDay, toKey } from '../domain/dates';
import { currentTarget, dayEntries, dayTarget, emptyDay, total } from '../domain/nutrition';
import { fromMuscu } from '../domain/muscu';
import { plannedFor } from '../domain/plan';
import { mealPassed, proteinAim } from '../domain/protein';
import { kcalGoal, tens } from '../domain/shares';
import { sum } from '../domain/sports';
import { MEALS } from '../domain/types';
import { navigate, replace } from '../router';
import { updateDay, useAppState } from '../store';
import { AdjustNotice } from './Adjust';
import { ExtrasCard } from './Extras';
import { IdeasButton } from './Ideas';
import { PasteMuscu } from './PasteMuscu';
import { ReviewNotice } from './Review';
import { SupplementsCard } from './Supplement';
import { Icon, IconButton, int, litres, useNow } from '../ui';

const R = 72;
const C = 2 * Math.PI * R;
const GLASS = 250;

export function JournalScreen({ date }: { date?: string }) {
  const state = useAppState();
  const now = useNow();
  const today = toKey(now);
  const key = date ?? today;
  const day = state.days[key] ?? emptyDay();
  const goal = currentTarget(state, now.getFullYear());
  const target = dayTarget(state, key, now.getFullYear());
  const active = sum(day.exercises, 'kcal');
  const eaten = total(dayEntries(day));
  const left = Math.round(target.kcal) - Math.round(eaten.kcal);
  const go = (k: string) => replace(k === today ? '/' : `/jour/${k}`);

  let pos = 0;
  const arcs = MEALS.map((m) => {
    const len = Math.min((total(day.meals[m.id]).kcal / target.kcal) * C, C - pos);
    const arc = { color: m.color, dash: `${Math.max(0, len - 3)} ${C}`, offset: -pos };
    pos += len;
    return arc;
  });
  const macros = [
    ['Glucides', eaten.carbs, target.carbs],
    ['Protéines', eaten.protein, target.protein],
    ['Lipides', eaten.fat, target.fat],
  ] as const;
  const glasses = Math.round(state.waterGoal / GLASS);
  const full = Math.floor(day.water / GLASS);

  return (
    <main className="screen">
      <header className="day-header">
        <IconButton icon="back" label="Jour précédent" tone="white" onClick={() => go(addDays(key, -1))} />
        <button type="button" className="day-title" onClick={() => go(today)} aria-label={`${relativeDay(key, today)}, ${longDate(key)}. Revenir à aujourd’hui`}>
          <h1>{relativeDay(key, today)}</h1>
          <span className="muted">{longDate(key)}</span>
        </button>
        <IconButton icon="next" label="Jour suivant" tone="white" disabled={daysBetween(today, key) >= 7} onClick={() => go(addDays(key, 1))} />
      </header>

      <section className="card dark summary" aria-label="Bilan du jour">
        <div className="summary-top">
          <div className="ring">
            <svg width="164" height="164" viewBox="0 0 164 164" aria-hidden="true">
              <circle cx="82" cy="82" r={R} stroke="#5a3869" />
              {arcs.map((a) => <circle key={a.color} cx="82" cy="82" r={R} stroke={a.color} strokeDasharray={a.dash} strokeDashoffset={a.offset} />)}
            </svg>
            <div className="ring-label"><strong>{int(Math.abs(left))}</strong><span>{left < 0 ? 'kcal en plus' : 'kcal restantes'}</span></div>
          </div>
          <dl>
            <div><dt>Mangées</dt><dd>{int(eaten.kcal)} kcal</dd></div>
            <div><dt>Objectif</dt><dd>{int(goal.kcal)} kcal</dd></div>
            {active > 0 && <div><dt>Activités</dt><dd>+{int(active)} kcal</dd></div>}
          </dl>
        </div>
        <div className="macros">
          {macros.map(([name, v, goal]) => (
            <div key={name}>
              <span>{name}</span>
              <div className="bar"><div style={{ width: `${goal ? Math.min(100, (v / goal) * 100) : 0}%` }} /></div>
              <b>{int(v)} / {int(goal)} g</b>
            </div>
          ))}
        </div>
      </section>

      {key === today && <AdjustNotice />}
      {key === today && <ReviewNotice />}

      <section className="card list" aria-label="Repas">
        {MEALS.map((m) => {
          const items = day.meals[m.id];
          const planned = plannedFor(state, key, m.id).map((p) => p.name).join(', ');
          const goal = tens(kcalGoal(state, key, m.id, now));
          const coming = key > today || (key === today && !mealPassed(m.id, now));
          const aim = items.length || mealPassed(m.id, now) ? null : proteinAim(state, key, m.id, now);
          return (
            <div className="row" key={m.id}>
              <button type="button" className="row-main" onClick={() => navigate(`/${items.length ? 'repas' : 'ajouter'}/${key}/${m.id}`)}>
                <span className="pill" style={{ background: m.color }} />
                <span className="grow">
                  <b>{m.name}</b>
                  <small>{items.map((e) => e.name).join(', ') || (planned ? `Prévu : ${planned}` : !coming ? 'Rien de noté' : goal >= 50 ? `Environ ${int(goal)} kcal${aim ? `, ${aim} g de protéines` : ''}` : state.mealShares[m.id] ? 'Objectif du jour atteint' : 'Rien de prévu')}</small>
                </span>
                {items.length > 0 && <span className="kcal">{int(total(items).kcal)} kcal{goal > 0 && <small>sur {int(goal)}</small>}</span>}
              </button>
              <IconButton icon="plus" label={`Ajouter : ${m.name}`} onClick={() => navigate(`/ajouter/${key}/${m.id}`)} />
            </div>
          );
        })}
      </section>

      <ExtrasCard entries={dayEntries(day)} />

      {key === today && <IdeasButton date={key} now={now} />}

      <section className="card list" aria-label="Activités">
        <div className="row">
          <div className="row-main"><Icon name="sport" /><span className="grow"><b>Activités</b>{!day.exercises.length && <small>Rien pour l’instant</small>}</span></div>
          <IconButton icon="plus" label="Ajouter une activité" onClick={() => navigate(`/activite/${key}`)} />
        </div>
        {day.exercises.map((e) => (
          <div className="row" key={e.id}>
            <button type="button" className="row-main" onClick={() => navigate(`/activite/${key}/${e.id}`)}>
              <span className="grow"><b>{e.name}</b><small>{int(e.minutes)} min{fromMuscu(e) && ', estimation'}</small></span>
              <span className="kcal exercise-kcal">+{int(e.kcal)} kcal</span>
            </button>
          </div>
        ))}
        <PasteMuscu />
      </section>

      <SupplementsCard items={state.supplements} taken={day.taken} onAdd={() => navigate('/complement')} onOpen={(id) => navigate(`/complement/${id}`)}
        onToggle={(id) => updateDay(key, (d) => ({ ...d, taken: d.taken.includes(id) ? d.taken.filter((t) => t !== id) : [...d.taken, id] }))} />

      <section className="card water" aria-label="Eau">
        <div className="between"><b>Eau</b><span>{litres(day.water)} sur {litres(state.waterGoal)} L</span></div>
        <div className="glasses">
          {Array.from({ length: glasses }, (_, i) => (
            <button type="button" key={i} aria-label={`Verre ${i + 1}`} aria-pressed={i < full}
              onClick={() => updateDay(key, (d) => ({ ...d, water: (full === i + 1 ? i : i + 1) * GLASS }))}>
              <svg width="28" height="36" viewBox="0 0 28 36" aria-hidden="true"><path d="M3 3h22l-3 30H6z" fill={i < full ? '#8fc7f5' : 'var(--surface)'} stroke="var(--glass)" strokeWidth="2" strokeLinejoin="round" /></svg>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
