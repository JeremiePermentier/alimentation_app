import { findFood, FOODS } from './foods';
import { dayEntries } from './nutrition';
import { findRecipe } from './recipes';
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
    ['16400', '16402', '16403', '16404'], ['9435', '9436', '9440', '9445', '9437'], ['19644', '19646', '19645', '19648'],
    ['28900', '28901', '28902', '28906', '28907', '28910', '28913', '28925'],
  ].map((store): Family => ({ store, ready: [], weight: 1 })),
];
const FAMILY = new Map(FAMILIES.flatMap((f) => [...f.store, ...f.ready].map((c) => [c, f] as const)));
const READY = new Set(FAMILIES.flatMap((f) => f.ready));

export const familyOf = (code: string | undefined) => (code ? FAMILY.get(code) : undefined);
/** On range du riz sec, pas du riz cuit. */
export const storable = (f: Food) => !f.code || !READY.has(f.code);

/** Huiles, sel, épices sèches, vinaigres, moutarde, sauce soja, miel, levure : supposés toujours au placard, sauf si on les suit. */
const BASICS = new Set([
  '31008', '11110', '11104', '11013', '11021', '11018', '11090', '11091', '11220', '11046', '11507',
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
];
/** Rachetés quand il n'en reste plus. */
const FRESH_LIST: [code: string, name: string, pack: number][] = [
  ['20034', 'Oignons', 120], ['11000', 'Ail', 50], ['13009', 'Citrons', 120], ['4008', 'Pommes de terre', 1000], ['20009', 'Carottes', 500],
  ['20276', 'Tomates', 500], ['20041', 'Poivrons', 200], ['20020', 'Courgettes', 250], ['20056', 'Champignons', 250], ['20057', 'Brocoli', 500],
  ['20019', 'Concombre', 350], ['25604', 'Salade', 250], ['11014', 'Persil', 30], ['7110', 'Pain complet', 400], ['36017', 'Filets de poulet', 300],
  ['6250', 'Bœuf haché 5 %', 250], ['26036', 'Pavés de saumon', 250], ['28900', 'Jambon blanc', 160], ['skyr-nature', 'Skyr', 450],
  ['19033', 'Lait', 1000], ['16400', 'Beurre', 250], ['19431', 'Crème légère', 200], ['12118', 'Emmental râpé', 200], ['12120', 'Parmesan', 100],
  ['19590', 'Mozzarella', 125], ['12066', 'Feta', 200],
];
const staple = (fresh: boolean) => ([ref, name, pack]: [string, string, number]) =>
  ({ food: FOODS.find((f) => f.code === ref || f.id === ref)!, name, pack, min: fresh ? 0 : defaultMin(pack), fresh });

/** La réserve concernée par un aliment, et par quoi multiplier son poids. */
export function stockFor(state: AppState, foodId: string): { item: StockItem; factor: number } | null {
  if (!state.pantry.length) return null;
  const same = state.pantry.find((s) => s.foodId === foodId);
  if (same) return { item: same, factor: 1 };
  const food = findFood(state, foodId);
  const family = familyOf(food?.code);
  if (!food || !family) return null;
  for (const item of state.pantry) {
    const stored = findFood(state, item.foodId);
    if (!stored || familyOf(stored.code) !== family) continue;
    if (family.store.includes(food.code!)) return { item, factor: 1 };
    return { item, factor: family.weight ?? food.kcal / stored.kcal };
  }
  return null;
}

/** Aliments d'une entrée, recettes détaillées. */
export function foodsIn(state: AppState, e: Entry): { foodId: string; name: string; grams: number }[] {
  if (e.unit !== 'serving') return [e];
  const recipe = findRecipe(state, e.foodId);
  return (recipe?.ingredients ?? []).map((i) => ({ foodId: i.foodId, name: i.name, grams: (i.grams * e.grams) / 100 / recipe!.servings }));
}

function used(state: AppState, key: string, day: Day | undefined, sum: Map<string, number>, sign: number) {
  for (const e of dayEntries(day)) for (const f of foodsIn(state, e)) {
    // Un plat se cuisine pour toute la table, comme dans la liste de courses.
    const people = e.unit === 'serving' ? state.shopping.people : 1;
    const s = stockFor(state, f.foodId);
    // Un repas noté pour un jour d'avant la réserve avait déjà été mangé.
    if (s && key >= s.item.since) sum.set(s.item.id, (sum.get(s.item.id) ?? 0) + sign * f.grams * s.factor * people);
  }
}

/**
 * Répercute sur les réserves ce qui vient de changer au journal : un ajout les baisse, un retrait les remonte.
 * Le reste peut passer sous zéro, pour qu'un retrait retombe juste ; il s'affiche alors à zéro.
 */
export function followJournal(before: AppState, after: AppState): AppState {
  // Réserves modifiées en même temps : une sauvegarde restaurée, déjà à jour.
  if (before.days === after.days || before.pantry !== after.pantry || !after.pantry.length) return after;
  const sum = new Map<string, number>();
  for (const key of new Set([...Object.keys(before.days), ...Object.keys(after.days)])) {
    if (before.days[key] === after.days[key]) continue;
    used(after, key, before.days[key], sum, -1);
    used(after, key, after.days[key], sum, 1);
  }
  if (![...sum.values()].some((n) => Math.abs(n) > 1e-6)) return after;
  return { ...after, pantry: after.pantry.map((s) => ({ ...s, grams: Math.round((s.grams - (sum.get(s.id) ?? 0)) * 100) / 100 })) };
}

export const inStock = (s: StockItem) => Math.max(0, s.grams);
/** Ajoute (ou retire) des paquets ; on repart de zéro si le compte était passé dessous. */
export const addPacks = (state: AppState, id: string, packs: number): AppState =>
  ({ ...state, pantry: state.pantry.map((s) => (s.id === id ? { ...s, grams: (packs > 0 ? inStock(s) : s.grams) + packs * s.pack } : s)) });

/** Seuil proposé : un paquet pour les petits formats, un quart pour les gros. */
export const defaultMin = (pack: number) => (pack <= 60 ? pack * 2 : pack <= 400 ? pack : Math.round(pack / 4));
export const STAPLES = [...STAPLE_LIST.map(staple(false)), ...FRESH_LIST.map(staple(true))];

/** À ce compte, on préfère encore cuisiner que retourner aux courses. */
const CLOSE = 0.9;

/** Pour chercher vite, dans beaucoup de recettes, ce qui manque en réserve. Donne les noms à acheter, et combien d'ingrédients sont pris en réserve. */
export function stockCheck(state: AppState): (items: { foodId: string; name: string; grams: number }[]) => { missing: string[]; used: number } {
  const seen = new Map<string, ReturnType<typeof stockFor>>();
  return (items) => {
    const left = new Map<string, number>();
    const missing = new Set<string>();
    let used = 0;
    for (const i of items) {
      if (!seen.has(i.foodId)) seen.set(i.foodId, stockFor(state, i.foodId));
      const s = seen.get(i.foodId);
      if (!s) {
        if (!isBasic(findFood(state, i.foodId)?.code)) missing.add(i.name);
        continue;
      }
      const need = i.grams * s.factor * CLOSE;
      const have = left.get(s.item.id) ?? inStock(s.item);
      if (need > have || !have) missing.add(i.name);
      else used++;
      left.set(s.item.id, have - need);
    }
    return { missing: [...missing].map((n) => n.replace(/,.*| \(\d+\)$/, '')), used };
  };
}
