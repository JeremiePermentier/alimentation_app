export type MealId = 'breakfast' | 'lunch' | 'dinner' | 'snacks';
export type Sex = 'female' | 'male' | 'unspecified';
export type Activity = 'low' | 'light' | 'moderate' | 'high';
export type Goal = 'lose' | 'maintain' | 'gain';

/** Valeurs pour 100 g (ou 100 ml). Les macros sont en grammes. */
export interface Nutrients {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Food extends Nutrients {
  id: string;
  name: string;
  /** Poids d'une portion usuelle, en grammes. */
  portion: number;
  portionLabel: string;
  custom?: boolean;
  /** Aliment courant, affiché en premier dans les recherches. */
  common?: boolean;
  /** Nom exact dans la table Ciqual, et autre nom utile à la recherche. */
  official?: string;
  alias?: string;
  /** Se mange cuit (riz, viande…) mais décrit cru : affiché après la version cuite. */
  raw?: boolean;
}

/** Les valeurs sont copiées dans l'entrée : modifier un aliment ne réécrit pas l'historique. */
export interface Entry {
  id: string;
  foodId: string;
  name: string;
  grams: number;
  per100: Nutrients;
}

export interface Day {
  meals: Record<MealId, Entry[]>;
  /** Eau bue, en ml. */
  water: number;
}

export interface Profile {
  sex: Sex;
  birthYear: number;
  height: number;
  activity: Activity;
  goal: Goal;
  targetWeight: number;
}

export interface Fast {
  id: string;
  start: string;
  end: string;
  /** Durée visée, en heures. */
  hours: number;
}

export interface AppState {
  version: 1;
  /** null tant que le premier lancement n'est pas terminé. */
  profile: Profile | null;
  /** Objectif saisi à la main ; null = calculé depuis le profil. */
  customTarget: Nutrients | null;
  waterGoal: number;
  weights: Record<string, number>;
  days: Record<string, Day>;
  customFoods: Food[];
  favorites: string[];
  fasting: { hours: number; current: string | null; history: Fast[] };
}

export const MEALS: { id: MealId; name: string; color: string }[] = [
  { id: 'breakfast', name: 'Petit-déjeuner', color: '#ff9a4d' },
  { id: 'lunch', name: 'Déjeuner', color: '#ddf25b' },
  { id: 'dinner', name: 'Dîner', color: '#f79abb' },
  { id: 'snacks', name: 'Collations', color: '#8fc7f5' },
];
