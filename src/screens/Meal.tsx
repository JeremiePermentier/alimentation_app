import { useState } from 'react';
import { addDays, relativeDay, toKey } from '../domain/dates';
import { findFood, FOODS, frequentFoods, searchFoods } from '../domain/foods';
import { dayEntries, dayTarget, scale, total } from '../domain/nutrition';
import { proteinAim } from '../domain/protein';
import { kcalGoal, tens } from '../domain/shares';
import { MEALS, type Food, type MealId } from '../domain/types';
import { back, navigate } from '../router';
import { addFood, newId, updateMeal, useAppState } from '../store';
import { PlannedCard } from './Menus';
import { MealExtras } from './Extras';
import { SavedMealsCard, SaveMealButton } from './SavedMeals';
import { Choices, dec, Icon, IconButton, int, PageHeader, quantity, useHistoryState, useNow } from '../ui';

type At = { date: string; meal: MealId };
const mealName = (id: MealId) => MEALS.find((m) => m.id === id)!.name;
const parentOf = (date: string, today: string) => (date === today ? '/' : `/jour/${date}`);

function CopyButton({ date, meal }: At) {
  const previous = useAppState().days[addDays(date, -1)]?.meals[meal] ?? [];
  if (!previous.length) return null;
  return (
    <button type="button" className="btn outline" onClick={() => updateMeal(date, meal, (list) => [...list, ...previous.map((e) => ({ ...e, id: newId() }))])}>
      Copier le repas de la veille ({int(total(previous).kcal)} kcal)
    </button>
  );
}

export function MealScreen({ date, meal }: At) {
  const state = useAppState();
  const today = toKey(useNow());
  const entries = state.days[date]?.meals[meal] ?? [];
  const sum = total(entries);
  return (
    <main className="screen with-action">
      <PageHeader title={mealName(meal)} sub={`${relativeDay(date, today)}, ${int(sum.kcal)} kcal`} parent={parentOf(date, today)} />
      <section className="card dark macros">
        <div><span>Glucides</span><b>{dec(sum.carbs)} g</b></div>
        <div><span>Protéines</span><b>{dec(sum.protein)} g</b></div>
        <div><span>Lipides</span><b>{dec(sum.fat)} g</b></div>
      </section>
      <section className="card list" aria-label="Aliments du repas">
        {entries.map((e) => (
          <div className="row" key={e.id}>
            <button type="button" className="row-main" onClick={() => navigate(`/entree/${date}/${meal}/${e.id}`)}>
              <span className="grow"><b>{e.name}</b><small>{quantity(e)}</small></span>
              <span className="kcal">{int(scale(e.per100, e.grams).kcal)} kcal</span>
            </button>
            <IconButton icon="trash" label={`Supprimer ${e.name}`} onClick={() => updateMeal(date, meal, (l) => l.filter((x) => x.id !== e.id))} />
          </div>
        ))}
        {!entries.length && <p className="empty">Ce repas est vide.</p>}
      </section>
      {entries.length > 0 && <dl className="card table" aria-label="Fibres, sucres et sel du repas"><MealExtras entries={entries} /></dl>}
      <SaveMealButton key={`${date}/${meal}`} meal={meal} entries={entries} />
      <CopyButton date={date} meal={meal} />
      <div className="action"><button type="button" className="btn primary" onClick={() => navigate(`/ajouter/${date}/${meal}`)}><Icon name="plus" />Ajouter un aliment</button></div>
    </main>
  );
}

export function AddScreen({ date, meal }: At) {
  const state = useAppState();
  const now = useNow();
  const today = toKey(now);
  const [query, setQuery] = useHistoryState('query', '');
  const [tab, setTab] = useState<'frequent' | 'favorites' | 'mine'>('frequent');
  // Figé à l'ouverture, pour que la liste ne bouge pas sous le doigt à chaque ajout.
  const [frequent] = useState(() => frequentFoods(state));
  const entries = state.days[date]?.meals[meal] ?? [];
  const left = Math.round(dayTarget(state, date, now.getFullYear()).kcal - total(dayEntries(state.days[date])).kcal);

  const aim = proteinAim(state, date, meal, now);
  const goal = tens(kcalGoal(state, date, meal, now));

  const favorites = state.favorites.map((id) => findFood(state, id)).filter((f): f is Food => !!f);
  const base = tab === 'favorites' ? favorites : tab === 'mine' ? state.customFoods : query.trim() ? [...state.customFoods, ...FOODS] : frequent;
  const found = searchFoods(base, query);
  const foods = found.slice(0, 60);
  const emptyText = query.trim() ? 'Aucun aliment trouvé.' : tab === 'favorites' ? 'Touchez le cœur sur la fiche d’un aliment pour le retrouver ici.' : 'Vous n’avez pas encore créé d’aliment.';

  return (
    <main className="screen with-action">
      <PageHeader title={mealName(meal)} sub={`${relativeDay(date, today)}, ${left >= 0 ? `reste ${int(left)} kcal` : `${int(-left)} kcal en plus`}`} parent={parentOf(date, today)} />
      <div className="search-row">
        <label className="search"><Icon name="search" size={20} /><input type="search" enterKeyHint="search" autoComplete="off" aria-label="Chercher un aliment" placeholder="Chercher un aliment" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <button type="button" className="scan-btn" aria-label="Scanner un code-barres" onClick={() => navigate(`/scanner/${date}/${meal}`)}><Icon name="scan" size={24} /></button>
      </div>
      {(goal >= 50 || aim !== null) && (
        <p className="note">Ce repas : {goal >= 50 && <><b>{int(total(entries).kcal)} kcal</b> sur environ {int(goal)}</>}{goal >= 50 && aim !== null && ', '}{aim !== null && <><b>{int(total(entries).protein)} g</b> de protéines sur environ {aim}</>}.</p>
      )}
      {!query && <PlannedCard date={date} meal={meal} />}
      <SavedMealsCard date={date} meal={meal} query={query} />
      <Choices label="Liste" value={tab} onChange={setTab} options={[{ value: 'frequent', name: 'Fréquents' }, { value: 'favorites', name: 'Favoris' }, { value: 'mine', name: 'Mes aliments' }]} />
      {!query && (
        <div className="two">
          <button type="button" className="btn outline" onClick={() => navigate(`/recettes/${date}/${meal}`)}><Icon name="recipes" />Recettes</button>
          <button type="button" className="btn outline" onClick={() => navigate(`/idees/${date}/${meal}`)}>Que manger ?</button>
        </div>
      )}
      {!entries.length && !query && <CopyButton date={date} meal={meal} />}
      <section className="card list" aria-label="Aliments">
        {foods.map((f) => {
          const added = entries.filter((e) => e.foodId === f.id);
          return (
            <div className="row" key={f.id}>
              <button type="button" className="row-main" onClick={() => navigate(`/aliment/${date}/${meal}/${encodeURIComponent(f.id)}`)}>
                <span className="grow"><b>{f.name}</b><small>{f.portionLabel} ({dec(f.portion)} g), {int((f.kcal * f.portion) / 100)} kcal</small></span>
              </button>
              {f.custom && tab === 'mine' && <IconButton icon="edit" label={`Modifier ${f.name}`} onClick={() => navigate(`/creer/${date}/${meal}/${f.id}`)} />}
              {added.length
                ? <IconButton icon="check" label={`Retirer ${f.name}`} tone="lime" onClick={() => updateMeal(date, meal, (l) => l.filter((e) => e.id !== added.at(-1)!.id))} />
                : <IconButton icon="plus" label={`Ajouter ${f.name}`} onClick={() => addFood(date, meal, f, f.portion)} />}
            </div>
          );
        })}
        {!foods.length && <p className="empty">{emptyText}</p>}
        {found.length > foods.length && <p className="empty">{int(found.length - foods.length)} autres résultats : précisez votre recherche.</p>}
      </section>
      <button type="button" className="btn outline" onClick={() => navigate(`/creer/${date}/${meal}`)}><Icon name="plus" />Créer un aliment</button>
      <div className="action"><button type="button" className="btn primary" onClick={() => back(parentOf(date, today))}>{entries.length ? `Terminer (${int(total(entries).kcal)} kcal)` : 'Retour au journal'}</button></div>
    </main>
  );
}
