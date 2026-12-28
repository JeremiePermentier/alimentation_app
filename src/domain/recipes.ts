import { boxOf, CUISINES, cuisineOf, isCuisine, type Cuisine } from './cuisine';
import { FOODS } from './foods';
import { pickExtra, total } from './nutrition';
import { RECIPE_BOOK } from './recipeBook';
import type { AppState, Entry, Food, Nutrients, Recipe } from './types';

export const toIngredient = (food: Food, grams: number, id: string, name = food.name): Entry => ({
  id, foodId: food.id, name, grams,
  per100: { kcal: food.kcal, protein: food.protein, carbs: food.carbs, fat: food.fat, ...pickExtra(food) },
});

const byRef = new Map(FOODS.flatMap((f) => [[f.id, f], [f.code ?? f.id, f]] as const));
function buildBook(): Recipe[] {
  return RECIPE_BOOK.trim().split('\n\n').map((block) => {
    const [head, list, ...steps] = block.split('\n');
    const [id, name, minutes, servings, colors, flags] = head.split('|');
    const ingredients = list.split(';').map((item, i) => {
      const [ref, grams, label] = item.split(':');
      const food = byRef.get(ref);
      if (!food) throw new Error(`Ingrédient inconnu : ${ref} (${name})`);
      return toIngredient(food, +grams, `${id}-${i}`, label);
    });
    return { id: `recette-${id}`, name, minutes: +minutes, servings: +servings, colors, vegetarian: flags.includes('v'), breakfast: flags.includes('m'), lunch: flags.includes('l'), snack: flags.includes('s'), dessert: flags.includes('d'), starter: flags.includes('e'), soup: flags.includes('p'), salad: flags.includes('a'), fish: flags.includes('f'), meat: flags.includes('b'), pasta: flags.includes('t'), rice: flags.includes('r'), pizza: flags.includes('z'), sandwich: flags.includes('w'), ingredients, steps };
  });
}

export const RECIPES = buildBook();

export const allRecipes = (state: AppState) => [...state.recipes, ...RECIPES];
export const findRecipe = (state: AppState, id: string) => allRecipes(state).find((r) => r.id === id);

/** Valeurs d'une part. La cuisson change le poids du plat, pas ses calories : on part du cru. */
export function perServing(recipe: Pick<Recipe, 'ingredients' | 'servings'>): Nutrients {
  const t = total(recipe.ingredients);
  const n = recipe.servings;
  return { kcal: t.kcal / n, protein: t.protein / n, carbs: t.carbs / n, fat: t.fat / n };
}

/** Une entrée comptée en parts : 100 « grammes » valent une part. */
export const recipeEntry = (recipe: Recipe, servings: number, id: string): Entry => ({
  id, foodId: recipe.id, name: recipe.name, grams: servings * 100, per100: perServing(recipe), unit: 'serving',
});

export const RECIPE_FILTERS = [...CUISINES.map((c) => c.id), 'box', 'hand', 'all', 'mine', 'breakfast', 'lunch', 'main', 'starter', 'soup', 'salad', 'pasta', 'rice', 'pizza', 'sandwich', 'meat', 'fish', 'snack', 'dessert', 'vegetarian', 'protein', 'quick'] as const;
export type RecipeFilter = Cuisine | (typeof RECIPE_FILTERS)[number];

/** Se mange avec les doigts : sandwichs, galettes roulées, nems, chaussons… */
const HAND = /^nems|rouleaux|roulées|^galettes de (pommes|lentilles|légumes)|galette (italienne|japonaise)|burrito|onigiri|samoussa|brick|empanada|chausson|calzone|quesadilla|fajita|tacos|feuilletés|cake salé|muffins salés/i;

export function matchesFilter(r: Recipe, filter: RecipeFilter): boolean {
  if (isCuisine(filter)) return cuisineOf(r) === filter;
  if (filter === 'hand') return !!r.sandwich || HAND.test(r.name);
  if (filter === 'box') return !!boxOf(r);
  if (filter === 'mine') return !!r.custom;
  if (filter === 'breakfast') return !!r.breakfast;
  if (filter === 'lunch') return !!r.lunch;
  if (filter === 'main') return !r.breakfast && !r.snack && !r.dessert && !r.starter;
  if (filter === 'starter') return !!r.starter;
  if (filter === 'soup') return !!r.soup;
  if (filter === 'salad') return !!r.salad;
  if (filter === 'fish') return !!r.fish;
  if (filter === 'meat') return !!r.meat;
  if (filter === 'pasta') return !!r.pasta;
  if (filter === 'rice') return !!r.rice;
  if (filter === 'pizza') return !!r.pizza;
  if (filter === 'sandwich') return !!r.sandwich;
  if (filter === 'dessert') return !!r.dessert;
  if (filter === 'snack') return !!r.snack;
  if (filter === 'vegetarian') return !!r.vegetarian;
  if (filter === 'protein') return perServing(r).protein >= 25;
  if (filter === 'quick') return r.minutes > 0 && r.minutes <= 20;
  return true;
}
