import { useMemo } from 'react';
import { boxedLunch } from '../domain/cuisine';
import { addDays, relativeDay, toKey } from '../domain/dates';
import { complements, mealAim } from '../domain/ideas';
import { compose, coursesFor, GREENS, type Kept, type Part } from '../domain/menu';
import { plannedFor } from '../domain/plan';
import { tens } from '../domain/shares';
import type { MealId } from '../domain/types';
import { navigate } from '../router';
import { newId, updateMeal, useAppState } from '../store';
import { dec, Icon, IconButton, int, portions, useHistoryState } from '../ui';
import { FoodRow } from './FoodRow';
import { PlannedCard } from './Menus';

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

const PARTS: { id: Part; name: string; none: string }[] = [
  { id: 'starter', name: 'Entrée', none: 'Sans entrée' }, { id: 'main', name: 'Plat', none: 'Sans plat' }, { id: 'dessert', name: 'Dessert', none: 'Sans dessert' },
];
interface Picks { kept: Kept; mine: Part[]; skip: string[] }

/** Un menu complet pour ce déjeuner ; chaque partie se change ou s'enlève, et le total suit. */
function MenuCard({ date, today }: { date: string; today: string }) {
  const state = useAppState();
  // Retenu dans l'historique : on retrouve son menu en revenant d'une recette.
  const [picks, setPicks] = useHistoryState<Picks>('menu', { kept: {}, mine: [], skip: [] });
  // L'heure ne change rien pour un autre jour : pas de nouveau calcul à chaque minute.
  const courses = useMemo(() => coursesFor(state, date, 'lunch', new Date()), [state, date, today]);
  const menu = useMemo(() => compose(courses, picks.kept, new Set(picks.skip)), [courses, picks]);
  if (!menu.main) return null;
  const now: Kept = { starter: menu.starter?.id ?? null, main: menu.main.id, dessert: menu.dessert?.id ?? null };
  const change = (part: Part) => {
    const old = menu[part]?.id;
    // Tout est passé en revue : on recommence du début.
    const seen = old ? [...picks.skip, old] : picks.skip;
    const skip = courses[part].some((c) => !seen.includes(c.id)) ? seen : seen.filter((id) => id === old || !courses[part].some((c) => c.id === id));
    // Avec un autre plat, l'entrée et le dessert s'ajustent, sauf ceux que l'on a choisis.
    const others = part === 'main' ? Object.fromEntries(picks.mine.filter((p) => p !== 'main').map((p) => [p, now[p]])) : { ...now, [part]: undefined };
    const next = compose(courses, others, new Set(skip), part);
    setPicks({ kept: { starter: next.starter?.id ?? null, main: next.main?.id, dessert: next.dessert?.id ?? null }, mine: [...new Set([...picks.mine, part])], skip });
  };
  const without = (part: Part) => setPicks({ ...picks, kept: { ...now, [part]: null }, mine: [...new Set([...picks.mine, part])] });
  const chosen = PARTS.flatMap(({ id }) => menu[id] ?? []);
  const missing = [...new Set(chosen.flatMap((c) => c.missing))];
  const add = () => updateMeal(date, 'lunch', (l) => [...l, ...chosen.flatMap((c) => c.entries).map((e) => ({ ...e, id: newId() }))]);
  return (
    <section className="card list" aria-label="Menu du déjeuner">
      <h2 className="list-title">{boxedLunch(state, date, 'lunch') ? 'Votre gamelle' : 'Votre déjeuner'}, {relativeDay(date, today).toLowerCase()}</h2>
      {PARTS.map(({ id, name, none }) => {
        const c = menu[id];
        const text = c && <span className="grow"><small>{name}</small><b>{c.name}</b><small>{[c.servings ? c.servings !== 1 && portions(c.servings) : `${dec(c.entries[0].grams)} g`, `${int(c.kcal)} kcal`, !!c.recipe?.minutes && `${c.recipe.minutes} min`].filter(Boolean).join(', ')}</small></span>;
        return (
          <div className="row idea" key={id}>
            {c?.recipe
              ? <button type="button" className="row-main" onClick={() => navigate(`/recette/${encodeURIComponent(c.id)}/${date}/lunch/${c.servings}`)}>{text}</button>
              : <div className="row-main">{text || <span className="grow muted">{none}</span>}</div>}
            {c && id !== 'main' && <IconButton icon="close" label={none} onClick={() => without(id)} />}
            <IconButton icon={c ? 'swap' : 'plus'} label={`${c ? 'Changer' : 'Ajouter'} : ${name}`} onClick={() => change(id)} />
          </div>
        );
      })}
      <p className="menu-total"><b>{int(menu.kcal)} kcal</b> sur environ {int(tens(courses.aim.kcal))}, {int(menu.protein)} g de protéines, <b>{int(tens(menu.greens))} g de fruits et légumes</b>{tens(menu.greens) >= GREENS ? ', au moins la moitié de ce qu’il faut par jour' : ` sur ${GREENS} conseillés`}.</p>
      {missing.length > 0 && <p className="muted">À acheter : {missing.join(', ').toLowerCase()}.</p>}
      <button type="button" className="btn primary" onClick={add}>Ajouter au déjeuner</button>
      <button type="button" className="link" onClick={() => navigate(`/idees/${date}/lunch`)}>Voir d’autres plats</button>
    </section>
  );
}

/** Dans le journal d'un jour à venir : le déjeuner à préparer, puis de quoi le compléter. */
export function NextLunch({ date, now }: { date: string; now: Date }) {
  const state = useAppState();
  if (state.days[date]?.meals.lunch.length) return <Complements date={date} meal="lunch" now={now} />;
  if (plannedFor(state, date, 'lunch').length) return <PlannedCard date={date} meal="lunch" />;
  return <MenuCard key={date} date={date} today={toKey(now)} />;
}

/** Le soir, un raccourci vers la gamelle du lendemain, tant qu'elle n'est pas notée. */
export function LunchBoxButton({ now, onOpen }: { now: Date; onOpen: (date: string) => void }) {
  const state = useAppState();
  const date = addDays(toKey(now), 1);
  if (now.getHours() < EVENING || !boxedLunch(state, date, 'lunch') || state.days[date]?.meals.lunch.length) return null;
  return <button type="button" className="btn outline" onClick={() => onOpen(date)}><Icon name="recipes" />Préparer ma gamelle de demain</button>;
}
