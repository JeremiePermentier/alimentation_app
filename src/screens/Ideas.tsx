import { useState } from 'react';
import { ideas, mealAim, proteinFoods, type Idea, type IdeaFilter } from '../domain/ideas';
import { mealPassed } from '../domain/protein';
import { matching } from '../domain/savedMeals';
import { MEALS, type MealId } from '../domain/types';
import { back, navigate } from '../router';
import { addFood, getState, newId, updateMeal, useAppState } from '../store';
import { dec, Icon, IconButton, int, PageHeader, portions, useHistoryState } from '../ui';
import { Plate } from './Recipes';

const TITLE: Record<MealId, string> = {
  breakfast: 'Que manger ce matin ?', lunch: 'Que manger ce midi ?', dinner: 'Que manger ce soir ?', snacks: 'Quelle collation ?',
};
const FILTERS: { value: IdeaFilter; name: string }[] = [
  { value: 'all', name: 'Toutes' }, { value: 'quick', name: '20 min ou moins' }, { value: 'vegetarian', name: 'Végétariennes' },
];
const STEP = 5;

/** Dans le journal du jour : des idées pour le prochain repas encore vide. */
export function IdeasButton({ date, now }: { date: string; now: Date }) {
  const { days } = useAppState();
  const next = (['breakfast', 'lunch', 'dinner'] as const).find((m) => !days[date]?.meals[m].length && !mealPassed(m, now));
  if (!next) return null;
  return <button type="button" className="btn outline" onClick={() => navigate(`/idees/${date}/${next}`)}><Icon name="recipes" />{TITLE[next]}</button>;
}

export function IdeasScreen({ date, meal }: { date: string; meal: MealId }) {
  const state = useAppState();
  const [filter, setFilter] = useHistoryState<IdeaFilter>('filter', 'all');
  const [shown, setShown] = useHistoryState('shown', STEP);
  // Figé à l'ouverture : la liste ne change pas sous le doigt quand on ajoute un plat.
  const [start] = useState(() => {
    const now = new Date();
    const s = getState();
    const aim = mealAim(s, date, meal, now);
    return { state: s, now, aim, foods: proteinFoods(s, aim, meal) };
  });
  const { aim, foods } = start;
  const list = ideas(start.state, date, meal, start.now, filter);
  const entries = state.days[date]?.meals[meal] ?? [];
  const pick = (f: IdeaFilter) => { setFilter(f); setShown(STEP); };
  const detail = (i: Idea) => [
    i.recipe && i.servings !== 1 && portions(i.servings!), `${int(i.kcal)} kcal`, `${int(i.protein)} g de protéines`, !!i.recipe?.minutes && `${i.recipe.minutes} min`,
  ].filter(Boolean).join(', ');

  return (
    <main className="screen with-action">
      <PageHeader title={TITLE[meal]} sub={MEALS.find((m) => m.id === meal)!.name} parent={`/ajouter/${date}/${meal}`} />
      {aim.kcal >= 150
        ? <p>Il vous reste environ <b>{int(Math.round(aim.kcal / 10) * 10)} kcal</b>{aim.protein >= 5 && <> et <b>{int(aim.protein)} g de protéines</b></>} pour ce repas.</p>
        : <p>{start.state.days[date]?.meals[meal].length ? 'Ce repas est déjà bien rempli.' : 'Votre objectif est presque atteint.'} Mangez à votre faim : voici des idées légères.</p>}
      <div className="chips" role="group" aria-label="Filtre">
        {FILTERS.map((f) => <button type="button" key={f.value} aria-pressed={f.value === filter} onClick={() => pick(f.value)}>{f.name}</button>)}
      </div>
      <section className="card list" aria-label="Idées de repas">
        {list.slice(0, shown).map((i) => {
          const added = matching(entries, { id: i.id, name: i.name, meal, entries: i.entries });
          return (
            <div className="row idea" key={i.id}>
              <button type="button" className="row-main" onClick={() => navigate(i.recipe ? `/recette/${encodeURIComponent(i.id)}/${date}/${meal}/${i.servings}` : `/repas-enregistre/${i.id}`)}>
                {i.recipe ? <Plate recipe={i.recipe} size={46} /> : <span className="plate saved"><Icon name="heart" /></span>}
                <span className="grow"><b>{i.name}</b><small>{detail(i)}</small></span>
              </button>
              {added
                ? <IconButton icon="check" label={`Retirer ${i.name}`} tone="lime" onClick={() => updateMeal(date, meal, (l) => l.filter((e) => !added.includes(e.id)))} />
                : <IconButton icon="plus" label={`Ajouter ${i.name}`} onClick={() => updateMeal(date, meal, (l) => [...l, ...i.entries.map((e) => ({ ...e, id: newId() }))])} />}
            </div>
          );
        })}
        {!list.length && <p className="empty">Aucune idée ne rentre dans ce qu’il vous reste. Essayez un autre filtre.</p>}
      </section>
      {list.length > shown && <button type="button" className="btn outline" onClick={() => setShown(shown + STEP)}>D’autres idées</button>}
      {foods.length > 0 && filter === 'all' && (
        <section className="card list" aria-label="Aliments riches en protéines">
          <h2 className="list-title">Pour compléter en protéines</h2>
          {foods.map((f) => {
            const added = entries.filter((e) => e.foodId === f.id);
            return (
              <div className="row" key={f.id}>
                <button type="button" className="row-main" onClick={() => navigate(`/aliment/${date}/${meal}/${encodeURIComponent(f.id)}`)}>
                  <span className="grow"><b>{f.name}</b><small>{f.portionLabel} ({dec(f.portion)} g), {int((f.kcal * f.portion) / 100)} kcal, {int((f.protein * f.portion) / 100)} g de protéines</small></span>
                </button>
                {added.length
                  ? <IconButton icon="check" label={`Retirer ${f.name}`} tone="lime" onClick={() => updateMeal(date, meal, (l) => l.filter((e) => e.id !== added.at(-1)!.id))} />
                  : <IconButton icon="plus" label={`Ajouter ${f.name}`} onClick={() => addFood(date, meal, f, f.portion)} />}
              </div>
            );
          })}
        </section>
      )}
      <div className="action"><button type="button" className="btn primary" onClick={() => back('/')}>Terminer</button></div>
    </main>
  );
}
