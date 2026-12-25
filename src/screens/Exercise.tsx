import { useState } from 'react';
import { relativeDay, toKey } from '../domain/dates';
import { burned, lastExercise, LEVELS, SPORTS, weightOn } from '../domain/sports';
import type { Exercise, Level } from '../domain/types';
import { back } from '../router';
import { newId, updateDay, useAppState } from '../store';
import { Choices, dec, Field, int, PageHeader, parseNum, useNow } from '../ui';

const OTHER = 'autre';

export function ExerciseScreen({ date, id }: { date: string; id?: string }) {
  const state = useAppState();
  const today = toKey(useNow());
  const [existing] = useState(() => state.days[date]?.exercises.find((e) => e.id === id));
  const [start] = useState(() => existing ?? lastExercise(state));
  const [sport, setSport] = useState(start?.sport ?? SPORTS[0].id);
  const [name, setName] = useState(existing?.sport === OTHER ? existing.name : '');
  const [level, setLevel] = useState<Level>(start?.level ?? 'medium');
  const [minutes, setMinutes] = useState(String(start?.minutes ?? 30));
  const weight = weightOn(state, date);
  // null : les calories suivent le calcul. Sinon, valeur tapée, par exemple relevée sur une montre.
  const [typed, setTyped] = useState<string | null>(() =>
    existing && existing.kcal !== burned(existing.sport, existing.level, existing.minutes, weight) ? String(existing.kcal) : null);
  const [tried, setTried] = useState(false);

  const parent = date === today ? '/' : `/jour/${date}`;
  const min = parseNum(minutes, 1, 1440);
  const estimate = min === null ? null : burned(sport, level, Math.round(min), weight);
  const kcalText = typed ?? (estimate === null ? '' : String(estimate));
  const kcal = parseNum(kcalText, 0, 10000);
  const other = sport === OTHER;
  const nameOk = !other || !!name.trim();

  const save = () => {
    setTried(true);
    if (min === null || kcal === null || !nameOk) return;
    const exercise: Exercise = {
      id: existing?.id ?? newId(), sport, name: other ? name.trim().slice(0, 60) : SPORTS.find((s) => s.id === sport)!.name,
      level, minutes: Math.round(min), kcal: Math.round(kcal),
    };
    updateDay(date, (d) => ({ ...d, exercises: existing ? d.exercises.map((e) => (e.id === exercise.id ? exercise : e)) : [...d.exercises, exercise] }));
    back(parent);
  };
  const remove = () => {
    updateDay(date, (d) => ({ ...d, exercises: d.exercises.filter((e) => e.id !== id) }));
    back(parent);
  };

  return (
    <main className="screen with-action">
      <PageHeader title={existing ? 'Modifier l’activité' : 'Ajouter une activité'} sub={relativeDay(date, today)} parent={parent} />
      <section className="card form">
        <h2>Activité</h2>
        <div className="sports" role="group" aria-label="Activité">
          {[...SPORTS, { id: OTHER, name: 'Autre' }].map((s) => (
            <button type="button" key={s.id} aria-pressed={s.id === sport} onClick={() => { setSport(s.id); setTyped(null); }}>{s.name}</button>
          ))}
        </div>
        {other && <Field text label="Nom" value={name} onChange={setName} error={tried && !nameOk && 'Donnez un nom à l’activité'} />}
      </section>
      <section className="card form">
        <Field label="Durée" unit="min" value={minutes} onChange={setMinutes} error={(tried || !!minutes) && min === null && 'Entre 1 et 1 440 minutes'} />
        <Choices label="Durées courantes" value={min ?? 0} onChange={(v) => setMinutes(String(v))} options={[15, 30, 45, 60, 90].map((v) => ({ value: v, name: `${v} min` }))} />
        {!other && <><span className="field-label">Effort</span><Choices label="Effort" value={level} onChange={setLevel} options={LEVELS} /></>}
      </section>
      <section className="card form">
        <Field label="Calories dépensées" unit="kcal" value={kcalText} onChange={setTyped} error={(tried || !!kcalText) && kcal === null && 'Entre 0 et 10 000 kcal'} />
        <p className="muted">
          {other ? 'Indiquez les calories actives données par votre montre ou votre appareil.' : `Estimation pour ${dec(weight)} kg, au-delà de la dépense au repos. Vous pouvez la remplacer par les calories actives de votre montre.`}
        </p>
        {typed !== null && estimate !== null && <button type="button" className="btn soft" onClick={() => setTyped(null)}>Revenir à l’estimation ({int(estimate)} kcal)</button>}
      </section>
      <p className="note">Ces calories s’ajoutent au budget du jour. Ne notez pas les activités déjà comprises dans le niveau d’activité de votre profil : elles seraient comptées deux fois.</p>
      {existing && <button type="button" className="btn soft" onClick={remove}>Supprimer l’activité</button>}
      <div className="action"><button type="button" className="btn primary" onClick={save}>{existing ? 'Enregistrer' : 'Ajouter au journal'}</button></div>
    </main>
  );
}
