import { findFood } from './foods';
import { familyOf, STAPLES } from './pantry';
import { RECIPES } from './recipes';
import type { AppState, Entry, Recipe } from './types';

/** Un même aliment sous toutes ses fiches (cru, cuit, surgelé, jus…). */
function keyOf(state: AppState, foodId: string): string {
  const own = findFood(state, foodId);
  const food = own?.like ? findFood(state, own.like) ?? own : own;
  return familyOf(food?.code)?.store[0] ?? food?.code ?? food?.id ?? foodId;
}
const label = (i: Entry) => i.name.replace(/ \(\d+\)$/, '');

export interface Avoidable { foodId: string; name: string; recipes: number }

/** Les ingrédients d'une liste de recettes, une ligne par aliment, avec le nombre de recettes du catalogue qui en contiennent. */
export function avoidable(state: AppState, recipes: Recipe[] = RECIPES): Avoidable[] {
  const names = new Map(STAPLES.map((s) => [keyOf(state, s.food.id), s.name]));
  const count = new Map<string, number>();
  for (const r of RECIPES) for (const k of new Set(r.ingredients.map((i) => keyOf(state, i.foodId)))) count.set(k, (count.get(k) ?? 0) + 1);
  const found = new Map<string, Avoidable>();
  for (const i of recipes.flatMap((r) => r.ingredients)) {
    const k = keyOf(state, i.foodId);
    const old = found.get(k);
    const name = names.get(k) ?? label(i);
    if (!old || name.length < old.name.length) found.set(k, { foodId: old?.foodId ?? i.foodId, name, recipes: count.get(k) ?? 0 });
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
}

/** Dit si un aliment est écarté. */
export function avoids(state: AppState): (foodId: string) => boolean {
  if (!state.avoid.length) return () => false;
  const keys = new Set(state.avoid.map((id) => keyOf(state, id)));
  return (foodId) => keys.has(keyOf(state, foodId));
}

/** Les ingrédients écartés que contient une recette. */
export function avoidedIn(state: AppState): (r: Recipe) => string[] {
  const no = avoids(state);
  return (r) => (state.avoid.length ? r.ingredients.filter((i) => no(i.foodId)).map(label) : []);
}

/** Écarte un aliment, ou le remet. */
export function setAvoid(state: AppState, foodId: string, on: boolean): AppState {
  const k = keyOf(state, foodId);
  const others = state.avoid.filter((id) => keyOf(state, id) !== k);
  return { ...state, avoid: on ? [...others, foodId] : others };
}
