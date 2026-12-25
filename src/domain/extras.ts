import { findFood } from './foods';
import type { ExtraKey } from './nutrition';
import { findRecipe } from './recipes';
import type { AppState, Entry } from './types';

/**
 * Repères par jour pour un adulte. Fibres : Anses, 30 g. Sucres : Anses, 100 g hors lactose
 * (Ciqual compte le lactose : le repère est donc prudent). Sel : OMS, 5 g.
 */
export const EXTRA_INFO: Record<ExtraKey, { name: string; limit: number; least: boolean }> = {
  fiber: { name: 'Fibres', limit: 30, least: true },
  sugars: { name: 'Sucres', limit: 100, least: false },
  salt: { name: 'Sel', limit: 5, least: false },
};

/** Un total, et les aliments dont la valeur est inconnue : ils manquent au total. */
export interface Sum { value: number; unknown: string[] }
export type Extras = Record<ExtraKey, Sum>;

function one(state: AppState, e: Entry, key: ExtraKey): Sum {
  // La valeur copiée d'abord ; sinon (ancienne entrée du journal), celle de l'aliment ou de la recette.
  const known = e.per100[key] ?? findFood(state, e.foodId)?.[key];
  if (known !== undefined) return { value: (known * e.grams) / 100, unknown: [] };
  const recipe = e.unit === 'serving' ? findRecipe(state, e.foodId) : undefined;
  if (!recipe) return { value: 0, unknown: e.grams > 0 ? [e.name] : [] };
  const all = extrasOf(state, recipe.ingredients)[key];
  return { value: (all.value * e.grams) / 100 / recipe.servings, unknown: all.unknown };
}

export function extrasOf(state: AppState, entries: Entry[]): Extras {
  const sum = (key: ExtraKey): Sum => {
    const list = entries.map((e) => one(state, e, key));
    return { value: list.reduce((n, s) => n + s.value, 0), unknown: [...new Set(list.flatMap((s) => s.unknown))] };
  };
  return { fiber: sum('fiber'), sugars: sum('sugars'), salt: sum('salt') };
}
