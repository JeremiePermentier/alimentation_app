/**
 * Aliments courants : nom court et portion usuelle (estimée), reliés à leur fiche Ciqual.
 * Colonnes : identifiant|nom|code Ciqual|portion en g|libellé. L'identifiant ne doit jamais changer :
 * les favoris y font référence.
 */
export const COMMON_FOODS = `
pomme|Pomme|13039|150|1 pomme
banane|Banane|13005|120|1 banane
poire|Poire|13037|160|1 poire
orange|Orange|13034|150|1 orange
clementine|Clémentine|13024|70|1 clémentine
pamplemousse|Pamplemousse|13040|150|1/2 fruit
citron|Citron|13009|60|1 citron
kiwi|Kiwi|13021|75|1 kiwi
fraises|Fraises|13014|150|1 bol
framboises|Framboises|13015|125|1 barquette
myrtilles|Myrtilles|13028|100|1 bol
cerises|Cerises|13008|125|1 bol
raisin|Raisin|13395|125|1 grappe
peche|Pêche|13043|140|1 pêche
nectarine|Nectarine|13399|140|1 nectarine
abricot|Abricot|13000|45|1 abricot
prune|Prune|13100|60|1 prune
melon|Melon|13026|200|1/2 melon
pasteque|Pastèque|13036|250|1 tranche
ananas|Ananas|13002|150|2 tranches
mangue|Mangue|13025|150|1/2 mangue
figue-fraiche|Figue fraîche|13012|50|1 figue
datte-sechee|Datte séchée|13011|24|3 dattes
pruneau|Pruneau|13042|40|4 pruneaux
abricot-sec|Abricot sec|13001|40|5 abricots
raisins-secs|Raisins secs|13046|30|1 poignée
compote-sans-sucre-ajoute|Compote de pomme sans sucre ajouté|13187|100|1 pot
avocat|Avocat|13004|80|1/2 avocat
tomate|Tomate|20276|120|1 tomate
tomates-cerises|Tomates cerises|20172|100|10 tomates
concombre|Concombre|20019|100|1 portion
salade-verte|Salade verte|25604|80|1 bol
mache|Mâche|20099|50|1 bol
roquette|Roquette|20217|40|1 bol
carotte-crue|Carotte crue|20009|100|1 carotte
carottes-cuites|Carottes cuites|20353|150|1 portion
courgette-cuite|Courgette cuite|20021|150|1 portion
aubergine-cuite|Aubergine cuite|20002|150|1 portion
poivron-rouge|Poivron rouge|20087|120|1 poivron
brocoli-cuit|Brocoli cuit|20351|150|1 portion
chou-fleur-cuit|Chou-fleur cuit|20017|150|1 portion
chou-de-bruxelles-cuit|Chou de Bruxelles cuit|20309|150|1 portion
haricots-verts-cuits|Haricots verts cuits|20030|150|1 portion
petits-pois-cuits|Petits pois cuits|20326|150|1 portion
epinards-cuits|Épinards cuits|20027|150|1 portion
champignons-de-paris|Champignons de Paris|20056|100|1 portion
oignon|Oignon|20034|60|1/2 oignon
poireau-cuit|Poireau cuit|20327|150|1 portion
fenouil|Fenouil|20028|100|1 portion
endive|Endive|20026|100|1 endive
radis|Radis|20045|80|1 botte
betterave-cuite|Betterave cuite|20003|100|1 portion
potiron-cuit|Potiron cuit|20096|200|1 portion
butternut-cuite|Butternut cuite|20292|200|1 portion
asperges-cuites|Asperges cuites|20349|150|1 portion
mais-en-conserve|Maïs en conserve|20066|80|1 portion
patate-douce-cuite|Patate douce cuite|4102|180|1 portion
pomme-de-terre-cuite-a-l-eau|Pomme de terre cuite à l’eau|4003|200|1 portion
puree-de-pommes-de-terre|Purée de pommes de terre|4047|200|1 portion
frites|Frites|4032|150|1 portion
pommes-de-terre-rissolees|Pommes noisettes|4035|150|1 portion
riz-blanc-cuit|Riz blanc cuit|9104|180|1 assiette
riz-complet-cuit|Riz complet cuit|9103|180|1 assiette
pates-cuites|Pâtes cuites|9811|200|1 assiette
pates-completes-cuites|Pâtes semi-complètes cuites|9877|200|1 assiette
semoule-cuite|Semoule cuite|9683|180|1 assiette
boulgour-cuit|Boulgour cuit|9691|180|1 assiette
quinoa-cuit|Quinoa cuit|9341|180|1 assiette
gnocchis-cuits|Gnocchis cuits|25510|200|1 assiette
lentilles-cuites|Lentilles cuites|20360|180|1 portion
pois-chiches-cuits|Pois chiches cuits|20507|150|1 portion
haricots-rouges-cuits|Haricots rouges cuits|20503|150|1 portion
haricots-blancs-cuits|Haricots blancs cuits|20502|150|1 portion
baguette|Baguette|7001|50|1/5 baguette
pain-de-campagne|Pain de campagne|7100|50|1 tranche
pain-complet|Pain complet|7110|50|1 tranche
pain-aux-cereales|Pain aux céréales|7255|50|1 tranche
pain-de-mie|Pain de mie|7200|30|1 tranche
pain-de-mie-complet|Pain de mie complet|7111|30|1 tranche
biscotte|Biscotte|7300|20|2 biscottes
galette-de-riz|Galette de riz|7352|18|2 galettes
tortilla-de-ble|Tortilla de blé|7815|60|1 tortilla
croissant|Croissant|7615|55|1 croissant
pain-au-chocolat|Pain au chocolat|7730|65|1 pain au chocolat
brioche|Brioche|7746|40|1 tranche
pain-aux-raisins|Pain aux raisins|7720|100|1 pièce
crepe-nature|Crêpe nature|23799|50|1 crêpe
galette-de-sarrasin|Galette de sarrasin|23801|80|1 galette
flocons-d-avoine|Flocons d’avoine|32140|50|1 bol
muesli|Muesli|32138|50|1 bol
granola|Granola, muesli croustillant|32111|50|1 bol
corn-flakes|Corn flakes|32014|35|1 bol
lait-demi-ecreme|Lait demi-écrémé|19033|200|1 verre
lait-ecreme|Lait écrémé|19050|200|1 verre
lait-entier|Lait entier|19016|200|1 verre
boisson-au-soja-nature|Boisson au soja nature|18900|200|1 verre
boisson-a-l-avoine|Boisson à l’avoine|18899|200|1 verre
boisson-a-l-amande-sans-sucre|Boisson à l’amande sans sucre|18107|200|1 verre
yaourt-nature|Yaourt nature|19593|125|1 pot
yaourt-nature-0|Yaourt nature 0 %|19594|125|1 pot
yaourt-aux-fruits|Yaourt aux fruits|19587|125|1 pot
yaourt-grec|Yaourt grec|19860|150|1 pot
yaourt-au-soja-nature|Dessert au soja nature (type yaourt)|19694|100|1 pot
fromage-blanc-0|Fromage blanc 0 %|19644|100|1 portion
fromage-blanc-3|Fromage blanc 3 %|19646|100|1 portion
petit-suisse|Petit-suisse|19666|60|1 petit-suisse
comte|Comté|12110|30|1 part
emmental|Emmental|12115|30|1 part
gruyere-rape|Emmental râpé|12118|20|1 poignée
camembert|Camembert|12001|30|1 part
brie|Brie|12020|30|1 part
roquefort|Roquefort|12500|30|1 part
fromage-de-chevre-frais|Fromage de chèvre frais|12805|30|1 part
buche-de-chevre|Bûche de chèvre|12812|30|1 part
mozzarella|Mozzarella|19590|60|1/2 boule
feta|Feta|12066|40|1 part
parmesan|Parmesan|12120|15|1 cuillère à soupe
reblochon|Reblochon|12045|30|1 part
raclette|Raclette|12749|60|2 tranches
oeuf-dur|Œuf dur|22010|60|1 œuf
oeuf-au-plat|Œuf au plat|22505|60|1 œuf
omelette-nature|Omelette nature|22500|120|2 œufs
poulet-blanc-cuit|Poulet, blanc cuit|36018|120|1 blanc
poulet-cuisse-cuite|Poulet, cuisse cuite|36004|130|1 cuisse
dinde-escalope-cuite|Dinde, escalope cuite|36308|120|1 escalope
steak-hache-5-cuit|Steak haché 5 % cuit|6251|100|1 steak
steak-hache-15-cuit|Steak haché 15 % cuit|6255|100|1 steak
boeuf-bavette-cuite|Bœuf, bavette cuite|6211|120|1 pièce
boeuf-rumsteck-cuit|Bœuf, rumsteck cuit|6207|120|1 pièce
roti-de-boeuf|Rôti de bœuf|6210|100|2 tranches
veau-escalope-cuite|Veau, escalope cuite|6520|120|1 escalope
porc-filet-mignon-cuit|Porc, filet mignon cuit|28203|120|1 portion
porc-cote-cuite|Porc, côte cuite|28101|130|1 côte
agneau-gigot-cuit|Agneau, gigot cuit|21503|120|1 portion
canard-magret-cuit|Canard, magret cuit|36205|120|1/2 magret
jambon-blanc|Jambon blanc|28900|45|1 tranche
jambon-cru|Jambon cru|28800|30|2 tranches
blanc-de-dinde-en-tranches|Blanc de dinde en tranches|28964|40|1 tranche
lardons-fumes|Lardons fumés|28720|50|1 poignée
saucisson-sec|Saucisson sec|30300|30|5 tranches
saucisse-de-toulouse-cuite|Saucisse de Toulouse cuite|30011|125|1 saucisse
merguez-cuite|Merguez cuite|30155|60|1 merguez
chorizo|Chorizo|30315|30|5 tranches
pate-de-campagne|Pâté de campagne|8211|40|1 tranche
rillettes|Rillettes|8001|30|1 portion
saumon-cuit|Saumon cuit|25996|120|1 pavé
saumon-fume|Saumon fumé|26037|40|1 tranche
cabillaud-cuit|Cabillaud cuit|25997|130|1 filet
colin-cuit|Colin (lieu jaune) cuit|26192|130|1 filet
truite-cuite|Truite cuite|27006|130|1 filet
thon-en-conserve-au-naturel|Thon en conserve au naturel|26181|70|1/2 boîte
thon-frais-cuit|Thon frais cuit|26041|120|1 pavé
sardines-a-l-huile|Sardines à l’huile|26034|70|1/2 boîte
maquereau-cuit|Maquereau cuit|26019|100|1 filet
crevettes-cuites|Crevettes cuites|10007|100|1 portion
moules-cuites|Moules cuites|10013|150|1 portion
surimi|Surimi|26046|50|3 bâtonnets
poisson-pane|Poisson pané|26030|100|2 pièces
tofu-nature|Tofu nature|20904|100|1 portion
tempeh|Tempeh|20917|100|1 portion
seitan|Seitan|25598|100|1 portion
falafel|Falafel|25571|80|4 falafels
houmous|Houmous|25621|40|2 cuillères
tarama|Tarama|8290|30|2 cuillères
guacamole|Guacamole|25620|40|2 cuillères
tapenade|Tapenade|11043|20|1 cuillère
huile-d-olive|Huile d’olive|17270|10|1 cuillère à soupe
huile-de-colza|Huile de colza|17130|10|1 cuillère à soupe
beurre|Beurre|16400|10|1 noix
beurre-demi-sel|Beurre demi-sel|16402|10|1 noix
creme-fraiche-30|Crème fraîche 30 %|19410|30|1 cuillère
creme-legere-15|Crème légère 15 %|19431|30|1 cuillère
lait-de-coco|Lait de coco|18041|100|1/2 brique
mayonnaise|Mayonnaise|11054|15|1 cuillère à soupe
ketchup|Ketchup|11008|15|1 cuillère à soupe
moutarde|Moutarde|11013|10|1 cuillère à café
vinaigrette|Vinaigrette|11110|15|1 cuillère à soupe
sauce-tomate|Coulis de tomate|20260|100|1 portion
pesto|Pesto|11179|25|1 cuillère
sauce-soja|Sauce soja|11104|10|1 cuillère
amandes|Amandes|15000|25|1 poignée
noix|Noix|15005|25|1 poignée
noisettes|Noisettes|15004|25|1 poignée
noix-de-cajou|Noix de cajou|15054|25|1 poignée
pistaches|Pistaches|15009|25|1 poignée
cacahuetes-grillees-salees|Cacahuètes grillées salées|15002|25|1 poignée
beurre-de-cacahuete|Beurre de cacahuète|15202|15|1 cuillère à soupe
graines-de-chia|Graines de chia|15047|10|1 cuillère à soupe
graines-de-tournesol|Graines de tournesol|15011|15|1 cuillère à soupe
olives-vertes|Olives vertes|13033|30|10 olives
chocolat-noir-70|Chocolat noir 70 %|31074|20|2 carrés
chocolat-au-lait|Chocolat au lait|31004|20|2 carrés
pate-a-tartiner|Pâte à tartiner|31032|15|1 cuillère à soupe
miel|Miel|31008|10|1 cuillère à café
confiture|Confiture de fraise|31024|20|1 cuillère
sucre|Sucre|31016|5|1 morceau
sirop-d-erable|Sirop d’érable|31034|20|1 cuillère à soupe
biscuits-secs|Biscuits secs|24010|25|3 biscuits
cookie-au-chocolat|Cookie au chocolat|24684|40|1 cookie
madeleine|Madeleine|24632|25|1 madeleine
barre-de-cereales|Barre de céréales|31101|25|1 barre
chips|Chips|4004|30|1 petit bol
glace-a-la-vanille|Glace|39515|60|1 boule
sorbet|Sorbet|39524|60|1 boule
creme-dessert-au-chocolat|Crème dessert au chocolat|39200|100|1 pot
mousse-au-chocolat|Mousse au chocolat|39206|60|1 pot
tarte-aux-pommes|Tarte aux pommes|23490|120|1 part
gateau-au-chocolat|Gâteau au chocolat|23585|80|1 part
quiche-lorraine|Quiche lorraine|25405|150|1 part
pizza-margherita|Pizza margherita|25404|200|1/2 pizza
pizza-reine|Pizza reine|25548|200|1/2 pizza
hamburger|Hamburger|25413|150|1 burger
cheeseburger|Cheeseburger|25414|160|1 burger
kebab|Kebab|25428|350|1 sandwich
sandwich-jambon-beurre|Sandwich jambon-beurre|25517|200|1 sandwich
croque-monsieur|Croque-monsieur|25547|150|1 croque
lasagnes-a-la-bolognaise|Lasagnes à la bolognaise|25081|300|1 part
hachis-parmentier|Hachis parmentier|25009|300|1 part
ratatouille|Ratatouille|25018|200|1 portion
couscous-au-poulet|Couscous au poulet|25138|350|1 assiette
paella|Paella|25031|300|1 assiette
chili-con-carne|Chili con carne|25111|300|1 assiette
blanquette-de-veau|Blanquette de veau|25001|250|1 assiette
boeuf-bourguignon|Bœuf bourguignon|25033|250|1 assiette
curry-de-poulet|Poulet au curry et lait de coco|25174|250|1 assiette
sushi|Sushi|25456|200|6 pièces
nems|Nems|25674|100|2 nems
taboule|Taboulé|25608|150|1 portion
salade-de-riz|Salade de riz|25614|200|1 portion
soupe-de-legumes|Soupe de légumes|25903|300|1 bol
gratin-dauphinois|Gratin dauphinois|25056|200|1 part
cafe-noir|Café noir|18004|100|1 tasse
the-nature|Thé nature|18020|200|1 tasse
cappuccino|Café au lait, cappuccino|18151|180|1 tasse
jus-d-orange|Jus d’orange|2013|200|1 verre
jus-de-pomme|Jus de pomme|2074|200|1 verre
soda-au-cola|Soda au cola|18018|330|1 canette
soda-sans-sucre|Soda sans sucre|18001|330|1 canette
limonade|Limonade|18010|250|1 verre
biere-blonde|Bière (4 à 5°)|5001|250|1 demi
vin-rouge|Vin rouge|5214|125|1 verre
vin-blanc|Vin blanc|5215|125|1 verre
champagne|Champagne|5207|125|1 coupe
`;
