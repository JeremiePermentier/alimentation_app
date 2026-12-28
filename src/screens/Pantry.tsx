import { useState } from 'react';
import { setAvoid } from '../domain/avoid';
import { askCamera } from '../camera';
import { toKey } from '../domain/dates';
import { findFood, FOODS, searchFoods } from '../domain/foods';
import { addPacks, defaultMin, inStock, recipesWith, frozenOn, scannedMin, SHELVES, staples, storable } from '../domain/pantry';
import { restock, weight } from '../domain/plan';
import { buy, openMeals, overPeriod, periodOf, PERIODS, weekOf, type StockUp } from '../domain/stockUp';
import type { Food, StockItem } from '../domain/types';
import { back, navigate, replace } from '../router';
import { newId, update, useAppState } from '../store';
import { Choices, dec, Field, Icon, IconButton, PageHeader, parseNum, useNow } from '../ui';

const packs = (s: StockItem) => `${dec(inStock(s) / s.pack)} × ${weight(s.pack)}`;

export function PantryScreen() {
  const state = useAppState();
  const low = new Set(restock(state, toKey(useNow())).map((r) => r.item.id));
  // Un achat fait pour un repas disparaît une fois mangé.
  const items = state.pantry.filter((s) => !s.auto || inStock(s) > 0).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  return (
    <main className="screen">
      <PageHeader title="Mes réserves" sub="Ce que vous avez à la maison" parent="/recettes" />
      {items.length > 0 ? (
        <section className="card list" aria-label="Réserves">
          {items.map((s) => (
            <div className="row" key={s.id}>
              <button type="button" className="row-main" onClick={() => navigate(`/reserve/${s.id}`)}>
                <span className="grow"><b>{s.name}</b><small>{packs(s)}</small></span>
                <span className="kcal">{weight(inStock(s))}{low.has(s.id) && <small className="low">à racheter</small>}</span>
              </button>
              <IconButton icon="plus" label={`Un paquet de plus : ${s.name}`} onClick={() => update((x) => addPacks(x, s.id, 1))} />
            </div>
          ))}
        </section>
      ) : (
        <section className="card"><p className="muted">Notez ce que vous avez au placard : riz, pâtes, boîtes de thon… Les quantités baissent quand vous notez un repas, et ce qui manque arrive dans la liste de courses.</p></section>
      )}
      <button type="button" className="btn primary" onClick={() => { askCamera(); navigate('/scanner-reserve'); }}><Icon name="scan" />Scanner un produit</button>
      <button type="button" className="btn outline" onClick={() => navigate('/reserve')}><Icon name="plus" />Ajouter sans scanner</button>
      <button type="button" className="btn outline" onClick={() => navigate('/courses')}>Liste de courses</button>
      {items.length > 0 && <p className="muted">Le bouton + ajoute un paquet. Touchez une ligne pour corriger la quantité. {state.shopping.people > 1 ? `Un plat noté est retiré pour ${state.shopping.people} personnes, comme dans la liste de courses.` : 'Seule votre part est retirée ; pour cuisiner à plusieurs, réglez le nombre de personnes dans la liste de courses.'}</p>}
    </main>
  );
}

const str = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

/** `id` : une réserve à modifier ; `product` : un produit scanné à ranger. */
export function StockScreen({ id, product }: { id?: string; product?: string }) {
  const state = useAppState();
  const today = toKey(useNow());
  const old = state.pantry.find((s) => s.id === id);
  const scanned = product ? findFood(state, product) : undefined;
  const [again] = useState(() => !!history.state?.scanned);
  const [foodId, setFoodId] = useState(old?.foodId ?? scanned?.id ?? '');
  const [as, setAs] = useState(old ? old.as : scanned?.like);
  const [query, setQuery] = useState('');
  const [f, setF] = useState({ name: old?.name ?? scanned?.name ?? '', pack: old ? str(old.pack) : scanned?.pack ? str(scanned.pack) : '', count: old ? str(inStock(old) / old.pack) : '1', min: old ? str(old.min) : scanned ? str(scannedMin(scanned.pack ?? 0)) : '' });
  const [tried, setTried] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const have = new Set(state.pantry.map((s) => s.foodId));
  const pick = (food: { id: string; name: string; like?: string }, pack: number, min = defaultMin(pack)) => {
    // Déjà suivi : on ouvre sa fiche plutôt que d'en créer une deuxième.
    const same = state.pantry.find((s) => s.foodId === food.id);
    if (same) return navigate(`/reserve/${same.id}`);
    setFoodId(food.id);
    setAs(food.like);
    setF({ name: food.name, pack: str(pack), count: '1', min: str(min) });
    window.scrollTo(0, 0);
  };

  if (!foodId) {
    const found = query.trim() ? searchFoods([...state.customFoods, ...FOODS].filter(storable), query).slice(0, 12) : [];
    return (
      <main className="screen">
        <PageHeader title="Ajouter une réserve" parent="/reserves" />
        <div className="search-row">
          <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Chercher un aliment" placeholder="Chercher un aliment" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <button type="button" className="scan-btn" aria-label="Scanner un code-barres" onClick={() => { askCamera(); navigate('/scanner-reserve'); }}><Icon name="scan" size={24} /></button>
        </div>
        {query.trim() && <section className="card list" aria-label="Aliments">
          {query.trim() && found.map((food) => ({ food, name: food.name, pack: food.portion })).map(({ food, name, pack }) => (
            <div className="row" key={food.id}><button type="button" className="row-main" onClick={() => pick({ id: food.id, name, like: food.like }, food.pack ?? pack)}><span className="grow"><b>{name}</b>{have.has(food.id) && <small>Déjà dans vos réserves</small>}</span><Icon name="plus" size={20} /></button></div>
          ))}
          {query.trim() && !found.length && <p className="empty">Aucun aliment trouvé.</p>}
        </section>}
        {!query.trim() && <p className="muted">Le bouton + ajoute un paquet, une boîte ou une pièce. Touchez le nom pour choisir la quantité.</p>}
        {!query.trim() && SHELVES.map((shelf) => (
          <section className="card list" key={shelf.id} aria-label={shelf.name}>
            <h2 className="list-title">{shelf.name}</h2>
            {staples(state).filter((s) => s.shelf === shelf.id).map(({ food, name, pack, min }) => {
              const stock = state.pantry.find((s) => s.foodId === food.id);
              return (
                <div className="row" key={food.id}>
                  <button type="button" className="row-main" onClick={() => pick({ id: food.id, name }, pack, min)}><span className="grow"><b>{name}</b><small>{stock ? `${weight(inStock(stock))} en réserve` : weight(pack)}</small></span></button>
                  <IconButton icon="plus" tone={stock ? 'lime' : undefined} label={`Un paquet de plus : ${name}`} onClick={() => update((s) => (stock ? addPacks(s, stock.id, 1) : { ...s, pantry: [...s.pantry, { id: newId(), foodId: food.id, name, pack, min, grams: pack, since: today }] }))} />
                </div>
              );
            })}
          </section>
        ))}
        <p className="muted">Pour un produit précis, scannez son code-barres. Le riz, les pâtes et les légumes secs notés cuits sont convertis en poids sec.</p>
      </main>
    );
  }

  const pack = parseNum(f.pack, 1, 50000);
  const count = parseNum(f.count, 0, 1000);
  const min = parseNum(f.min, 0, 100000);
  const custom = !!findFood(state, foodId)?.custom;
  const save = (next = false) => {
    setTried(true);
    if (!f.name.trim() || pack === null || count === null || min === null) return;
    const same = old && pack === old.pack && f.count === str(inStock(old) / old.pack);
    // Quantité inchangée : on garde le compte exact et son point de départ.
    const item: StockItem = { id: old?.id ?? newId(), foodId, name: f.name.trim(), pack, min, grams: same ? old.grams : Math.round(count * pack * 100) / 100, since: same ? old.since : today, ...(old?.auto && !min && { auto: true }), ...(custom && as && { as }) };
    update((s) => ({ ...s, pantry: old ? s.pantry.map((x) => (x.id === old.id ? item : x)) : [...s.pantry, item], customFoods: custom ? s.customFoods.map((x): Food => (x.id === foodId ? { ...x, pack, like: as } : x)) : s.customFoods }));
    if (next) {
      askCamera();
      replace('/scanner-reserve');
    } else back('/reserves');
  };
  return (
    <main className="screen with-action">
      <PageHeader title={old ? 'Modifier la réserve' : 'Ajouter une réserve'} sub={old && again ? 'Déjà en réserve : indiquez combien vous en avez en tout' : findFood(state, foodId)?.name} parent="/reserves" />
      <section className="card form">
        <Field text label="Nom" value={f.name} onChange={set('name')} error={tried && !f.name.trim() && 'Donnez un nom'} />
        <Field label="Poids d’un paquet, d’une boîte ou d’une pièce" unit="g" value={f.pack} onChange={set('pack')} error={tried && pack === null && 'Poids en grammes'} />
        <Field label="Combien en avez-vous ?" value={f.count} onChange={set('count')} error={tried && count === null && 'Par exemple 2 ou 0,5'} />
        {pack !== null && count !== null && <p className="note">Soit <b>{weight(pack * count)}</b> en réserve.</p>}
        <Field label="À racheter quand il reste" unit="g" value={f.min} onChange={set('min')} error={tried && min === null && 'Quantité en grammes'} />
        <p className="muted">Pour une conserve, indiquez le poids égoutté : c’est celui des repas.</p>
      </section>
      {custom && <LikeCard value={as} onChange={setAs} />}
      {again && <button type="button" className="btn outline" onClick={() => save(true)}><Icon name="scan" />Enregistrer et scanner un autre</button>}
      {old && <button type="button" className="btn outline" onClick={() => { if (confirm(`Ne plus suivre « ${old.name} » ?`)) { update((s) => ({ ...s, pantry: s.pantry.filter((x) => x.id !== old.id) })); back('/reserves'); } }}>Ne plus suivre</button>}
      <div className="action"><button type="button" className="btn primary" onClick={() => save()}>Enregistrer</button></div>
    </main>
  );
}

/** Un produit scanné n'est pas dans les recettes : on dit quel aliment courant il remplace. */
function LikeCard({ value, onChange }: { value?: string; onChange: (id: string | undefined) => void }) {
  const state = useAppState();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  // Utile aux recettes d'abord, et cru ou sec avant cuit : c'est ce qu'il y a dans un paquet.
  const rank = ({ f, n }: { f: Food; n: number }) => (n ? 0 : 2) + (storable(f) ? 0 : 1);
  const food = value ? findFood(state, value) : undefined;
  const count = food ? recipesWith(state, food.id) : 0;
  const found = query.trim() ? searchFoods(FOODS, query).slice(0, 150).map((f) => ({ f, n: recipesWith(state, f.id) })).sort((a, b) => rank(a) - rank(b)).slice(0, 8) : [];
  const choose = (id: string | undefined) => { onChange(id); setQuery(''); setOpen(false); };
  return (
    <section className="card form">
      <h2>Dans les recettes</h2>
      {food
        ? <p>Compte comme <b>{food.name}</b>{count ? `, présent dans ${count} ${count > 1 ? 'recettes' : 'recette'}` : '. Aucune recette n’en utilise pour l’instant'}.</p>
        : <p>Aucun aliment associé : les recettes ne se serviront pas de ce produit.</p>}
      {(open || !food) && (
        <>
          <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Aliment que ce produit remplace" placeholder="Pâtes, thon, lait…" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          {found.length > 0 && (
            <div className="results">
              {found.map(({ f, n }) => <button type="button" key={f.id} onClick={() => choose(f.id)}><span className="grow"><b>{f.name}</b><small className="muted">{n ? `${n} ${n > 1 ? 'recettes' : 'recette'}` : 'Aucune recette'}</small></span><Icon name="plus" size={20} /></button>)}
            </div>
          )}
          {query.trim() && !found.length && <p className="muted">Aucun aliment trouvé.</p>}
        </>
      )}
      {food && !open && <div className="two"><button type="button" className="btn soft" onClick={() => setOpen(true)}>Changer</button><button type="button" className="btn soft" onClick={() => choose(undefined)}>Dissocier</button></div>}
    </section>
  );
}

/** Dans la liste de courses ; `extra` : ce qu'il faut en plus pour tenir la période. Une ligne cochée reste visible, pour pouvoir se reprendre. */
export function RestockCard({ today, extra }: { today: string; extra: StockUp[] }) {
  const state = useAppState();
  const [done, setDone] = useState<Record<string, number>>({});
  const list = restock(state, today);
  const rows = state.pantry.filter((s) => done[s.id] || list.some((r) => r.item.id === s.id));
  if (!rows.length) return null;
  const toggle = (id: string, n: number) => {
    const bought = done[id];
    update((s) => addPacks(s, id, bought ? -bought : n));
    setDone({ ...done, [id]: bought ? 0 : n });
  };
  return (
    <section className="card shop">
      <h2>Réserves à racheter</h2>
      {rows.map((s) => {
        const r = list.find((x) => x.item.id === s.id);
        const n = done[s.id] || r!.packs + (extra.find((x) => x.foodId === s.foodId)?.packs ?? 0);
        return (
          <label className="check" key={s.id}>
            <input type="checkbox" checked={!!done[s.id]} onChange={() => toggle(s.id, n)} />
            <span className="grow">{s.name}<small className="block muted">{done[s.id] ? `Rangé : ${weight(inStock(s))} en réserve` : `Reste ${weight(inStock(s))}${r!.need > 0 ? `, ${weight(r!.need)} au menu` : ''}${extra.some((x) => x.foodId === s.foodId) ? ', et de quoi tenir la période' : ''}`}</small></span>
            <b>{n} × {weight(s.pack)}</b>
          </label>
        );
      })}
      <p className="muted">Cocher ajoute les paquets à vos réserves.</p>
    </section>
  );
}

const PERIOD_NAMES: Record<number, string> = { 7: '1 semaine', 14: '2 semaines', 30: '1 mois' };
const some = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

/** Dans la liste de courses : de quoi cuisiner toute la période. Tant que l'écran est ouvert, la liste ne bouge pas. */
export function StockUpCard({ today, items, done, onDone }: { today: string; items: StockUp[]; done: string[]; onDone: (ids: string[]) => void }) {
  const state = useAppState();
  const days = periodOf(state);
  const [removed, setRemoved] = useState<StockUp | null>(null);
  if (!state.pantry.length) return null;
  const toggle = (s: StockUp) => {
    const bought = done.includes(s.foodId);
    update((x) => buy(x, s, today, bought));
    onDone(bought ? done.filter((id) => id !== s.foodId) : [...done, s.foodId]);
  };
  const avoid = (s: StockUp, on: boolean) => { update((x) => setAvoid(x, s.foodId, on)); setRemoved(on ? s : null); };
  const week = weekOf(state);
  const mains = openMeals(state, today, ['lunch', 'dinner']);
  const mornings = openMeals(state, today, ['breakfast']);
  const meals = [mains && some(mains, 'déjeuner ou dîner', 'déjeuners et dîners'), mornings && some(mornings, 'petit-déjeuner', 'petits-déjeuners')].filter(Boolean).join(' et ');
  return (
    <section className="card shop stock-up">
      <h2>Courses pour tenir</h2>
      <Choices label="Durée des courses" value={days} onChange={(d: number) => update((s) => ({ ...s, shopping: { ...s.shopping, days: d } }))} options={PERIODS.map((d) => ({ value: d as number, name: PERIOD_NAMES[d] }))} />
      <h3>Repas à préparer, par personne</h3>
      <p className="muted">Nombre de jours par semaine, gamelles du midi comprises.</p>
      {([['breakfast', 'Petits-déjeuners'], ['lunch', 'Déjeuners et gamelles'], ['dinner', 'Dîners']] as const).map(([key, name]) => {
        const n = week[key];
        const set = (value: number) => update((s) => ({ ...s, shopping: { ...s.shopping, week: { ...weekOf(s), [key]: value } } }));
        return (
          <div className="between" key={key}>
            <span className="grow">{name}<small className="block muted">{overPeriod(state, n)} repas sur {PERIOD_NAMES[days]}</small></span>
            <div className="stepper"><IconButton icon="minus" label={`Un jour de moins : ${name}`} disabled={n <= 0} onClick={() => set(n - 1)} /><b>{n}/7</b><IconButton icon="plus" label={`Un jour de plus : ${name}`} disabled={n >= 7} onClick={() => set(n + 1)} /></div>
          </div>
        );
      })}
      <p className="muted">{meals ? <>{items.length ? 'De quoi préparer' : 'Avec les achats ci-dessus, vos réserves suffisent à peu près pour'} {meals}, en plus de ceux déjà prévus ou notés, pour {some(state.shopping.people, 'personne', 'personnes')}.</> : 'Aucun autre repas à préparer sur cette période.'}</p>
      <label className="check setting"><input type="checkbox" checked={frozenOn(state)} onChange={(e) => { const frozen = e.target.checked; update((s) => ({ ...s, shopping: { ...s.shopping, frozen } })); }} /><span className="grow">Acheter en surgelé<small className="block muted">Oignons, légumes, framboises, poisson</small></span></label>
      {removed && <p role="status" className="status">{removed.name} : écarté, la liste est refaite. <button type="button" className="link" onClick={() => avoid(removed, false)}>Annuler</button></p>}
      {SHELVES.map((shelf) => {
        const group = items.filter((s) => s.shelf === shelf.id);
        return group.length > 0 && (
          <div key={shelf.id}>
            <h3>{shelf.name}</h3>
            {shelf.id === 'fresh' && days > 7 && <p className="muted">Quantités pour toute la période : à prendre au fil des semaines, ou à congeler.</p>}
            {group.map((s) => (
              <div className="stock-line" key={s.foodId}>
              <label className="check">
                <input type="checkbox" checked={done.includes(s.foodId)} onChange={() => toggle(s)} />
                <span className="grow">{s.name}<small className="block muted">{s.dishes[0]}{s.dishes.length > 1 && ` et ${some(s.dishes.length - 1, 'autre plat', 'autres plats')}`}</small></span>
                <b>{s.packs} × {weight(s.pack)}</b>
              </label>
              {!done.includes(s.foodId) && <IconButton icon="close" label={`Je n’aime pas : ${s.name}`} onClick={() => avoid(s, true)} />}
              </div>
            ))}
          </div>
        );
      })}
      {items.length > 0 && <p className="muted">Facultatif. Cocher range l’achat dans vos réserves, la croix écarte un aliment que vous n’aimez pas.</p>}
      <button type="button" className="link" onClick={() => navigate('/ecartes')}>Voir les aliments écartés{state.avoid.length > 0 && ` (${state.avoid.length})`}</button>
    </section>
  );
}
