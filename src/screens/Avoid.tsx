import { useMemo, useState } from 'react';
import { avoidable, avoids, setAvoid, type Avoidable } from '../domain/avoid';
import { findFood, normalize } from '../domain/foods';
import { findRecipe } from '../domain/recipes';
import { update, useAppState } from '../store';
import { Icon, IconButton, PageHeader } from '../ui';

/** Les aliments que l'on n'aime pas ; ouvert depuis une recette, ses ingrédients sont proposés d'abord. */
export function AvoidScreen({ recipeId }: { recipeId?: string }) {
  const state = useAppState();
  const [query, setQuery] = useState('');
  const recipe = recipeId ? findRecipe(state, recipeId) : undefined;
  const all = useMemo(() => avoidable(state), [state]);
  const no = avoids(state);
  const words = normalize(query).split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/[sx]$/, '') : w));
  const found = words.length ? all.filter((a) => words.every((w) => ` ${normalize(a.name)}`.includes(` ${w}`))) : [];
  const out = state.avoid.map((id): Avoidable => {
    const only = avoids({ ...state, avoid: [id] });
    return all.find((a) => only(a.foodId)) ?? { foodId: id, name: findFood(state, id)?.name ?? id, recipes: 0 };
  });
  const row = (a: Avoidable) => {
    const off = no(a.foodId);
    return (
      <div className="row" key={a.foodId}>
        <div className="row-main"><span className="grow"><b>{a.name}</b><small>{off ? 'Écarté, ' : ''}{a.recipes} {a.recipes > 1 ? 'recettes' : 'recette'}</small></span></div>
        <IconButton icon={off ? 'plus' : 'close'} label={`${off ? 'Remettre' : 'Écarter'} : ${a.name}`} onClick={() => update((s) => setAvoid(s, a.foodId, !off))} />
      </div>
    );
  };
  return (
    <main className="screen">
      <PageHeader title="Aliments écartés" sub="Ce que vous n’aimez pas" parent={recipe ? `/recette/${encodeURIComponent(recipe.id)}` : '/objectifs'} />
      <label className="search"><Icon name="search" size={20} /><input type="search" autoComplete="off" aria-label="Chercher un aliment à écarter" placeholder="Champignons, chèvre…" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {words.length > 0 && <section className="card list" aria-label="Aliments trouvés">{found.length ? found.map(row) : <p className="empty">Aucune recette du catalogue n’en contient.</p>}</section>}
      {!words.length && recipe && <section className="card list" aria-label="Ingrédients de la recette"><h2 className="list-title">{recipe.name}</h2>{avoidable(state, [recipe]).map(row)}</section>}
      {!words.length && out.length > 0 && <section className="card list" aria-label="Écartés"><h2 className="list-title">Écartés</h2>{out.map(row)}</section>}
      <p className="muted">Les recettes du catalogue qui en contiennent ne sont plus proposées, et les courses pour tenir n’en font plus acheter. Vos propres recettes, vos repas enregistrés et vos menus prévus ne changent pas.</p>
      <p className="note">En cas d’allergie, vérifiez toujours les étiquettes : un produit tout prêt, comme un pesto, peut en contenir sans que l’application le sache.</p>
    </main>
  );
}
