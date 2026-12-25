import { useState } from 'react';
import { scale, total } from '../domain/nutrition';
import { byName, matching, savedFor, saveMeal, suggestName } from '../domain/savedMeals';
import type { Entry, MealId, SavedMeal } from '../domain/types';
import { back, navigate } from '../router';
import { getState, newId, update, updateMeal, useAppState } from '../store';
import { Field, Icon, IconButton, int, PageHeader, quantity } from '../ui';

type At = { date: string; meal: MealId };
const SHOWN = 3;

/** Dans l'écran d'ajout : un geste pour noter tout le repas, un autre pour le retirer. */
export function SavedMealsCard({ date, meal, query }: At & { query: string }) {
  const state = useAppState();
  const [all, setAll] = useState(false);
  const found = savedFor(state, meal, query);
  const entries = state.days[date]?.meals[meal] ?? [];
  if (!found.length) return null;
  const shown = all ? found : found.slice(0, SHOWN);
  return (
    <section className="card list" aria-label="Repas enregistrés">
      <h2 className="list-title">Repas enregistrés</h2>
      {shown.map((m) => {
        const added = matching(entries, m);
        return (
          <div className="row" key={m.id}>
            <button type="button" className="row-main" aria-label={`Modifier le repas ${m.name}`} onClick={() => navigate(`/repas-enregistre/${m.id}`)}>
              <span className="grow"><b>{m.name}</b><small>{int(total(m.entries).kcal)} kcal, {m.entries.map((e) => e.name).join(', ')}</small></span>
            </button>
            {added
              ? <IconButton icon="check" label={`Retirer le repas ${m.name}`} tone="lime" onClick={() => updateMeal(date, meal, (l) => l.filter((e) => !added.includes(e.id)))} />
              : <IconButton icon="plus" label={`Ajouter le repas ${m.name}`} onClick={() => updateMeal(date, meal, (l) => [...l, ...m.entries.map((e) => ({ ...e, id: newId() }))])} />}
          </div>
        );
      })}
      {found.length > shown.length && <button type="button" className="link" onClick={() => setAll(true)}>Voir les {found.length} repas</button>}
    </section>
  );
}

/** Sous un repas du journal : le garder pour plus tard. */
export function SaveMealButton({ meal, entries }: { meal: MealId; entries: Entry[] }) {
  const { savedMeals } = useAppState();
  const [name, setName] = useState<string | null>(null);
  const [saved, setSaved] = useState('');
  if (!entries.length) return null;
  if (name === null) {
    return (
      <>
        <button type="button" className="btn outline" onClick={() => { setSaved(''); setName(suggestName(entries)); }}><Icon name="heart" />Enregistrer ce repas</button>
        <p className="note" role="status">{saved && `« ${saved} » est enregistré. Retrouvez-le en ajoutant un aliment.`}</p>
      </>
    );
  }
  const clean = name.trim().slice(0, 40);
  const save = () => {
    if (!clean) return;
    update((s) => saveMeal(s, { id: newId(), name: clean, meal, entries }));
    setSaved(clean);
    setName(null);
  };
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <Field text label="Nom du repas" value={name} onChange={setName} error={!clean && 'Donnez un nom au repas'} />
      {clean && byName(savedMeals, clean) && <p className="muted">Un repas porte déjà ce nom : il sera remplacé.</p>}
      <button type="submit" className="btn primary">Enregistrer</button>
      <button type="button" className="btn soft" onClick={() => setName(null)}>Annuler</button>
    </form>
  );
}

export function SavedMealScreen({ id }: { id: string }) {
  const [existing] = useState<SavedMeal | undefined>(() => getState().savedMeals.find((m) => m.id === id));
  const [name, setName] = useState(existing?.name ?? '');
  const [entries, setEntries] = useState(existing?.entries ?? []);
  const { savedMeals } = useAppState();
  if (!existing) return <main className="screen"><PageHeader title="Repas introuvable" parent="/" /></main>;
  const clean = name.trim().slice(0, 40);
  const other = byName(savedMeals.filter((m) => m.id !== id), clean);
  const error = !clean ? 'Donnez un nom au repas' : other && 'Un autre repas porte déjà ce nom';
  const save = () => {
    if (error || !entries.length) return;
    update((s) => ({ ...s, savedMeals: s.savedMeals.map((m) => (m.id === id ? { ...m, name: clean, entries } : m)) }));
    back('/');
  };
  const remove = () => {
    if (!confirm(`Supprimer le repas enregistré « ${existing.name} » ? Les repas déjà notés ne changent pas.`)) return;
    update((s) => ({ ...s, savedMeals: s.savedMeals.filter((m) => m.id !== id) }));
    back('/');
  };
  return (
    <main className="screen with-action">
      <PageHeader title="Repas enregistré" sub={`${int(total(entries).kcal)} kcal`} parent="/" />
      <section className="card form"><Field text label="Nom du repas" value={name} onChange={setName} error={error} /></section>
      <section className="card list" aria-label="Aliments du repas">
        {entries.map((e) => (
          <div className="row" key={e.id}>
            <div className="row-main"><span className="grow"><b>{e.name}</b><small>{quantity(e)}</small></span><span className="kcal">{int(scale(e.per100, e.grams).kcal)} kcal</span></div>
            <IconButton icon="trash" label={`Enlever ${e.name}`} onClick={() => setEntries((l) => l.filter((x) => x !== e))} />
          </div>
        ))}
        {!entries.length && <p className="empty">Gardez au moins un aliment, ou supprimez ce repas.</p>}
      </section>
      <p className="note">Pour changer une quantité ou ajouter un aliment, corrigez le repas dans le journal, puis enregistrez-le sous le même nom.</p>
      <button type="button" className="btn soft" onClick={remove}>Supprimer le repas enregistré</button>
      <div className="action"><button type="button" className="btn primary" disabled={!entries.length} onClick={save}>Enregistrer</button></div>
    </main>
  );
}
