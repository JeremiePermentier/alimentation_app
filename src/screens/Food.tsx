import { useState } from 'react';
import { findFood, usualGrams } from '../domain/foods';
import type { Draft } from '../domain/products';
import { pickExtra, scale } from '../domain/nutrition';
import { MEALS, type Food, type MealId } from '../domain/types';
import { Count } from '../juice';
import { back, navigate, replace } from '../router';
import { addFood, newId, toggleFavorite, update, updateMeal, useAppState } from '../store';
import { ExtraRows } from './Extras';
import { Choices, dec, Field, IconButton, int, PageHeader, parseNum } from '../ui';

type At = { date: string; meal: MealId };

/** Fiche d'un aliment à ajouter, ou d'une entrée déjà au journal à modifier. */
export function FoodScreen({ date, meal, foodId, entryId }: At & { foodId?: string; entryId?: string }) {
  const state = useAppState();
  const entry = state.days[date]?.meals[meal].find((e) => e.id === entryId);
  const food = findFood(state, entry?.foodId ?? foodId ?? '');
  const [text, setText] = useState(() => String(entry?.grams ?? (food ? usualGrams(state, food, meal) : 100)).replace('.', ','));
  const parent = `/${entryId ? 'repas' : 'ajouter'}/${date}/${meal}`;
  const source = entry?.per100 ?? food;
  if (!source) return <main className="screen"><PageHeader title="Aliment introuvable" parent={parent} /></main>;

  const grams = parseNum(text, 1, 5000);
  const v = scale(source, grams ?? 0);
  const step = (n: number) => setText(String(Math.min(5000, Math.max(5, Math.round((grams ?? 0) + n)))));
  const save = () => {
    if (grams === null) return;
    if (entry) updateMeal(date, meal, (l) => l.map((e) => (e.id === entry.id ? { ...e, grams } : e)));
    else if (food) addFood(date, meal, food, grams);
    back(parent);
  };
  const favorite = !!food && state.favorites.includes(food.id);

  return (
    <main className="screen with-action">
      <PageHeader title={entry?.name ?? food!.name} sub={`${int(source.kcal)} kcal pour 100 g`} parent={parent}>
        {food && <IconButton icon="heart" label="Favori" pressed={favorite} tone={favorite ? 'lime' : 'white'} onClick={() => toggleFavorite(food.id)} />}
      </PageHeader>
      <section className="card dark food-total"><strong><Count value={v.kcal} format={int} /></strong><span>kcal</span></section>
      <section className="card quantity">
        <IconButton icon="minus" label="Moins 10 grammes" onClick={() => step(-10)} />
        <label><input inputMode="decimal" aria-label="Quantité en grammes" value={text} onFocus={(e) => e.target.select()} onChange={(e) => setText(e.target.value)} aria-invalid={grams === null} />g</label>
        <IconButton icon="plus" label="Plus 10 grammes" tone="lime" onClick={() => step(10)} />
      </section>
      {grams === null && <p className="error">Entrez une quantité entre 1 et 5 000 g.</p>}
      {food && <Choices label="Portion" value={grams ?? 0} onChange={(g) => setText(String(g).replace('.', ','))} options={[0.5, 1, 2].map((k) => ({ value: food.portion * k, name: k === 0.5 ? 'Demie' : k === 1 ? 'Une portion' : 'Double', sub: `${dec(food.portion * k)} g` }))} />}
      {food && <p className="muted center">{food.portionLabel === 'portion' ? `Portion estimée : ${dec(food.portion)} g` : `Portion usuelle : ${food.portionLabel}, ${dec(food.portion)} g`}</p>}
      <dl className="card table">
        <div><dt>Glucides</dt><dd>{dec(v.carbs)} g</dd></div>
        <div><dt>Protéines</dt><dd>{dec(v.protein)} g</dd></div>
        <div><dt>Lipides</dt><dd>{dec(v.fat)} g</dd></div>
        <ExtraRows entry={{ id: '', foodId: entry?.foodId ?? food!.id, name: entry?.name ?? food!.name, grams: grams ?? 0.001, per100: source }} />
      </dl>
      {food?.id.startsWith('off-') && <p className="muted center">D’après Open Food Facts, base remplie par le public. <button type="button" className="link" onClick={() => navigate(`/creer/${date}/${meal}/${food.id}`)}>Corriger</button></p>}
      {food?.official && <p className="muted center">Ciqual : {food.official}</p>}
      <div className="action"><button type="button" className="btn primary" disabled={grams === null} onClick={save}>{entry ? 'Enregistrer' : `Ajouter : ${MEALS.find((m) => m.id === meal)!.name.toLowerCase()}`}</button></div>
    </main>
  );
}

/** Sans `at` : un produit à ranger dans les réserves, pas à manger tout de suite. */
export function CustomFoodScreen({ at, foodId }: { at?: At; foodId?: string }) {
  const existing = useAppState().customFoods.find((f) => f.id === foodId);
  const s = (n: number | undefined) => (n === undefined ? '' : String(n).replace('.', ','));
  // Fiche préremplie après un scan sans résultat complet.
  const [draft] = useState<Draft | undefined>(() => history.state?.draft);
  const from: Partial<Food> | undefined = existing ?? draft;
  const [name, setName] = useState(from?.name ?? '');
  const [f, setF] = useState({ kcal: s(from?.kcal), carbs: s(from?.carbs), protein: s(from?.protein), fat: s(from?.fat), fiber: s(from?.fiber), sugars: s(from?.sugars), salt: s(from?.salt), portion: s(from?.portion ?? 100) });
  const [tried, setTried] = useState(false);
  const parent = at ? `/ajouter/${at.date}/${at.meal}` : '/reserves';
  // Les macros sont facultatives : vide = 0.
  const opt = (t: string) => (t.trim() ? parseNum(t, 0, 100) : 0);
  // Fibres, sucres et sel : vide = inconnu.
  const maybe = (t: string) => (t.trim() ? parseNum(t, 0, 100) : undefined);
  const v = { fiber: maybe(f.fiber), sugars: maybe(f.sugars), salt: maybe(f.salt), kcal: parseNum(f.kcal, 0, 900), carbs: opt(f.carbs), protein: opt(f.protein), fat: opt(f.fat), portion: parseNum(f.portion, 1, 5000) };
  const tooMuch = (v.carbs ?? 0) + (v.protein ?? 0) + (v.fat ?? 0) > 100;
  const set = (k: keyof typeof f) => (t: string) => setF({ ...f, [k]: t });
  const sweet = !!v.sugars && v.sugars > (v.carbs ?? 0);
  const macroError = 'Entre 0 et 100 g';

  const save = () => {
    setTried(true);
    const { kcal, carbs, protein, fat, portion, fiber, sugars, salt } = v;
    if (!name.trim() || tooMuch || kcal === null || carbs === null || protein === null || fat === null || portion === null || fiber === null || sugars === null || salt === null || sweet) return;
    const food: Food = { id: existing?.id ?? `perso-${newId()}`, name: name.trim(), kcal, carbs, protein, fat, ...pickExtra({ fiber, sugars, salt }), portion, portionLabel: '1 portion', custom: true };
    if (from?.barcode) food.barcode = from.barcode;
    if (from?.pack) food.pack = from.pack;
    if (from?.like) food.like = from.like;
    update((st) => ({ ...st, customFoods: existing ? st.customFoods.map((x) => (x.id === food.id ? food : x)) : [food, ...st.customFoods] }));
    if (!at) return replace(`/reserve-produit/${encodeURIComponent(food.id)}`, { scanned: true });
    if (!existing) addFood(at.date, at.meal, food, portion);
    back(parent);
  };
  const remove = () => {
    if (!existing || !confirm(`Supprimer « ${existing.name} » de vos aliments ? Les repas déjà notés ne changent pas.`)) return;
    update((st) => ({ ...st, customFoods: st.customFoods.filter((x) => x.id !== existing.id), favorites: st.favorites.filter((x) => x !== existing.id) }));
    back(parent);
  };

  return (
    <main className="screen with-action">
      <PageHeader title={existing ? 'Modifier l’aliment' : 'Créer un aliment'} sub="Valeurs pour 100 g, comme sur l’étiquette" parent={parent} />
      <section className="card form">
        <Field text label="Nom" value={name} onChange={setName} error={tried && !name.trim() && 'Donnez un nom à l’aliment'} />
        <Field label="Calories" unit="kcal" value={f.kcal} onChange={set('kcal')} error={tried && v.kcal === null && 'Entre 0 et 900 kcal'} />
        <Field label="Glucides" unit="g" value={f.carbs} onChange={set('carbs')} error={tried && v.carbs === null && macroError} />
        <Field label="Protéines" unit="g" value={f.protein} onChange={set('protein')} error={tried && v.protein === null && macroError} />
        <Field label="Lipides" unit="g" value={f.fat} onChange={set('fat')} error={tried && v.fat === null && macroError} />
        <Field label="Dont sucres (facultatif)" unit="g" value={f.sugars} onChange={set('sugars')} error={tried && (v.sugars === null ? macroError : sweet && 'Pas plus que les glucides')} />
        <Field label="Fibres (facultatif)" unit="g" value={f.fiber} onChange={set('fiber')} error={tried && v.fiber === null && macroError} />
        <Field label="Sel (facultatif)" unit="g" value={f.salt} onChange={set('salt')} error={tried && v.salt === null && macroError} />
        <Field label="Votre portion" unit="g" value={f.portion} onChange={set('portion')} error={tried && v.portion === null && 'Entre 1 et 5 000 g'} />
        {tried && tooMuch && <p className="error">Les macros dépassent 100 g pour 100 g d’aliment.</p>}
      </section>
      {existing && <button type="button" className="btn outline" onClick={remove}>Supprimer cet aliment</button>}
      <div className="action"><button type="button" className="btn primary" onClick={save}>{existing ? 'Enregistrer' : at ? 'Créer et ajouter au repas' : 'Continuer'}</button></div>
    </main>
  );
}
