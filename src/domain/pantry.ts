import { findFood, FOODS } from './foods';
import { dayEntries } from './nutrition';
import { allRecipes, findRecipe } from './recipes';
import type { AppState, Day, Entry, Food, StockItem } from './types';

/**
 * Un même produit, noté tantôt cru ou sec, tantôt cuit. « store » : ce qui se range au placard ;
 * « ready » : ce qui se note cuit. L'eau n'apporte pas de calories : 180 g de riz cuit pèsent, crus,
 * 180 x (kcal du cuit / kcal du cru). « weight » remplace ce calcul quand il ne convient pas.
 */
interface Family { store: string[]; ready: string[]; weight?: number }
const FAMILIES: Family[] = [
  { store: ['9100', '9101', '9119', '9102', '9108', '9109'], ready: ['9104', '9105', '9103', '9113', '9110', '9111'] },
  { store: ['9810', '9821', '9870', '9874'], ready: ['9811', '9822', '9871', '9877', '9824', '9875', '9876'] },
  { store: ['9340'], ready: ['9341'] },
  { store: ['9690'], ready: ['9691'] },
  { store: ['9681', '9610'], ready: ['9683', '9685', '9686'] },
  { store: ['20585', '20586', '20359'], ready: ['20360', '20587', '20588'] },
  { store: ['20535'], ready: ['20589'] },
  // Conserves égouttées ou légumes secs cuits : même poids dans l'assiette.
  { store: ['20532'], ready: ['20507'], weight: 1 },
  { store: ['20524'], ready: ['20503'], weight: 1 },
  { store: ['20511'], ready: ['20502'], weight: 1 },
  { store: ['26181', '26039'], ready: [], weight: 1 },
  { store: ['26034', '26040', '26231', '26697', '26698'], ready: [], weight: 1 },
  // Un œuf : 55 g cassé dans les recettes, 60 g noté cuit.
  { store: ['22000'], ready: ['22010', '22011', '22014', '22505'], weight: 55 / 60 },
  { store: ['36017', '36039', '36040'], ready: ['36018', '36041'] },
  { store: ['6250', '6252', '6254'], ready: ['6251'] },
  { store: ['26036', '26161'], ready: ['25996', '26038', '26230', '26229'] },
  { store: ['26043'], ready: ['25997', '26023', '26025'] },
  // Un citron pressé donne environ la moitié de son poids en jus.
  { store: ['13009'], ready: ['2007'], weight: 2 },
  // Interchangeables en cuisine : même produit sous plusieurs fiches.
  ...[
    ['20034', '20238', '20239', '20235'], ['20276', '20172', '20584', '20345', '20192', '20385'], ['25604', '20031', '20171', '20200', '20288', '20295', '20012'],
    ['20041', '20085', '20087', '20168'], ['20009', '20208'], ['20020', '20230'], ['20056', '20010', '20228'], ['20057', '20204'], ['20039', '20236'],
    ['20061', '20070'], ['20059', '20083'], ['20084', '20072'], ['4008', '4023'], ['20169', '20137', '20048'],
    ['7110', '7255', '7100', '7098', '7099', '7106', '7002', '7261'], ['7111', '7200', '7113', '7117', '7109', '7201'],
    ['19033', '19050', '19016', '19041', '19042', '19037', '19023', '19024', '19051', '19060'], ['12118', '12115', '12099'], ['19590', '19591'],
    ['16400', '16402', '16403', '16404'], ['9435', '9436', '9440', '9445', '9437'], ['19644', '19646', '19645', '19648'], ['19593', '19594', '19598', '19600'],
    ['28900', '28901', '28902', '28906', '28907', '28910', '28913', '28925'],
  ].map((store): Family => ({ store, ready: [], weight: 1 })),
];
const FAMILY = new Map(FAMILIES.flatMap((f) => [...f.store, ...f.ready].map((c) => [c, f] as const)));
const READY = new Set(FAMILIES.flatMap((f) => f.ready));

export const familyOf = (code: string | undefined) => (code ? FAMILY.get(code) : undefined);
/** On range du riz sec, pas du riz cuit. */
export const storable = (f: Food) => !f.code || !READY.has(f.code);

/** Huiles, sel, épices sèches, vinaigres, moutarde, sauce soja, miel, sucre, levure : supposés toujours au placard, sauf si on les suit. */
const BASICS = new Set([
  '31008', '31016', '31017', '11110', '11104', '11013', '11021', '11018', '11090', '11091', '11220', '11046', '11507',
  '11017', '11058', '11082', '11083', '11096', '11015', '11019', '11005', '11006', '11023', '11024', '11025', '11026', '11029', '11032', '11034', '11035',
  '11036', '11037', '11038', '11039', '11042', '11048', '11049', '11050', '11052', '11053', '11056', '11060', '11062', '11063', '11064', '11066', '11075',
  '11077', '11081', '11088', '11089',
]);
export const isBasic = (code: string | undefined) => !!code && (BASICS.has(code) || /^17\d{3}$/.test(code));

/** Produits de base et ingrédients qui reviennent dans les recettes, avec le poids d'un paquet courant (égoutté pour les conserves). */
const STAPLE_LIST: [code: string, name: string, pack: number][] = [
  ['9119', 'Riz', 1000], ['9810', 'Pâtes', 500], ['26181', 'Thon en boîte', 140], ['22000', 'Œufs', 55],
  ['32140', 'Flocons d’avoine', 500], ['20585', 'Lentilles', 500], ['20532', 'Pois chiches en boîte', 265], ['20169', 'Tomates concassées', 400],
  ['20524', 'Haricots rouges en boîte', 250], ['20066', 'Maïs en boîte', 285], ['20260', 'Coulis de tomate', 500], ['9435', 'Farine', 1000],
  ['20535', 'Lentilles corail', 500], ['9681', 'Semoule', 500], ['18041', 'Lait de coco', 400],
  ['15005', 'Noix', 150], ['15202', 'Beurre de cacahuète', 350], ['31074', 'Chocolat noir', 100],
];
/** Rachetés quand il n'en reste plus. */
const FRESH_LIST: [code: string, name: string, pack: number][] = [
  ['20034', 'Oignons', 120], ['11000', 'Ail', 50], ['13009', 'Citrons', 120], ['4008', 'Pommes de terre', 1000], ['20009', 'Carottes', 500],
  ['20276', 'Tomates', 500], ['20041', 'Poivrons', 200], ['20020', 'Courgettes', 250], ['20056', 'Champignons', 250], ['20057', 'Brocoli', 500],
  ['13005', 'Bananes', 120], ['13039', 'Pommes', 150], ['13037', 'Poires', 160], ['13015', 'Framboises', 125],
  ['20019', 'Concombre', 350], ['25604', 'Salade', 250], ['11014', 'Persil', 30], ['7110', 'Pain complet', 400], ['36017', 'Filets de poulet', 300],
  ['6250', 'Bœuf haché 5 %', 250], ['26036', 'Pavés de saumon', 250], ['28900', 'Jambon blanc', 160], ['skyr-nature', 'Skyr', 450], ['19593', 'Yaourts', 125], ['19646', 'Fromage blanc', 500], ['12069', 'Fromage frais à tartiner', 150],
  ['19033', 'Lait', 1000], ['16400', 'Beurre', 250], ['19431', 'Crème légère', 200], ['12118', 'Emmental râpé', 200], ['12120', 'Parmesan', 100],
  ['19590', 'Mozzarella', 125], ['12066', 'Feta', 200],
  ['20138', 'Butternut', 1000], ['20026', 'Endives', 500], ['20016', 'Chou-fleur', 800], ['20039', 'Poireaux', 500], ['20061', 'Haricots verts', 500],
  ['20084', 'Petits pois', 450], ['20083', 'Épinards', 600], ['13034', 'Oranges', 150], ['13021', 'Kiwis', 75], ['26043', 'Cabillaud', 300], ['10007', 'Crevettes', 200],
];
/** Ce qui s'achète souvent surgelé, avec le poids d'un sachet courant. */
const FROZEN = new Map<string, number>([
  ['20034', 450], ['11000', 100], ['11014', 50], ['20041', 600], ['20020', 600], ['20056', 600], ['20057', 1000], ['20016', 1000], ['20039', 600], ['20061', 1000],
  ['20084', 1000], ['20083', 1000], ['13015', 450], ['26043', 400], ['10007', 300],
]);
/** Ceux-ci ne se trouvent dans la table que surgelés. */
const ALWAYS_FROZEN = new Set(['20084', '20083']);
export type Shelf = 'dry' | 'fresh' | 'frozen';
export const SHELVES: { id: Shelf; name: string }[] = [{ id: 'dry', name: 'Placard' }, { id: 'frozen', name: 'Surgelés' }, { id: 'fresh', name: 'Frais' }];
/** Légumes, fruits rouges et poisson achetés surgelés, sauf choix contraire. */
export const frozenOn = (state: AppState) => state.shopping.frozen !== false;
const staple = (fresh: boolean) => ([ref, name, pack]: [string, string, number]) =>
  ({ food: FOODS.find((f) => f.code === ref || f.id === ref)!, name, pack, min: fresh ? 0 : defaultMin(pack), fresh });

export interface Stock { item: StockItem; factor: number }

/** Les réserves qui conviennent pour un aliment, la plus exacte d'abord, et par quoi multiplier son poids. */
export function stocksFor(state: AppState, foodId: string): Stock[] {
  if (!state.pantry.length) return [];
  const food = findFood(state, foodId);
  const family = familyOf(food?.code);
  const ranks: Stock[][] = [[], [], []];
  for (const item of state.pantry) {
    if (item.foodId === foodId) { ranks[0].push({ item, factor: 1 }); continue; }
    const stored = findFood(state, item.as ?? item.foodId);
    if (!food || !stored) continue;
    if (stored.id === foodId) ranks[1].push({ item, factor: 1 });
    else if (family && familyOf(stored.code) === family) {
      const dry = family.store.includes(food.code!);
      const weight = family.weight && (dry ? 1 / family.weight : family.weight);
      ranks[2].push({ item, factor: dry === family.store.includes(stored.code!) ? 1 : weight ?? food.kcal / stored.kcal });
    }
  }
  return ranks.flat();
}

/** Prend dans ces réserves, l'une après l'autre. Ce qui manque est compté sur la première. Donne ce qui est pris dans chacune. */
export function take(left: Map<string, number>, stocks: Stock[], grams: number): Map<string, number> {
  const taken = new Map<string, number>();
  const from = (s: Stock, g: number) => {
    taken.set(s.item.id, (taken.get(s.item.id) ?? 0) + g * s.factor);
    left.set(s.item.id, left.get(s.item.id)! - g * s.factor);
  };
  let rest = grams;
  for (const s of stocks) {
    const g = Math.min(rest, Math.max(0, left.get(s.item.id)!) / s.factor);
    if (g > 0) { from(s, g); rest -= g; }
  }
  if (rest > 1e-6) from(stocks.find((s) => !s.item.auto) ?? stocks[0], rest);
  return taken;
}
/** Quantité disponible, dans l'unité de l'aliment demandé. */
export const available = (left: Map<string, number>, stocks: Stock[]) => stocks.reduce((n, s) => n + Math.max(0, left.get(s.item.id)!) / s.factor, 0);

/** Rend ce qui n'a finalement pas été mangé : d'abord aux réserves passées sous zéro. */
function giveBack(left: Map<string, number>, stocks: Stock[], grams: number) {
  let rest = grams;
  for (const s of stocks) {
    const g = Math.min(rest, Math.max(0, -left.get(s.item.id)!) / s.factor);
    left.set(s.item.id, left.get(s.item.id)! + g * s.factor);
    rest -= g;
  }
  left.set(stocks[0].item.id, left.get(stocks[0].item.id)! + rest * stocks[0].factor);
}

/** Combien de recettes savent se servir de cet aliment. */
export function recipesWith(state: AppState, foodId: string): number {
  const alone = { ...state, pantry: [{ id: 'x', foodId, name: '', grams: 1, pack: 1, min: 0, since: '' }] };
  const seen = new Map<string, boolean>();
  const fits = (id: string) => {
    if (!seen.has(id)) seen.set(id, stocksFor(alone, id).length > 0);
    return seen.get(id)!;
  };
  return allRecipes(state).filter((r) => r.ingredients.some((i) => fits(i.foodId))).length;
}

/** Aliments d'une entrée, recettes détaillées. */
export function foodsIn(state: AppState, e: Entry): { foodId: string; name: string; grams: number }[] {
  if (e.unit !== 'serving') return [e];
  const recipe = findRecipe(state, e.foodId);
  return (recipe?.ingredients ?? []).map((i) => ({ foodId: i.foodId, name: i.name, grams: (i.grams * e.grams) / 100 / recipe!.servings }));
}

/** Ce que mange une journée, aliment par aliment. */
function used(state: AppState, day: Day | undefined, sum: Map<string, number>, sign: number) {
  for (const e of dayEntries(day)) for (const f of foodsIn(state, e)) {
    // Un plat se cuisine pour toute la table, comme dans la liste de courses.
    const people = e.unit === 'serving' ? state.shopping.people : 1;
    sum.set(f.foodId, (sum.get(f.foodId) ?? 0) + sign * f.grams * people);
  }
}

/**
 * Répercute sur les réserves ce qui vient de changer au journal : un ajout les baisse, un retrait les remonte.
 * Le reste peut passer sous zéro, pour qu'un retrait retombe juste ; il s'affiche alors à zéro.
 */
export function followJournal(before: AppState, after: AppState): AppState {
  // Réserves modifiées en même temps : une sauvegarde restaurée, déjà à jour.
  if (before.days === after.days || before.pantry !== after.pantry || !after.pantry.length) return after;
  const left = new Map(after.pantry.map((s) => [s.id, s.grams]));
  let changed = false;
  for (const key of new Set([...Object.keys(before.days), ...Object.keys(after.days)])) {
    if (before.days[key] === after.days[key]) continue;
    const sum = new Map<string, number>();
    used(after, before.days[key], sum, -1);
    used(after, after.days[key], sum, 1);
    for (const [foodId, grams] of sum) {
      if (Math.abs(grams) < 1e-6) continue;
      // Un repas noté pour un jour d'avant la réserve avait déjà été mangé.
      const stocks = stocksFor(after, foodId).filter((s) => key >= s.item.since);
      if (!stocks.length) continue;
      changed = true;
      if (grams > 0) take(left, stocks, grams);
      else giveBack(left, stocks, -grams);
    }
  }
  if (!changed) return after;
  return { ...after, pantry: after.pantry.map((s) => ({ ...s, grams: Math.round(left.get(s.id)! * 100) / 100 })) };
}

export const inStock = (s: StockItem) => Math.max(0, s.grams);
/** Ajoute (ou retire) des paquets ; on repart de zéro si le compte était passé dessous. */
export const addPacks = (state: AppState, id: string, packs: number): AppState =>
  ({ ...state, pantry: state.pantry.map((s) => (s.id === id ? { ...s, grams: (packs > 0 ? inStock(s) : s.grams) + packs * s.pack } : s)) });

/** Seuil proposé : un paquet pour les petits formats, un quart pour les gros. */
export const defaultMin = (pack: number) => (pack <= 60 ? pack * 2 : pack <= 400 ? pack : Math.round(pack / 4));
/** Pour un produit scanné : le racheter avant la fin pour les gros paquets, une fois fini pour les autres. */
export const scannedMin = (pack: number) => (pack > 400 ? Math.round(pack / 4) : 0);
export const STAPLES = [...STAPLE_LIST.map(staple(false)), ...FRESH_LIST.map(staple(true))];
/** Un aliment qu'on peut prendre surgelé, sous n'importe laquelle de ses fiches. */
export const isFrozen = (code: string) => {
  const family = familyOf(code);
  return FROZEN.has(code) || code === '13997' || code === '13028' || (!!family && [...FROZEN.keys()].some((c) => familyOf(c) === family));
};
/** Les produits courants tels qu'on les achète : rayon et poids du paquet, surgelé ou frais. */
const shelved = (frozen: boolean) => STAPLES.map((s) => {
  const code = s.food.code ?? s.food.id;
  const cold = FROZEN.has(code) && (frozen || ALWAYS_FROZEN.has(code));
  return { ...s, pack: cold ? FROZEN.get(code)! : s.pack, shelf: (cold ? 'frozen' : s.fresh ? 'fresh' : 'dry') as Shelf };
});
const BY_CHOICE = { frozen: shelved(true), fresh: shelved(false) };
export const staples = (state: AppState) => BY_CHOICE[frozenOn(state) ? 'frozen' : 'fresh'];

/** À ce compte, on préfère encore cuisiner que retourner aux courses. */
export const CLOSE = 0.9;

export const stockLeft = (state: AppState) => new Map(state.pantry.map((s) => [s.id, inStock(s)]));

/** Pour chercher vite, dans beaucoup de recettes, ce qui manque en réserve. Donne les noms à acheter, et combien d'ingrédients sont pris en réserve. Avec `left`, plusieurs plats se partagent les réserves. */
export function stockCheck(state: AppState): (items: { foodId: string; name: string; grams: number }[], left?: Map<string, number>) => { missing: string[]; used: number } {
  const seen = new Map<string, Stock[]>();
  return (items, left = stockLeft(state)) => {
    const missing = new Set<string>();
    let used = 0;
    for (const i of items) {
      if (!seen.has(i.foodId)) seen.set(i.foodId, stocksFor(state, i.foodId));
      const stocks = seen.get(i.foodId)!;
      if (!stocks.length) {
        if (!isBasic(findFood(state, i.foodId)?.code)) missing.add(i.name);
        continue;
      }
      const need = i.grams * CLOSE;
      const have = available(left, stocks);
      if (need > have || !have) missing.add(i.name);
      else used++;
      take(left, stocks, need);
    }
    return { missing: [...missing].map((n) => n.replace(/,.*| \(\d+\)$/, '')), used };
  };
}
