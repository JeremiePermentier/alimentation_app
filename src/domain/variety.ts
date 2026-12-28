import { avoids } from './avoid';
import { addDays } from './dates';
import { findFood, FOODS, normalize } from './foods';
import { dayEntries } from './nutrition';
import { familyOf, foodsIn } from './pantry';
import { inSeason, monthOf } from './season';
import type { AppState } from './types';

/** Ce qui se mange souvent (début ou liste de codes Ciqual), et de quoi en changer. */
export const SWAPS: { of: RegExp; instead: string; always?: boolean; to: [code: string, name: string][] }[] = [
  { of: /^(91\d\d|98\d\d|40\d\d)$/, instead: 'du riz et des pâtes', to: [['9690', 'Boulgour'], ['9340', 'Quinoa'], ['4101', 'Patates douces'], ['20535', 'Lentilles corail'], ['9681', 'Semoule']] },
  { of: /^36\d\d\d$/, instead: 'du poulet et de la dinde', to: [['20904', 'Tofu ferme'], ['26043', 'Cabillaud'], ['22000', 'Œufs'], ['20532', 'Pois chiches']] },
  { of: /^(26181|26039|2603[678]|25996)$/, instead: 'du thon et du saumon', to: [['26034', 'Sardines en boîte'], ['26123', 'Maquereau en boîte'], ['27021', 'Truite'], ['26043', 'Cabillaud']] },
  { of: /^6\d\d\d$/, instead: 'du bœuf', to: [['20524', 'Haricots rouges'], ['20585', 'Lentilles vertes'], ['20904', 'Tofu ferme'], ['36017', 'Filets de poulet']] },
  { of: /^(19\d\d\d)$/, instead: 'de vos laitages', to: [['skyr-nature', 'Skyr'], ['19646', 'Fromage blanc'], ['19585', 'Ricotta'], ['19860', 'Yaourt à la grecque']] },
  { of: /^7\d\d\d$/, instead: 'du pain', to: [['32140', 'Flocons d’avoine'], ['7125', 'Pain de seigle'], ['7815', 'Tortillas de blé']] },
  { of: /^13\d\d\d$/, instead: 'de vos fruits', always: true, to: [['13021', 'Kiwis'], ['13037', 'Poires'], ['13024', 'Clémentines'], ['13025', 'Mangue'], ['13039', 'Pommes'], ['13002', 'Ananas']] },
  { of: /^20\d\d\d$/, instead: 'de vos légumes', always: true, to: [['20028', 'Fenouil'], ['20138', 'Butternut'], ['20016', 'Chou-fleur'], ['20039', 'Poireaux'], ['20003', 'Betterave cuite'], ['20057', 'Brocoli'], ['20181', 'Panais']] },
];
const RECENT = 28;
const ID = new Map(FOODS.map((f) => [f.code, f.id]));

export interface Suggestion { id: string; name: string; instead: string }

/** Une idée par habitude, la plus fréquente d'abord. `turn` fait défiler les idées, de semaine en semaine ou à la demande. */
export function suggestions(state: AppState, today: string, turn: number, max = 4): Suggestion[] {
  const count = new Map<string, number>();
  for (let i = 0; i < RECENT; i++)
    for (const e of dayEntries(state.days[addDays(today, -i)])) for (const f of foodsIn(state, e)) {
      const code = findFood(state, f.foodId)?.code;
      if (code) count.set(code, (count.get(code) ?? 0) + 1);
    }
  const known = new Set([...count.keys(), ...state.pantry.map((s) => findFood(state, s.as ?? s.foodId)?.code ?? s.foodId)]);
  const families = new Set([...known].map(familyOf).filter(Boolean));
  const listed = new Set(state.shopping.extras.map((x) => normalize(x.name)));
  const taken = new Set<string>();
  const no = avoids(state);
  return SWAPS
    .map((s) => ({ ...s, times: [...count].reduce((n, [code, c]) => n + (s.of.test(code) ? c : 0), 0) }))
    .filter((s) => s.times >= 3 || s.always)
    .sort((a, b) => b.times - a.times)
    .flatMap((s) => {
      const free = s.to.filter(([code, name]) => {
        const family = familyOf(code);
        return inSeason(code, monthOf(today)) && !no(ID.get(code) ?? code) && !known.has(code) && !(family && families.has(family)) && !listed.has(normalize(name)) && !taken.has(code);
      });
      if (!free.length) return [];
      const [id, name] = free[turn % free.length];
      taken.add(id);
      return [{ id, name, instead: s.instead }];
    })
    .slice(0, max);
}

/** Change chaque semaine. */
export const weekTurn = (today: string) => Math.floor(Date.parse(today) / 604800000);
