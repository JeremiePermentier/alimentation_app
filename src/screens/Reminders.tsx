import { useState } from 'react';
import { calendarFile, googleLink, isTime, REMINDERS, WEEKDAYS } from '../domain/reminders';
import { supplementReminder } from '../domain/supplements';
import { giveFile } from '../files';
import { update, useAppState } from '../store';
import { PageHeader } from '../ui';

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function RemindersScreen() {
  const state = useAppState();
  const { times, weekday } = state.reminders;
  const reminders = [...REMINDERS, ...state.supplements.map(supplementReminder)];
  const [exported, setExported] = useState(false);
  const chosen = reminders.filter((r) => times[r.id]);
  const set = (id: string, time: string | null) => {
    setExported(false);
    update((s) => {
      const next = { ...s.reminders.times };
      if (time === null) delete next[id];
      else next[id] = time;
      return { ...s, reminders: { ...s.reminders, times: next } };
    });
  };
  const setDay = (n: number) => {
    setExported(false);
    update((s) => ({ ...s, reminders: { ...s.reminders, weekday: n } }));
  };
  const add = async () => {
    const file = new File([calendarFile(reminders, times, weekday, new Date())], 'rappels-alimentation.ics', { type: 'text/calendar' });
    if (ios) {
      // La feuille de partage d'iOS ne propose pas Calendrier ; ouvrir le fichier affiche l'ajout natif.
      const url = URL.createObjectURL(file);
      location.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } else await giveFile(file);
    setExported(true);
  };

  return (
    <main className="screen">
      <PageHeader title="Rappels" sub="Dans le calendrier de votre téléphone" parent="/objectifs" />
      <section className="card list" aria-label="Rappels">
        {reminders.map((r) => {
          const time = times[r.id];
          return (
            <div className="row reminder" key={r.id}>
              <label className="check grow"><input type="checkbox" checked={!!time} onChange={(e) => set(r.id, e.target.checked ? r.time : null)} />
                <span><b>{r.name}</b><small>{r.every === 'day' ? 'Tous les jours' : r.every === 'week' ? 'Chaque semaine' : 'Le 1er du mois'}</small></span></label>
              {time && <span className="when">{r.every === 'week' && <select aria-label="Jour de la pesée" value={weekday} onChange={(e) => setDay(Number(e.target.value))}>{WEEKDAYS.map((d, i) => <option key={d} value={i + 1}>{d}</option>)}</select>}
                <input type="time" aria-label={`Heure : ${r.name}`} value={time} onChange={(e) => isTime(e.target.value) && set(r.id, e.target.value)} /></span>}
            </div>
          );
        })}
      </section>
      <button type="button" className="btn primary" disabled={!chosen.length} onClick={() => void add()}>{ios ? 'Ajouter à mon calendrier' : 'Créer le fichier calendrier'}</button>
      {exported && <p role="status" className="note">{ios ? 'Touchez « Ajouter » dans la fenêtre du calendrier.' : 'Ouvrez le fichier « rappels-alimentation.ics » avec votre calendrier pour ajouter les rappels.'}</p>}
      {!ios && chosen.length > 0 && (
        <section className="card">
          <h2>Avec Google Agenda</h2>
          <p className="muted">Touchez chaque rappel, puis enregistrez-le. Dans Google Agenda, réglez la notification sur « Au moment de l’événement ».</p>
          <div className="results">
            {chosen.map((r) => <a key={r.id} target="_blank" rel="noreferrer" href={googleLink(r, times[r.id], weekday, new Date(), Intl.DateTimeFormat().resolvedOptions().timeZone)}>{r.name}, {times[r.id].replace(':', ' h ')}</a>)}
          </div>
        </section>
      )}
      <p className="note">Votre téléphone vous prévient même quand l’application est fermée. Pour arrêter un rappel ou en changer l’heure, supprimez d’abord l’ancien dans votre calendrier : l’application ne peut pas le faire à votre place.</p>
    </main>
  );
}
