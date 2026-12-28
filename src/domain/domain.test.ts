import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, isKey } from './dates';
import { FOODS, findFood, frequentFoods, searchFoods, usualGrams } from './foods';
import { bestStreak, computeTarget, currentTarget, proteinCapped, dayTarget, deficitBlocked, emptyDay, streak, total } from './nutrition';
import { cleanBarcode, LIKE, likeOf, parseProduct } from './products';
import { matchesFilter, perServing, recipeEntry, RECIPES } from './recipes';
import { burned, lastExercise, SPORTS, weightOn } from './sports';
import { calendarFile, firstDate, googleLink, REMINDERS } from './reminders';
import { adjustment, shouldNotify } from './adjust';
import { fromMuscu, importMuscu, readPaste } from './muscu';
import { complements, ENOUGH, ideas, mealAim, pantryIdeas, proteinFoods } from './ideas';
import { aisleOf, amount, byStock, choices, plan, planMissing, type Choice, plannedFor, restock, shoppingList, shoppingText, toggleLine, unplan } from './plan';
import { extrasOf } from './extras';
import { mondayOf, reviewToAnnounce, weekAdvice, weekReview } from './review';
import { mealPassed, proteinAim } from './protein';
import { matching, savedFor, saveMeal, suggestName } from './savedMeals';
import { proteinMeal, supplementReminder } from './supplements';
import { initialState, parseState } from './state';
import { kcalGoal, sharesTotal } from './shares';
import { DEFAULT_SHARES, type AppState, type Entry, type Profile, type StockItem } from './types';
import { addPacks, followJournal, inStock, recipesWith, SHELVES, STAPLES, staples, stockCheck, storable } from './pantry';
import { buy, openMeals, stockUp } from './stockUp';
import { alternate, BOX_IDS, boxedLunch, boxOf, CUISINE_IDS, CUISINES, cuisineOf } from './cuisine';
import { avoidable, avoids, setAvoid } from './avoid';
import { compose, coursesFor, GREENS, greensOf } from './menu';
import { inSeason, offSeason } from './season';
import { suggestions, SWAPS } from './variety';

/** Le même état avec les protéines par kilo, qui demandent un objectif calculé. */
const withMuscle = (s: AppState): AppState => ({ ...s, customTarget: null, proteinPerKg: 1.6 });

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

describe('activités', () => {
  const run = { id: 'a', sport: 'course', name: 'Course', level: 'medium' as const, minutes: 30, kcal: 311 };
  it('compte la dépense au-delà du repos', () => {
    expect(burned('course', 'medium', 60, 75)).toBe(623); // (9,3 - 1) x 75
    expect(burned('autre', 'medium', 60, 75)).toBeNull();
    for (const s of SPORTS) expect(s.met[0] < s.met[1] && s.met[1] < s.met[2], s.name).toBe(true);
    expect(new Set(SPORTS.map((s) => s.id)).size).toBe(SPORTS.length);
  });
  it('ajoute la dépense au budget de ce jour seulement', () => {
    const s = withDays('2026-12-24', '2026-12-25');
    s.customTarget = { kcal: 2000, protein: 100, carbs: 200, fat: 80 };
    s.days['2026-12-25'].exercises.push({ ...run, kcal: 500 });
    expect(dayTarget(s, '2026-12-25', 2026)).toEqual({ kcal: 2500, protein: 125, carbs: 250, fat: 100 });
    expect(dayTarget(s, '2026-12-24', 2026).kcal).toBe(2000);
  });
  it('prend le poids de l’époque et la dernière activité', () => {
    const s = withDays('2026-12-20', '2026-12-25');
    s.weights = { '2026-12-10': 80, '2026-12-22': 78 };
    expect([weightOn(s, '2026-12-01'), weightOn(s, '2026-12-15'), weightOn(s, '2026-12-25')]).toEqual([80, 80, 78]);
    expect(lastExercise(s)).toBeUndefined();
    s.days['2026-12-20'].exercises.push(run);
    expect(lastExercise(s)).toBe(run);
  });
  it('garde les activités dans la sauvegarde et lit les anciennes', () => {
    const s = withDays('2026-12-25');
    s.days['2026-12-25'].exercises.push(run);
    const json = JSON.parse(JSON.stringify(s));
    expect(parseState(json)).toEqual(s);
    json.days['2026-12-25'].exercises.push({ ...run, minutes: -5 }, null);
    expect(parseState(json)).toEqual(s);
    delete json.days['2026-12-25'].exercises;
    expect(parseState(json)!.days['2026-12-25'].exercises).toEqual([]);
  });
});

describe('rappels', () => {
  const now = new Date(2026, 11, 25, 12, 0); // un vendredi
  const [breakfast, weight, backup] = ['breakfast', 'weight', 'backup'].map((id) => REMINDERS.find((r) => r.id === id)!);
  it('trouve la prochaine échéance', () => {
    expect(firstDate(breakfast, '08:30', 1, now)).toBe('2026-12-26');
    expect(firstDate(breakfast, '12:30', 1, now)).toBe('2026-12-25');
    expect(firstDate(weight, '07:30', 1, now)).toBe('2026-12-28');
    expect(firstDate(weight, '07:30', 5, now)).toBe('2027-01-01');
    expect(firstDate(weight, '13:30', 5, now)).toBe('2026-12-25');
    expect(firstDate(weight, '07:30', 7, now)).toBe('2026-12-27');
    expect(firstDate(backup, '19:00', 1, now)).toBe('2027-01-01');
  });
  it('écrit un fichier calendrier valide', () => {
    const ics = calendarFile(REMINDERS, { breakfast: '08:30', weight: '07:15' }, 3, now);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(2);
    expect(ics).toContain('DTSTART:20261226T083000\r\n');
    expect(ics).toContain('DTSTART:20261230T071500\r\nDURATION:PT5M\r\nRRULE:FREQ=WEEKLY;BYDAY=WE\r\n');
    expect(ics.replaceAll('\r\n', '')).not.toMatch(/[\r\n]/);
    for (const line of ics.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
  });
  it('garde le même identifiant tant que l’horaire ne change pas', () => {
    const ids = (time: string, day: number) => calendarFile(REMINDERS, { lunch: time, weight: '07:30' }, day, now).match(/UID:.*/g);
    expect(ids('13:00', 1)).toEqual(['UID:lunch-1300@app-alimentation', 'UID:weight-0730-1@app-alimentation']);
    expect(ids('13:15', 2)).toEqual(['UID:lunch-1315@app-alimentation', 'UID:weight-0730-2@app-alimentation']);
  });
  it('prépare le lien Google Agenda', () => {
    const q = new URL(googleLink(breakfast, '08:30', 1, now, 'Europe/Paris')).searchParams;
    expect([q.get('dates'), q.get('recur'), q.get('ctz')]).toEqual(['20261226T083000/20261226T083000', 'RRULE:FREQ=DAILY', 'Europe/Paris']);
  });
  it('garde les réglages dans la sauvegarde', () => {
    const s = initialState();
    s.reminders = { times: { lunch: '13:00' }, weekday: 4 };
    const json = JSON.parse(JSON.stringify(s));
    json.reminders.times.dinner = '25:00';
    json.reminders.times.inconnu = '10:00';
    expect(parseState(json)).toEqual(s);
    delete json.reminders;
    expect(parseState(json)!.reminders).toEqual({ times: {}, weekday: 1 });
  });
});

describe('compléments', () => {
  const creatine = { id: 'c1', name: 'Créatine', dose: '3 g', meal: 'lunch' as const };
  it('propose le repas le plus protéiné, avec assez de jours', () => {
    const s = withDays('2026-12-23', '2026-12-24');
    expect(proteinMeal(s, '2026-12-25')).toBeNull();
    s.days['2026-12-22'] = emptyDay();
    s.days['2026-12-22'].meals.dinner.push(e(100, 900));
    expect(proteinMeal(s, '2026-12-25')).toBe('dinner');
  });
  it('entre dans le calendrier', () => {
    const ics = calendarFile([supplementReminder(creatine)], { 's-c1': '12:30' }, 1, new Date(2026, 11, 25, 12, 0));
    expect(ics).toContain('UID:s-c1-1230@app-alimentation\r\n');
    expect(ics).toContain('SUMMARY:Prendre : Créatine\r\n');
  });
  it('se sauvegarde, avec son rappel et les prises', () => {
    const s = withDays('2026-12-25');
    s.supplements = [creatine];
    s.reminders.times['s-c1'] = '12:30';
    s.days['2026-12-25'].taken = ['c1'];
    const json = JSON.parse(JSON.stringify(s));
    json.supplements.push({ id: 'x', name: 'Sans repas' });
    json.reminders.times['s-x'] = '10:00';
    expect(parseState(json)).toEqual(s);
    for (const k of ['supplements', 'muscuSeen']) delete json[k];
    delete json.days['2026-12-25'].taken;
    const old = parseState(json)!;
    expect([old.supplements, old.muscuSeen, old.days['2026-12-25'].taken, old.reminders.times]).toEqual([[], [], [], {}]);
  });
});

describe('séances de Muscu', () => {
  const at = (d: number, h: number, m = 0) => new Date(2026, 11, d, h, m).getTime();
  const session = (id: string, d: number, minutes: number, sets = 10) =>
    ({ id, name: 'Push A', start: at(d, 18), end: at(d, 18, minutes), exercises: [{ name: 'x', sets: Array.from({ length: sets }, () => ({ kg: 50, reps: 8 })) }] });
  const start = () => ({ ...initialState(), profile: p, weights: { '2026-12-01': 75 } });
  const today = '2026-12-25';

  it('ajoute la séance au budget du jour', () => {
    const s = importMuscu(start(), { history: [session('a', 25, 60)] }, today);
    expect(s.days[today].exercises).toEqual([{ id: 'muscu-a', sport: 'musculation', name: 'Muscu : Push A', level: 'medium', minutes: 60, kcal: 300 }]);
    expect(dayTarget(s, today, 2026).kcal - computeTarget(p, 75, 2026).kcal).toBeCloseTo(300);
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('ne reprend chaque séance qu’une fois, même supprimée du journal', () => {
    const data = { history: [session('a', 25, 60)] };
    const s = importMuscu(start(), data, today);
    s.days[today].exercises = [];
    expect(importMuscu(s, data, today)).toBe(s);
  });
  it('ne double pas une séance notée à la main, mais accepte deux séances de Muscu', () => {
    const s = start();
    s.days[today] = { ...emptyDay(), exercises: [{ id: 'm', sport: 'musculation', name: 'Musculation', level: 'hard', minutes: 50, kcal: 320 }] };
    const next = importMuscu(s, { history: [session('a', 25, 60), session('b', 24, 30), session('c', 24, 30)] }, today);
    expect(next.days[today].exercises.map((x) => x.id)).toEqual(['m']);
    expect(next.days['2026-12-24'].exercises.filter(fromMuscu)).toHaveLength(2);
    expect(s.days['2026-12-24']).toBeUndefined();
  });
  it('corrige une séance restée ouverte', () => {
    expect(importMuscu(start(), { history: [session('a', 24, 900, 15)] }, today).days['2026-12-24'].exercises[0].minutes).toBe(45);
  });
  it('reprend les pesées sans écraser celles des jours passés', () => {
    const s = importMuscu({ ...start(), weights: { '2026-12-20': 75, [today]: 75 } }, { weights: [{ id: 'w1', d: at(20, 8), kg: 80 }, { id: 'w2', d: at(22, 8), kg: 74.5 }, { id: 'w3', d: at(25, 8), kg: 74 }] }, today);
    expect(s.weights).toEqual({ '2026-12-20': 75, '2026-12-22': 74.5, [today]: 74 });
  });
  it('lit le texte copié et dit ce qui a été ajouté', () => {
    const copy = (n: number) => JSON.stringify({ app: 'muscu', history: Array.from({ length: n }, (_, i) => ({ id: `s${i}`, name: 'Legs', start: at(20 + i, 18), end: at(20 + i, 19), sets: 12 })), weights: [{ id: 'w', d: at(22, 8), kg: 74 }] });
    const first = readPaste(start(), copy(2), today)!;
    expect(first.message).toBe('2 séances et 1 pesée ajoutées.');
    expect(readPaste(first.state, copy(2), today)).toEqual({ state: first.state, message: 'Tout est déjà à jour.' });
    expect(readPaste(first.state, copy(3), today)!.message).toBe('1 séance ajoutée.');
    for (const other of ['', 'Bonjour', '12', 'null', '{}', '{"history":3}']) expect(readPaste(start(), other, today)).toBeNull();
    const open = JSON.stringify({ history: [{ id: 'o', start: at(24, 8), end: at(24, 20), sets: 20 }] });
    expect(readPaste(start(), open, today)!.state.days['2026-12-24'].exercises[0].minutes).toBe(60);
  });
  it('signale une séance déjà notée à la main', () => {
    const s = start();
    s.days[today] = { ...emptyDay(), exercises: [{ id: 'm', sport: 'musculation', name: 'Musculation', level: 'hard', minutes: 50, kcal: 320 }] };
    expect(readPaste(s, JSON.stringify({ history: [session('a', 25, 60)] }), today)!.message).toMatch(/^Rien à ajouter/);
  });
  it('ignore des données illisibles', () => {
    const s = start();
    for (const bad of [null, 'x', [], {}, { history: 'x', weights: 3 }, { history: [null, { id: 'a' }, { id: 'b', start: 5, end: 1 }, { id: 3, start: 1, end: 2 }], weights: [{ id: 'w', d: 1, kg: 'x' }] }]) expect(importMuscu(s, bad, today)).toBe(s);
  });
});

describe('protéines pour la musculation', () => {
  const key = '2026-12-25';
  const at = (h: number) => new Date(2026, 11, 25, h);
  const kcalOf = (t: { protein: number; carbs: number; fat: number }) => 4 * t.protein + 4 * t.carbs + 9 * t.fat;
  const muscle = (perKg: number | null = 1.6, kg = 75) => ({ ...initialState(), profile: p, weights: { [key]: kg }, proteinPerKg: perKg });
  const eat = (protein: number): Entry => ({ ...e(100), per100: { kcal: 100, protein, carbs: 0, fat: 0 } });
  it('fixe les protéines selon le poids sans changer les calories', () => {
    const t = currentTarget(muscle(), 2026);
    expect(t.protein).toBe(120);
    expect(t.kcal).toBe(currentTarget(muscle(null), 2026).kcal);
    expect(Math.abs(kcalOf(t) - t.kcal)).toBeLessThan(10);
  });
  it('garde les mêmes protéines les jours de séance', () => {
    const s = muscle();
    const base = currentTarget(s, 2026);
    const day = emptyDay();
    day.exercises.push({ id: 'x', sport: 'musculation', name: 'M', level: 'medium', minutes: 60, kcal: 300 });
    const t = dayTarget({ ...s, days: { [key]: day } }, key, 2026);
    expect(t).toMatchObject({ protein: 120, kcal: base.kcal + 300 });
    expect(Math.abs(kcalOf(t) - t.kcal)).toBeLessThan(10);
  });
  it('limite la quantité, et ne s’applique ni aux mineurs ni à un objectif personnalisé', () => {
    const heavy = { ...muscle(2, 97), profile: { ...p, height: 180, goal: 'lose' as const }, need: 1900 };
    expect(proteinCapped(heavy, 2026)).toBe(true);
    expect(currentTarget(heavy, 2026).protein).toBe(Math.round((1500 * 0.35) / 4));
    expect(currentTarget(muscle(1.6, 150), 2026).protein).toBe(Math.round(30 * 1.8 ** 2 * 1.6));
    const young = { ...muscle(), profile: { ...p, birthYear: 2010 } };
    expect(currentTarget(young, 2026)).toEqual(currentTarget({ ...young, proteinPerKg: null }, 2026));
    const customTarget = { kcal: 2000, protein: 90, carbs: 200, fat: 80 };
    expect(currentTarget({ ...muscle(), customTarget }, 2026)).toBe(customTarget);
  });
  it('répartit ce qui manque sur les repas à venir', () => {
    const s = muscle();
    // 120 g sur 3,5 parts
    expect(proteinAim(s, key, 'breakfast', at(8))).toBe(35);
    expect(proteinAim(s, key, 'snacks', at(8))).toBe(15);
    const day = emptyDay();
    day.meals.lunch.push(eat(45));
    const later = { ...s, days: { [key]: day } };
    // petit-déjeuner sauté : 75 g sur 1,5 part
    expect(proteinAim(later, key, 'dinner', at(16))).toBe(50);
    // le repas ouvert ne se compte pas lui-même
    day.meals.dinner.push(eat(20));
    expect(proteinAim(later, key, 'dinner', at(20))).toBe(50);
    expect(mealPassed('breakfast', at(16))).toBe(true);
  });
  it('se tait quand l’objectif est atteint, hors du jour même ou sans réglage', () => {
    const day = emptyDay();
    day.meals.lunch.push(eat(130));
    expect(proteinAim({ ...muscle(), days: { [key]: day } }, key, 'dinner', at(16))).toBeNull();
    expect(proteinAim(muscle(), '2026-12-24', 'dinner', at(16))).toBeNull();
    expect(proteinAim(muscle(null), key, 'dinner', at(16))).toBeNull();
    expect(proteinAim(muscle(2, 97), key, 'dinner', at(22))).toBe(60);
  });
  it('survit à une sauvegarde', () => {
    expect(parseState(JSON.parse(JSON.stringify(muscle())))).toEqual(muscle());
  });
});

describe('fibres, sucres et sel', () => {
  const s = initialState();
  const of = (id: string, grams: number): Entry => ({ ...e(100, grams), foodId: id, name: id });
  it('reprend Ciqual, et sépare zéro et inconnu', () => {
    expect(findFood(s, 'lentilles-cuites')!.fiber).toBeGreaterThan(3);
    for (const f of FOODS) {
      expect((f.sugars ?? 0) <= f.carbs + 1.5, `${f.name} ${f.sugars} ${f.carbs}`).toBe(true);
      expect(f.salt ?? 0, f.name).toBeLessThanOrEqual(100);
    }
    expect(FOODS.filter((f) => f.fiber === undefined).length).toBeGreaterThan(0);
    expect(findFood(s, 'poulet-blanc-cuit')!.fiber).toBe(0);
  });
  it('retrouve les valeurs des anciennes entrées et garde celles copiées', () => {
    const pomme = findFood(s, 'pomme')!;
    expect(extrasOf(s, [of('pomme', 200)]).fiber).toEqual({ value: pomme.fiber! * 2, unknown: [] });
    expect(extrasOf(s, [{ ...of('pomme', 100), per100: { ...e(1).per100, fiber: 9 } }]).fiber.value).toBe(9);
    expect(extrasOf(s, [of('disparu', 100), of('pomme', 100)]).salt.unknown).toEqual(['disparu']);
  });
  it('additionne les ingrédients d’une recette, par part', () => {
    const r = RECIPES[0];
    const all = extrasOf(s, r.ingredients);
    expect(extrasOf(s, [recipeEntry(r, 1.5, 'x')]).fiber.value).toBeCloseTo((all.fiber.value / r.servings) * 1.5);
  });
  it('connaît les fibres, les sucres et le sel de tout le catalogue de recettes', () => {
    const missing = RECIPES.flatMap((r) => Object.values(extrasOf(s, r.ingredients)).flatMap((x) => x.unknown));
    // Ciqual ne donne pas tout pour le quinoa cru ni la feuille de brick : la recette affiche « au moins ».
    expect([...new Set(missing.map((n) => n.replace(/ \(\d+\)$/, '')))].sort()).toEqual(['Feuilles de brick', 'Quinoa cru']);
  });
  it('lit les produits scannés et les sauvegardes', () => {
    const nutriments = { 'energy-kcal_100g': 400, proteins_100g: 8, carbohydrates_100g: 60, fat_100g: 12, sugars_100g: 20.04, salt_100g: 0.456 };
    const read = (n: object) => parseProduct({ status: 1, product: { product_name: 'Test', nutriments: { ...nutriments, ...n } } }, '3017620422003');
    const found = read({});
    expect(found).toMatchObject({ kind: 'found', food: { sugars: 20, salt: 0.46 } });
    expect(found.kind === 'found' && 'fiber' in found.food).toBe(false);
    const wrong = read({ sugars_100g: 80 });
    expect(wrong.kind === 'found' && wrong.food.sugars).toBeUndefined();
    const saved = { ...initialState(), customFoods: found.kind === 'found' ? [found.food] : [] };
    saved.days['2026-12-25'] = emptyDay();
    saved.days['2026-12-25'].meals.lunch.push({ ...e(100), per100: { ...e(1).per100, salt: 0 } });
    expect(parseState(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
  });
});

describe('menus et courses', () => {
  const today = '2026-12-25';
  const now = new Date(2026, 11, 25, 10);
  const recipe = (id: string, grams: number, name = 'Carottes', servings = 2) =>
    ({ id, name: id, servings, minutes: 10, custom: true, vegetarian: false, steps: [], ingredients: [{ ...e(40, grams), foodId: 'carotte-crue', name }] });
  const base = () => ({ ...initialState(), profile: p, weights: { [today]: 75 }, recipes: [recipe('r1', 300), recipe('r2', 100)] });
  const pick = (s: ReturnType<typeof initialState>, id: string, date = today, n = 1, key = `${id}-${date}`) =>
    plan(s, date, 'dinner', choices(s, date, 'dinner', now).find((c) => c.id === id)!, n, key, today);
  it('additionne les ingrédients selon les parts et les personnes', () => {
    let s = pick(pick(base(), 'r1'), 'r2', '2026-12-31', 2);
    expect(shoppingList(s, today)).toMatchObject([{ name: 'Carottes', grams: 250, done: false, aisle: 'Fruits et légumes' }]);
    s = { ...s, shopping: { ...s.shopping, people: 3 } };
    expect(shoppingList(s, today)[0].grams).toBe(750);
    // au-delà de sept jours, ou déjà passé
    expect(shoppingList(pick(base(), 'r1', '2027-01-01'), today)).toEqual([]);
    expect(shoppingList(pick(base(), 'r1'), '2026-12-26')).toEqual([]);
  });
  it('change la quantité sans doublon, puis enlève', () => {
    let s = pick(pick(base(), 'r1'), 'r1', today, 1.5, 'autre');
    expect(plannedFor(s, today, 'dinner')).toHaveLength(1);
    expect(s.plan[0]).toMatchObject({ id: `r1-${today}`, entries: [{ grams: 150 }] });
    expect(unplan(s, s.plan[0].id).plan).toEqual([]);
    s = pick(s, 'r1', today, 0);
    expect(s.plan).toEqual([]);
  });
  it('garde les achats cochés et ne redemande que ce qui manque', () => {
    let s = pick(base(), 'r1');
    s = toggleLine(s, shoppingList(s, today)[0], today);
    expect(shoppingList(s, today)[0]).toMatchObject({ done: true, grams: 150 });
    s = pick(s, 'r2', '2026-12-26');
    expect(shoppingList(s, today)[0]).toMatchObject({ done: false, grams: 50 });
    s = toggleLine(s, shoppingList(s, today)[0], today);
    expect(toggleLine(s, shoppingList(s, today)[0], today).shopping.bought).toEqual([]);
    // doubler une recette ne redemande que le complément : 150 g sont déjà à la maison
    expect(shoppingList(pick(s, 'r1', today, 2), today)[0]).toMatchObject({ done: false, grams: 150 });
  });
  it('range les achats cochés en réserve, et les en retire', () => {
    let s = pick(pick(base(), 'r1'), 'r2', '2026-12-26');
    s = toggleLine(s, shoppingList(s, today)[0], today);
    expect(s.pantry).toMatchObject([{ foodId: 'carotte-crue', grams: 200, auto: true, since: today }]);
    expect(shoppingList(s, today)[0]).toMatchObject({ done: true, grams: 200 });
    expect(restock(s, today)).toEqual([]);
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
    const undone = toggleLine(s, shoppingList(s, today)[0], today);
    expect(undone.pantry[0].grams).toBe(0);
    expect(undone.shopping).toEqual({ people: 1, bought: [], extras: [] });
    expect(shoppingList(undone, today)[0]).toMatchObject({ done: false, grams: 200 });
    // le repas annulé, ses carottes servent au suivant
    const other = pick(unplan(s, `r1-${today}`), 'r1', '2026-12-28');
    expect(shoppingList(other, today)[0].done).toBe(true);
  });
  it('vide la réserve en mangeant, même à plusieurs, et redemande ensuite', () => {
    let s: AppState = pick({ ...base(), shopping: { people: 3, bought: [], extras: [] } } as ReturnType<typeof base>, 'r1');
    s = toggleLine(s, shoppingList(s, today)[0], today);
    expect(s.pantry[0].grams).toBe(450);
    const day = emptyDay();
    day.meals.dinner = s.plan[0].entries.map((x) => ({ ...x, id: 'journal' }));
    s = followJournal(s, { ...s, days: { [today]: day } });
    expect(s.pantry[0].grams).toBe(0);
    expect(shoppingList(s, today)).toEqual([]);
    expect(restock(s, today)).toEqual([]);
    expect(shoppingList(pick(s, 'r1', '2026-12-27'), today)[0]).toMatchObject({ done: false, grams: 450 });
  });
  it('ne range pas les épices, et retire juste même pour un achat coché avant la mise à jour', () => {
    const oil = { ...base(), recipes: [{ ...recipe('r1', 20), ingredients: [{ ...e(900, 20), foodId: 'huile-d-olive', name: 'Huile d’olive' }] }] };
    let s: AppState = pick(oil, 'r1');
    s = toggleLine(s, shoppingList(s, today)[0], today);
    expect(s.pantry).toEqual([]);
    expect(shoppingList(s, today)[0].done).toBe(true);
    let old: AppState = pick(base(), 'r1');
    old = { ...old, shopping: { ...old.shopping, bought: shoppingList(old, today)[0].keys } };
    expect(toggleLine(old, shoppingList(old, today)[0], today)).toMatchObject({ pantry: [], shopping: { bought: [] } });
  });
  it('coche tous les ingrédients de n’importe quelle recette, puis revient à zéro', () => {
    for (const r of RECIPES) {
      const start = plan({ ...initialState(), profile: p }, today, 'dinner', { id: r.id, name: r.name, kcal: 0, protein: 0, servings: 1, recipe: r }, r.servings, 'k', today);
      let s = start;
      const n = shoppingList(s, today).length;
      for (let i = 0; i < n; i++) s = toggleLine(s, shoppingList(s, today).find((l) => !l.done) ?? shoppingList(s, today)[0], today);
      expect(shoppingList(s, today).every((l) => l.done), r.name).toBe(true);
      expect(stockCheck(s)(r.ingredients).missing, r.name).toEqual([]);
      for (const l of shoppingList(s, today)) s = toggleLine(s, l, today);
      expect(s.shopping, r.name).toEqual(start.shopping);
      expect(s.pantry.every((x) => Math.abs(x.grams) < 0.05), r.name).toBe(true);
    }
  });
  it('retire de la liste un repas déjà noté', () => {
    const s = pick(base(), 'r1');
    const day = emptyDay();
    day.meals.dinner = s.plan[0].entries.map((x) => ({ ...x, id: 'journal' }));
    expect(shoppingList({ ...s, days: { [today]: day } }, today)).toEqual([]);
  });
  it('compte les œufs et arrondit vers le haut', () => {
    let s = { ...base(), recipes: [recipe('a', 180, 'Œufs (3)', 1), recipe('b', 60, 'Œuf (1)', 2)] };
    s = pick(pick(s, 'a'), 'b', '2026-12-26') as typeof s;
    expect(shoppingList(s, today)[0]).toMatchObject({ name: 'Œufs', count: 3.5 });
    expect(amount(shoppingList(s, today)[0])).toBe('4');
    expect([12, 142, 1210].map((grams) => amount({ grams, count: null }))).toEqual(['15 g', '150 g', '1,25 kg']);
    expect(shoppingText(s, today)).toBe('Fruits et légumes\n- Œufs : 4');
  });
  it('range tous les ingrédients du catalogue dans un rayon', () => {
    const rays = Object.fromEntries(RECIPES.flatMap((r) => r.ingredients.map((i) => [i.name.replace(/ \(\d+\)$/, ''), aisleOf(i.foodId, i.name)])));
    expect(Object.values(rays)).not.toContain('Autres');
    expect(rays).toMatchObject({
      'Pommes de terre épluchées': 'Fruits et légumes', 'Persil frais': 'Fruits et légumes', Ail: 'Fruits et légumes', Salade: 'Fruits et légumes',
      'Lentilles corail sèches': 'Épicerie', 'Maïs en boîte, égoutté': 'Épicerie', 'Thon au naturel, égoutté': 'Épicerie', 'Pâtes sèches': 'Épicerie', 'Lait de coco': 'Épicerie',
      'Filets de poulet crus': 'Viandes et poissons', 'Dos de cabillaud cru': 'Viandes et poissons', 'Tofu ferme': 'Frais', Œufs: 'Frais', Feta: 'Frais', 'Gnocchis à poêler': 'Frais',
      'Huile d’olive': 'À vérifier dans vos placards', Cumin: 'À vérifier dans vos placards', 'Pain complet': 'Boulangerie',
    });
  });
  it('propose des quantités normales, même tard dans la journée', () => {
    const at = (h: number) => choices(base(), today, 'dinner', new Date(2026, 11, 25, h));
    expect(at(20)).toEqual(at(8));
    for (const c of at(20).filter((x) => x.recipe)) {
      expect([1, 1.5]).toContain(c.servings);
      expect(c.kcal, c.name).toBeCloseTo(perServing(c.recipe!).kcal * c.servings);
      expect(c.kcal, c.name).toBeLessThan(900);
    }
  });
  it('propose tout, survit à une recette supprimée et à une sauvegarde', () => {
    expect(new Set(choices(base(), today, 'dinner', now).map((c) => c.id)).size).toBe(RECIPES.length + 2);
    let s = pick(base(), 'r1');
    s = { ...s, shopping: { people: 2, bought: ['x|y'], extras: [{ id: '1', name: 'Café', done: true }] } };
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
    expect(shoppingList({ ...s, recipes: [] }, today)).toMatchObject([{ name: 'r1', missing: true, aisle: 'Autres' }]);
    const { plan: _, shopping: __, ...old } = initialState();
    expect(parseState(old)).toEqual(initialState());
  });
});

describe('bilan de la semaine', () => {
  // Du lundi 14 au dimanche 20 décembre 2026.
  const monday = '2026-12-14';
  const today = '2026-12-21';
  const week = ({ goal = 'maintain' as Profile['goal'], days = 7, kcal = 2300, protein = 130, breakfast = 30, fiber = 15 as number | null, id = 'pomme', kg = [75, 75], perKg = 1.6 as number | null } = {}) => {
    const s = { ...initialState(), profile: { ...p, goal }, proteinPerKg: perKg };
    for (let i = 0; i < 14; i++) s.weights[addDays(monday, i - 7)] = kg[i < 7 ? 0 : 1];
    for (let i = 0; i < days; i++) {
      const d = emptyDay();
      const food = (k: number, g: number) => ({ ...e(100), foodId: id, per100: { kcal: k, protein: g, carbs: 0, fat: 0, ...(fiber !== null && { fiber }) } });
      d.meals.breakfast.push(food(300, breakfast));
      d.meals.dinner.push(food(kcal - 300, protein - breakfast));
      s.days[addDays(monday, i)] = d;
    }
    return s;
  };
  const advice = (s: ReturnType<typeof week>) => weekAdvice(s, monday, today).title;
  it('trouve le lundi', () => {
    expect(['2026-12-14', '2026-12-17', '2026-12-20', '2026-12-21'].map(mondayOf)).toEqual([monday, monday, monday, today]);
  });
  it('calcule les moyennes et la tendance du poids', () => {
    const r = weekReview(week({ kg: [75.4, 75] }), monday, today);
    expect(r).toMatchObject({ elapsed: 7, tracked: 7, partial: 0, weighings: 7 });
    expect(r.eaten!.kcal).toBeCloseTo(2300);
    expect(r.budget!.protein).toBeCloseTo(120);
    expect(r.change).toBeCloseTo(-0.4);
  });
  it('écarte aujourd’hui et les jours notés à moitié des moyennes', () => {
    const s = week();
    s.days['2026-12-16'].meals.dinner = [];
    expect(weekReview(s, monday, today)).toMatchObject({ tracked: 7, partial: 1 });
    expect(weekReview(s, monday, today).eaten!.kcal).toBeCloseTo(2300);
    expect(weekReview(week(), monday, '2026-12-17')).toMatchObject({ elapsed: 3, tracked: 3, weighings: 4 });
    expect(weekReview(week(), '2026-12-28', today)).toMatchObject({ elapsed: 0, eaten: null });
  });
  it('compte un complément depuis sa première prise', () => {
    const s = week();
    s.supplements.push({ id: 'c', name: 'Créatine', dose: '3 g', meal: 'lunch' }, { id: 'v', name: 'Vitamine D', dose: '', meal: 'lunch' });
    s.days['2026-12-16'].taken.push('c');
    s.days['2026-12-18'].taken.push('c');
    expect(weekReview(s, monday, today).supplements).toEqual([{ id: 'c', name: 'Créatine', taken: 2, days: 5 }]);
    expect(weekAdvice(s, monday, today)).toMatchObject({ title: 'Créatine : plus de régularité', action: { to: '/complement/c' } });
  });
  it('choisit le conseil le plus utile', () => {
    expect(advice(week())).toBe('Continuez comme ça');
    expect(advice(week({ fiber: 6 }))).toBe('Un peu plus de fibres');
    expect(weekReview(week({ fiber: 6 }), monday, today).extras.fiber).toBeCloseTo(12);
    // trop de valeurs inconnues : ni moyenne ni conseil
    expect(weekReview(week({ fiber: null, id: 'inconnu' }), monday, today).extras.fiber).toBeNull();
    expect(advice(week({ fiber: null, id: 'inconnu' }))).toBe('Continuez comme ça');
    expect(advice(week({ days: 3 }))).toBe('Notez un peu plus de jours');
    expect(advice(week({ kg: [76, 75] }))).toBe('Votre poids baisse vite');
    expect(advice(week({ goal: 'lose', kcal: 1300 }))).toBe('Mangez un peu plus');
    const low = weekAdvice(week({ protein: 80, breakfast: 10 }), monday, today);
    expect(low.title).toBe('Ajoutez des protéines');
    expect(low.text).toContain('Le petit-déjeuner en apporte le moins (10 g)');
    expect(advice(week({ protein: 80, perKg: null }))).toBe('Continuez comme ça');
    expect(weekAdvice(week(), monday, '2026-12-15').title).toBe('La semaine commence');
  });
  it('ne corrige pas les calories si le poids suit le but', () => {
    expect(advice(week({ goal: 'lose', kcal: 2300, kg: [75, 75] }))).toBe('Un peu au-dessus de l’objectif');
    expect(advice(week({ goal: 'lose', kcal: 2300, kg: [75.4, 75] }))).toBe('Continuez comme ça');
    expect(advice(week({ goal: 'gain', kcal: 2100 }))).toBe('Mangez un peu plus');
    expect(advice(week({ goal: 'gain', kcal: 2100, kg: [75, 75.3] }))).toBe('Continuez comme ça');
  });
  it('s’annonce du lundi au mercredi, jusqu’à la lecture', () => {
    const s = week();
    expect(reviewToAnnounce(s, today)).toBe(monday);
    expect(reviewToAnnounce(s, '2026-12-24')).toBeNull();
    expect(reviewToAnnounce({ ...s, reviewSeen: monday }, today)).toBeNull();
    expect(reviewToAnnounce(week({ days: 2 }), today)).toBeNull();
    const seen = { ...s, reviewSeen: monday };
    expect(parseState(JSON.parse(JSON.stringify(seen)))).toEqual(seen);
  });
});

describe('réserves', () => {
  const key = '2026-12-25';
  const code = (c: string) => FOODS.find((f) => f.code === c)!;
  const item = (c: string, grams: number, pack: number, min = pack): StockItem => ({ id: c, foodId: code(c).id, name: code(c).name, grams, pack, min, since: key });
  const base = (...pantry: StockItem[]): AppState => ({ ...initialState(), profile: p, pantry });
  const eat = (s: AppState, id: string, grams: number, day = key, unit?: 'serving') => {
    const d = s.days[day] ?? emptyDay();
    const next = { ...s, days: { ...s.days, [day]: { ...d, meals: { ...d.meals, lunch: [...d.meals.lunch, { ...e(100), id: `${id}${grams}`, foodId: id, name: id, grams, unit }] } } } };
    return followJournal(s, next);
  };
  const clear = (s: AppState) => followJournal(s, { ...s, days: {} });
  it('baisse avec les repas et remonte si on les retire', () => {
    const s = base(item('26181', 280, 140));
    const after = eat(s, 'thon-en-conserve-au-naturel', 140);
    expect(after.pantry[0].grams).toBe(140);
    const over = eat(after, 'thon-en-conserve-au-naturel', 300);
    expect(inStock(over.pantry[0])).toBe(0);
    expect(clear(over).pantry[0].grams).toBe(280);
    expect(addPacks(over, '26181', 1).pantry[0].grams).toBe(140);
  });
  it('convertit le cuit en sec', () => {
    // 180 g de riz cuit viennent d'environ 80 g de riz sec
    const g = 1000 - eat(base(item('9119', 1000, 1000)), 'riz-blanc-cuit', 180).pantry[0].grams;
    expect(g).toBeGreaterThan(70);
    expect(g).toBeLessThan(90);
    expect(eat(base(item('22000', 330, 55)), 'oeuf-dur', 60).pantry[0].grams).toBe(275);
    expect(storable(code('9104'))).toBe(false);
  });
  it('compte les ingrédients d’une recette, pour la part mangée', () => {
    const s = base(item('9119', 1000, 1000), item('20585', 500, 500));
    const after = eat(s, 'recette-bol-saumon', 100, key, 'serving');
    expect(after.pantry.map((x) => x.grams)).toEqual([930, 500]);
  });
  it('ignore les jours d’avant et une sauvegarde restaurée', () => {
    const s = base(item('26181', 280, 140));
    expect(eat(s, 'thon-en-conserve-au-naturel', 140, '2026-12-24').pantry[0].grams).toBe(280);
    const other = { ...eat(s, 'thon-en-conserve-au-naturel', 140), pantry: [item('26181', 500, 140)] };
    expect(followJournal(s, other)).toBe(other);
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('met à la liste ce qui sera bas après les repas prévus, sans doublon', () => {
    const meal = { id: 'a', date: key, meal: 'dinner' as const, source: 'recette-bol-saumon', name: 'Bol', entries: [recipeEntry(RECIPES[0], 1, 'x')] };
    const s = base(item('9119', 300, 1000, 250));
    expect(restock(s, key)).toEqual([]);
    const later = { ...s, plan: [meal] };
    expect(restock(later, key)).toMatchObject([{ need: 70, packs: 1 }]);
    expect(shoppingList(later, key).map((l) => l.name)).not.toContain('Riz basmati cru');
    expect(shoppingList({ ...later, pantry: [] }, key).map((l) => l.name)).toContain('Riz basmati cru');
    expect(shoppingText(later, key)).toMatch(/^Réserves à racheter\n- .* : 1 × 1 kg/);
    expect(restock(base(item('26181', 0, 140, 280)), key)[0].packs).toBe(2);
  });
  it('propose de quoi changer, sans ce qui est déjà mangé, en réserve ou noté', () => {
    for (const [c] of SWAPS.flatMap((x) => x.to)) expect(FOODS.some((f) => f.code === c || f.id === c), c).toBe(true);
    let s = base();
    expect(suggestions(s, key, 0).map((x) => x.instead)).toEqual(['de vos fruits', 'de vos légumes']);
    for (let i = 1; i <= 4; i++) s = eat(s, 'riz-blanc-cuit', 100 + i);
    expect(suggestions(s, key, 0)[0].name).toBe('Boulgour');
    expect(suggestions(s, key, 1)[0].name).toBe('Quinoa');
    expect(suggestions(eat(s, 'boulgour-cuit', 100), key, 0)[0].name).toBe('Quinoa');
    expect(suggestions({ ...s, pantry: [item('9690', 500, 500)] }, key, 0)[0].name).toBe('Quinoa');
    expect(suggestions({ ...s, shopping: { ...s.shopping, extras: [{ id: 'x', name: 'Boulgour', done: false }] } }, key, 0)[0].name).toBe('Quinoa');
  });
});

describe('répartition des repas', () => {
  const key = '2026-12-25';
  const at = (h: number) => new Date(2026, 11, 25, h);
  const base = { ...initialState(), profile: p, customTarget: { kcal: 2000, protein: 100, carbs: 250, fat: 60 } };
  const having = (meals: Partial<Record<'breakfast' | 'lunch' | 'dinner' | 'snacks', number>>) => {
    const day = emptyDay();
    for (const [m, kcal] of Object.entries(meals)) day.meals[m as 'lunch'].push(e(kcal));
    return { ...base, days: { [key]: day } };
  };
  const goals = (s: typeof base, h = 8) => (['breakfast', 'lunch', 'dinner', 'snacks'] as const).map((m) => Math.round(kcalGoal(s, key, m, at(h))));
  it('donne plus au déjeuner qu’au dîner, et retombe sur l’objectif', () => {
    expect(goals(base)).toEqual([500, 700, 600, 200]);
    expect(sharesTotal(DEFAULT_SHARES)).toBe(100);
    expect(Math.round(kcalGoal(base, '2026-12-28', 'lunch', at(20)))).toBe(700);
  });
  it('ajuste les repas à venir selon ce qui a été mangé', () => {
    // 1 250 kcal restantes, partagées 35 / 30 / 10
    expect(goals(having({ breakfast: 750 }), 10)).toEqual([500, 583, 500, 167]);
    // petit-déjeuner sauté : report limité à une fois et demie la part
    expect(goals(base, 12).slice(1)).toEqual([933, 800, 267]);
    expect(goals(base, 20)[2]).toBe(900);
    expect(goals(having({ breakfast: 900, lunch: 1300 }), 18)[2]).toBe(0);
  });
  it('ne change plus le repère d’un repas une fois la suite notée', () => {
    const before = goals(having({ breakfast: 500, lunch: 800 }), 14)[1];
    expect(before).toBe(700);
    expect(goals(having({ breakfast: 500, lunch: 800, dinner: 400 }), 21)[1]).toBe(before);
  });
  it('accepte un repas à zéro et suit le réglage', () => {
    const s = { ...base, mealShares: { breakfast: 0, lunch: 50, dinner: 50, snacks: 0 } };
    expect(goals(s)).toEqual([0, 1000, 1000, 0]);
    expect(proteinAim(withMuscle(s), key, 'breakfast', at(8))).toBeNull();
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('reprend la répartition de départ si la sauvegarde n’en a pas ou n’est pas à 100', () => {
    const { mealShares: _gone, ...old } = initialState();
    expect(parseState(JSON.parse(JSON.stringify(old)))!.mealShares).toEqual(DEFAULT_SHARES);
    expect(parseState(JSON.parse(JSON.stringify({ ...old, mealShares: { breakfast: 50, lunch: 60, dinner: 0, snacks: 0 } })))!.mealShares).toEqual(DEFAULT_SHARES);
  });
});

describe('quantité proposée', () => {
  const oats = findFood(initialState(), 'flocons-d-avoine')!;
  const day = (meals: Partial<Record<'breakfast' | 'snacks', number[]>>) => ({
    ...emptyDay(),
    meals: { ...emptyDay().meals, ...Object.fromEntries(Object.entries(meals).map(([m, l]) => [m, l.map((grams, i) => ({ ...e(370, grams), id: `${m}${i}`, foodId: oats.id }))])) },
  });
  it('reprend la dernière fois, d’abord au même repas', () => {
    expect(usualGrams(initialState(), oats, 'breakfast')).toBe(50);
    const s: AppState = { ...initialState(), days: { '2026-12-25': day({ breakfast: [60, 70] }), '2026-12-20': day({ breakfast: [40] }), '2026-12-26': day({ snacks: [30] }) } };
    expect(usualGrams(s, oats, 'breakfast')).toBe(70);
    expect(usualGrams(s, oats, 'snacks')).toBe(30);
    expect(usualGrams(s, oats, 'dinner')).toBe(30);
  });
});

describe('menus selon les réserves', () => {
  const key = '2026-12-25';
  const now = new Date(2026, 11, 25, 10);
  const full = (grams: number): AppState => ({ ...initialState(), profile: p, weights: { [key]: 75 }, pantry: STAPLES.map((s) => ({ id: s.food.id, foodId: s.food.id, name: s.name, grams, pack: 100, min: 0, since: key })) });
  const add = (s: AppState, date: string, c: Choice, id: string) => plan(s, date, 'dinner', c, c.servings, id, key);
  it('ne montre que les plats réalisables dès qu’il y en a assez', () => {
    expect(byStock(choices({ ...full(0), pantry: [] }, key, 'dinner', now))).toBeNull();
    for (const meal of ['breakfast', 'lunch', 'dinner', 'snacks'] as const) {
      const list = choices(full(2000), key, meal, now);
      expect(list.length).toBe(RECIPES.length);
      expect(byStock(list)!.ready.length, meal).toBeGreaterThanOrEqual(ENOUGH);
      expect(byStock(list)!.others).toEqual([]);
    }
    const poor = byStock(choices({ ...full(0), pantry: full(500).pantry.slice(0, 2) }, key, 'dinner', now))!;
    expect(poor.ready.length).toBeLessThan(ENOUGH);
    expect(poor.others.length).toBeGreaterThan(20);
  });
  it('met de côté ce que les autres repas utiliseront, sans promettre deux fois', () => {
    let s = full(300);
    let days = 0;
    for (; days < 7; days++) {
      const date = addDays(key, days);
      const [c] = byStock(choices(s, date, 'dinner', now))!.ready;
      if (!c) break;
      s = add(s, date, c, `d${days}`);
      // tous les repas prévus restent possibles ensemble
      expect([...planMissing(s, key).values()].flat(), c.name).toEqual([]);
    }
    expect(days).toBeGreaterThan(1);
    const before = byStock(choices(full(300), addDays(key, 6), 'dinner', now))!.ready.length;
    expect(byStock(choices(s, addDays(key, 6), 'lunch', now))!.ready.length).toBeLessThan(before);
  });
  it('ne compte pas contre lui un plat déjà prévu à ce repas', () => {
    const s = full(300);
    const [c] = byStock(choices(s, key, 'dinner', now))!.ready;
    const after = add(s, key, c, 'x');
    expect(choices(after, key, 'dinner', now).find((x) => x.id === c.id)!.missing).toEqual([]);
  });
  it('sert les premiers repas d’abord', () => {
    const recipe = { id: 'r', name: 'Pâtes', servings: 1, minutes: 10, custom: true, vegetarian: true, steps: [], ingredients: [{ ...e(350, 100), foodId: 'ciqual-9810', name: 'Pâtes sèches' }] };
    const c = { id: 'r', name: 'Pâtes', kcal: 350, protein: 10, servings: 1, recipe };
    const base: AppState = { ...full(0), recipes: [recipe], pantry: [{ ...full(100).pantry.find((x) => x.foodId === 'ciqual-9810')! }] };
    const s = add(add(base, '2026-12-27', c, 'tard'), '2026-12-26', c, 'tot');
    expect([...planMissing(s, key)]).toEqual([['tot', []], ['tard', ['Pâtes sèches']]]);
    expect(planMissing({ ...s, recipes: [] }, key).get('tot')).toEqual(['Pâtes']);
  });
});

describe('achats pour compléter les réserves', () => {
  const key = '2026-12-28';
  const having = (...names: string[]): AppState => ({ ...initialState(), pantry: STAPLES.filter((s) => names.includes(s.name))
    .map((s) => ({ id: s.food.id, foodId: s.food.id, name: s.name, pack: s.pack, min: 0, grams: s.pack * 4, since: key })) });
  const ready = (s: AppState) => new Set(RECIPES.filter((r) => !stockCheck(s)(r.ingredients.map((i) => ({ ...i, grams: (i.grams * s.shopping.people) / r.servings }))).missing.length).map((r) => r.name));

  it('se tait sans réserves suivies, ou quand elles suffisent', () => {
    expect(stockUp(initialState(), key)).toEqual([]);
    const full = having(...STAPLES.map((s) => s.name));
    expect(stockUp({ ...full, shopping: { ...full.shopping, days: 7 } }, key)).toEqual([]);
  });
  it('rend vraiment possibles les plats annoncés, pour tout le monde', () => {
    for (const people of [1, 4]) {
      let s = having('Riz', 'Ail');
      s = { ...s, shopping: { ...s.shopping, people } };
      const list = stockUp(s, key);
      expect(list.length).toBeGreaterThan(0);
      const after = ready(list.reduce((x, i) => buy(x, i, key), s));
      for (const i of list) {
        expect(i.dishes.length, i.name).toBeGreaterThan(0);
        for (const d of i.dishes) expect(after).toContain(d);
      }
    }
  });
  it('adapte les quantités à la durée et au nombre de personnes', () => {
    const grams = (days: number, people: number) => {
      const s = having('Riz', 'Pâtes', 'Œufs');
      return stockUp({ ...s, shopping: { ...s.shopping, days, people } }, key).reduce((n, x) => n + x.packs * x.pack, 0);
    };
    expect(grams(14, 1)).toBeGreaterThan(grams(7, 1) * 1.3);
    expect(grams(30, 1)).toBeGreaterThan(grams(14, 1) * 1.5);
    expect(grams(30, 4)).toBeGreaterThan(grams(30, 1) * 2.5);
  });
  it('suit le nombre de repas à la maison par semaine', () => {
    const s = having('Riz', 'Pâtes', 'Œufs');
    const week = (mains: number, breakfast: number): AppState => ({ ...s, shopping: { ...s.shopping, week: { breakfast, lunch: Math.floor(mains / 2), dinner: Math.ceil(mains / 2) } } });
    const count = (x: AppState) => [openMeals(x, key, ['lunch', 'dinner']), openMeals(x, key, ['breakfast'])];
    const grams = (x: AppState) => stockUp(x, key).reduce((n, i) => n + i.packs * i.pack, 0);
    expect(count(s)).toEqual([60, 30]);
    expect(count(week(9, 5))).toEqual([39, 21]);
    expect(count({ ...week(1, 0), days: withDays(key).days, shopping: { ...week(1, 0).shopping, days: 7 } })).toEqual([0, 0]);
    expect(grams(week(7, 7))).toBeLessThan(grams(s) * 0.8);
    expect(stockUp(week(0, 0), key)).toEqual([]);
    expect(stockUp(week(0, 7), key).every((i) => i.dishes.every((d) => RECIPES.find((r) => r.name === d)!.breakfast))).toBe(true);
    expect(parseState(JSON.parse(JSON.stringify(week(9, 0))))!.shopping).toMatchObject({ week: { breakfast: 0, lunch: 4, dinner: 5 } });
    // Le réglage d'avant, déjeuners et dîners ensemble.
    expect(parseState(JSON.parse(JSON.stringify({ ...s, shopping: { ...s.shopping, mains: 9, mornings: 5 } })))!.shopping.week).toEqual({ breakfast: 5, lunch: 4, dinner: 5 });
  });
  it('ne redemande rien une fois tout acheté pour le mois', () => {
    const s = having('Riz', 'Pâtes', 'Œufs');
    expect(stockUp(stockUp(s, key).reduce((x, i) => buy(x, i, key), s), key)).toEqual([]);
  });
  it('laisse de côté les repas prévus ou notés, et garde la durée dans la sauvegarde', () => {
    const s = { ...having('Riz'), days: withDays(key).days, shopping: { people: 1, bought: [], extras: [], days: 7 } };
    expect(openMeals(s, key, ['lunch', 'dinner'])).toBe(13);
    const planned = { ...s, plan: [{ id: 'p', date: '2026-12-29', meal: 'dinner' as const, source: 'x', name: 'x', entries: [e(100)] }] };
    expect(openMeals(planned, key, ['lunch', 'dinner'])).toBe(12);
    expect(parseState(JSON.parse(JSON.stringify(s)))!.shopping.days).toBe(7);
  });
  it('additionne sur une seule ligne ce qui est à racheter et ce qu’il faut pour la période', () => {
    const s = having('Riz', 'Ail');
    const [first] = stockUp(s, key);
    expect(stockUp({ ...s, shopping: { ...s.shopping, extras: [{ id: 'x', name: first.name, done: false }] } }, key).map((x) => x.name)).not.toContain(first.name);
    const low = { ...s, pantry: [...s.pantry, { id: 'bas', foodId: first.foodId, name: first.name, pack: 5000, min: 100, grams: 0, since: key }] };
    const extra = { ...first, pack: 5000, packs: 2 };
    expect(restock(low, key).map((r) => r.item.id)).toContain('bas');
    const text = shoppingText(low, key, [extra]);
    expect(text).toContain(`- ${first.name} : 3 × 5 kg`);
    expect(text.split(first.name)).toHaveLength(2);
  });
  it('range l’achat, le retire si on décoche, et l’envoie avec la liste', () => {
    const s = having('Riz');
    const [first] = stockUp(s, key);
    const full = buy(s, first, key);
    expect(inStock(full.pantry.at(-1)!)).toBe(first.packs * first.pack);
    expect(inStock(buy(full, first, key, true).pantry.at(-1)!)).toBe(0);
    expect(shoppingText(s, key, [first])).toContain(`Pour tenir la période, ${SHELVES.find((x) => x.id === first.shelf)!.name.toLowerCase()}\n- ${first.name} : ${first.packs} ×`);
  });
});

describe('surgelés et saisons', () => {
  const s = initialState();
  const fresh: AppState = { ...s, shopping: { ...s.shopping, frozen: false } };
  const named = (name: string) => RECIPES.find((r) => r.name === name)!;
  const winter = '2026-12-28';
  const summer = '2026-07-15';

  it('achète les oignons et les légumes surgelés, sauf choix contraire', () => {
    const shelf = (x: AppState, name: string) => staples(x).find((i) => i.name === name)!;
    expect(shelf(s, 'Oignons')).toMatchObject({ shelf: 'frozen', pack: 450 });
    expect(shelf(fresh, 'Oignons')).toMatchObject({ shelf: 'fresh', pack: 120 });
    expect(shelf(fresh, 'Petits pois').shelf).toBe('frozen');
    expect(shelf(s, 'Riz').shelf).toBe('dry');
    expect(aisleOf('oignon', 'Oignon', true)).toBe('Surgelés');
    expect(aisleOf('oignon', 'Oignon')).toBe('Fruits et légumes');
    expect(parseState(JSON.parse(JSON.stringify({ ...fresh, profile: p })))!.shopping.frozen).toBe(false);
  });
  it('connaît les saisons, même à cheval sur l’année', () => {
    expect([1, 7, 12].map((m) => inSeason('20276', m))).toEqual([false, true, false]);
    expect([1, 7, 12].map((m) => inSeason('20026', m))).toEqual([true, false, true]);
    expect(inSeason('9119', 1)).toBe(true);
  });
  it('sépare plats d’hiver et d’été', () => {
    for (const n of ['Tomates, mozzarella et basilic', 'Salade grecque', 'Gaspacho', 'Salade de pastèque, feta et menthe', 'Salade de riz complet au thon', 'Aubergines farcies au bœuf']) {
      expect(offSeason(s, named(n), winter), n).not.toEqual([]);
      expect(offSeason(s, named(n), summer), n).toEqual([]);
    }
    for (const n of ['Endives au jambon', 'Salade d’endives, pomme et comté', 'Velouté de potiron', 'Pot-au-feu']) expect(offSeason(s, named(n), winter), n).toEqual([]);
    expect(offSeason(s, named('Endives au jambon'), summer)).not.toEqual([]);
  });
  it('garde en hiver les plats cuits que permettent les légumes surgelés', () => {
    expect(offSeason(s, named('Poulet basquaise'), winter)).toEqual([]);
    expect(offSeason(fresh, named('Poulet basquaise'), winter)).not.toEqual([]);
  });
  it('laisse assez de choix à chaque moment, toute l’année', () => {
    for (let m = 1; m <= 12; m++) for (const [f, min] of [['main', 60], ['starter', 6], ['snack', 12], ['dessert', 15], ['breakfast', 12]] as const)
      expect(RECIPES.filter((r) => matchesFilter(r, f) && !offSeason(s, r, `2026-${String(m).padStart(2, '0')}-15`).length).length, `${f} ${m}`).toBeGreaterThanOrEqual(min);
  });
  it('propose d’abord ce qui est de saison, et ne fait pas acheter de tomates en hiver', () => {
    const x: AppState = { ...s, profile: p, weights: { [winter]: 75 } };
    const first = ideas(x, winter, 'dinner', new Date(2026, 11, 28, 18)).slice(0, 20);
    expect(first.filter((i) => offSeason(x, i.recipe!, winter).length)).toEqual([]);
    const riz = STAPLES.find((i) => i.name === 'Riz')!;
    const list = stockUp({ ...x, pantry: [{ id: 'r', foodId: riz.food.id, name: 'Riz', pack: 1000, min: 0, grams: 4000, since: winter }] }, winter);
    expect(list.length).toBeGreaterThan(10);
    expect(list.map((i) => i.name).filter((n) => ['Tomates', 'Concombre', 'Salade'].includes(n))).toEqual([]);
  });
});

describe('aliments écartés', () => {
  const day = '2026-12-28';
  const morning = new Date(2026, 11, 28, 8);
  const base: AppState = { ...initialState(), profile: p, weights: { [day]: 75 }, pantry: STAPLES.filter((s) => ['Riz', 'Pâtes', 'Œufs'].includes(s.name)).map((s) => ({ id: s.food.id, foodId: s.food.id, name: s.name, pack: s.pack, min: 0, grams: s.pack * 4, since: day })) };
  const id = (name: string) => STAPLES.find((s) => s.name === name)!.food.id;
  const no = setAvoid(base, id('Champignons'), true);
  const has = (r: { recipe?: { ingredients: Entry[] } }) => !!r.recipe?.ingredients.some((i) => /champignon/i.test(i.name));

  it('ne propose plus ses recettes, ni dans les idées ni dans les courses', () => {
    expect(ideas(base, day, 'dinner', morning).some(has)).toBe(true);
    expect(ideas(no, day, 'dinner', morning).some(has)).toBe(false);
    expect(stockUp(base, day).map((s) => s.name)).toContain('Champignons');
    const list = stockUp(no, day);
    expect(list.length).toBeGreaterThan(10);
    expect(list.map((s) => s.name)).not.toContain('Champignons');
    expect(list.flatMap((s) => s.dishes).filter((d) => has({ recipe: RECIPES.find((r) => r.name === d) }))).toEqual([]);
  });
  it('les laisse en fin de liste dans les menus', () => {
    const all = choices(no, '2026-12-29', 'dinner', morning);
    const first = all.findIndex(has);
    expect(first).toBeGreaterThan(0);
    expect(all.slice(first).every(has)).toBe(true);
  });
  it('reconnaît toutes les fiches d’un aliment, sans confondre pommes et pommes de terre', () => {
    const x = avoids(setAvoid(base, id('Œufs'), true));
    expect([x('oeuf-dur'), x(id('Riz'))]).toEqual([true, false]);
    expect(avoids(setAvoid(base, id('Pommes'), true))(id('Pommes de terre'))).toBe(false);
  });
  it('garde ses propres recettes, se remet et se relit', () => {
    const mine = { ...RECIPES.find((r) => has({ recipe: r }) && !r.breakfast && !r.snack && !r.starter)!, id: 'moi', custom: true as const };
    expect(ideas({ ...no, recipes: [mine] }, day, 'dinner', morning).some((i) => i.id === 'moi')).toBe(true);
    expect(setAvoid(no, id('Champignons'), false).avoid).toEqual([]);
    expect(parseState(JSON.parse(JSON.stringify(no)))!.avoid).toEqual(no.avoid);
    const { avoid: _, ...old } = no;
    expect(parseState(JSON.parse(JSON.stringify(old)))!.avoid).toEqual([]);
  });
  it('liste chaque ingrédient une seule fois', () => {
    const all = avoidable(base);
    expect(new Set(all.map((a) => a.name)).size).toBe(all.length);
  });
});

describe('gamelle du lendemain', () => {
  const tonight = new Date(2026, 11, 28, 20);
  const tomorrow = '2026-12-29';
  const s: AppState = { ...initialState(), profile: p, weights: { '2026-12-28': 75 } };
  const noted = (x: AppState, ...items: Entry[]): AppState => ({ ...x, days: { ...x.days, [tomorrow]: { ...emptyDay(), meals: { ...emptyDay().meals, lunch: items } } } });
  const light = noted(s, recipeEntry(RECIPES.find((r) => r.id === 'recette-wrap-cesar')!, 1, 'w'));
  const kcal = (f: { kcal: number; portion: number }) => (f.kcal * f.portion) / 100;

  it('propose la veille au soir des gamelles proches des calories du déjeuner', () => {
    const aim = mealAim(s, tomorrow, 'lunch', tonight).kcal;
    expect(aim).toBeCloseTo((dayTarget(s, tomorrow, 2026).kcal * s.mealShares.lunch) / 100);
    const list = pantryIdeas(s, tomorrow, 'lunch', tonight).others.slice(0, 3);
    expect(list).toHaveLength(3);
    for (const i of list) { expect(boxOf(i.recipe!)).toBeTruthy(); expect(Math.abs(i.kcal - aim) / aim).toBeLessThan(0.25); }
  });
  it('compose entrée, plat et dessert selon les calories et les légumes', () => {
    for (const day of [tomorrow, '2027-03-10', '2027-07-14', '2027-10-13']) {
      const c = coursesFor(s, day, 'lunch', tonight);
      const m = compose(c);
      expect(Math.abs(m.kcal - c.aim.kcal) / c.aim.kcal, day).toBeLessThan(0.12);
      expect(m.greens, day).toBeGreaterThanOrEqual(GREENS);
      expect(m.starter && m.main && m.dessert, day).toBeTruthy();
      for (const x of [m.starter!, m.main!]) if (x.recipe) expect(boxOf(x.recipe), x.name).toBeTruthy();
    }
  });
  it('prend les yaourts des réserves, sous leur nom', () => {
    const yaourts = STAPLES.find((x) => x.name === 'Yaourts')!;
    const has = (grams: number): AppState => ({ ...s, pantry: [{ id: 'y', foodId: yaourts.food.id, name: 'Yaourts brassés', pack: 125, min: 0, grams, since: tomorrow }] });
    expect(compose(coursesFor(has(500), tomorrow, 'lunch', tonight)).dessert).toMatchObject({ name: 'Yaourts brassés', missing: [] });
    expect(coursesFor(has(0), tomorrow, 'lunch', tonight).dessert.map((d) => d.name)).not.toContain('Yaourts brassés');
  });
  it('garde ce qui est choisi, change le reste et sait se passer d’une partie', () => {
    const c = coursesFor(s, tomorrow, 'lunch', tonight);
    const first = compose(c);
    const next = compose(c, { main: first.main!.id, starter: first.starter!.id }, new Set([first.dessert!.id]), 'dessert');
    expect([next.main!.id, next.starter!.id]).toEqual([first.main!.id, first.starter!.id]);
    expect(next.dessert!.id).not.toBe(first.dessert!.id);
    expect(compose(c, { starter: null }).starter).toBeNull();
    const no = coursesFor(setAvoid(s, first.dessert!.id, true), tomorrow, 'lunch', tonight);
    expect(no.dessert.map((d) => d.id)).not.toContain(first.dessert!.id);
  });
  it('compte les fruits et légumes, pas les pommes de terre ni les légumes secs', () => {
    const g = (code: string) => greensOf(s, [{ id: 'x', foodId: FOODS.find((f) => f.code === code)!.id, name: '', grams: 100, per100: { kcal: 0, protein: 0, carbs: 0, fat: 0 } }]);
    expect(['20009', '20584', '13039', '20057'].map(g)).toEqual([100, 100, 100, 100]);
    expect(['4008', '20532', '20904', '20066', '13032', '13046'].map(g)).toEqual([0, 0, 0, 0, 0, 0]);
  });
  it('complète un déjeuner trop léger, sans dépasser ni répéter', () => {
    expect(complements(s, tomorrow, 'lunch', tonight)).toEqual([]);
    let x = light;
    for (let n = 0; n < 6; n++) {
      const [f] = complements(x, tomorrow, 'lunch', tonight);
      if (!f) break;
      expect(kcal(f)).toBeLessThanOrEqual(mealAim(x, tomorrow, 'lunch', tonight).kcal * 1.15);
      const { lunch } = x.days[tomorrow].meals;
      expect(lunch.some((e) => e.foodId === f.id)).toBe(false);
      x = noted(x, ...lunch, { id: f.id, foodId: f.id, name: f.name, grams: f.portion, per100: { kcal: f.kcal, protein: f.protein, carbs: f.carbs, fat: f.fat } });
    }
    expect(x.days[tomorrow].meals.lunch.length).toBeGreaterThan(1);
    expect(mealAim(x, tomorrow, 'lunch', tonight).kcal).toBeLessThan(mealAim(light, tomorrow, 'lunch', tonight).kcal / 2);
  });
  it('respecte la saison et les aliments écartés', () => {
    const ids = (y: AppState) => complements(y, tomorrow, 'lunch', tonight).map((f) => f.id);
    expect(ids(light).length).toBeGreaterThanOrEqual(3);
    for (const id of ids(light)) expect(ids(setAvoid(light, id, true))).not.toContain(id);
    expect(ids(light).filter((id) => ['fraises', 'peche', 'abricot'].includes(id))).toEqual([]);
  });
});

describe('styles de cuisine et gamelles', () => {
  const monday = '2026-12-28';
  const s: AppState = { ...initialState(), profile: p, weights: { [monday]: 75 } };
  const at = (date: string) => { const [y, m, d] = date.split('-').map(Number); return new Date(y, m - 1, d, 8); };
  const lunch = (x: AppState, date = monday) => ideas(x, date, 'lunch', at(date)).map((i) => i.recipe!);

  it('ne classe que des recettes qui existent, une seule fois', () => {
    for (const list of [CUISINE_IDS, BOX_IDS]) {
      const ids = list.map(([id]) => id);
      expect(ids.filter((id) => !RECIPES.some((r) => r.id === `recette-${id}`))).toEqual([]);
      expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    }
  });
  it('a de quoi choisir dans chaque style, à table et en gamelle', () => {
    for (const { id } of CUISINES) {
      const list = RECIPES.filter((r) => matchesFilter(r, id) && matchesFilter(r, 'main'));
      expect(list.length, id).toBeGreaterThanOrEqual(10);
      expect(list.filter((r) => matchesFilter(r, 'box')).length, id).toBeGreaterThanOrEqual(7);
    }
  });
  it('varie les styles dans les premières idées', () => {
    for (const date of [monday, '2026-12-29', '2027-01-02']) {
      expect(new Set(lunch(s, date).slice(0, 5).map(cuisineOf)).size, date).toBeGreaterThanOrEqual(3);
    }
    const items = [['a', 0, 'french'], ['b', 0.05, 'french'], ['c', 0.1, 'italian'], ['d', 5, 'japanese']].map(([item, score, cuisine]) => ({ item, score, cuisine }) as { item: string; score: number; cuisine: 'french' });
    expect(alternate(items)).toEqual(['a', 'c', 'b', 'd']);
  });
  it('ne met ni soupe ni velouté dans une gamelle', () => {
    expect(RECIPES.filter((r) => boxOf(r) && (r.soup || /velouté|soupe|potage|gaspacho|pot-au-feu/i.test(r.name))).map((r) => r.name)).toEqual([]);
    const now = new Date(2026, 11, 28, 20);
    const { starter, main } = coursesFor(s, '2026-12-29', 'lunch', now);
    expect([...starter, ...main].filter((c) => c.recipe?.soup)).toEqual([]);
    // Le week-end, à la maison, on peut.
    expect(coursesFor(s, '2027-01-02', 'lunch', now).starter.some((c) => c.recipe?.soup)).toBe(true);
  });
  it('ne propose le midi en semaine que ce qui s’emporte, sauf choix contraire', () => {
    expect(lunch(s).length).toBeGreaterThan(20);
    expect(lunch(s).every((r) => boxOf(r))).toBe(true);
    expect(lunch({ ...s, lunchbox: false }).every((r) => boxOf(r))).toBe(false);
    expect([boxedLunch(s, '2027-01-02', 'lunch'), boxedLunch(s, monday, 'dinner')]).toEqual([false, false]);
    expect(parseState(JSON.parse(JSON.stringify({ ...s, lunchbox: false })))!.lunchbox).toBe(false);
  });
  it('trouve de quoi manger sur le pouce', () => {
    const names = RECIPES.filter((r) => matchesFilter(r, 'hand')).map((r) => r.name);
    expect(names).toEqual(expect.arrayContaining(['Nems au poulet, cuits au four', 'Onigiris au thon', 'Wraps au poulet façon César', 'Galettes de lentilles corail et sauce au yaourt', 'Empanadas au bœuf, au four']));
    expect(names).not.toContain('Galettes de sarrasin au poulet et aux champignons');
    expect(ideas(s, monday, 'lunch', at(monday), 'hand').length).toBeGreaterThan(10);
  });
  it('filtre les idées par style', () => {
    const list = ideas(s, monday, 'dinner', at(monday), 'japanese');
    expect(list.length).toBeGreaterThan(5);
    expect(list.every((i) => cuisineOf(i.recipe!) === 'japanese')).toBe(true);
  });
});

describe('produits scannés en réserve', () => {
  const key = '2026-12-25';
  const off = (tags: string[], more: object = {}) => ({ status: 1, product: { product_name: 'Produit', categories_tags: tags.map((x) => `en:${x}`), nutriments: { 'energy-kcal_100g': 350, proteins_100g: 12, carbohydrates_100g: 70, fat_100g: 1 }, ...more } });
  const read = (tags: string[], more?: object) => { const r = parseProduct(off(tags, more), '8076800195057'); return r.kind === 'found' ? r.food : null; };
  const scan = (id: string, as: string | undefined, grams: number): StockItem => ({ id, foodId: `off-${id}`, name: id, grams, pack: 500, min: 0, since: key, ...(as && { as }) });
  const base = (...pantry: StockItem[]): AppState => ({ ...initialState(), profile: p, pantry });
  const eat = (s: AppState, foodId: string, grams: number) => {
    const day = s.days[key] ?? emptyDay();
    return followJournal(s, { ...s, days: { ...s.days, [key]: { ...day, meals: { ...day.meals, lunch: [...day.meals.lunch, { ...e(100), foodId, grams }] } } } });
  };
  it('lit le poids du paquet et l’aliment courant', () => {
    expect(read(['pastas', 'dry-pastas', 'penne'], { product_quantity: 500 })).toMatchObject({ pack: 500, like: 'ciqual-9810' });
    expect(read(['canned-tunas'], { product_quantity: '200', drained_weight: '140 g' })).toMatchObject({ pack: 140, like: 'thon-en-conserve-au-naturel' });
    expect(read(['canned-tunas'], { product_quantity: 160, quantity: '160g (120g net égoutté)' })?.pack).toBe(120);
    expect(read(['canned-tunas'], { product_quantity: 400, quantity: '400 g, poids net égoutté : 265 g' })?.pack).toBe(265);
    expect(read(['chicken-eggs'], { quantity: '6 œufs' })).toMatchObject({ pack: 330, like: findFood(initialState(), 'ciqual-22000')!.id });
    expect(read(['spreads'], { categories_properties: { 'ciqual_food_code:en': '31032' } })?.like).toBe('pate-a-tartiner');
    expect(read(['chicken-breasts', 'breaded-chicken-breasts'])?.like).toBeUndefined();
    expect(read([], { product_quantity: 'abc', categories_tags: 'x' })).not.toHaveProperty('pack');
  });
  it('relie chaque catégorie connue à un aliment utilisé dans une recette', () => {
    for (const tag of LIKE.keys()) {
      const id = likeOf([tag], '');
      expect(id, tag).toBeTruthy();
      expect(recipesWith(initialState(), id!), tag).toBeGreaterThan(0);
    }
  });
  it('sert aux recettes, sauf sans association', () => {
    const pasta = [{ foodId: 'ciqual-9810', name: 'Pâtes', grams: 300 }];
    expect(stockCheck(base(scan('a', 'ciqual-9810', 500)))(pasta).missing).toEqual([]);
    expect(stockCheck(base(scan('a', undefined, 500)))(pasta).missing).toEqual(['Pâtes']);
    // deux marques s'additionnent
    expect(stockCheck(base(scan('a', 'ciqual-9810', 200), scan('b', 'ciqual-9810', 200)))(pasta).missing).toEqual([]);
    expect(stockCheck(base(scan('a', 'ciqual-9810', 100), scan('b', 'ciqual-9810', 100)))(pasta).missing).toEqual(['Pâtes']);
  });
  it('finit un paquet avant l’autre, et rend tout si on retire le repas', () => {
    const s = base(scan('a', 'ciqual-9810', 200), scan('b', 'ciqual-9810', 500));
    const after = eat(s, 'ciqual-9810', 300);
    expect(after.pantry.map((x) => x.grams)).toEqual([0, 400]);
    const back = followJournal(after, { ...after, days: {} });
    expect(back.pantry.reduce((n, x) => n + x.grams, 0)).toBe(700);
    // le produit exact d'abord
    expect(eat(s, 'off-b', 100).pantry.map((x) => x.grams)).toEqual([200, 400]);
    // noté cuit, compté en sec ; et l'inverse pour un riz déjà cuit
    expect(eat(s, 'pates-cuites', 100).pantry[0].grams).toBeGreaterThan(130);
    expect(eat(base(scan('r', 'riz-blanc-cuit', 500)), 'ciqual-9119', 100).pantry[0].grams).toBeLessThan(300);
  });
  it('ne redemande pas ce que deux paquets couvrent', () => {
    const r = RECIPES.find((x) => x.ingredients.some((i) => i.foodId === 'ciqual-9810'))!;
    const s = plan(base(scan('a', 'ciqual-9810', 1), scan('b', 'ciqual-9810', 5000)), key, 'dinner', { id: r.id, name: r.name, kcal: 0, protein: 0, servings: 1, recipe: r }, 1, 'k', key);
    expect(shoppingList(s, key).some((l) => l.id === 'ciqual-9810')).toBe(false);
    expect(restock(s, key).map((x) => x.item.id)).toEqual(['a']);
    expect(restock({ ...s, pantry: [scan('b', 'ciqual-9810', 5000)] }, key)).toEqual([]);
    const f = read(['pastas'], { product_quantity: 500 })!;
    const saved = { ...s, customFoods: [f] };
    expect(parseState(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
  });
});

describe('repas selon les réserves', () => {
  const key = '2026-12-25';
  const now = new Date(2026, 11, 25, 11);
  const stock = (foodId: string, grams: number): StockItem => ({ id: foodId, foodId, name: foodId, grams, pack: 100, min: 0, since: key });
  const base = (...pantry: StockItem[]): AppState => ({ ...initialState(), profile: p, weights: { [key]: 75 }, pantry });
  const full = () => base(...STAPLES.map((s) => stock(s.food.id, 2000)));
  it('ne change rien sans réserves', () => {
    expect(pantryIdeas(base(), key, 'lunch', now)).toEqual({ ready: [], others: ideas(base(), key, 'lunch', now) });
  });
  it('propose d’abord ce qui demande le moins d’achats quand la réserve est maigre', () => {
    const { ready, others } = pantryIdeas(base(stock('ciqual-9810', 500)), key, 'lunch', now);
    expect(ready.length).toBeLessThan(ENOUGH);
    expect(others.length).toBeGreaterThan(20);
    // Blanches ou complètes : le paquet en réserve sert pour les deux.
    expect(others[0].recipe!.ingredients.some((i) => /pâtes/i.test(i.name) && !others[0].missing!.includes(i.name))).toBe(true);
    expect(others.every((i) => i.missing!.length)).toBe(true);
  });
  it('ne propose que des plats réalisables dès que la réserve suffit', () => {
    for (const meal of ['breakfast', 'lunch', 'dinner', 'snacks'] as const) {
      const s = full();
      const { ready, others } = pantryIdeas(s, key, meal, now);
      expect(ready.length).toBeGreaterThanOrEqual(ENOUGH);
      expect(others).toEqual([]);
      // Noter le plat baisse bien les réserves, sans passer sous zéro.
      for (const i of ready) {
        const day = emptyDay();
        day.meals[meal] = i.entries;
        const after = followJournal(s, { ...s, days: { [key]: day } });
        expect(after.pantry.every((x) => x.grams >= 0), i.name).toBe(true);
        expect(after.pantry, i.name).not.toEqual(s.pantry);
      }
    }
  });
  it('vérifie les quantités, pour le nombre de personnes', () => {
    const pasta = [{ foodId: 'ciqual-9810', name: 'Pâtes sèches', grams: 100 }];
    expect(stockCheck(base(stock('ciqual-9810', 100)))(pasta).missing).toEqual([]);
    expect(stockCheck(base(stock('ciqual-9810', 95)))(pasta).missing).toEqual([]);
    expect(stockCheck(base(stock('ciqual-9810', 50)))(pasta).missing).toEqual(['Pâtes sèches']);
    expect(stockCheck(base(stock('ciqual-9810', 150)))([...pasta, ...pasta]).missing).toEqual(['Pâtes sèches']);
    const s = base(...STAPLES.map((x) => stock(x.food.id, 300)));
    const many = { ...s, shopping: { ...s.shopping, people: 8 } };
    expect(pantryIdeas(many, key, 'lunch', now).ready.length).toBeLessThan(pantryIdeas(s, key, 'lunch', now).ready.length);
  });
  it('suppose huile et épices au placard, sauf si elles sont suivies et finies', () => {
    const oil = [{ foodId: 'huile-d-olive', name: 'Huile d’olive', grams: 10 }, { foodId: 'ciqual-11042', name: 'Cumin', grams: 2 }];
    expect(stockCheck(base())(oil).missing).toEqual([]);
    expect(stockCheck(base(stock('huile-d-olive', 0)))(oil).missing).toEqual(['Huile d’olive']);
    expect(stockCheck(base())([{ foodId: 'pesto', name: 'Pesto', grams: 20 }, { foodId: 'ciqual-11000', name: 'Ail', grams: 4 }]).missing).toEqual(['Pesto', 'Ail']);
  });
  it('reconnaît un même produit sous une autre fiche', () => {
    const check = stockCheck(base(stock('citron', 120), stock('ciqual-20238', 200), stock('lait-entier', 500)));
    expect(check([{ foodId: 'ciqual-2007', name: 'Jus de citron', grams: 30 }, { foodId: 'oignon', name: 'Oignon', grams: 100 }, { foodId: 'lait-demi-ecreme', name: 'Lait', grams: 200 }]).missing).toEqual([]);
  });
  it('ne croit pas complet un repas enregistré dont la recette a disparu', () => {
    const saved = { id: 'm', name: 'Perdu', meal: 'lunch' as const, entries: [{ ...e(600), foodId: 'ma-recette-x', name: 'Disparue', unit: 'serving' as const }] };
    expect(pantryIdeas({ ...full(), savedMeals: [saved] }, key, 'lunch', now).ready.some((i) => i.id === 'm')).toBe(false);
  });
  it('a des produits courants tous reconnus et rangeables', () => {
    for (const s of STAPLES) expect(s.food && storable(s.food), s.name).toBe(true);
    expect(new Set(STAPLES.map((s) => s.food.id)).size).toBe(STAPLES.length);
  });
});

describe('que manger', () => {
  const key = '2026-12-25';
  const now = new Date(2026, 11, 25, 18);
  const state = (lunchKcal = 900, protein = 40) => {
    const day = emptyDay();
    day.meals.lunch.push({ ...e(lunchKcal), per100: { kcal: lunchKcal, protein, carbs: 0, fat: 0 } });
    return { ...initialState(), profile: p, weights: { [key]: 75 }, proteinPerKg: 1.6, days: { [key]: day } as Record<string, typeof day> };
  };
  it('donne au dîner sa part de ce qui reste', () => {
    const s = state();
    const left = currentTarget(s, 2026).kcal - 900;
    const goal = Math.min(left * 0.75, currentTarget(s, 2026).kcal * 0.45);
    expect(mealAim(s, key, 'dinner', now).kcal).toBeCloseTo(goal);
    expect(mealAim(s, key, 'dinner', now).protein).toBeCloseTo((80 * 2) / 3);
    // un aliment déjà posé au dîner est déduit
    s.days[key].meals.dinner.push(e(200));
    expect(mealAim(s, key, 'dinner', now).kcal).toBeCloseTo(goal - 200);
  });
  it('propose des plats qui rentrent dans le budget, sans petit-déjeuner', () => {
    const s = state();
    const aim = mealAim(s, key, 'dinner', now);
    const list = ideas(s, key, 'dinner', now);
    expect(list.length).toBeGreaterThan(5);
    for (const i of list) {
      expect(i.kcal, i.name).toBeLessThanOrEqual(aim.kcal * 1.15);
      expect(i.recipe?.breakfast, i.name).toBeFalsy();
      expect(total(i.entries).kcal).toBeCloseTo(i.kcal);
    }
    expect(list[0].protein).toBeGreaterThan(aim.protein * 0.7);
    expect(ideas(s, key, 'breakfast', now).every((i) => i.recipe?.breakfast)).toBe(true);
    expect(ideas(s, key, 'dinner', now, 'vegetarian').every((i) => i.recipe?.vegetarian)).toBe(true);
    expect(ideas(s, key, 'dinner', now, 'quick').every((i) => i.recipe!.minutes <= 20)).toBe(true);
  });
  it('fait passer après ce qui vient d’être mangé', () => {
    const s = state();
    const [first] = ideas(s, key, 'dinner', now);
    s.days['2026-12-24'] = emptyDay();
    s.days['2026-12-24'].meals.dinner = first.entries;
    expect(ideas(s, key, 'dinner', now)[0].id).not.toBe(first.id);
  });
  it('inclut les repas enregistrés du même genre', () => {
    const s = state();
    const make = (id: string, meal: 'lunch' | 'breakfast') => ({ id, name: id, meal, entries: [{ ...e(800), per100: { kcal: 800, protein: 50, carbs: 0, fat: 0 } }] });
    const list = ideas({ ...s, savedMeals: [make('midi', 'lunch'), make('matin', 'breakfast')] }, key, 'dinner', now).map((i) => i.id);
    expect(list).toContain('midi');
    expect(list).not.toContain('matin');
  });
  it('propose du léger quand le budget est atteint', () => {
    const list = ideas(state(2600), key, 'dinner', now);
    expect(list.length).toBeGreaterThan(2);
    expect(list.every((i) => i.kcal <= 350)).toBe(true);
    expect(list[0].kcal).toBeLessThanOrEqual(list[1].kcal);
  });
  it('complète avec des aliments riches en protéines', () => {
    const foods = proteinFoods(state(), { kcal: 500, protein: 40 }, 'dinner');
    expect(foods).toHaveLength(4);
    for (const f of foods) expect((f.protein * f.portion) / 100).toBeGreaterThanOrEqual(5);
    const s = state();
    s.days['2026-12-20'] = emptyDay();
    s.days['2026-12-20'].meals.lunch.push({ ...e(100), foodId: 'tofu-nature' });
    expect(proteinFoods(s, { kcal: 500, protein: 40 }, 'dinner')[0].id).toBe('tofu-nature');
    expect(proteinFoods(state(), { kcal: 300, protein: 20 }, 'snacks').length).toBeGreaterThan(1);
    expect(proteinFoods(state(), { kcal: 500, protein: 5 }, 'dinner')).toEqual([]);
  });
});

describe('repas enregistrés', () => {
  const a = { ...e(100), id: 'a' };
  const b = { ...e(200, 50), id: 'b', foodId: 'pain', name: 'Pain, complet' };
  const meal = (id: string, name: string, at: 'breakfast' | 'dinner' = 'breakfast') => ({ id, name, meal: at, entries: [a, b] });
  it('remplace le repas du même nom, sans tenir compte des accents ni des majuscules', () => {
    let s = saveMeal(initialState(), meal('1', 'Matin pressé'));
    s = saveMeal(s, { ...meal('2', 'matin PRESSE'), entries: [a] });
    expect(s.savedMeals).toEqual([{ ...meal('1', 'matin PRESSE'), entries: [a] }]);
    expect(saveMeal(s, meal('3', 'Autre')).savedMeals).toHaveLength(2);
  });
  it('montre d’abord les repas du même moment et cherche par nom', () => {
    const s = [meal('1', 'Zeste'), meal('2', 'Pâtes', 'dinner'), meal('3', 'Avoine')].reduce(saveMeal, initialState());
    expect(savedFor(s, 'breakfast').map((m) => m.id)).toEqual(['3', '1', '2']);
    expect(savedFor(s, 'dinner')[0].id).toBe('2');
    expect(savedFor(s, 'breakfast', 'pates').map((m) => m.id)).toEqual(['2']);
  });
  it('reconnaît un repas déjà noté, une seule fois par aliment', () => {
    const m = meal('1', 'x');
    expect(matching([{ ...b, id: '8' }, { ...a, id: '9' }], m)).toEqual(['9', '8']);
    expect(matching([a], m)).toBeNull();
    expect(matching([a, { ...b, grams: 60 }], m)).toBeNull();
    expect(matching([a], { ...m, entries: [a, a] })).toBeNull();
  });
  it('propose un nom et survit à une sauvegarde', () => {
    expect(suggestName([a, b])).toBe('Pomme et Pain');
    const s = saveMeal(initialState(), meal('1', 'x'));
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
    const { savedMeals: _, ...old } = initialState();
    expect(parseState(old)?.savedMeals).toEqual([]);
  });
});

describe('objectif ajusté', () => {
  const today = '2026-12-25';
  /** Poids simulé d'une personne dont on connaît le vrai besoin, avec des variations quotidiennes. */
  const live = ({ need = 2500, eat = 2500, days = 30, noise = 0.4, exercise = 0, skip = (_: number): boolean => false } = {}) => {
    const s = { ...initialState(), profile: p };
    let kg = 75;
    for (let i = days; i >= 0; i--) {
      const key = addDays(today, -i);
      s.weights[key] = Math.round((kg + noise * Math.sin(i * 2.4)) * 10) / 10;
      kg += (eat - need - exercise) / 7700;
      if (i === 0 || skip(i)) continue;
      s.days[key] = emptyDay();
      s.days[key].meals.lunch.push(e(eat));
      if (exercise) s.days[key].exercises.push({ id: 'x', sport: 'musculation', name: 'Musculation', level: 'medium', minutes: 60, kcal: exercise });
    }
    return s;
  };
  const ready = (s: ReturnType<typeof live>) => {
    const a = adjustment(s, today, 2026);
    if (a.status !== 'ready') throw new Error(a.status);
    return a;
  };
  it('retrouve le vrai besoin, que le poids monte, baisse ou reste stable', () => {
    for (const eat of [2100, 2500, 2900]) {
      const a = ready(live({ eat }));
      expect(Math.abs(a.measure.need - 2500), `mange ${eat}`).toBeLessThan(a.measure.margin);
    }
  });
  it('ne compte pas les séances dans le besoin de base', () => {
    const a = ready(live({ eat: 2800, exercise: 300 }));
    expect(Math.abs(a.measure.need - 2500)).toBeLessThan(a.measure.margin);
  });
  it('propose seulement un écart net, puis se tait une fois accepté', () => {
    const formula = computeTarget(p, 75, 2026).kcal;
    expect(ready(live({ need: formula, eat: formula })).change).toBe(false);
    const s = live({ need: 2900, eat: 2900 });
    const a = ready(s);
    expect(a.change).toBe(true);
    expect(shouldNotify(s, a, today)).toBe(true);
    expect(shouldNotify({ ...s, needLater: '2026-12-20' }, a, today)).toBe(false);
    expect(shouldNotify({ ...s, needLater: '2026-12-01' }, a, today)).toBe(true);
    const after = { ...s, need: Math.round(a.measure.need) };
    expect(ready(after).change).toBe(false);
    expect(dayTarget(after, today, 2026).kcal).toBe(a.target);
    expect(parseState(JSON.parse(JSON.stringify(after)))).toEqual(after);
  });
  it('garde le déficit prévu et son plancher', () => {
    const s = live({ need: 2500, eat: 2500 });
    expect(ready({ ...s, profile: { ...p, goal: 'lose' } }).target).toBe(ready(s).target - 400);
    expect(computeTarget({ ...p, goal: 'lose' }, 75, 2026, 1600).kcal).toBe(1500);
  });
  it('attend assez de repas et de pesées', () => {
    expect(adjustment(initialState(), today, 2026)).toEqual({ status: 'waiting', days: 0, weighings: 0 });
    expect(adjustment(live({ days: 10 }), today, 2026).status).toBe('waiting');
    expect(adjustment(live({ skip: (i) => i % 2 === 0 }), today, 2026).status).toBe('waiting');
  });
  it('utilise la période récente si le début est mal rempli', () => {
    const a = ready(live({ days: 35, skip: (i) => i > 24 }));
    expect(a.measure.days).toBeLessThanOrEqual(33);
    expect(Math.abs(a.measure.need - 2500)).toBeLessThan(a.measure.margin);
  });
  it('ne conclut pas sur des pesées trop variables ou des repas oubliés', () => {
    expect(adjustment(live({ noise: 2.5 }), today, 2026).status).toBe('noisy');
    const s = live({ need: 2500, eat: 2500 });
    for (const d of Object.values(s.days)) d.meals.lunch = [e(1300)];
    expect(adjustment(s, today, 2026).status).toBe('odd');
  });
  it('écarte une journée notée à moitié', () => {
    const s = live();
    s.days['2026-12-15'].meals.lunch = [e(300)];
    expect(ready(s).measure.eaten).toBe(2500);
  });
});

describe('codes-barres', () => {
  const ok = { status: 1, product: { product_name: 'Pâte', product_name_fr: 'Nutella', brands: 'Ferrero, Nutella', serving_quantity: '15', nutriments: { 'energy-kcal_100g': 539, proteins_100g: 6.3, carbohydrates_100g: 57.5, fat_100g: 30.9 } } };
  it('contrôle la clé', () => {
    expect(cleanBarcode('3017620422003')).toBe('3017620422003');
    expect(cleanBarcode('3 017620 422003')).toBe('3017620422003');
    expect(cleanBarcode('3017620422004')).toBeNull();
    expect(cleanBarcode('96385074')).toBe('96385074');
    expect(cleanBarcode('036000291452')).toBe('0036000291452');
    for (const bad of ['', 'abc', '123', '0000000000000']) expect(cleanBarcode(bad)).toBeNull();
  });
  it('lit un produit complet et le garde dans la sauvegarde', () => {
    const r = parseProduct(ok, '3017620422003');
    expect(r).toMatchObject({ kind: 'found', food: { name: 'Nutella, Ferrero', kcal: 539, protein: 6.3, carbs: 57.5, fat: 30.9, portion: 15, barcode: '3017620422003' } });
    const s = initialState();
    if (r.kind === 'found') s.customFoods.push(r.food);
    expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it('convertit les kJ et signale les fiches incomplètes ou aberrantes', () => {
    const change = (n: object) => parseProduct({ status: 1, product: { ...ok.product, nutriments: { ...ok.product.nutriments, ...n } } }, '1');
    expect(change({ 'energy-kcal_100g': undefined, 'energy-kj_100g': 418.4 })).toMatchObject({ kind: 'found', food: { kcal: 100 } });
    expect(change({ fat_100g: undefined })).toMatchObject({ kind: 'partial', draft: { name: 'Nutella, Ferrero', kcal: 539 } });
    expect(change({ carbohydrates_100g: 90 }).kind).toBe('partial');
    expect(change({ 'energy-kcal_100g': -5 }).kind).toBe('partial');
    expect(parseProduct({ status: 0 }, '1').kind).toBe('missing');
    expect(parseProduct(null, '1').kind).toBe('missing');
  });
});

describe('recettes', () => {
  it('a un catalogue complet et plausible', () => {
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
    for (const r of RECIPES) {
      const n = perServing(r);
      expect(r.steps.length, r.name).toBeGreaterThan(1);
      expect(r.colors, r.name).toHaveLength(5);
      expect(n.kcal, r.name).toBeGreaterThan(r.starter ? 60 : r.snack || r.dessert ? 90 : 120);
      expect(n.kcal, r.name).toBeLessThan(850);
    }
  });
  it('ne classe pas de viande ni de poisson en végétarien', () => {
    const meat = /poulet|bœuf|dinde|saumon|cabillaud|thon|crevette|jambon|lardon|parmesan|pesto|gorgonzola|comté|sardine|maquereau|truite|merlu|porc|steak/i; // parmesan, pesto, gorgonzola et comté : présure animale
    for (const r of RECIPES.filter((x) => matchesFilter(x, 'vegetarian')))
      expect(r.ingredients.filter((i) => meat.test(i.name)), r.name).toEqual([]);
  });
  it('sépare les recettes du matin de celles du midi et du soir', () => {
    const names = (f: 'breakfast' | 'lunch' | 'main' | 'starter' | 'snack' | 'dessert' | 'soup' | 'salad' | 'fish' | 'meat' | 'pasta' | 'rice' | 'pizza' | 'sandwich') => RECIPES.filter((r) => matchesFilter(r, f)).map((r) => r.name);
    expect(names('breakfast').length + names('main').length + names('starter').length + names('snack').length + names('dessert').length).toBe(RECIPES.length);
    const at = (m: 'breakfast' | 'dinner' | 'snacks') => ideas({ ...initialState(), profile: p }, '2026-12-25', m, new Date(2026, 11, 25, 8)).map((i) => i.recipe!);
    expect(at('snacks').slice(0, 5).some((r) => r.snack)).toBe(true);
    expect([...at('breakfast'), ...at('dinner')].some((r) => r.snack || r.dessert || r.starter)).toBe(false);
    expect([...names('main'), ...names('starter')]).toEqual(expect.arrayContaining([...names('lunch'), ...names('soup'), ...names('salad')]));
    expect(names('salad')).toContain('Salade César légère');
    for (const f of ['starter', 'snack', 'dessert', 'breakfast'] as const) expect(names(f).length, f).toBeGreaterThan(25);
    const sea = /saumon|thon|cabillaud|lieu|merlu|truite|sardine|maquereau|dorade|crevette|moules|calamar|saint-jacques|crabe|hareng|lotte|surimi/i;
    expect(names('fish')).toEqual(RECIPES.filter((r) => r.ingredients.some((i) => sea.test(i.name))).map((r) => r.name));
    const land = /poulet|dinde|bœuf|rumsteck|porc|jambon|lardon|saucisse|veau|agneau|lapin|canard|chorizo|rosbif|magret/i;
    expect(names('meat')).toEqual(RECIPES.filter((r) => r.ingredients.some((i) => land.test(i.name))).map((r) => r.name));
    const noodles = /pâtes|nouilles|gnocchi|lasagnes|macaroni|spaghetti|linguine|penne|tagliatelle/i;
    expect(names('pasta')).toEqual(RECIPES.filter((r) => !r.soup && r.ingredients.some((i) => noodles.test(i.name))).map((r) => r.name));
    expect(names('rice')).toEqual(RECIPES.filter((r) => !r.soup && !r.dessert && r.ingredients.some((i) => /^riz /i.test(i.name))).map((r) => r.name));
    expect(names('pizza')).toEqual(RECIPES.filter((r) => /pizza/i.test(r.name)).map((r) => r.name));
    expect(names('sandwich')).toEqual(RECIPES.filter((r) => /sandwich|wrap|burger|bagel|croque|^pitas/i.test(r.name)).map((r) => r.name));
    expect(RECIPES.filter((r) => r.vegetarian && (r.fish || r.meat))).toEqual([]);
    expect(names('soup')).toContain('Minestrone aux haricots blancs');
    expect(names('lunch')).toContain('Salade de pâtes au thon');
    expect(names('main')).toContain('Shakshuka, œufs à la tomate');
    expect(names('main')).not.toContain('Pancakes à la banane');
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

it('n’a pas de fichiers qui s’importent en boucle', () => {
  // Une boucle peut passer les tests et donner un écran blanc une fois l'application construite.
  const files = import.meta.glob<string>('./*.ts', { query: '?raw', import: 'default', eager: true });
  const links = Object.fromEntries(Object.entries(files).filter(([f]) => !f.includes('.test.')).map(([f, code]) =>
    [f.slice(2, -3), [...code.matchAll(/^import (?!type )[^;]*? from '\.\/(\w+)'/gm)].map((m) => m[1])]));
  const loops: string[] = [];
  const walk = (name: string, path: string[]) => {
    if (path.includes(name)) loops.push([...path, name].join(' > '));
    else for (const next of links[name] ?? []) walk(next, [...path, name]);
  };
  Object.keys(links).forEach((name) => walk(name, []));
  expect(Object.keys(links).length).toBeGreaterThan(10);
  expect(loops).toEqual([]);
});
