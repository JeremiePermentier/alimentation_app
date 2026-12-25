import type { Extra, Food, Nutrients } from './types';

/** Un produit trouvé mais incomplet : sert à préremplir la fiche à compléter. */
export interface Draft extends Partial<Nutrients>, Extra {
  barcode: string;
  name: string;
  portion?: number;
}

export type Lookup = { kind: 'found'; food: Food } | { kind: 'partial'; draft: Draft } | { kind: 'missing' };

/** Code nettoyé (EAN-13, EAN-8 ou UPC-A ramené à 13 chiffres), ou null si la clé de contrôle est fausse. */
export function cleanBarcode(text: string): string | null {
  const code = text.replace(/[\s-]/g, '');
  if (!/^(\d{8}|\d{12}|\d{13})$/.test(code) || /^0+$/.test(code)) return null;
  const digits = [...code].map(Number);
  const check = digits.pop()!;
  const sum = digits.reverse().reduce((s, d, i) => s + d * (i % 2 ? 1 : 3), 0);
  if ((10 - (sum % 10)) % 10 !== check) return null;
  return code.length === 12 ? `0${code}` : code;
}

const obj = (v: unknown) => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});
function num(v: unknown, max: number, unit = 10): number | undefined {
  const n = typeof v === 'string' && v.trim() ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * unit) / unit : undefined;
}
const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

/** Lit une réponse d'Open Food Facts. Les fiches sont remplies par le public : tout est contrôlé. */
export function parseProduct(json: unknown, barcode: string): Lookup {
  const root = obj(json);
  if (root.status === 0 || !root.product) return { kind: 'missing' };
  const p = obj(root.product);
  const n = obj(p.nutriments);
  const brand = text(p.brands).split(',')[0].trim();
  const title = text(p.product_name_fr) || text(p.product_name);
  const name = (title && brand && !title.toLowerCase().includes(brand.toLowerCase()) ? `${title}, ${brand}` : title || brand).slice(0, 120);

  const kj = num(n['energy-kj_100g'] ?? n.energy_100g, 3800);
  const kcal = num(n['energy-kcal_100g'], 905) ?? (kj === undefined ? undefined : Math.round(kj / 4.184));
  const protein = num(n.proteins_100g, 100);
  const carbs = num(n.carbohydrates_100g, 100);
  const fat = num(n.fat_100g, 100);
  const extra: Extra = {};
  const fiber = num(n.fiber_100g, 100);
  const sugars = num(n.sugars_100g, 100);
  const salt = num(n.salt_100g, 100, 100);
  if (fiber !== undefined) extra.fiber = fiber;
  // Des sucres supérieurs aux glucides trahissent une erreur de saisie.
  if (sugars !== undefined && carbs !== undefined && sugars <= carbs + 0.5) extra.sugars = sugars;
  if (salt !== undefined) extra.salt = salt;
  const serving = num(p.serving_quantity, 2000);
  const portion = serving && serving >= 1 ? serving : undefined;

  const complete = name && kcal !== undefined && protein !== undefined && carbs !== undefined && fat !== undefined;
  if (complete && protein + carbs + fat <= 105) {
    return {
      kind: 'found',
      food: { id: `off-${barcode}`, barcode, name, kcal: Math.round(kcal), protein, carbs, fat, ...extra, portion: portion ?? 100, portionLabel: portion ? '1 portion' : 'portion', custom: true },
    };
  }
  return { kind: 'partial', draft: { barcode, name, kcal, protein, carbs, fat, ...extra, portion } };
}

const FIELDS = 'product_name,product_name_fr,brands,nutriments,serving_quantity';

export async function lookupProduct(barcode: string, signal: AbortSignal): Promise<Lookup> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=${FIELDS}`, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (res.status === 404) return { kind: 'missing' };
  if (!res.ok) throw new Error(`Open Food Facts : ${res.status}`);
  return parseProduct(await res.json(), barcode);
}
