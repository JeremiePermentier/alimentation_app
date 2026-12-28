import { useEffect, useMemo, useRef, useState } from 'react';
import { longDate, relativeDay, shortDate, toKey } from '../domain/dates';
import { findFood, normalize } from '../domain/foods';
import { total } from '../domain/nutrition';
import { AISLES, amount, byStock, choices, eatenIds, plan, planDates, planMissing, plannedFor, restock, shoppingList, shoppingText, toggleLine, unplan, type Choice } from '../domain/plan';
import { MEALS, type MealId, type PlannedMeal } from '../domain/types';
import { frozenOn } from '../domain/pantry';
import { CUISINES, cuisineOf, type Cuisine } from '../domain/cuisine';
import { avoidedIn } from '../domain/avoid';
import { offSeason } from '../domain/season';
import { periodOf, stockUp } from '../domain/stockUp';
import { suggestions, weekTurn } from '../domain/variety';
import { celebrate } from '../juice';
import { back, navigate } from '../router';
import { getState, newId, update, updateMeal, useAppState } from '../store';
import { LunchBox } from './LunchBox';
import { RestockCard, StockUpCard } from './Pantry';
import { Choices, Icon, IconButton, int, PageHeader, portions, useHistoryState, useNow } from '../ui';

const SHORT: Record<MealId, string> = { breakfast: 'Matin', lunch: 'Midi', dinner: 'Soir', snacks: 'Collation' };
const order = (p: PlannedMeal) => MEALS.findIndex((m) => m.id === p.meal);
const servingsOf = (p: PlannedMeal) => (p.entries[0]?.unit === 'serving' ? portions(p.entries[0].grams / 100) : '');
const small = (p: PlannedMeal) => [SHORT[p.meal], servingsOf(p), `${int(total(p.entries).kcal)} kcal`].filter(Boolean).join(', ');

const stockNote = (m: string[]) => (m.length ? `À acheter : ${m.join(', ').toLowerCase()}` : 'Tout est en réserve');

export function MenusScreen() {
  const state = useAppState();
  const today = toKey(useNow());
  const missing = planMissing(state, today);
  return (
    <main className="screen">
      <PageHeader title="Menus" sub="Les 7 prochains jours" parent="/recettes" />
      <button type="button" className="btn primary" onClick={() => navigate('/courses')}>Liste de courses</button>
      {planDates(today).map((date) => {
        const items = [...plannedFor(state, date)].sort((a, b) => order(a) - order(b));
        const free = (['dinner', 'lunch', 'breakfast'] as const).find((m) => !items.some((p) => p.meal === m)) ?? 'dinner';
        return (
          <section className="card list" key={date} aria-label={longDate(date)}>
            <div className="row">
              <div className="row-main"><span className="grow"><b>{date === today ? 'Aujourd’hui' : longDate(date)}</b><small>{items.length ? `${int(items.reduce((n, p) => n + total(p.entries).kcal, 0))} kcal prévues` : 'Rien de prévu'}</small></span></div>
              <IconButton icon="plus" label={`Prévoir un repas : ${longDate(date)}`} onClick={() => navigate(`/prevoir/${date}/${free}`)} />
            </div>
            {items.map((p) => (
              <div className="row idea" key={p.id}>
                <button type="button" className="row-main" onClick={() => navigate(`/prevoir/${date}/${p.meal}`)}><span className="grow"><b>{p.name}</b><small>{small(p)}{eatenIds(state, p) && ', noté'}</small>{missing.has(p.id) && <small>{stockNote(missing.get(p.id)!)}</small>}</span></button>
                <IconButton icon="trash" label={`Enlever ${p.name}`} onClick={() => update((s) => unplan(s, p.id))} />
              </div>
            ))}
          </section>
        );
      })}
    </main>
  );
}

const SHOWN = 12;

export function PlanScreen({ date, meal: first }: { date: string; meal: MealId }) {
  const state = useAppState();
  const now = useNow();
  const today = toKey(now);
  const [meal, setMeal] = useHistoryState<MealId>('meal', first);
  const [query, setQuery] = useHistoryState('query', '');
  const [all, setAll] = useHistoryState('all', false);
  // Calculé une fois par repas : la liste ne bouge pas sous le doigt.
  const list = useMemo(() => choices(getState(), date, meal, new Date()), [date, meal, state.lunchbox]);
  const [style, setStyle] = useHistoryState<Cuisine | 'all'>('style', 'all');
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const found = list.filter((c) => {
    if (style !== 'all' && (!c.recipe || cuisineOf(c.recipe) !== style)) return false;
    const text = normalize([c.name, ...(c.recipe?.ingredients ?? c.saved?.entries ?? []).map((i) => i.name)].join(' '));
    return words.every((w) => text.includes(w));
  });
  // Figé à l'ouverture, comme la liste.
  const placed = useMemo(() => new Set(plannedFor(getState(), date, meal).map((p) => p.source)), [date, meal]);
  const stock = all || query ? null : byStock(style === 'all' ? list : found);
  const fresh = (l: Choice[]) => l.filter((c) => !placed.has(c.id));
  const groups = stock
    ? [
        { title: 'Déjà prévu', items: list.filter((c) => placed.has(c.id)) },
        { title: 'Avec vos réserves', items: fresh(stock.ready).slice(0, SHOWN) },
        { title: 'Avec quelques achats', items: fresh(stock.others).slice(0, Math.max(0, SHOWN - stock.ready.length)) },
      ].filter((g) => g.items.length)
    : [{ title: '', items: all || query ? found : found.slice(0, SHOWN) }];
  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const avoided = avoidedIn(state);
  const set = (c: Choice, servings: number) => update((s) => plan(s, date, meal, c, servings, newId(), today));
  const week = planDates(today);
  return (
    <main className="screen with-action">
      <PageHeader title="Prévoir un repas" sub={longDate(date)} parent="/menus" />
      <Choices label="Repas" value={meal} onChange={setMeal} options={MEALS.map((m) => ({ value: m.id, name: SHORT[m.id] }))} />
      <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Chercher un plat ou un ingrédient" placeholder="Plat ou ingrédient" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <LunchBox date={date} meal={meal} />
      <div className="chips" role="group" aria-label="Style de cuisine">
        {[{ id: 'all' as const, name: 'Tous les styles' }, ...CUISINES].map((c) => <button type="button" key={c.id} aria-pressed={c.id === style} onClick={() => setStyle(c.id)}>{c.name}</button>)}
      </div>
      {stock && <p className="muted">Ce que vos autres repas prévus utiliseront est déjà mis de côté.</p>}
      {groups.map(({ title, items }) => <section className="card list" key={title} aria-label={title || 'Plats'}>
        {title && <h2 className="list-title">{title}</h2>}
        {items.map((c) => {
          const here = plannedFor(state, date, meal).find((p) => p.source === c.id);
          const n = here && c.recipe ? here.entries[0].grams / 100 : c.servings;
          const other = state.plan.find((p) => p !== here && p.source === c.id && week.includes(p.date));
          const one = c.kcal / c.servings;
          return (
            <div className="row idea" key={c.id}>
              <button type="button" className="row-main" onClick={() => navigate(c.recipe ? `/recette/${encodeURIComponent(c.id)}` : `/repas-enregistre/${c.id}`)}>
                <span className="grow"><b>{c.name}</b><small>{[c.recipe && portions(n), `${int(one * n)} kcal`, !!c.recipe?.minutes && `${c.recipe.minutes} min`, other && `déjà prévu ${other.date === date ? 'ce jour' : `le ${shortDate(other.date)}`}`].filter(Boolean).join(', ')}</small>{!!c.missing?.length && <small className="low">{stockNote(c.missing)}</small>}{c.recipe && offSeason(state, c.recipe, date).length > 0 && <small>Hors saison</small>}{c.recipe && avoided(c.recipe).length > 0 && <small>Avec {avoided(c.recipe).join(', ').toLowerCase()}</small>}</span>
              </button>
              {!here && <IconButton icon="plus" label={`Prévoir ${c.name}`} onClick={() => set(c, c.servings)} />}
              {here && !c.recipe && <IconButton icon="check" tone="lime" label={`Enlever ${c.name}`} onClick={() => set(c, 0)} />}
              {here && c.recipe && (
                <>
                  <IconButton icon={n <= 0.5 ? 'trash' : 'minus'} label={n <= 0.5 ? `Enlever ${c.name}` : `Une demi-part en moins : ${c.name}`} onClick={() => set(c, n - 0.5)} />
                  <IconButton icon="plus" tone="lime" label={`Une demi-part en plus : ${c.name}`} disabled={n >= 10} onClick={() => set(c, n + 0.5)} />
                </>
              )}
            </div>
          );
        })}
        {!found.length && <p className="empty">Aucun plat trouvé.</p>}
      </section>)}
      {shown < found.length && <button type="button" className="btn outline" onClick={() => setAll(true)}>Voir tous les plats ({found.length})</button>}
      <div className="action"><button type="button" className="btn primary" onClick={() => back('/menus')}>Terminer</button></div>
    </main>
  );
}

/** Dans l'écran d'ajout : noter en un geste ce qui était prévu. */
export function PlannedCard({ date, meal }: { date: string; meal: MealId }) {
  const state = useAppState();
  const items = plannedFor(state, date, meal);
  if (!items.length) return null;
  return (
    <section className="card list" aria-label="Prévu au menu">
      <h2 className="list-title">Prévu au menu</h2>
      {items.map((p) => {
        const ids = eatenIds(state, p);
        return (
          <div className="row" key={p.id}>
            <div className="row-main"><span className="grow"><b>{p.name}</b><small>{small(p)}</small></span></div>
            {ids
              ? <IconButton icon="check" tone="lime" label={`Retirer ${p.name}`} onClick={() => updateMeal(date, meal, (l) => l.filter((e) => !ids.includes(e.id)))} />
              : <IconButton icon="plus" label={`Noter ${p.name}`} onClick={() => updateMeal(date, meal, (l) => [...l, ...p.entries.map((e) => ({ ...e, id: newId() }))])} />}
          </div>
        );
      })}
    </section>
  );
}

export function ShoppingScreen() {
  const state = useAppState();
  const today = toKey(useNow());
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const lines = shoppingList(state, today);
  const { people, extras } = state.shopping;
  const set = (change: Partial<typeof state.shopping>) => update((s) => ({ ...s, shopping: { ...s.shopping, ...change } }));
  const [turn, setTurn] = useState(() => weekTurn(today));
  // Figé à l'ouverture : cocher un achat ne fait pas changer les autres.
  const days = periodOf(state);
  const frozen = frozenOn(state);
  const [more, extra] = useMemo(() => {
    const s = getState();
    const low = new Set(restock(s, today).map((r) => r.item.foodId));
    const all = stockUp(s, today);
    // Un produit déjà à racheter garde une seule ligne, avec la quantité totale.
    return [all.filter((x) => !low.has(x.foodId)), all.filter((x) => low.has(x.foodId))];
  }, [today, people, days, frozen, state.shopping.mains, state.shopping.mornings, state.avoid]);
  const [stocked, setStocked] = useState<string[]>([]);
  useEffect(() => setStocked([]), [more]);
  const toStock = more.filter((s) => !stocked.includes(s.foodId));
  const ideas = suggestions(state, today, turn).filter((i) => !more.some((s) => s.foodId === i.id || findFood(state, s.foodId)?.code === i.id));
  const left = restock(state, today).length + lines.filter((l) => !l.done).length + extras.filter((x) => !x.done).length;
  const done = lines.filter((l) => l.done).length + extras.filter((x) => x.done).length;
  // Dernier article coché : la liste est finie. Retirer un article ne compte pas.
  const last = useRef({ left, done });
  useEffect(() => {
    if (last.current.left > 0 && left === 0 && done > last.current.done) celebrate();
    last.current = { left, done };
  }, [left, done]);
  const add = () => {
    const name = text.trim().slice(0, 60);
    if (name) set({ extras: [...extras, { id: newId(), name, done: false }] });
    setText('');
  };
  const share = async () => {
    const list = shoppingText(state, today, [...toStock, ...extra.filter((x) => restock(state, today).some((r) => r.item.foodId === x.foodId))]);
    try {
      if (matchMedia('(pointer: coarse)').matches && navigator.share) await navigator.share({ text: list });
      else {
        await navigator.clipboard.writeText(list);
        setMessage('Liste copiée.');
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setMessage('Envoi impossible sur ce téléphone.');
    }
  };
  return (
    <main className="screen">
      <PageHeader title="Liste de courses" sub={left ? `${left} ${left > 1 ? 'articles' : 'article'} à acheter, jusqu’au ${relativeDay(planDates(today).at(-1)!, today)}` : 'Rien à acheter'} parent="/menus" />
      {(lines.length > 0 || state.pantry.length > 0) && <section className="card between"><span className="grow"><b>Nombre de personnes</b><small className="block muted">Multiplie toutes les quantités</small></span><div className="stepper"><IconButton icon="minus" label="Une personne de moins" disabled={people <= 1} onClick={() => set({ people: people - 1 })} /><b>{people}</b><IconButton icon="plus" label="Une personne de plus" disabled={people >= 12} onClick={() => set({ people: people + 1 })} /></div></section>}
      <RestockCard today={today} extra={extra} />
      {!lines.length && <section className="card"><p className="muted">Prévoyez des repas dans vos menus : leurs ingrédients arrivent ici, regroupés par rayon.</p><button type="button" className="link" onClick={() => navigate('/menus')}>Ouvrir les menus</button><button type="button" className="link" onClick={() => navigate('/reserves')}>Suivre mes réserves</button></section>}
      {AISLES.map((aisle) => {
        const items = lines.filter((l) => l.aisle === aisle);
        return items.length > 0 && (
          <section className="card shop" key={aisle}>
            <h2>{aisle}</h2>
            {items.map((l) => <label className="check" key={l.id}><input type="checkbox" checked={l.done} onChange={() => update((s) => toggleLine(s, l, today))} /><span className="grow">{l.name}</span><b>{amount(l)}</b></label>)}
          </section>
        );
      })}
      {lines.length > 0 && <p className="muted">Cocher un article le range dans vos réserves, sauf huile, sel, épices et condiments. Décocher l’en retire.</p>}
      <section className="card shop">
        <h2>Mes ajouts</h2>
        {extras.map((x) => <label className="check" key={x.id}><input type="checkbox" checked={x.done} onChange={() => set({ extras: extras.map((y) => (y.id === x.id ? { ...y, done: !y.done } : y)) })} /><span className="grow">{x.name}</span></label>)}
        {extras.some((x) => x.done) && <button type="button" className="link" onClick={() => set({ extras: extras.filter((x) => !x.done) })}>Retirer les ajouts cochés</button>}
        <form className="inline-form" onSubmit={(e) => { e.preventDefault(); add(); }}>
          <label className="field-input"><input autoComplete="off" enterKeyHint="done" aria-label="Article à ajouter" placeholder="Café, papier…" value={text} onChange={(e) => setText(e.target.value)} /></label>
          <button type="submit" className="btn lime">Ajouter</button>
        </form>
      </section>
      <StockUpCard today={today} items={more} done={stocked} onDone={setStocked} />
      {ideas.length > 0 && (
        <section className="card list" aria-label="Pour changer un peu">
          <h2 className="list-title">Pour changer un peu</h2>
          {ideas.map((i) => (
            <div className="row" key={i.id}>
              <div className="row-main"><span className="grow"><b>{i.name}</b><small>Pour changer {i.instead}</small></span></div>
              <IconButton icon="plus" label={`Ajouter à la liste : ${i.name}`} onClick={() => set({ extras: [...extras, { id: newId(), name: i.name, done: false }] })} />
            </div>
          ))}
          <button type="button" className="link" onClick={() => setTurn(turn + 1)}>D’autres idées</button>
        </section>
      )}
      {left + toStock.length > 0 && <button type="button" className="btn outline" onClick={() => void share()}>Envoyer la liste</button>}
      {message && <p role="status" className="status">{message}</p>}
    </main>
  );
}
