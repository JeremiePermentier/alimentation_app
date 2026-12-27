import { useState } from 'react';
import { addDays, daysBetween, relativeDay, shortDate, toKey, weekdayName } from '../domain/dates';
import { bestStreak, currentTarget, dayEntries, dayTarget, latestWeight, streak, total } from '../domain/nutrition';
import { sum } from '../domain/sports';
import { Count } from '../juice';
import { update, useAppState } from '../store';
import { navigate } from '../router';
import { dec, Icon, int, parseNum, useNow } from '../ui';

const W = 326;
const TOP = 12;
const BOTTOM = 108;

function WeightChart({ points, target, today }: { points: [string, number][]; target: number; today: string }) {
  const values = [...points.map((p) => p[1]), target];
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const first = points[0][0];
  const days = Math.max(1, daysBetween(first, today));
  const x = (key: string) => (points.length === 1 ? W / 2 : 8 + (daysBetween(first, key) / days) * (W - 16));
  const y = (v: number) => BOTTOM - ((v - min) / range) * (BOTTOM - TOP);
  const [lastKey, last] = points[points.length - 1];
  const ty = y(target);
  return (
    <svg className="chart" viewBox={`0 0 ${W} 136`} role="img" aria-label={`Poids : de ${dec(points[0][1])} à ${dec(last)} kg depuis le ${shortDate(first)}`}>
      <path d={`M0 ${ty}H${W}`} stroke="var(--field)" strokeWidth="1.5" strokeDasharray="4 5" />
      <text x="0" y={ty < 30 ? ty + 16 : ty - 6}>Objectif {dec(target)} kg</text>
      <polyline className="weight-line" pathLength={1} points={points.map(([k, v]) => `${x(k)},${y(v)}`).join(' ')} fill="none" stroke="var(--curve)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(lastKey)} cy={y(last)} r="7" fill="#ddf25b" stroke="var(--curve)" strokeWidth="3" />
      {points.length > 1 && <><text x="0" y="132">{shortDate(first)}</text><text x={W} y="132" textAnchor="end">Aujourd’hui</text></>}
    </svg>
  );
}

export function ProgressScreen() {
  const state = useAppState();
  const now = useNow();
  const today = toKey(now);
  const target = currentTarget(state, now.getFullYear()).kcal;
  const [selected, setSelected] = useState(6);
  const [text, setText] = useState('');
  const [error, setError] = useState(false);

  const weight = latestWeight(state.weights);
  const points = Object.entries(state.weights).filter(([k]) => k <= today && k >= addDays(today, -90)).sort(([a], [b]) => a.localeCompare(b));
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = addDays(today, i - 6);
    return { key, name: weekdayName(key), kcal: total(dayEntries(state.days[key])).kcal, budget: dayTarget(state, key, now.getFullYear()).kcal, minutes: sum(state.days[key]?.exercises, 'minutes'), active: sum(state.days[key]?.exercises, 'kcal') };
  });
  const max = Math.max(target, ...week.map((d) => d.kcal));
  const day = week[selected];
  const minutes = week.reduce((n, d) => n + d.minutes, 0);
  const sessions = week.filter((d) => d.minutes > 0).length;
  const run = streak(state, today);

  const saveWeight = () => {
    const v = parseNum(text, 25, 350);
    setError(v === null);
    if (v === null) return;
    update((s) => ({ ...s, weights: { ...s.weights, [today]: Math.round(v * 10) / 10 } }));
    setText('');
  };

  return (
    <main className="screen">
      <h1>Progrès</h1>
      <button type="button" className="btn outline" onClick={() => navigate('/bilan')}><Icon name="progress" />Bilan de la semaine</button>
      <section className="card">
        <h2>Poids</h2>
        <strong className="big">{weight === null ? 'Non renseigné' : <><Count value={weight} format={dec} /> kg</>}</strong>
        {points.length > 0 && <WeightChart points={points} target={state.profile!.targetWeight} today={today} />}
        <form className="inline-form" onSubmit={(e) => { e.preventDefault(); saveWeight(); }}>
          <label className="field-input"><input inputMode="decimal" autoComplete="off" aria-label="Poids du jour en kilos" placeholder="Poids du jour" value={text} onChange={(e) => setText(e.target.value)} /><span className="muted">kg</span></label>
          <button type="submit" className="btn lime">Noter</button>
        </form>
        {error && <p className="error">Entrez un poids entre 25 et 350 kg.</p>}
      </section>
      <section className="card">
        <h2>Calories, 7 derniers jours</h2>
        <p className="muted">{selected === 6 ? relativeDay(day.key, today) : day.name} : {day.kcal ? `${int(day.kcal)} kcal sur ${int(day.budget)}` : 'rien de noté'}</p>
        <div className="week">
          <div className="week-target" style={{ bottom: 24 + (target / max) * 120 }} />
          {week.map((d, i) => (
            <button type="button" key={d.key} aria-pressed={i === selected} aria-label={`${d.name}, ${int(d.kcal)} kcal`} onClick={() => setSelected(i)}>
              <span className="week-bar" style={{ height: Math.max(3, (d.kcal / max) * 120), animationDelay: `${120 + i * 40}ms` }} />
              <span>{d.name[0]}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>Activités, 7 derniers jours</h2>
        {minutes > 0
          ? <><strong className="big">{int(minutes)} min</strong><p className="muted">{sessions} {sessions > 1 ? 'jours actifs' : 'jour actif'}, {int(week.reduce((n, d) => n + d.active, 0))} kcal dépensées</p></>
          : <p className="muted">Rien de noté. Ajoutez vos activités depuis le journal.</p>}
      </section>
      <section className="card lime streak">
        <strong><Count value={run} format={int} memory="streak" /></strong>
        <div><b>{run > 1 ? 'jours suivis d’affilée' : 'jour suivi'}</b><br />Votre record : {bestStreak(state, today)} {bestStreak(state, today) > 1 ? 'jours' : 'jour'}</div>
      </section>
    </main>
  );
}
