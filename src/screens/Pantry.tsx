import { useState } from 'react';
import { toKey } from '../domain/dates';
import { findFood, FOODS, searchFoods } from '../domain/foods';
import { addPacks, defaultMin, inStock, STAPLES, storable } from '../domain/pantry';
import { restock, weight } from '../domain/plan';
import type { StockItem } from '../domain/types';
import { back, navigate } from '../router';
import { newId, update, useAppState } from '../store';
import { dec, Field, Icon, IconButton, PageHeader, parseNum, useNow } from '../ui';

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
      <button type="button" className="btn primary" onClick={() => navigate('/reserve')}><Icon name="plus" />Ajouter une réserve</button>
      <button type="button" className="btn outline" onClick={() => navigate('/courses')}>Liste de courses</button>
      {items.length > 0 && <p className="muted">Le bouton + ajoute un paquet. Touchez une ligne pour corriger la quantité. {state.shopping.people > 1 ? `Un plat noté est retiré pour ${state.shopping.people} personnes, comme dans la liste de courses.` : 'Seule votre part est retirée ; pour cuisiner à plusieurs, réglez le nombre de personnes dans la liste de courses.'}</p>}
    </main>
  );
}

const str = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

export function StockScreen({ id }: { id?: string }) {
  const state = useAppState();
  const today = toKey(useNow());
  const old = state.pantry.find((s) => s.id === id);
  const [foodId, setFoodId] = useState(old?.foodId ?? '');
  const [query, setQuery] = useState('');
  const [f, setF] = useState({ name: old?.name ?? '', pack: old ? str(old.pack) : '', count: old ? str(inStock(old) / old.pack) : '1', min: old ? str(old.min) : '' });
  const [tried, setTried] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const have = new Set(state.pantry.map((s) => s.foodId));
  const pick = (food: { id: string; name: string }, pack: number, min = defaultMin(pack)) => {
    // Déjà suivi : on ouvre sa fiche plutôt que d'en créer une deuxième.
    const same = state.pantry.find((s) => s.foodId === food.id);
    if (same) return navigate(`/reserve/${same.id}`);
    setFoodId(food.id);
    setF({ name: food.name, pack: str(pack), count: '1', min: str(min) });
    window.scrollTo(0, 0);
  };

  if (!foodId) {
    const found = query.trim() ? searchFoods([...state.customFoods, ...FOODS].filter(storable), query).slice(0, 12) : [];
    return (
      <main className="screen">
        <PageHeader title="Ajouter une réserve" parent="/reserves" />
        <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Chercher un aliment" placeholder="Chercher un aliment" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        {query.trim() && <section className="card list" aria-label="Aliments">
          {query.trim() && found.map((food) => ({ food, name: food.name, pack: food.portion })).map(({ food, name, pack }) => (
            <div className="row" key={food.id}><button type="button" className="row-main" onClick={() => pick({ id: food.id, name }, pack)}><span className="grow"><b>{name}</b>{have.has(food.id) && <small>Déjà dans vos réserves</small>}</span><Icon name="plus" size={20} /></button></div>
          ))}
          {query.trim() && !found.length && <p className="empty">Aucun aliment trouvé.</p>}
        </section>}
        {!query.trim() && <p className="muted">Le bouton + ajoute un paquet, une boîte ou une pièce. Touchez le nom pour choisir la quantité.</p>}
        {!query.trim() && [false, true].map((fresh) => (
          <section className="card list" key={String(fresh)} aria-label={fresh ? 'Frais' : 'Placard'}>
            <h2 className="list-title">{fresh ? 'Frais' : 'Placard'}</h2>
            {STAPLES.filter((s) => s.fresh === fresh).map(({ food, name, pack, min }) => {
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
        <p className="muted">Choisissez l’aliment que vous notez d’habitude dans vos repas. Un produit scanné se suit avec sa propre fiche, mais les recettes ne le reconnaissent pas : pour elles, prenez l’aliment courant. Le riz, les pâtes et les légumes secs notés cuits sont convertis en poids sec.</p>
      </main>
    );
  }

  const pack = parseNum(f.pack, 1, 50000);
  const count = parseNum(f.count, 0, 1000);
  const min = parseNum(f.min, 0, 100000);
  const save = () => {
    setTried(true);
    if (!f.name.trim() || pack === null || count === null || min === null) return;
    const same = old && pack === old.pack && f.count === str(inStock(old) / old.pack);
    // Quantité inchangée : on garde le compte exact et son point de départ.
    const item: StockItem = { id: old?.id ?? newId(), foodId, name: f.name.trim(), pack, min, grams: same ? old.grams : Math.round(count * pack * 100) / 100, since: same ? old.since : today, ...(old?.auto && !min && { auto: true }) };
    update((s) => ({ ...s, pantry: old ? s.pantry.map((x) => (x.id === old.id ? item : x)) : [...s.pantry, item] }));
    back('/reserves');
  };
  return (
    <main className="screen with-action">
      <PageHeader title={old ? 'Modifier la réserve' : 'Ajouter une réserve'} sub={findFood(state, foodId)?.name} parent="/reserves" />
      <section className="card form">
        <Field text label="Nom" value={f.name} onChange={set('name')} error={tried && !f.name.trim() && 'Donnez un nom'} />
        <Field label="Poids d’un paquet, d’une boîte ou d’une pièce" unit="g" value={f.pack} onChange={set('pack')} error={tried && pack === null && 'Poids en grammes'} />
        <Field label="Combien en avez-vous ?" value={f.count} onChange={set('count')} error={tried && count === null && 'Par exemple 2 ou 0,5'} />
        {pack !== null && count !== null && <p className="note">Soit <b>{weight(pack * count)}</b> en réserve.</p>}
        <Field label="À racheter quand il reste" unit="g" value={f.min} onChange={set('min')} error={tried && min === null && 'Quantité en grammes'} />
        <p className="muted">Pour une conserve, indiquez le poids égoutté : c’est celui des repas.</p>
      </section>
      {old && <button type="button" className="btn outline" onClick={() => { if (confirm(`Ne plus suivre « ${old.name} » ?`)) { update((s) => ({ ...s, pantry: s.pantry.filter((x) => x.id !== old.id) })); back('/reserves'); } }}>Ne plus suivre</button>}
      <div className="action"><button type="button" className="btn primary" onClick={save}>Enregistrer</button></div>
    </main>
  );
}

/** Dans la liste de courses. Une ligne cochée reste visible, pour pouvoir se reprendre. */
export function RestockCard({ today }: { today: string }) {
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
        const n = done[s.id] || r!.packs;
        return (
          <label className="check" key={s.id}>
            <input type="checkbox" checked={!!done[s.id]} onChange={() => toggle(s.id, n)} />
            <span className="grow">{s.name}<small className="block muted">{done[s.id] ? `Rangé : ${weight(inStock(s))} en réserve` : `Reste ${weight(inStock(s))}${r!.need > 0 ? `, ${weight(r!.need)} au menu` : ''}`}</small></span>
            <b>{n} × {weight(s.pack)}</b>
          </label>
        );
      })}
      <p className="muted">Cocher ajoute les paquets à vos réserves.</p>
    </section>
  );
}
