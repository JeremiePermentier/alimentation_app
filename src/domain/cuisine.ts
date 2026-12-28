import { fromKey } from './dates';
import type { AppState, MealId, Recipe } from './types';

/** Styles de cuisine, et les recettes du catalogue de chacun (identifiants sans « recette- »). Les plats sans style marqué n'y sont pas. */
export const CUISINES = [
  { id: 'french', name: 'Français', recipes: `cabillaud-poireaux filet-mignon truite-papillote lentilles-saumon riz-nicoise pan-bagnat veloute-poireaux soupe-pois-casses soupe-chou-haricots salade-endives
    celeri-remoulade ratatouille-oeufs parmentier-poisson boeuf-carottes blanquette-veau poulet-basquaise steak-frites lapin-moutarde hachis-parmentier tomates-farcies croque-monsieur croque-saumon poireaux-vinaigrette
    oeufs-mimosa oeufs-cocotte endives-roquefort harengs-pommes porc-pommes saucisses-lentilles endives-jambon magret-figues quiche-lorraine quiche-poireaux tarte-tomates galette-complete gratin-choufleur brandade
    saumon-lentilles tian-legumes salade-piemontaise salade-lyonnaise soupe-oignon potage-legumes pot-au-feu sandwich-jambon salade-chevre-chaud gratin-courgettes omelette-herbes lentilles-oeufs pizza-reblochon
    cake-jambon-olives muffins-epinards galette-roulee-saumon galette-poulet-champignons galettes-pommes-de-terre chaussons-saumon sandwich-chevre-pomme` },
  { id: 'italian', name: 'Italien', recipes: `pates-bolognaise pates-epinards gnocchis-brocoli minestrone tomates-mozzarella lasagnes-epinards risotto-champignons frittata polenta-oeufs pizza-legumes escalope-milanaise carbonara pates-pesto
    penne-arrabbiata pates-poulet pates-sardines linguine-crevettes bolognaise-lentilles pates-dinde-brocoli pates-gorgonzola pates-aubergine risotto-asperges risotto-butternut pizza-margherita pizza-reine pizza-jambon-cru
    pizza-fromages pizza-thon pizza-saumon panini-mozzarella melon-jambon carpaccio-courgettes bruschetta-tomates lasagnes-bolognaise calamars-tomate pates-thon piadina sandwich-italien pates-froides-pesto calzone
    frittata-pates arancini boulettes-dinde-polenta gnocchis-four` },
  { id: 'japanese', name: 'Japonais', recipes: `bol-saumon saumon-laque thon-sesame soupe-miso onigiri-thon teriyaki-poulet oyakodon gyudon yakisoba poulet-katsu okonomiyaki sandwich-japonais chirashi-saumon bol-maki omurice
    nouilles-froides-sesame` },
  { id: 'asian', name: 'Asiatique', recipes: `wok-crevettes tofu-saute riz-saute soupe-poulet-nouilles soupe-crevettes-coco salade-boeuf nouilles-tofu-fume tofu-cacahuete boeuf-brocoli porc-ananas nasi-goreng bibimbap salade-vermicelles bo-bun
    porc-caramel pad-thai crevettes-mangue tempeh-legumes pho-boeuf nems-poulet bol-nems rouleaux-crevettes rouleaux-tofu banh-mi poulet-cajou nouilles-boeuf wrap-coreen curry-poisson` },
  { id: 'indian', name: 'Indien', recipes: 'dahl curry-poulet curry-pois-chiches dal-riz biryani-poulet poulet-tikka lotte-curry curry-legumes samoussas-boeuf wrap-tandoori butter-chicken' },
  { id: 'mexican', name: 'Mexicain', recipes: 'chili chili-vegetarien fajitas-poulet quesadillas salade-mexicaine tacos-poisson bol-mexicain burrito-poulet burrito-boeuf wrap-oeufs-avocat empanadas' },
  { id: 'eastern', name: 'Oriental', recipes: `taboule shakshuka semoule-pois-chiches tajine-agneau boulettes-boeuf riz-lentilles pita-falafels poulet-citron-olives couscous-poulet couscous-legumes harira wrap-falafels sandwich-houmous taboule-choufleur
    pita-chawarma bricks-thon borek-feta galettes-lentilles` },
  { id: 'american', name: 'Américain', recipes: `club-poulet bagel-saumon burger-boeuf burger-poulet burger-haricots coleslaw macaronis-fromage salade-cesar sandwich-rosbif pizza-poulet wrap-cesar sandwich-dinde-coleslaw bagel-thon` },
] as const;
export type Cuisine = (typeof CUISINES)[number]['id'];
export const isCuisine = (x: string): x is Cuisine => CUISINES.some((c) => c.id === x);

/** Se glisse dans une gamelle : `cold` se mange froid, `warm` se réchauffe bien. */
const BOX = {
  cold: `coleslaw carottes-orange poireaux-vinaigrette oeufs-mimosa melon-jambon concombre-yaourt betterave-chevre avocat-crevettes tartare-saumon-fume carpaccio-courgettes coeurs-artichaut asperges-oeufs
    salade-vermicelles rillettes-thon radis-petits-pois endives-roquefort pasteque-feta poivrons-marines taboule-choufleur gaspacho
    salade-pois-chiches taboule wrap-dinde salade-thon pates-thon bol-poulet-quinoa riz-nicoise sandwich-poulet wrap-thon lentilles-saumon boulgour-betterave salade-cesar salade-grecque salade-endives tomates-mozzarella
    salade-poulet-orange salade-maquereau salade-mexicaine salade-crevettes salade-boeuf pates-grecque salade-riz-thon sandwich-jambon pan-bagnat club-poulet bagel-saumon sandwich-houmous sandwich-oeuf sandwich-rosbif
    pita-falafels wrap-falafels bo-bun poke-thon salade-piemontaise quiche-sans-pate omelette-espagnole frittata onigiri-thon sandwich-japonais chirashi-saumon bol-maki okonomiyaki nouilles-froides-sesame bol-nems nems-poulet
    rouleaux-crevettes rouleaux-tofu banh-mi piadina sandwich-italien pates-froides-pesto calzone frittata-pates cake-jambon-olives muffins-epinards galette-roulee-saumon galettes-pommes-de-terre chaussons-saumon
    sandwich-chevre-pomme wrap-coreen wrap-oeufs-avocat empanadas samoussas-boeuf wrap-tandoori pita-chawarma bricks-thon borek-feta galettes-lentilles wrap-cesar sandwich-dinde-coleslaw bagel-thon`,
  warm: `soupe-miso veloute-courgettes veloute-choufleur
    dahl curry-poulet pates-bolognaise chili chili-vegetarien wok-crevettes tofu-saute soupe-lentilles soupe-potiron pates-epinards filet-mignon hache-patate-douce dinde-champignons merlu-tomate fajitas-poulet
    aubergines-farcies curry-pois-chiches lentilles-butternut minestrone semoule-pois-chiches riz-saute veloute-poireaux soupe-tomate-lentilles veloute-carottes soupe-pois-casses veloute-brocoli veloute-champignons
    soupe-patate-douce soupe-petits-pois soupe-chou-haricots lasagnes-epinards boulettes-lentilles nouilles-tofu-fume parmentier-lentilles poivrons-farcis tofu-cacahuete saumon-laque curry-poisson parmentier-poisson
    boeuf-carottes blanquette-veau tajine-agneau boeuf-brocoli poulet-basquaise poulet-choufleur porc-ananas boulettes-boeuf lapin-moutarde hachis-parmentier penne-arrabbiata pates-poulet bolognaise-lentilles
    pates-dinde-brocoli gratin-pates pates-aubergine paella nasi-goreng dal-riz tomates-farcies biryani-poulet bibimbap bol-mexicain gratin-riz riz-lentilles poulet-citron-olives poulet-tikka poulet-yassa poulet-miel
    couscous-poulet couscous-legumes goulash boeuf-stroganoff porc-caramel porc-pommes saucisses-lentilles endives-jambon lasagnes-bolognaise macaronis-fromage pad-thai quiche-lorraine quiche-poireaux gratin-choufleur
    saumon-lentilles brandade lotte-curry crevettes-mangue tempeh-legumes curry-legumes tian-legumes harira potage-legumes pot-au-feu ratatouille-oeufs poulet-legumes teriyaki-poulet oyakodon gyudon yakisoba poulet-katsu
    poulet-cajou nouilles-boeuf arancini boulettes-dinde-polenta gnocchis-four galette-poulet-champignons burrito-poulet burrito-boeuf butter-chicken`,
};
const byId = (list: string, value: string) => list.trim().split(/\s+/).map((id) => [id, value] as const);
export const CUISINE_IDS = CUISINES.flatMap((c) => byId(c.recipes, c.id));
export const BOX_IDS = [...byId(BOX.cold, 'cold'), ...byId(BOX.warm, 'warm')];
const CUISINE = new Map(CUISINE_IDS) as Map<string, Cuisine>;
const BOXED = new Map(BOX_IDS) as Map<string, 'cold' | 'warm'>;
const short = (r: Pick<Recipe, 'id'>) => r.id.replace(/^recette-/, '');

export const cuisineOf = (r: Pick<Recipe, 'id'>): Cuisine | undefined => CUISINE.get(short(r));
export const boxOf = (r: Pick<Recipe, 'id'>): 'cold' | 'warm' | undefined => BOXED.get(short(r));

/** Midi en gamelle, les jours de semaine, sauf choix contraire. */
export const boxedLunch = (state: AppState, date: string, meal: MealId) =>
  meal === 'lunch' && state.lunchbox !== false && ![0, 6].includes(fromKey(date).getDay());

/** Ce que coûte un style déjà proposé juste avant : assez pour alterner, pas pour faire passer un plat mal adapté. */
const SAME = 0.2;
const NEAR = 4;

/** Alterne les styles dans une liste déjà classée (note la plus basse d'abord). */
export function alternate<T>(list: { item: T; score: number; cuisine?: Cuisine }[]): T[] {
  const left = [...list].sort((a, b) => a.score - b.score);
  const last: (Cuisine | undefined)[] = [];
  const result: T[] = [];
  while (left.length) {
    let best = 0;
    let min = Infinity;
    for (let i = 0; i < left.length && left[i].score < min; i++) {
      const s = left[i].score + SAME * last.filter((c) => c === left[i].cuisine).length;
      if (s < min) { min = s; best = i; }
    }
    const [next] = left.splice(best, 1);
    result.push(next.item);
    last.push(next.cuisine);
    if (last.length > NEAR) last.shift();
  }
  return result;
}
