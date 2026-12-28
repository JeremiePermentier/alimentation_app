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

/** Pour 100 g aussi. Absent = inconnu, ce qui n'est pas zéro. */
export interface Extra {
  fiber?: number;
  sugars?: number;
  salt?: number;
}

export interface Food extends Nutrients, Extra {
  id: string;
  name: string;
  /** Poids d'une portion usuelle, en grammes. */
  portion: number;
  portionLabel: string;
  custom?: boolean;
  barcode?: string;
  /** Produit scanné : poids net du paquet, et aliment courant qu'il remplace dans les recettes. */
  pack?: number;
  like?: string;
  /** Aliment courant, affiché en premier dans les recherches. */
  common?: boolean;
  /** Nom exact dans la table Ciqual, et autre nom utile à la recherche. */
  official?: string;
  /** Code Ciqual. */
  code?: string;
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
  per100: Nutrients & Extra;
  /** Pour une recette : la quantité se compte en parts, 100 valant une part. */
  unit?: 'serving';
}

export interface Recipe {
  id: string;
  name: string;
  servings: number;
  /** 0 si non renseigné. */
  minutes: number;
  /** Copiés comme les entrées du journal, quantités pour toute la recette. */
  ingredients: Entry[];
  steps: string[];
  vegetarian?: boolean;
  breakfast?: boolean;
  /** Rapide ou facile à emporter. */
  lunch?: boolean;
  snack?: boolean;
  dessert?: boolean;
  /** Trop léger pour faire un repas à lui seul. */
  starter?: boolean;
  soup?: boolean;
  salad?: boolean;
  fish?: boolean;
  meat?: boolean;
  pasta?: boolean;
  rice?: boolean;
  pizza?: boolean;
  sandwich?: boolean;
  /** Fond puis quatre ingrédients, pour l'illustration. */
  colors?: string;
  custom?: boolean;
}

/** Un repas habituel, copié depuis le journal. */
export interface SavedMeal {
  id: string;
  name: string;
  /** Moment de la journée où il a été enregistré. */
  meal: MealId;
  entries: Entry[];
}

/** Un repas prévu au menu, pas encore mangé. */
export interface PlannedMeal {
  id: string;
  date: string;
  meal: MealId;
  /** Recette ou repas enregistré d'origine. */
  source: string;
  name: string;
  entries: Entry[];
}

export type Week = Record<'breakfast' | 'lunch' | 'dinner', number>;

export interface Shopping {
  people: number;
  /** Durée à couvrir par les grandes courses, en jours ; un mois si absent. */
  days?: number;
  /** Repas préparés à la maison, gamelles comprises, sur 7 jours ; tous si absent. */
  week?: Week;
  /** Légumes, fruits rouges et poisson achetés surgelés ; oui si absent. */
  frozen?: boolean;
  /** « repas prévu|aliment » déjà achetés : prévoir un repas de plus ne décoche que ce qui manque. */
  bought: string[];
  /** Grammes rangés en réserve pour chacun de ces achats, pour pouvoir les en retirer. */
  put?: Record<string, number>;
  extras: { id: string; name: string; done: boolean }[];
}

/** Une réserve à la maison ; elle baisse quand on note ce qu'on mange. */
export interface StockItem {
  id: string;
  foodId: string;
  name: string;
  /** Reste en grammes ; peut passer sous zéro si le compte était faux. */
  grams: number;
  /** Poids d'un paquet, d'une boîte ou d'une pièce. */
  pack: number;
  /** À racheter quand il reste cette quantité ou moins. */
  min: number;
  /** Jour où la quantité a été saisie. */
  since: string;
  /** Rangé depuis la liste de courses pour un repas : une fois fini, on ne le rachète que si un menu le demande. */
  auto?: true;
  /** Produit scanné : aliment courant qu'il remplace dans les recettes. */
  as?: string;
}

export type Level = 'easy' | 'medium' | 'hard';

export interface Exercise {
  id: string;
  /** Identifiant de `sports.ts`, ou « autre ». */
  sport: string;
  name: string;
  level: Level;
  minutes: number;
  /** Dépense au-delà du repos, figée au moment de la saisie. */
  kcal: number;
}

export interface Supplement {
  id: string;
  name: string;
  /** Texte libre : « 3 g », « 2 gélules »… */
  dose: string;
  meal: MealId;
}

export interface Day {
  meals: Record<MealId, Entry[]>;
  /** Eau bue, en ml. */
  water: number;
  exercises: Exercise[];
  /** Identifiants des compléments pris. */
  taken: string[];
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

/** Part de l'objectif du jour pour chaque repas, en pour cent ; le total fait 100. */
export type MealShares = Record<MealId, number>;
/** Point de départ courant, à adapter à ses habitudes. */
export const DEFAULT_SHARES: MealShares = { breakfast: 25, lunch: 35, dinner: 30, snacks: 10 };

export interface AppState {
  version: 1;
  /** null tant que le premier lancement n'est pas terminé. */
  profile: Profile | null;
  /** Objectif saisi à la main ; null = calculé depuis le profil. */
  customTarget: Nutrients | null;
  /** Besoin quotidien hors séances, mesuré puis accepté ; null = estimé par la formule. */
  need: number | null;
  /** Protéines visées en g par kg et par jour, pour la musculation ; null = 25 % des calories. */
  proteinPerKg: number | null;
  /** Date du dernier refus d'un nouvel objectif. */
  needLater: string | null;
  /** Lundi du dernier bilan de semaine ouvert. */
  reviewSeen: string | null;
  mealShares: MealShares;
  waterGoal: number;
  weights: Record<string, number>;
  days: Record<string, Day>;
  customFoods: Food[];
  favorites: string[];
  /** Aliments que l'utilisateur n'aime pas. */
  avoid: string[];
  /** Midi en gamelle du lundi au vendredi ; oui si absent. */
  lunchbox?: boolean;
  recipes: Recipe[];
  savedMeals: SavedMeal[];
  plan: PlannedMeal[];
  shopping: Shopping;
  pantry: StockItem[];
  supplements: Supplement[];
  /** Séances et pesées de Muscu déjà reprises. */
  muscuSeen: string[];
  /** Heure des rappels choisis, par identifiant, et jour de la pesée (1 = lundi). */
  reminders: { times: Record<string, string>; weekday: number };
  fasting: { hours: number; current: string | null; history: Fast[] };
}

export const MEALS: { id: MealId; name: string; color: string }[] = [
  { id: 'breakfast', name: 'Petit-déjeuner', color: '#ff9a4d' },
  { id: 'lunch', name: 'Déjeuner', color: '#ddf25b' },
  { id: 'dinner', name: 'Dîner', color: '#f79abb' },
  { id: 'snacks', name: 'Collations', color: '#8fc7f5' },
];
