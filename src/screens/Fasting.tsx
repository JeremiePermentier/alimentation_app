import { useState } from 'react';
import { clock, relativeDay, toKey } from '../domain/dates';
import type { AppState } from '../domain/types';
import { celebrate } from '../juice';
import { newId, update, useAppState } from '../store';
import { Choices, IconButton, useNow } from '../ui';

const HOUR = 3_600_000;
const C = 2 * Math.PI * 128;
const span = (ms: number) => {
  const min = Math.max(0, Math.floor(ms / 60_000));
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
};
const local = (d: Date) => `${toKey(d)}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

export function FastingScreen() {
  const { fasting } = useAppState();
  const now = useNow(10_000);
  const today = toKey(now);
  const [editing, setEditing] = useState(false);
  const set = (change: (f: AppState['fasting']) => AppState['fasting']) => update((s) => ({ ...s, fasting: change(s.fasting) }));
  const when = (d: Date) => `${relativeDay(toKey(d), today)}, ${clock(d)}`;

  const start = fasting.current ? new Date(fasting.current) : null;
  const goal = fasting.hours * HOUR;
  // « now » n'est rafraîchi que toutes les 10 s : juste après le départ, il peut précéder « start ».
  const elapsed = start ? Math.max(0, now.getTime() - start.getTime()) : 0;
  const end = new Date((start ?? now).getTime() + goal);

  const stop = (from: Element) => {
    if (!start) return;
    const finished = new Date();
    set((f) => ({
      ...f,
      current: null,
      // Moins d'une minute : départ par erreur, on ne l'inscrit pas.
      history: finished.getTime() - start.getTime() < 60_000 ? f.history : [{ id: newId(), start: start.toISOString(), end: finished.toISOString(), hours: f.hours }, ...f.history],
    }));
    setEditing(false);
    if (finished.getTime() - start.getTime() >= goal) celebrate(from);
  };

  return (
    <main className="screen fasting">
      <h1>Jeûne</h1>
      <Choices label="Rythme" value={fasting.hours} onChange={(hours) => set((f) => ({ ...f, hours }))} options={[{ value: 14, name: '14:10', sub: 'Doux' }, { value: 16, name: '16:8', sub: 'Classique' }, { value: 18, name: '18:6', sub: 'Avancé' }]} />
      <div className="fast-ring">
        <svg viewBox="0 0 290 290" aria-hidden="true">
          <circle cx="145" cy="145" r="128" stroke="#5a3869" />
          {start && <circle className="fast-progress" cx="145" cy="145" r="128" stroke="#ddf25b" strokeLinecap="round" strokeDasharray={`${Math.min(1, elapsed / goal) * C} ${C}`} />}
        </svg>
        <div className="ring-label">
          <span>{start ? 'Vous jeûnez depuis' : 'Pas de jeûne en cours'}</span>
          <strong>{span(elapsed)}</strong>
          <span>{!start ? `Prêt pour ${fasting.hours} h` : elapsed >= goal ? 'Objectif atteint' : `encore ${span(goal - elapsed + 59_999)}`}</span>
        </div>
      </div>
      {start && (
        <div className="two">
          <button type="button" className="tile" onClick={() => setEditing(!editing)} aria-expanded={editing}><small>Début (modifier)</small><b>{when(start)}</b></button>
          <div className="tile"><small>Fin prévue</small><b>{when(end)}</b></div>
        </div>
      )}
      {start && editing && (
        <label className="tile">
          <small>Heure de début réelle</small>
          <input type="datetime-local" max={local(now)} value={local(start)} onChange={(e) => {
            const d = new Date(e.target.value);
            if (!Number.isNaN(d.getTime()) && d <= new Date()) set((f) => ({ ...f, current: d.toISOString() }));
          }} />
        </label>
      )}
      <button type="button" className="btn lime" onClick={start ? (e) => stop(e.currentTarget) : () => set((f) => ({ ...f, current: new Date().toISOString() }))}>{start ? 'Terminer le jeûne' : 'Commencer le jeûne'}</button>
      <p className="note">Déconseillé sans avis médical en cas de grossesse, de diabète ou de trouble alimentaire.</p>
      {fasting.history.length > 0 && (
        <section>
          <h2>Historique</h2>
          {fasting.history.slice(0, 60).map((f) => {
            const ms = Date.parse(f.end) - Date.parse(f.start);
            return (
              <div className="row" key={f.id}>
                <span className="grow"><b>{span(ms)}</b><small>Terminé : {when(new Date(f.end))}. {ms >= f.hours * HOUR ? `Objectif de ${f.hours} h atteint` : `Objectif : ${f.hours} h`}</small></span>
                <IconButton icon="trash" label="Supprimer ce jeûne" onClick={() => confirm('Supprimer ce jeûne de l’historique ?') && set((x) => ({ ...x, history: x.history.filter((h) => h.id !== f.id) }))} />
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
