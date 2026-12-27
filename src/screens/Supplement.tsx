import { useState } from 'react';
import { toKey } from '../domain/dates';
import { isCreatine, MEAL_TIMES, proteinMeal, reminderId, SUGGESTIONS, WITH_MEAL } from '../domain/supplements';
import { MEALS, type MealId, type Supplement } from '../domain/types';
import { back, replace } from '../router';
import { newId, update, useAppState } from '../store';
import { Choices, Field, IconButton, PageHeader } from '../ui';

export function SupplementScreen({ id }: { id?: string }) {
  const state = useAppState();
  const [existing] = useState(() => state.supplements.find((s) => s.id === id));
  const [best] = useState(() => proteinMeal(state, toKey(new Date())));
  const [name, setName] = useState(existing?.name ?? '');
  const [dose, setDose] = useState(existing?.dose ?? '');
  const [meal, setMeal] = useState<MealId>(existing?.meal ?? best ?? 'lunch');
  const [remind, setRemind] = useState(() => !!existing && !!state.reminders.times[reminderId(existing)]);
  const [tried, setTried] = useState(false);
  const creatine = isCreatine(name);

  const save = () => {
    setTried(true);
    if (!name.trim()) return;
    const item: Supplement = { id: existing?.id ?? newId(), name: name.trim().slice(0, 40), dose: dose.trim().slice(0, 30), meal };
    const key = reminderId(item);
    const before = state.reminders.times[key];
    const time = before && existing?.meal === meal ? before : MEAL_TIMES[meal];
    update((s) => {
      const times = { ...s.reminders.times };
      if (remind) times[key] = time;
      else delete times[key];
      return {
        ...s, reminders: { ...s.reminders, times },
        supplements: existing ? s.supplements.map((x) => (x.id === item.id ? item : x)) : [...s.supplements, item],
      };
    });
    if (remind && before !== time) replace('/rappels');
    else back('/');
  };
  const remove = () => {
    if (!existing) return;
    update((s) => {
      const times = { ...s.reminders.times };
      delete times[reminderId(existing)];
      return { ...s, reminders: { ...s.reminders, times }, supplements: s.supplements.filter((x) => x.id !== existing.id) };
    });
    back('/');
  };

  return (
    <main className="screen with-action">
      <PageHeader title={existing ? 'Modifier le complément' : 'Ajouter un complément'} parent="/" />
      <section className="card form">
        {!existing && (
          <div className="sports" role="group" aria-label="Compléments courants">
            {SUGGESTIONS.map((s) => <button type="button" key={s.name} aria-pressed={s.name === name} onClick={() => { setName(s.name); setDose(s.dose); }}>{s.name}</button>)}
          </div>
        )}
        <Field text label="Nom" value={name} onChange={setName} error={tried && !name.trim() && 'Donnez un nom au complément'} />
        <Field text label="Dose (facultatif)" value={dose} onChange={setDose} />
      </section>
      <section className="card form">
        <h2>À prendre avec</h2>
        <Choices label="Repas" value={meal} onChange={setMeal} options={MEALS.map((m) => ({ value: m.id, name: m.id === 'breakfast' ? 'Matin' : m.id === 'lunch' ? 'Midi' : m.id === 'dinner' ? 'Soir' : 'Collation' }))} />
        {best && <p className="muted">Sur vos deux dernières semaines, le repas qui vous apporte le plus de protéines se prend {best === 'breakfast' ? 'le matin' : best === 'lunch' ? 'à midi' : best === 'dinner' ? 'le soir' : 'en collation'}.</p>}
        <label className="check"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} />Me le rappeler dans mon calendrier</label>
      </section>
      {creatine && (
        <section className="card">
          <h2>Quand prendre la créatine ?</h2>
          <p className="muted">Tous les jours, même sans sport : la régularité compte plus que l’heure. Choisissez donc le repas que vous sautez le moins, si possible avec des protéines et des glucides. La dose habituelle est de 3 à 5 g par jour. En cas de problème rénal, de grossesse ou de traitement, demandez d’abord à votre médecin.</p>
        </section>
      )}
      {!creatine && <p className="note">Respectez la dose de l’emballage ou celle de votre médecin.</p>}
      {existing && <button type="button" className="btn soft" onClick={remove}>Supprimer le complément</button>}
      <div className="action"><button type="button" className="btn primary" onClick={save}>{existing ? 'Enregistrer' : 'Ajouter'}</button></div>
    </main>
  );
}

export function SupplementsCard({ taken, items, onToggle, onOpen, onAdd }: {
  taken: string[]; items: Supplement[]; onToggle: (id: string, from: Element) => void; onOpen: (id: string) => void; onAdd: () => void;
}) {
  return (
    <section className="card list" aria-label="Compléments">
      <div className="row"><div className="row-main"><span className="grow"><b>Compléments</b>{!items.length && <small>Créatine, vitamines…</small>}</span></div><IconButton icon="plus" label="Ajouter un complément" onClick={onAdd} /></div>
      {items.map((s) => (
        <div className="row" key={s.id}>
          <label className="check"><input type="checkbox" aria-label={`Pris : ${s.name}`} checked={taken.includes(s.id)} onChange={(e) => onToggle(s.id, e.currentTarget)} /></label>
          <button type="button" className="row-main" aria-label={`Modifier : ${s.name}`} onClick={() => onOpen(s.id)}>
            <span className="grow"><b>{s.name}</b><small>{[s.dose, WITH_MEAL[s.meal]].filter(Boolean).join(', ')}</small></span>
          </button>
        </div>
      ))}
    </section>
  );
}
