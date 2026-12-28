import { FOODS } from './foods';
import { frozenOn, isFrozen } from './pantry';
import type { AppState, Recipe } from './types';

/**
 * Mois où un fruit ou un légume frais est de saison en France, conservation comprise (de, à ; bornes incluses, peut passer l'année).
 * Ce qui n'est pas ici se trouve toute l'année : oignons, carottes, pommes de terre, champignons, avocats, bananes, conserves…
 */
const MONTHS: [codes: string[], from: number, to: number][] = [
  [['20276', '20172'], 5, 10], // tomates
  [['20019'], 4, 10], // concombre
  [['25604', '20270', '20217'], 4, 10], // salade, roquette
  [['20020'], 5, 10], // courgettes
  [['20053', '20041', '20085', '20087'], 6, 10], // aubergines, poivrons
  [['20061'], 6, 10], // haricots verts
  [['20279'], 4, 6], // asperges
  [['20045'], 3, 10], // radis
  [['20057'], 6, 11], // brocoli
  [['20028'], 6, 12], // fenouil
  [['20059'], 9, 5], // épinards
  [['20039', '20055', '20069'], 9, 4], // poireaux, céleri-rave, chou vert
  [['20044', '20132', '20138'], 9, 3], // courges
  [['4101'], 9, 4], // patates douces
  [['20026'], 10, 4], // endives
  [['20099'], 10, 3], // mâche
  [['20064'], 10, 5], // navets
  [['20003', '20016', '20014', '20116'], 1, 12], // betterave, chou-fleur, choux rouge et blanc
  [['13014', '13047'], 4, 7], // fraises, rhubarbe
  [['13015', '13028', '13997'], 6, 9], // fruits rouges
  [['13008'], 5, 7], // cerises
  [['13000'], 6, 8], // abricots
  [['13043', '13026', '13036'], 6, 9], // pêches, melon, pastèque
  [['13012', '13395'], 8, 11], // figues, raisin
  [['13037'], 8, 4], // poires
  [['13039'], 8, 5], // pommes
  [['13021', '13034', '13180'], 11, 5], // kiwis, oranges, pamplemousse
  [['13024'], 11, 2], // clémentines
];
const SEASON = new Map(MONTHS.flatMap(([codes, from, to]) => codes.map((c) => [c, { from, to }] as const)));
const CODE = new Map(FOODS.map((f) => [f.id, f.code ?? f.id]));

export const monthOf = (date: string) => Number(date.slice(5, 7));
export function inSeason(code: string, month: number): boolean {
  const s = SEASON.get(code);
  return !s || (s.from <= s.to ? month >= s.from && month <= s.to : month >= s.from || month <= s.to);
}

/** Une feuille de salade dans un sandwich ne fait pas un plat d'été. */
const LITTLE = 40;
/** À côté d'un plat chaud, une salade verte se remplace. */
const SIDE = new Set(['25604', '20270', '20217']);
const cold = (month: number) => month >= 11 || month <= 3;
/** Cru ou entier : le surgelé ne remplace pas le frais. */
const needsFresh = (r: Recipe) => !!r.salad || !!r.sandwich || (!!r.starter && !r.soup) || /farci/i.test(r.name);

/** Pourquoi une recette du catalogue n'est pas de saison : ses produits, « plat froid », ou rien si elle l'est. `little` : poids par part à partir duquel un produit compte. */
export function offSeason(state: AppState, r: Recipe, date: string, little = LITTLE): string[] {
  if (r.custom) return [];
  const month = monthOf(date);
  const frozen = frozenOn(state) && !needsFresh(r);
  const off = r.ingredients.filter((i) => {
    const code = CODE.get(i.foodId) ?? '';
    if (little === LITTLE && !r.salad && SIDE.has(code)) return false;
    return i.grams / r.servings >= little && !inSeason(code, month) && !/surgel/i.test(i.name) && !(frozen && isFrozen(code));
  }).map((i) => i.name.replace(/ \(\d+\)$/, ''));
  if (off.length) return off;
  // Une salade d'hiver a un produit d'hiver : endives, betterave, agrumes…
  const winter = r.ingredients.some((i) => { const code = CODE.get(i.foodId) ?? ''; return SEASON.has(code) && inSeason(code, month); });
  return r.salad && cold(month) && !winter ? ['plat froid'] : [];
}
