import { useMemo } from 'react';
import { boxedLunch } from '../domain/cuisine';
import { addDays, relativeDay, toKey } from '../domain/dates';
import { complements, mealAim, pantryIdeas, type Idea } from '../domain/ideas';
import { plannedFor } from '../domain/plan';
import { tens } from '../domain/shares';
import type { MealId } from '../domain/types';
import { navigate } from '../router';
import { newId, updateMeal, useAppState } from '../store';
import { Icon, IconButton, int, portions } from '../ui';
import { FoodRow } from './FoodRow';
import { PlannedCard } from './Menus';
import { Plate } from './Recipes';

const SHOWN = 3;
/** Heure à partir de laquelle on pense à la gamelle du lendemain. */
const EVENING = 17;

/** Un repas noté mais léger : de quoi arriver à ses calories, sans cuisiner. */
export function Complements({ date, meal, now }: { date: string; meal: MealId; now: Date }) {
  const state = useAppState();
  if (date < toKey(now)) return null;
  const foods = complements(state, date, meal, now);
  if (!foods.length) return null;
  return (
    <section className="card list" aria-label="Pour compléter">
      <h2 className="list-title">Pour compléter</h2>
      <p className="muted">Il reste environ {int(tens(mealAim(state, date, meal, now).kcal))} kcal pour ce repas.</p>
      {foods.map((f) => <FoodRow key={f.id} date={date} meal={meal} food={f} protein />)}
    </section>
  );
}

/** Dans le journal d'un jour à venir : le déjeuner à préparer, puis de quoi le compléter. */
export function NextLunch({ date, now }: { date: string; now: Date }) {
  const state = useAppState();
  const empty = !state.days[date]?.meals.lunch.length;
  const planned = plannedFor(state, date, 'lunch').length > 0;
  const today = toKey(now);
  // L'heure ne change rien pour un autre jour : pas de nouveau calcul à chaque minute.
  const { list, kcal } = useMemo(() => {
    if (!empty || planned) return { list: [], kcal: 0 };
    const at = new Date();
    const { ready, others } = pantryIdeas(state, date, 'lunch', at);
    return { list: [...ready, ...others].slice(0, SHOWN), kcal: tens(mealAim(state, date, 'lunch', at).kcal) };
  }, [state, date, today, empty, planned]);
  if (!empty) return <Complements date={date} meal="lunch" now={now} />;
  if (planned) return <PlannedCard date={date} meal="lunch" />;
  if (!list.length) return null;
  const add = (i: Idea) => updateMeal(date, 'lunch', (l) => [...l, ...i.entries.map((e) => ({ ...e, id: newId() }))]);
  return (
    <section className="card list" aria-label="Idées pour le déjeuner">
      <h2 className="list-title">{boxedLunch(state, date, 'lunch') ? 'Votre gamelle' : 'Votre déjeuner'}, {relativeDay(date, today).toLowerCase()}</h2>
      <p className="muted">Des idées pour environ {int(kcal)} kcal.</p>
      {list.map((i) => (
        <div className="row idea" key={i.id}>
          <button type="button" className="row-main" onClick={() => navigate(i.recipe ? `/recette/${encodeURIComponent(i.id)}/${date}/lunch/${i.servings}` : `/repas-enregistre/${i.id}`)}>
            {i.recipe ? <Plate recipe={i.recipe} size={46} /> : <span className="plate saved"><Icon name="heart" /></span>}
            <span className="grow"><b>{i.name}</b><small>{[i.recipe && i.servings !== 1 && portions(i.servings!), `${int(i.kcal)} kcal`, `${int(i.protein)} g de protéines`, !!i.recipe?.minutes && `${i.recipe.minutes} min`].filter(Boolean).join(', ')}</small>{!!i.missing?.length && <small className="low">À acheter : {i.missing.join(', ').toLowerCase()}</small>}</span>
          </button>
          <IconButton icon="plus" label={`Ajouter ${i.name}`} onClick={() => add(i)} />
        </div>
      ))}
      <button type="button" className="link" onClick={() => navigate(`/idees/${date}/lunch`)}>D’autres idées</button>
    </section>
  );
}

/** Le soir, un raccourci vers la gamelle du lendemain, tant qu'elle n'est pas notée. */
export function LunchBoxButton({ now, onOpen }: { now: Date; onOpen: (date: string) => void }) {
  const state = useAppState();
  const date = addDays(toKey(now), 1);
  if (now.getHours() < EVENING || !boxedLunch(state, date, 'lunch') || state.days[date]?.meals.lunch.length) return null;
  return <button type="button" className="btn outline" onClick={() => onOpen(date)}><Icon name="recipes" />Préparer ma gamelle de demain</button>;
}
