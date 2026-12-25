import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, isKey } from './dates';
import { FOODS, findFood, frequentFoods, searchFoods } from './foods';
import { bestStreak, computeTarget, deficitBlocked, emptyDay, streak, total } from './nutrition';
import { matchesFilter, perServing, recipeEntry, RECIPES } from './recipes';
import { initialState, parseState } from './state';
import type { Entry, Profile } from './types';

const p: Profile = { sex: 'male', birthYear: 1986, height: 180, activity: 'light', goal: 'maintain', targetWeight: 75 };
const e = (kcal: number, grams = 100): Entry => ({ id: 'x', foodId: 'pomme', name: 'Pomme', grams, per100: { kcal, protein: 1, carbs: 2, fat: 3 } });
const withDays = (...keys: string[]) => {
  const s = initialState();
  for (const k of keys) { s.days[k] = emptyDay(); s.days[k].meals.lunch.push(e(100)); }
  return s;
};

describe('dates', () => {
  it('traverse les mois et les changements d’heure', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(daysBetween('2026-10-24', '2026-10-26')).toBe(2);
    expect(isKey('2026-02-30')).toBe(false);
  });
});

describe('objectif quotidien', () => {
  it('applique Mifflin-St Jeor', () => {
    // 800 + 1125 - 200 + 5 = 1730, x 1,375 = 2378,75
    expect(computeTarget(p, 80, 2026).kcal).toBe(2380);
    expect(computeTarget({ ...p, goal: 'lose' }, 80, 2026).kcal).toBe(1980);
    expect(computeTarget({ ...p, goal: 'gain' }, 80, 2026).kcal).toBe(2680);
  });
  it('ne propose pas de déficit à un mineur ou en cas de poids insuffisant', () => {
    expect(deficitBlocked({ ...p, goal: 'lose', birthYear: 2010 }, 80, 2026)).toBe('age');
    expect(deficitBlocked({ ...p, goal: 'lose' }, 55, 2026)).toBe('bmi');
    expect(computeTarget({ ...p, goal: 'lose' }, 55, 2026)).toEqual(computeTarget(p, 55, 2026));
  });
  it('respecte un plancher', () => {
    expect(computeTarget({ ...p, sex: 'female', birthYear: 1940, height: 150, activity: 'low', goal: 'lose' }, 45, 2026).kcal).toBeGreaterThanOrEqual(1200);
  });
});

it('additionne selon les grammes', () => {
  expect(total([e(200, 50), e(100, 200)])).toEqual({ kcal: 300, protein: 2.5, carbs: 5, fat: 7.5 });
});

it('compte les séries de jours', () => {
  const s = withDays('2026-12-01', '2026-12-02', '2026-12-03', '2026-12-23', '2026-12-24');
  expect(streak(s, '2026-12-25')).toBe(2);
  expect(streak(s, '2026-12-26')).toBe(0);
  expect(bestStreak(s, '2026-12-25')).toBe(3);
});

describe('aliments', () => {
  it('a des identifiants uniques et des lignes complètes', () => {
    expect(new Set(FOODS.map((f) => f.id)).size).toBe(FOODS.length);
    for (const f of FOODS) {
      expect(Number.isFinite(f.kcal + f.protein + f.carbs + f.fat + f.portion), f.name).toBe(true);
      expect(f.portionLabel, f.name).toBeTruthy();
      expect(f.protein + f.carbs + f.fat, f.name).toBeLessThanOrEqual(101.5);
    }
  });
  it('reprend les valeurs de Ciqual', () => {
    expect(FOODS.length).toBeGreaterThan(3400);
    const pomme = findFood(initialState(), 'pomme')!;
    expect(pomme).toMatchObject({ name: 'Pomme', official: 'Pomme, chair et peau, crue', portion: 150 });
    expect(findFood(initialState(), 'ciqual-13620')).toMatchObject({ kcal: 54, protein: 0.2, carbs: 12.8, fat: 0.2 });
  });
  it('a des calories cohérentes avec les macros', () => {
    // Les macros ne doivent jamais dépasser nettement l'énergie annoncée (polyols et arrondis à part).
    const bad = FOODS.filter((f) => 4 * f.protein + 4 * f.carbs + 9 * f.fat > f.kcal * 1.15 + 12);
    expect(bad.length).toBeLessThan(FOODS.length * 0.01);
    expect(bad.filter((f) => f.common)).toEqual([]);
  });
  it('cherche sans accent, au pluriel et dans le désordre', () => {
    const first = (q: string) => searchFoods(FOODS, q)[0]?.name;
    expect(first('oeuf')).toContain('Œuf');
    expect(first('cuit riz')).toBe('Riz blanc cuit');
    expect(first('pates')).toBe('Pâtes cuites');
    expect(first('fraise')).toBe('Fraises');
    expect(first('pommes')).toBe('Pomme');
    expect(first('bœuf bourguignon')).toBe('Bœuf bourguignon');
    expect(searchFoods(FOODS, 'riz').some((f) => f.name === 'Chorizo')).toBe(false);
    expect(first('riz basmati')).toBe('Riz basmati, cuit, sans sel ajouté');
    expect(first('cassoulet')).toContain('Cassoulet');
    expect(searchFoods(FOODS, 'zzz')).toEqual([]);
  });
  it('propose tous ses classiques au départ', () => {
    expect(frequentFoods(initialState())).toHaveLength(12);
    expect(findFood(initialState(), 'comte')?.name).toBe('Comté');
  });
});

describe('recettes', () => {
  it('a un catalogue complet et plausible', () => {
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
    for (const r of RECIPES) {
      const n = perServing(r);
      expect(r.steps.length, r.name).toBeGreaterThan(1);
      expect(r.colors, r.name).toHaveLength(5);
      expect(n.kcal, r.name).toBeGreaterThan(120);
      expect(n.kcal, r.name).toBeLessThan(850);
    }
  });
  it('ne classe pas de viande ni de poisson en végétarien', () => {
    const meat = /poulet|bœuf|dinde|saumon|cabillaud|thon|crevette|jambon|lardon|parmesan/i;
    for (const r of RECIPES.filter((x) => matchesFilter(x, 'vegetarian')))
      expect(r.ingredients.filter((i) => meat.test(i.name)), r.name).toEqual([]);
  });
  it('compte en parts dans le journal', () => {
    const r = RECIPES[0];
    expect(total([recipeEntry(r, 1.5, 'x')]).kcal).toBeCloseTo((total(r.ingredients).kcal / r.servings) * 1.5);
  });
});

describe('sauvegarde', () => {
  it('garde les recettes et lit les sauvegardes d’avant les recettes', () => {
    const s = withDays('2026-12-24');
    s.recipes = [{ id: 'r', name: 'Soupe', servings: 2, minutes: 0, ingredients: [e(50)], steps: ['Mixez.'], vegetarian: true, custom: true }];
    s.days['2026-12-24'].meals.dinner.push(recipeEntry(s.recipes[0], 1, 'y'));
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
    const old = JSON.parse(JSON.stringify(s));
    delete old.recipes;
    expect(parseState(old)!.recipes).toEqual([]);
  });
  it('se relit à l’identique', () => {
    const s = withDays('2026-12-24');
    s.profile = p;
    s.weights['2026-12-24'] = 80;
    s.fasting.history = [{ id: 'f', start: '2026-12-23T19:00:00.000Z', end: '2026-12-24T11:00:00.000Z', hours: 16 }];
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('refuse un autre fichier et écarte les éléments abîmés', () => {
    expect(parseState({ hello: 1 })).toBeNull();
    expect(parseState(null)).toBeNull();
    const s = JSON.parse(JSON.stringify(withDays('2026-12-24')));
    s.days['2026-12-24'].meals.lunch.push({ id: 1 });
    s.days['n’importe'] = {};
    s.weights['2026-12-24'] = 'lourd';
    const r = parseState(s)!;
    expect(r.days['2026-12-24'].meals.lunch).toHaveLength(1);
    expect(Object.keys(r.days)).toEqual(['2026-12-24']);
    expect(r.weights).toEqual({});
  });
});
