import { useMemo, useState } from 'react';
import { toKey } from '../domain/dates';
import { findFood, FOODS, normalize, searchFoods } from '../domain/foods';
import { scale, total } from '../domain/nutrition';
import { allRecipes, findRecipe, matchesFilter, perServing, recipeEntry, toIngredient, type RecipeFilter } from '../domain/recipes';
import { boxOf, CUISINES, cuisineOf } from '../domain/cuisine';
import { avoidedIn } from '../domain/avoid';
import { offSeason } from '../domain/season';
import { MEALS, type Entry, type MealId, type Recipe } from '../domain/types';
import { back, backTwice, navigate, replace } from '../router';
import { newId, update, updateMeal, useAppState } from '../store';
import { ExtraRows } from './Extras';
import { Choices, dec, Field, Icon, IconButton, int, PageHeader, parseNum, portions, useHistoryState } from '../ui';

type At = { date: string; meal: MealId };
const suffix = (at?: At) => (at ? `/${at.date}/${at.meal}` : '');

const COLOR: Record<string, string> = {
  W: '#f3efe2', O: '#ff8a4d', G: '#8dbb57', Y: '#ffd75a', R: '#d8433b', B: '#a9683c', P: '#6a4a8c', T: '#e8c67a', K: '#3a1b47',
  r: '#f79abb', o: '#ffc38f', l: '#ddf25b', b: '#8fc7f5', y: '#ffe28a',
};
const OWN = ['lGOWR', 'bYGWR', 'oRYGW', 'rWGYB'];
const colorsOf = (r: Recipe) => r.colors ?? OWN[[...r.id].reduce((n, c) => n + c.charCodeAt(0), 0) % OWN.length];

export function Plate({ recipe, size }: { recipe: Recipe; size: number }) {
  const [bg, a, b, c, d] = [...colorsOf(recipe)].map((k) => COLOR[k]);
  return (
    <div className="plate" style={{ background: bg }}>
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 126 126">
        <circle cx="63" cy="63" r="61" fill="#fff" />
        <circle cx="63" cy="63" r="48" fill={a} />
        <path d="M63 63V15a48 48 0 0 1 42 72z" fill={b} />
        <path d="M63 63l42 24a48 48 0 0 1-84 0z" fill={c} />
        {[[78, 42, 8], [92, 58, 8], [46, 90, 6], [64, 96, 6], [40, 52, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={d} />)}
      </svg>
    </div>
  );
}

const FILTERS: { value: RecipeFilter | 'season'; name: string }[] = [
  { value: 'all', name: 'Toutes' }, { value: 'season', name: 'De saison' }, { value: 'box', name: 'Gamelle' }, { value: 'hand', name: 'Sur le pouce' }, ...CUISINES.map((c) => ({ value: c.id, name: c.name })), { value: 'mine', name: 'Mes recettes' }, { value: 'breakfast', name: 'Petit-déjeuner' }, { value: 'lunch', name: 'Midi' }, { value: 'main', name: 'Midi et soir' }, { value: 'starter', name: 'Entrées' }, { value: 'soup', name: 'Soupes' }, { value: 'salad', name: 'Salades' }, { value: 'pasta', name: 'Pâtes' }, { value: 'rice', name: 'Riz' }, { value: 'pizza', name: 'Pizzas' }, { value: 'sandwich', name: 'Sandwichs' }, { value: 'meat', name: 'Viande' }, { value: 'fish', name: 'Poisson' }, { value: 'snack', name: 'Collations' }, { value: 'dessert', name: 'Desserts' },
  { value: 'vegetarian', name: 'Végétariennes' }, { value: 'protein', name: 'Protéinées' }, { value: 'quick', name: '20 min ou moins' },
];

export function RecipesScreen({ at }: { at?: At }) {
  const state = useAppState();
  const [query, setQuery] = useHistoryState('query', '');
  const [filter, setFilter] = useHistoryState<RecipeFilter | 'season'>('filter', 'all');
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const day = at?.date ?? toKey(new Date());
  const off = useMemo(() => new Set(allRecipes(state).filter((r) => offSeason(state, r, day).length).map((r) => r.id)), [state, day]);
  const found = allRecipes(state).filter((r) => {
    if (filter === 'season' ? off.has(r.id) : !matchesFilter(r, filter)) return false;
    const text = normalize([r.name, ...r.ingredients.map((i) => i.name)].join(' '));
    return words.every((w) => text.includes(w));
  });
  // Ce qui est de saison d'abord, ce qui contient un aliment écarté à la fin.
  const avoided = avoidedIn(state);
  const out = new Map(found.map((r) => [r.id, avoided(r)] as const).filter(([, names]) => names.length));
  const rank = (r: Recipe) => (out.has(r.id) && !r.custom ? 2 : off.has(r.id) ? 1 : 0);
  const recipes = [...found].sort((a, b) => rank(a) - rank(b));
  const create = () => navigate('/recette-creer');
  return (
    <main className="screen">
      {at ? <PageHeader title="Choisir une recette" sub={MEALS.find((m) => m.id === at.meal)!.name} parent={`/ajouter${suffix(at)}`} /> : <h1>Recettes</h1>}
      {!at && <div className="three"><button type="button" className="btn primary" onClick={() => navigate('/menus')}>Menus</button><button type="button" className="btn primary" onClick={() => navigate('/courses')}>Courses</button><button type="button" className="btn primary" onClick={() => navigate('/reserves')}>Réserves</button></div>}
      <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Chercher une recette ou un ingrédient" placeholder="Recette ou ingrédient" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <div className="chips" role="group" aria-label="Filtre">
        {FILTERS.map((f) => <button type="button" key={f.value} aria-pressed={f.value === filter} onClick={() => setFilter(f.value)}>{f.name}</button>)}
      </div>
      <div className="recipe-grid">
        {recipes.map((r) => (
          <button type="button" className="recipe-card" key={r.id} onClick={() => navigate(`/recette/${encodeURIComponent(r.id)}${suffix(at)}`)}>
            <Plate recipe={r} size={104} />
            <span className="recipe-text"><b>{r.name}</b><small>{r.minutes > 0 && `${r.minutes} min, `}{int(perServing(r).kcal)} kcal</small>{out.has(r.id) ? <small>Avec {out.get(r.id)!.join(', ').toLowerCase()}</small> : off.has(r.id) && <small>Hors saison</small>}</span>
          </button>
        ))}
      </div>
      {!recipes.length && <p className="muted">{filter === 'mine' && !query ? 'Vous n’avez pas encore de recette. Créez la vôtre, ou adaptez une recette du catalogue.' : 'Aucune recette trouvée.'}</p>}
      <button type="button" className="btn outline" onClick={create}><Icon name="plus" />Créer une recette</button>
    </main>
  );
}

function mealOfNow(): MealId {
  const h = new Date().getHours();
  return h < 11 ? 'breakfast' : h < 15 ? 'lunch' : h < 18 ? 'snacks' : 'dinner';
}

export function RecipeScreen({ id, at, servings }: { id: string; at?: At; servings?: number }) {
  const state = useAppState();
  const recipe = findRecipe(state, id);
  const [people, setPeople] = useState(recipe?.servings ?? 1);
  const [eaten, setEaten] = useState(servings && servings >= 0.5 && servings <= 10 ? servings : 1);
  const [meal, setMeal] = useState<MealId>(at?.meal ?? mealOfNow());
  const [added, setAdded] = useState<{ date: string; meal: MealId } | null>(null);
  const parent = `/recettes${suffix(at)}`;
  if (!recipe) return <main className="screen"><PageHeader title="Recette introuvable" parent={parent} /></main>;

  const one = perServing(recipe);
  const off = offSeason(state, recipe, at?.date ?? toKey(new Date()));
  const avoided = avoidedIn(state)(recipe);
  const style = CUISINES.find((c) => c.id === cuisineOf(recipe))?.name;
  const box = boxOf(recipe);
  const add = () => {
    const date = at?.date ?? toKey(new Date());
    updateMeal(date, meal, (l) => [...l, recipeEntry(recipe, eaten, newId())]);
    if (at) backTwice(`/repas/${date}/${meal}`);
    else setAdded({ date, meal });
  };
  const remove = () => {
    if (!confirm(`Supprimer la recette « ${recipe.name} » ? Les repas déjà notés ne changent pas.`)) return;
    update((s) => ({ ...s, recipes: s.recipes.filter((r) => r.id !== recipe.id) }));
    back(parent);
  };

  return (
    <main className="screen">
      <PageHeader title={recipe.name} sub={[recipe.minutes > 0 && `${recipe.minutes} min`, `${int(one.kcal)} kcal par part`].filter(Boolean).join(', ')} parent={parent} />
      {(style || box) && <p className="muted">{[style && `Style ${style.toLowerCase()}.`, box && `En gamelle : ${box === 'cold' ? 'se mange froid' : 'à réchauffer'}, à garder au frais jusqu’au repas.`].filter(Boolean).join(' ')}</p>}
      {off.length > 0 && <p className="note">{off[0] === 'plat froid' ? 'Plutôt un plat d’été.' : `Hors saison en ce moment : ${off.join(', ').toLowerCase()}.`}</p>}
      {avoided.length > 0 && <p className="note">Contient un aliment que vous avez écarté : {avoided.join(', ').toLowerCase()}.</p>}
      <div className="recipe-hero"><Plate recipe={recipe} size={150} /></div>
      <section className="card dark macros" aria-label="Valeurs par part">
        <div><span>Glucides</span><b>{dec(one.carbs)} g</b></div>
        <div><span>Protéines</span><b>{dec(one.protein)} g</b></div>
        <div><span>Lipides</span><b>{dec(one.fat)} g</b></div>
      </section>

      <dl className="card table" aria-label="Fibres, sucres et sel par part"><ExtraRows entry={recipeEntry(recipe, 1, '')} /></dl>
      <p className="note">Par part. Le sel que vous ajoutez en cuisinant n’est pas compté.</p>

      <section className="card form">
        <div className="between"><h2>Parts mangées</h2><div className="stepper"><IconButton icon="minus" label="Une demi-part en moins" disabled={eaten <= 0.5} onClick={() => setEaten(eaten - 0.5)} /><b>{dec(eaten)}</b><IconButton icon="plus" label="Une demi-part en plus" disabled={eaten >= 10} onClick={() => setEaten(eaten + 0.5)} /></div></div>
        {!at && <Choices label="Repas" value={meal} onChange={setMeal} options={MEALS.map((m) => ({ value: m.id, name: m.id === 'breakfast' ? 'Matin' : m.id === 'lunch' ? 'Midi' : m.id === 'dinner' ? 'Soir' : 'Collation' }))} />}
        <button type="button" className="btn primary" onClick={add}>Ajouter au journal ({int(one.kcal * eaten)} kcal)</button>
        {added && <p role="status" className="status">Ajouté au journal d’aujourd’hui. <button type="button" className="link" onClick={() => navigate(`/repas/${added.date}/${added.meal}`)}>Voir le repas</button></p>}
      </section>

      <section className="card">
        <div className="between"><h2>Ingrédients</h2><div className="stepper"><IconButton icon="minus" label="Une personne de moins" disabled={people <= 1} onClick={() => setPeople(people - 1)} /><b>{people} {people > 1 ? 'parts' : 'part'}</b><IconButton icon="plus" label="Une personne de plus" disabled={people >= 20} onClick={() => setPeople(people + 1)} /></div></div>
        <ul className="ingredients">
          {recipe.ingredients.map((i) => {
            const g = (i.grams * people) / recipe.servings;
            return <li key={i.id}><span>{/\(\d+\)$/.test(i.name) && people !== recipe.servings ? i.name.replace(/ \(\d+\)$/, '') : i.name}</span><b>{g < 10 ? dec(g) : int(g)} g</b></li>;
          })}
        </ul>
      </section>
      {recipe.steps.length > 0 && <section className="card"><h2>Préparation</h2><ol className="steps">{recipe.steps.map((s, i) => <li key={i}>{s}</li>)}</ol></section>}

      <button type="button" className="btn outline" onClick={() => navigate(`/recette-creer/${encodeURIComponent(recipe.id)}`)}>{recipe.custom ? 'Modifier la recette' : 'Adapter cette recette'}</button>
      {recipe.ingredients.length > 0 && <button type="button" className="btn outline" onClick={() => navigate(`/ecartes/${encodeURIComponent(recipe.id)}`)}>Écarter un ingrédient</button>}
      {recipe.custom && <button type="button" className="btn soft" onClick={remove}>Supprimer la recette</button>}
    </main>
  );
}

type Line = Entry & { text: string };
const toLine = (e: Entry): Line => ({ ...e, text: String(e.grams).replace('.', ',') });

/** Création, modification d'une recette personnelle, ou copie adaptée d'une recette du catalogue. */
export function RecipeEditor({ sourceId }: { sourceId?: string }) {
  const state = useAppState();
  const source = sourceId ? findRecipe(state, sourceId) : undefined;
  const editing = source?.custom ? source : undefined;
  const [name, setName] = useState(source ? (editing ? source.name : `${source.name} (ma version)`) : '');
  const [servings, setServings] = useState(String(source?.servings ?? 2));
  const [minutes, setMinutes] = useState(source?.minutes ? String(source.minutes) : '');
  const [vegetarian, setVegetarian] = useState(source?.vegetarian ?? false);
  const [lines, setLines] = useState<Line[]>(() => (source?.ingredients ?? []).map(toLine));
  const [steps, setSteps] = useState((source?.steps ?? []).join('\n'));
  const [query, setQuery] = useState('');
  const [tried, setTried] = useState(false);

  const n = parseNum(servings, 1, 50);
  const min = minutes.trim() ? parseNum(minutes, 0, 2000) : 0;
  const gramsOf = (l: Line) => parseNum(l.text, 0.1, 10000);
  const ingredients = lines.map(({ text: _text, ...e }, i): Entry => ({ ...e, grams: gramsOf(lines[i]) ?? 0 }));
  const linesOk = lines.length > 0 && lines.every((l) => gramsOf(l) !== null);
  const one = n ? perServing({ ingredients, servings: n }) : null;
  const found = query.trim() ? searchFoods([...state.customFoods, ...FOODS], query).slice(0, 8) : [];

  const save = () => {
    setTried(true);
    if (!name.trim() || n === null || min === null || !linesOk) return;
    const recipe: Recipe = {
      id: editing?.id ?? `ma-recette-${newId()}`, name: name.trim(), servings: n, minutes: Math.round(min), ingredients,
      steps: steps.split('\n').map((s) => s.trim()).filter(Boolean), vegetarian, custom: true,
    };
    update((s) => ({ ...s, recipes: editing ? s.recipes.map((r) => (r.id === recipe.id ? recipe : r)) : [recipe, ...s.recipes] }));
    if (editing) back(`/recette/${recipe.id}`);
    else replace(`/recette/${recipe.id}`);
  };

  return (
    <main className="screen with-action">
      <PageHeader title={editing ? 'Modifier la recette' : source ? 'Adapter la recette' : 'Créer une recette'} sub={one && lines.length ? `${int(one.kcal)} kcal par part` : undefined} parent="/recettes" />
      <section className="card form">
        <Field text label="Nom" value={name} onChange={setName} error={tried && !name.trim() && 'Donnez un nom à la recette'} />
        <div className="two">
          <Field label="Parts" value={servings} onChange={setServings} error={tried && n === null && 'Entre 1 et 50'} />
          <Field label="Durée (facultatif)" unit="min" value={minutes} onChange={setMinutes} error={tried && min === null && 'En minutes'} />
        </div>
        <label className="check"><input type="checkbox" checked={vegetarian} onChange={(e) => setVegetarian(e.target.checked)} />Recette végétarienne</label>
      </section>

      <section className="card form">
        <h2>Ingrédients</h2>
        <p className="muted">Quantités pour toute la recette, pesées crues si vous choisissez l’aliment cru.</p>
        {lines.map((l) => (
          <div className="ingredient-line" key={l.id}>
            <span className="grow"><b>{l.name}</b><small className="muted">{int(scale(l.per100, gramsOf(l) ?? 0).kcal)} kcal</small></span>
            <label className="field-input"><input inputMode="decimal" aria-label={`${l.name}, en grammes`} aria-invalid={gramsOf(l) === null} value={l.text} onFocus={(e) => e.target.select()} onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, text: e.target.value } : x)))} /><span className="muted">g</span></label>
            <IconButton icon="trash" label={`Retirer ${l.name}`} onClick={() => setLines(lines.filter((x) => x.id !== l.id))} />
          </div>
        ))}
        <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Ajouter un ingrédient" placeholder="Ajouter un ingrédient" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        {found.length > 0 && (
          <div className="results">
            {found.map((f) => (
              <button type="button" key={f.id} onClick={() => { setLines([...lines, toLine(toIngredient(findFood(state, f.id) ?? f, f.portion, newId()))]); setQuery(''); }}>
                <span className="grow"><b>{f.name}</b><small className="muted">{int(f.kcal)} kcal pour 100 g</small></span><Icon name="plus" size={20} />
              </button>
            ))}
          </div>
        )}
        {query.trim() && !found.length && <p className="muted">Aucun aliment trouvé.</p>}
        {tried && !linesOk && <p className="error">{lines.length ? 'Indiquez une quantité pour chaque ingrédient.' : 'Ajoutez au moins un ingrédient.'}</p>}
        {lines.length > 0 && <p className="note">Total de la recette : {int(total(ingredients).kcal)} kcal</p>}
      </section>

      <section className="card form">
        <label className="field"><span className="field-label">Préparation (facultatif, une étape par ligne)</span><textarea rows={5} value={steps} onChange={(e) => setSteps(e.target.value)} /></label>
      </section>
      <div className="action"><button type="button" className="btn primary" onClick={save}>Enregistrer la recette</button></div>
    </main>
  );
}

/** Une recette déjà au journal : on change seulement le nombre de parts. */
export function ServingScreen({ date, meal, entry }: At & { entry: Entry }) {
  const [n, setN] = useState(entry.grams / 100);
  const parent = `/repas/${date}/${meal}`;
  const v = scale(entry.per100, n * 100);
  return (
    <main className="screen with-action">
      <PageHeader title={entry.name} sub={`${int(entry.per100.kcal)} kcal par part`} parent={parent} />
      <section className="card dark food-total"><strong>{int(v.kcal)}</strong><span>kcal</span></section>
      <section className="card quantity"><IconButton icon="minus" label="Une demi-part en moins" disabled={n <= 0.5} onClick={() => setN(n - 0.5)} /><strong className="servings">{portions(n)}</strong><IconButton icon="plus" tone="lime" label="Une demi-part en plus" disabled={n >= 10} onClick={() => setN(n + 0.5)} /></section>
      <dl className="card table">
        <div><dt>Glucides</dt><dd>{dec(v.carbs)} g</dd></div>
        <div><dt>Protéines</dt><dd>{dec(v.protein)} g</dd></div>
        <div><dt>Lipides</dt><dd>{dec(v.fat)} g</dd></div>
        <ExtraRows entry={{ ...entry, grams: n * 100 }} />
      </dl>
      <div className="action"><button type="button" className="btn primary" onClick={() => { updateMeal(date, meal, (l) => l.map((e) => (e.id === entry.id ? { ...e, grams: n * 100 } : e))); back(parent); }}>Enregistrer</button></div>
    </main>
  );
}
