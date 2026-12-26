import { FOODS } from './foods';
import type { Extra, Food, Nutrients } from './types';

/** Un produit trouvé mais incomplet : sert à préremplir la fiche à compléter. */
export interface Draft extends Partial<Nutrients>, Extra {
  barcode: string;
  name: string;
  portion?: number;
  pack?: number;
  like?: string;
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

/** Catégories d'Open Food Facts reconnues : aliment courant des recettes, puis catégories. La plus précise l'emporte. */
export const LIKE = new Map(`
9810 pastas dry-pastas durum-wheat-pasta
9821 egg-pastas noodles
9870 dried-wholemeal-pasta whole-durum-wheat-pasta
9119 rices long-grain-rices basmati-rices white-rices jasmine-rice
9100 arborio-rices rices-for-risotto
9102 brown-rices
9104 prepared-rices precooked-rices
26181 canned-tunas tunas-in-brine tunas-in-oil tuna-in-olive-oil tunas-in-sunflower-oil
26034 canned-sardines sardines-in-oil sardines-in-olive-oil sardines-in-sunflower-oil
26123 tinned-mackerels plain-mackerel-fillets
22000 chicken-eggs fresh-eggs free-range-chicken-eggs
20585 lentils green-lentils dried-lentils brown-lentils blonde-lentils
20587 canned-lentils
20535 red-lentils decorticated-red-lentils
20532 canned-chickpeas
20524 canned-red-kidney-beans red-beans
20511 canned-white-common-beans white-beans
20066 canned-corn canned-sweet-corn
20169 canned-tomatoes tomato-pulps peeled-tomatoes whole-peeled-tomatoes-in-tomato-juice
20260 strained-tomatoes tomato-purees
20068 tomato-pastes
9435 wheat-flours
9580 chickpea-flours
9610 durum-wheat-semolinas wheat-semolinas
9614 dried-pre-cooked-polenta-semolina corn-semolinas-for-polenta
9690 bulgur
9340 quinoa
32140 rolled-oats rolled-oats-small
7110 wholemeal-breads pains-de-campagne
7111 sliced-breads wholemeal-sliced-breads
7180 pitas
7262 hamburger-buns
7815 wheat-tortillas
36017 chicken-breasts chicken-cutlets
36304 turkey-cutlets turkey-fillets
6250 ground-beef-steaks ground-beef-meats fresh-ground-beef-steaks frozen-ground-beef-steaks
26036 salmon-steaks salmon-fillets salmons-from-farming frozen-salmon-fillets
26037 smoked-salmons
26043 cods cod-fillets frozen-cods frozen-cod-fillets
26134 saithe pollocks pollock-fillets
26044 hake hake-fillet
10007 cooked-shrimps
28900 white-hams
28800 cured-hams
28720 smoked-lardons
30315 chorizos
skyr-nature plain-skyrs
19033 semi-skimmed-milks skimmed-milks whole-milks
18041 coconut-milks coconut-creams
16400 unsalted-butters half-salted-butter salted-butters
19431 creams unfermented-creams cremes-fraiches uht-creams liquid-15-20-fat-light-cream-uht refrigerated-15-20-fat-light-thick-cream
12118 grated-emmentaler emmentaler
12120 parmigiano-reggiano
19590 mozzarella
12066 feta feta-cubes feta-blocs
19585 ricotta
12805 fresh-goat-cheese
12812 goat-cheese-logs
20904 plain-tofu
20906 silken-tofu
20912 smoked-tofu
20084 green-peas frozen-green-peas
20061 green-beans frozen-green-beans
20083 frozen-spinachs frozen-chopped-spinachs frozen-spinach-leaves
7500 bread-crumbs
23402 pizza-doughs thin-crust-pizza-shells raw-thin-crust-pizza-shells
15202 peanut-butters
31074 dark-chocolate-bars extra-fine-dark-chocolates
26264 gnocchi potato-gnocchi
15000 almonds
15005 walnuts walnut-kernels
11179 pestos green-pestos
`.trim().split('\n').flatMap((l) => { const [ref, ...tags] = l.split(' '); return tags.map((t) => [`en:${t}`, ref] as [string, string]); }));
/** Produit transformé : une catégorie plus large tromperait. */
const PREPARED = /breaded|whipped|squirty|plant-based-creams|stuffed|filled|marinated|meals|dishes|sandwich|-pizzas|^en:pizzas|salads|soups|flavou?red|substitutes|desserts?$|aux-fruits|with-fruits/;

const ref = (code: string) => FOODS.find((f) => f.code === code || f.id === code)?.id;
/** L'aliment courant auquel ressemble un produit, à faire confirmer. */
export function likeOf(tags: string[], ciqual: string): string | undefined {
  const found = tags.some((t) => PREPARED.test(t)) ? undefined : [...tags].reverse().map((t) => LIKE.get(t)).find(Boolean);
  return ref(found ?? ciqual);
}
/** Poids d'un paquet : égoutté si on le connaît, sinon net. Un millilitre compte pour un gramme. */
function packOf(p: Record<string, unknown>, like: string | undefined): number | undefined {
  // « 160 g (120 g net égoutté) » : le poids égoutté n'est souvent que dans le texte.
  const written = text(p.quantity).match(/(\d+(?:[.,]\d+)?)\s*g[\s,]*(?:net[\s,]*)?[ée]goutt|[ée]goutt\D{0,12}?(\d+(?:[.,]\d+)?)\s*g/i);
  const drained = parseFloat(String(p.drained_weight ?? '')) || parseFloat((written?.[1] ?? written?.[2] ?? '').replace(',', '.'));
  const n = num(drained > 0 ? drained : p.product_quantity, 50000);
  if (n && n >= 1) return n;
  // Les œufs se vendent à la pièce.
  const eggs = like === ref('22000') ? parseInt(text(p.quantity), 10) : 0;
  return eggs > 0 && eggs <= 60 ? eggs * 55 : undefined;
}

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

  const tags = Array.isArray(p.categories_tags) ? p.categories_tags.filter((t): t is string => typeof t === 'string') : [];
  const like = likeOf(tags, text(obj(p.categories_properties)['ciqual_food_code:en']));
  const pack = packOf(p, like);
  const stock = { ...(pack && { pack }), ...(like && { like }) };

  const complete = name && kcal !== undefined && protein !== undefined && carbs !== undefined && fat !== undefined;
  if (complete && protein + carbs + fat <= 105) {
    return {
      kind: 'found',
      food: { id: `off-${barcode}`, barcode, name, kcal: Math.round(kcal), protein, carbs, fat, ...extra, portion: portion ?? 100, portionLabel: portion ? '1 portion' : 'portion', custom: true, ...stock },
    };
  }
  return { kind: 'partial', draft: { barcode, name, kcal, protein, carbs, fat, ...extra, portion, ...stock } };
}

const FIELDS = 'product_name,product_name_fr,brands,nutriments,serving_quantity,quantity,product_quantity,drained_weight,categories_tags,categories_properties';

export async function lookupProduct(barcode: string, signal: AbortSignal): Promise<Lookup> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=${FIELDS}`, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (res.status === 404) return { kind: 'missing' };
  if (!res.ok) throw new Error(`Open Food Facts : ${res.status}`);
  return parseProduct(await res.json(), barcode);
}
