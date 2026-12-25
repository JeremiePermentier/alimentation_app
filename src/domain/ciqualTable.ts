// Fichier généré par scripts/ciqual.py : ne pas modifier à la main.
// Source : Anses, table de composition nutritionnelle des aliments Ciqual 2025 (doi:10.57745/RDMHWY).
// Colonnes : code|nom|autre nom|groupe|kcal|protéines|glucides|lipides|sucres|fibres|sel, pour 100 g.
export const CIQUAL_GROUPS = ["liqueurs et alcools", "vins", "cocktails", "alternatives végétales aux fromages", "alternatives végétales aux charcuteries", "autres produits à base de viande", "plats de viande sans garniture", "jus", "nectars", "laits et boissons infantiles", "pommes de terre et autres tubercules", "plats de fromage", "farines", "bières et cidres", "aides culinaires", "boeuf et veau", "viandes cuites", "autres viandes", "pains", "biscottes et pains grillés", "viennoiseries", "biscuits sucrés", "sandwichs", "feuilletées et autres entrées", "rillettes", "produits à base de poissons et produits de la mer", "autres spécialités charcutières", "pâtés et terrines", "plats de légumes/légumineuses", "salades composées et crudités", "jambons cuits", "quenelles", "pâtes, riz et céréales crus", "pâtes, riz et céréales cuits", "plats de céréales/pâtes", "biscuits apéritifs", "mollusques et crustacés cuits", "mollusques et crustacés crus", "plats de poisson sans garniture", "herbes séchées", "herbes fraîches", "condiments", "épices", "sauces froides", "sels", "algues", "sauces chaudes", "sauces", "ingrédients pour végétariens", "tartinables végétariens", "confitures et assimilés", "sauces sucrées", "sucres, miels et assimilés", "fromages à pâte molle", "autres fromages et spécialités", "fromages à pâte pressée ou dure", "fromage fondus", "fromages à pâte persillée", "fromages et alternatives végétales", "fruits crus", "fruits séchés", "légumes crus", "compotes et assimilés", "desserts infantiles", "céréales et biscuits infantiles", "légumes cuits", "fruits et leurs produits de la Réunion", "fruits et leurs produits de la Martinique", "fruits appertisés", "gibier", "fruits à coque et graines oléagineuses", "confiseries non chocolatées", "huiles et graisses végétales", "beurres", "autres matières grasses", "margarines", "huiles de poissons", "boissons rafraîchissantes sans alcool", "boissons à reconstituer", "café, thé, cacao etc. prêts à consommer", "eaux", "boissons végétales", "boissons rafraîchissantes lactées", "laits de vaches liquides (non concentrés)", "laits de vache concentrés ou en poudre", "laits autres que de vache", "crèmes et spécialités à base de crème", "yaourts et spécialités laitières type yaourt", "fromages blancs", "desserts lactés", "gâteaux et pâtisseries", "desserts végétaux", "autres desserts", "légumes séchés ou déshydratés", "petits pots salés et plats infantiles", "légumineuses cuites", "légumes et leurs produits de la Réunion", "légumineuses sèches", "légumineuses fraîches", "légumes et leurs produits de la Martinique", "autres plats végétariens", "agneau et mouton", "oeufs crus", "omelettes et autres ovoproduits", "oeufs cuits", "pâtes à tarte", "desserts glacés", "", "plats de viande et légumes/légumineuses", "plats de viande et féculents", "plats de poisson et féculents", "pizzas, tartes et crêpes salées", "soupes", "poissons cuits", "poissons crus", "porc", "jambons secs et crus", "saucisses et assimilés", "saucisson secs", "charcuteries et alternatives végétales", "chocolats et produits à base de chocolat", "sorbets", "glaces", "barres céréalières", "céréales de petit-déjeuner", "poulet", "dinde", "abats", "denrées destinées à une alimentation particulière"];
export const CIQUAL_TABLE = `
1000|Pastis|Ricard|0|274|0|2.9|0|0|0|0
1001|Eau de vie de fruits|Eau de vie|0|233|0|0.6|0|0|0|0
1002|Gin||0|265|0|0|0|0|0|0.01
1003|Liqueur||0|225|0.1|25.4|0.2|17.4|0|0.02
1004|Rhum||0|234|0|0|0|0|0|0
1005|Whisky||0|252|0|0.1|0|0.1|0|0
1006|Vin doux|Porto, Beaumes, Malaga, Muscat, Rivesaltes, Marsala, Frontignan, Maury, Banyuls|1|148|0.2|10|0|7.8|0|0.02
1007|Apéritif à base de vin ou vermouth|Martini Cinzano Noilly Prat Lillet Byrrh Floc de Gascogne|0|137|0.1|11.3|0|11.1|0|0.04
1008|Vodka||0|250|0|0|0|0|0|0
1010|Pastis, prêt à boire (1+ 5)|Ricard dilué eau|0|2|0|0.5|0|0|0|0.01
1011|Apéritif anisé sans alcool, à diluer|Pastis Ricard sans alcool|0|6|0|1|0|0|1|0.04
1012|Cocktail à base de rhum|Mojito, pina colada, daïquiri, cuba libre, mai tai|2|121|0|7.7|2.2|7.7|0.3|0.01
1013|Cocktail à base de whisky|Irish coffee, manhattan, whisky coca|2|166|0|15.8|0|15.8|0|0.12
1014|Alcool pur|Alcool|0|660|0|0|0|0|0|0
1015|Marsala||0|211|0.1|27.9|0|27.9|0|0.01
1016|Marsala aux œufs||0|153|0|12.4|0|12.4|0|0
1017|Sangria, faite maison|Sangria|2|89|0|11|0.1|9.5|0|0.01
1018|Kir (vin blanc, crème de cassis)|Kir|2|75|0.2|3.3|0|3.3|0|0
1019|Kir royal (champagne, crème de cassis)|Kir royal|2|87|0.2|5.7|0|5.7|0|0
1021|Crème de cassis||0|245|0|41|0|40.9|0|0
1022|Cocktail type punch, 16% alcool, préemballé|Cocktail punch|2|159|0.6|17.8|0.3|17.8|0.2|0.04
1023|Eau de vie de vin type armagnac ou cognac|Armagnac, cognac|0|222|0|0.8|0|0|0|0
1024|Eau de vie type calvados|Alcool, calvados|0|0|0|0|0|0|0|0
1026|Saké ou alcool de riz|Saké|0|113|0|0|0|0|0|0.01
1027|Spécialité végétale type fromage à tartiner, au soja, préemballée|Tarti’gourmet tartinable sojami végétarien|3|174|11.7|1.1|13.1|0|0.2|1.15
1028|Spécialité végétale type fromage, à la noix de cajou, préemballée|Cajou faux-mage faux mage végétarien|3|441|14.5|15.2|35.3|0.3|2.6|0.88
1029|Spécialité végétale type fromage en tranche ou râpé, sans soja, préemballée|Faux-mage vegan râpé faux mage tranché vegecheese végétarien|3|271|0.2|21.2|20.1|0.2|2.3|1.88
1030|Fines tranches végétales, préemballées|Wheaty jambon végétal végétarien|4|242|29.7|4.1|11.1|0.9|3.2|1.62
1031|Spécialité végétale type pâté, préemballée|Terrine veggie végétarien|4|197|3.6|9.4|15.4|1.5|3|1.27
1032|Haché à base de bœuf et soja, préemballé|super tendre spécial extra moelleux haché|5|214|15|2.5|14.6|0.7|4.5|0.83
1033|Nuggets ou croquette panée de poulet (contenant du soja), préemballé|nuggets poulet soja|6|220|13.4|16.7|10.3|1.7|2|1.36
1034|Saucisse de volaille type knack (contenant du soja), préemballée|knack volaille|5|208|12.1|2.7|15.8|0.6|1.1|2.84
2000|Jus d’ananas, à base de concentré|Jus d’ananas|7|52|0.4|11.9|0.1|11.9|0.2|0.01
2002|Jus multifruit, pur jus, multivitaminé|Jus multifruit multivitaminé|7|48|0.5|11.3|0.1|11|0.2|0
2004|Jus de fruits (aliment moyen)|Jus de fruits|7|47|0.5|10.2|0.1|10|0.3|0.01
2006|Jus de carotte, pur jus|Jus de carotte|7|29|0.4|6.5|0.1|6|0.3|0.1
2007|Jus de citron, fait maison|Jus de citron|7|29|0.3|2.5|0.2|2.5|0.3|0.01
2008|Cocktail ou boisson apéritive sans alcool à base de jus de fruits et de sirop||2|46|0.4|10.9|0|10.8|0.4|0.01
2009|Nectar multifruit, base pomme, standard|Nectar multifruit|8|41|0.3|10|0.1|10|0|
2010|Nectar multifruit, base pomme, multivitaminé|Nectar multifruit|8|36|0.1|9.1|0.1|9.1|0|
2011|Jus multifruit, base orange, multivitaminé|Jus multifruit multivitaminé|7|46|0.2|11.3|0.4|11.1|0.2|0.01
2012|Jus d’orange, à base de concentré|Jus d’orange|7|46|0.6|9.6|0.1|9.6|0.2|0.01
2013|Jus d’orange, frais|Jus d’orange|7|45|0.7|9.2|0.2|8.4|0.2|0
2014|Jus de pomme, à base de concentré|Jus de pomme|7|48|0.2|11.3|0.1|10.8|0.3|0.01
2015|Jus de pamplemousse (pomélo), à base de concentré|Jus de pamplemousse|7|41|0.5|8.4|0.1|8.4|0.2|0.01
2016|Jus de raisin, pur jus|Jus de raisin|7|69|0.2|16.3|0.1|16|0.1|0.01
2017|Jus de grenade, pur jus|Jus de grenade|7|54|0.1|12.7|0.3|12.7|0.1|0.02
2018|Jus de pruneau||7|77|0.4|18.7|0|13.5|0.5|0.03
2019|Jus de raisin, à base de concentré|Jus de raisin|7|67|0.3|16|0.1|16|0.1|0.01
2022|Nectar de fraise||8|48|0.3|11.3|0.1|11|0.1|0.01
2023|Jus de mangue, frais|Jus de mangue|7|39|0.2|9.5|0|9.3|0|0.03
2024|Jus de fruit de la passion ou maracudja, frais|Jus de fruit de la passion|7|62|0.7|14.3|0.2|14.3|0.2|0.01
2025|Jus de pamplemousse (pomélo), frais|Jus de pamplemousse|7|44|0.5|9.1|0.1|9.1|0.1|0
2026|Jus de tomate, pur jus, salé à 3 g/L|Jus de tomate|7|23|0.9|4.1|0.2|4.1|0.2|0.3
2027|Jus de pamplemousse (pomelo), pur jus|Jus de pamplemousse|7|42|0.5|8.9|0.1|8.9|0.1|0.01
2028|Jus de citron, pur jus|Jus de citron|7|29|0.4|6.1|0.3|2.4|0.4|0.05
2030|Jus de citron vert, frais|Jus de citron vert|7|9.9|0.4|1.7|0.1|1.7|0.4|0.01
2031|Jus de citron vert, pur jus|Jus de citron vert|7|26|0.2|1.7|0.2|1.7|0.5|0.03
2032|Jus de tomate, pur jus, salé à 6 g/L|Jus de tomate|7|20|0.9|3.3|0.1|3.3|0.6|0.6
2033|Jus multifruit, à base de jus et purée de fruits|Jus multifruit|7|49|0.5|11.5|0.1|11.3|0.2|0.01
2034|Jus de clémentine ou mandarine, pur jus|Jus de clémentine ou mandarine|7|47|0.7|10.4|0.1|10|0.1|0.01
2035|Jus multifruit, pur jus, standard|Jus multifruit|7|46|0.2|11.2|0.1|10.1|0.2|0
2036|Jus multifruit, base raisin, standard|Jus multifruit|7|55|0.5|13|0|13|0.3|0
2038|Jus multifruit, base orange, standard|Jus multifruit|7|47|0.7|10.4|0.2|10.1|0.4|0.07
2039|Jus de grenade, frais|Jus de grenade|7|47|0.2|11.6|0|11.6|0|0
2040|Jus de cerise des Antilles ou d’acérola, frais||7|23|0.4|4.5|0.3|4.5|0.3|0.01
2043|Nectar d’abricot||8|59|0.2|13.7|0|11|0.1|0
2045|Nectar de papaye||8|59|0.2|13.9|0.1|13.9|0.6|0.01
2048|Jus multifruit, base pomme, standard|Jus multifruit|7|50|0.3|12.2|0.1|10.1|0.2|0
2050|Jus multifruit, base pomme, multivitaminé|Jus multifruit multivitaminé|7|42|0.3|10.1|0.1|10.1|0.2|
2052|Jus de fruit(s) et de légume(s), pur jus|Jus de fruit et de légume|7|43|0.8|9.5|0|8.6|0.7|0
2053|Jus de tomate, pur jus (aliment moyen)|Jus de tomate|7|22|0.9|3.7|0.1|3.7|0.4|0.45
2054|Nectar de poire||8|62|0.2|14.8|0|11.4|0.5|0
2060|Nectar multifruit, multivitaminé||8|47|0.2|11.3|0.1|10.9|0.1|0.02
2061|Nectar multifruit, standard|Nectar multifruit|8|50|0.3|11.5|0.1|11|0.3|0.01
2062|Nectar multifruit, base orange, multivitaminé|Nectar multifruit|8|43|0.4|10.3|0.1|10.3|0.2|
2063|Nectar multifruit, base orange, standard|Nectar multifruit|8|50|0.2|11.9|0.1|11.4|0.3|0.02
2064|Nectar, avec édulcorants, allégé en sucres|Nectar, avec édulcorants, light|8|23|0.2|5.5|0|5.2|0.1|0.01
2069|Jus multifruit, à base de concentré, standard|Jus multifruit|7|50|0.5|11.2|0.1|10.8|0.6|0.02
2070|Jus d’orange, pur jus|Jus d’orange|7|45|0.6|9.6|0.1|9.6|0.3|0.01
2071|Jus multifruit, à base de concentré, multivitaminé|Jus multifruit multivitaminé|7|46|0.3|10.8|0.1|10.3|0.3|0.02
2072|Jus de fruits, pur jus (aliment moyen)|Jus de fruits|7|47|0.5|10.2|0.1|10|0.3|0.01
2073|Jus d’ananas, pur jus|Jus d’ananas|7|53|0.4|12.1|0.1|12.1|0.2|0.01
2074|Jus de pomme, pur jus|Jus de pomme|7|49|0.2|11.4|0.1|10.9|0.2|0.02
2075|Jus de légumes, pur jus (aliment moyen)|Jus de légumes|7|24|0.7|4.7|0.1|4.5|0.4|0.33
2076|Nectar de pomme||8|45|0.1|10.9|0.1|10.6|0.1|0.01
2077|Jus de fruits, à base de concentré (aliment moyen)|Jus de fruits|7|48|0.6|10.4|0.1|10.2|0.4|0.01
2365|Nectar de fruit de la passion ou maracuja||8|68|0.3|15.2|0.1|13|0|0.03
2366|Nectar de banane||8|54|0.2|12.8|0|12.6|0.5|0
2367|Nectar de goyave||8|48|0.1|10.9|0.2|10.2|0.1|0
2370|Nectar de mangue||8|52|0.2|11.3|0.1|11.3|0.2|0.01
2371|Nectar de pêche||8|50|0.2|12.1|0.1|11.9|0.3|0.01
2374|Nectar d’ananas||8|52|0.1|13|0|11.2|0|0
2375|Nectar d’orange||8|42|0.3|9.2|0.1|9.2|0.2|0.02
2377|Jus d’orange sanguine, pur jus|Jus d’orange sanguine|7|46|0.6|10.2|0.1|9.8|0.7|0.01
2381|Jus de canneberge ou cranberry||7|50|0|12.1|0.1|12.1|0.1|0.01
2500|Smoothie, sans précision sur la teneur en fruits et les ingrédients autres que fruits||7|60|0.6|12.9|0.3|11.7|1.1|0.01
3000|Lait 1er âge, poudre soluble (préparation pour nourrissons)|Lait 1er âge bébé infantile|9|496|10.9|55|25.3|38.7|2.5|0.55
3002|Lait 2e âge, poudre soluble (préparation de suite)|Lait 2e âge bébé infantile|9|484|11.6|56.3|23.2|36.4|2.1|0.46
4000|Tapioca ou perles du Japon, cru|Tapioca ou Perles du Japon, cru|10|354|0.2|87.8|0|3.4|0.9|0
4002|Pomme de terre, sans peau, rôtie/cuite au four|Pomme de terre|10|92|2|20.1|0.1|1.7|1.5|0
4003|Pomme de terre, bouillie/cuite à l’eau|Pomme de terre|10|81|1.8|16.8|0.3|0.9|1.8|0.05
4004|Chips de pommes de terre nature ou aromatisées|Chips|10|532|6|51|32.7|1.5|4.7|1.35
4007|Pomme de terre nouvelle ou primeur, bouillie/cuite à l’eau|Pomme de terre nouvelle|10|72|1.4|15|0.3|1|1.6|0.03
4008|Pomme de terre, sans peau, crue|Pomme de terre, crue|10|80|2|16.2|0.1|0.8|2.2|0
4011|Pomme de terre, appertisée, égouttée|Pomme de terre conserve|10|57|1.6|10.7|0.4|0.7|2.1|0.15
4013|Pomme de terre noisette, surgelée, à cuire|Pomme de terre noisette, crue|10|179|2.4|25.3|7|0.6|2.4|0.95
4014|Pomme de terre vapeur, sous vide||10|76|1.8|15.8|0.2|0.5|2|0.14
4015|Pomme de terre poêlée, avec matière grasse|Pomme de terre sautée|10|137|2.5|17.3|5.7|2.2|2.6|0.51
4016|Flocons de pomme de terre, au lait ou à la crème, déshydratés|Pomme de terre, flocons déshydratés, au lait ou à la crème|10|376|10.1|71|4|6|8|0.18
4017|Purée de pomme de terre, à base de flocons, reconstituée avec lait entier et matière grasse|Purée de pomme de terre, lait entier, matière grasse|10|107|1.9|12.6|5.2|1.7|1.5|0.56
4018|Purée de pomme de terre, avec lait et beurre, sans sel ajouté|Purée de pomme de terre, lait, beurre|10|95|1.9|15.7|2.4|1.5|1.5|0.11
4019|Purée de pomme de terre, à base de flocons, reconstituée avec lait demi-écrémé et eau, non salée|Purée de pomme de terre, lait, eau|10|68|2.6|12.4|0.5|1.8|1.8|0.23
4020|Pomme de terre dauphine, surgelée, à cuire|Pomme de terre dauphine, crue|10|242|4.2|19.7|15.7|3.2|2.3|1.15
4021|Pomme de terre dauphine, surgelée, cuite|Pomme de terre dauphine|10|302|4.5|30.2|17.7|3.5|2|1.32
4022|Flocons de pomme de terre, nature, déshydratés|Pomme de terre, flocons déshydratés, nature|10|346|8|73.5|0.4|2.4|8.1|0.55
4023|Pomme de terre nouvelle ou primeur, crue|Pomme de terre nouvelle, crue|10|76|1.9|15.8|0.3|0.2|1.4|0.06
4025|Potatoes ou wedges ou quartiers de pommes de terre épicés, surgelées, cuites|Potatœs ou Wedges, country potatœs|10|175|3.2|25.3|5.8|0|3.4|0.76
4026|Pomme de terre, rôtie/cuite au four|Pomme de terre|10|91|2.5|19|0.1|1.2|2.2|0.03
4027|Pomme de terre sautée/poêlée/rissolée, préfrite, surgelée, cuite|Pomme de terre rissolée|10|156|2.8|23|4.8|0|4|0.19
4028|Pomme de terre de conservation, sans peau, bouillie/cuite à l’eau|Pomme de terre de conservation, sans peau|10|73|1.8|15.4|0.2|0.1|1.9|0.01
4029|Pomme de terre nouvelle ou primeur, bouillie/cuite à l’eau, sans peau|Pomme de terre primeur|10|71|1.8|14.9|0.1||2.1|
4030|Frites de pommes de terre, surgelées, rôties/cuites au four|Frites|10|213|3.8|32.6|6.6|0.2|4.2|0.39
4032|Frites de pommes de terre, surgelées, cuites en friteuse|Frites|10|258|3.3|32.7|11.9|0.6|3.9|0.07
4034|Pomme de terre duchesse, surgelée, cuite|Pomme de terre duchesse|10|218|3.4|29.6|8.5|0.2|4.8|0.99
4035|Pomme de terre noisette, surgelée, cuite|Pomme de terre noisette|10|191|2.8|28.4|6.6|0.2|3.4|0.87
4036|Pomme de terre sautée/poêlée/rissolée à la graisse de canard|Pomme de terre sautée/poêlée à la graisse de canard|10|200|2.4|20.8|11.4|1.5|2.3|0.65
4037|Chips de pommes de terre nature ou aromatisées, à l’ancienne|Chips à l’ancienne|10|551|5.6|46.7|36.9|1|4.7|1.41
4038|Chips de pommes de terre nature ou aromatisées, allégées en matière grasse (et assimilés )|Chips allégées en matière grasse|10|481|6.6|61.4|22.1|1.4|4.8|1.08
4039|Rostis ou galette de pomme de terre|Rostis|10|182|2.4|22.5|8.3|0.2|3.3|0.82
4040|Purée de pomme de terre, avec lait et beurre, salée||10|117|2|11.3|6.7|1.3|1.8|0.6
4041|Aligot (purée de pomme de terre à la tomme fraîche), préemballé|Aligot|11|195|8.1|9.5|13.3|0.6|1.3|1
4042|Pomme de terre duchesse, surgelée, à cuire|Pomme de terre duchesse, crue|10|157|2.4|21.4|6.3|0.4|2.5|0.86
4043|Pomme de terre sautée/poêlée/rissolée, préfrite, surgelée, à cuire|Pomme de terre rissolée, crue|10|137|2.4|20.4|4.5|0.6|2.5|0.18
4044|Frites de pommes de terre, surgelées, préfrites, pour cuisson au four|Frites surgelées|10|142|2.4|21|4.7|0.4|2.8|0.36
4045|Frites de pommes de terre, surgelées, préfrites, pour cuisson micro-onde|Frites surgelées|10|223|3.3|27.2|10.2|0.4|4.4|0.23
4046|Frites de pommes de terre, surgelées, préfrites, pour cuisson en friteuse|Frites surgelées|10|244|3.1|29.1|12.1|0.5|3.4|0.12
4047|Purée de pomme de terre (aliment moyen)|Purée|10|97|2.1|13|3.7|1.5|1.6|0.37
4048|Pomme de terre, cuite (aliment moyen)|Pomme de terre|10|95|2|17.2|1.6|0.8|2.1|0.12
4049|Croquette de pomme de terre, surgelée, à cuire|kid smile gaufre alphabet rigolo|10|164|2.5|22.4|6.6|0.6|2.4|0.8
4050|Chips de pommes de terre nature ou aromatisées, sans sel ajouté|Chips|10|503|6.2|47.6|30.8|0.8|5|0.03
4051|Poêlée de pommes de terre à la sarladaise (graisse de canard, ail et persil), surgelée, à cuire||10|203|2.3|20.9|11.6|1.2|2.8|0.66
4052|Potatoes ou wedges ou quartiers de pommes de terre épicés, surgelées, à cuire|country|10|141|2.5|20.3|5|0.5|2.6|0.62
4053|Pomme de terre grenaille, préfrite, surgelée, à cuire||10|133|2.4|17.9|5.3|2.2|2.2|0.42
4090|Fécule de pomme de terre||12|348|0|86.3|0.2||0.6|0.01
4101|Patate douce, crue||10|81|1.6|17.1|0.1|4.2|3|0.14
4102|Patate douce, cuite|Patate douce|10|79|1.7|16.3|0.1|6.1|2.9|0.08
4103|Patate douce, purée, cuisinée à la crème||10|80|1.1|12.1|2|7.5|4.5|0.56
5000|Bière brune||13|40|0.4|4.1|0|4.1|0|0.03
5001|Bière "coeur de marché" (4-5° alcool)|Bière 4 5|13|39|0.4|3.1|0|0.1|0|0
5002|Bière forte (>8° alcool)|Bière forte 8|13|62|0.5|4.6|0||0|0.02
5003|Cidre (aliment moyen)|Cidre|13|36|0.1|3.7|0.1|3.2|0|0.01
5004|Panaché (limonade et bière)|Panaché|2|39|0|6.3|0|5.4|0|0.01
5005|Panaché préemballé (<1° alc.), aromatisé ou non|Panaché, Monaco sans alcool|2|32|0|7.1|0|6.5|0.2|0.01
5006|Cidre brut||13|36|0|2.6|0|2.2|0|0.01
5007|Cidre doux||13|39|0.2|6.4|0.3|5.8|0|0.01
5008|Bière faiblement alcoolisée (3° alcool)|Bière 3|13|35|0.3|4.6|0|1.3|0|0
5009|Bière blanche||13|61|0.5|7.5|0.2|0|0.5|0.01
5010|Bière "spéciale" (5-6° alcool)|Bière 5 6|13|56|0.5|4.5|0|0|0|0
5011|Bière "de spécialités" ou d’abbaye, régionales ou d’une brasserie (degré d’alcool variable)|Bière abbaye|13|47|0.5|3.2|0|0.2|0|0.01
5020|Cidre traditionnel||13|32|0|1.9|0|1.6|0|0.01
5021|Cidre bouché demi-sec|Cidre bouché|13|44|0.2|4.4|0.3|3.7|0|0.01
5022|Cidre aromatisé aux fruits|Cidre aromatisé|13|38|0.2|7.1|0.3|6.6|0|0.01
5029|Bière sans alcool, sucrée, aromatisée ou au jus de fruits|Tourtel twist|13|31|0.2|7.4|0|5.5|0.2|0
5030|Bière sans alcool (<1,2° alcool) et sans sucres ajoutés, aromatisée ou non|Bière sans alcool|13|29|0.2|6.1|0.1|3.3|0.2|0.01
5100|Pétillant de fruits|Vin de fruits|1|66|0|7|0|7|0|0.01
5201|Vin blanc mousseux||1|72|0.1|1.8|0|1.8|0|0
5207|Champagne|Champagne mousseux crémant|1|76|0.3|1.4|0|1.4|0|0
5209|Vin blanc mousseux aromatisé||1|84|0.2|5.1|0|5.1|0|0.03
5210|Vin (aliment moyen)|Vin|1|77|0.2|1|0.1|0.8|0.3|0.61
5214|Vin rouge||1|76|0.2|0|0.2|0|0.5|1
5215|Vin blanc sec|vin blanc|1|55|0.2|0.2|0|0.2|0|0.01
5216|Vin rosé||1|69|0.1|1.4|0|1.4|0|0.01
5217|Vin cuisiné (alcool évaporé)||14|15|0.1|3.7|0||0|0.01
5219|Alcool fort (type rhum), cuisiné (alcool évaporé)||14|0|0|0|0|0|0|0
6001|Bœuf, côte crue|Bœuf, côte, crue|15|251|18.7|0|19.6|0|0|0.16
6002|Bœuf, épaule crue|Bœuf, épaule, crue|15|130|21.4|0|5|0|0|0.18
6003|Bœuf, basse-côte crue|Bœuf basse-côte|15|201|19|1.4|13.2|0.2|0|0.17
6100|Bœuf, entrecôte, partie maigre grillée/poêlée|Bœuf, entrecôte|15|198|25.5|0|10.7|0|0|0.15
6101|Bœuf braisé|Bœuf, cuit|15|240|32.1|0|12.4|0|0|0.15
6102|Bœuf, gîte à la noix cru|Bœuf, gîte à la noix, cru|15|187|20.7|0|11.5|0|0|0.14
6103|Bœuf, entrecôte crue|Bœuf, entrecôte, crue|15|231|19.4|0|17.1|0|0|0.07
6104|Bœuf, gîte à la noix cuit|Bœuf, gîte à la noix|15|102|21|0.2|1.9|0|0|
6105|Bœuf, faux-filet rôti/cuit au four|Bœuf, faux-filet|15|194|28.8|0|8.7|0|0|
6106|Bœuf, rond de gîte cru|Bœuf, rond de gîte, cru|15|111|22.9|0.4|2|0.2|0|0.15
6110|Bœuf, faux-filet grillé/poêlé|Bœuf, faux-filet|15|182|27.1|0|8.2|0|0|0.14
6111|Bœuf, faux-filet cru|Bœuf, faux-filet, cru|15|152|22.3|0.6|6.7|0|0|0.08
6116|Bœuf, filet cru|Bœuf filet|15|132|21.6|0.2|5|0.2|0|0.15
6122|Bœuf, plat de côtes cru|Bœuf, plat de côtes, cru|15|287|18.4|0|23.7|0|0|0.12
6123|Bœuf, plat de côtes braisé ou bouilli/cuit à l’eau|Bœuf, plat de côtes|15|269|37.3|0|13.3|0|0|0.13
6130|Bœuf, hampe crue|Bœuf, hampe, crue|15|154|19|0|8.6|0|0|0.15
6131|Bœuf, hampe grillée/poêlée|Bœuf, hampe|15|174|21.6|0|9.8|0|0|
6140|Bœuf, joue crue|Bœuf, joue, crue|15|136|22.3|0.4|5|0|0|0.18
6141|Bœuf, joue, braisée ou bouillie/cuite à l’eau|Bœuf, joue|15|236|39.2|0|8.8|0|0|
6151|Bœuf, jarret bouilli/cuit à l’eau|Bœuf, jarret|15|161|31|0|4.1|0|0|
6160|Bœuf, tende de tranche crue|Bœuf, tende de tranche, crue|15|116|23.1|0.6|2.3|0|0|0.08
6161|Bœuf, tende de tranche grillée/poêlée|Bœuf, tende de tranche|15|141|28.7|0|2.9|0|0|
6162|Bœuf, tende de tranche rôtie/cuite au four|Bœuf, tende de tranche|15|146|29.8|0|3|0|0|
6200|Bœuf, steak ou bifteck grillé/poêlé|Bœuf, steak ou bifteck|15|128|27.6|0|1.9|0|0|0.16
6201|Bœuf, steak ou bifteck cru|Bœuf, steak ou bifteck, cru|15|229|18.7|0.1|17.2|0|0|0.15
6202|Bœuf, boule de macreuse crue|Bœuf, boule de macreuse, crue|15|118|21.8|0|3.4|0|0|0.1
6204|Bœuf, onglet cru|Bœuf, onglet, cru|15|138|19.9|0.6|6.2|0.2|0|0.18
6205|Bœuf, onglet grillé/poêlé|Bœuf, onglet|15|171|23|0|8.8|0|0|
6206|Bœuf, rumsteck cru|Bœuf, rumsteck, cru|15|118|23.5|0.4|2.5|0|0|0.14
6207|Bœuf, rumsteck grillé/poêlé|Bœuf, rumsteck, cuit|15|138|29|0|2.1|0|0|0.16
6208|Bœuf, boule de macreuse grillée/poêlée|Bœuf, boule de macreuse|15|144|26.7|0|4.1|0|0|
6210|Bœuf, rosbif rôti/cuit au four|Bœuf, rosbif|15|126|24.1|0.3|3.2|0|0|0.05
6211|Bœuf, bavette d’aloyau grillée/poêlée|Bœuf, bavette d’aloyau|15|162|25|0|6.9|0|0|
6212|Bœuf, bavette d’aloyau crue|Bœuf, bavette d’aloyau, crue|15|133|20.4|0|5.7|0|0|0.09
6214|Bœuf, boule de macreuse rôtie/cuite au four|Bœuf, boule de macreuse|15|147|27.3|0|4.2|0|0|
6230|Bœuf, à bourguignon ou pot-au-feu, cuit|Bœuf, à bourguignon ou pot-au-feu|15|172|34|0|4|0|0|0.15
6231|Bœuf, à bourguignon ou pot-au-feu, cru||15|164|24|0|7.5|0|0|0.1
6240|Bœuf, collier cru|Bœuf, collier, cru|15|198|20.1|0.8|12.7|0.2|0|0.17
6241|Bœuf, collier braisé|Bœuf, collier, cuit|15|184|33|0|5.8|0|0|
6250|Bœuf, steak haché 5% MG cru|Bœuf haché 5|15|130|21.9|0.3|4.6|0|0|0.1
6251|Bœuf, steak haché 5% MG cuit|Bœuf haché 5|15|155|25.5|0|5.8|0|0|0.16
6252|Bœuf, steak haché 10% MG cru|Bœuf haché 10|15|170|20|0|10|0|0|0.17
6253|Bœuf, steak haché 10% MG cuit|Bœuf haché 10|15|210|26.1|0|11.8|0|0|0.17
6254|Bœuf, steak haché 15% MG cru|Bœuf haché 15|15|215|20.2|0.5|14.8|0|0|0.1
6255|Bœuf, steak haché 15% MG cuit|Bœuf haché 15|15|239|23.6|0|16.1|0|0|0.21
6256|Bœuf, steak haché 20% MG cru|Bœuf haché 20|15|249|17.2|0|20|0|0|0.17
6257|Bœuf, steak haché 20% MG cuit|Bœuf haché 20|15|265|23|0|19.2|0|0|0.19
6259|Bœuf, steak haché, cuit (aliment moyen)|Bœuf haché|15|229|23.8|0|14.9|0|0|0.2
6270|Bœuf, paleron cru|Bœuf, paleron, cru|15|144|21.2|0|6.5|0|0|0.12
6271|Bœuf, paleron, braisé ou bouilli/cuit à l’eau|Bœuf, paleron|15|251|36.8|0.2|11.4|0|0|0.17
6310|Bœuf, queue bouillie/cuite à l’eau|Bœuf, queue|15|196|28|0|9.3|0|0|
6311|Bœuf, queue crue|Bœuf queue|15|203|21.5|0.2|12.9|0.2|0|0.28
6510|Veau, côte crue|Veau, côte, crue|15|189|18.3|0|12.9|0|0|0.11
6511|Veau, côte grillée/poêlée|Veau, côte|15|156|25.1|0|6.2|0|0|0.25
6512|Veau, carré grillé/poêlé|Veau, carré,|15|171|28|0|6.6|0|0|
6513|Veau, carré cru|Veau, carré, cru|15|128|19.3|0.4|5.4|0|0|0.21
6520|Veau, escalope cuite|Veau, escalope|15|147|31|0|2.5|0|0|0.15
6521|Veau, escalope crue|Veau, escalope, crue|15|114|20.5|0.6|3.3|0|0|0.1
6522|Veau, noix,crue|Veau, noix, crue|15|111|21.8|0|2.6|0|0|0.16
6523|Veau, noix grillée/poêlée|Veau, noix|15|147|29.1|0|3.4|0|0|
6524|Veau, noix rôtie/cuite au four|Veau, noix|15|147|29.1|0|3.4|0|0|
6530|Veau, filet cru|Veau, filet, cru|15|95|20.6|0|1.4|0|0|0.24
6531|Veau, filet rôti/cuit au four|Veau, filet|15|212|24.8|0.5|12.3|0|0|0.23
6535|Veau, steak haché 20% MG cru|Veau, steak haché 20% MG, cru|15|243|16.7|0.4|19.5|0|0|0.19
6536|Veau, steak haché 15% MG cru|Veau, steak haché 15% MG, cru|15|208|18.2|0|15|0|0|0.17
6540|Veau, poitrine crue|Veau, poitrine, crue|15|203|17.5|0|14.8|0|0|0.18
6550|Veau, rôti cru|Veau, rôti, cru|15|145|27.3|0|4|0|0|0.2
6551|Veau, rôti cuit|Veau, rôti|15|143|28.1|0|3.4|0|0|0.17
6560|Veau, épaule crue|Veau, épaule, crue|15|124|20.7|0|4.6|0|0|0.15
6562|Veau, épaule grillée/poêlée|Veau, épaule,|15|166|27.6|0|6.2|0|0|
6563|Veau, épaule braisée ou bouillie|Veau, épaule|15|219|36.4|0|8.1|0|0|
6564|Veau, viande, cuite (aliment moyen)|Veau|15|164|29.1|0|5.2|0|0|0.19
6580|Veau, pied cru|Veau, pied, cru|15|184|19.1|0|12|0|0|0.12
6581|Veau, jarret braisé ou bouilli|Veau, jarret|15|207|37.4|0|6.4|0|0|
6582|Veau, tête, bouillie/cuite à l’eau|Veau, tête|15|187|21|0|11.4|0|0|
6583|Veau, jarret cru|Veau, jarret, cru|15|118|21.3|0|3.7|0|0|0.21
6584|Viande blanche, cuite (aliment moyen)|Viande blanche|16|177|28|0.1|7.1|0|0|0.18
6585|Viande rouge, cuite (aliment moyen)|Viande rouge|16|170|26.3|0|7.2|0|0|0.21
6590|Veau, collier cru|Veau, collier, cru|15|133|19.8|0|5.9|0|0|0.15
6591|Veau, collier braisé ou bouilli|Veau, collier|15|233|34.9|0|10.4|0|0|
6900|Cheval, viande crue|Cheval, viande, crue|17|132|20.2|0.5|5.5|0|0|0.14
6901|Cheval, steak ou bifteck cru|Cheval, steak, cru|17|129|21.4|0.4|4.6|0|0|0.13
6902|Cheval, viande rôtie/cuite au four|Cheval, viande|17|138|28|0|2.9|0|0|0.1
6903|Cheval, tende de tranche crue|Cheval, tende de tranche, crue|17|106|22.7|0|1.7|0|0|
6904|Cheval, faux-filet cru|Cheval, faux-filet, cru|17|121|22.2|0|3.6|0|0|
6905|Cheval, entrecôte crue|Cheval, entrecôte, crue|17|118|22.1|0|3.3|0|0|
6906|Cheval, tende de tranche grillée/poêlée|Cheval, tende de tranche|17|135|27.9|0|2.6|0|0|
6907|Cheval, faux-filet grillé/poêlé|Cheval, faux-filet|17|163|26.6|0|6.3|0|0|
6908|Cheval, entrecôte grillée/poêlée|Cheval, entrecôte|17|169|28.2|0|6.2|0|0|
6909|Cheval, faux-filet rôti/cuit au four|Cheval, faux-filet|17|173|28.3|0|6.7|0|0|
6910|Cheval, tende de tranche rôtie/cuite au four|Cheval, tende de tranche|17|144|29.7|0|2.8|0|0|
6999|Viande cuite (aliment moyen)|Viande|16|174|27.2|0.1|7.2|0|0|0.2
7000|Pain (aliment moyen)|Pain|18|276|8.2|55|1.4|2.4|3.9|1.25
7001|Pain blanc (par ex. : baguette, boule…)|Baguette|18|287|8.3|58.3|1.4|2.3|2.7|1.25
7002|Pain au levain|Pain poilâne|18|261|7.4|53.1|1.3|2.4|2.1|1.25
7004|Pain blanc, passé au grille-pain|Pain grillé, pain toasté|19|317|9.5|64|1.3|1.4|3.7|1.51
7007|Pain de tradition française (par ex. : baguette, boule…)|Baguette tradition|18|279|8.2|56.7|1|2.1|3.8|1.27
7009|Pain blanc précuit, à finir de cuire, préemballé|Baguette|18|265|7.1|53.9|1.2|2.7|3.5|1.1
7010|Pain bis (à la farine T80 ou T110)|Pain bis|18|265|8.6|54|0.3|2.4|4.2|1.17
7013|Pain sans gluten précuit, à finir de cuire, préemballé|Baguette sans gluten|18|234|2.9|39.8|5.3|2.6|7.2|1.16
7098|Pain aux céréales et/ou aux graines, préemballé||18|282|8.3|39.7|7.6|4.9|5.8|1.15
7099|Pain de campagne, préemballé|Baguette de campagne préemballé|18|257|6.7|48.7|2.8|2.6|3.8|1.32
7100|Pain de campagne|Baguette de campagne|18|253|7.5|50|1.3|2.5|4.3|1.18
7106|Pain complet au seigle, préemballé|Pain au seigne complet tranché, préemballé|18|213|5.7|39.5|0.9|4.2|8.2|1.24
7107|Pain aux graines sans gluten, préemballé|Pain de mie aux graines|18|266|4.7|38.8|8.6|3|6.8|1.22
7109|Pain de mie complet, sans croûte, préemballé|Pain de mie, complet, sans croûte|18|245|7.1|42.8|3.2|5.9|6.6|1.12
7110|Pain complet ou intégral (à la farine T150)|Pain complet|18|234|8.7|41.2|1.7|2.4|7.3|1.17
7111|Pain de mie complet, préemballé|Pain de mie, complet|18|257|7.3|41.8|4.1|5.6|7.3|1.07
7113|Pain de mie aux céréales et/ou graines, préemballé|Pain de mie, multicéréale|18|290|8.8|43.5|6.6|5.6|5.9|1.07
7114|Pain azyme, préemballé|Hostie|18|372|10.7|74.9|1.7|3.1|5.4|0.08
7115|Pain au son||18|244|8.3|44.4|1.9|2|6.2|1.17
7116|Pain de mie blanc sans gluten, préemballé|Pain de mie sans gluten|18|242|3.4|41.2|5.1|5.2|7.4|0.99
7117|Pain de mie blanc, sans sucres ajoutés, préemballé|Pain de mie sans sucres|18|290|7|48.1|5.9|6.1|4|1.14
7125|Pain de seigle et froment|Pumpernickel, pain noir allemand|18|260|8.3|51.5|1|2.4|4.5|1.13
7130|Pain sans gluten, préemballé|Baguette sans gluten|18|249|4.6|37.1|6.6|5.9|9.9|1.08
7160|Pain blanc, sans sel ajouté|Baguette sans sel|18|282|8.7|57|1.2|4.5|2.7|0.01
7170|Pain panini||18|254|7.5|50.6|1.1|2.3|4.2|0.98
7180|Pain pita|Pita|18|249|7.5|48.8|1.5|2.5|3.7|1.2
7200|Pain de mie blanc, préemballé|Pain de mie, courant|18|279|7.1|50.4|4.4|6.1|2.8|1.07
7201|Pain de mie blanc, sans croûte, préemballé|Pain de mie, sans croûte|18|266|6.9|50.2|3.2|7.5|2.9|1.07
7210|Pain de mie brioché, préemballé|Pain de mie brioché|18|312|7.8|51.4|7.3|10.5|3|1.13
7225|Pain brioché ou viennois, artisanal||20|338|8.9|48.6|11.2|7.5|1.9|1.14
7255|Pain aux céréales et/ou graines|Pain céréales et graines|18|269|9.6|46.9|3.2|2.2|5.2|1.13
7256|Muffin anglais complet, petit pain spécial, préemballé|Muffin anglais, complet|18|205|10.9|31|1.7|7.9|8.1|0.92
7257|Muffin anglais, petit pain spécial, préemballé|Muffin anglais|18|228|9.1|42.5|1.1|6.2|3.8|0.9
7258|Pain bagel|Bagel pain rond|18|301|9.8|53|4.6|6.5|2.7|1.02
7259|Pain pour burger ou hot dog (bun), préemballé|Pain pour burger|18|283|8.2|47.2|4.9|6.5|3.5|1.13
7260|Pain blanc, fait maison (avec farine pour machine à pain)|Pain blanc maison|18|256|7.8|52.1|0.9||2.6|1.45
7261|Pain de campagne, fait maison (avec farine pour machine à pain)|Pain de campagne maison (avec farine pour machine à pain)|18|240|8|46.7|0.9||5.1|1.34
7262|Pain pour burger ou hot dog (bun) complet, préemballé|Pain pour burger complet|18|296|8.6|48.2|6.2|6.7|5.2|1.05
7263|Bretzel, pain frais|Bretzel|18|330|9.2|54.6|7.1|3.6|3.8|3.35
7300|Biscotte classique||19|394|10|73.2|5.4|6.9|4.3|1.36
7301|Biscotte briochée||19|440|8.6|72.1|11.3|9.9|5.7|1.15
7302|Biscotte au germe de blé|Biscotte|19|386|10.1|69.9|5.4|5.1|6.6|1.28
7310|Biscotte, sans sel ajouté|Biscotte sans sel|19|402|10.6|74.7|5.1|6.9|5.6|0.01
7330|Biscotte aux céréales|Biscotte multicéréale|19|404|11.5|68.1|7.3|4.8|7.6|1.79
7340|Biscotte au blé complet|Biscotte complète, biscotte au son, biscotte riche en fibre|19|389|11.3|66|5.9|5|11|1.23
7347|Cracker de table aux graines||19|445|14.3|49.9|17.7|1.7|11.6|1.86
7348|Cracker de table au fromage et aux graines|Cracker de table emmental graine de courge|19|455|17.9|47.3|18.5|2.2|10.4|1.87
7349|Cracker de table au blé complet||19|436|12.6|55.6|15.4|4.8|10.1|1.58
7351|Cracker de table au froment|Crackers de table au froment|19|442|10.4|68.6|12.3|1.6|4.1|1.87
7352|Galette de riz complet soufflé|Galette de riz soufflé complet|19|381|8.4|77.9|3|0.6|3.4|0.22
7353|Galette de céréales soufflées|Galettes multicéréales soufflées|19|388|10.1|77.9|2.9|0.9|3.7|0.21
7354|Galette de maïs soufflé||19|387|7|83.5|1.9|0.7|3|0.36
7355|Galette de riz soufflé, nappée de chocolat|Galette de riz soufflé au chocolat|21|494|7.3|60.7|23.2|26.3|5.1|0.05
7356|Galette de maïs soufflé, nappée de chocolat|Galette de riz soufflé au chocolat|21|481|7.3|63.2|20.8|22.8|5|0.06
7357|Galette de céréale(s) soufflée(s), aux graines||19|382|8.5|77.7|3.9|0.6|4.6|0.43
7359|Tartine croustillante au seigle, source ou riche en fibres|Wasa fibres, authetique, complète|19|342|9.3|57.4|3|2|21.9|0.99
7399|Toast ou pain grillé brioché aux raisins secs, tranches, préemballé|Pain grillé brioché aux raisins secs|19|405|10.7|74.3|5.9|18.8|4|0.62
7400|Pain grillé au froment, tranches, préemballé|Pain grillé, tranches, au froment|19|399|9.8|71.8|6.2|3.2|6.4|1.48
7402|Pain grillé au blé complet, tranches, préemballé||19|390|10.3|69.4|5.6|3|8|1.7
7403|Pain grillé brioché, tranches, préemballé|Pain grillé brioché|19|427|10.2|67.6|11.3|8.4|4.9|1.04
7407|Petit pain grillé suédois au froment|Krisprolls|19|411|8.7|71.6|8.4|9.3|5.2|0.86
7409|Petit pain grillé suédois aux céréales et graines|Krisprolls aux graines de lin|19|404|10.4|68.6|8.1|3.2|5.1|1.16
7410|Tartine craquante extrudée, classique|Cracotte|19|385|9|75.8|3.6|7.8|4.8|1.6
7412|Tartine craquante, extrudée et grillée, fourrée au chocolat|Cracotte, Craquinette, chocolat choco-noisette|21|445|7.9|65.4|15.6|29.7|5.3|0.19
7413|Tartine craquante, extrudée et grillée, fourrée aux fruits|Cracotte, Craquinette, fraise framboise|21|372|4.2|74.9|5.1|31.3|2.6|0.23
7414|Tartine craquante extrudées, source ou riche en fibres|Cracotte fibres|19|376|9.9|71.3|3.5|5.1|7.2|1.32
7419|Petit pain grillé suédois au blé complet, sans sucres ajoutés|Krisprolls au blé complet sans sucres|19|391|10.8|65|7.2|3.1|9.4|1.41
7420|Petit pain grillé suédois au blé complet|Krisprolls au blé complet|19|402|9.7|65.8|8.6|5.7|9.3|1.27
7421|Petit pain grillé suédois aux fruits|Krisprolls aux fruits|19|386|8.8|73.8|4.9|11.5|3.8|1
7422|Petit pain grillé suédois brioché|Krisprolls brioché|19|421|9.4|69.4|10.6|8.8|3.3|1.01
7425|Pain grillé aux céréales, tranches, préemballé|Pain grillé, tranches, multicéréale|19|417|12.8|70|7.3|7|7.5|1.58
7431|Croûton, à tartiner, préemballé|Croûtons à tartiner|19|374|12.3|70|2.9|7.5|7|1.3
7432|Croûton nature, préemballé|Croûtons|19|459|9.2|62.4|17.9|3.6|3.7|1.83
7500|Chapelure||19|365|9.4|74.3|1.6|4.3|5.4|0.72
7525|Gressin, nature (sans sésame)|Gressins|19|428|11.4|68.8|10.5|1.9|4.2|1.94
7600|Viennoiserie (aliment moyen)||20|385|7.6|49|17|12.9|2.4|1.03
7603|Croissant, sans précision (aliment moyen)||20|417|6.6|46.2|22.1|7.5|2.4|1.19
7615|Croissant ordinaire, artisanal||20|412|6.3|47.6|21.1|7.9|1.8|1.31
7616|Croissant ordinaire, préemballé||20|398|7|46.7|19.1|8.3|4.1|1.16
7619|Croissant pur beurre, sans précision (aliment moyen)||20|420|6.6|45.7|22.6|7.3|2.5|1.16
7620|Croissant pur beurre, artisanal||20|420|6.6|45.7|22.6|7.3|2.5|1.16
7621|Croissant pur beurre, préemballé||20|388|6.3|45.7|18.9|9.8|3.7|0.91
7650|Croissant aux amandes, artisanal||20|449|7.6|36.5|29.1|14.4|3.7|0.79
7710|Pain au lait, artisanal||20|376|8.6|49|15.4|9.6|1.5|1.1
7711|Pain au lait, préemballé||20|357|8.7|50.5|12.3|11.5|3.5|1.06
7712|Pain au lait aux pépites de chocolat, préemballé|Pitch, pain au lait fourré au chocolat|20|375|8.2|49.6|14.7|18.9|3.8|0.9
7719|Panettone (brioche italienne aux raisins secs et écorces d’orange confite), préemballée|Kougloff|20|352|6.9|50.6|12.7|25.9|3.4|0.46
7720|Pain aux raisins (viennoiserie), artisanal|Escargot, couque, pain russe, schneck, scone, aux raisins|20|345|5.8|53.4|11.5|20.9|1.4|0.81
7730|Pain au chocolat, artisanal|Chocolatine|20|423|7.5|45.4|22.5|12.8|3|0.98
7733|Pain au chocolat, préemballé|Chocolatine|20|421|6.3|48.6|21.4|13|2.7|0.98
7735|Brioche (ou briochettes) aux pépites de chocolat ou fourrée au chocolat, préemballée|Pitch, brioche suisse|20|352|8.2|51.1|12.1|17.4|3|0.91
7738|Brioche fourrée aux fruits, préemballée|Kougloff, panettone|20|326|5.8|52.4|9|24.4|5.5|0.99
7739|Brioche fourrée crème pâtissière (type "chinois"), préemballée||20|267|5.8|45.7|6|20.3|3.4|0.83
7740|Brioche nature, préemballée||20|356|8|52.7|12.1|14.5|2.1|0.98
7742|Brioche nature, artisanale||20|420|11.3|50.7|19.1|5.7|0.2|1.47
7744|Couronne des rois (brioche) aux fruits confits, préemballée|Christmas cake, couronne de Noël|20|353|7.2|52.8|12.3|19.6|1.4|0.89
7745|Brioche pur beurre (ex : gâche vendéenne) nature, préemballée||20|361|8.2|51.1|13.3|13|2|0.99
7746|Brioche, sans précision (aliment moyen)||20|363|8.4|52.1|13|13.9|1.9|1.04
7811|Focaccia, garnie||22|233|8|29.5|8.8|4.2|2.2|1.45
7812|Fougasse, garnie|Focaccia garnie|22|320|9.5|42.1|11.8|1.6|3.2|1.78
7813|Tortilla souple (à garnir), à base de maïs||18|316|6.1|58|5.6|2.4|3.6|1.4
7814|Cake salé (garniture : fromage, légumes, viande, poisson, volaille, etc.), préemballé|Cake salé (garniture : fromage, légumes, viande, poisson, volaille, etc.)|23|321|11.6|25.6|18.4|2.7|2.3|1.64
7815|Tortilla souple (à garnir), à base de blé||18|320|8|53|7.5|2.1|2.9|1.41
8000|Rillettes traditionnelles de porc||24|391|13|3.7|36|0|0|0.85
8001|Rillettes pur porc||24|413|16.7|0.1|38.3|0.1|0.2|0.97
8002|Rillettes supérieures de porc||24|402|15.5|0.2|37.7|0.1|0.1|1.13
8010|Rillettes de Tours (porc)|Rillettes de Tours|24|522|18|0.1|50||0|
8015|Rillettes du Mans (porc)|Rillettes du Mans|24|420|15.6|4.8|37.6|0.1|0.2|1.28
8025|Rillettes pur oie||24|417|14.7|0.1|39.8||0|1.3
8026|Rillettes de canard||24|377|15.3|1|34.6|0|0|1.25
8030|Rillettes d’oie||24|364|14.9|1|33.4||0|1.29
8040|Rillettes de poulet||24|340|16.4|0.5|30.3|0.4|0.2|1.19
8059|Rillettes de crabe, préemballées|Rillettes de crabe|25|210|9.2|4.6|16.6|1.7|2.6|1.36
8080|Rillettes de poisson, préemballées|Rillettes de poisson|25|242|13.9|0|20.7|0.3|0|0.96
8081|Rillettes de saumon, préemballées|Rillettes de saumon|25|242|12.9|2.8|19.6|1.5|1.2|1.29
8082|Rillettes de thon, préemballées|Rillettes de thon|25|235|13.6|1.9|18.8|1.2|1.7|1.15
8083|Rillettes de maquereau, préemballées|Rillettes de maquereau|25|246|11|1|22|0|0|
8109|Confit de canard, viande (cuisse), sans peau, appertisé, réchauffé|Confit de canard|26|195|32|0|7.4|0|0|1.89
8110|Confit de canard, appertisé|Confit de canard|26|273|25.7|0.1|18.8|0.1|0.4|1.44
8111|Canard, magret fumé||26|362|18|0.5|32|0.5|0|2.75
8120|Confit de foie de porc||27|320|15.4|1.3|28.1|1|0.5|1.61
8125|Confit de foie de volaille||27|361|13.7|6.2|31|0.4|1|1.46
8201|Pâté au poivre vert||27|358|10.1|1.4|34.6||0|
8206|Pâté au jambon||27|302|14.7|1|26.5|0.4|0.4|1.68
8211|Pâté ou terrine de campagne||27|323|15.5|1.5|28.2|0.6|0|1.54
8212|Pâté ou terrine de campagne, à teneur réduite en sel||27|324|13.8|4.2|27.9|1.8|0.2|1.22
8214|Pâté breton||27|363|11|2.9|34|1|0.5|1.67
8232|Terrine de canard||27|322|13.2|5.6|27.1|0.5|0.5|1.39
8240|Pâté de lapin||27|286|14.7|1.7|24.5|0.7|0.1|1.45
8242|Terrine de lapin||27|266|19|6.4|18|1|1|1.68
8245|Pâté de gibier||27|293|14.2|3.3|24.7|1.7|0.5|1.83
8250|Pâté ou terrine aux champignons (forestier)||27|328|12.6|5.9|28.1|1.9|0.6|1.73
8290|Tarama, au saumon fumé, préemballé|Tarama|25|501|7.7|4.7|50|0.7|0.4|1.33
8291|Terrine de poisson, préemballée|Terrine de poisson|25|205|9|4.2|16.7|1.6|1.4|1.16
8292|Terrine de fruits de mer (par ex. de Saint-Jacques), avec ou sans poisson, préemballée|Terrine de fruits de mer|25|190|9.1|7.9|13.3|1.7|1.2|1.25
8293|Tarama, aux œufs de cabillaud, préemballé|Tarama|25|518|6.1|4|53|0.6|0.5|1.53
8296|Terrine ou mousse de légumes, premballée|Terrine ou mousse de légumes|28|140|6.7|5.5|9.6|1.3|2.5|1.46
8297|Flan de légumes aux œufs|Flan de légumes|28|210|5.4|4.1|18.6|2.1|2.3|0.89
8300|Pâté de foie de porc, supérieur||27|358|13|6.5|31|1.6|0.3|1.62
8305|Pâté de foie de porc||27|355|10.8|2.9|33.3|1.4|0.2|1.68
8312|Mousse de foie de porc supérieure ou crème de foie|Mousse de foie de porc supérieure ou Crème de foie|27|324|11.1|10.9|26.1|2.2|0.7|1.43
8313|Mousse de foie de porc||27|286|12|3.4|24.9|1.9|0.8|1.72
8315|Mousse de canard||27|394|10.1|7.1|36.1|2|0.5|1.58
8316|Pâté de foie de volaille||27|316|13.7|1.2|28.3|0.6|0.8|1.53
8321|Foie gras, canard, entier, cuit||26|526|8.4|0|54.6|0|0.3|1.11
8323|Foie gras, canard, bloc, sans morceaux||26|478|5.8|1.1|50|1.1|0.3|1.14
8324|Foie gras, canard, bloc, 30% de morceaux||26|488|6.9|2.2|50.1|1.4|0|1.29
8325|Foie gras, canard, bloc, 50% de morceaux||26|488|6.4|4.3|49.5|1.2|0|1.29
8326|Pâté de foie d’oie||27|459|11.4|4.7|43.8||0|1.74
8328|Foie gras, canard, cru|Foie gras de canard, cru|26|600|5.9|1.4|63.4|1.1|0|0.52
8331|Foie gras, canard, bloc (aliment moyen)|Foie gras|26|488|6.9|2.2|50.1|1.4|0|1.29
8332|Pâté (aliment moyen)|Pâté|27|325|14.6|1.9|28.7|0.8|0.1|1.58
8350|Galantine||26|109|22|1.3|1.7|1|0.4|2
8373|Roulade de porc pistachée||26|287|15.3|3|23.5|0.7|1.2|2.5
8391|Pâté en croûte||27|303|10|21.7|19.3|1.5|1.5|1.72
8395|Jambon en croûte||26|236|14.4|17.8|11.8|1.8|0.8|1.92
8400|Fromage de tête||26|184|13.8|3.1|12.9|0|0|2.35
8406|Salade de museau de porc, avec sauce, préemballée|Museau de porc vinaigrette|29|172|8.5|0.9|14.8|0.6|0.8|1.58
8407|Salade de cervelas, avec sauce, préemballée||29|259|7.6|1.9|24.2|1.3|1.3|1.75
8429|Jambon persillé en gelée|Jambon persillé|30|151|19|0.5|7.9|0.3|0|1.67
8450|Museau de bœuf||26|151|26.2|0|5.2|0|0|
8500|Andouille||26|211|18.4|0.3|15.1||0|2.08
8501|Andouille de Guéméné||26|234|18|0|18|0|0|
8504|Andouille, réchauffée à la poêle|Andouille cuite|26|270|22.5|0|20|0.1|0.5|2.82
8512|Andouille de Vire||26|238|19|0|18|0|0|
8550|Andouillette, à cuire|Andouillette|26|225|18.8|0.5|16.3|0.2|0.7|1.46
8551|Andouillette, grillée/poêlée|Andouillette cuite|26|301|24.5|0.5|22.3|0.1|0.5|2.73
8552|Andouillette de Troyes, à cuire|Andouillette de Troyes|26|256|19.7|1|19|0.2|0.9|1.97
8601|Tripes à la mode de Caen (estomac et pied de bœuf, carottes…), préemballées|Tripes à la mode de Caen|6|120|20.4|0.5|3.7|0|1.5|1.06
8612|Tripes à la tomate ou à la provençale, préemballées|Tripes à la tomate ou à la provençale|6|100|17.5|0.6|3.1|0.2|0|1.38
8703|Boudin noir, à cuire|Boudin noir|26|297|12.2|0.3|27.1|0.2|1.4|1.29
8704|Boudin noir, grillé/poêlé|Boudin noir cuit grillé|26|246|11.9|3.8|20.3|2.9|0|1.31
8705|Boudin, grillé/poêlé (aliment moyen)|Boudin|26|238|11.3|4.6|19.4|2.6|0|1.41
8742|Boudin antillais, à cuire|Boudin antillais|26|231|11.5|9.2|16.5|5.1|0|1.22
8800|Boudin blanc, grillé/poêlé|Boudin blanc cuit grillé|26|220|9.9|6.6|17.1|2|0|1.64
8801|Boudin blanc, à cuire||26|244|10|3.6|21|3.6|0|1.42
8803|Boudin blanc truffé, à cuire|Boudin blanc truffé, cru|26|247|10.6|9|18.4|1.7|1.4|1.63
8903|Quenelle de veau en sauce, appertisée|Quenelle de veau, en sauce|31|169|3.5|14.8|10.3|0.9|1.4|1.17
8910|Quenelle de volaille, à cuire|Quenelle de volaille, crue|31|189|9.4|14.7|10.1|1.2|1.1|0.74
8912|Quenelle de volaille en sauce, appertisée|Quenelle de volaille, en sauce|31|138|3.5|10.3|8.9|1.9|1.2|1.1
8932|Quenelle de poisson en sauce, appertisée|Quenelle de poisson, en sauce|31|135|3.8|10.5|8.5|1|0.7|1.11
8933|Quenelle de poisson, à cuire|Quenelle de poisson, crue|31|245|8.1|23.6|12.7|1.9|2.1|0.95
8937|Quenelle nature, à cuire|Quenelle nature, crue|31|226|6.9|14.7|15.1|0.7|1.1|0.88
9001|Épeautre, cru||32|344|14.6|59.5|2.4|6.7|10.7|0.02
9003|Blé de Khorasan, cru|Blé de Khorasan cru|32|342|14.5|59.5|2.1|7.7|11.1|0.01
9060|Blé dur complet, cru|Blé dur entier cru|32|342|13.7|59.3|2.5|1.8|11.8|0.01
9080|Blé dur complet, précuit, à cuire|Ebly cru|32|359|13.7|67.7|1.8|0.8|6.7|0.01
9081|Blé dur (grains entiers), précuit, cuit, sans sel ajouté|Ebly cuit|33|153|5.4|28.2|1.1|0.2|3.5|0.04
9082|Blé dur précuit, cuisiné, en sachet micro-ondable|Ebly sachet micro-ondable|34|188|4.9|29.6|4.8|2.2|2.6|1.16
9085|Nouilles asiatiques cuisinées (bœuf, poulet, légumes…) non instantanées|Nouilles asiatiques chinoises cuites|34|140|4.8|18.8|4.3|2|2.8|1.2
9100|Riz blanc, cru||32|350|7|77.5|0.8|0.1|1.5|0.01
9101|Riz blanc étuvé, cru||32|361|7.3|79.4|1|0.3|1.6|0.01
9102|Riz complet, cru||32|350|7|71.4|2.8|0|5|0.01
9103|Riz complet, cuit, sans sel ajouté|Riz complet|33|187|3.9|37.6|1.8|0.1|2.1|0.04
9104|Riz blanc, cuit, sans sel ajouté|Riz|33|155|3.1|33.2|0.7|0|1.4|0.04
9105|Riz blanc étuvé, cuit, sans sel ajouté|Riz blanc étuvé|33|146|3|31.7|0.6|0.1|1.1|0.01
9108|Riz sauvage, cru||32|344|11.1|69.2|0.9|0.9|5.9|0.01
9109|Riz rouge, cru||32|352|8|70.6|3|0|4.5|0.03
9110|Riz rouge, cuit, sans sel ajouté|Riz rouge|33|141|3.5|28.2|0.7|0|4|0.01
9111|Riz sauvage, cuit, sans sel ajouté|Riz sauvage|33|102|3.8|19.7|0.3|0.7|1.8|0.01
9113|Riz semi-complet, cuit, sans sel ajouté||33|165|3.6|34.4|1|0|1.7|0.06
9119|Riz thaï ou basmati, cru||32|351|7.1|78.4|0.6|0|1.1|0.03
9121|Riz, mélange de variétés (blanc, complet, rouge, sauvage, etc.), cru||32|355|7.1|78.1|1|0.5|1.5|0.03
9124|Riz thaï, cuit, sans sel ajouté|Riz thaï|33|143|2.4|31.4|0.8|0|0.2|0.04
9125|Riz basmati, cuit, sans sel ajouté|Riz basmati|33|148|3|32.9|0.4|0|0.2|0.04
9230|Pop-corn ou maïs éclaté, à l’huile, salé|Pop-corn salé, à l’huile|35|477|8.3|50.2|24.6|2|10.6|2.61
9231|Pop-corn ou maïs éclaté, sans huile, non salé|Pop-corn non salé|35|419|11|59.7|12.3|0.6|12.8|0.02
9232|Pop-corn ou maïs éclaté, au caramel|Pop-corn caramel|35|421|6.5|73.2|9.8|35.9|6.8|0.08
9310|Avoine, crue|Avoine|32|378|16.9|55.7|6.9|1.2|10.6|0.01
9313|Flocons d’avoine bouillis/cuits à l’eau|porridge à l’eau|33|69|2.5|10.3|1.5|0.2|1.7|0.01
9320|Orge complète, crue|Orge entière, crue|32|334|12.5|56.2|2.3|0.8|17.3|0.03
9321|Orge perlée, crue||32|346|9.9|68.6|1.2|0.8|9.1|0.02
9322|Orge perlée, bouilli/cuite à l’eau, sans sel ajouté|Orge perlée|33|119|2.3|24.4|0.4|0.3|3.8|0.01
9330|Mil complet, cru|Mil entier, cru|32|360|11|64.3|4.2||8.5|0.01
9331|Mil, cuit, sans sel ajouté|Mil|33|116|3.5|22.4|1|0.1|1.3|0.01
9340|Quinoa, cru||32|358|13.2|58.1|6.1||7|0.01
9341|Quinoa, bouilli/cuit à l’eau, sans sel ajouté|Quinoa|33|149|4.7|27.9|1.1|0.9|3.8|0.01
9345|Amarante, crue||32|369|13.5|58.6|7|1.7|6.7|0.01
9360|Sorgho complet, cru|Sorgho entier, cru|32|349|10.6|65.4|3.5|2.5|6.7|0.01
9380|Sarrasin complet, cru|Sarrasin entier, cru|32|362|13.3|67.5|3.4||4|0
9390|Seigle complet, cru|Seigle entier, cru|32|332|10.3|60.8|1.6|1|15.1|0.01
9410|Farine de blé tendre ou froment T110|Farine de blé|12|343|9.6|68.6|1.5|1.6|6.8|0.07
9415|Farine de blé tendre ou froment T150|Farine de blé|12|342|11.4|64.9|1.5|1.8|10.2|0.04
9435|Farine de blé tendre ou froment T65|Farine de blé|12|346|10|71.5|1|1.5|3.5|0.03
9436|Farine de blé tendre ou froment T55 (pour pains)|Farine|12|350|9|73.7|1|1.5|3.2|0.07
9437|Farine de blé tendre ou froment avec levure incorporée|Farine de blé|12|350|9.1|74|1|2.5|2.5|
9440|Farine de blé tendre ou froment T45 (pour pâtisserie)|Farine|12|355|8.4|76.5|0.8|0.4|2.5|0.1
9445|Farine de blé tendre ou froment T80|Farine de blé|12|355|9.9|73.2|1.2|1.8|4.2|0
9480|Farine d’épeautre (grand épeautre)|Farine d’épeautre|12|352|11.4|64|3|1.3|9.3|0.07
9510|Amidon de maïs ou fécule de maïs|Maizéna|12|365|0.3|90.4|0.1|0|0.9|0.02
9520|Farine de riz||12|357|7.6|73.9|2.5|0.9|3.3|0.07
9530|Farine de seigle T170||12|315|15.9|44.8|2.2|2.3|23.8|0.01
9532|Farine de seigle T85||12|345|9.8|68.7|1.3|0.9|8|0.01
9533|Farine de seigle T130||12|344|7.2|70.9|1.1|1.6|9.5|0.01
9540|Farine de sarrasin||12|348|11.5|68.4|2.2|0|4.2|0.06
9545|Farine de maïs||12|362|5.6|80.9|1.4|0.6|1.9|0
9550|Farine d’orge||12|337|10.5|64.4|1.6|0.8|10.1|0.01
9555|Farine de millet||12|350|10.2|63.2|4.1|0.5|9.7|0.07
9570|Farine de châtaigne||12|362|5.7|70.4|3.4||12.6|
9580|Farine de pois chiche||12|359|22.4|47|6.7|10.9|10.8|0.16
9610|Semoule de blé dur, crue|Semoule de blé dur, crue couscous|32|350|11.8|69.8|1.3|1|3.7|0
9612|Mélange de céréales et légumes secs, cru|Mélange de céréales et légumineuses, cru|32|354|13.7|59|4|4.5|11|0.99
9614|Polenta ou semoule de maïs, précuite, à cuire|Polenta ou semoule de maïs, précuite, sèche|32|350|7.9|74|1.8|0|3.2|0
9615|Polenta ou semoule de maïs, cuite, sans sel ajouté|Polenta ou semoule de maïs|33|76|1.4|16.9|0.1|0.1|1.6|0.01
9621|Son de blé||14|270|14.8|22.7|3.9|2.4|42.9|0.01
9640|Son d’avoine||14|361|16.8|50.6|6.5|2.2|16.7|0.02
9641|Son de maïs||14|226|8.4|6.7|0.9|0|79|0.02
9643|Son de riz||14|398|14|28|20.9|0.9|21|0.01
9660|Germe de blé||14|375|27.2|35.1|9.5|10|16.3|0.02
9681|Graine de couscous (semoule de blé dur précuite), à cuire|Couscous cru|32|366|12.3|72.7|1.3|3.5|4.5|0.02
9683|Semoule ou graine de couscous, cuite, sans sel ajouté||33|164|5.8|31|0.9|3.4|2.8|0.04
9685|Semoule ou graine de couscous complète, cuite, sans sel ajouté||33|142|4.3|26.8|1|1.4|3.7|0.04
9686|Semoule ou graine de couscous semi-complète, cuite, sans sel ajouté||33|170|5.6|32.4|1|1.1|3.2|0.02
9690|Boulgour de blé, cru||32|347|11.7|65.8|1.4|0.4|10.5|0.04
9691|Boulgour de blé, cuit, sans sel ajouté|Boulgour de blé|33|131|4.3|24.1|1|0|3.7|0.03
9810|Pâtes sèches, standard, crues|Pâtes coquillette spaghetti|32|364|12|72.7|1.6|2.6|2.9|0.02
9811|Pâtes sèches, standard, cuites, sans sel ajouté|Pâtes coquillette spaghetti|33|167|6.1|31.4|1.1|0.9|2.2|0.05
9815|Pâtes fraîches, aux œufs, crues|Pâtes fraîches|32|283|10.1|53.8|1.9|2.5|3.2|0.35
9816|Pâtes fraîches, aux œufs, cuites, sans sel ajouté|Pâtes fraîches|33|168|5.8|32|1.3|0|1.5|0.04
9821|Pâtes sèches, aux œufs, crues|Pâtes aux œufs coquillette spaghetti|32|381|14|68|4.7|2.2|3.1|0.09
9822|Pâtes sèches, aux œufs, cuites, sans sel ajouté|Pâtes aux œufs coquillette spaghetti|33|134|4.6|23|2|0.8|2|0.01
9824|Pâtes sèches, sans gluten, cuites, sans sel ajouté|Pâtes sans gluten|33|163|3.1|34.4|1.1|0.5|1|0.01
9863|Pâtes ou nouilles asiatiques sèches, au blé et aux œufs, nature, crues|Nouilles asiatiques aromatisées, déshydratées|32|371|11.9|71|3|0.5|4|0.99
9870|Pâtes sèches, au blé complet, crues|Pâtes au blé complet coquillette spaghetti|32|353|11.8|67.6|2.2|1.8|6.1|0.02
9871|Pâtes sèches, au blé complet, cuites, sans sel ajouté|Pâtes au blé complet coquillette spaghetti|33|179|7.3|31.3|1.4|0.9|5.1|0.06
9874|Pâtes sèches, sans gluten, crues|Pâtes sans gluten crues|32|358|6.1|79|1.5|0.5|1|0.01
9875|Pâtes sèches, sans gluten (à base de riz et maïs), cuites, sans sel ajouté|Pâtes sans gluten|33|170|3.1|36.6|0.8|0|1.3|0.01
9876|Pâtes sèches, sans gluten (à base de lentilles corail), cuites, sans sel ajouté|Pâtes sans gluten|33|168|11.7|25.1|0.8|1|4.9|0.01
9877|Pâtes sèches, semi-complètes, cuites, sans sel ajouté|Pâtes au blé complet coquillette spaghetti|33|173|5.7|31.8|1.2|1|4.5|0.04
9900|Vermicelles de riz sèches, crues|Vermicelle de riz, sèche|32|365|7.4|80.5|1|0|1.2|0.03
9901|Vermicelle de riz, cuite, sans sel ajouté|Vermicelle de riz|33|87|1.4|20.1|0.2|0.1|0.2|0.02
9902|Vermicelles de soja sèches, crues|Vermicelle de soja, sèche|32|343|0.3|84.7|0.1|0|1.6|0.04
9903|Vermicelle de soja, cuite, sans sel ajouté|Vermicelle de soja|33|60|0.3|14.4|0.1|0|0.8|0.01
10000|Bigorneau, cuit||36|109|16.3|3|3.5|0|0|0.48
10001|Calmar ou calamar ou encornet, cru||37|77|14.4|2.2|1.2|0|0|0.61
10002|Calmar ou calamar ou encornet, à la romaine (beignet), préemballé|Beignet de calmar ou Calamar|25|229|8.7|26.7|9.5|2.5|1|2.13
10003|Coquille Saint-Jacques, noix et corail, crue||37|83|17|0.8|1.3|0|0|0.48
10004|Coquille Saint-Jacques, noix et corail, cuite|Coquille Saint-Jacques, noix et corail|36|110|20.2|3.2|1.8|0|0|0.46
10005|Crabe, miettes et ou pattes décortiquées, appertisé, égoutté|Crabe, miettes et ou pattes décortiquées, conserve, égoutté|25|98|18.1|4.2|1|0|0|1.64
10006|Crevette grise, cuite|Crevette grise|36|89|19.4|0.5|1.1|0|0|1.47
10007|Crevette, cuite|Crevette|36|91|20.5|0.2|0.8|0|0|1.61
10008|Escargot, cru||37|78|16.1|1.3|0.9|0|0|0.35
10009|Homard, bouilli/cuit à l’eau|Homard|36|91|19.6|0.1|1.3|0|0|0.9
10010|Homard, cru||37|86|17.9|0.9|1.1|0|0|0.9
10011|Huître, sans précision, crue|Huître|37|67|8.6|3.9|1.9|0|0|1.45
10012|Langoustine, panée, frite||25|282|10.9|29|13.6|0|0|1.65
10013|Moule, bouillie/cuite à l’eau|Moule|36|108|17.2|5.1|2.1|0|0|0.8
10014|Moule commune, crue|Moule, crue|37|72|11.2|2.7|1.8|0|0|0.85
10015|Langouste, crue||37|87|17.7|1.1|1.3|0|0|0.45
10016|Seiche, crue||37|76|16.2|0.5|1.1|0|0|0.93
10017|Clam, praire ou palourde, cru|Clam, Praire ou Palourde, cru|37|80|11.5|2.7|2.6|0|0|0.82
10018|Poulpe, cru|Poulpe cru|37|60|12.9|1|0.5|0|0|0.68
10019|Bulot ou buccin, cru|Bulot ou Buccin, cru|37|131|23.8|7.6|0.6|0|0|0.52
10020|Bulot ou buccin, cuit|Bulot ou Buccin|36|98|20.7|2.7|0.5|0|0|0.97
10021|Crevette, crue|Crevette|37|99|19.7|3.2|0.8|0|0|0.45
10022|Langouste, bouillie/cuite à l’eau|Langouste|36|106|21.8|1.3|1.5|0|0|0.46
10023|Beignet de crevette||25|260|6.5|35.5|10|11|1|1.9
10024|Langoustine, crue||37|90|19.1|1.5|0.8|0|0|0.72
10025|Crabe ou tourteau, bouilli/cuit à l’eau|Crabe ou Tourteau|36|124|19.5|1.8|4.3|0|0|1.23
10026|Moule de Méditerranée, crue||37|69|10.7|2.8|1.7|0|0|
10027|Clam, praire ou palourde, bouilli/cuit à l’eau|Clam, Praire ou Palourde|36|99|16.2|5.3|1.5|0|0|1.56
10028|Moules, au naturel, appertisées, égouttées|Moule appertisée conserve|25|98|16.1|2.6|2.1|0.5|1.9|1.71
10030|Écrevisse, crue||37|68|14.8|0.8|0.6|0|0|0.39
10031|Écrevisse, cuite|Écrevisse|36|74|16.3|0.6|0.7|0.1|0|0.21
10033|Crevette bouquet, sauvage, cuite|Crevette rose bouquet, cuite|36|103|22.8|0|1.3|0|0|0.47
10034|Coque, cuite||36|87|13.6|5.6|1.1|0|0|0.96
10035|Huître creuse, crue|Huître creuse|37|67|8.6|3.9|1.9|0|0|1.41
10036|Huître plate, crue|Huître plate|37|54|10.2|1.2|0.9|0|0|1.28
10037|Calmar ou calamar ou encornet, bouilli/cuit à l’eau|Calmar ou calamar ou encornet|36|149|32.5|1.6|1.4|0|0|1.86
10038|Crevette, surgelée, crue||37|105|23.4|0.7|0.9|0|0.2|0.6
10039|Crabe, cru||37|104|19.5|0|2.9|0|0|0.69
10041|Ormeau, cru||37|100|14.4|8.7|0.8|0|0|0.47
10042|Escargot en sauce au beurre persillé, préemballé, cuit|Escargot en sauce au beurre persillé, cuit|25|275|12.9|1.8|23.7|0|1.2|1.66
10043|Fruits de mer (aliment moyen)|Fruits de mer|36|103|19.5|2.5|1.7|0|0|1.29
10044|Langoustine, bouillie/cuite à l’eau|Langoustine|36|93|20.9|0|1|0|0|0.67
10045|Coquille Saint-Jacques, noix, crue||37|84|17.9|1.1|0.8|0|0|0.34
10048|Pecten d’Amérique ou peigne du Canada, noix, crue|Pecten d’Amérique ou Peigne du canada, noix, crue|37|81|17.3|1.8|0.5|0|0|
10049|Pétoncle ou peigne du Pérou, noix, crue|Pétoncle ou Peigne du Pérou, noix, crue|37|89|17.5|3.1|0.7|0|0|0.38
10057|Araignée de mer, bouillie/cuite à l’eau|Crabe|36|108|18.3|0.2|3.8|0|0|0.96
10061|Crevette blanche ou crevette tropicale (rose), élevage, cuite|Crevette pattes blanches, cuite|36|98|22.1|0.1|0.9|0|0|1.79
10062|Crevette tropicale (tigrée), élevage, cuite|Crevette géante tigrée, cuite|36|101|22.6|0.8|0.8|0|0|1.63
10064|Crevette tropicale (rose), cuite (Penaeus brasiliensis)|Crevette royale rose, cuite|36|117|26.6|0|1.2|0|0|0.34
10079|Poulpe, cuit|Poulpe|36|156|29.8|4.4|2.1|0|0|1.15
10080|Fruits de mer, mélange ou cocktail, surgelés, cuits|Fruits de mer, cuits|36|80|13.5|2.8|1.6|0|0|0.99
10081|Moules à la sauce catalane ou escabèche (tomate), appertisée, égouttée|Moules à la sauce catalane ou escabèche tomate conserve|25|75|9.6|4.9|1.6|3|1.2|1.09
10082|Moules marinières (oignons et vin blanc), préemballées|Moules marinières échalote|38|92|10.3|7.4|2.2|1.1|0.5|0.69
10083|Moules farcies (matière grasse, persillade…), préemballées, crues|Moules farcies (beurre, persillade…)|38|283|9.6|4.2|24.8|0.3|1.5|1.08
10084|Calmar ou calamar ou encornet, frit ou poêlé avec matière grasse|Calmar ou calamar ou encornet|36|173|17.9|8.4|7.5|0|0|0.77
10086|Crevettes, décortiquées, cuites, réfrigérées, préemballées||36|92|18.3|2.6|1|0.1|0.1|1.8
10088|Ecrevisses, décortiquées, cuites, réfrigérées, préemballées||36|83|18.6|0.1|0.9|0.1|0.1|1.2
10089|Crevettes grises, décortiquées, cuites, réfrigérées, préemballées|Crevette grise|36|92|20.7|0.1|1|0.1|0|2.05
10099|Escargot, cuit||36|85|16.6|1.4|1.4|0.1|0|0.27
10100|Crevette sauvage, cuite||36|97|22|0|1|0|0|1.93
10101|Crevette, élevage, cuite (aliment moyen)|Crevette|36|100|22.5|0.6|0.8|0|0|1.66
10999|Cerfeuil, séché|Cerfeuil|39|302|23.2|37.8|3.9||11.3|0.21
11000|Ail, cru|Ail|40|109|5.3|18.6|0.2|1.2|5.8|0.02
11001|Bouillon de bœuf, déshydraté|Bouillon de bœuf cube|14|232|10.2|18|13.3|2|0|33
11002|Cerfeuil, frais|Cerfeuil|40|48|3.3|6.2|0.6|0.6|2.5|0.03
11003|Ciboule ou ciboulette, fraîche|Ciboulette|40|31|2.5|2.9|0.5|2.1|2.5|0.02
11004|Cornichon, au vinaigre|Cornichon|41|16|1.1|0.8|0.3|0.6|1.5|1.72
11005|Curry, poudre|Curry|42|301|14.5|2.6|14|2.6|53.2|0.13
11006|Gingembre, poudre||42|335|9|58.3|4.2|3.4|14.1|0.07
11007|Gélatine, sèche|Gélatine|14|348|86.9|0|0.1|0|0|0.75
11008|Ketchup, préemballé|Ketchup|43|108|1.2|23.7|0.2|21.1|1.8|2.35
11009|Levure de bière en paillettes|Levure alimentaire|14|334|40.4|21.8|4.5|2.5|22.5|0.35
11010|Levure de boulanger fraîche|Levure de boulanger, compressée|14|115|8.4|11.9|1.9|0|8.1|0.07
11013|Moutarde||41|151|6.9|4.3|11.2|1.7|0.5|6.3
11014|Persil, frais|Persil|40|42|3|4.1|0.6|0.8|4.3|0.59
11015|Poivre noir, poudre|Poivre noir|42|331|13.3|39.9|7.5|0.6|25.3|0.04
11016|Raifort, frais|Raifort|40|73|5.2|7.8|0.5||7.5|0.03
11017|Sel blanc alimentaire, non iodé, non fluoré (marin, ignigène ou gemme)|Sel non iodé, non fluoré|44|0|0|0|0|0|0|97.8
11018|Vinaigre||41|22|0|0.9|0.1|0|0|0.01
11019|Poivre blanc, poudre|Poivre blanc|42|313|12.1|48.3|2.1||26.2|0.01
11021|Moutarde à l’ancienne||41|142|6.6|2.2|9.9|2.2|4.5|4.9
11023|Ail séché, poudre|Ail|39|346|16.6|63.7|0.7|2.4|9|0.15
11024|Persil, séché|Persil|39|291|29|16.8|5.3|7.3|29.7|1.05
11025|Cannelle, poudre|Cannelle|42|243|4|27.5|1.2|2.2|53.1|0.03
11026|Coriandre, graine||42|345|12.4|13|17.8||41.9|0.09
11027|Menthe, fraîche|Menthe|40|58|3.5|5.3|0.8|5.3|7.4|0.08
11029|Menthe, séchée||39|283|19.9|22.2|6||29.8|0.86
11032|Basilic, séché||39|244|23|10.1|4.1|1.7|37.7|0.19
11033|Basilic, frais|Basilic|40|35|3.1|3.4|0.6|0.3|1.6|0.01
11034|Marjolaine, séchée|Marjolaine|39|276|12.7|20.3|7|4.1|40.3|0.19
11035|Origan, séché||39|265|9|26.4|4.3|4.1|42.5|0.06
11036|Romarin, séché|Romarin|39|328|4.9|21.5|15.2||42.6|0.13
11037|Sauge, séchée||39|320|10.6|20.4|12.8|1.7|40.3|0.03
11038|Thym, séché||39|285|9.1|26.9|7.4|1.7|37|0.14
11039|Safran||42|352|11.4|61.5|5.8|42.4|3.9|0.37
11040|Câpres, au vinaigre|Câpres|41|38|2.2|3.5|0.9|0.4|3.6|4.06
11041|Bouillon de légumes, déshydraté|Bouillon de légumes cube|14|287|9.7|26|16||0.2|47.7
11042|Cumin, graine|Cumin|42|427|17.8|33.7|22.3|2.2|10.5|0.42
11043|Tapenade, préemballée|Tapenade|14|229|1.9|3.3|21.9|0.5|5.3|2.98
11044|Sel au céleri||44|49|1.8|4.1|2.5|0|1.2|87.5
11045|Levure de boulanger déshydratée|Levure de boulanger, déshydratée|14|341|42.7|14.3|6.6|0|26.9|0.13
11046|Levure chimique ou poudre à lever|Levure chimique|14|108|0.1|26.9|0|0|0.2|23.12
11048|Noix de muscade|Muscade|42|506|5.8|27.4|36.3|3|20.8|0.04
11049|Paprika, poudre|Paprika|42|318|14.1|18.8|12.9|10.3|34.9|0.17
11050|Estragon, séché||39|342|22.8|42.8|7.2||7.4|0.16
11051|Sauce tartare, préemballée|Sauce tartare|43|500|0.9|5.1|52.7|3.3|0.3|2.06
11052|Clou de girofle||42|335|6|31.6|13|2.4|33.9|0.69
11053|Laurier, feuille|Laurier|42|353|7.6|48.6|8.4|48.6|26.3|0.06
11054|Mayonnaise (70% MG min.), préemballée|Mayonnaise|43|692|1.3|3.4|74.5|1.2|0.3|1.4
11055|Oignon au vinaigre||41|17|0.6|2.5|0.1|2.5|1.8|1.19
11056|Quatre épices, poudre|Quatre épices|42|348|6.1|50.5|8.7||21.6|0.19
11058|Sel blanc alimentaire, iodé, non fluoré (marin, ignigène ou gemme)|Sel iodé, non fluoré|44|0|0|0|0|0|0|97.8
11060|Herbes de Provence, séchées|Herbes de Provence|39|283|11.5|23.1|7.2||40.1|0.09
11061|Pavot, graine||42|534|21.2|13.7|41.6|3|10|0.07
11062|Sarriette, séchée|Sarriette|39|264|6.7|23|5.9||45.7|0.06
11063|Aneth, séché||39|315|20|42.2|4.4||13.6|0.52
11064|Carvi, graine|Carvi|42|334|19.8|11.9|14.6|0.6|38|0.04
11065|Vanille, extrait alcoolique||14|240|0.1|2.4|0||0|0.01
11066|Fenouil, graine|Fenouil|42|327|15.8|12.5|14.9|12.5|39.8|0.22
11068|Romarin, frais|Romarin|40|121|3.3|6.6|5.9||14.1|0.07
11069|Sauge, fraîche||40|35|4|1|0.2|0.3|7|0.03
11070|Thym, frais|Thym|40|107|5.6|10.5|1.7||14|0.02
11073|Ketchup allégé en sucres, préemballé||43|69|1.3|13.8|0.1|10.8|1.4|1.96
11074|Gingembre, racine fraîche|Gingembre, racine crue|42|33|1.1|3.4|1.1|1|2.7|0.02
11075|Cardamome, poudre|Cardamome|42|321|10.8|40.5|6.7||28|0.04
11077|Fenugrec, graine|Fenugrec|42|350|27.1|33.8|6.4|8.7|24.6|0.17
11079|Mayonnaise à teneur réduite en matière grasse ou mayonnaise allégée, préemballée|Mayonnaise allégée|43|297|1.1|8.8|28.5|4.4|0.3|2.13
11080|Herbes aromatiques fraîches (aliment moyen)|Herbes aromatiques|40|51|3.3|4.7|0.9|1.9|5.5|0.28
11081|Epice (aliment moyen)|Épice|42|327|12.6|37.8|7.8|2.1|27.7|0.06
11082|Fleur de sel, non iodée, non fluorée|Fleur de sel|44|0|0|0|0|0|0|94.3
11083|Sel marin gris, non iodé, non fluoré|Sel gris|44|0|0|0|0|0|0|80.5
11084|Agar (algue), frais, cru|Algue Agar cru|45|28|0.5|6.2|0|0.3|0.5|0.02
11086|Spiruline (Spirulina sp.), séchée ou déshydratée|Algue spiruline|45|374|60.4|17.7|6.3|1.2|2.7|1.89
11088|Poivre de Cayenne ou piment de Cayenne, poudre|Piment de Cayenne|42|376|12|29.4|17.3|10.3|27.2|0.07
11089|Curcuma, poudre|Curcuma|42|291|9.7|44.4|3.2|3.2|22.7|0.07
11090|Vinaigre de cidre||41|3.7|0|0.9|0|0.4|0|0.01
11091|Vinaigre balsamique||41|92|0.7|18|0.3|18|0.8|0.07
11093|Aneth, frais|Aneth|40|48|3.9|3.9|1.1|1.2|3.5|0.15
11094|Coriandre, fraiche|Coriandre|40|22|2.1|0.9|0.5|0.9|2.8|0.12
11096|Sel blanc alimentaire, iodé, fluoré à 25 mg /100 g (marin, ignigène ou gemme)|Sel iodé, fluoré|44|0|0|0|0|0|0|97.8
11097|Cornichon, aigre-doux||41|36|1.2|5|0.3|4|1.5|0.94
11098|Vanille, extrait aqueux||14|58|0|14.4|0|14.4|0|0.01
11100|Sauce barbecue, préemballée|Sauce barbecue|43|136|0.6|30.3|0.6|27.5|1.2|1.77
11101|Sauce béchamel, préemballée||46|105|2.6|6.2|7.4|3.1|1.3|0.69
11102|Sauce béarnaise, préemballée|Sauce béarnaise|46|455|0.9|4.9|47.7|2.3|0.1|1.95
11104|Sauce soja, préemballée|Sauce soja|43|40|7.2|1.7|0.2|0|0.9|13.1
11105|Sauce hollandaise, préemballée|Sauce hollandaise|46|197|1.2|3.2|19.8|0.7|0.5|1.19
11107|Sauce tomate aux oignons, préemballée|Sauce tomate aux oignons|46|79|1.5|7.7|4.2|5.4|2.2|1.17
11108|Sauce vinaigrette à l’huile d’olive (50 à 75% d’huile), préemballée|Sauce vinaigrette à l’huile d’olive (50 à 75% d’huile)|43|471|0.7|3|50.5|2.7|0.5|2.47
11109|Sauce vinaigrette allégée en matière grasse (25 à 50% d’huile), préemballée|Sauce vinaigrette allégée en MG (25 à 50% d’huile)|43|251|0.2|2.4|26.4|1.7|0.5|1.9
11110|Sauce vinaigrette (50 à 75% d’huile), préemballée|Sauce vinaigrette (50 à 75% d’huile)|43|475|0.6|2.9|51|2.1|0.8|2.2
11111|Sauce armoricaine, préemballée|Sauce armoricaine|46|84|2.1|4|6.6|0.7|0|1.3
11112|Harissa (sauce au piment), préemballée|Harissa (sauce condimentaire)|43|76|2.7|7.3|2.9|6.9|5.1|2.81
11114|Sauce tomate à la viande ou sauce bolognaise, préemballée|Sauce bolognaise|46|94|4.2|7.3|4.8|4.7|2.3|1.18
11115|Sauce au poivre vert, préemballée|Sauce au poivre vert|46|89|1.3|5.3|6.7|1.3|1.3|1.15
11120|Sauce bourguignonne, préemballée|Sauce bourguignonne|43|439|1.3|7.8|44.6|5.8|0.5|2.76
11121|Sauce madère, préemballée|Sauce madère|46|38|0.6|3.6|2.2|1.9|0.5|1.1
11122|Sauce à l’échalote à la crème, préemballée|Sauce à l’échalote à la crème|46|106|1.7|11.9|5.5|2.3|0.9|1.61
11128|Sauce carbonara, préemballée|Sauce carbonara|46|160|5.2|4.7|12.8|1|2.6|1.49
11129|Sauce chasseur, préemballée|Sauce chasseur|46|39|1.2|4.7|1.6||0.4|1.03
11132|Sauce au curry, chaude, préemballée|Sauce au curry|46|77|1|10.6|3.2|5.8|1.3|1.12
11140|Sauce au beurre blanc, préemballée|Sauce au beurre blanc|46|212|1.1|3.4|21.4|1.4|0.2|1.16
11143|Sauce béchamel au beurre, faite maison||46|147|3.8|9|10.6|4.4|0.2|0.89
11157|Sauce moutarde, préemballée|Sauce moutarde|43|233|1.7|4.7|22.8|0.8|1.2|2.35
11158|Sauce au beurre, préemballée|Sauce au beurre|46|192|2.2|5.2|17.9|1|1|1.36
11159|Sauce à la crème||46|78|1.1|5.9|5.5|0.7|0.2|1.38
11160|Sauce aux champignons, préemballée|Sauce aux champignons|46|99|3.2|6.3|6.3|2.2|2.2|0.9
11161|Sauce à la crème aux épices||46|82|1.2|6.2|5.8|0.9|0.7|1.29
11162|Sauce à la crème aux herbes||46|77|1.1|5.5|5.5|0.7|0.4|1.39
11163|Sauce aigre douce, préemballée|Sauce aigre douce|46|153|0.3|37|0.2|15.9|1|3.4
11164|Sauce au vin rouge, faite maison|Sauce au vin rouge|46|64|0.8|7|2.2|2.5|0.5|1.7
11166|Sauce au yaourt, faite maison|Sauce au yaourt|43|98|3.6|5|6.9|4.4|0.8|1.28
11167|Sauce américaine, préemballée|Sauce américaine|43|409|1.3|10|39.8|6|1|2.84
11168|Sauce aïoli, préemballée|Aïoli|43|480|1.1|5.4|50.2|2.6|0.2|1.82
11169|Fond de veau pour sauces et cuisson, déshydraté||14|343|8.5|59.5|7.4|22.3|2.1|16.7
11170|Sauce basquaise ou sauce aux poivrons, préemballée|Sauce basquaise|46|63|1.2|7.4|2.7|4.5|2.1|1.13
11171|Fond de volaille pour sauces et cuisson, déshydraté||14|336|10|63|4.5|24|1.5|13.5
11172|Court-bouillon pour poissons, déshydraté||14|260|5|7|23|4.5|2.5|47.5
11174|Bouillon de volaille, déshydraté|Bouillon de volaille, cube|14|193|13|17|8|4|0.5|56.4
11175|Gelée au madère, déshydratée||14|262|47|18|0.2|0.5|0|27.5
11176|Gelée au madère||14|136|24.4|9.8|0|0.1|0|1.48
11177|Sauce tomate aux champignons, préemballée|Sauce tomate aux champignons|46|68|1.8|7.8|2.7|4.6|2.4|1.04
11178|Sauce tomate aux olives, préemballée|Sauce tomate aux olives|46|110|1.4|7.5|7.3|3.7|3.3|1.83
11179|Sauce pesto, préemballée|Sauce pesto|46|370|3.9|6.6|35.4|3.2|2.5|2.64
11182|Sauce au poivre, chaude, préemballée|Sauce au poivre, chaude|46|160|1|4.8|14.8|1.8|1.1|1.58
11184|Sauce (aliment moyen)|Sauce|47|246|1.5|6.7|23.3|4.6|1.2|1.81
11187|Sauce crudités ou sauce salade, préemballée|Sauce crudités|43|303|0.6|6.2|30.5|4.2|0.6|2.33
11189|Sauce au fromage pour risotto ou pâtes, préemballée|Sauce au fromage pour risotto ou pâtes|46|118|3.1|4.2|9.5|0.7|1.4|1.38
11191|Sauce au roquefort, préemballée|Sauce au roquefort|46|128|2.9|4.4|10.9|1.1|0.6|1.25
11192|Sauce aux champignons et à la crème, préemballée|Sauce aux champignons et à la crème|46|76|1.4|6.2|5|1.5|0.2|0.96
11194|Sauce nuoc mâm ou sauce au poisson, préemballée|Nuoc Mâm|43|81|9.3|10.9|0|8.3|0.2|22.2
11196|Sauce burger, préemballée|Sauce burger|43|427|1.3|13.2|40.4|10.3|0.6|2.04
11198|Sauce crudités ou sauce salade, allégée en matière grasse, préemballée|Sauce crudités, allégée en matière grasse|43|160|0.8|6.7|14.3|4.5|0.6|2.2
11199|Sauce grand veneur, préemballée|Sauce grand veneur|46|103|1.5|8.4|7|6.6|0|1.14
11202|Sauce indienne type tandoori ou tikka masala, préemballée|Sauce tandoori ou tikka masala|46|87|2.6|14.3|1.7|12.3|1.9|2.4
11203|Sauce kebab, préemballée|sauce turque, sauce pita|43|433|1.2|6.9|44.1|4.3|0.3|1.65
11205|Sauce rouille, préemballée|Sauce rouille|43|551|0.6|2.7|59.8|0.8|0.2|1.6
11207|Sauce tomate aux petits légumes, préemballée|Sauce tomate aux petits légumes|46|67|1.5|7.6|2.9|5.2|2.1|0.99
11208|Sauce tomate au fromage, préemballée|Sauce tomate au fromage|46|180|3.9|8.1|14.2|4.6|2.4|1.31
11210|Sauce pesto rosso, préemballée|Sauce pesto rosso|46|305|4.8|8.6|27|2.8|4.2|1.99
11212|Sauce au poivre, froide, préemballée|Sauce au poivre, condimentaire, froide|43|472|0.7|5.8|49.3|5.2|0.2|2.31
11213|Sauce froide (aliment moyen)|Sauce|43|318|0.8|6.2|31.9|4.9|0.8|2.12
11214|Préparation culinaire à base de soja, type "crème de soja"|Soja cuisine|48|152|3.2|2|14.7|1.6||0.06
11215|Caviar de tomates||49|218|2.2|6.8|19.2|6.5|3.5|2.09
11216|Sauce soja sucrée, préemballée|Sauce soja|43|171|2.9|39.5|0.2|39.5|0|6.9
11217|Sauce pour nems à base de nuoc-mam dilué, préemballée|Sauce nem nuoc mam|43|132|1.4|31.2|0.2|30.9|0|4.29
11218|Sauce chaude (aliment moyen)|Sauce|46|123|2.7|7.7|8.7|4.2|1.9|1.28
11219|Sauce végétale type bolognaise, aux protéines de soja, préemballée|sauce tomate bolognaise sans viande veggie végétarien|43|68|3.6|5|3|5|2.5|0.77
11220|Vinaigre de vin rouge||41|21|0.2|0|0|0|0|0.01
11221|Extrait de levure, à tartiner|Marmite Vegemite Cenovis Promite|14|187|42.4|3.5|0.4|1.6|0|10.8
11222|Ktipiti, tartinade de fromage frais aux poivrons rouges, préemballé||49|154|7.2|3.9|11.9|3.1|1.4|0.89
11223|Sauce d’huître, préemballée|Sauce d’huitre|43|51|1.4|10.6|0.2|0|0.3|6.83
11240|Sauce algérienne, préemballée|sauce marocaine|43|486|1.8|14|46.8|10.6|0.9|1.73
11243|Sauce andalouse, préemballée||43|548|1.6|8|56.5|5.8|0.7|1.36
11244|Sauce cocktail, préemballée||43|572|1.3|9.2|58.7|7.8|0.8|1.65
11245|Sauce pommes frites, préemballée||43|330|0.8|10.3|31.6|6.6|0.2|2.08
11246|Sauce samouraï, préemballée||43|523|1.1|5.1|55.2|3|0.7|2.05
11247|Sauce au curry, froide, préemballée|Sauce au curry|43|367|0.9|8.5|36.5|5|0.6|2.06
11248|Sauce Caesar, préemballée|César crudités|43|448|1.8|7|45.7|5.1|1|2.18
11299|Crème de pruneaux, préemballée|Crème de pruneaux|50|240|1.4|55|0.5|53|5|0.01
11300|Sauce au chocolat, préemballée|Sauce au chocolat|51|308|2.2|62.3|5.1|48.9|1.8|0.05
11301|Sauce teriyaki, préemballée|Sauce teriyaki|43|88|5.9|16|0|14.1|0.1|9.58
11302|Sauce à l’oseille, préemballée|Sauce à l’oseille|46|153|1.3|1.7|15|1.7|3.2|0.63
11303|Fumet de poisson, prêt à consommer, préemballé||14|54|5.1|3.8|2|1.8||2.36
11304|Fond de veau, préemballé|Fond de veau|14|41|3.1|2.4|2|0.7|0.1|1.1
11306|Ail, rôti/cuit au four|Ail|40|125|5.6|23.8|0.2|1.4|2.7|0.01
11307|Ail, grillé/poêlé, sans matière grasse|Ail|40|130|6|22|0.4|1|5.8|0.01
11506|Édulcorant à l’aspartame, en pastilles||52|44|11|0|0|0||1.5
11507|Bicarbonate de soude||14|0.4|0.1|0|0|0|0|68.5
11509|Édulcorant à l’aspartame, en poudre||52|19|1|3.7|0|3.7|0|0.05
11510|Vermicelles multicolores||52|389|1.2|95.6|0.1|93.6|0.5|0.03
12001|Camembert, sans précision sur le type de lait (pasteurisé ou cru)||53|280|19.5|0|22.5|0|0|1.45
12003|Fromage à pâte molle et croûte fleurie, non allégé en matière grasse (type camembert)|Gaperon|53|271|19.7|0|21.5|0|0|1.58
12004|Fromage à pâte molle et croûte fleurie, allégé en matière grasse (type camembert)|Camembert bridelight, Président léger|53|178|22.6|1.1|9.3|0|0|1.44
12006|Camembert au lait cru ou thermisé|Camembert AOP, Graindorge, Isigny, Réo, Gillot|53|267|20.7|0|20.3|0.1|0|1.45
12007|Camembert au lait pasteurisé|Cœur de lion, le Rustique|53|275|19.2|1.3|21.5|0|0|1.43
12008|Fromage à pâte molle et croûte fleurie, double crème environ 30% MG|Caprice des Dieux, Ortolan, Chamois d’or, Mottin charentais|53|346|16.6|0.6|30.9|0.4|0|1.37
12010|Coulommiers|Cœur de lion|53|280|18.8|0|23|0|0|1.45
12015|Fromage à pâte molle type carré ou brique, à croûte fleurie, non allégé en matière grasse|Carré bridel, Carré de Bretagne, Pavé d’affinois|53|330|17.8|0|28.8|0|0.1|1.31
12020|Brie, sans précision||53|345|17.6|0.7|30.4|0.1|0.1|1.43
12021|Brie de Meaux||53|276|21.4|1.2|20.7|0.1|0.1|2.02
12022|Brie de Melun||53|288|22|0|22.2|0.1|0|1.89
12025|Carré de l’Est||53|318|18.4|0.8|27|0.3|0|1.6
12028|Chaource||53|278|17.3|0.6|22.9|0.1|0|1.9
12029|Maroilles, laitier||53|338|22.3|0|27.8|0|0|1.87
12030|Maroilles, fermier||53|349|21.2|0|29.5|0|0|2.07
12031|Neufchâtel||53|300|18.1|0|25.5|0|0|1.71
12033|Fromage à pâte molle, triple crème, environ 38% MG|Brillat Savarin, Boursault, Crémeux de Bourgogne|53|380|10.5|1.1|37.2|0.8|0|1.04
12034|Fromage à pâte molle et croûte lavée (aliment moyen)||53|313|20|0.4|25.9|0.4|0.1|1.77
12035|Fromage à pâte molle et croûte lavée, allégé en matière grasse||53|200|21.6|1|12.4||0|1.63
12036|Maroilles, sans précision||53|325|21.9|0|26.4|0.1|0|2.09
12037|Livarot||53|301|24.6|0|22.6|0.1|0.2|1.5
12038|Époisses||53|286|17.6|0|24|0|0.2|1.77
12039|Munster||53|324|20.4|0.7|26.8|0.6|0.2|2
12040|Langres||53|286|16.7|1.1|23.8|0.1|0|0.99
12041|Fromage à pâte molle et croûte lavée, non allégé en matière grasse|Rouy, Vieux Pané, Chaumes, Abbaye de Citeaux, Abbaye de Tamié, Bergues, Rollot, Vieux Lille, Saint-Florentin, Pié d’angloy|53|311|20.3|0|25.7|0|0|1.57
12042|Pont l’Évêque||53|326|22.7|0|26.2|0.1|0|1.3
12045|Reblochon||53|322|20.3|0|26.9|0|0|1.38
12049|Saint-Marcellin||53|280|15.1|0|24.3|0.1|0|1.08
12050|Fromage à pâte molle et croûte mixte (lavée et fleurie) colorée|Roucoulons, Petit Breton, St Albray|53|336|18.2|1|29|1|0|
12051|Mont d’or ou vacherin du Haut-Doubs (produit en France) ou vacherin-Mont d’Or (produit en Suisse)||53|293|17.9|0.5|24.6|0.5|0|1.43
12052|Saint-Félicien||53|281|13.4|0|25.2|0|0|1.28
12053|Fromage pour tartiflette (pâte molle et croûte mixte)|Reblochon, Tartiflon|53|320|20.2|0.7|26.4|0.7|0.5|1.48
12054|Spécialité fromagère non affinée en coque, enrichie en vitamines|Ptit louis|54|242|5.5|3.5|22.9|3|0|1.1
12059|Brocciu ou brucciu corse, fromage à base de lactosérum de brebis et/ou de chèvre non affiné||54|174|10.2|4|13|2|0|0.88
12060|Fromage type feta, au lait de vache 100%||54|273|15.4|1.2|22.6|0.8|0|2.51
12061|Fromage type feta, au lait de brebis 100%|Salakis|54|265|16.3|0.8|21.8|0.8|0|2.7
12063|Fromage type feta, au lait de vache 100%, à l’huile et aux aromates||54|283|17.6|0.2|23.4|0.1|0|2.52
12064|Boulette d’Avesne||53|355|20.9|0|30|0|0|1.99
12065|Bouchée apéritive de fromage au lait de vache non affiné, fourrée ou enrobée|Apérivrais, billes pour l’apéritif St Moret, roulés de jambon Boursin apéritif|54|274|11.3|2.9|24|1.7|0|1.63
12066|Feta, au lait de brebis 70% minimum et lait de chèvre 30% maximum|Fromage grec, Feta AOP, Salakis, Islos|54|284|15.1|0.5|24.3|0|0.2|2.27
12067|Fromage type feta, au lait de vache 100%, à l’huile et aux aromates, égoutté||54|551|9.8|0.5|56.6|0.3|0.1|1.91
12068|Fromage frais ou spécialité fromagère non affinée, nature, à tartiner, en barquette, non allégée en matière grasse|St Moret, Philadelphia, Madame Loïk, Saint Florentin, Boursin nature, Rondelé nature, Tartare nature|54|225|6.2|3.3|20.7|3.3|0|0.9
12069|Fromage frais ou spécialité fromagère non affinée, nature, à tartiner, en barquette, allégée en matière grasse|st Moret léger, Philadelphia allégé, Caprice des anges|54|133|10.8|5.1|7.5|4.8|0.2|0.92
12070|Fromage frais ou spécialité fromagère non affinée, ail et fines herbes, à tartiner, non allégée en matière grasse|Tartare, Boursin, Rondelé, Cantadou|54|320|8|2.7|30.8|2.3|0|1.24
12071|Brousse (fromage de brebis frais au lactosérum)||54|142|9.4|4.8|9.4|4.8|0|0.76
12072|Burrata||54|259|10.8|0.9|23.4|0.6|0|0.53
12073|Fromage frais ou spécialité fromagère non affinée, olives, figues et noix, etc (autre que ail et fines herbes), à tartiner, non allégée en matière grasse|Tartare, Boursin, Rondelé|54|304|6.8|4.1|28.8|3.3|0.5|1.17
12099|Emmental de Savoie ou emmenthal de Savoie||55|396|29.7|0|30.8|0.1|0|0.26
12100|Fromage à pâte pressée cuite (aliment moyen)||55|396|27.8|0.3|31.6|0|0|0.91
12105|Beaufort||55|404|26.7|0.7|33|0.1|0.1|1.06
12109|Cantal jeune||55|363|24.7|0|29.1|0|0|1.81
12110|Comté||55|413|27.8|0|33.8|0|0|0.84
12111|Fromage à effilocher ou à dérouler|Ficello, Escargolo, Babybel mini rolls, Babybel mini roulés|54|307|23.8|2.7|22.4|0.9|0|1.66
12112|Abondance||55|393|27.1|0|31.6|0.1|0.1|1.73
12113|Gruyère IGP France||55|415|28.2|0.7|33.2|0|0|1.11
12114|Gruyère, sans précision (origine France ou Suisse)||55|408|26.3|0.8|33.5|0|0|1.3
12115|Emmental ou emmenthal||55|373|27.9|0|28.8|0|0|0.61
12116|Fromage à pâte pressée cuite type emmental ou emmenthal, allégé en matière grasse|Entremont léger, Leerdammer léger|55|258|29.2|1.2|15.2|0|0|1.4
12118|Emmental ou emmenthal, râpé||55|368|27.6|0.6|28.2|0|0|0.68
12119|Ossau-Iraty (fromage de brebis)|Fromage basque|55|423|24.2|1|36|0.1|0|1.76
12120|Parmesan||55|411|31.1|1.1|31|0|0|1.57
12121|Fontina|Fromage italien|55|384|25.6|0.8|31.1|0|0|2
12122|Pecorino (fromage de brebis)|Fromage italien|55|383|25.5|1|31|0.2|0|5.3
12123|Grana Padano|Fromage italien|55|399|33.9|1.2|28.5|0|0|1.35
12300|Fromage fondu en tranchettes|Toastinette|56|246|14.1|5.3|18.5|5|0|2.46
12302|Spécialité fromagère fondue aromatisée en cubes pour l’apéritif (cubes de fromage fondu au lait de vache)|Apéricube|56|251|12.4|5.6|19.9|4.5|0|2.18
12303|Fromage fondu en portion (triangle), non enrichi|Vache qui rit|56|238|11.2|8.5|17.6|5.8|0.1|1.84
12304|Fromage fondu en portion (triangle), enrichi en vitamines||56|259|8|8.5|21.4|6.7|0|1.65
12305|Fromage fondu, allégé en matière grasse|Vache qui rit légère|56|134|11.5|4.6|7.4|4.6|0|0.74
12306|Fromage blanc fondu en portion (carré), non enrichi en vitamines|Kiri, Carré frais|56|305|8.8|3|28.6|2.2|0|1.34
12307|Fromage blanc fondu en portion (carré ou bâtonnet), enrichi en vitamines|Kidiboo|56|305|8.4|3.4|28.7|2.5|0.2|1.27
12311|Crème de camembert||56|268|11.2|4|23|4|0|2.3
12325|Cancoillotte (spécialité fromagère fondue)||56|151|13.8|0.5|10.5|0|0|1.73
12342|Fromage frais ou spécialité fromagère non affinée, ail et fines herbes, à tartiner, allégée en matière grasse|Tartare léger|54|147|3.1|4.5|13|4|0|1.2
12355|Spécialité fromagère fondante au fromage blanc et aux noix|Rambol aux noix|56|311|11.2|2.5|28.5|1.5|0.2|1.7
12356|Snack pour enfants à base de fromage fondu et de gressins|Kiri goûter, Pik et croq|56|298|9.8|24|17.9|4.9|1|1.63
12500|Roquefort (fromage de brebis)||57|384|19.5|0|33.9|0|0|3.22
12519|Fourme de Montbrison||57|365|22.5|0|30.8|0|0|1.63
12520|Fromage bleu au lait de vache, non allégé en matière grasse|Bresse bleu, Saint Agur, Stilton|57|361|16.8|0.7|32.5|0.2|0.1|1.87
12521|Fromage bleu d’Auvergne||57|342|20.6|0|29|0|0|2.68
12522|Fourme d’Ambert||57|339|20.6|0|28.4|0|0|2.2
12523|Fromage bleu des Causses||57|350|20.4|0|30|0|0|3.4
12524|Gorgonzola|Fromage bleu italien|57|318|19.5|0|26.9|0|0|1.89
12526|Bleu de Gex ou fromage bleu du Haut-Jura ou bleu de Septmoncel||57|364|22.5|0|30.7|0|0|1.44
12528|Fromage bleu au lait de vache, allegé en matière grasse|Bresse bleu le Léger|57|223|21.4|1|15|0.5|0|1.7
12705|Fromage à pâte pressée non cuite type maasdam, allégé en matière grasse|Merzer|55|238|28.2|0.8|13.8|0|0|2.06
12716|Provolone||55|340|25.6|0|26.6|0|0|2.19
12720|Fromage à pâte pressée non cuite, enrobé de cire, non allégé en matière grasse|Babybel|55|303|21.5|0|23.8|0|0|1.78
12721|Fromage à pâte pressée non cuite, enrobé de cire, allégé en matière grasse|Babybel allégé|55|208|25.5|0|12|0.2|0|1.8
12722|Cantal entre-deux||55|383|26.6|0|30.5|0|0|1.85
12724|Cantal||55|378|25.3|0|31|0.2|0|2.15
12725|Salers||55|388|25.9|0|31.4|0.1|0|2.19
12726|Cheddar||55|399|24.7|1.2|32.6|0.1|0|1.77
12729|Edam||55|320|25.7|0|24.4|0|0|2.22
12735|Mimolette jeune (moins de 6 mois d’affinage)||55|331|28.9|0|24.2|0|0|2.44
12736|Gouda||55|369|24.7|0|30.2|0|0|1.95
12737|Mimolette demi-vieille (6 mois d’affinage minimum)||55|371|30.6|0.8|27.5|0|0|3
12738|Mimolette vieille (12 mois d’affinage minimum)||55|397|34|0|28.8|0.1|0|3.68
12740|Mimolette, sans précision||55|319|25.8|0|24.2|0|0|2.17
12741|Fromage à pâte pressée non cuite type maasdam, non allégé en matière grasse|Fol épi, Cousteron, Chaussée aux moines, Appenzeller, Bagnes, Bethmale, Mamirolle, Murols, Timanoix, Chartreux|55|359|25.5|0|28.4|0|0|1.29
12742|Mimolette extra-vieille (18 mois d’affinage minimum)||55|402|33.7|1|29.5|0|0|3.33
12743|Morbier||55|355|22.8|0|29.2|0|0|1.41
12747|Fromage de brebis à pâte pressée non cuite des Pyrénées, type tomme ou tome|Etorki, P’tit basque Istara, Tomme des grands causses, Tomme Marotte, Tomme du Haut Barry, Manchego|55|393|22.3|0.7|33.6|0.2|0|1.61
12748|Saint-Nectaire, laitier||55|333|21.7|0.9|27.2|0|0|1.55
12749|Raclette (fromage)||55|342|23.4|0|27.5|0|0|1.69
12751|Saint-Nectaire, fermier||55|360|22.3|1.2|29.8|0.2|0|1
12752|Saint-Nectaire, sans précision||55|342|23.5|0.5|27.5|0|0|1.8
12755|Saint-Paulin (fromage à pâte pressée non cuite demi-ferme)|Port-Salut|55|327|22.3|0|26.4|0|0|1.61
12758|Tomme ou tome de vache||55|364|21.6|3.4|29.4|0|0|1.28
12760|Tomme ou tome, allégée en matière grasse||55|240|31|0|13.2|0|0|1.84
12761|Asiago|Fromage italien|55|356|32.1|0|25.6|0|0|1.9
12762|Fromage de brebis corse à pâte molle|Corsica, Brin d’amour|53|426|20.4|0|38.4|0|0|1.9
12763|Tome des Bauges|Tome ou tomme des Bauges|55|381|26.6|0|30.8|0|0|1.15
12764|Tête de moine||55|415|26|0.5|34.5|0|0|2
12765|Raclette (fromage) fumée|Brezain|55|345|24.1|0.5|27.7|0.2|0|1.65
12766|Raclette (fromage), au poivre||55|350|24.5|0.5|28|0|0|1.66
12767|Gouda au cumin||55|378|24.1|0.6|31|0|0.9|1.96
12771|Tomme ou tome de Savoie||55|361|23.5|1|29.2|0.1|0|1.31
12773|Tomme ou tome des Pyrénées|Tomme noire ou tome des Pyrénées, tomme basque|55|340|22.1|0.7|27.9|0.2|0|1.79
12775|Mélange de fromages râpés (ex : spécial gratins, spécial pâtes, spécial pizzas…)|3 fromages râpés|58|386|32|0.1|28.9|0|0|1.48
12776|Raclette de Savoie (fromage)||55|357|24.1|0|29.1|0.1|1.5|1.52
12803|Fromage de chèvre lactique affiné, type palet, crottin ou bûchette||53|308|20.7|1.2|24.7|0.3|0|1.52
12805|Fromage de chèvre frais, type palet, crottin ou bûchette|Charolais frais|54|194|12|2.5|15.2|2.2|0|1.15
12807|Sainte-Maure de Touraine (fromage de chèvre)||53|286|18.5|1.1|23.3|0|0|1.32
12810|Fromage de chèvre demi-sec||53|353|21.6|0|29.8|0|0|1.81
12812|Fromage de chèvre bûche|Saint Loup|53|285|18.8|0|23.3|0|0|1.58
12813|Fromage de chèvre bûche, allégé en matière grasse||53|183|22.6|1|10|1|0|1.24
12814|Fromage de chèvre à pâte molle non pressée non cuite et croûte naturelle|Cabécou, Banon, Mothais sur feuille|53|286|19.5|0.7|23|0.7|0|1.56
12815|Fromage de chèvre sec|Rigotte de Condrieu|53|440|30.5|0|35.6|0|0|1.06
12816|Fromage à pâte pressée demi-cuite|Leerdammer|55|359|25.6|0|28.8|0.1|0|1.58
12819|Fromage de chèvre à tartiner, nature|Chavroux|54|161|10.8|2.4|12.2|2.4|0|0.92
12820|Fromage de chèvre à pâte molle et croûte fleurie (type camembert, cabécou)|Brique de chèvre|53|288|19|0|23.8|0|0|0.84
12824|Fromage de brebis à pâte molle et croûte fleurie|Brebiou, Pérail, Saint-Nicolas|53|297|18|0|25.2|0|0|1.41
12828|Fromage de lactosérum de brebis||54|190|10.1|4.3|14.8|4.3|0|0.63
12830|Chabichou (fromage de chèvre)||53|305|19.4|1.5|24.8|0.2|0|1.45
12831|Pélardon (fromage de chèvre)||53|343|23.8|0|27.8|0|0|1.43
12832|Crottin de chèvre, au lait cru||53|384|23.2|0|32.6|0|0|1.01
12833|Crottin de chèvre, sans précision sur le type de lait - pasteurisé ou cru -||53|344|22.4|1|28|0|0|1.17
12834|Crottin de Chavignol (fromage de chèvre)||53|318|20.7|1.3|25.8|1|0|1.58
12836|Picodon (fromage de chèvre)||53|313|19.9|1|25.6|0.9|0.1|1.27
12839|Pouligny Saint-Pierre (fromage de chèvre)||53|286|17.6|1.4|23.5|0|0|1.43
12842|Sainte-Maure (fromage de chèvre)|Soignon|53|298|20|0.9|24|0.5|0|1.56
12845|Selles-sur-Cher (fromage de chèvre)||53|289|18.8|1.2|23.5|0.6|0|1.47
12846|Chevrot (fromage de chèvre)||53|263|17.2|1.4|21.1|0.5|0|1.02
12847|Rocamadour (fromage de chèvre)|Rocamadour|53|274|18.1|0.9|22.2|0.2|0.5|1.14
12848|Valençay (fromage de chèvre)||53|295|18.9|0.6|24.3|0.6|0|1.42
12850|Fromage de chèvre à pâte pressée non cuite, type tomme ou tome ou gouda de chèvre|Tomme ou tome ou gouda de chèvre|55|344|22.1|0.9|28.2|0.2|0|1.71
12999|Fromage (aliment moyen)|Fromage|58|324|21.1|0.7|26.3|0.4|0|1.44
13000|Abricot, dénoyauté, cru|Abricot|59|44|0.8|9|0.2|6.7|1.7|0.01
13001|Abricot, dénoyauté, sec|Abricot sec|60|239|2.9|59.1|0.5|34.3|8.3|0.01
13002|Ananas, chair sans peau, cru|Ananas|59|52|0.2|11.7|0.2|10.5|1.2|0.01
13004|Avocat, chair sans peau, sans noyau, cru|Avocat|61|203|1.6|0|20.6|0.4|3.6|0.01
13005|Banane, chair sans peau, crue|Banane|59|88|1.1|19.7|0.2|15.6|2.7|0.01
13007|Cassis, cru|Cassis|59|70|1.4|9.7|0.4|9.7|7.1|0.01
13008|Ceriser, chair et peau, sans noyau, crue|Cerise|59|54|0.8|13|0.1|10|1.6|0.01
13009|Citron, chair sans peau, sans pépins, cru|Citron|59|24|0.2|1.6|0.2|0.8|0.2|0.01
13010|Coing, cru||59|59|0.4|12.5|0.1|6.3|1.9|0.01
13011|Datte, chair et peau, sans noyau, sèche|Datte sèche|60|287|1.8|64.7|0.2|64.7|7.3|0.1
13012|Figue, crue|Figue|59|68|1.2|13.5|0.2|12.2|4.1|0.01
13013|Figue, sèche|Figue sèche|60|261|2.9|55|1.2|48.4|8.2|0.22
13014|Fraise, crue|Fraise|59|35|0.6|6|0.2|5.6|3.8|0.01
13015|Framboise, crue|Framboise|59|48|1.2|5.8|0.8|5.4|4.3|0.01
13016|Fruit de la passion ou maracudja, chair sans peau, avec pépins, cru|Fruit de la passion ou maracudja|59|102|2.1|10.9|3|8.5|6.8|0.01
13018|Grenade, chair sans peau, avec pépins, crue|Grenade|59|81|1.4|14.3|1.2|13.3|2.3|0.01
13019|Groseille, crue|Groseille|59|67|1.6|7.1|0.7|6.6|4.6|0.01
13020|Groseille à maquereau, crue|Groseille à maquereau|59|39|0.9|4.5|0.6||4.3|0
13021|Kiwi, chair sans peau, avec pépins, cru|Kiwi|59|61|0.9|11|0.6|8.9|2.4|0.01
13023|Litchi, chair sans peau, sans noyau, cru|Letchi|59|78|1.1|16.1|0.2|15.7|2|0.01
13024|Clémentine ou mandarine, chair sans peau, sans pépins, crue|Clémentine mandarine|59|46|0.8|9.2|0.2|8.6|1.7|0.01
13025|Mangue, chair sans peau, sans noyau, crue|Mangue|59|71|0.6|14.3|0.2|12.9|1.6|0.01
13026|Melon cantaloup (par ex.: Charentais), chair sans peau, sans pépins, cru|Melon|59|60|1.1|14.8|0.2|10.6|1.3|0.06
13027|Prune mirabelle, sans noyau, crue|Mirabelle prune|59|75|0.6|18|0.2|13.3|2.2|0.01
13028|Myrtille, crue|Myrtille bleuet|59|58|0.9|10.6|0.3|10|2.4|0
13029|Mûre (de ronce), crue|Mûre|59|46|1.1|6.5|0.7|6.1|5.2|0.01
13032|Olive noire, en saumure, égouttée|Olive noire, en saumure|41|173|1.4|0.1|17.2|0|6.2|1.77
13033|Olive verte, en saumure, égouttée|Olive verte, en saumure|41|164|1.1|0.6|16.6|0|3.6|2.94
13034|Orange, chair sans peau, sans pépins, crue|Orange|59|42|0.8|8|0.2|7.6|2.7|0.01
13035|Papaye, chair sans peau, crue|Papaye|59|40|0.8|8.5|0.1|8.1|1.8|0.01
13036|Pastèque, chair sans peau, sans pépins, crue|Pastèque|59|35|0.7|8.3|0.2|7.9|0.5|0.01
13037|Poire, chair et peau, crue|Poire|59|57|0.4|12.3|0.3|9.8|2.9|0
13038|Compote de pomme, préemballée|Compote de pomme|62|107|0.2|25.8|0.2|22.6|1.5|0.03
13039|Pomme, chair et peau, crue|Pomme|59|54|0.2|11.6|0.2|10.6|1.4|0
13040|Pomelo (dit Pamplemousse), chair sans peau, sans pépins, cru|Pamplemousse|59|34|0.8|5.9|0.2|5.9|1.1|1
13041|Prune Reine-Claude, sans noyau, crue|Prune Reine-Claude|59|69|0.9|16.4|0.2|10.4|1.7|0.01
13042|Pruneau, sans noyau, sec|Pruneau d’Agen|60|229|1.6|55.4|0.4|38.1|5.1|0.01
13043|Pêche, chair et peau, sans noyau, crue|Pêche|59|38|0.9|7.5|0.2|6.8|1.5|0
13044|Raisin blanc, à gros grain (type Italia ou Dattier), cru|Raisin blanc|59|72|0.8|16.6|0.2|15.5|1|0.01
13045|Raisin noir, cru|Raisin noir|59|70|0.6|15.6|0.2|15.3|1.4|0
13046|Raisin sec|Raisin, sec|60|322|3|73.2|0.9|70.3|4.2|0.01
13047|Rhubarbe, tige, crue|Rhubarbe, crue|59|18|0.7|1.1|0.2|1.1|1.8|0.01
13051|Mélange apéritif de fruits exotiques, sec||60|389|2.2|69.5|10.5|59.4|3.4|0.22
13054|Carambole, chair et peau, crue|Carambole|59|28|1|3.8|0.3|3.8|2.8|0.01
13055|Cerise acérola, chair et peau, sans noyau, crue||59|33|0.4|6.6|0.3||1.1|0.02
13056|Anone ou chérimole, chair sans peau, crue|Anone, chérimole|59|80|1.6|15.4|0.7|12.9|3|0.02
13061|Feijoa, chair sans peau, crue|Feijoa|59|52|0.7|8.2|0.4|8.2|6.4|0.01
13063|Figue de Barbarie, chair et peau, avec pépins, crue|Figue de Barbarie|59|52|0.1|9.8|0.1|1|5.3|0.01
13066|Kaki, chair et peau, cru|Kaki|59|66|0.9|14.3|0.1|13.9|3.4|0.01
13067|Citron vert ou lime, chair sans peau, sans pépins, cru|Citron vert|59|39|1.1|3.1|0.1|2.1|4.3|0.01
13071|Mûre noire (du mûrier), crue|Mûre du mûrier|59|45|1.4|8.1|0.4|8.1|1.7|0.03
13077|Ramboutan ou rambutan, chair sans peau, sans noyau, crue|Ramboutan ou rambutan|59|86|0.7|20|0.2||0.9|0.03
13080|Tamarin, fruit mûr, chair sans peau, avec pépins, cru|Tamarin|59|256|2.8|57.4|0.6|38.8|5.1|0.07
13083|Goyave, chair sans peau, crue|Goyave|59|68|2.5|9|0.9|8.9|5.4|0.01
13085|Pomme Canada, chair sans peau, crue|Pomme Canada|59|51|0.4|11.6|0.1|11|1.6|0.01
13086|Pomme Golden, chair sans peau, crue|Pomme Golden|59|50|0.2|11.7|0.2|11.3|2.5|0.01
13089|Banane, chair sans peau, sèche|Banane sèche|60|365|3.9|78.4|1.8|47.3|9.9|0.01
13100|Prune, sans noyau, crue|Prune|59|52|0.7|9.9|0.3|9.9|1.4|0
13101|Raisin Chasselas, cru|Raisin blanc|59|78|0.8|16.9|0.5|16.5|2|0.01
13110|Griotte, crue|Griotte|59|52|1|10.6|0.3|8.5|1.6|0.01
13111|Pomme, sèche||60|247|0.9|55|0.3|52.5|8.7|0.22
13113|Canneberge ou cranberry, crue|Canneberge ou cranberry|59|47|0.9|7.6|0.2|4|5.7|0.04
13118|Pêche, chair et peau, sans noyau, sèche|Pêche, sèche|60|329|5|65.4|1|51.1|14.3|0.2
13121|Pomme Granny Smith, chair sans peau, crue|Pomme Granny Smith grany|59|51|0.2|11.4|0.2|10.6|2.6|0.01
13122|Pomme Granny Smith, chair et peau, crue|Pomme Granny Smith grany|59|49|0.2|10.7|0.2|10.1|2.8|0.01
13125|Citron, zeste, cru|Citron zeste|59|52|1.5|5.4|0.3|4.2|10.6|0.01
13126|Sureau, baie, crue|Sureau|59|67|0.7|11.4|0.5|6.5|7|0.01
13128|Chayote ou christophine ou chouchou, crue|Chayote christophine chouchou|61|19|0.8|2.8|0.1|1.7|1.7|0.01
13129|Compote, tout type de fruits, allégée en sucres, préemballée, rayon frais|Compote allégée en sucres|62|64|0.2|14.7|0.1|14.1|1.9|0
13131|Olive noire, à l’huile (à la grecque)|Olive noire à la grecque|41|349|2.2|4.3|33.3|0.3|11.6|8.45
13132|Myrtille, surgelée, crue|Myrtille bleuet|59|48|0.4|8.9|0.6|8.4|2.7|0
13134|Salade de fruits, crue|Salade de fruits|59|79|0.6|18|0.2|14.2|1.4|0
13136|Framboise, surgelée, crue|Framboise, surgelée|59|50|1|7|0.5|7|6.5|0.01
13147|Olives vertes, fourrées ou farcies (anchois, poivrons, etc.)||41|156|2.1|1.2|15.2|0.2|3|2.78
13148|Nectarine ou brugnon, jaune, chair et peau, sans noyau, crue|Nectarine ou brugnon, jaune, pulpe et peau, crue|59|50|0.7|11.3|0.2|8.8|0.6|0.01
13149|Nectarine ou brugnon, blanche, chair et peau, sans noyau, crue|Nectarine ou brugnon, blanche, pulpe et peau, crue|59|50|0.8|11.4|0.2|8.9|0.2|0.01
13150|Mûre (de ronce), surgelée, crue|Mûre|59|61|1.2|10.7|0.4||5|0
13151|Compote de pomme, allégée en sucres, rayon ambiant|Compote de pomme, allégée en sucres|62|64|0.2|15.1|0.1|14.3|1.3|0.01
13152|Dessert de fruits, tout type de fruits (en taux de sucres : compotes allégées en sucres < desserts de fruits < compotes), préemballé, rayon ambiant|Dessert de fruits, tout type de fruits (en taux de sucres : compotes allégées en sucres < desserts de fruits < compotes allégée)|62|89|0.3|20.6|0.2|17.4|1.9|0
13153|Purée de fruits, tout type de fruits, type "compote sans sucres ajoutés", rayon ambiant|Compote non sucrée|62|56|0.2|13.3|0.1|11.3|1.7|0.01
13154|Spécialité de fruits, tout type de fruits, sucrée (mélange chairs et/ou purées de fruits, mais toujours avec autre ingrédient), préemballée, rayon ambiant|Compote de fruits divers|62|73|0.3|16.5|0.4|15.1|1.7|0.01
13157|Petit pot fruit avec banane pour bébé||63|57|0.6|12.1|0.2|12|2.3|0
13158|Petit pot fruit sans banane pour bébé||63|49|0.3|10.9|0.2|10.2|2.1|0
13159|Boisson aux fruits pour bébé dès 4/6mois|Boisson aux fruits infantile|9|35|0.2|8.6|0.2|8.2|0.2|0
13160|Boisson à base de plantes pour bébé||9|23|0.2|5.8|0.2|5|0.2|0
13161|Boisson infantile céréales lactées aux légumes pour dîner dès 4/6 mois|Boisson bébé céréales lait légumes dîner|9|82|2.1|11.6|2.8|3.7|0.9|0.09
13162|Boisson infantile céréales lactées aux fruits pour le goûter dès 4/6 mois|Boisson bébé céréales lait goûter|9|68|1.8|7.7|3|6.8|1.5|0.1
13163|Boisson infantile céréales lactées pour le petit déjeuner dès 4/6 mois|Boisson bébé céréales lait petit déjeuner|9|81|2|12.1|2.7|5.7|1.5|0.08
13164|Dessert infantile lacté type crème dessert|Dessert lacté bébé type crème dessert|63|87|3.3|11.3|3.1|8.6|1.5|0.09
13165|Dessert infantile lacté au riz ou à la semoule|Dessert lacté bébé au riz ou à la semoule|63|91|3.5|11.7|3.3|8.7|1.5|0.07
13166|Dessert infantile lacté, sucré, nature ou aux fruits|Dessert lacté bébé nature sucré ou aux fruits|63|97|3.2|12.5|3.5|9.3|1.5|0.07
13167|Céréales instantanées, poudre à reconstituer, dès 4/6 mois|Céréales instantanées, poudre à reconstituer, dès 4/6 mois, bébé|64|393|5.1|88.3|1.7|12.7|1.8|0.04
13168|Céréales instantanées, poudre à reconstituer, dès 6 mois|Céréales instantanées, poudre à reconstituer, dès 6 mois, bébé|64|391|10|81.1|2|32.8|4.3|0.04
13169|Boisson infantile céréales lactées pour le petit déjeuner dès 8/9 mois|Boisson bébé céréales lait petit déjeuner|9|81|2.4|11.6|2.8|5.6|1.5|0.08
13170|Boisson infantile céréales lactées pour le petit déjeuner dès 12 mois|Boisson bébé céréales lait petit déjeuner|9|86|2.2|12.6|2.8|4.7|1.1|0.07
13171|Boisson infantile lactées aux fruits pour le goûter dès 4/6 mois (sans céréales)|Boisson bébé fruits lait goûter|9|72|1.9|10.4|2.6|5.8|1.5|0.05
13173|Boisson infantile céréales lactées pour le petit déjeuner|Boisson bébé céréales lait petit déjeuner|9|86|1.9|12.7|2.9|4.7|0.6|0.08
13174|Spécialité de fruits, tout type de fruits, sans sucres ajoutés (mélange chairs et/ou purées de fruits, mais toujours avec autre ingrédient), préemballée, rayon ambiant|Compote de fruits divers non sucrée|62|58|0.3|12.7|0.4|11.5|1.9|0.01
13175|Pomme, chair sans peau, rôtie/cuite au four|Pomme, rôtie/cuite au four|62|53|0.2|12.9|0.2|12.6|0.5|1
13176|Pomme, chair sans peau, bouillie/cuite à l’eau|Pomme, bouillie/cuite à l’eau|62|54|0.3|11.2|0.4|11|2.4|0
13177|Chayote ou christophine ou chouchou, bouillie/cuite à l’eau|Chayote christophine chouchou|65|22|0.6|2.3|0.5||2.8|0
13178|Canneberge ou cranberry, séchée, sucrée|Canneberge ou cranberry déshydratée|60|332|0.2|76.4|1|72.8|5.7|0.01
13179|Pomelo (dit Pamplemousse) jaune, chair sans peau, sans pépins, cru|Pamplemousse jaune|59|35|0.7|7.3|0.1|7.3|1.1|0
13180|Pomelo (dit Pamplemousse) rose, chair sans peau, sans pépins, cru|Pamplemousse rose|59|32|0.8|6.2|0.1|6.2|1.6|0
13182|Boisson infantile céréales lactées (aliment moyen)|Boisson infantile|9|86|2.2|12.6|2.8|4.7|1.1|0.07
13183|Baie de goji, séchée||60|300|12.1|49|2.9|48.4|11.8|0.91
13184|Olive (aliment moyen)|Olive|41|165|1.3|0.7|16.6|0|3.8|2.83
13185|Compote ou assimilé, tout type de fruits, sans précision sur la teneur en sucres (allégée en sucres ou non, sans sucres ajoutés…) ni sur le rayon (aliment moyen)|Compote|62|80|0.3|19.1|0.2|17.2|1.6|0.01
13186|Olive noire (aliment moyen)|Olive noire|41|182|1.4|0.3|18|0|6.5|2.09
13187|Purée de pommes, type "compote sans sucres ajoutés", rayon ambiant|Compote pomme non sucrée|62|56|1.1|11.6|0.3|11.6|1.7|0.01
13188|Poire Conférence, chair sans peau, crue|Poire|59|49|0.2|11.4|0.2|9.4|3.1|0.01
13189|Poire Williams, chair sans peau, crue|Poire|59|50|0.2|11.5|0.2|9.4|3.1|0.01
13190|Pomme Chantecler, chair sans peau, crue|Pomme|59|47|0.2|11.2|0.2|10.8|1.9|0.01
13191|Pomme Gala, chair sans peau, crue|Pomme|59|52|0.2|11.9|0.2|11.1|1.9|0.01
13192|Pomme Pink lady, chair sans peau, crue|Pomme|59|57|0.2|12.8|0.2|12.3|2.9|0.01
13193|Pêche blanche, chair et peau, sans noyau, crue|pêche blanche|59|44|0.7|9.5|0.2|8.7|2.1|0.01
13194|Pêche blanche, chair sans peau, sans noyau, crue|pêche blanche|59|44|0.6|9.6|0.2|7.8|1.1|0.01
13195|Pêche jaune, chair sans peau, sans noyau, crue|pêche jaune|59|44|0.7|9.8|0.2|7.6|1|0.01
13199|Compote, tout type de fruits autres que pomme seule, allégée en sucres, préemballée, rayon ambiant|Compote allégée en sucres|62|66|0.2|15.4|0.2|14.6|1.6|0.01
13200|Mangue José, chair sans peau, sans noyau, crue, prélevée à La Réunion (Mangifera indica L.)|Mangue La Réunion|66|89|0.8|19.3|0.5|18.4|1.8|0.01
13201|Ananas Victoria ou Queen Victoria, chair sans peau, crue, prélevé à La Réunion|Ananas Victoria La Réunion|66|70|0.9|15.1|0.1|14.9|2.4|0.01
13202|Papaye Colombo (fruit mûr), chair sans peau, sans pépins, crue, prélevée à La Réunion (Carica papaya L.)|Papaye La Réunion|66|38|0.6|7.9|0.1|7.7|2.2|0.01
13203|Rhubarbe, tige, cuite|Rhubarbe, cuite|62|19|0.9|1.4|0.2|1.3|2.3|1
13204|Compote de pêche, préemballée|Compote de pêche|62|106|0.6|24.9|0.1|24.3|1.6|0.02
13205|Compote d’abricot, préemballée|Compote d’abricot|62|103|0.7|24.1|0.1|23.3|1.5|0.02
13206|Compote de rhubarbe, préemballée|Compote de rhubarbe|62|111|0.6|25.8|0.1|24.4|2.4|0.03
13207|Dessert de fruits, tout type de fruits (en taux de sucres : compotes allégées en sucres < desserts de fruits < compotes), préemballé, rayon frais|Dessert de fruits, tout type de fruits (en taux de sucres : compotes allégées en sucres < desserts de fruits < compotes allégée)|62|77|0.3|17.7|0.2|17.1|1.8|0
13208|Spécialité de fruits divers, sucrée (mélange chairs et/ou purées de fruits, mais toujours avec autre ingrédient), préemballée, rayon frais|Compote de fruits divers|62|79|0.4|18.2|0.2|17.1|1.9|0.01
13209|Spécialité de fruits, tout type de fruits, sans sucres ajoutés (mélange chairs et/ou purées de fruits, mais toujours avec autre ingrédient), préemballée, rayon frais|Compote de fruits divers non sucrée|62|56|0.4|12.2|0.3|11.2|1.8|0.01
13210|Purée de fruits, tout type de fruits, type "compote sans sucres ajoutés", préemballée, rayon frais|Compote non sucrée|62|59|0.4|12.7|0.3|11.5|2|0
13211|Compote, autres fruits, préemballée|Compote|62|101|0.2|23.9|0.1|23.1|2|0.01
13212|Compote de pomme, sans précision sur la teneur en sucres ni sur le rayon (aliment moyen)|Compote de pomme, allégée en sucres|62|94|0.2|22.4|0.2|20|1.5|0.02
13213|Dessert de fruits, tout type de fruits (en taux de sucres : compotes allégées en sucres < desserts de fruits < compotes), préemballé, sans précision sur le rayon (aliment moyen)|Compote de pomme, allégée en sucres|62|84|0.3|19.4|0.2|17.3|1.9|0
13214|Purée de fruits, tout type de fruits, type "compote sans sucres ajoutés", sans précision sur le rayon (aliment moyen)|Compote non sucrée|62|56|0.2|13.3|0.1|11.3|1.7|0.01
13215|Spécialité de fruits, tout type de fruits, (mélange chairs et/ou purées de fruits, mais toujours avec autre ingrédient), sans précision sur la teneur en sucres ni sur le rayon (aliment moyen)|Compote de fruits divers|62|73|0.3|16.5|0.4|15.1|1.7|0.01
13395|Raisin cru (aliment moyen)|Pomme|59|71|0.7|16.3|0.2|15.4|1.1|0
13396|Pomme, chair sans peau, crue (aliment moyen)|Pomme|59|51|0.3|11.9|0.2|11.4|2.4|0.01
13397|Poire, chair, crue (aliment moyen)|Poire|59|50|0.2|11.4|0.2|9.4|3.1|0.01
13398|Pêche, chair sans peau, sans noyau, crue (aliment moyen)||59|44|0.7|9.7|0.2|7.7|1|0.01
13399|Nectarine ou brugnon, chair et peau, sans noyau, crue (aliment moyen)|Nectarine ou brugnon|59|50|0.7|11.3|0.2|8.8|0.5|0.01
13400|Abricot pays, chair et peau, sans noyau, au sirop, appertisé, non égoutté, prélevé à la Martinique|Abricot au sirop Martinique conserve|67|59|0.3|13.3|0.1|7.3|1.8|
13401|Abricot pays, chair et peau, sans noyau, cru, prélevé à la Martinique|Abricot Martinique|67|52|0.5|10.8|0.1|3.7|3.1|
13406|Chips d’abricot pays, prélevé à la Martinique|Chips abricot Martinique|67|459|1|68.7|18.7|33.3|6.2|
13416|Jus de mandarine commune, pur jus filtré pasteurisé, prélevée à la Martinique|Jus de mandarine Martinique|67|38|0|9.4|0|9.4|0.2|
13417|Jus de mandarine commune, pur jus filtré, prélevée à la Martinique|Jus de mandarine Martinique|67|42|0.6|8.6|0.6|8.6|0.2|
13418|Jus de mandarine macaque, pur jus filtré, prélevée à la Martinique|Jus de mandarine macaque Martinique|67|46|0.6|10.8|0|3.9|0.2|
13421|Jus de prune de cythère verte "géante" (variété locale), fruit mûr, pur jus filtré, prélevée à la Martinique|Jus de prune de cythère Martinique|67|33|0.3|7.1|0.2|4.3|1|
13422|Jus de prune de cythère verte "géante" (variété locale), fruit vert, pur jus filtré, prélevée à la Martinique|Jus de prune de cythère Martinique|67|32|0.4|6.5|0.3|0|0.8|
13423|Jus de prune de cythère verte "naine" (variété hybride), fruit mûr, pur jus filtré, prélevée à la Martinique|Jus de prune de cythère Martinique|67|46|0.7|10|0.2|6.1|0.9|
13424|Jus de prune de cythère verte "naine" (variété hybride), fruit vert, pur jus filtré, prélevée à la Martinique|Jus de prune de cythère Martinique|67|32|0.7|6.3|0.3|0.2|0.8|
13426|Mango bassignac, chair sans peau, sans noyau, cru, prélevé à la Martinique|Mango Martinique|67|82|0.3|18.5|0||3.2|
13427|Mangue moussache, chair sans peau, sans noyau, crue, prélevé à la Martinique|Mango Martinique|67|93|1.3|20.9|0||2|
13428|Mangue julie, chair sans peau, sans noyau, crue, prélevée à la Martinique|Mangue Martinique|67|82|0.7|18.3|0||2.8|
13429|Mangue verte, chair sans peau, sans noyau, crue, prélevée à la Martinique|Mangue Martinique|67|61|1.3|12.2|0||3.4|
13499|Fruit du jacquier ou jacque, chair sans peau, cru||59|98|1.7|20.6|0.6|19.1|1.5|0.01
13523|Datte du désert, chair et peau, sans noyau, crue||59|139|1.5|31.3|0.1|31.3|3.6|0.02
13529|Dourian ou durian, chair sans peau, sans noyau, cru|Dourian ou durian|59|155|1.5|23.3|5.3||3.8|0.01
13547|Kaki de brousse, fruit, cru||59|80|0.6|17.1|0.2|12.5|3.6|0
13549|Kumquat, chair et peau, sans pépin, cru|Kumquat|59|67|1.9|9.6|0.9|9.4|6.5|0.03
13552|Longan, chair sans peau, sans noyau, cru|Longan, pulpe, cru|59|64|1.3|14|0.1||1.1|0
13564|Nèfle du Japon, chair et peau, sans noyau, crue||59|48|0.4|9.9|0.2|6.1|1.7|0
13583|Prune violette, sans noyau, crue||59|46|0.8|9.6|0.1|9.6|1.9|0
13614|Pamplemousse chinois, chair sans peau, sans pépins, cru|Pamplemousse pomelo chinois|59|38|0.8|7.1|0||1|0
13620|Pomme Golden, chair et peau, crue|Pomme Golden|59|54|0.2|12.8|0.2|11.5|1.4|0.01
13621|Raisin noir Muscat, cru|Raisin noir|59|87|0.7|20|0.2|19.6|2.7|0.01
13623|Abricot, dénoyauté, sec, moelleux (réhydraté à 35-45%)|Abricot mœlleux|60|200|2.3|51.1|0.4|29.9|3.5|0.01
13704|Abricot au sirop (sans précision sur léger ou classique), appertisé, égoutté (aliment moyen)|Abricot au sirop conserve|68|68|0.6|15.5|0.2|14.9|1.4|0.03
13705|Macédoine ou cocktail ou salade de fruits, au sirop (sans précision sur léger ou classique), appertisé, égouttée (aliment moyen)|Macédoine ou Fruits au sirop conserve|68|65|0.2|15.2|0.2|13|2|0.01
13706|Macédoine ou cocktail ou salade de fruits, au sirop, appertisé, égoutté|Macédoine ou Fruits au sirop conserve|68|71|0.2|16.8|0.2|13.8|2.1|0.01
13707|Macédoine ou cocktail ou salade de fruits, au sirop, appertisé, non égoutté|Macédoine ou Fruits au sirop conserve|68|75|0.2|17.8|0.2|14.3|1.3|0
13708|Macédoine ou cocktail ou salade de fruits, au sirop léger, appertisé, égoutté|Macédoine ou cocktail ou salade de fruits, au sirop léger conserve|68|59|0.2|13.7|0.2|12.2|1.9|0.01
13709|Macédoine ou cocktail ou salade de fruits, au sirop léger, appertisé, non égoutté|Macédoine ou cocktail ou salade de fruits, au sirop léger conserve|68|60|0.2|14|0.1|12.3|1.2|0
13712|Abricot au sirop léger, appertisé, égoutté|Abricot au sirop allégé conserve|68|61|0.9|13.5|0.2|13.1|1.4|0.02
13713|Abricot au sirop léger, appertisé, non égoutté|Abricot au sirop allégé conserve|68|62|0.8|14|0|14|0.8|0.03
13714|Abricot au sirop, appertisé, égoutté|Abricot au sirop conserve|68|70|0.5|16|0.2|15.3|1.4|0.03
13715|Abricot au sirop, appertisé, non égoutté|Abricot au sirop conserve|68|70|0.3|16.3|0.2|15.1|0.8|0.03
13716|Ananas au jus d’ananas, appertisé, égoutté|Ananas au jus conserve|68|56|0.2|12.9|0.2|12.8|1.4|0
13717|Ananas au jus d’ananas, appertisé, non égoutté|Ananas au jus conserve|68|55|0.2|12.9|0.2|12.6|0.9|0
13718|Ananas au sirop léger, appertisé, égoutté|Ananas au sirop allégé conserve|68|66|0.2|15.3|0.2|15.3|1.6|0
13719|Ananas au sirop léger, appertisé, non égoutté|Ananas au sirop allégé conserve|68|66|0.2|15.6|0.1|15.6|1|0
13724|Litchi, chair sans peau, sans noyau, au sirop léger, appertisé, égoutté||68|63|0.6|14.3|0.2|14|1.1|1
13730|Pêche, sans noyau, au sirop léger, appertisée, égouttée|Pêche au sirop léger conserve|68|59|0.5|13.5|0.2|13.1|1.5|0.01
13731|Pêche, sans noyau, au sirop léger, appertisée, non égouttée|Pêche au sirop léger conserve|68|60|0.3|14|0|12.9|0.9|0
13734|Poire au sirop léger, appertisée, égouttée|Poire au sirop léger conserve|68|64|0.2|13.9|0.4|11.5|2.6|0.01
13735|Poire au sirop léger, appertisée, non égouttée|Poire au sirop léger conserve|68|63|0.3|14.5|0.1|12.8|1.2|0.01
13742|Melon miel ou melon honeydew, chair sans peau, sans pépins, cru|Melon miel|59|22|0.5|4.3|0.1|4.2|0.8|0.04
13996|Fruit séché (aliment moyen)|Fruit sec|60|267|2.1|61.3|0.6|52.1|6.4|0.07
13997|Fruits rouges, crus (framboises, fraises, groseilles, cassis)|Fruits rouges (framboises, fraises, groseilles, cassis)|59|46|1|7|0.5|7|4.5|0.01
13998|Coulis de fruits rouges (framboises, fraises, groseilles, cassis)|Coulis de fruits rouges|51|124|0.6|27.7|0.5|27.6|1.8|1
13999|Fruit cru (aliment moyen)|Fruit cru|59|57|0.7|12.1|0.3|10.4|2|0.01
14000|Chevreuil, viande rôtie/cuite au four|Chevreuil|69|174|32.6|0|4.8|0|0|0.17
14002|Sanglier, viande crue|Sanglier, cru|69|150|21.5|0|7.1|0|0|0.21
14003|Sanglier, viande rôtie/cuite au four|Sanglier|69|153|28.3|0|4.4|0|0|0.15
14004|Lièvre, viande crue|Lièvre|69|111|21.6|0|2.7|0|0|0.15
14005|Chevreuil, viande crue|Chevreuil, cru|69|110|23|0|2|0|0|0.05
14006|Cerf, viande crue|Cerf, cru|69|114|23|0|2.4|0|0|0.13
14007|Cerf, viande rôtie/cuite au four|Cerf|69|150|30.2|0|3.2|0|0|0.14
14008|Gibier à poil, cuit (aliment moyen)|Gibier|69|160|30.2|0|4.4|0|0|0.15
15000|Amande, avec peau, sans sel ajouté|Amande|70|615|18.8|9.5|51.3|4.2|12.5|0.01
15001|Cacahuète, sans sel ajouté|Arachide|70|623|22.8|14.8|49.1|5.9|8.6|0.02
15002|Cacahuète, grillée, salée|Arachide, grillée, salée|70|635|22.9|14.2|50.8|4.2|8.1|1.26
15004|Noisette, sans sel ajouté|Noisette|70|632|14.4|7.2|56.9|4.9|11.6|0.01
15005|Noix, cerneau, séchée|Noix|70|709|13.3|6.9|67.3|3|6.7|0.07
15006|Noix de coco, chair, fraîche|Noix de coco fraîche|70|369|3.5|4.7|34.7|4.7|10.6|0.05
15007|Noix de coco, chair, sèche|Noix de coco râpée|70|692|6.8|7.8|66.8|6.9|13.7|0.08
15008|Noix du Brésil ou noix d’Amazonie, sans sel ajouté|Noix du Brésil ou d’Amazonie|70|701|14.3|4.2|67.1|2.3|7.5|0.01
15009|Pistache, grillée, salée||70|617|18.9|15.9|49.5|7.6|9.3|1.67
15010|Sésame, graine||70|606|17.7|12.8|49.7|0.3|11.8|0.05
15011|Tournesol, graine||70|653|21.3|10.1|55.5|2.6|6.4|0.02
15013|Crème de marron ou confiture de châtaigne, préemballée|Crème de marrons|50|278|0.9|65.9|0.7|51.5|2.3|0.01
15014|Noix de coco, amande immature, fraîche||70|360|3.3|6.2|33.5|6.2|9|0.05
15015|Purée de marrons, appertisée||70|102|2.3|22.8|0.2|||0
15017|Mélange apéritif de graines salées et fruits séchés||70|583|16.9|23.7|44.1|23.7|5.9|2.14
15018|Mélange apéritif de graines salées et raisins secs||70|561|16.6|27.1|39.6|21.6|8.4|0.42
15019|Noix de cajou, grillée, salée||70|632|15.2|26.7|49.5|8|3.9|1.15
15020|Châtaigne, bouillie/cuite à l’eau|Châtaigne|70|123|2|23|1.4|0|4.5|0.07
15021|Châtaigne, grillée|Châtaigne|70|211|3.3|41.1|1.7|11.3|7.1|1
15024|Châtaigne, crue|Châtaigne|70|189|2|36.8|1.8|7.9|8.1|0.01
15025|Pignon de pin||70|712|13.7|2.9|68.4|1.8|10|0.02
15026|Noix de pécan, sans sel ajouté|Noix de pécan|70|727|9.2|4.2|72|3.8|9.6|0
15027|Noix de macadamia, sans sel ajouté|Noix de macadamia|70|757|7.9|5.2|75.8|4.2|8.6|0.01
15029|Graine germée de luzerne, crue|Luzerne, graine germée|61|29|3.4|0.8|0.7|0.2|1.9|0.01
15032|Luzerne, graine||70|426|29.7|39.3|12.6||7.9|
15033|Noisette grillée, sans sel ajouté|Noisette grillée|70|684|14.4|8.8|62.4|4.9|9.4|
15034|Lin, graine|Lin|70|528|19|6.5|40.3|1.6|24.4|0.1
15035|Sésame, graine décortiquée||70|620|20.4|10.3|51|0.5|11.6|0.12
15037|Cacahuète, grillée à sec, salée|Arachide grillée|70|615|21.6|17.9|47.7|3.7|7.4|1.8
15038|Sésame, grillé, graine décortiquée||70|582|17|9.1|48|0.5|16.9|0.1
15039|Châtaigne ou marron, appertisé|Châtaigne ou Marron conserve|70|145|2|28.8|1.4|3.9|4|0.13
15041|Amande, émondée, sans sel ajouté|blanchie blanche sans peau mondée|70|631|21.4|8.8|52.5|4.6|9.9|0.05
15042|Amande, grillée, salée||70|647|20|12.2|53.9|3.9|8.5|0.95
15043|Noix de macadamia, grillée, salée||70|724|7|9.9|70.2|4.4|9.5|0.9
15044|Pistache, grillée, sans sel ajouté|Pistache, grillée|70|631|18.4|14.9|51.6|7.8|10.2|0.01
15045|Tournesol, graine, grillé, salé||70|626|21.2|12.7|51|3.3|8.3|2.63
15046|Noix de pécan, salées||70|731|10.2|5|73|4.9|3|1
15047|Chia, graine, séchée|Chia, graine|70|454|16.5|7.7|30.7||34.4|0.04
15048|Mélange apéritif de graines et fruits séchés, sans sel ajouté|Mélange apéritif de graines (non salées) et fruits séchés|70|493|8.3|51|26.3|7|6.4|0.3
15049|Mélange apéritif de graines et raisins secs, sans sel ajouté|Mélange apéritif de graines (non salées) et raisins secs|70|541|12.5|31.8|37.2|29.4|9.6|0.02
15050|Noisette grillée, salée||70|664|13.4|7.7|61.2|2.9|9.4|0.83
15052|Lin, brun, graine|Lin brun|70|533|18|3.6|42.2|1.4|26.9|0.1
15053|Cacahuète, grillée, sans sel ajouté|Arachide, grillée, sans sel ajouté|70|644|23.5|14.4|51.9|6|5.7|1
15054|Noix de cajou, grillée, sans sel ajouté|Noix de cajou, grillée, non salée|70|618|17.4|21.3|48.1|6.6|8.4|0.01
15055|Noix de cajou, grillée à sec, sans sel ajouté|Noix de cajou, grillée à sec, non salée|70|630|17.4|23.5|49|6.6|5.7|0.02
15057|Cacahuète, grillée, aromatisée|Arachide aromatisée|70|598|22.8|14.6|46.6|3.6|7.8|1.92
15058|Cacahuète caramélisée ou chouchou|Arachide enrobée de sucre|71|544|12.9|51.4|29.7|44.7|6.1|0.01
15059|Mélange apéritif de graines grillées, salées|Mélange apéritif de graines grillées et salées|70|637|18.6|9.7|54.7|4.5|10.5|0.95
15062|Amande, grillée, salée, goût fumé||70|629|18.6|9|54|4.6|8.2|1.23
15063|Chanvre ou chènevis, graine décortiquée||70|617|30.8|5.4|48.8|1.5|4|0.01
15064|Courge, graine, séchée||70|618|29.5|5.4|49.1|1.4|6|0.02
15065|Fruits à coques et cacahuète, salé (aliment moyen)||70|630|20.4|17.6|50.1|5.2|7.1|1.35
15066|Fruits à coques et cacahuète, sans sel ajouté (aliment moyen)||70|632|15.5|10.5|55|5.5|10.7|0.01
15201|Pâte d’amande, préemballée||71|432|5.8|70.3|13.5|60.1|2.8|0.02
15202|Beurre de cacahuète ou pâte d’arachide|Beurre de cacahuète|70|643|22.2|17.3|51.4|10.5|5|1.07
15203|Tahin ou purée de sésame|Tahin ou Purée de sésame tahini|70|631|17.7|13.8|53.4|0.5|7|0.19
16030|Huile ou beurre de cacao||72|900|0|0|100|0|0|0
16040|Huile ou graisse de coco, sans précision||72|897|0|0.4|99.5|0|0|0
16050|Huile ou graisse de coco, vierge||72|899|0.2|0|99.9|0|0|2
16060|Huile ou graisse de coco (coprah), raffinée||72|900|0|0|100|0|0|0
16080|Matière grasse ou graisse végétale solide (type margarine) pour friture ou graisse à frire|Végétaline|72|898|0.2|0|99.8|0|0|0.01
16110|Huile ou beurre de karité||72|900|0|0|100|0|0|0
16128|Huile pour friture, sans précision|Frial|72|900|0|0|100|0|0|0.01
16150|Huile de palme, raffinée||72|900|0|0|100|0|0|0
16200|Huile ou graisse de palmiste, sans précision||72|900|0|0|100|0|0|0
16400|Beurre à 80% MG minimum, doux|Beurre|73|753|0.6|0.7|83|0.7|0|0.04
16401|Huile de beurre ou beurre concentré|Huile de beurre ou Beurre concentré|73|900|0.3|0|99.9|0|0|0.01
16402|Beurre à 80% MG, demi-sel|Beurre demi-sel|73|725|0.8|0.5|80|0.5|0|1.9
16403|Beurre à 80% MG, salé|Beurre salé|73|732|0.5|0.7|80.8|0|0|2.52
16404|Beurre à 80% MG minimum, doux, tendre|Beurre tendre|73|755|0.7|0.5|83.4||0|0.06
16410|Beurre à 60-62% MG, à teneur réduite en matière grasse, doux|Beurre allégé|73|550|0.6|0.7|60.6|0.1|0|0.04
16411|Beurre à 60-62% MG, à teneur réduite en matière grasse, demi-sel|Beurre allégé, demi-sel|73|555|0.9|0.5|61|0.5|0|1.13
16412|Beurre ou assimilé allégé (léger ou à teneur réduite en matière grasse), doux (aliment moyen)|Beurre allégé|73|367|0.3|3.7|39.1|1|0.5|0.4
16413|Beurre sans précision sur la teneur en matière grasse (allégé ou non), demi-sel (aliment moyen)|Beurre|73|712|0.8|0.5|78.6|0.5|0|1.85
16414|Beurre ou assimilé sans précision sur la teneur en matière grasse, doux (aliment moyen)|Beurre|73|731|0.6|0.9|80.5|0.7|0|0.06
16415|Beurre à 39-41% MG, léger, doux|Beurre allégé|73|390|0.3|3.6|41.7|1.3|0|0.45
16416|Beurre à 39-41% MG, léger, demi-sel||73|376|0|4|40|1.5|0|1.38
16520|Saindoux||74|900|0|0|100|0|0|0
16530|Lard gras, cru|Lard gras|74|810|2.9|0|88.7|0|0|0.03
16540|Graisse de poulet||74|898|0|0|99.8|0|0|0
16550|Graisse de canard||74|898|0|0|99.8|0|0|0
16560|Graisse d’oie||74|898|0|0|99.8|0|0|0
16570|Graisse de dinde||74|898|0|0|99.8|0|0|0
16588|Matière grasse tartinable à teneur en MG <= 41%, doux, aux stérols végétaux|Proactiv tartine|75|321|0.2|1.3|35|0.2|0|0.72
16589|Matière grasse tartinable à teneur en MG > 62%, doux, riche en oméga 3|Primevère tartine et cuisson|75|616|0|0|67.7|0|3.6|0.26
16590|Matière grasse tartinable à teneur en MG > 62%, doux, standard|Margarine, Astra|75|650|0|0.1|72.1|0.1|0.1|0.54
16591|Matière grasse tartinable à teneur en MG > 41% et <= 62%, doux, standard|Le Fleurier|75|540|0.2|0.1|60|0.1|0|0.38
16592|Matière grasse tartinable à teneur en MG <= 41%, doux, standard||75|366|1.4|2.9|38.6|1.4|0|0.53
16593|Matière grasse tartinable à teneur en MG > 62%, demi-sel, standard||75|630|0.2|0.2|70|0.2|0|1.4
16594|Matière grasse tartinable à teneur en MG > 41% et <= 62%, demi-sel, standard|Le Fleurier demi-sel|75|516|0|0.3|57.3|0.3|0|1.53
16595|Matière grasse tartinable à teneur en MG > 41% et <= 62%, doux, aux stérols végétaux|Proactiv|75|547|0.2|0|60.8|0|0|0.32
16596|Matière grasse tartinable à teneur en MG > 41% et <= 62%, doux, riche en oméga 3|Fruit d’Or oméga 3, St Hubert oméga 3|75|508|0.1|0.1|56.4|0.1|0.1|0.37
16597|Matière grasse tartinable à teneur en MG > 41% et <= 62%, demi-sel, riche en oméga 3|St Hubert oméga 3 demi sel|75|506|0|0|56.3|0|0|1.4
16598|Matière grasse tartinable à teneur en MG <= 41%, demi-sel, aux stérols végétaux|Proactiv tartine demi sel|75|321|0.2|1.4|35|0.2|0|1.2
16599|Matière grasse tartinable à teneur en MG <= 41%, doux, riche en oméga 3||75|308|0|0.4|34|0|0|0.3
16600|Matière grasse tartinable à teneur en MG <= 41%, demi-sel, standard||75|356|0.8|2.8|38|1.2|0|1.65
16601|Matière grasse tartinable, sans précision sur la teneur en matière grasse, doux, standard (aliment moyen)||75|557|0.3|0.4|61.7|0.3|0|0.45
16602|Matière grasse tartinable, sans précision sur la teneur en matière grasse, demi-sel, standard (aliment moyen)||75|502|0.1|0.7|55.5|0.5|0|1.53
16603|Matière grasse tartinable, sans précision sur la teneur en matière grasse, doux, riche en oméga 3 (aliment moyen)||75|501|0.1|0.1|55.6|0.1|0.1|0.37
16713|Matière grasse laitière à 15-25% MG, légère, "à tartiner", doux, enrichie en vitamine(s)|Tendre et léger elle & Vire|73|197|0.2|6.2|19.1|1.6|1.5|0.63
17001|Huile végétale (aliment moyen)|Huile|72|899|0.2|0|99.9|0|0|0.01
17020|Huile de noyaux d’abricot||72|900|0|0|100|0|0|0
17030|Huile d’amande||72|900|0|0|100|0|0|0
17040|Huile d’arachide||72|899|0.2|0|99.9|0|0|0.01
17100|Huile d’avocat||72|900|0|0|100|0|0|0
17110|Huile de germe de blé||72|900|0|0|100|0|0|0
17130|Huile de colza||72|900|0|0|100|0|0|0
17170|Huile de coton||72|900|0|0|100|0|0|0
17180|Huile de lin||72|900|0|0|100|0|0|0
17190|Huile de maïs||72|900|0|0|100|0|0|0
17210|Huile de noisette||72|900|0|0|100|0|0|0
17220|Huile de noix||72|900|0|0|100|0|0|0
17270|Huile d’olive vierge extra||72|899|0.2|0|99.9|0|0|0.01
17325|Huile de pavot||72|900|0|0|100|0|0|0
17350|Huile de pépins de raisin||72|900|0|0|100|0|0|0.01
17390|Huile de son de riz||72|900|0|0|100|0|0|0
17400|Huile de sésame||72|900|0|0|100|0|0|0
17420|Huile de soja||72|900|0|0|100|0|0|0
17440|Huile de tournesol||72|900|0.2|0|100|0|0|0.03
17630|Huile de foie de morue||76|900|0|0|100|0|0|0
17640|Huile de sardine||76|900|0|0|100|0|0|0
17645|Huile de saumon||76|900|0|0|100|0|0|0
17650|Huile de hareng||76|900|0|0|100|0|0|0
17700|Huile combinée (mélange d’huiles)|Isio 4|72|897|0|0.5|99.5|0|0|0.01
17701|Huile combinée, mélange d’huile d’olive et de graines||72|900|0|0|100|0|0|0
17850|Huile de chanvre||72|900|0|0.2|100|0.1|0.2|0
17900|Huile d’argan ou d’argane||72|889|0|0|98.7|0|0|
18001|Boisson gazeuse aromatisée, sans fruit, sans sucres ajoutés, avec édulcorants|Soda édulcoré light zéro non sucré, Seven up free, Schweppes zero|77|0.2|0|0.1|0|0.1|0.1|0.01
18003|Café, moulu||78|341|13.9|20.3|13.9||39.7|0.1
18004|Café, non instantané, sans sucres ajoutés, prêt à boire|Café, non sucré|79|5.8|0.2|1.4|0|0|0.2|0.01
18005|Café, poudre soluble||78|291|18.5|41.9|1.1|0|20|0.2
18007|Cocktail ou boisson apéritive sans alcool à base de jus de fruits sans sirop|Virgin pina colada, virgin mojito, planteur sans alcool, caipirinha sans alcool, mister cocktail|77|43|0|10.7|0|9.8|0.1|0.02
18009|Eau minérale, embouteillée, faiblement minéralisée (aliment moyen)|Eau minérale|80|0|0|0|0|0|0|0
18010|Limonade, sucrée||77|33|0|8.2|0|8.2|0.1|0
18011|Eau de coco||81|12|0.2|3.3|0.1|2.5|0.2|0.05
18012|Boisson à l’eau minérale ou de source, aromatisée, sucrée|Vittel up|77|16|0|4|0|4|0.1|0
18013|Tonic ou bitter, sans sucres ajoutés, avec édulcorants|Schweppes indian tonic édulcoré light zéro non sucré|77|0.2|0|0.1|0|0.1|0.2|0
18014|Tonic ou bitter, sucré, avec édulcorants|Gini Lemon, Schweppes indian tonic|77|22|0|5.5|0|5.5|0|0
18015|Boisson au thé, aromatisée, sucrée, avec édulcorants|Thé glacé, ice tea, édulcoré light, Lipton ice tea, Liptonic, Fuze tea, Nestea, Arizona|77|17|0|4.2|0|4.2|0.1|0.03
18016|Limonade, sucrée, avec édulcorants|Limonade sucrée édulcorée light zéro non sucrée|77|8|0|2|0|2|0|0.01
18017|Sirop à diluer, sucré|Teisseire|78|252|0.2|62.5|0.2|58.8|0.2|0.02
18018|Cola, sucré|Coca, Pepsi,cherry vanille|77|40|0|10|0|10|0|0.01
18019|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sucrée|Soda aux fruits, Orangina, Orangina rouge, Pulp orange|77|46|0|11.3|0|9.5|0|0.01
18020|Thé infusé, sans sucres ajoutés|Thé non sucré|79|0.4|0.1|0|0|0|0|0
18021|Boisson plate aux fruits (teneur en fruits < 10%), sans sucres ajoutés, avec édulcorants|Boisson fruits édulcorée light non sucré|77|4.1|0.1|1|0|1|0|0.05
18022|Tisane infusée ou infusion, sans sucres ajoutés|Camomille, tilleul, verveine|79|0.8|0|0.2|0|0|0|0
18023|Boisson plate aux fruits (teneur en fruits < 10%), sucrée|Citronnade, Kas|77|26|0.1|6.4|0.1|6.1|0|0.01
18024|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucrée, avec édulcorants|Boisson fruits édulcorée light, Fanta orange|77|23|0.1|5.8|0.1|5.4|0.2|0.01
18025|Kombucha, préemballé||77|6.6|0.2|1.4|0.1|1.4|0.2|0.01
18026|Boisson gazeuse aromatisée, sans fruit, sucrée|Soda, Mirinda ananas, Mirinda citron, mirinda fraise, Ricqles menthe, Finley ginger ale, Freez|77|34|0|8.3|0|8.3|0|0.01
18028|Boisson à l’eau minérale ou de source, aromatisée, sans sucres ajoutés, sans édulcorants|Badoit zest, Salvetat citron|77|0.1|0|0|0|0|0|0.02
18029|Boisson rafraîchissante sans alcool (aliment moyen)|Boisson|77|28|0.1|6.9|0|6.6|0.1|0.01
18030|Boisson à l’eau minérale ou de source, aromatisée, sans sucres ajoutés, avec édulcorants|Boisson à l’eau minérale ou de source, aromatisée édulcorée light|77|0|0|0|0|0|0.2|0
18033|Boisson gazeuse aux fruits (teneur en fruits < 10%), sucrée, avec édulcorants|Soda aux fruits édulcoré light, Mirinda orange, Sumol ananas, Fanta citron|77|27|0|6.8|0|6.7|0|0.01
18034|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sucrée, avec édulcorants|Soda aux fruits édulcoré light, Sumol orange, Fanta orange|77|28|0|6.9|0|6.7|0.1|0.01
18035|Limonade, sans sucres ajoutés, avec édulcorants|Limonade édulcorée light zéeo non sucrée|77|0.5|0|0.1|0|0.1|0.1|0.01
18037|Cola, sucré, avec édulcorants|Coca, Pepsi, édulcoré light zéro non sucré|77|24|0|6.1|0|6|0.2|0.01
18039|Diabolo (limonade et sirop), sucré|Diabolo|77|34|0.1|8.4|0|8.4|0.1|0.01
18041|Lait de coco|végétarien|14|199|1.9|4.3|19.2|2.5|0.8|0.07
18044|Eau minérale (aliment moyen)|Eau minérale|80|0|0|0|0|0|0|0
18045|Eau minérale, embouteilée, plate (aliment moyen)|Eau minérale|80|0|0|0|0|0|0|0
18046|Eau minérale, embouteilée, gazeuse (aliment moyen)|Eau minérale|80|0|0|0|0|0|0|0.01
18048|Boisson gazeuse aux fruits (teneur en jus non spécifiée), sucrée (aliment moyen)|Boisson gazeuse aux fruits|77|45|0|10.9|0|9.3|0|0.01
18049|Boisson gazeuse aux fruits (teneur en fruits < 10%), sucrée|Soda aux fruits, Kas citron, Kas orange, Pulco fines bulles|77|34|0|8.4|0|8.2|0|0.01
18050|Boisson gazeuse aux fruits (teneur en fruits < 10%), à teneur réduite en sucres||77|29|0|7.2|0.1|7.1|0|0.01
18051|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sans sucres ajoutés, avec édulcorants|Soda aux fruits édulcoré light, Orangina light, Pulp orange zero|77|3.7|0|0.9|0|0.8|0.2|0.01
18057|Boisson préparée à partir de boisson concentrée à diluer type menthe, fraise, etc, sans sucres ajoutés, avec édulcorants, type "sirop 0%", diluée dans l’eau|Sirop édulcoré light zéro non sucré, grenadine dilué|77|6|0.2|1.5|0|1|0|0.03
18058|Boisson préparée à partir de sirop à diluer type menthe, fraise, etc, sucré, dilué dans l’eau|Sirop à l’eau, menthe à l’eau, grenadine dilué|77|31|0.1|7.7|0|7.7|0|0.01
18059|Boisson concentrée à diluer, sans sucres ajoutés, avec édulcorants, type "sirop 0%"|Sirop 0% édulcoré light, Teisseire|78|20|0.2|3.8|0.2|0.7|0.7|0.03
18060|Cola, sans sucres ajoutés, avec édulcorants|Coca, Pepsi, dr Pepper, édulcoré light zéro non sucré|77|1|0|0.2|0|0|0|0.01
18062|Boisson au thé, aromatisée, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Ice tea, thé glacé|77|21|0|5.3|0|5.1|0.1|0.02
18063|Cola, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Coca, Pepsi|77|28|0|6.9|0|6.8|0|0.01
18064|Boisson au thé, aromatisée, à teneur réduite en sucres|Thé glacé, ice tea, light, allégé en sucres|77|15|0|3.8|0|3.6|0.1|0.01
18065|Boisson au thé, aromatisée, sans sucres ajoutés, avec édulcorants|Thé glacé, ice tea, édulcoré light, Lipton ice tea zéro|77|0.5|0|0.2|0|0.1|0.1|0.03
18066|Eau du robinet||80|0|0|0|0|0|0|0.01
18067|Cola, sucré, sans caféine|Coca, Pepsi sans caféine|77|41|0.1|10.2|0.1|10.2|0.2|0
18068|Cola, sans sucres ajoutés, avec édulcorants, sans caféine|Coca, Pepsi édulcoré sans caféine light zéro non sucré|77|0.1|0.1|0.1|0.1|0.1|0.2|0.01
18069|Café, décaféiné, poudre soluble|Café, décaféiné, poudre|78|352|11.6|76|0.2|0|0|0.06
18070|Café décaféiné, non instantané, sans sucres ajoutés, prêt à boire|Café décaféiné, non sucré|79|4.4|0.1|0.6|0.2|0|0|0.02
18071|Café expresso, non instantané, sans sucres ajoutés, prêt à boire|Café court ristretto|79|6.5|0.2|1.2|0.2|0|0.2|0.01
18072|Café décaféiné, instantané, sans sucres ajoutés, prêt à boire|Café soluble décaféiné, non sucré|79|2.1|0.1|0.4|0|0|0|0.01
18073|Café, instantané, sans sucres ajoutés, prêt à boire|Café soluble, non sucré|79|1.6|0.1|0.3|0|0|0|0.01
18075|Boisson au thé, aromatisée, sucrée|Thé glacé, ice tea, Honest, Nestea, May Tea, Pure leaf|77|23|0|5.8|0|5.7|0.1|0.02
18076|Thé, feuille||78|232|19.4|6.3|2||55.8|0.11
18078|Boisson gazeuse aromatisée, sans fruit, sucrée, avec édulcorants|Soda édulcoré light, Schweppes Lemon, Schweppes Agrumes, Sprite|77|22|0|5.6|0|5.6|0.1|0.01
18100|Cacao, sans sucres ajoutés, poudre soluble|Cacao en poudre van houten non sucré|78|387|22.4|11.6|20.6|0.9|29.5|0.11
18101|Poudre cacaotée ou au chocolat pour boisson, sucrée||78|379|6.7|75.6|3.3|67.9|10.5|0.21
18102|Poudre maltée, cacaotée ou au chocolat pour boisson, sucrée, enrichie en vitamines et minéraux|Ovomaltine|78|402|9.9|79.4|5|78.5||0.55
18104|Chocolat chaud, boisson instantanée, sucrée, prête à boire (reconstituée avec du lait demi-écrémé)|Boisson cacaotée ou au chocolat, instantanée, sucrée, prête à boire (reconstituée avec du lait demi-écrémé standard)|79|66|3.8|9.5|1.4|8.7|0|0.12
18106|Chocolat chaud, boisson instantanée, sucrée, enrichie en vitamines, prête à boire (reconstituée avec du lait demi-écrémé)|Boisson cacaotée ou au chocolat, instantanée, sucrée, enrichie en vitamines, prête à boire (reconstituée avec du lait demi-écrémé standard)|79|71|4.1|9.9|1.7||0.2|
18107|Boisson à l’amande, nature, sans sucres ajoutés, non enrichie, préemballée|végétale lait végétarien|81|36|1.1|0.7|3.2|0|0.2|0.05
18110|Boisson à l’amande, sucrée, enrichie en calcium, préemballée|végétale lait végétarien|81|44|0.7|4|2.8|3.4|0.2|0.1
18111|Boisson à l’amande, préemballée (aliment moyen)|végétale lait végétarien|81|36|1.1|0.7|3.2|0|0.2|0.05
18112|Boisson végétale, préemballée (aliment moyen)|végétale lait végétarien|81|44|2.7|2.4|2.3|1.3|0.6|0.06
18113|Boisson au soja, préemballée (aliment moyen)|végétale lait végétarien|81|46|3.2|2.9|2|1.8|0.8|0.07
18150|Chicorée et café, poudre soluble||78|332|9.3|66.9|0.3||12|0.72
18151|Café au lait, café crème ou cappuccino, instantané ou non, sans sucres ajoutés, prêt à boire|Café au lait, café crème ou cappuccino, non sucré|79|22|1.4|2.3|0.8|2.3|0|0.06
18152|Chicorée, poudre soluble|Leroux|78|323|3.3|57.2|2.5|21.7|29.2|0.39
18153|Chicorée et café, instantané, sans sucres ajoutés, prête à boire (reconstituée avec du lait demi-écrémé)|Ricoré|79|54|3.7|5.9|1.6|5|0.5|0.13
18154|Thé noir, infusé, sans sucres ajoutés|Thé noir non sucré|79|1.3|0|0.3|0|0|0|0.01
18155|Thé vert, infusé, sans sucres ajoutés|Thé vert non sucré|79|5.1|0|1.1|0||0|0.01
18160|Café au lait ou cappuccino, poudre soluble|Café au lait ou cappuccino, poudre|78|416|12.2|70.1|8.8|52|3.3|0.79
18161|Chicorée, instantanée, sans sucres ajoutés, prête à boire (reconstituée avec du lait demi-écrémé)|Leroux|79|94|0|7.1|7.1||0.6|0.13
18162|Chicorée et café, instantané, sans sucres ajoutés, prête à boire (reconstituée avec de l’eau)|Ricoré|79|28|0.6|6.1|0.1|0.4|0.6|0.02
18163|Café au lait ou cappuccino au chocolat, poudre soluble|Café au lait ou cappuccino au chocolat, poudre|78|384|11.2|63|9|59|3.5|1.25
18167|Poudre cacaotée ou au chocolat pour boisson, sucrée, enrichie en vitamines et minéraux|Poudre cacaotée ou au chocolat sucrée pour boisson, enrichie en vitamines et minéraux|78|376|4.7|79.3|3|76.7|6.5|0.43
18168|Poudre cacaotée ou au chocolat pour boisson, sucrée, enrichie en vitamines|Poudre cacaotée ou au chocolat pour boisson, sucrée , enrichie en vitamines|78|386|4.3|85|2|82.7|5.3|0.31
18220|Spécialité à diluer au citron pour boissons ou usages culinaires, sans sucres ajoutés|Pulco non sucré|78|18|0.2|1|0|0.9|0|0
18294|Boisson plate aux fruits (teneur en fruits < 10%), sucrée, rayon frais, enrichie en vitamine(s)|Sunny Delight|77|34|0|8.4|0|8.3|0|0.01
18295|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucrée, enrichie en vitamine(s)|Capris sun multivitamine, Solevita multivitamine, Fruima cocktail ACE, Pago ACE|77|38|0|9.5|0|9.2|0.2|0.01
18296|Boisson aux fruits avec de la purée de fruits type smoothie (teneur en fruits >=50%), enrichie en vitamine(s)|Smoothie, Innocent Fa-bu-bleu, Naked machine|77|51|0.5|11.5|0.5|9.9|0.5|0.01
18297|Boisson plate aux fruits (teneur en fruits >= 50%), rayon ambiant, enrichie en vitamine(s)|Gayelord Hauser équilibre grenade cranberry|77|45|0.2|10.9|0|10.3|0.7|0.01
18298|Boisson plate aux fruits (teneur en fruits >= 50%), rayon ambiant|Boisson plate aux fruits|77|42|0.2|10|0.1|9.4|0.4|0.01
18299|Citronnade, boisson plate au citron (teneur en fruits >= 10% et < 50%), sucrée|Citronnade Pulco|77|23|0|5.8|0|5.6|0.2|0.01
18300|Boisson aux fruits avec de la purée de fruits type smoothie (teneur en fruits >= 50%), sans sucres ajoutés, rayon frais|Smoothie lidl chef selection kiwi ananas, Vitamont mangue coco|77|68|0.8|12.1|1.4|11.8|1.4|0
18304|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), à teneur réduite en sucres|Volvic Kids, Volvic Juicy|77|19|0.2|4.7|0.2|4.7|0|0.01
18305|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sans sucres ajoutés|Oasis o verger|77|13|0.1|3.2|0|3.1|0|0.01
18306|Boisson à l’aloe vera, sucrée|Aloe vera drink|77|33|0.1|8.1|0|6.4|0.1|0.02
18309|Boisson plate aux fruits (teneur en fruits non spécifiée), sucrée|Boisson plate aux fruits|77|46|0.1|11.2|0.1|10.6|0|0
18315|Boisson plate au(x) fruits et au(x) légume(s)|Innocent super smoothie, Pressade ACE, Tropicana essentiels|77|43|0.3|10|0.1|9.1|0.7|0.05
18316|Kéfir d’eau et de fruits, préemballé|Tibicos|77|3.6|0.1|0.9|0.2|0.4|0|0.05
18324|Boisson énergisante, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Monster energy, Red bull zéro, Mountain dew, Innocent énergie chérie, taurine|77|35|0.1|8.8|0|8.7|0.1|0.09
18325|Boisson plate aux fruits (teneur en fruits non spécifiée), sans précision sur la teneur en sucres et édulcorants ni sur l’enrichissement (aliment moyen)||77|39|0.2|9.4|0.1|8.5|0.2|0.01
18326|Boisson à l’eau minérale ou de source, aromatisée, sans précision sur la teneur en sucres et édulcorants (aliment moyen)||77|1.9|0|0.5|0|0.5|0.1|0.01
18327|Limonade, sans précision sur la teneur en sucres et édulcorants (aliment moyen)||77|28|0|7.1|0|7.1|0.1|0.01
18328|Boisson préparée à partir de sirop ou de boisson concentrée à diluer type menthe, fraise, etc, diluée dans l’eau, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Sirop à l’eau, menthe à l’eau, grenadine dilué|77|29|0.1|7.2|0|7.2|0|0.01
18329|Boisson gazeuse aromatisée, sans fruit, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Soda, Schweppes Lemon, Schweppes Agrumes, Sprite|77|28|0|6.9|0|6.8|0|0.01
18339|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucrée|Capri sun orange, Oasis, Tropico, Teisseire fruit shoot, Caresse antillaise prune de cythère|77|41|0.1|9.9|0.1|8.9|0.2|0.01
18340|Boisson gazeuse aux fruits (teneur en fruits < 10%), sans sucres ajoutés, avec édulcorants|Soda aux fruits édulcoré light|77|2.1|0.1|0.5|0|0.4|0|0.02
18341|Boisson gazeuse à la pomme (teneur en fruits >= 50%), sans sucres ajoutés|Brut de pomme|77|30|0|7.5|0|6.5|0|0.01
18343|Boisson au(x) fruit(s) et au lait|Danao|82|48|0.7|10.7|0|9.9|0.5|0
18344|Tonic ou bitter, sucré|Schweppes indian tonic original|77|33|0|8.3|0|8.2|0.1|0
18345|Boisson gazeuse aux fruits (teneur en fruits < 10%), sans sucres ajoutés, sans édulcorants|Soda aux fruits non sucré|77|17|0|4.2|0|4|0|0
18347|Boisson à la sève de bouleau||77|2.8|0.1|0.7|0.1|0.6|0|0.01
18348|Boisson pour le sport, sucrée|Isostar, oshee vitamin, Vitamin well|77|22|0|5.4|0|5|0|0.08
18349|Boisson pour le sport, sucrée, avec édulcorants|Isostar fitness, Oshee, Gatorade, Powerade|77|19|0|4.8|0|3.7|0|0.1
18352|Boisson énergisante, sucrée|Dark dog, Red bull, Spring up, taurine, guarana|77|41|0.1|10.2|0|10.2|0.1|0.1
18353|Boisson énergisante, sans sucres ajoutés, avec édulcorants, enrichie en vitamines|Monster energy, Red bull zéro, Mountain dew, Innocent énergie chérie, taurine|77|8.6|0.1|2.1|0|1.7|0.1|0.08
18354|Boisson énergisante, sucrée, avec édulcorants|Monster Energy, Crazy tiger, Spring up zero, taurine|77|28|0|6.9|0|6.2|0.1|0.1
18356|Tonic ou bitter, sans précision sur la teneur en sucres et édulcorants (aliment moyen)|Schweppes indian tonic|77|29|0|7.2|0|7.2|0.1|0
18430|Eau de source gazeuse ou plate|Cristaline|80|0|0|0|0|0|0|0.01
18899|Boisson à l’avoine, nature, sans sucres ajoutés, non enrichie, préemballée|végétale lait végétarien|81|41|0.2|7.8|1.1|5|0.2|0.07
18900|Boisson au soja, nature, non enrichie, préemballée|végétale lait végétarien|81|42|3.2|1.9|2.1|0.5|0.7|0.05
18901|Boisson au soja, nature, enrichie en calcium, préemballée|végétale lait végétarien|81|44|3.4|2.2|2|2.2|1|0.1
18902|Boisson au soja, aromatisée, sucrée, non enrichie, préemballée|végétale lait végétarien|81|62|3.1|7.5|1.8|6|0.7|0.11
18903|Boisson au soja, aromatisée, sucrée, enrichie en calcium, préemballée|végétale lait végétarien|81|43|3|2.9|1.8|2.7|1.1|0.12
18904|Boisson au riz, nature, préemballée|végétale lait végétarien|81|52|0.2|10.8|1|5.6|0.2|0.07
18906|Boisson à la châtaigne, nature, préemballée|végétale lait végétarien|81|68|0.2|13.5|1.4|9|0.6|0.08
18907|Boisson à la noix de coco, nature, préemballée|végétale lait végétarien|81|30|0.2|2.8|2.1|2.5|0.2|0.09
19000|Lait de grand mélange, en vrac||83|64|3.3|4.7|3.7||0|0.12
19012|Lait de croissance infantile, liquide (aliment lacté destiné aux enfants en bas âge)|Lait de croissance|9|61|1.3|7.8|2.7|6|0|0.06
19013|Lait 1er âge, prêt à consommer (préparation pour nourrissons)|Lait 1er âge bébé infantile|9|71|1.2|8|3.8|6.7|0.2|0.06
19014|Lait 2e âge, prêt à consommer (préparation de suite)|Lait 2e âge bébé infantile|9|65|1.2|8.2|2.9|5.6|0.5|0.06
19016|Lait entier (aliment moyen)||83|64|3.4|4.8|3.5|4.3|0|0.12
19021|Lait en poudre, entier||84|508|26.6|42|26.2|39.9|0|0.91
19023|Lait entier, UHT|Lait entier|83|65|3.5|4.8|3.5|4.6|0|0.09
19024|Lait entier, pasteurisé|Lait entier|83|62|3.3|4.8|3.3|3.2|0|0.2
19026|Lait concentré sans sucres ajoutés, entier|non sucré|84|119|6.4|9.9|5.9|9.5|1.5|0.24
19027|Lait concentré sucré, entier||84|327|7.7|56.5|7.9|56.5|0|0.21
19033|Lait demi-écrémé (aliment moyen)||83|48|3.5|5|1.6|4.9|0|0.09
19037|Lait demi-écrémé, UHT, enrichi en vitamine D|Lait enrichi en vitamine D|83|47|3.4|4.8|1.5|4.5|0|0.09
19038|Lait à 1,2% MG, UHT, enrichi en vitamines|Lait enrichi en vitamines|83|44|3.4|4.8|1.2|4.5|0|0.09
19039|Lait, sans précision sur la teneur en matière grasse, UHT (aliment moyen)|Lait|83|48|3.5|5|1.6|4.9|0|0.09
19041|Lait demi-écrémé, UHT|Lait demi-écrémé|83|48|3.5|5|1.6|5|0|0.09
19042|Lait demi-écrémé, pasteurisé|Lait demi-écrémé|83|46|3.2|4.9|1.5|4.8|0|0.08
19044|Lait en poudre, demi-écrémé||84|459|31.5|43.4|17.5|43.4|0|0.78
19050|Lait écrémé, UHT|Lait écrémé|83|34|3.6|5|0|4.7|0|0.09
19051|Lait écrémé, pasteurisé|Lait écrémé|83|33|3.4|4.7|0.1|4.7|0|0.11
19054|Lait en poudre, écrémé||84|361|35.3|54|0.7|53.1|0|1.32
19060|Lait demi-écrémé (ou à teneur en matière grasse légèrement inférieure), UHT, à teneur réduite en lactose|Matin léger|83|44|3.5|4.7|1.3|4.7|0|0.09
19114|Boisson lactée aromatisée à la vanille, sucrée, au lait partiellement écrémé, enrichie en vitamine D|Candy up vanille|82|57|2|11|0.6|11|0|0.1
19116|Boisson lactée aromatisée au café, sucrée, au lait partiellement écrémé, enrichie en vitamine(s) et/ou minéraux|Cacolac café|82|51|3|8.9|0.4|8.9|0|0.19
19117|Boisson lactée aromatisée au café, sucrée, au lait partiellement écrémé, non enrichie|Nescafé shakissimo, lactel caffe latte, Starbucks frapuccino cappuccino|82|70|3.1|8.8|2.3|8.6|0.9|0.13
19118|Boisson lactée aromatisée au chocolat, sucrée, au lait partiellement écrémé, non enrichie|Cacolac|82|73|3.5|11|1.6|10.5|0.5|0.12
19119|Boisson lactée aromatisée au chocolat, sucrée, au lait partiellement écrémé, enrichie en vitamine(s) et/ou minéraux|Candy up, Cacolac, Viva chocolat, Nesquik shake, Lactel max chocolat|82|66|3|10.8|1.1|10.3|0.6|0.12
19120|Boisson lactée aromatisée (sans précision sur l’arôme), sucrée, au lait partiellement écrémé, enrichie et/ou restaurée en vitamine(s) et/ou minéraux (aliment moyen)|Boisson au lait|82|61|2.6|10.7|0.8|10.4|0.2|0.11
19127|Boisson lactée aromatisée à la fraise, sucrée, au lait partiellement écrémé, enrichie en vitamine D|Lait fraise, candy up|82|59|2.5|10.7|0.7|10.4|0|0.1
19200|Lait de chèvre, entier, UHT|Lait de chèvre|85|65|3|4.2|4|4.2|0|0.1
19201|Lait de chèvre, demi-écrémé, UHT|Lait de chèvre|85|46|3.8|4.1|1.6|4.1|0|0.15
19202|Lait de chèvre, entier, cru|Lait de chèvre|85|57|3.2|4|3.2|4|0|0.09
19225|Lait de jument, entier|Lait de jument|85|50|2.4|6.2|1.7|6.2|0|0.05
19250|Lait de brebis, entier|Lait de brebis|85|103|5.7|4.5|7|4.5|0|0.11
19402|Crème ou spécialité à base de crème légère, sans précision sur la teneur en matière grasse (aliment moyen)|Crème|86|248|2.5|2.9|25|2.4|0.9|0.08
19403|Crème ou spécialité à base de crème légère, sans précision sur la teneur en matière grasse, fluide (aliment moyen)|Crème|86|244|2.5|4|24.2|3.4|0.1|0.09
19404|Crème ou spécialité à base de crème légère, sans précision sur la teneur en matière grasse, épaisse ou semi-épaisse (aliment moyen)|Crème|86|165|2.7|4.5|14.7|2.9|1|0.08
19410|Crème 30% MG, épaisse, rayon frais|Crème|86|285|2.3|1.4|29.9|1.4|1.5|0.07
19411|Crème d’Isigny, >= 35% MG|Crème|86|382|2.5|3|40|2.6|0|0.08
19415|Crème 30% MG, semi-épaisse, UHT|Crème|86|294|2.5|1.9|30.7|1.9|1.5|0.07
19417|Crème 30% MG, fluide, UHT|Crème|86|293|2.2|3.7|30|2.9|0|0.07
19420|Crème chantilly, sous pression, UHT|Crème chantilly|86|305|2.1|10.6|28.2|10.4|1.5|0.07
19430|Crème 12 à 25% MG, légère, semi-épaisse, UHT|Crème|86|189|2.8|4.3|17.6|3.4|1.5|0.09
19431|Crème 12 à 25% MG, légère, épaisse, rayon frais|Crème|86|162|2.6|4.5|14.4|2.9|0.9|0.08
19432|Spécialité à base de crème légère 4-5% MG, fluide ou épaisse||86|75|3.1|4.5|5|4.5|0|0.1
19433|Spécialité à base de crème légère 4% MG environ, fluide ou épaisse|Crème|86|73|3.2|5.3|4.3|4.4|1.5|0.11
19434|Spécialité culinaire à base de crème et d’aromates 19% MG, à cuisiner||86|195|3.1|3|19|3|0|1.28
19435|Spécialité culinaire à base de crème légère et d’aromates 12% MG, à cuisiner||86|128|3.1|2|12|2|0|1.28
19436|Crème 12 à 20% MG, légère, fluide, rayon frais|Crème|86|173|3|4.3|16|4.2|0|0.15
19437|Fromage de chèvre pané à dorer, préemballé||11|284|12.9|15|19.2|3.5||1.27
19500|Lait fermenté à boire, aromatisé, avec édulcorants, allégé en sucres, 0% MG, au L Casei|Actimel 0%|87|28|2.9|3.6|0.1|3.6|0.3|0.11
19501|Fromage blanc, nature ou aux fruits (aliment moyen)|Fromage blanc|88|80|7|6.3|2.8|6|0|0.09
19508|Lait fermenté ou yaourt à boire, aromatisé, sucré|Yaourt à boire, yop|87|66|3.2|10.7|0.9|9.7|0.1|0.09
19516|Lait fermenté à boire, aromatisé, sucré, au L Casei|Yaourt à boire probiotique|87|70|3.1|10.8|1.6|10.8|0|0.1
19534|Lait fermenté ou yaourt à boire, aromatisé, sucré, enrichi en vitamine D|Yop, P’tit yop|87|73|3|12.3|1.4|12.1|0.1|0.1
19535|Lait fermenté ou yaourt à boire, aux fruits, sucré|Les 2 vaches les p’tites pailles, Vache à boire Michel et Augustin|87|85|2.9|11.9|2.5|11.5|0.1|0.11
19536|Lait fermenté ou yaourt à boire, aux fruits, sucré, enrichi en vitamine D|Danonino paille, Gervais paille|87|74|2.9|12.4|1.4|11.7|0.1|0.1
19538|Lait fermenté à boire, nature, sucré, au L Casei|Actimel original / nature, Yakult|87|70|3.1|10.8|1.6|10.8|0|0.1
19539|Lait fermenté type yaourt au bifidus, aromatisé, sucré|Activia saveur|87|86|3.9|10.8|2.8|10.7|0.8|0.1
19541|Lait fermenté type yaourt au bifidus, aux fruits, 0% MG, avec édulcorants|Activia 0%|87|48|4.7|6.7|0.1|6.4|1.1|0.18
19542|Lait fermenté type yaourt au bifidus, aux fruits, sucré|Activia aux fruits|87|88|3.8|10.8|2.8|10.5|0.7|0.1
19543|Lait fermenté type yaourt aux esters de stérol, aux fruits, 0% MG, avec édulcorants|Danacol 0%|87|47|3.9|6.6|0.5|5.7|0.5|0.16
19544|Lait fermenté type yaourt au bifidus, nature, 0% MG|Activia nature 0%|87|43|4.4|5.8|0.3|5.8|0|0.14
19546|Lait fermenté type yaourt au bifidus, nature|Activia nature|87|92|6.3|10.8|2.4|10.2|0|0.07
19550|Yaourt à la grecque nature, au lait de brebis|Le Petit Basque|87|124|4.8|4.3|9.8|3.1|0.2|0.12
19551|Lait fermenté à boire, aromatisé, sucré, enrichi en vitamine D, au L Casei|Actimel goût fruits|87|73|2.8|12.1|1.5|12|0|0.1
19552|Yaourt à la grecque sur lit de fruits, sucré|Yaos lit de fruit|87|126|2.3|14.4|6.5|13.5|0.3|0.1
19553|Yaourt au lait de brebis, aromatisé, sucré|Brassé Soignon, Douceur Le Petit Basque|87|93|5|9.2|3.7|8.3|0.2|0.12
19554|Yaourt au lait de brebis, nature, 3% MG environ|Le Petit Basque, Lou Perac|87|66|5.6|3.5|3|3.3|0.1|0.13
19555|Yaourt au lait de brebis, sur lit de fruits, sucré|Le Petit Basque sur lit de fruit, Lou Perac sur lit de fruit|87|112|4.3|15.2|3.7|13.6|0.5|0.1
19556|Yaourt au lait de chèvre, nature|Brassé nature Soignon, Rians nature, Le Petit Basque, Gaborit|87|74|4.3|2.5|4.9|2.5|0.2|0.1
19557|Yaourt ou lait fermenté, sur lit de fruits, sucré|Baiko, La Laitière, Panier de Yoplait sur lit de fruits|87|98|4.1|14|2.8|12.9|0.3|0.11
19559|Yaourt ou lait fermenté, aromatisé, 0% MG, avec édulcorants|Yaourt, aromatisé, édulcoré, 0% MG light|87|54|5.1|7.7|0.1|5.1|0|0.13
19572|Fromage frais type petit suisse, aromatisé chocolat, sucré|Petit filous chocolat, Petit Nesquik|88|165|4.2|22.5|6.5|19.7|0.2|0.28
19574|Yaourt ou lait fermenté, aromatisé, 0% MG, avec édulcorants, enrichi en vitamine D||87|52|4.6|7.8|0.4|7.1|0|0.15
19575|Yaourt ou lait fermenté, aromatisé, sucré|La laitière aromatisé, Les 2 vaches aromatisé|87|86|3.1|12.7|2.2|12.5|0|0.08
19577|Yaourt ou lait fermenté, aromatisé, à la crème, sucré|La vache en pot aromatisé Michel et Augustin, Bonne Maman aromatisé, Mamie Nova aromatisé, Pechalou aromatisé|87|123|3|13|6.6|12|0|0.11
19578|Yaourt ou lait fermenté, aromatisé, sucré, enrichi en vitamine D|Frulos aromatisé, Danonino aromatisé|87|71|3.2|11.7|1.1|11.4|0.1|0.08
19579|Yaourt ou lait fermenté, aux céréales|Yaourt, aux céréales|87|111|3.6|16|3.4|14.6|1|0.11
19580|Yaourt ou lait fermenté, aux copeaux de chocolat, à la crème, sucré|Gervais stracciatella|87|126|3.6|14.9|5.5|14.8|0.2|0.09
19581|Yaourt ou lait fermenté, aux fruits, 0% MG, avec édulcorants|Panier Yoplait fruits 0%, Activia fruits 0%|87|45|4.4|5.7|0.1|5.4|0.7|0.12
19582|Yaourt ou lait fermenté, aux fruits, 0% MG, avec édulcorants, enrichi en vitamine D|Light & Free yaourt fruits 0%|87|46|4.3|6|0.1|5.4|0.6|0.12
19584|Mascarpone|Fromage italien pour tiramisu|54|369|6|3.1|37|3|0.2|0.13
19585|Ricotta|Fromage italien|54|145|8.1|4.1|10.7|3.7|0|0.27
19587|Yaourt ou lait fermenté, aux fruits, sucré|Panier Yoplait fruits, Mamie Nova yaourt gourmand|87|89|3.2|12.6|2.4|11.6|0.6|0.1
19589|Yaourt ou lait fermenté, aux fruits, à la crème, sucré|yaourt Bonne Maman fruits, Yoplait Perle de lait fruits|87|113|2.7|13.4|5.1|12.8|0.1|0.11
19590|Mozzarella au lait de vache||54|227|16.5|0.7|17.7|0.7|0|0.6
19591|Mozzarella au lait de bufflonne ou buflesse ("di bufala")||54|260|14.5|0.2|22.3|0|0.1|0.49
19592|Yaourt ou lait fermenté, aux fruits, sucré, enrichi en vitamine D|Danone Fruix, Danonino paille|87|90|3.3|12.3|2.6|11.6|0.2|0.09
19593|Yaourt ou lait fermenté, nature|Danone nature, La Laitière nature|87|50|3.8|4.3|1.7|4|0|0.1
19594|Yaourt ou lait fermenté, nature, 0% MG|Yaourt, nature, 0% MG|87|39|4.2|4.9|0.1|4.6|0|0.11
19596|Yaourt ou lait fermenté, nature, 0% MG, enrichi en vitamine D|Yaourt, nature, 0% MG, enrichi en vitamine D|87|38|4.6|4.9|0.2|4.8|0.1|0.14
19598|Yaourt ou lait fermenté, nature, à la crème|Fjord nature, Perle de lait nature|87|107|3.2|3.8|8.5|3.6|0|0.09
19599|Yaourt ou lait fermenté, nature, sucré|Yaourt, nature, sucré|87|82|2.9|10.7|2.8|10.1|0|0.07
19600|Yaourt ou lait fermenté, nature, sans précision sur teneur en matière grasse et sucre (aliment moyen)|Yaourt nature|87|62|3.9|5.8|2.3|5.5|0|0.09
19624|Yaourt ou lait fermenté, nature ou aux fruits (aliment moyen)|Yaourt|87|73|3.7|8|2.6|7.5|0.2|0.1
19628|Yaourt ou lait fermenté, aux fruits (aliment moyen)|Yaourt aux fruits|87|91|3.3|11.7|3.1|11|0.4|0.1
19638|Faisselle au coulis de fruits|Faisselle Rians fruits|88|93|3.6|8.5|5|8.5||0.08
19639|Faisselle, 0% MG||88|37|4.5|4.7|0.1|3.7|0.1|0.13
19641|Faisselle, 6% MG environ||88|84|4.5|3.4|5.5|3.4|0.2|0.09
19643|Fromage blanc et crème fouettée, sur lit de fruits, sucré|Gervita|88|145|4.6|16|7|15|0|0.09
19644|Fromage blanc, nature, 0% MG|Fromage blanc Vrai 0%, Frais Malo 0%|88|48|7.3|4.2|0.1|3.3|0|0.09
19645|Fromage blanc, nature, 0% MG, enrichi en vitamine D|Calin extra 0%|88|50|7.6|4.8|0.1|4.8|0.1|0.12
19646|Fromage blanc, nature, 2-3% MG|Calin l’original, Danone le fromage blanc|88|76|7.3|3.9|3.2|3.9|0|0.09
19648|Fromage blanc, nature, 2-3% MG, enrichi en vitamine D|Calin extra, Jockey Danone|88|76|6.3|4.9|3.1|4.8|0|0.09
19650|Fromage blanc et crème fouettée, nature|Gervita nature|88|133|6.7|3.8|9.9|3.8|0|0.08
19654|Fromage blanc ou spécialité laitière, aux copeaux de chocolat, 7-8% MG, sucré|Jockey stracciatella|88|152|6.1|16.3|6.9|15.4|0.1|0.07
19656|Fromage blanc ou spécialité laitière, aux fruits, 0% MG, sucré|Fromage blanc ou spécialité laitière, aux fruits, sucré, 0% MG|88|80|7.4|12.8|0.2|12|0|0.09
19657|Fromage blanc ou spécialité laitière, aux fruits, 2-3% MG, sucré|Fromage blanc ou spécialité laitière, aux fruits, sucré, 3% MG environ|88|98|6.2|12|2.9|11.6|0.3|0.1
19659|Fromage blanc ou spécialité laitière, aux fruits, 6-7% MG, sucré|Fromage blanc aux fruits, 7% MG environ|88|139|5.6|14.4|6.5|13.6|0.3|0.1
19660|Fromage blanc ou spécialité laitière, sur lit de fruits, 7-8% MG, sucré||88|129|4.1|12.8|6.9|12.2|0.5|0.09
19663|Fromage frais type petit suisse, nature, 0% MG|Petit Yoplait 0%|88|56|9.9|4.2|0.1|4.2|0.1|0.14
19664|Fromage frais type petit suisse, nature, 4% MG environ|Gervais Le petit frais, Yoplait Petit yoplait|88|88|9.7|3.1|3.9|3.1|0.1|0.1
19665|Mousse de fromage blanc sur lit de fruits, 0% MG, avec édulcorants, enrichie en calcium et vitamine D|Light & Free mousse|88|56|6.5|6|0.5|5|1.4|0.15
19666|Fromage frais type petit suisse, nature, 10% MG environ|Gervais le petit suisse|88|137|9.2|2.6|9.9|2.6|0.8|0.07
19669|Spécialité laitière riche en protéines, sur lit de fruits, sucrée|Yopa Danio|87|98|7.5|11.5|2.3|11.3||0.08
19671|Yaourt ou lait fermenté, aromatisé ou aux fruits, 0% MG (aliment moyen)|Yaourt fruits 0%|87|47|4.5|6.1|0.1|5.3|0.5|0.12
19672|Yaourt ou lait fermenté, aromatisé ou aux fruits, non allégé en matière grasse (aliment moyen)|Yaourt fruits|87|92|3.1|12.5|2.9|12|0.2|0.09
19673|Crème dessert, allégée en matière grasse, rayon frais|Light & Free crème dessert|89|78|3.7|12.6|1.1|11.4|1.5|0.13
19674|Flan aux œufs, rayon frais|Flan aux œufs|89|113|4.2|17.7|2.7|16|0.4|0.15
19675|Yaourt ou lait fermenté, aromatisé ou aux fruits, avec édulcorants (aliment moyen)|Yaourt fruits édulcoré light|87|47|4.5|6.1|0.1|5.3|0.5|0.12
19676|Yaourt ou lait fermenté, aromatisé ou aux fruits, sucré (aliment moyen)|Yaourt fruits|87|92|3.2|12.6|2.9|12.1|0.2|0.09
19677|Yaourt ou lait fermenté, aromatisé ou aux fruits, non allégé en matière grasse, sucré (aliment moyen)|Yaourt fruits|87|92|3.2|12.6|2.9|12.1|0.2|0.09
19678|Lait emprésuré aromatisé, rayon frais|Malo, Le Petit basque|89|111|4.7|16|3|14.9|0.6|0.15
19679|Lait gélifié aromatisé, nappé caramel, rayon frais|Flanby|89|91|2.5|16.8|1.1|14.3|2.2|0.1
19680|Lait gélifié aromatisé, rayon frais|Dany|89|124|3.4|19.5|3.5|17.6|0.5|0.14
19681|Liégeois ou viennois (chocolat, café, caramel ou vanille), rayon frais|Nestlé le Viennois, Danette le Liégois|89|139|3.1|16.1|6.5|14.6|2|0.12
19682|Yaourt ou lait fermenté, aromatisé ou aux fruits (aliment moyen)|Yaourt fruits|87|88|3.3|11.9|2.6|11.4|0.3|0.1
19684|Œufs au lait, rayon frais|Gaborit|89|124|5|14.7|5.1|14.4|0|0.16
19685|Panna cotta, avec préparations de fruits ou caramel, rayon frais|Rians|89|192|2.7|15.9|12.1|15.8|1.4|0.1
19686|Spécialité laitière ou dessert lacté, aromatisé, à faible teneur en matière grasse, sucré, avec édulcorants, rayon frais|Sveltesse Ferme et fondant|89|76|3.8|11.9|1.1|9.8|1.7|0.2
19688|Baba au rhum, rayon frais|Baba au rhum|90|174|2.8|28.3|2.4|28.3|0.8|0.33
19691|Fromage blanc ou spécialité laitière, aux fruits, 0% MG, avec édulcorants, sucré, enrichi en vitamine D|Light & Free recette au fromage blanc fruits|88|54|6.5|6.5|0.1|6.2|0.7|0.14
19692|Dessert au soja, aux fruits, sucré, enrichi en calcium, fermenté, rayon frais|Sojasun fruits mixés, Alpro aux fruits, Sojade So soja aux fruits|91|86|2.7|12.9|2.3|11.6|0.2|0.07
19693|Dessert au soja, nature, sans sucres ajoutés, non enrichi, fermenté, rayon frais|Sojade So soja nature|91|45|3.8|2|1.9|0.7|0.8|0.09
19694|Dessert au soja, nature, sans sucres ajoutés, enrichi en calcium, fermenté, rayon frais|Sojasun nature, Alpro nature sans sucres, Alpro skyr style sans sucres|91|42|3.6|1.1|2.1|0.3|0.6|0.05
19695|Dessert au soja, aux fruits, sucré, non enrichi, fermenté, rayon frais|Bonneterre sojadélice|91|78|3.3|11|1.7|10.6|1.1|0.09
19696|Dessert au soja, aux amandes, sucré, enrichi en vitamines et minéraux, fermenté, rayon frais|Alpro nature aux amandes|91|56|3.6|2.9|2.8|1.1|0.6|0.19
19697|Fromage blanc ou spécialité laitière, aromatisé, 0% MG, avec édulcorants, sucré, enrichi en vitamine D|Light & Free fromage blanc aromatisé|88|54|6.6|6.7|0.1|6.3|0|0.12
19698|Tiramisu au café, rayon frais|Mamie Nova, Marie Morin|92|242|4.2|30.2|9.8|19.5|1.2|0.19
19699|Tiramisu aux fruits, rayon frais|Tiramisu fruits|92|220|3.6|32.1|8.3|21.7|1.4|0.14
19705|Fromage blanc ou spécialité laitière, aromatisé, 0% MG, avec édulcorants, sucré||88|47|5.7|6|0.1|5.2|0.2|0.13
19707|Fromage blanc ou spécialité laitière, sur lit de fruits, 0% MG, avec édulcorants, sucré, enrichi en vitamine D||88|53|6.4|6|0.4|5.4||0.12
19708|Fromage blanc ou spécialité laitière, sur lit de fruits, 0% MG, avec édulcorants, sans sucres ajoutés, enrichi en vitamine D||88|53|6.9|5.6|0.2|3.7|1.7|0.09
19709|Fromage blanc ou spécialité laitière, aromatisé, 0% MG, avec édulcorants, sans sucres ajoutés||88|46|7.7|3.9|0|3.5|0|0.1
19711|Fromage blanc, nature, 7-8% MG||88|116|5.5|5.9|7.6|3.7|0.1|0.11
19712|Fromage blanc, nature, au lait de brebis, 5% MG environ||88|92|6.3|4.3|5.6|2.9|0|0.1
19713|Fromage blanc, nature, au lait de chèvre, 7% MG environ||88|98|6.5|3|6.7|2.6|0|0.08
19714|Fromage blanc ou spécialité laitière, aromatisé, 0% MG, sucré||88|77|7|12.3|0.1|11.9|0|0.1
19715|Fromage blanc ou spécialité laitière, aromatisé, 2-3% MG, sucré||88|99|6.2|12.8|2.6|12.4|0|0.09
19716|Fromage blanc, nature, 2-3% MG, sucré||88|101|7.7|10.9|3.1|10.8|0|0.1
19718|Fromage blanc ou spécialité laitière, aromatisé, 7-8% MG, sucré|Perle de lait aromatisé|88|131|5.3|12.8|6.6|12.5|0.1|0.09
19719|Fromage frais type petit suisse, aux fruits, 2-3% MG, sucré|Les 2 Vaches|88|101|6.4|12.9|2.6|12.3|0.1|0.09
19720|Fromage frais type petit suisse, aux fruits, 2-3% MG, sucré, enrichi en vitamine D|Danonino aux fruits, Yoplait Petits filous|88|58|3.4|4.7|2.4|3.6|0.4|0.1
19721|Fromage frais type petit suisse, aromatisé, 2-3% MG, sucré||88|93|6|12.3|2.2|11.8|0|0.1
19722|Fromage frais type petit suisse, aromatisé, 2-3% MG, sucré, enrichi en vitamine D|Danonino aromatisé, Yoplait Pat’patrouille|88|90|4.9|12.2|2.5|11.4|0|0.12
19723|Yaourt ou lait fermenté, nature, enrichi en vitamine D|Danone Velouté nature|87|63|4.3|4.4|2.9|4.2|0|0.1
19724|Spécialité laitière riche en protéines, nature|Yopa Danio|87|74|9.3|3.5|2.7|3.5|0.1|0.12
19725|Fromage blanc ou spécialité laitière, sur lit de fruits, 0% MG, sucré|Light & Free 0% sur lit de fruit|88|79|8.1|11.5|0.1|10.9|0.1|0.11
19726|Yaourt ou lait fermenté, nature, sucré, enrichi en vitamine D|Yoplait nature au sucre de canne|87|85|3.1|10.9|3|10.8|0|0.08
19727|Yaourt au lait de chèvre, aux fruits, sucré|Soignon|87|100|3.8|11.6|4.3|11.2||0.09
19728|Yaourt au lait de chèvre, sur lit de fruits, sucré|Vrai,|87|107|3.9|13.2|4.4|12.4||0.09
19733|Yaourt ou lait fermenté, sur lit de fruits, à la crème, sucré||87|126|2.6|14.2|6.5|13.6|0.5|0.1
19801|Lait fermenté à boire ou lait ribot, nature, maigre|Bridel|87|36|3.3|3.9|0.5|3.9|0.1|0.11
19805|Lait fermenté à boire ou lait ribot, nature, au lait entier|Bridel, Paysan breton|87|53|3.4|2|3.2|2|1.5|0.09
19852|Mousse à la crème de marrons, rayon frais|Maronsui’s|92|207|2.2|34.4|6.5|28.3|1.1|0.04
19860|Yaourt à la grecque nature|Nestlé Yaos|87|103|3|3.7|8.2|3.1|0.1|0.08
19862|Yaourt à la grecque aromatisé, sucré|Yaos aromatisé|87|134|2.4|14.2|7.5|13.5|0.1|0.1
19863|Tzatziki à base de yaourt, préemballé|Tzatziki|49|138|6.2|3.8|10.9|2.7||0.88
19864|Tzatziki à base de fromage frais, préemballé|Tzatziki|49|132|6.5|3|10.2|2.2|1.1|0.96
19865|Kéfir de lait|Lactel|87|61|3.2|4.5|3.4|3.4|0|0.12
19882|Yaourt au lait de brebis, nature, 6% MG environ||87|99|5.4|4|6.8|2.5|0.5|0.13
19999|Poivron, vert, jaune ou rouge, cuit (aliment moyen)|Poivron, cuit|65|33|1.1|5.4|0.3|5.1|2|0.01
20000|Artichaut, cuit|Artichaut cuit|65|33|2.5|1|0.3|1|8.3|0.15
20002|Aubergine, cuite|Aubergine cuite|65|27|0.8|4.2|0.2|3.2|2.5|0
20003|Betterave rouge, cuite|Betterave|65|42|1.4|7.1|0.4|6.7|2.5|0.23
20004|Bette ou blette, côte (sans feuille), crue|Bette ou blette, crue|61|13|1|1.6|0.2|1.2|1.8|0.57
20005|Bette ou blette, côte (sans feuille), cuite|Bette ou blette|65|11|0.7|1.2|0.2|0.8|2.5|0.25
20007|Carotte, appertisée, égouttée|Carotte conserve|65|22|0.7|3.3|0.2|2.5|1.9|0.57
20009|Carotte, crue|Carotte|61|30|0.8|5.2|0.2|4.8|2.9|0.12
20010|Champignon, tout type, cru|Champignon|61|24|2.4|2.2|0.3|1.7|1.6|0.01
20011|Champignon, tout type, appertisé, égoutté|Champignon conserve|65|25|1.9|2.6|0.3|2.2|2.4|1.06
20012|Salade ou chicorée frisée, crue|Salade verte|61|26|1.7|2.1|0.3|0.7|4|0.11
20014|Chou rouge, cru|Chou rouge|61|26|1.1|4.3|0.2|3.9|2.8|0.04
20015|Chou vert, cuit|Chou vert|65|24|1|3|0.5|2.8|2.4|0.1
20016|Chou-fleur, cru||61|25|1.8|2.1|0.7|1.7|2.2|0.01
20017|Chou-fleur, bouilli/cuit à l’eau|Chou-fleur|65|21|1.6|1.6|0.5|0|2|0.05
20018|Coeur de palmier, appertisé, égoutté|Cœur de palmier|65|42|2.5|5.5|0.6|1.5|2.2|0.81
20019|Concombre, chair et peau, cru|Concombre|61|17|0.7|2.9|0.1|1.7|0.5|0.01
20020|Courgette, chair et peau, crue|Courgette, pulpe et peau, crue|61|17|1.2|1.8|0.3|1.7|1|0.02
20021|Courgette, chair et peau, cuite|Courgette|65|16|0.9|1.4|0.4|0|1.5|0.1
20022|Cresson de fontaine, cru|Salade verte|61|16|2.3|1.1|0.1|0.2|0.5|0.1
20023|Céleri branche, cru||61|15|0.6|2.4|0.2|1.3|2.2|0.2
20025|Céleri-rave, cuit|Céleri-rave|65|36|1.3|4.6|0.9|2.8|2.6|0.15
20026|Endive, crue||61|17|1.2|2.8|0.2|2.4|1.1|0.01
20027|Épinard, cuit|Épinard|65|20|3.2|0.2|0.1|0|2.7|0.07
20028|Fenouil, cru||61|18|1|2.6|0.2|2.2|2.6|0.06
20029|Graine germée de haricot mungo ou pousse de "soja", appertisée, égouttée|Pousse ou germe de soja, conserve, égoutté|65|22|1.5|2.6|0.1|2.1|1.8|0.5
20030|Haricot vert, cuit|Haricot vert|65|29|2|3|0.2|0|4|0.4
20031|Laitue, crue|Salade verte|61|15|1.4|1.2|0.2|0.7|1.1|0.02
20033|Navet, cuit|Navet|65|25|0.9|3.8|0.2|2.9|2.2|0.07
20034|Oignon, cru||61|39|1.1|6.2|0.6|4.8|1.7|0.1
20035|Oignon, cuit|Oignon|65|35|1.3|6.2|0.2|4|1.4|0.02
20036|Petits pois, appertisés, égouttés|Petits pois conserve|65|92|4.9|13.7|0.8|3.6|5.8|0.65
20037|Petits pois, cuits|Petits pois|65|61|5.8|4.7|0.9|1.7|5.8|0.02
20038|Pissenlit, cru|Pissenlit|61|48|2.7|6.1|0.7|0.7|3.5|0.22
20039|Poireau, cru||61|30|1.5|4.5|0.3|3.9|1.8|0.05
20041|Poivron, vert, jaune ou rouge, cru||61|23|0.8|3.5|0.3|1.5|1.5|0.02
20044|Potiron, cru||61|20|1.1|3.5|0.1|1.9|0.5|0
20045|Radis rouge, cru|Radis rouge|61|11|0.9|1.5|0.2|1.1|1.4|0.04
20046|Salsifis, cuit|Salsifis|65|68|2.7|12.3|0.2|2.9|3.1|0.04
20048|Tomate, pelée, appertisée, égouttée|Tomate, pelée conserve|65|16|0.9|1.6|0.3|1.6|1.3|0.33
20049|Maïs doux, en épis, cuit|Maïs épi|65|106|3.4|18.6|1.5|4.5|2.4|0
20050|Topinambour, cuit|Topinambour|10|69|1.8|14.4|0|1.7|2.2|0.09
20051|Macédoine de légumes, appertisée, égouttée|Macédoine de légumes conserve|65|40|2.3|5.6|0.3|1.7|3.2|0.61
20052|Artichaut, cru|Artichaut|61|45|3.3|4.8|0.1|1|5.4|0.24
20053|Aubergine, crue|Aubergine|61|23|1|2.7|0.2|2.7|3|0.01
20054|Cardon, cru||61|14|0.7|1.7|0.1|1.5|1.6|0.43
20055|Céleri-rave, cru||61|26|1.4|4|0.2|1.6|4.5|0.09
20056|Champignon de Paris ou champignon de couche, cru|Champignon de Paris, cru|61|21|2.1|1.8|0.4|1.6|1|0.1
20057|Brocoli, cru||61|32|2.9|2.1|0.4|1.7|2.6|0.07
20058|Chou de Bruxelles, cru||61|44|3.4|4.6|0.3|2.2|3.8|0.06
20059|Épinard, cru||61|33|2.7|3.1|0.4|0.5|2.6|0.2
20060|Épinard, appertisé, égoutté|Épinard, conserve, égoutté|65|24|2.8|0.9|0.5|0.4|2.4|0.81
20061|Haricot vert, cru||61|32|1.8|4.1|0.2|3.3|2.7|0.01
20062|Haricot vert, appertisé, égoutté|Haricot vert conserve|65|23|1.3|2.1|0.3|0.8|3.4|0.65
20063|Haricot beurre, appertisé, égoutté|Haricot beurre conserve|65|23|1.2|3.2|0.2|0.9|1.8|0.67
20064|Navet, pelé, cru|Navet, cru|61|26|0.9|4.4|0.1|3.7|1.8|0.17
20065|Chou-rave, cru|Chou-rave|61|25|1.7|2.4|0.1|2.4|3.6|0.05
20066|Maïs doux, appertisé, égoutté|Maïs conserve|65|105|2.7|18.3|1.7|2.4|3.1|0.59
20067|Artichaut, appertisé, égoutté|Artichaut cuit conserve|65|40|1.5|6.5|0.2|1.5|3|0.8
20068|Tomate, concentré, appertisé|Tomate, concentré|65|99|4.4|17.1|0.5|13.3|4.2|0.27
20069|Chou vert, cru||61|24|1.4|2.7|0.1|2.7|2.5|0.05
20070|Haricot vert, surgelé, cru|Haricot vert, surgelé|61|33|1.8|4.8|0.2|2.2|2.6|0.01
20071|Haricot vert, surgelé, cuit|Haricot vert|65|34|1.5|5.1|0.2|1.2|3|0
20072|Petits pois, crus||61|81|5.4|11.4|0.4|5.7|5.1|0.01
20074|Artichaut, cuit à la vapeur sous pression|Artichaut cuit vapeur|65|46|2.6|3.2|0.1|1.9|10.9|0.07
20076|Asperge, appertisée, égouttée|Asperge cuite conserve|65|20|1.6|1.2|0.7|1|1.6|0.72
20077|Chou de Bruxelles, appertisé, égoutté|Chou de Bruxelles conserve|65|38|2.5|4.1|0.5|2.5|3.3|0.57
20078|Céleri branche, appertisé, égoutté|Céleri branche conserve|65|13|0.6|1.4|0.1|0.8|2|0.54
20079|Champignon de Paris ou champignon de couche, appertisé, égoutté|Champignon de Paris, appertisé, égoutté conserve|65|18|2|0.6|0.4|0|2.5|0.63
20081|Salsifis, appertisé, égoutté|Salsifis conserve|65|29|1.3|4.3|0.2|1|2.5|0.64
20082|Chou-fleur, surgelé, cru|Chou-fleur, cru|61|25|2|2.5|0.3|2.2|2.3|0.06
20083|Epinard, haché ou purée ou en branches, surgelé, cru|Épinard, cru|61|28|3.3|1|0.5|0.8|3|0.14
20084|Petits pois, surgelés, crus|Petits pois, crus|61|78|5.9|9.5|0.4|3.8|6.5|0.18
20085|Poivron vert, cru||61|22|0.8|3.4|0.2|3|3.2|0.01
20086|Poivron vert, cuit||65|17|0.9|2.4|0.2|2.4|1.2|0.01
20087|Poivron rouge, cru||61|34|1.1|6|0.2|4.8|3.2|0.01
20088|Poivron rouge, cuit||65|38|1.2|6.4|0.3|6|2.2|0.01
20089|Radis noir, cru|Radis noir|61|28|0.9|5.5|0.1|4.3|1.2|0.06
20090|Scarole, crue|Salade verte|61|20|1.4|2|0.2|0.7|2.3|0.04
20091|Betterave rouge, crue|Betterave crue|61|40|1.6|6.3|0.2|6.3|2.8|0.2
20092|Carotte, déshydratée|Carotte, séchée|93|317|8.1|56|1.5|38.8|23.6|0.69
20093|Petits pois et carottes, appertisés, égouttés|Petits pois et carottes conserve|65|54|2.5|8.6|0.4|3.3|3.1|0.62
20094|Chou-rave, bouilli/cuit à l’eau|Chou-rave, cuit|65|28|1.8|4.4|0.1|2.8|1.1|0.05
20095|Chou rouge, bouilli/cuit à l’eau||65|25|1.5|3.3|0.1|3.3|2.6|0.07
20096|Potiron, cuit|Potiron|65|26|0.8|4.5|0.1|3.1|2|0.01
20097|Échalote, crue||61|62|1.8|12.2|0.2|3.3|2.6|0.01
20099|Mâche, crue|Salade verte|61|15|2|0.5|0.2|0|2.3|0.01
20101|Légumes, mélange surgelé, crus|Légumes, mélange surgelé|61|65|2.3|5.7|2.6|2.2|4.7|0.6
20102|Champignon de Paris ou champignon de couche, bouilli/cuit à l’eau|Champignon de Paris, cuit|65|29|2.2|3|0.5|2.3|2.2|0.01
20103|Champignon, chanterelle ou girolle, crue|Chanterelle ou girolle|61|25|1.5|1.8|0.5|1.2|3.8|0.02
20105|Champignon, morille, crue|Morille|61|24|3.1|0.1|0.6|0.1|2.8|0.05
20108|Maïs doux, en épis, surgelé, cru|Maïs épi|61|97|3.4|17|1.2|2.7|2.6|0.01
20111|Oseille, crue||61|23|1.9|1.6|0.7|1.5|1.8|0.01
20114|Champignon, pleurote, crue|Pleurote|61|27|3.3|1.5|0.4|1.1|2.3|0.04
20116|Chou blanc, cru|Chou blanc|61|35|1.4|4.6|0.6|4.2|3.5|0.03
20118|Fenouil, bouilli/cuit à l’eau|Fenouil, cuit|65|12|1.1|0.8|0.1|0.5|2|0.15
20119|Tomate verte, crue|Tomate verte|61|25|1.2|4|0.2|4|1.1|0.03
20123|Batavia, crue|Salade verte|61|15|1.2|1.8|0.2|1.1|2.1|0.01
20124|Petits pois, surgelés, cuits|Petits pois|65|66|5.2|8|0.3|4.7|5.5|0.18
20125|Champignon de Paris ou champignon de couche, sauté/poêlé, sans matière grasse|Champignon de Paris, cuit|65|38|4.4|4.5|0.6|0|0.9|0.03
20128|Courge musquée, chair sans peau, crue|Courge musquée, crue|61|24|0.6|4.6|0.1||1|
20132|Potimarron, chair sans peau, cru|Potimarron, pulpe, cru|61|22|0.9|3.1|0.3|1.7|1.7|0.07
20134|Courge hokkaïdo, chair sans peau, crue|Courge hokkaïdo, crue|61|56|1.4|10|0.6||2.6|
20135|Fondue de poireau, préemballée|Fondue de poireau|65|58|1.1|0|5.2|0|3.6|0.5
20136|Courge melonnette, chair sans peau, crue|Courge melonnette, crue|61|31|0.8|6|0.1||1.4|
20137|Tomate, pelée, appertisée, au jus, non égouttée||65|22|0.8|3.1|0.2|2.5|1.9|0.03
20138|Courge butternut (doubeurre), chair sans peau, crue|butternut crue|61|30|1|5.4|0.1|2.2|2|0.01
20139|Courge, crue||61|14|0.9|1.6|0.1|1.6|1.5|0.01
20141|Courge butternut (doubeurre), chair sans peau, bouillie/cuite à l’eau|butternut|65|28|0.7|4.6|0.2|4.5|2.4|0.01
20143|Courge spaghetti, chair sans peau, cuite|Courge spaghetti|65|28|0.7|5.1|0.3|2.5|1.4|0.04
20145|Courge spaghetti, chair sans peau, crue|Courge spaghetti, crue|61|32|0.6|5.4|0.6|2.8|1.5|0.04
20151|Piment, cru||61|37|1.9|5.8|0.4|4|1.5|0.02
20155|Artichaut, coeur, appertisé, égoutté|Cœur d’artichaut conserve|65|24|1.8|2.3|0.2|1.2|3.2|0.78
20156|Artichaut, fond, appertisé, égoutté|Fond d’artichaut conserve|65|23|1.2|3|0.2|0.8|2.6|0.73
20158|Tétragone cornue, cuite||65|14|1.3|1|0.2|0.2|1.4|0.27
20160|Champignon, cèpe, cru|Cèpe|61|29|3.2|2|0.5|1.3|2.1|0.05
20162|Chicorée rouge, crue||61|19|1.4|1.6|0.1|1.6|3|0.02
20163|Chicorée verte, crue|Salade verte|61|16|1.9|0.5|0.5|0.5|1|0.04
20165|Rutabaga, cuit|Rutabaga|65|26|0.9|4.3|0.2|4|1.8|0.01
20166|Citrouille, chair sans peau, crue|Citrouille crue|61|30|1|5.8|0.1|2.8|0.5|0
20167|Chou chinois pé-tsaï, cru|Chou chinois ou pak-choi ou pé-tsai|61|16|1.2|2.1|0.2|0.8|0.7|0.02
20168|Poivron jaune, cru||61|29|0.9|4.7|0.3|4.3|1.2|0.01
20169|Tomate, chair, appertisée|Tomate, chair, concassée, conserve|65|23|1.2|3.6|0.2|3.2|1.8|0.07
20170|Tomate, purée, appertisée|Tomate, purée conserve|65|48|1.5|8.4|0.2|3.3|1.6|0.42
20171|Laitue romaine, crue|Salade verte|61|17|1.2|1.4|0.3|1.2|2.1|0.02
20172|Tomate cerise, crue|Petite tomate apéritif|61|32|1.3|5.6|0.2|4.8|1.2|0.01
20173|Pois mange-tout ou pois gourmand, cru||61|43|2.8|6.2|0.2|4|2.6|0.01
20180|Oignon, séché|Oignon, séché déshydraté|93|355|8.9|74.1|0.5|37.4|9.2|0.05
20181|Panais, cru||61|68|1.2|12.6|0.3|4.8|4.9|0.03
20183|Graine germée de haricot mungo ou pousse de "soja", crue|Pousse ou germe de soja|61|28|2.6|3.4|0.2|3.4|1.7|0.04
20188|Bambou, pousses, appertisées, égouttées|Pousse de bambou|65|19|1.6|1.9|0.3|1.9|1.2|0.19
20189|Tomate, séchée||93|282|14.1|43.5|3|37.6|12.3|0.62
20192|Tomate côtelée ou coeur de bœuf, crue|Cœur de bœuf|61|17|0.5|3.4|0.2|3|0.9|0.01
20194|Haricots blancs à la sauce tomate, appertisés|Haricots blancs à la sauce tomate, conserve|28|80|4.8|11.7|0.5|3|5|0.87
20195|Haricot beurre, cru||61|38|1.8|5.6|0.1||3.4|0.01
20196|Topinambour, cru||10|75|2|15.8|0|9.6|1.6|0.01
20197|Salsifis noir, ou scorsonère d’Espagne, cru|Salsifis noir, cru|61|83|3.1|15.3|0.3||3.3|0.01
20198|Bambou, pousse, crue|Pousse de bambou|61|29|2.6|2.6|0.3|2.6|2.2|0.01
20199|Cresson alénois, cru|Salade verte|61|24|2.6|1.2|0.7|1.2|1.1|0.04
20200|Laitue iceberg, crue|Salade verte|61|17|0.9|2.5|0.1|1.2|1.1|0.02
20201|Rutabaga, cru||61|33|1.1|5.7|0.2|4.5|2.3|0.03
20203|Haricot beurre, surgelé, cru|Haricot beurre, surgelé|61|33|1.8|4.6|0.2|2.5|2.8|0.01
20204|Brocoli, surgelé, cru|Brocoli, cru|61|26|2.8|1.5|0.4|1.2|2.8|0.05
20206|Chou de Bruxelles, surgelé, cru|Chou de Bruxelles, cru|61|45|3.8|4.7|0.4|2.4|3.8|0.03
20208|Carotte, surgelée, crue|Carotte surgelée crue|61|34|0.8|5|0.5|4.7|3.3|0.17
20210|Concombre, chair sans peau, cru|Concombre|61|11|0.6|2.2|0.2|1.8|0.8|0.01
20211|Champignon, lentin comestible ou shiitaké, séché|Shiitaké, séché|93|316|9.6|63.9|1|2.2|11.5|0.03
20212|Champignon, lentin comestible ou shiitaké, cuit|Shiitaké, cuit|65|61|1.6|12.3|0.2|3.8|2.1|0.01
20214|Petits pois et carottes, surgelés, crus|Petits pois et carottes, crus|61|53|3.4|7.1|0.5|3.4|3.4|0.2
20216|Pois mange-tout ou pois gourmand, bouilli/cuit à l’eau|Pois mange-tout ou pois gourmand|65|31|2.2|3.4|0.3|2.3|2.8|0.01
20217|Roquette, crue|Salade verte|61|28|2.6|2.1|0.7|2|1.6|0.07
20218|Chou frisé, cru||61|50|4.3|4.2|0.9|2.3|3.6|0.1
20219|Chou frisé, cuit|Chou frisé|65|30|1.9|3.6|0.4|1.2|2|0.06
20221|Chou chinois pé-tsaï, sauté/poêlé|Chou chinois (pak-choi ou pé-tsai), cuit|65|19|1.1|2.8|0.2|2.7|1.6|0.04
20228|Champignon de Paris ou champignon de couche, surgelé, cru|Champignon de Paris, cru|61|16|1.9|0.9|0.2|0.2|2|0.02
20230|Courgette, chair et peau, surgelée, crue|Courgette, pulpe et peau, surgelée|61|16|1.1|2|0.1|1.1|1.5|0.03
20231|Crosne, surgelé, cru||61|52|7.4|5.5|0|0.5|0|0
20232|Artichaut, fond, surgelé, cru|Fond d’artichaut|61|54|1.9|7|0.4|1.9|7.5|0.18
20233|Maïs doux, surgelé, cru|Maïs surgelé|61|105|3.3|19.8|0.8|3.8|2.8|0.01
20234|Navet, surgelé, cru||61|20|1|2.8|0.2|1.9|1.8|0.06
20235|Oignon, surgelé, cru|Oignon, cru|61|30|0.9|5.2|0.1|3.8|2.6|0.03
20236|Poireau, surgelé, cru|Poireau, cru|61|27|1.5|3.4|0.3|3|2.5|0.02
20237|Salsifis, surgelé, cru|Salsifis, cru|61|41|2.3|4.7|0.2|2.5|5.8|0.04
20238|Oignon rouge, cru||61|35|1.3|5.6|0.4|5.2|2.5|0.01
20239|Oignon jaune, cru||61|36|1.2|6.4|0.2|0.2|2.6|0.01
20240|Piperade basquaise, préemballée|Piperade basquaise|28|68|1.1|5.4|3.8|4.9|3.4|0.76
20241|Cardon, cuit|Cardon|65|22|0.8|3.6|0.1||1.7|0.44
20242|Tomate, chair et peau, bouillie/cuite à l’eau|Tomate bouillie|65|17|0.9|2.8|0.1|2.5|0.7|0.03
20243|Pois mange-tout ou pois gourmands, cuits|Pois mange-tout ou pois gourmands|65|47|3.5|5.9|0.4|4.8|3.1|0.01
20246|Petit pot légumes, dès 4-6 mois||94|24|0.9|3.8|0.2|3.7|2.6|0.04
20247|Petit pot légumes, avec féculent, dès 4/6 mois||94|42|1.3|6.5|0.8|0.5|1.8|0.02
20248|Plat légumes, avec féculent, dès 6-8 mois|Plat légumes, avec féculent, dès 6-8 mois, petit pot bébé|94|43|1.2|6.9|0.7|2.8|2.1|0.24
20249|Plat légumes, avec féculent et lait/crème, dès 6/8 mois|Plat légumes, avec féculent et lait/crème, dès 6-8 mois, petit pot bébé|94|70|2.4|9.1|2.3|4.6|1.5|0.07
20250|Plat légumes, avec féculent et lait/crème, dès 8/12 mois|Plat légumes, avec féculent et lait/crème, dès 8-12 mois, petit pot bébé|94|78|2.1|8.1|3.5|3.4|2.6|0.27
20251|Plat légumes, avec féculent et lait/crème, dès 12 mois|Plat légumes, avec féculent et lait/crème, dès 12 mois, petit pot bébé|94|72|2.9|8.5|2.3|2.4|2.4|0.2
20252|Soupe pour bébé légumes et pomme de terre||94|38|1|5.9|0.9|1.3|1.4|0.18
20253|Soupe pour bébé légumes, céréales et lait||94|60|1.5|7.2|2.5|3.2|0.9|0.21
20254|Plat légumes, avec féculent et lait/crème, dès 18 mois|Plat légumes, avec féculent et lait/crème, dès 18 mois, petit pot bébé|94|70|2.6|8.6|2.4|2.7|1.4|0.2
20255|Échalote, cuite||65|69|2.1|13.5|0.2|6.3|3.4|0.03
20256|Tomate, séchée, à l’huile||93|183|5.1|8|13.2|6.5|5.8|0.67
20257|Haricots verts, purée||65|56|1.7|4.2|2.9|1.5|3.3|0.36
20258|Légumes (3-4 sortes en mélange), purée|Légumes, purée|65|61|1.9|4.2|3.4|2.4|3.3|0.63
20259|Brocoli, purée||65|29|2.5|2.8|0.4|1.6|2.4|0.02
20260|Tomate, coulis, appertisé (purée de tomates mi-réduite à 11%)|Tomate, coulis conserve|65|46|2|7.6|0.2|5.5|2.6|0.88
20261|Carotte, purée||65|30|0.9|5.1|0.1|4.8|3.1|0.13
20262|Poêlée de légumes assaisonnés sans champignon, surgelée, crue|Poêlée de légumes sans champignon|28|50|2.6|5|1.5|1.5|3.6|1.25
20263|Légumes pour potages, surgelés, crus|Légumes pour potages soupes|61|34|1.3|5.8|0|3.2|2.7|0.04
20264|Courgette, purée||65|57|2.8|6.5|1.9|2.3|1.5|0.6
20265|Julienne ou brunoise de légumes, surgelée, crue||61|28|1.2|4.1|0.2|3.1|2.3|0.1
20266|Légumes pour ratatouille, surgelés|Légumes pour ratatouille|61|21|1|3.2|0.1|2.9|1.7|0.08
20267|Printanière ou jardinière de légumes, surgelée, crue (petits pois, pommes de terre, haricots verts, carottes, oignon)|Printanière de légumes mélange|61|51|2.4|8.5|0.1|2.6|3.6|0.04
20268|Tomate, double concentré, appertisé|Tomate, double concentré conserve|65|100|3.8|19.3|0.5|19.3|1.5|0.93
20269|Haricot plat, cru||61|32|1.9|4.5|0.1|1.3|3|0.04
20270|Épinard, jeunes pousses pour salades, cru|Salade verte|61|17|2.1|0|0.4|0|2.4|0.06
20271|Macédoine de légumes, précuite, à finir de cuire, surgelée|Macédoine de légumes|65|62|4|7.5|0.5|3.5|6|0.04
20272|Mesclun ou salade, mélange de jeunes pousses|Salade verte|61|22|2|2.5|0|0|2|0.05
20273|Poêlée de légumes assaisonnés à l’asiatiques ou wok de légumes, surgelée, crue|Poêlée de légumes à l’asiatique wok|28|74|1.8|4|5|3.2|2.8|0.18
20274|Poêlée de légumes assaisonnés grillée, méridionale ou méditerranéenne, surgelée, crue|Poêlée de légumes méridionale ou méditerranéenne|28|48|1.6|4.3|1.8|2.7|4.1|0.25
20275|Poivron rouge, appertisé, égoutté|Poivron rouge, conserve, égoutté|65|26|1|4.5|0.2|3.2|1.4|0.17
20276|Tomate ronde, crue|Tomate|61|18|0.5|3.4|0.2|3|1|0.01
20277|Asperge blanche, bouillie/cuite à l’eau|asperge blanche|65|17|1.4|1.6|0.3|1.2|1.3|0.01
20278|Céleri-rave, purée||65|26|1.4|2.8|0.2|2.1|4|0.12
20279|Asperge, verte, crue|Asperge|61|25|2.5|2|0.3|1.5|2.1|0.01
20280|Chou romanesco ou brocoli à pomme, cru|Chou romanesco, cru|61|30|3|2.2|0.3|2.2|3.2|0.06
20282|Asperge, blanche ou violette, pelée, crue|Asperge|61|21|2.2|1.6|0.1|1.6|2.1|0.01
20283|Salicorne (Salicornia sp.), crue|Salicorne fraîche|61|13|1|1|0.2|0|1.8|2.96
20284|Petits pois, purée||65|86|4.8|8|2.8|3|4.8|0.74
20288|Salade sucrine, crue|Salade verte|61|17|1.1|2.6|0.1|1.8|0.8|0.01
20289|Tomate, chair et peau, rôtie/cuite au four|Tomate four|65|24|1|3.5|0.4|3.1|1.9|0.01
20290|Chou romanesco ou brocoli à pomme, cuit|Chou romanesco|65|34|3|2|0.8|1.6|4.3|0.01
20291|Potimarron, chair sans peau, cuit à l’étouffée|Potimarron, pulpe, cuit à l’étouffée|65|44|1.3|7|0.5|4.5|3.3|0.01
20292|Courge butternut (doubeurre), chair sans peau, cuite|Courge musquée|65|29|1.1|5.2|0.2|4|1.8|0.01
20293|Haricot coco, bouilli/cuit à l’eau|Haricot coco|95|130|9.6|13.7|0.5|1.1|15.8|0.02
20295|Salade feuille de chêne, crue|Salade verte|61|11|1.1|1|0.2|0.6|1.8|0.02
20296|Brèdes chou de Chine ou bok choy ou pak choï, tiges et feuilles, cuites à la vapeur, prélevées à La Réunion (Brassica rapa subsp. Chinensis)|Brèdes chou de Chine ou bok choy ou pak choï La Réunion|96|16|1.7|1.7|0.1|0.4|1.3|0.04
20297|Chayote ou christophine ou chouchou, chair sans peau, sans noyau, cuite à la vapeur, prélevée à La Réunion (Sechium edule)|Chayote christophine chouchou La Réunion|96|21|0.6|3.5|0.1|2.8|1.4|0.02
20298|Carotte, purée cuisinée à la crème, préemballée|Carotte, purée|65|44|1.4|4.6|1.6|4.4|3|0.53
20299|Asperge verte, bouillie/cuite à l’eau|asperge verte|65|25|2.7|1.7|0.3|1.3|2.2|0.01
20300|Aubergine, chair et peau, rôtie/cuite au four|aubergine|65|31|1.3|3.8|0.1|3.4|1.9|0.01
20301|Bette ou blette, côte et feuille, bouillie/cuite à l’eau||65|16|0.9|1.4|0.3|1|2.5|0.19
20302|Brocoli, bouilli/cuit à l’eau, croquant|Brocoli|65|22|2.5|1.2|0.4|0.8|2.6|0.04
20303|Brocoli, bouilli/cuit à l’eau, fondant|Brocoli|65|22|2.2|1|0.5|0.6|3|0.03
20304|Brocoli, cuit à la vapeur|Brocoli|65|38|4.1|2.5|0.7|1.5|2.2|0.04
20305|Carotte, bouillie/cuite à l’eau, croquante|Carotte|65|33|0.8|6.3|0.1|5.9|3.2|0.11
20306|Carotte, bouillie/cuite à l’eau, fondante|Carotte|65|30|0.2|5.7|0.1|5.1|3.3|0.12
20307|Carotte, cuite à la vapeur|Carotte|65|40|0.6|7.3|0.3|6.9|3.7|0.11
20308|Chou blanc, bouilli/cuit à l’eau|Chou blanc|65|21|1|3.2|0.1|2.8|2.7|0.02
20309|Chou de Bruxelles, bouilli/cuit à l’eau|chou de Bruxelles|65|44|3.2|5.4|0.1|4.1|4.8|0.02
20310|Chou rouge, cuit à l’étouffée|Chou rouge|65|34|1.2|5.7|0.1|4.5|3|0.03
20311|Chou vert, bouilli/cuit à l’eau|Chou vert|65|19|1.6|1.8|0.1|1.4|3.3|0.01
20312|Chou-fleur, cuit à la vapeur|Chou fleur|65|30|2.6|3.4|0.3|2.4|1.8|0.01
20313|Courgette, chair et peau, rôtie/cuite au four|Courgette, cuite|65|20|1.5|3.1|0.1|2.7|1.7|0.01
20314|Céleri branche, cuit à l’étouffée|céleri branche|65|15|0.8|2.5|0.1|1.7|1.5|0.35
20315|Céleri rave, bouilli/cuit à l’eau|céleri rave|65|26|0.9|4.3|0.3|1.2|2.6|0.09
20316|Endive, rôtie/cuite au four|endive|65|22|1.1|4.4|0.1|3.2|0.2|0.01
20317|Fenouil, cuit à l’étouffée|fenouil|65|12|0.2|1.9|0.1|1.3|1.8|0.03
20318|Haricot beurre, bouilli/cuit à l’eau|haricot beurre|65|35|2.2|4.5|0.3|2.2|2.7|0.01
20320|Haricot vert, bouilli/cuit à l’eau|haricot vert|65|27|1.8|3.4|0.1|2.5|3.2|0.01
20321|Navet, bouilli/cuit à l’eau|Navet|65|18|0.8|3.2|0.1|2.8|2.1|0.03
20322|Oignon blanc ou jaune, sauté/poêlé sans matière grasse|Oignon|65|39|1.6|6.7|0.1|5|2.8|0.01
20323|Oignon nouveau ou oignon frais ou cébette, sauté/poêlé sans matière grasse|Oignon nouveau ou oignon frais ou cébette|65|28|1.1|3.6|0.3|2.8|3.1|0.01
20324|Oignon rouge, sauté/poêlé|Oignon rouge|65|42|1.7|7.5|0.1|6.7|2.1|0.01
20325|Panais, cuit à l’étouffée|Panais|65|91|1.9|16.6|0.5|6.2|5.6|0.02
20326|Petits pois, bouillis/cuits à l’eau|petits pois|65|81|6.4|9.9|0.6|1.6|4.8|0.02
20327|Poireau, bouilli/cuit à l’eau|Poireau|65|25|2.6|2.2|0.1|1.8|3.4|0.01
20328|Poivron jaune, sauté/poêlé|Poivron jaune|65|34|1|5.3|0.6|4.9|2.2|0.01
20329|Poivron rouge, sauté/poêlé|Poivron rouge|65|33|0.9|6.5|0.1|6.1|2|0.01
20330|Poivron vert, sauté/poêlé|Poivron vert|65|27|1.2|3.5|0.3|3.1|3|0.01
20331|Potimarron, chair sans peau, bouilli/cuit à l’eau|Potimarron|65|39|1.1|6.9|0.3|3.5|1.8|0.01
20332|Potiron, rôti/cuit au four|Potiron|65|28|0.2|5.7|0.1|4.8|2|0.01
20333|Salsifis, bouilli/cuit à l’eau|salsifi|65|57|2.6|9.3|0.1|2.3|4.5|0.02
20335|Échalote, sautée/poêlée sans matière grasse|échalote|65|67|2|12.3|0.4|3.8|2.9|0.01
20336|Épinard, bouilli/cuit à l’eau|épinard|65|27|3.4|0|0.7|0|3.5|0.03
20337|Saucisse végétale au tofu (convient aux véganes ou végétaliens), préemballée|saucisse tofu hongroise viennoise soyciss végétarien|4|228|13.4|5.7|16.3|0.5|1.5|1.68
20338|Quenelle au tofu (ne convient pas aux véganes ou végétaliens), préemballée|Tofinelle saucisse tofou végétarien|4|133|11|5|7.2|1|1.5|1.01
20339|Chou chinois pak choï ou pak choy (feuilles vertes ressemblant à des blettes), cuit|Chou chinois pak choï pak choy|65|13|1.6|0.8|0.2|0.8|1|0.09
20340|Chou chinois pak choï ou pak choy (feuilles vertes ressemblant à des blettes), cru|Chou chinois pak choï pak choy|61|15|1.5|1.2|0.2|1.2|1|0.16
20345|Tomate allongée, crue|allongée|61|19|0.4|3.3|0|3.3|2.1|
20346|Chou kale, cru|Kale|61|35|2.9|0.3|1.5|0.3|4.1|0.13
20347|Moringa, gousse, cru|Moringa|61|38|2.1|5.3|0.2||3.2|0.11
20348|Moringa, feuille, cru|Moringa|61|79|9.4|6.3|1.4||2|0.02
20349|Asperge, bouillie/cuite à l’eau (aliment moyen)|Asperge cuite|65|21|2|1.7|0.3|1.2|1.7|0.01
20350|Brocoli, bouilli/cuit à l’eau (aliment moyen)|Brocoli bouilli|65|22|2.2|1|0.5|0.6|3|0.03
20351|Brocoli, cuit (aliment moyen)|Brocoli cuit|65|30|3.2|1.8|0.6|1.1|2.6|0.04
20352|Carotte, bouillie/cuite à l’eau (aliment moyen)|Carotte bouillie|65|30|0.2|5.7|0.1|5.1|3.3|0.12
20353|Carotte, cuite (aliment moyen)|Carotte cuite|65|33|0.4|6.2|0.2|5.7|3.4|0.11
20354|Céleri branche, cuit (aliment moyen)|Céleri branche|65|13|0.6|1.4|0.1|0.8|2|0.54
20355|Chou rouge, cuit (aliment moyen)|Chou rouge cuit|65|32|1.3|5.1|0.1|4.2|2.9|0.04
20356|Fenouil, cuit (aliment moyen)|fenouil|65|12|0.4|1.8|0.1|1.2|1.8|0.04
20357|Potimarron, chair sans peau, cuit (aliment moyen)|Potimarron cuit|65|39|1.1|6.9|0.3|3.5|1.8|0.01
20358|Tomate, chair et peau, cuite (aliment moyen)|Tomate cuite|65|20|1|3.1|0.2|2.7|1.1|0.02
20359|Lentille, sèche (aliment moyen)|Lentille, sèche|97|327|25.1|44.5|1.8|1.1|16.3|0.07
20360|Lentille, bouillie/cuite à l’eau (aliment moyen)|Lentille cuite|95|125|10.1|16.2|0.6|0.2|8.4|0.01
20385|Tomate sans précision, crue (aliment moyen)|Tomate|61|19|0.6|3.7|0.2|3.2|1|0.01
20496|Légumes pour couscous, surgelés, crus|Légumes pour couscous|61|44|1.9|6.5|0.6|3|2.5|0.12
20497|Légumes pour couscous, cuits|Légumes pour couscous|65|30|1.6|3.9|0.4|2.1|2.3|0.59
20498|Poêlée de légumes assaisonnés aux champignons ("champêtre"), surgelée|Poêlée de légumes aux champignons|28|32|1.5|4|0.5|1.5|2.5|0.51
20499|Légume cuit (aliment moyen)|Légume|65|29|1.7|3.7|0.3|2|2.6|0.11
20500|Fève, bouillie/cuite à l’eau|Fève cuite|95|83|8.1|9.3|0.8|0.4|3.1|0.03
20501|Haricot blanc, sec||97|307|23.4|43.9|0.8||15.2|0.04
20502|Haricot blanc, bouilli/cuit à l’eau|Haricot blanc|95|112|6.8|12|1.1|0.3|13.8|0.02
20503|Haricot rouge, bouilli/cuit à l’eau|Haricot rouge|95|116|9.6|12.3|0.6|0.5|11.6|0.02
20506|Pois cassé, bouilli/cuit à l’eau|Pois cassé|95|129|8.6|16.3|1.5|3.9|8|0.01
20507|Pois chiche, bouilli/cuit à l’eau|Pois chiche|95|148|8.3|17.7|3|0.3|8.2|0.03
20508|Haricot flageolet, appertisé, égoutté|Haricot flageolet conserve|95|93|6.1|12.2|0.8|0|6.3|0.73
20510|Lentille, cuisinée, appertisée, égouttée|Lentille, cuisinée|95|90|6.8|12.3|0.6|0.7|4|0.65
20511|Haricot blanc, appertisé, égoutté|Haricot blanc, conserve, égoutté|95|86|5.9|10.9|0.5|0.8|7|0.69
20513|Haricot flageolet, bouilli/cuit à l’eau|Haricot flageolet|95|112|6.8|12|1.1|0.3|13.8|0.02
20515|Pois cassé, sec||97|347|23.8|47.5|1.2|2.6|25.5|0.04
20516|Pois chiche, sec||97|350|20.5|47.5|6|2.3|12.2|0.06
20517|Fève à écosser, fraîche, crue|Fève fraîche|98|62|6.8|4.2|0.7|0.4|5.8|0.09
20518|Fève, sèche|Fève sèche|97|301|26.1|33.3|1.5|5.7|25|0.03
20521|Graine germée de lentille, fraîche, crue|Lentille, germée|61|123|9|19|0.6||3.1|0.03
20524|Haricot rouge, appertisé, égoutté|Haricot rouge conserve|95|108|8.3|13|1|1|7|0.68
20525|Haricot rouge, sec||97|314|22.5|46.1|1.1|2.1|15.2|0.03
20527|Pois d’Angole vert, frais, cru||98|129|7.2|18.8|1.6|3|5.1|0.01
20529|Haricot de Lima ou pois savon ou pois du Cap ou pois souche, cru||98|105|6.8|15.3|0.9|1.5|4.9|0.02
20530|Haricot mungo, sec||97|343|25.2|47.6|1.6||18.3|0.1
20531|Haricot mungo, frais, bouilli/cuit à l’eau|Haricot mungo, cuit|95|96|7.5|11.9|0.6|2|6.4|0.02
20532|Pois chiche, appertisé, égoutté|Pois chiche conserve|95|122|6.7|15|2.7|0.5|5.5|0.54
20534|Lupin, graine, sec|Lupin, graine|97|356|36.2|21.5|9.7||18.9|0.04
20535|Lentille corail, sèche||97|328|27.7|44.9|0.8|1.3|15.4|0.07
20537|Haricot flageolet, frais, surgelé, cru|Haricot flageolet, surgelé|98|153|9.3|25.6|0.5|0.4|4.4|0.78
20539|Haricot flageolet, vert, sec|Haricot flageolet, sec|97|315|19.1|42.1|2.6||23.4|0.02
20540|Haricot flageolet, vert, bouilli/cuit à l’eau|Haricot flageolet|95|115|8.5|13|0.9|0.7|10.2|0.04
20541|Fève, pelée, fraîche, surgelée, crue|Fève pelée|98|99|9.6|12.2|0.3|2.1|5|0.03
20542|Fève, pelée, fraîche, surgelée, bouillie/cuite à l’eau|Fève|95|72|6.4|9|0.5|0.1|2.9|0.02
20543|Fève, fraîche, surgelée, bouillie/cuite à l’eau|Fève|95|64|5.6|7.4|0.2|1|5.8|0.02
20584|Tomate grappe, crue|Tomate|61|20|0.5|3.7|0.2|3.2|1.5|0.01
20585|Lentille verte, sèche||97|327|25.1|44.5|1.8|1.1|16.4|0.07
20586|Lentille blonde, sèche||97|339|26.1|48.3|1.9|1.4|12.1|0.07
20587|Lentille verte, bouillie/cuite à l’eau|Lentille|95|125|10.1|16.2|0.6|0.2|8.4|0.01
20588|Lentille blonde, bouillie/cuite à l’eau|Lentille|95|122|9.7|16.3|0.7|0.4|6|0.07
20589|Lentille corail, bouillie/cuite à l’eau|Lentille|95|123|10.6|15|0.5|0.3|8.2|0.07
20590|Crosne, cuit|Crosne|65|49|2.1|9.1|0.2|0.2|1.9|0.01
20591|Protéine de soja texturée, réhydratée|végétarien cœur morceau|48|150|18.6|7|2.9|3.6|5.6|0.01
20700|Légume sec, cuit (aliment moyen)|Légumineuse|95|113|8.2|13.8|0.8|0.2|9.5|0.16
20804|Chayote ou christophine ou chouchou à peau blanche, chair sans peau, sans noyau, cuite à la vapeur, prélevée à la Martinique|Christophine Martinique|99|33|1.2|5.9|0||1.9|
20805|Chayote ou christophine ou chouchou à peau verte, chair sans peau, sans noyau, cuite à la vapeur, prélevée à la Martinique|Christophine Martinique|99|30|1.2|4.6|0||3|
20810|Cresson, feuille, cru, prélevé à la Martinique|Cresson Martinique|99|14|2.2|0|0.1|0|2.1|
20813|Fruit à pain, chair sans peau, cuit à la vapeur, prélevé à la Martinique|Fruit à pain Martinique|99|90|1.3|21|0.1|||
20814|Giraumon (variété locale), chair sans peau, cuit à la vapeur, prélevé à la Martinique|Giraumon Martinique|99|27|1.1|4.5|0.1|1.9|2|
20817|Giraumon (variété phoenix), chair sans peau, cuit à la vapeur, prélevé à la Martinique|Giraumon phœnix Martinique|99|31|1|5.6|0.1|1.6|2|
20821|Gombo, entier, cuit à la vapeur, prélevé à la Martinique|Gombo Martinique|99|38|1.8|4.7|0.3||4.8|
20822|Gombo, sans pédoncule, blanchi, surgelé, prélevé à la Martinique|Gombo Martinique|99|33|0.2|5.3|0.1||5.2|
20823|Igname cousse-couche, pulpe, cuit à la vapeur, prélevé à la Martinique|Igname Martinique|99|89|1.6|17.9|0.3||3.9|
20824|Igname jaune, pulpe, cuit à la vapeur, prélevé à la Martinique|Igname Martinique|99|127|2|27.6|0.4||2.7|
20825|Igname saint martin, pulpe, cuit à la vapeur, prélevé à la Martinique|Igname Martinique|99|93|2.2|18.4|0.3||3.9|
20832|Patate douce, pulpe, cuite à la vapeur, prélevée à la Martinique|Patate douce Martinique|99|126|1.5|25.2|0.1||9.2|
20833|Pois d’Angole, entier, cuit à la vapeur, prélevé à la Martinique|Pois d’angole Martinique|99|116|16.3|11.1|0.7|||
20901|Soja, graine entière||70|441|36.5|20.9|19.9|7.3|9.3|0.01
20903|Isolat de soja||48|402|80.5|1.8|3.4|0|5.6|2.51
20904|Tofu nature, préemballé|tofou végétarien|48|147|13.4|2.9|8.5|0.6|0.2|0.03
20906|Tofu soyeux, préemballé|Tofu soyeux|48|54|4.6|1.5|2.9|1.1|0.6|0.01
20911|Dessert au soja, aromatisé, sucré, enrichi en calcium, rayon frais|Sojasun aromatisé|91|95|3.2|15.3|1.9|13.2|1.1|0.13
20912|Tofu fumé, préemballé|tofou végétarien|48|164|14.9|2.9|9.5|0.8|0.2|0.74
20914|Galette ou pavé au soja|steak escalope végétal végétarien soja|100|252|15.5|8.5|14.7|2.1|8.8|1.75
20915|Farine de soja complète||12|457|34.5|25.7|20.7|7.5|9.6|0.03
20916|Miso||41|188|11.7|18.1|6|6.2|5.4|9.32
20917|Tempeh||48|157|16.1|7.9|4.7|0.2|6.2|0.1
20918|Sirop pour fruits appertisés au sirop|Sirop pour fruits appertisés au sirop conserve|14|73|0.2|17.7|0.2|14.9|0.2|0.02
20919|Sirop léger pour fruits appertisés au sirop|Sirop léger pour fruits appertisés au sirop conserve|14|59|0.3|14.3|0.2|13.6|0.2|0.01
20921|Dessert au soja, aromatisé, sucré, non enrichi, rayon frais|Sojade So soja aromatisé|91|93|2.7|16|1.7|12.5|0.8|0.11
20922|Dessert végétal sans soja (amande, avoine, chanvre, coco, riz), aromatisé, sucré, non enrichi, rayon frais|Les Petites pousses aromatisé,|91|148|1.7|15.8|8|12.4|2.1|0.07
20923|Dessert végétal sans soja (coco, riz), aux fruits, sucré, enrichi en calcium, fermenté, rayon frais|Andros Gourmand et végétal brassé aux fruits, La Coop aux fruits|91|75|0.2|16|1|10.8|0.2|0.1
20924|Sirop léger pour poire appertisée|Sirop léger pour poire appertisée conserve|14|58|0.2|14.6|0.1|12.5|0.2|0
20925|Dessert au soja, aromatisé, sucré, enrichi en calcium et vitamine D, rayon frais|Alpro vanille|91|96|3|15.3|2|11.1|1.4|0.12
20926|Dessert au soja, aux fruits, sucré, enrichi en calcium et vitamine D, fermenté, rayon frais|Spécialité végétarien|91|85|2.8|13.8|1.7|12.5|1.3|0.09
20927|Dessert végétal sans soja (amande, avoine, chanvre, coco, riz), nature, sans sucres ajoutés, non enrichi, rayon frais|Les Petites pousses brassé nature, La Coop dessert nature|91|150|1.2|6.7|13|3.2||0.04
20928|Dessert végétal sans soja, rayon frais (aliment moyen)||91|148|1.7|15.8|8|12.4|2.1|0.07
20929|Dessert au soja, rayon frais (aliment moyen)|Spécialité végétarien|91|67|3.4|8.2|1.8|7.1|0.9|0.08
20982|Spiruline (algue), fraîche, crue|Algue spiruline|45|36|5.9|2|0.4|0.3|0.4|0.25
20983|Criste marine, fraîche, crue|Algue Crithme Fenouil marin Perce-pierre|45|39|2.6|3.4|0.7|1.7|4.7|0.62
20985|Laitue de mer (Ulva sp.), séchée ou déshydratée|Algue Laitue de mer|45|203|15.7|13.8|1.9|0.2|33.5|5.63
20986|Kombu royal (Saccharina latissima), séché ou déshydraté|Algue Kombu|45|205|9.9|23.1|1.4|0.2|30.2|8.25
20987|Nori (Porphyra sp., Pyropia), séchée ou déshydratée|Algue Nori|45|257|30.2|11.7|1.8|0|36.8|4.75
20988|Dulse (Palmaria palmata), séchée ou déshydratée|Algue Dulse (Palmaria palmata), séchée ou déshydratée|45|221|16.9|20.8|1.4|0|29.2|4.68
20990|Kombu ou kombu japonais (Saccharina japonica), séché ou déshydraté|Algue Kombu|45|222|7.9|24.9|2.6||34.1|6.12
20991|Kombu breton (Laminaria digitata), séché ou déshydraté|Algue Kombu|45|211|8.9|22.9|1||37.3|8.03
20992|Haricot de mer (Himanthalia elongata), séchée ou déshydratée|Algue Haricot de mer|45|227|9.9|26.4|2.3|0|30.8|8.93
20993|Gracilaire ou ogonori (Gracilaria verrucosa), séchée ou déshydratée|Algue Gracilaire ogonori|45|232|17.8|23.4|1.8||25.4|7.14
20994|Fucus vésiculeux (Fucus serratus ou Fucus vesiculosus), séché ou déshydraté|Algue Fucus vésiculeux (Fucus serratus ou Fucus vesiculosus), séché ou déshydraté|45|194|9.1|12.4|1.7||46.3|8.51
20995|Ao-nori (Ulva sp., ex Enteromorpha sp.), séchée ou déshydratée||45|225|13.6|19.5|2.5|1.4|35.1|10.2
20996|Lichen de mer ou pioca ou goémon rouge (Chondrus crispus), séché ou déshydraté|Algue Lichen de mer|45|215|16.7|15|1.9|0.4|35.5|8.22
20997|Chlorelle (chlorella), séchée ou déshydratée||45|420|48.5|30.9|11.4|||0.29
20998|Ascophylle noueux ou goémon noir (Ascophyllum nodosum), séché ou déshydraté|Algue Goémon|45|206|7.4|16.3|2.7||43.6|7.18
20999|Wakamé atlantique (Alaria esculenta), séché ou déshydraté|Algue Wakamé|45|201|12.2|13.3|1.5|0|42.9|9.13
21001|Mouton, viande crue|Mouton, viande, crue|101|137|20.6|0|6.1|0|0|0.22
21003|Mouton, épaule crue|Mouton, épaule, crue|101|228|17.3|0.1|17.6|0|0|0.21
21004|Mouton, pied cru|Mouton, pied, cru|101|204|18.1|0|14.6|0|0|0.19
21005|Mouton, tête crue|Mouton, tête, crue|101|204|18.1|0|14.6|0|0|0.19
21006|Mouton, gigot cru|Mouton, gigot, cru|101|225|18|0|17|0|0|0.2
21500|Agneau, côtelette crue|Côtelette d’agneau|101|333|15.4|0|30.1|0|0|0.17
21501|Agneau, côtelette grillée/poêlée|Côtelette d’agneau cuite|101|240|25.7|0|15.2|0|0|0.31
21502|Agneau, gigot cru|Gigot d’agneau|101|128|20|0.5|5.1|0|0|0.12
21503|Agneau, gigot rôti/cuit au four|Gigot d’agneau cuit|101|169|26.8|0|6.8|0|0|0.19
21504|Agneau, épaule crue|Epaule d’agneau|101|170|18.3|0.5|10.6|0.2|0|0.2
21505|Agneau, épaule maigre crue|Epaule d’agneau|101|139|19.6|0|6.8|0|0|0.18
21506|Agneau, épaule rôtie/cuite au four|Epaule d’agneau cuite|101|252|30.5|0|14.5|0|0|0.24
21507|Agneau, épaule maigre rôtie/cuite au four|Epaule d’agneau cuite|101|197|24.9|0|10.8|0|0|0.17
21508|Agneau, collier braisé ou bouilli|Collier d’agneau cuit|101|365|33.6|0|25.6|0|0|
21509|Agneau, côte filet grillée/poêlée|Côte d’agneau cuite|101|157|26.3|0|5.8|0|0|
21512|Agneau, côte première grillée/poêlée|Côte d’agneau cuite|101|185|26.1|0|9|0|0|0.18
21513|Agneau, selle, partie maigre rôtie/cuite au four|Selle d’agneau cuite|101|153|26.1|0|5.5|0|0|0.16
21514|Agneau, collier cru|Collier d’agneau|101|195|18|0|13.7|0|0|0.2
21515|Agneau, selle crue|Selle d’agneau|101|236|17.5|0|18.4|0|0|0.14
21516|Agneau, côte filet crue|Côte d’agneau|101|232|17.6|0|18|0|0|0.18
21517|Agneau, côte première crue|Côte d’agneau|101|276|16.9|0|23.1|0|0|0.2
21518|Agneau, gigot grillé/poêlé|Gigot d’agneau cuit|101|174|27.6|0|7.1|0|0|
21519|Agneau, gigot braisé|Gigot d’agneau cuit|101|222|35.2|0|9|0|0|
21520|Agneau, selle, partie maigre grillée/poêlée|Selle d’agneau cuite|101|153|26.1|0|5.5|0|0|
21521|Agneau, côte ou côtelette, crue (aliment moyen)|Agneau|101|262|16.6|0.3|21.5|0.1|0|0.19
21522|Agneau, côte ou côtelette, cuite (aliment moyen)|Agneau|101|157|26.3|0|5.8|0|0|
21523|Agneau, viande, cuite (aliment moyen)|Agneau|101|193|28.5|0|8.8|0|0|
21524|Agneau, côte ou côtelette, grillée/poêlée (aliment moyen)|Agneau|101|157|26.3|0|5.8|0|0|
21525|Agneau, côte découverte crue|agneau côte découverte|101|205|16.3|1.4|15|0.2|0|0.21
21800|Chevreau, viande crue|Chevreau, cru|17|103|20.6|0|2.3|0|0|0.21
21801|Chevreau, viande cuite|Chevreau|17|136|27.1|0|3|0|0|0.22
22000|Œuf cru|œuf cru|102|140|12.8|0.1|9.8|0.1|0|0.31
22001|Œuf, blanc (blanc d’œuf), cru|Blanc d’œuf, cru|102|48|10.9|0.7|0.2|0.7|0|0.42
22002|Œuf, jaune (jaune d’œuf), cru|Jaune d’œuf, cru|102|307|15.5|1.1|26.7|0.6|0|0.05
22003|Œuf, jaune (jaune d’œuf), en poudre|Jaune d’œuf, en poudre|103|667|33.7|2.1|58.1|0.1|0|0.41
22004|Œuf, blanc (blanc d’œuf), en poudre|Blanc d’œuf, en poudre|103|356|81.1|7.8|0|5.4|0|3.2
22008|Œuf, blanc (blanc d’œuf), cuit|Blanc d’œuf, cuit|104|47|10.3|1.1|0.2|0.7|0|0.39
22009|Œuf, jaune (jaune d’œuf), cuit|Jaune d’œuf, cuit|104|340|16|1.3|30.1|0.6|0|0.04
22010|Œuf dur|œuf cuit|104|134|13.5|0.5|8.6|0.5|0|0.31
22011|Œuf poché|œuf cuit|104|139|12.5|0.9|9.5|0.4|0|0.2
22013|Œuf, en poudre|œuf, en poudre|103|587|48.4|1.5|43|0.3|0|1.2
22014|Œuf à la coque|œuf cuit|104|142|12.2|1.1|9.8|0.8|0|0.2
22050|Œuf de caille, cru|œuf de caille, cru|102|154|13.1|0.4|11.1|0.4|0|0.35
22060|Œuf de cane, cru|œuf de cane, cru|102|181|12.8|1.4|13.8|0.9|0|0.37
22070|Œuf d’oie, cru|œuf d’oie, cru|102|180|13.9|1.4|13.3|0.9|0|0.35
22080|Œuf de dinde, cru|œuf de dinde, cru|102|166|13.7|1.1|11.9|1|0|0.38
22500|Omelette nature, faite maison||103|196|13.8|0.9|15.3|0.3|0|0.6
22502|Œuf brouillé, avec matière grasse|œufs cuits|104|167|11.9|0.4|13|0.4|0|0.48
22505|Œuf au plat, sans matière grasse|œuf cuit|104|157|14.6|1.4|10.4|0.3|0|0.42
22506|Omelette au fromage, faite maison||103|255|17.7|2.6|19.3|0.4|0|0.58
22507|Omelette aux lardons, faite maison||103|267|12.5|1.5|23.5|0.7|0|0.98
22508|Omelette aux champignons, faite maison||103|125|8.1|2.3|9.2|0.7|0.5|0.35
22509|Omelette à la ciboulette, faite maison||103|147|9.5|2|11.2|0.8|0.6|0.43
22510|Tortilla espagnole aux oignons (omelette aux pommes de terre et oignons), préemballée|Tortilla|103|165|5.6|11.7|9.9|1.2|2.7|1.06
22511|Omelette, garnitures diverses : légumes, fromages, viandes... (aliment moyen)||103|179|9.6|4.8|13.2|0.8|1|0.69
23000|Gâteau (aliment moyen)||90|410|5.5|51.8|19.6|29.3|2.4|0.72
23001|Cheesecake, préemballé|Gü, Philapdelphia, Tourteau fromager|90|337|5.4|34.1|19.7|21.3|0.7|0.44
23005|Gâteau Paris-Brest (pâte à choux crème mousseline praliné)||90|327|5.4|29.1|20.5|18.6|1.1|0.29
23006|Forêt noire, pâtisserie type génoise au chocolat et crème multi-couches, avec ou sans cerises||90|317|3.7|39.1|14.8|26.4|1.9|0.17
23007|Gâteau mousse de fruits sur génoise, type miroir, bavarois||90|265|2.8|30.8|14.5|24.3|0.5|0.16
23008|Entremets type Opéra|Moka|90|392|5.2|37.6|24|33.3|2.3|0.11
23009|Fraisier ou framboisier||90|221|2.6|25|12|21|1.5|0.14
23021|Baba au rhum, artisanal||90|245|2.2|36.3|9.9|29.9|0.8|0.22
23022|Canelé|Cannelé|90|298|5|61|3.2|41.2|2.6|0.1
23023|Kouign amann, préemballé||90|489|3.6|53.2|28.8|27.8|1.4|0.86
23024|Macaron moelleux fourré à la confiture ou à la crème||90|448|11|56.5|19|51.3|2.9|0.16
23027|Macaron sec|Macaron dur|21|436|6.9|77.7|10.2|74|3|0.2
23030|Bûche de Noël pâtissière||90|363|4.2|39.8|20.4|31.8|1|0.24
23031|Brownie au chocolat et aux fruits à coques, préemballé|Brownie chocolat noix noisettes|90|466|6.6|45.9|27.7|32|3.2|0.47
23032|Brownie au chocolat, préemballé|Saucisson au chocolat|90|458|5.9|50.6|25.4|35.1|3.4|0.35
23033|Rocher coco ou congolais (petit gâteau à la noix de coco), préemballé||90|459|4|56.1|23|49.3|5.6|0.15
23050|Biscuit de Savoie|Gâteau de Savoie|90|260|5.9|56.3|0.8||1.5|1.87
23080|Quatre-quarts (beurre, œufs, sucre, farine), artisanal||90|440|5.9|46|25.6|26.8|1.1|0.52
23081|Quatre-quarts (beurre, œufs, sucre, farine), préemballé||90|434|5.9|48.2|23.9|26.4|1.1|1.07
23082|Barre pâtissière, préemballée|Quatre quart à l’huile, cake nature sans beurre|90|378|5.4|54.7|14.9|26.8|1.4|1.28
23103|Gâteau moelleux au citron, préemballé|Cake au citron|90|411|6.8|49.6|20.4|30.5|1|0.43
23120|Gâteau breton fourré à la crème de pruneaux, préemballé||90|453|5.2|59.3|21.3|37.7|1.5|0.63
23121|Far breton aux pruneaux|Pudding|90|229|5.1|32|8|21.5|3.4|0.23
23122|Kouign Amann, artisanal|Kouign Amann|90|449|5.8|48.7|25.1|20.5|2.2|0.85
23200|Pain d’épices, préemballé||90|318|3.1|71.8|1.1|40.8|3.8|0.62
23220|Pain d’épices fourré aux fruits ou nonnette, préemballé||90|338|3.9|75|2.1|45.4|1.7|0.47
23300|Baklava ou baklawa (pâtisserie orientale aux amandes et sirop)||90|459|10.4|49.2|24.5|39.6|0.5|0.07
23301|Corne de gazelle (pâtisserie orientale aux amandes en forme de croissant recouverte de sucre glace)|gâteau oriental|90|474|8.6|60.2|22.1|32|0.5|0.15
23399|Pâte brisée, préemballée, cuite (aliment moyen)|Pâte brisée|105|473|7.5|46.4|26.4|4.9|8.5|1.73
23402|Pâte à pizza fine, préemballée, crue|Pâte à pizza fine, crue|105|285|7.6|47.4|6.6|2.9|1.6|1.81
23410|Pâte brisée, matière grasse végétale, préemballée, crue|Pâte brisée, crue|105|392|5.2|42.7|21.7|3|1.7|1.15
23412|Pâte brisée, matière grasse végétale, préemballée, cuite|Pâte brisée|105|473|7.5|46.4|26.4|4.9|8.5|1.73
23414|Pâte brisée, pur beurre, préemballée, crue|Pâte brisée, pur beurre, crue|105|390|5.9|45|20|2.5|2|1.69
23415|Pâte brisée, pur beurre, surgelée, préemballée, crue|Pâte brisée, pur beurre, surgelée, crue|105|387|5.7|43.3|20.7|7.5|1.6|0.83
23416|Pâte brisée, pur beurre, préemballée, cuite|Pâte brisée|105|497|7.6|61.1|23.9|3.2|1.7|1.25
23420|Pâte feuilletée, matière grasse végétale, crue||105|385|5.8|41|21.4|2.3|1.5|1.13
23424|Pâte feuilletée, pur beurre, préemballée, crue|Pâte feuilletée pur beurre, crue|105|370|5.5|40|20|3|3|1.68
23425|Pâte feuilletée, pur beurre, surgelée, préemballée, crue|Pâte feuilletée pur beurre, surgelée crue|105|398|5|35.3|25.8|1.3|1.4|0.86
23426|Pâte feuilletée, pur beurre, préemballée, cuite|Pâte feuilletée|105|560|5.7|42|40.5|1.1|1.2|1.11
23430|Feuille de brick ou khatfa, préemballée, cuite à sec sans matière grasse|Feuille de brick, cuite à sec sans matière grasse|105|277|6.2|57.1|1.8|7|3|
23440|Pâte sablée, préemballée, crue||105|419|5.3|50|21.8|13|0.9|0.25
23442|Pâte sablée, préemballée, cuite||105|504|5.7|64.3|24.6|22.9|1.5|0.27
23444|Pâte sablée, pur beurre, préemballée, crue||105|383|6|53.6|15.8|13.4|1.6|0.04
23445|Pâte phyllo ou pâte filo, crue|Pâte phyllo filo, crue|105|289|7.1|50.7|6|0.2|1.9|1.21
23446|Pâte sablée, pur beurre, surgelée, préemballée, crue||105|423|4.9|60.9|17.5|21.3|1.2|0.17
23448|Pâte sablée, pur beurre, préemballée, cuite||105|469|6.2|63|20.9|20.1|1.9|0.47
23455|Chou à la crème, sans précision (chantilly ou pâtissière)||90|325|4.5|25.1|22.9|16.7|0.2|0.28
23456|Chou à la crème chantilly, Saint-honoré||90|337|4.6|22.9|25|8.9|1|0.37
23457|Chou à la crème pâtissière|Salambo|90|225|4.3|34.9|7.3|10.7|1|0.25
23467|Chouquette|Tarte au sucre|20|408|9.1|40.6|22.9|18.4|1.5|1.06
23472|Profiterole avec glace vanille et sauce chocolat||106|286|5.4|31.4|14.9|19|1.6|0.24
23474|Profiteroles (crème pâtissière et sauce chocolat), rayon frais|La Laitière|92|251|5.1|31.1|11.4|19|2|0.26
23477|Éclair||90|264|5.8|31.6|11.8|18.9|3.9|0.23
23479|Tarte aux fruits et crème pâtissière||90|205|2.9|30|7.7|18.7|1.3|0.26
23480|Chausson aux pommes|Galette des rois à la pomme|20|360|4.2|42.2|18.7|11.2|3.1|0.87
23481|Tarte normande aux pommes (garniture farine, œufs, crème, sucre, calvados), artisanale||90|313|4.4|38.7|15|25.8|2.5|0.23
23485|Tarte au citron||90|319|5.6|43.1|13.6|34.1|1|0.3
23490|Tarte ou tartelette aux pommes|Grillé aux pommes|90|227|2.5|32.7|8.8|20.7|3.3|0.31
23491|Tarte aux fraises, artisanale||90|318|3.2|31|19.8|12.9|1.5|0.14
23493|Crumble aux pommes, préemballé||90|226|1.7|35.4|8.2|19|1.9|0.11
23494|Tarte aux abricots||90|285|3.2|41|10.7|17.5|5.9|0.22
23495|Tarte aux fruits rouges||90|231|3.5|36.5|6.9|20.8|4.5|0.21
23496|Tarte tatin aux pommes|Tarte renversée aux pommes|90|245|1.8|38.1|9.2|28.5|1.2|0.15
23497|Tarte au chocolat, fabrication artisanale||90|469|5.9|40.9|30.7|22.7|2.9|0.19
23498|Tarte ou tartelette aux fruits (aliment moyen)||90|245|3.2|34.1|10|21.6|2.4|0.26
23525|Flan pâtissier aux œufs ou à la parisienne||90|211|4|33.2|6.8|17.5|0.5|0.2
23531|Charlotte aux fruits||90|200|5.2|28.2|6.6|21.7|2.8|0.04
23534|Gâteau de semoule aux raisins et caramel, rayon frais|Gâteau de semoule|89|146|3.8|24.5|3.6|18.8|0.3|0.09
23536|Gâteau de riz au caramel, rayon frais|La Laitière|89|144|3.3|25.4|3.2|16.1|0.1|0.09
23540|Gâteau moka ou gâteau au café||90|386|4.1|23|30.8|17|0.4|0.19
23585|Gâteau au chocolat, préemballé|Moelleux au chocolat|90|445|5.9|51|24|28.6|3.7|0.42
23586|Gâteau au chocolat type fondant ou mi-cuit, préemballé||90|467|6|43|29.7|34.1|1.9|0.25
23588|Gâteau ou cake au yaourt, préemballé||90|409|5.9|52|19.1|27.7|2.7|0.89
23594|Gâteau moelleux nature type génoise, préemballé|Gâteau mœlleux|90|378|6.7|57.6|13.2|30.5|0.8|0.76
23680|Galette des rois feuilletée, fourrée à la pomme||90|289|3.4|29.1|17.2|10.2|2|0.59
23684|Galette des rois feuilletée, fourrée frangipane, et Pithiviers||90|438|7.6|33.4|30|12.3|2|0.7
23799|Crêpe, nature, préemballée, rayon frais||90|257|6.3|41.6|6.8|19.1|2.2|0.52
23800|Crêpe, nature, préemballée, rayon température ambiante|Pancake nature|90|389|7.7|59.9|12.8|28.8|1.6|1.77
23801|Galette de sarrasin, nature, souple (à garnir) préemballée|Crêpe au blé noir|90|161|5.3|30.5|1.7|0|0.5|1.36
23802|Gâteau basque à la crème pâtissière||90|340|3.8|51.5|13|28.1|1|0.47
23803|Gâteau basque aux cerises||90|395|4.3|63.3|13.5|42|1.4|0.43
23804|Crêpe fourrée au chocolat et aux billes de céréales croustillantes, préemballée|Whaou cracky|90|448|6.8|58.3|20.3|35|2.5|0.96
23805|Blinis||18|270|5.9|34.6|11.5|4.6|2.2|1.26
23815|Crêpe fourrée au sucre, préemballée|Whaou|90|406|6.6|58.7|15.8|31|1|1.44
23820|Crêpe fourrée à la confiture, faite maison||90|296|6.5|54|5.7|19.4|1|0.89
23821|Crêpe fourrée au chocolat ou à la pâte à tartiner chocolat et noisettes, faite maison|Crêpe nutella, Whaou|90|388|7.8|54.3|15.1|20.4|2.2|0.61
23827|Pancake (petite crêpe épaisse), sucrée, préemballée||90|358|5.5|45.3|16.6|25.6|2.2|1.37
23828|Pancake (petite crêpe épaisse), fourrée à la pâte à tartiner chocolat noisette, préemballée||90|331|6.8|50.1|11|28.1|2.2|0.56
23829|Crêpe fourrée au chocolat, préemballée|Pancake chocolat, Whaou|90|439|6.8|58.6|19.1|39.1|2.4|0.95
23830|Crêpe fourrée fraise, préemballée|Crêpe à la confiture|90|351|5|64.3|7.9|39.9|1.5|1.06
23849|Gaufre fine fourrée au miel, au caramel ou à la vergeoise, préemballée|Gaufre miel bjorg|90|455|4.6|67|18.3|37|1.9|0.77
23850|Gaufre bruxelloise ou liégeoise nature, artisanale||90|301|8|36.1|13.4|4.8|1.9|0.99
23851|Gaufre moelleuse (type bruxelloise ou liégeoise), nature ou sucrée, préemballée|Gaufre mœlleuse nature ou sucrée|90|455|6.2|52.1|24.1|26.9|2.4|0.75
23852|Gaufre moelleuse (type bruxelloise ou liégeoise), au chocolat, préemballée|Gaufre mœlleuse chocolat|90|460|5.6|54.4|23.9|27.7|2.4|0.76
23853|Gaufre croustillante (fine ou sèche), nature ou sucrée, préemballée||90|477|6.2|67.6|19.7|33.1|1.8|0.74
23880|Beignet ou donut rond moelleux, sans fourrage, saupoudré de sucre|Doughnut nature sucré|90|404|7.2|39.4|23.7|10.7|2|1.11
23881|Beignet ou donut fourré aux fruits (fourrage type confiture), préemballé|Doughnut à la confiture|90|391|5.1|49.5|19|19|0.9|0.9
23885|Beignet ou donut fourré ou nappé goût chocolat ou chocolat noisette, préemballé|Doughnut au chocolat|90|407|5.3|48|21|20|2.6|0.83
23900|Pâtisserie (aliment moyen)||90|279|4.1|35.5|12.9|21.2|2|0.27
23909|Cake aux fruits (confits et/ou raisins secs), préemballé||90|360|4.2|55.2|12.6|35.8|2.1|0.59
23925|Gâteau marbré au chocolat, préemballé|Savane brossard|90|438|5.7|50.5|23.2|27.2|1.8|0.67
23935|Gâteau moelleux nature, préemballé|Mini cake nature|90|438|5.4|53.1|22.4|27.3|1.2|0.76
23937|Gâteau moelleux aux fruits, préemballé|Gâteau mœlleux aux fruits, cupcake aux fruits|90|382|3|69|10|52|2|0.13
23938|Gâteau moelleux aux fruits à coque, type gâteau creusois, préemballé|Gâteau mœlleux noix amande noisette coco|90|418|6.3|48.8|21.5|36.5|1.9|0.53
23939|Gâteau moelleux fourré au chocolat, type mini-cake, mini-roulé, ourson…, préemballé|Ourson chocolat Lulu|90|414|5.4|55.4|18.2|30.4|3.2|0.56
23941|Gâteau moelleux fourré aux fruits type mini-roulé ou mini-cake fourré, préemballé|Ourson Lulu pomme fraise, miniroulé|90|374|4.6|57.7|12.8|33.9|4.5|0.61
23943|Gâteau moelleux aux pépites de chocolat, type mini-cake, préemballé|Pépito pépites, cupcake au chocolat|90|442|5.4|50.2|23.6|28.7|3.7|0.82
23944|Gâteau moelleux fourré au chocolat et enrobé ou nappé de chocolat, préemballé|Napolitain|90|440|5|53.8|21.8|31.3|2.7|0.31
23945|Gâteau moelleux fourré au chocolat et au lait, enrobé de chocolat, préemballé|Kinder délice|90|446|5.8|52.9|23.1|35.3|1.6|0.35
23951|Muffin, aux fruits (myrtilles et autres), préemballé||90|397|4.8|49.1|19.9|31.7|1.3|0.92
23952|Muffin, au chocolat, préemballé||90|444|5.6|52.5|23|30.2|2.4|0.93
24000|Biscuit sec, sans précision||21|433|7.8|67.8|13.8|25|3|1.02
24001|Biscuit sec nature|Petit brun, Thé, Casse croûte|21|438|7.1|74.9|11.5|25.4|3.3|0.74
24002|Biscuit sec à teneur garantie en vitamines|Biscuits complets au germe de blé Céréal, Goûters aux écorces confites Céréal|21|457|9.6|72.3|14.2|23.3|0.8|0.16
24003|Biscuit sec à teneur garantie en vitamines et minéraux|Biscuits sésame Gerblé, Goûters aux pépites de chocolat Céréal, Goûters fondants myrtilles Céréal|21|472|10.8|61.1|19.8|22.1|3.5|0.44
24004|Biscuit sec aux fruits, hyposodé ou à teneur réduite en sel|Biscuit sec aux fruits, allégé en sel|21|448|8.9|64|16|17.9|5.4|0.02
24006|Biscuit sec au soja, enrichi en vitamines et minéraux|Biscuits soja figue Gerblé|21|444|10.9|60.3|16.1|20.3|6.6|0.71
24008|Biscuit sec fourré aux fruits, allégé en matière grasse||21|391|4.7|75.3|7.2|39.9|3|0.58
24009|Spéculoos|Lotus biscoff, Bastogne|21|476|5.6|71.2|18.1|32.5|3|0.92
24010|Biscuit sec, avec matière grasse végétale|Petit brun, Thé|21|436|7.2|74|11.7|23.4|3.1|0.75
24011|Biscuit sec, assortiment|Petits fours secsn, Calèche Delacre, Tea time Delacre|21|515|6.4|61.4|26.4|39.4|2.9|0.46
24012|Biscuit sec au chocolat, sans sucres ajoutés, avec édulcorants, enrichi en vitamines|Batonnet chocolat au lait sans sucres ajoutés Gerblé, biscuit choco fondant Gerblé, biscuit nappé chocolat au lait sans sucres ajouté Gerblé|21|448|6.8|64.6|21.8|1.7|3.7|0.57
24013|Biscuit sec, sans sucres ajoutés, avec édulcorant|Sablés sans sucres Gerblé, Petit nature sans sucres Gayelord Hauser|21|429|6.2|72.1|15.7|0.1|3.9|0.79
24014|Biscuit sec avec tablette de chocolat et fourrage au lait|Petit écolier tendre cœur au lait|21|512|6.8|62.3|25.6|35.6|2.7|0.45
24015|Biscuit sec petit beurre|Petit Lu|21|450|7.8|73.4|13.3|22|2.5|1.04
24016|Biscuit sec avec tablette de chocolat|Deli choc|21|485|5.6|68.8|20|40.8|3.5|0.35
24017|Biscuit sec petit beurre au chocolat (tablette ou pépites)|Petit écolier|21|496|6.9|63.8|22.8|35.4|4|0.59
24018|Biscuit sec sans gluten, petit beurre||21|460|3.8|79.3|14|21|0.9|1.1
24019|Biscuit sec sans gluten, au chocolat||21|504|5|64|24.7|27.5|3|0.5
24020|Biscuit sec aux céréales complètes||21|462|7.8|63|18.4|19.5|6.6|0.37
24021|Biscuit sec petit beurre au blé complet||21|439|9.2|66.6|13.4|18.8|7.2|0.37
24028|Biscuit sec au sésame, non enrichi||21|496|9.2|60|23.3|21|4.8|0.55
24029|Biscuit sec au sésame, enrichi en vitamines et minéraux|Biscuit sésame gerblé|21|485|11.5|60|21|18.5|4.9|0.68
24031|Biscuit sec sans chocolat, allégé en matière grasse|Tuile allégée en matière grasse|21|388|6|71|6|35|13|0.34
24034|Biscuit sec pour petit déjeuner, sans chocolat, non enrichi||21|452|7.8|65.8|16.3|21|5.5|1.19
24035|Biscuit sec pour petit déjeuner, allégé en sucres|Lu prince petit déjeuner allégé en sucres|21|444|7.8|66.2|15|19.5|6.7|0.69
24036|Biscuit sec au chocolat, non enrichi|Finger, Chokini, pick up|21|507|7.8|59.5|25.6|44.2|3.9|0.39
24037|Biscuit sec fourré à la pâte ou purée de fruits (ex : figue)|Figolu|21|421|4.9|71.6|12.3|27.2|2|0.38
24038|Biscuit sec, sablé, nappé de chocolat|Pépito, Granola, Choco moo, Dinosaurus, Sprits chocolat|21|495|6.6|63.5|22.9|27.7|4.1|0.74
24040|Biscuit sec pour petit déjeuner, au chocolat, non enrichi|Biscuit petit déjeuner au chocolat|21|447|8.1|62.9|16.4|27.3|7.6|0.86
24041|Biscuit sec pour petit déjeuner, tous parfums, enrichi en vitamines et minéraux|Belvita|21|454|7.1|67.3|16.1|27.2|5.8|0.53
24042|Biscuit sec au chocolat, enrichi en vitamines et minéraux|Gerblé|21|461|9|61.9|18.3|20.1|6.5|0.6
24048|Biscuit sec, sablé, galette ou palet, autre que pur beurre|Sprits|21|495|5.7|64.5|23.1|25.8|3.3|0.72
24049|Biscuit sec, sablé, galette ou palet, au beurre|St Michel Roudor|21|481|6.8|66.8|20|22.2|3.2|0.96
24050|Biscuit sec, sablé, galette ou palet, au beurre, au chocolat|Roudor chocolat|21|499|6.3|63.5|23.7|33.6|3.1|0.5
24051|Biscuit (génoise), nappé de chocolat, type barquette||21|489|7.4|59.5|23.9|42.4|3.1|0.31
24052|Biscuit sec (tartelette), nappé au chocolat, préemballé||21|504|6.6|59.7|25.6|31.5|3.7|0.51
24054|Biscuit sec, sablé, galette ou palet, aux fruits|Sablé ou galette aux pommes|21|482|5.8|66.3|21|30.9|2.4|0.56
24056|Florentin (biscuit sec au chocolat et aux amandes)||21|514|9.3|50.7|28.7|44.1|7.6|0.13
24057|Biscuit sec, sablé, fourré aux fruits type lunette de Romans|Lunette de romans|21|449|6.1|69.2|16|31.9|2|0.2
24061|Biscuit meringué fourré (chocolat, noisette, noix de coco…), nappé ou sur base de chocolat||21|540|7.7|54.5|31.5|45.9|4|0.24
24070|Biscuit sec à la noix de coco|Sablé à la noix de coco|21|493|6.3|65.4|22.1|25.3|3.5|0.71
24071|Sablé pâtissier, artisanal||21|484|8.4|59.4|22.9|22|3.3|0.41
24224|Biscuit au chocolat fourré ("sandwiché") parfum vanille, rond, noir et blanc|Oreo|21|480|5.1|69.2|19.6|35.7|3.2|0.65
24225|Goûter sec fourré ("sandwiché") parfum lait ou vanille|BN Prince lait ou vanille|21|478|5|70|19|31.3|3.6|0.44
24230|Goûter sec fourré ("sandwiché") parfum chocolat, au blé complet|BN Prince chocolat au blé complet|21|465|5.9|69.3|17.2|31.9|4.8|0.54
24231|Goûter sec fourré ("sandwiché") parfum chocolat|BN Prince chocolat|21|471|6.3|67.5|18.5|29.2|4.7|0.46
24240|Goûter sec fourré ("sandwiché") parfum fruits|BN Prince fruits|21|407|5.1|73.6|9.4|30.3|3.7|0.52
24300|Gaufrette (éventail, cigarette…), sans fourrage|Gaufrette ou éventail nature|21|437|6.5|80|9.7|34.6|2|0.48
24311|Gaufrette fourrée et/ou enrobée de chocolat|Schoks|21|534|6.6|56.6|30.5|37.8|3.5|0.25
24312|Gaufrette fourrée, aux fruits à coque (noisette, amande, praliné, etc.), avec ou sans chocolat|Duplo, Résille d’or, Quadro|21|562|9|49|36.1|34|2.5|0.26
24313|Gaufrette, fourrée vanille|Gaufrette vanille|21|538|5.8|60.1|30.1|32.9|1.6|0.36
24320|Gaufrette fourrée, aux fruits|Paille d’or|21|355|4.1|81|0.8|46.6|2.7|0.15
24370|Crêpe dentelle nature|Gavotte nature|21|467|6.4|73.1|16.2|36.6|1.7|0.65
24371|Crêpe dentelle, nappée de chocolat|Gavotte chocolat|21|498|5.8|67.4|22.1|43.2|3.5|0.57
24430|Biscuit sec aux œufs à la cuillère (cuiller) ou boudoir||21|366|7.8|74.5|3.4|48.8|2.9|0.3
24441|Biscuit sec, type langue de chat ou cigarette russe||21|475|5.3|72.7|17.8|39.7|1.6|0.49
24520|Meringue||21|396|4.8|93.2|0.5|87.6|0.1|0.23
24614|Biscuit sec croquant aux amandes (ex. canistrelli)|Biscuit amande|21|454|9|68.2|15.4|37.6|3.2|0.27
24615|Biscuit sec fin ou tuile, aux amandes|Croquant aux amandes|21|471|7.8|68|18.1|49.1|2.1|0.21
24616|Biscuit sec fin ou tuile, saveur citron ou orange|Tuile aux fruits|21|419|6.4|69.7|9.7|31.6|13.6|0.55
24630|Madeleine, pur beurre, préemballée||90|453|5.9|52.4|24.1|27.3|1.3|0.92
24631|Madeleine au chocolat (nappage, pépites ou fourrage…), préemballée|Madeleine chocolat|90|447|5.5|53.7|22.7|28.5|2|0.83
24632|Madeleine ordinaire, préemballée||90|441|5.5|55.3|21.6|28.4|1.4|0.83
24654|Biscuit sec ou galette à l’avoine, nappée de chocolat|Galette suédoise chocolat|21|509|5.7|61.3|26|39.6|3.6|0.59
24655|Biscuit sec ou galette à l’avoine|Galette suédoise|21|491|5.6|63.9|22.9|34.6|3.4|0.74
24656|Cookie aux cranberries et au chocolat blanc, préemballé||21|488|4.8|65.9|22.4|41|2.1|1.2
24657|Biscuit sec, type batonnet, stick, vrille ou torsade, nappé de chocolat|Mikado, Fingers|21|510|6.9|63.1|25.1|34.6|2.4|0.42
24658|Biscuit sec feuilleté, type palmier ou autres, nappé de chocolat||21|532|5.9|59.7|29.4|30.3|2.3|1.02
24659|Biscuit sec feuilleté, type palmier ou autres, préemballé|Palmito|21|528|6.1|56.8|30|18.8|3.4|1.15
24660|Biscuit sec feuilleté, type palmier ou autres, artisanal||21|499|5.9|47.8|30.4|21.8|5.3|1.16
24663|Tarte aux poires amandine|Tarte poire amande, tarte poire bourdaloue|90|310|4.9|37.7|14.9|21.2|2.3|0.14
24664|Gâteau aux amandes type financier, préemballé||90|447|8.3|44.3|25.7|34.6|2.3|0.32
24666|Mille-feuille|Millefeuille|90|292|3.9|43.7|11.3|21.1|0.2|0.42
24674|Gâteau moelleux sans gluten (cake, madeleine…), préemballé||90|443|4.7|50.7|24.2|24.3|1.6|0.74
24675|Gâteau moelleux sans gluten (cake, brownie…), au chocolat, préemballé||90|434|5.4|49.6|24.4|28.9|2.2|0.53
24676|Cookie au chocolat et aux fruits à coque (noisettes, amandes, noix de pécan…), préemballé|Cookie chocolat graines|21|507|6.8|57|27.1|30.5|4|0.77
24678|Biscuit (génoise), nappé aux fruits, type barquette|Barquette fraise abricot|21|341|4.4|74.4|2.1|51.1|2.8|0.12
24679|Biscuit sec (tartelette), nappé aux fruits, préemballé|Tartelette fraise abricot|21|424|4.6|71.3|13|34.5|1.9|0.43
24680|Biscuit moelleux fourré à l’orange et enrobé de sucre glace|Chamonix|21|359|4.1|80|2.1|47|1.7|0.01
24684|Cookie au chocolat, préemballé|Cookie aux pépites de chocolat|21|493|6.4|61|23.8|31.4|4.3|0.86
24685|Cône ou cornet classique, pour glace||21|401|7.5|80.4|5|25.6|2|0.54
24686|Biscuit (génoise), fourré aux fruits (ex : orange, cerise…), nappé de chocolat|Pims, Pim’s|21|395|3.9|66.6|11.7|45.2|3.2|0.31
24687|Cookie aux pépites de chocolat et à la noix de coco, préemballé||21|519|5.9|54.5|29.8|28.3|4.8|0.83
24689|Biscuit pour bébé|Biscuit infantile|64|439|7.5|73.3|12.3|24.8|2.4|0.36
24998|Poisson blanc en sauce, préemballé (aliment moyen)||38|147|13.2|4.7|8.1|1.6|1.1|1.12
24999|Dessert (aliment moyen)|Dessert|107|255|4.4|32.9|11.3|21.3|1.7|0.33
25001|Blanquette de veau, préemballée|Blanquette de veau|6|113|15.4|3.1|4|0.3|0.8|0.74
25002|Cassoulet, appertisé|Cassoulet|108|129|8.1|9.4|5.8|1.1|3.5|0.97
25003|Choucroute garnie, préemballée|Choucroute garnie|108|109|5.1|2.8|8.1|0.7|2.7|1.39
25009|Hachis parmentier à la viande, préemballé|Hachis Parmentier|109|138|6|9.4|8.2|1.5|1.4|0.83
25010|Petit salé ou saucisse aux lentilles, préemballé|Petit salé ou saucisse aux lentilles|108|118|8.2|8.9|4.9|1.5|2.8|0.98
25013|Pot-au-feu, préemballé|Pot-au-feu|108|78|10.9|3.2|2|1.5|1.5|0.32
25018|Ratatouille cuisinée, préemballée|Ratatouille cuisinée|28|57|1.2|5|3.1|3.9|2|0.94
25019|Ravioli au bœuf, sauce tomate, appertisé|Ravioli à la viande, sauce tomate conserve|34|95|4.2|12.5|2.8|2.2|1.4|0.96
25020|Soufflé au fromage||11|185|10.9|4.8|13.4|2.1|1.1|0.95
25026|Épinard à la crème, préemballé|Épinards à la crème|28|57|2.5|4.1|2.9|1.2|1.9|0.72
25029|Couscous au mouton||109|149|8.3|12.2|7.2|1.4|1.3|0.81
25031|Paëlla, préemballée|Paëlla|110|148|7.9|17.1|4.9|1.2|1.9|0.87
25033|Bœuf bourguignon, préemballé|Bœuf bourguignon|6|84|10.3|4.2|2.6|2|1.5|0.88
25037|Gratin ou cassolette de poisson et / ou fruits de mer, préemballé, cru|Gratin ou cassolette de poisson et / ou fruits de mer, à cuire|38|105|6.1|8.4|5.1|2.5|0.5|0.82
25038|Gratin ou cassolette de poisson et / ou fruits de mer, préemballé, cuit|Gratin ou cassolette de poisson|38|117|6.7|5.3|7.5|1.6|0.7|0.92
25043|Couscous à la viande ou au poulet, allégé en matière grasse, préemballé,|Couscous à la viande ou au poulet, allégé|109|91|5.9|11.5|1.9|2.1|2|0.7
25052|Gratin d’aubergine, préemballé|Gratin d’aubergine|28|105|1.5|5.5|8|3.5|2.5|0.43
25056|Gratin dauphinois, préemballé|Gratin dauphinois|28|113|3.4|14.5|4.2|2.1|1.5|0.81
25057|Poêlée de pommes de terre préfrites, lardons ou poulet, et autres, sans légumes verts, préemballée|Poêlée de pommes de terre préfrites, lardons ou poulet|109|171|3.2|17|9.6|1.7|2.1|0.6
25058|Canard en sauce (poivre vert, chasseur, etc.), préemballé|Canard en sauce (poivre vert, chasseur, etc.)|6|145|9.6|10.2|7.3||0|
25063|Lapin à la moutarde, préemballé|Lapin à la moutarde|6|108|14.9|0.5|5|0.5|0.8|1.2
25065|Bœuf aux carottes, préemballé|Bœuf aux carottes|108|95|13.2|2.9|3.1||1.1|0.58
25071|Potée auvergnate (chou et porc)||108|115|7.3|4.8|6.9|1.2|2.1|0.72
25073|Endive au jambon, préemballée|Endive au jambon|28|109|7.4|4.7|6.3|2|1.5|0.65
25077|Saumon sauce à l’oseille, préemballé|Saumon à l’oseille|38|157|9.5|8.2|9.5|0.5|0.5|0.59
25081|Lasagnes ou canellonis à la viande (bolognaise), préemballés|Lasagnes à la bolognaise|34|134|6.3|13.5|5.7|2.8|1.9|0.97
25085|Pâtes à la bolognaise (spaghetti, tagliatelles…), préemballées|Pâtes à la bolognaise (spaghetti, tagliatelles…)|34|116|5.3|13.6|4.1|2.6|1.9|0.83
25086|Poisson blanc à la bordelaise (chapelure, huile…), préemballé|Poisson à la bordelaise|38|176|14.8|5.3|10.4|1.2|1|1.28
25088|Riz cantonais, préemballé|Riz cantonais|34|164|5.5|23.6|4.9|1.3|1.7|0.86
25089|Cordon bleu de volaille, préemballé|Cordon bleu de volaille|6|226|14|14.6|12.2|2.2|0.8|1.73
25098|Cassoulet au porc, appertisé|Cassoulet au porc|108|132|8.3|8.6|6.3|1.8|4|1.1
25099|Cassoulet au canard ou oie, appertisé|Cassoulet au canard ou oie|108|161|10.5|10.1|7.9|1.1|3.9|1.05
25101|Gratin de chou-fleur, préemballé|Gratin de chou-fleur|28|86|3|3.3|6.5|0.9|1.3|1.07
25103|Tomate farcie, préemballée|Tomate farcie|108|127|6|3|9.7|1.4|2.1|0.7
25106|Chou farci, préemballé|Chou farci|108|95|5.3|2|6.6|2|3.1|0.87
25107|Couscous au poisson||110|105|7.5|14.2|1.6|1.7|1.7|0.84
25108|Samossa ou samoussa ou brick garni, préemballé, cuit|Samossas ou Samoussas|23|230|9.3|16.5|13.7|2.5|1.8|1.26
25110|Ravioli chinois à la vapeur à la crevette, cuit|Ravioli chinois à la vapeur à la crevette|34|172|5.5|23.2|5.5|1.1|3.6|0.96
25111|Chili con carne, préemballé|Chili con carne|108|118|7.1|13|3.4|2.6|3.6|0.93
25121|Coq au vin||6|133|13|4|7|1|1|0.75
25122|Gratin de pâtes au jambon, préemballé|Gratin de pâtes|34|179|7.1|16.4|9.2|2.2|1|0.85
25123|Moussaka, préemballée|Moussaka|108|147|5.8|5.2|10.8|3|2.8|0.97
25124|Navarin d’agneau aux légumes||108|135|9.7|3.9|8.6|1.3|1.5|0.42
25125|Paupiette de veau||6|181|14.6|4.7|11.3|2.4|0.7|1.03
25126|Paupiette de volaille||6|163|17.4|8.8|6.2||1.2|0.84
25127|Couscous royal (avec plusieurs viandes), préemballé|Couscous royal|109|132|7.7|14|4.5|1.6|2.1|0.88
25128|Poisson blanc à la provençale ou niçoise (sauce tomate), préemballé|Poisson blanc à la provençale ou niçoise|38|73|9.3|3.1|2.3|2.5|1.5|0.7
25131|Lasagnes ou cannellonis aux légumes, préemballées, cuits|Lasagnes aux légumes|34|120|4.4|10.1|5.9|3.7|2.2|0.6
25135|Pâtes à la carbonara (spaghetti, tagliatelles…), préemballées|Pâtes à la carbonara (spaghetti, tagliatelles…)|34|161|5.9|14.2|8.7|1.8|1.2|0.86
25137|Tartiflette (pommes de terre, reblochon, lardons…), préemballée|Tartiflette|11|161|6|13.5|8.9|1.2|0.8|0.75
25138|Couscous au poulet||109|130|7.5|15.6|3.9|2.9|1.5|0.79
25139|Lasagnes ou cannellonis au poisson, préemballées|Lasagnes saumon|34|148|7.3|13|7.1|2|1.7|1.02
25140|Poisson blanc à la florentine (sauce aux épinards), préemballé|Poisson à la florentine|38|96|12|2|4|2|2|0.58
25141|Poisson blanc à la marinière (sauce aux oignons, vin blanc, moules), préemballé|Poisson à la marinière|38|80|11.5|2.2|2.8||0|
25142|Poisson blanc à la sauce moutarde, préemballé|Poisson à la sauce moutarde|38|91|9.2|5.4|3.6||0|
25143|Poisson blanc à la parisienne (sauce aux champignons), préemballé|Poisson blanc à la parisienne|38|82|9|3|3.5|1.5|1|0.58
25145|Poisson blanc à l’estragon, préemballé|Poissonà l’estragon|38|77|8.8|4.2|2.8||0|
25146|Poisson blanc sauce oseille, préemballé|Poisson sauce oseille|38|111|11.8|3|5.5|2|1|0.88
25149|Pâtes fraîches farcies (ex : raviolis, tortellinis, ravioles du Dauphiné), au fromage, préemballées, cuites|Raviolis au fromage, ravioles|34|226|10|26.8|8.3|4.4|1.9|0.79
25150|Couscous de légumes, préemballé|Couscous de légumes|34|108|4.3|16.4|2.2|2.5|2.2|0.73
25151|Feuilleté ou friand au poisson et/ou fruits de mer, préemballé, à cuire|Feuilleté au poisson et / ou fruits de mer|23|260|6.5|27.9|13|4.3|2.9|1.02
25152|Couscous à la viande, préemballé|Couscous à la viande|109|128|7.6|12.5|4.7|2|2.5|0.78
25154|Gratin de poisson et purée ou brandade aux pommes de terre ou parmentier de poisson, préemballé|Brandade|110|117|6.4|8.6|6.2|1.6|1.1|0.81
25155|Pâtes fraîches farcies (ex : raviolis, tortellinis), au fromage et aux légumes, préemballées, cuites|Raviolis fromage légumes|34|219|7.9|27.8|7.5|3.5|3.4|1.05
25157|Pâtes fraîches farcies (ex : raviolis, tortellinis), au bœuf (ex : bolognaise), préemballées, crues|Raviolis à la viande (ex : bolognaise), crues|34|265|11.4|40.3|5.8|3.9|3.1|1.28
25158|Pâtes fraîches farcies (ex : raviolis, tortellinis), au bœuf (ex : bolognaise), préemballées, cuites|Raviolis à la viande (ex : bolognaise)|34|174|6.9|25.1|4.7|1|2.1|0.52
25159|Tajine de mouton, préemballé|Tajine de mouton ou d’agneau|108|131|12.8|4.5|6.8|2.4|0.5|0.99
25162|Gratin de légumes, préemballé|Gratin de légumes|28|106|3.4|6.9|6.7|3.4|1.7|0.57
25163|Boulettes au bœuf, cuites|Bœuf, boulettes|6|217|18.5|5.7|13.3|2|0.6|1.13
25164|Osso buco de veau à la milanaise (jarret de porc , légumes, vin blanc)|Osso buco|108|102|12.5|3.5|4.1|1.1|0.6|1.47
25169|Spécialité chinoise type bouchée à la vapeur, préemballée, cuite|Ravioli ou bouchée vapeur|23|149|5.9|28|1.4|3.9|0.2|1.26
25172|Viande en sauce (aliment moyen)|Viande en sauce|6|109|11.7|4.2|4.7|1.9|1.2|0.92
25173|Escalope panée, viennoise ou milanaise, veau, cuite|Veau, escalope panée|6|271|22.9|12.6|14.1|0.5|0.9|0.98
25174|Poulet au curry et au lait de coco, préemballé|Poulet au curry et au lait de coco|6|125|10.6|4.1|6.9|1.9|1.1|1.07
25175|Meloukhia, plat à base de bœuf et corète, fait maison|Meloukhia, plat à base de bœuf et corete|108|189|10.6|1.2|14.7|1.2|4.7|0.93
25181|Pâtes fraîches farcies (ex : raviolis, tortellinis, ravioles du Dauphiné), au fromage, préemballées, crues|Raviolis au fromage, ravioles, cru|34|268|11.3|37.3|7.7|3.8|2.2|1.13
25182|Pâtes fraîches farcies (ex : raviolis, tortellinis), au fromage et aux légumes, préemballées, crues|Raviolis au fromage et aux légumes, crues|34|262|10|41.4|5.7|3.5|2.9|1.07
25183|Nouilles aux crevettes, préemballées, sautées/poêlées|Nouilles sautées/poêlées aux crevettes|34|104|4.9|12.6|3.4|1.7|1.6|0.84
25186|Boulettes au porc et au bœuf (à la suédoise), préemballées, crues|Boulettes au porc et au bœuf (à la suédoise)|6|254|17.4|4.8|18.2|1.5|0.8|1.05
25187|Risotto, aux légumes, préemballé|Risotto, aux légumes|34|120|2.7|18.4|3.8|0.8|0.2|0.76
25188|Risotto, aux fruits de mer, préemballé|Risotto, aux fruits de mer|34|130|5.5|12.5|6.1|2|1.1|0.85
25189|Risotto, aux fromages, préemballé|Risotto, aux fromages|34|195|5.7|30.9|5.2|0.6|0.7|0.82
25190|Poulet basquaise, préemballé|Poulet basquaise|108|107|9.3|2.5|6.4|2|1.3|0.89
25192|Ravioli aux légumes, à la sauce tomate, appertisés|Raviolis aux légumes, sauce tomate conserve|34|91|2.9|13.5|2.5|2.8|1.7|0.76
25193|Pâtes fraîches farcies (ex : raviolis, tortellinis), aux légumes, préemballées, cuites|Raviolis aux légumes|34|156|5.2|20.9|4.9|1.9|3.7|0.49
25194|Boulettes au bœuf et à l’agneau (type kefta), préemballées, crues|Boulettes au bœuf et à l’agneau (type kefta)|6|220|14.9|9.7|13.3|5|0.8|1.08
25195|Parmentier de canard, préemballé, à cuire|Parmentier de canard|109|146|6.8|8.5|9.1|2|1.6|0.81
25196|Riste d’aubergines (aubergines, tomates, oignons), préemballée|Riste d’aubergines|28|145|1.1|10.6|10.4|5.2|2.6|1.19
25198|Pâtes en sauce aux fromages (spaghetti, tagliatelles…), préemballées|Pâtes en sauce aux fromages (spaghetti, tagliatelles…)|34|163|7.2|15.9|7.4|5.8|1.9|0.8
25199|Palet ou galette de légumes, préfrit, surgelé|Palet ou galette de légumes, surgelé|28|101|2.3|8.7|5.7|3|3|0.76
25200|Palette à la diable, préemballée|Palette à la diable|6|102|13|1|4.5|1|2.5|2.29
25201|Langue de bœuf sauce madère, préemballée|Langue de bœuf sauce madère|6|180|9.5|4.5|13.5|2.5|1|1.08
25203|Pâtes fraîches farcies (ex : raviolis, tortellinis), aux légumes, préemballées, crues|Raviolis aux légumes, crues|34|255|9.4|41.4|5.1|3.1|3|0.81
25204|Tajine de poulet, préemballé|Tajine de poulet|108|127|7.5|14.4|3.7|6.8|3|1.17
25205|Chop suey (porc ou poulet, légumes), préemballé|Chop suey (porc ou poulet)|108|78|5|7.8|3||0|
25207|Porc au caramel, préemballé|Porc au caramel|6|136|10|11.4|5.4|7.9|0.7|1.34
25208|Palet ou galette de légumes, préfrit, surgelé, cuit|Palet ou galette de légumes|28|105|3.3|8.4|5.7|3|2.6|0.75
25210|Saumon farci, préemballé|Saumon farci|38|227|18.8|0.4|16.2|0.4|2.4|0.65
25211|Boulettes au bœuf, à la sauce tomate, préemballées|Boulettes au bœuf, à la sauce tomate|6|117|9|5.5|6.5||0|
25213|Paupiette de veau, préemballée, rôtie/cuite au four|Paupiette de veau|6|276|22|0.5|20.5|0.3|0.9|1.07
25216|Pâtes fraîches farcies (ex : raviolis, tortellinis), cuites (aliment moyen)|Ravioli|34|198|8|25.6|6.5|2.8|2.5|0.7
25217|Feuille de vigne farcie au riz ou dolmas, égouttée, préemballée|Feuille de vigne|34|150|2.5|18.6|6.5|0.8|2.6|1.34
25219|Lasagnes ou cannellonis aux légumes et au fromage de chèvre, préemballés, cuits|Lasagnes chèvre épinards|34|179|7|14|10.2|2.3|1.4|0.85
25220|Choucroute cuisinée aux lardons, sans garniture, égouttée, cuite|Choucroute|28|76|1.4|0.1|6.6|0.1|4.5|1.26
25221|Boulettes au bœuf et à l’agneau (type kefta), préemballées, cuites||6|235|15.7|7.5|15.7|1.2|0|1.03
25222|Boulettes au porc et au bœuf (à la suédoise), préemballées, cuites||6|258|14.4|7.7|18.6|0.8|0|1.51
25223|Bouchées ou émincé végétal au soja et blé (convient aux véganes ou végétaliens), préemballé|escalope végétarien|100|157|19.5|6.8|3.7|2.6|4.9|1.68
25224|Bouchées ou émincé au soja et blé (ne convient pas aux véganes ou végétaliens), préemballé|Escalope végétale bouchée grillée végétarien|100|185|17.6|8.2|7|2.1|5.2|1.24
25225|Nuggets ou croquette panée de blé (sans soja), préemballé|végétarien oignon|100|284|12.6|22.4|14.9|1.3|2.5|0.67
25226|Nuggets ou croquette panée de soja et blé (ne convient pas aux véganes ou végétaliens), préemballé|végétarien|100|253|14.1|18.5|12.6|3.2|4.2|1.18
25227|Nuggets ou croquette panée de soja et blé (convient aux véganes ou végétaliens), préemballé|végétarien|100|251|15.5|19.7|10.9|1.8|5.4|1.39
25228|Pané soja et blé (ne convient pas aux véganes ou végétaliens)||100|260|14.4|16.8|13.9|1.3|4.4|1.03
25229|Bâtonnet pané soja et blé (convient aux véganes ou végétaliens), préemballée|Escalope végétale fingers végétarien|100|245|16.9|18.8|10|0|5.4|1.13
25230|Pané soja, blé et fromage, type cordon bleu, préemballé|pavé gourmand croque végétarien|100|247|15.2|15.1|13.1|2|3.3|1.5
25231|Ravioli au tofu, à la sauce tomate, préemballés|ravioli veggie tofu tomate végétarien|100|92|3.1|12.5|2.7|3.1|2.1|0.81
25232|Saucisse végétale au blé ou seitan, préemballé|végé saucisse végétarien|4|250|27.1|7.5|10.5|1.7|4.6|1.82
25233|Galette de céréales au fromage (sans soja), préemballée|végétarien raclette emmental gruyère grinioc chèvre brebis comté|100|241|7|27.8|10.3|2.9|4.3|1
25234|Galette de céréales aux légumes (sans soja), préemballée|végétarien riz quinoa épeautre millet boulgour céréalière|100|211|5.3|28|7.6|3.7|4.4|1.03
25238|Gratin de légumes, fait maison|Gratin de légumes|28|107|3.1|3.6|8.5|1.9|1.7|0.5
25242|Paëlla (poulet fruit de mer, chorizo, colin), fait maison|Paëlla|110|135|6.4|22|2.2|1|0.8|1.28
25243|Nouilles asiatiques instantanées, aromatisées, cuites|banzai, cup noodle, yam-yam|34|164|3.8|21.1|6.9||1|0.23
25396|Feuilleté ou friand jambon fromage, préemballé|Feuilleté ou Friand au fromage|23|278|8.5|22.7|16.7|3.6|1.9|1.29
25398|Feuilleté ou friand au fromage, préemballé, à cuire|Feuilleté ou Friand au fromage|23|283|6.1|26.2|16.9|2.9|1.2|1.05
25399|Feuilleté ou friand aux escargots, préemballé|Feuilleté aux escargots|23|321|6.7|23.1|22.1|1.1|1.7|1.17
25401|Feuilleté ou friand au fromage, préemballé, cuit|Feuilleté ou Friand au fromage|23|302|8.2|28.1|17.1|3.9|1.3|1.58
25402|Feuilleté ou friand à la viande, préemballé|Feuilleté ou Friand à la viande|23|354|9.6|27.3|22.6|1.2|1.6|1.55
25403|Hot-dog, préemballé|Hot-dog|22|278|10.9|26.3|13.8|5.2|1.6|1.69
25404|Pizza au fromage ou pizza margherita, préemballée|Pizza au fromage ou Pizza margherita|111|224|8.6|29.6|7.4|3.4|2.3|1.14
25405|Quiche lorraine, préemballée|Quiche lorraine|111|269|8.4|21.5|16.4|2|1.4|1.01
25409|Crêpe ou galette béchamel et jambon, préemballée|Crêpe ou Galette fourrée béchamel jambon|111|199|7.5|24.3|8|2.5|0|1.43
25410|Crêpe ou galette béchamel, jambon et fromage, préemballée|Crêpe ou Galette fourrée béchamel jambon fromage|111|179|9.8|16.3|7.9|1|1.8|1.13
25411|Crêpe ou galette béchamel et champignon, préemballée, surgelée|Crêpe ou Galette fourrée béchamel champignon|111|144|4.5|20|5|3|0.5|0.81
25412|Bouchée à la reine, à la viande/volaille/quenelle||23|296|6.1|24.5|18.9|2.6|1.6|1.27
25413|Hamburger, de restauration rapide|Hamburger|22|251|13.3|29.5|8.4|6|1.8|1.23
25414|Cheeseburger, de restauration rapide|Cheeseburger|22|290|13.7|22.3|15.8|3.9|1.4|1.23
25415|Double cheeseburger, de restauration rapide|Double cheeseburger|22|290|15.5|19.4|16.7|1.3|0.5|1.15
25416|Burger au poisson, de restauration rapide|Mc Fish Filet-o-fish Fish burger|22|263|12.2|26.7|11.5|3.9|1.5|1.1
25417|Tarte aux légumes, préemballée|Tarte aux légumes|111|216|5|21.8|11.7|3.2|1.7|0.98
25418|Croissant au jambon fromage, fait maison|Croissant au jambon|23|264|7.9|24.8|14.6|2.6|1|1.1
25419|Rouleau de printemps||23|103|4.6|16.6|1.8|3.6|1.2|0.29
25428|Sandwich grec ou kebab, pita, crudités|Kebab|22|232|15.2|17|10.9|1.1|2.3|1.23
25429|Sandwich grec ou kebab, baguette, crudités|Kebab, baguette|22|272|15|29.9|9.8|3.3|2|1.13
25431|Sandwich baguette, thon crudités mayonnaise, fait maison|Sandwich thon, crudités, mayonnaise|22|275|10.3|32.1|11.3|1.4|1.8|1.28
25433|Accra de poisson, préemballé|Accra de poisson|25|275|12.4|15.1|17.6|2.5|3|1.24
25434|Sandwich panini, jambon cru mozzarella, tomates|Panini, jambon cru, mozzarella, tomates|22|237|14.2|25.7|8.3||1.4|1.24
25435|Pizza jambon fromage, préemballée|Pizza jambon fromage|111|228|10.7|26.2|8.5|3.7|1.9|1.33
25437|Gougère||11|399|16.2|22.7|26.6|0.6|1.9|1.13
25438|Samoussa ou samossa ou brick garni, fait maison, cuit|Brick garni (garniture : crevettes, légumes, volaille, viande, poisson, etc.)|23|187|12.2|8.5|11.5|0.7|0.6|1.41
25444|Tarte au fromage, préemballée|Tarte au fromage|111|271|9.4|20|16.7|1.6|1.6|0.86
25454|Tarte à la provençale, préemballée|Tarte à la provençale|111|224|5.3|21.8|12.5|4|1.8|1.17
25456|Sushi ou maki aux produits de la mer|Sushi ou Maki|110|171|6.7|26.9|3.7|4.9|0.9|0.55
25457|Pizza à la viande, type bolognaise, préemballée|Pizza bolognaise|111|214|9.7|27|7|3.4|2.1|1.06
25459|Burritos au bœuf|Burritos|111|170|8|14.3|8.5|1.9|1.9|0.75
25460|Fajita au poulet, préparé maison avec un kit|Fajitas|111|158|12.7|16|4.5|2.2|1.4|0.89
25462|Pizza au chorizo ou salami, préemballée|Pizza au chorizo ou salami|111|236|9.9|24.7|10.4|3.6|2.1|1.32
25463|Pizza aux fruits de mer, préemballée|Pizza aux fruits de mer|111|215|9.7|25.2|8|4.6|1.8|1.06
25464|Pizza au saumon, préemballée|Pizza au saumon|111|232|9.3|26|9.7|4.2|1.9|1.2
25468|Pizza au chèvre et lardons, préemballée|Pizza au chèvre et lardons|111|253|10.3|26.5|11.5|6.2|1.4|1.3
25472|Pizza aux légumes ou pizza 4 saisons, préemballée|Pizza aux légumes ou Pizza quatre saisons|111|206|7.6|25.1|7.8|4|2.4|1.06
25475|Sandwich baguette, jambon, œuf, crudités, beurre|Sandwich jambon, œuf dur, crudités|22|225|10.1|31.7|6|2.6|1.9|1.45
25476|Sandwich baguette, poulet crudités mayonnaise, fait maison|Sandwich poulet, crudités, mayonnaise|22|263|10.4|34.9|8.5|2.7|2.2|1.3
25477|Pizza champignons fromage, préemballée|Pizza champignons fromage|111|213|8|24.2|8.9|2|1.8|1.13
25478|Pizza aux fromages, préemballée|Pizza quatre fromages|111|269|11.2|30.5|10.7|3.6|2.1|1.2
25485|Sandwich baguette, jambon emmental, préemballé|Sandwich jambon emmental|22|284|12.7|27.9|12.9|2|3|1.54
25488|Sandwich baguette, saumon fumé beurre|Sandwich saumon fumé|22|268|11.5|41.7|5.6|2.7|2.4|1.89
25490|Sandwich baguette, thon maïs crudités, préemballé|Sandwich thon, maïs, crudités|22|193|8.9|23.9|6|2.8|3.9|1.02
25501|Sandwich panini, trois fromages||22|294|17|25|14|0.6||1.6
25502|Burger au poulet, de restauration rapide|Supreme chicken Mc chicken|22|249|12.7|23.8|11|2.9|1.2|1.16
25503|Bouchée à la reine, au poisson et fruits de mer, faite maison|Bouchée à la reine, au poisson et fruits de mer|23|208|6.7|13.7|13.8|2.4|1.1|1.13
25506|Brochette mixte de viande||6|208|19.7|1|13.8|1|0.3|0.61
25508|Feuilleté ou friand jambon fromage, fait maison|Feuilleté ou Friand jambon fromage|23|338|8.8|29.4|20.3|2.9|1.4|1.09
25509|Préparation à base de fromage(s) pour fondue savoyarde, préemballée|Fondue savoyarde|11|237|14.9|3.4|17.1|0.6|0.2|1.28
25510|Gnocchi à la pomme de terre, cuit|Gnocchi à la pomme de terre|33|178|5|34.1|2|1.1|1.8|1.01
25511|Légumes farcis (sauf tomate)|Légumes farcis|108|92|4.7|3.6|6.2|2.5|1.3|0.77
25512|Nuggets ou croquette panée de volaille, préemballé|Nuggets de volaille|6|247|13.1|18|13.2|0.2|1.7|1.2
25513|Pan bagnat||22|205|8|27.8|6.5|3.2|2|1.03
25516|Pizza (aliment moyen)|Pizza|111|234|10|27.4|8.9|3.6|2.1|1.21
25517|Sandwich baguette, jambon beurre, fait maison|Sandwich jambon, beurre|22|285|11.6|35.1|10.5|2.4|1.9|1.78
25518|Sandwich baguette, camembert beurre, fait maison|Sandwich camembert|22|341|11.9|34.8|16.7|2.2|1.9|1.72
25519|Sandwich baguette, pâté cornichons|Sandwich pâté|22|304|10.1|33.5|13.9|2.5|2|1.8
25520|Sandwich baguette, saucisson beurre, fait maison|Sandwich saucisson|22|374|13.7|35.2|19.4|2.2|1.9|2.71
25521|Sandwich baguette, jambon emmental beurre|Sandwich jambon, fromage, beurre|22|298|13.4|30.2|13.2|2.3|2.5|1.6
25522|Sandwich (aliment moyen)|Sandwich|22|280|12.4|30.3|11.7|2|2.1|1.56
25523|Toasts ou canapés salés, garnitures diverses, préemballés|Toasts ou Canapés salés|22|251|9.1|22.4|13.3|5.6|2.8|1.11
25524|Tomate à la provençale, fait maison|Tomate à la provençale|28|76|1.6|6.5|4.3|2.7|2|0.47
25525|Sauce tomate cuisinée pour pizza|Pizza, sauce garniture pour, base|14|42|2|4.7|0.8|4.6|2.8|0.96
25528|Pissaladière, préemballée|Pissaladière|111|265|4.8|26.3|15.1|6.8|2.5|1.26
25529|Tarte à l’oignon, préemballée|Tarte à l’oignon|111|280|7|23.5|17.2|5.6|1.9|0.87
25530|Sandwich baguette, crudités diverses mayonnaise|Sandwich crudités mayonnaise|22|224|6.5|30.6|7.9|2.7|2.2|1.07
25531|Sandwich baguette, dinde crudités mayonnaise|Sandwich dinde, crudités, mayonnaise|22|257|12.4|31.2|8.8|2.3|1.9|1.1
25532|Sandwich baguette, œuf crudités mayonnaise|Sandwich œuf, crudités, mayonnaise|22|249|8.5|31.6|9.5|2.4|1.9|1.13
25533|Sandwich baguette, porc crudités mayonnaise|Sandwich porc, crudités|22|272|12|31.2|10.6|2.4|1.9|1.1
25535|Sandwich baguette, merguez ketchup moutarde|Sandwich merguez|22|289|13.1|32.7|11.4|3|1.8|2.12
25536|Sandwich baguette, salami beurre|Sandwich salami|22|381|12.5|33.9|21.4|2|1.8|2.76
25537|Carpaccio de saumon avec marinade, fait maison|Carpaccio saumon mariné|25|238|16.9|0.2|18.8||0.3|0.58
25538|Carpaccio de bœuf, avec marinade (huile, herbes, fromage), fait maison|Carpaccio bœuf mariné|6|271|15.2|0.6|23|0.5|0.4|1.12
25539|Brochette de poisson||38|127|18|0.9|5.7|0.8|0.3|0.56
25540|Brochette de crevettes||38|140|16.4|1.6|7.4|0.8|0.7|1.92
25541|Brochette d’agneau||6|137|13.2|2.5|7.9|1.6|1.3|0.38
25542|Croque-madame, fait maison|Croque-madame|22|261|13.7|16.1|15.5|1.4|1.1|1.29
25543|Sandwich baguette (aliment moyen)|Sandwich|22|293|11.7|33.2|12.1|2.2|2.1|1.64
25546|Fromage pané au jambon, préemballé|Fromage pané au jambon|11|262|17.4|15.3|14.6|1.5|0.5|2.32
25547|Croque-monsieur, préemballé|Croque-monsieur|22|253|10.6|26.1|11.4|2.8|2|1.58
25548|Pizza jambon fromage champignons ou pizza royale, reine ou regina, préemballée|Pizza jambon fromage champignons ou pizza royale, reine ou regina|111|208|9.5|25.9|6.9|3.4|2.2|1.23
25549|Crêpe ou galette béchamel et fromage, préemballée|Crêpe ou Galette fourrée béchamel fromage|111|150|6.5|17|6|3.1|1|0.95
25550|Flammenkueche ou tarte flambée aux lardons, préemballée|Flammenkueche ou Tarte flambée aux lardons Tarte flambée, Flammekueche, Flammenküche|111|300|8.8|31.8|14.8|4.2|1.7|1.64
25551|Beignet de viande, volaille ou poisson, fait maison, cuit|Beignet de viande, volaille ou poisson|23|238|18.7|10|13.5|0.9|0.4|0.71
25552|Crêpe ou galette béchamel, jambon et fromage et champignon, préemballée|Crêpe ou Galette fourrée béchamel jambon fromage champignon|111|144|6.6|14.7|6.3|2.2|1.1|0.76
25553|Tarte ou tourte aux poireaux, préemballée|Tarte ou Tourte aux poireaux|111|229|5.3|20.9|13.3|2.3|2.1|0.97
25555|Tarte au saumon, préemballée|Tarte au saumon|111|251|8.4|24.2|13.2|2.8|0.9|0.85
25556|Beignet de légumes||28|140|4|12.1|8|4.5|2|0.54
25557|Brick à l’œuf, fait maison, cuit|Brick à l’œuf|23|255|10.4|12.3|18.1|1.6|0.5|1.35
25558|Samossa ou samoussa ou brick au bœuf, fait maison, cuit|Brick au bœuf|23|342|10.4|33.5|17|3.2|6.8|3.76
25559|Brick à la pomme de terre, fait maison, cuit|Brick à la pomme de terre|23|215|3.2|19.6|13.4|1.5|1.7|1
25560|Tourte au riesling (porc, riesling, champignons), préemballée|Tourte au riesling|111|251|10.2|23.7|12.6|2.2|1.2|1.45
25561|Tarte à la tomate, préemballée|Tarte à la tomate|111|225|6|23.4|11.6|4.8|1.6|0.83
25562|Crêpe ou galette complète (œuf, jambon, fromage), préemballée|Crêpe ou Galette complète (œuf, jambon, fromage)|111|219|15.3|15.2|9.8|1.1|4.5|1.12
25564|Tarte aux noix de Saint-Jacques, préemballée|Tarte aux noix de Saint-Jacques|111|222|7.2|21.7|11.5|2.3|1.4|1.06
25565|Yakitori (brochettes japonaises grillées en sauce)|Yakitori|6|172|26|9.3|3.3|6.6|0.6|1.19
25566|Brochette de porc, crue|Brochette de porc|6|131|15.6|2.1|6.5|1.1|1|0.81
25568|Pastilla au poulet, préemballée|Pastilla au poulet|111|218|12.3|14.1|12.2|3.9|1.5|1.5
25570|Pizza aux lardons, oignons et fromage, préemballée|Pizza aux lardons, oignons et fromage|111|236|8.2|28.3|9.6|3.7|1.9|1.21
25571|Falafel ou boulette de pois-chiche et/ou fève, vente à emporter|falafel|28|252|8.2|18.7|14.4|1.4|7.7|1.6
25572|Crêpe ou galette aux noix de Saint-Jacques, préemballée|Crêpe ou Galette aux noix de St Jacques|111|144|6.1|15.5|6.2|2.3|1|1.07
25573|Tarte ou quiche salée (aliment moyen)|Tarte ou quiche salée|111|268|8|24.3|15.1|3|1.6|1.13
25575|Sandwich pain de mie complet, thon crudités, préemballé||22|207|9.5|24.3|7.3|2.8|3.2|1.15
25576|Sandwich pain de mie complet, jambon fromage, préemballé||22|240|11.2|23.8|10.5|3|2.7|1.72
25577|Sandwich pain de mie complet, poulet crudités, préemballé||22|199|8.8|23|7.4|3.1|3.1|1.15
25578|Feuilleté ou friand salé (aliment moyen)|Feuilleté|23|311|8.4|27.5|18.2|2.9|1.6|1.4
25580|Bouchée à la reine, garnie (aliment moyen)|Bouchée à la reine|23|252|6.4|19.1|16.3|2.5|1.4|1.2
25581|Crêpe ou galette béchamel et champignon, préemballée, cuite|Crêpe Galette champignon|111|172|5.5|18.5|7.7|3.2|3.4|0.76
25582|Nem ou pâté impérial, au poulet, préemballé, cuit|Nem poulet|23|197|8.1|20.9|8.1|1.9|3.3|1.19
25583|Nem ou pâté impérial, au porc, préemballé, cuit|Nem porc|23|237|6.9|22.6|12.7|1.9|2.4|1.14
25584|Nem ou pâté impérial, aux crevettes et/ou au crabe, préemballé, cuit|Nem crevette|23|213|7.4|23.7|9.2|2.4|2.7|1.2
25585|Brochette de bœuf, cuite||6|136|21.9|0.3|5.2||1.5|0.86
25586|Brochette de volaille, cuite||6|134|23.1|1.4|4||1.5|0.75
25587|Parmentier de canard, préemballé, cuit|Parmentier de canard|109|168|7|10.5|10.2|1.7|1.2|0.74
25588|Gratin de légumes en sauce blanche type béchamel, préemballé, cuit|Gratin de légumes|28|105|3.6|6.7|6.5|3.2|1|0.64
25589|Boulette végétale au soja et/ou blé, préemballée|végétarien soja veggie|100|211|17.6|8|10.6|3.5|5.5|1.51
25590|Falafel ou boulette de pois-chiche et/ou fève, préemballé|falafel|28|211|7.4|17.7|10.8|3.6|6|0.87
25591|Galette ou pavé aux lentilles, soja et légumes, préemballé|steak escalope végétal végétarien soja lentilles légume croq croc tofu tofou|100|170|9.7|16.7|5.6|2.8|4.8|0.85
25592|Galette ou pavé au blé (seitan) et légumes, préemballé|steak végétal croc seitan végétarien|100|208|12.5|20.8|7.1|4|3.1|1
25593|Galette ou pavé au blé et soja (convient aux véganes ou végétaliens), préemballé|steak escalope végétal végétarien soja blé|100|215|16|8.2|11|1.9|6|1.3
25594|Galette ou pavé au blé et soja (ne convient pas aux véganes ou végétaliens), préemballé|steak escalope végétal végétarien soja blé|100|201|10.2|13.3|10.2|2.6|5.4|1.14
25595|Galette ou pavé au soja et fromage, préemballé|steak escalope végétal végétarien soja fromage croq croc tofu tofou|100|204|16.8|6.1|12|0.8|1.8|1.07
25596|Galette ou pavé au soja et légumes, préemballé|steak escalope végétal végétarien soja légume croq croc tofu tofou|100|175|13.1|8.4|8.1|3.5|5|0.93
25597|Galette ou pavé au soja, fromage et légumes, préemballé|steak escalope végétal végétarien soja fromage légume croq croc tofu tofou|100|180|15.1|7.7|9.1|2|2.8|0.97
25598|Seitan, préemballé|végétarien|48|134|20.6|6.7|2.5|0.8|0.9|1.13
25599|Sandwich pain de mie complet, jambon, préemballé||22|246|10.1|26.3|10.5|3.6|2.7|1.77
25600|Salade de céleri rémoulade, préemballée|Céleri rémoulade|29|114|0.9|3.1|10.2|1.8|2.2|1.17
25601|Salade de thon et légumes, appertisée|Salade de thon et légumes conserve|29|117|9.2|8.1|4.7|3.6|2.7|1.11
25602|Salade composée avec viande ou poisson, appertisée|Salade composée avec viande ou poisson conserve|29|110|8.1|6.4|5.3|1.9|2|0.95
25604|Salade verte, crue, sans assaisonnement|Salade verte|61|14|1|1.5|0.1|0.8|1.3|0.05
25605|Champignons à la grecque, préemballés|Champignon sauce tomate conserve|29|76|2.1|3.5|5.5|2.3|2.4|1.17
25606|Salade de pommes de terre, faite maison|Salade de pommes de terre|29|127|2.7|9.9|8.2||1.3|1.32
25608|Taboulé ou salade de semoule aux légumes, préemballé|Taboulé|29|179|4.9|23.7|6.7|4.9|2.5|1
25609|Salade de pomme de terre à la piémontaise, préemballée||29|130|4.5|8.9|8.3|1.2|0.2|1.08
25610|Salade de museau de bœuf, avec sauce, préemballée|Museau de bœuf en vinaigrette|29|118|11.7|0.8|7.6|0.6|0|2.04
25614|Salade de riz, appertisée|Salade de riz conserve|29|127|5.1|16.1|4.3|1|1.7|1.1
25615|Salade de pâtes au fromage et légumes, avec sauce|Salade de pâtes végétarienne|29|119|4.4|13.7|4.8|2.1|1.7|0.74
25616|Crudité, sans assaisonnement (aliment moyen)|Crudité|61|28|0.9|3.1|1.1|2.5|1.6|0.03
25619|Salade de pâtes aux légumes et poisson ou viande, avec sauce, préemballée|Salade de pâtes aux légumes, avec poisson ou viande|29|160|6.2|14.2|8.2|1.6|2|0.89
25620|Guacamole, préemballé|Guacamole|49|191|1.8|4.6|17.2|2.3|4.8|1.08
25621|Houmous, préemballé|Houmous|49|258|8.1|9|19.9|1.7|5.2|1.08
25623|Tarte au maroilles ou flamiche au maroilles, préemballée|Tarte au maroilles ou Flamiche au maroilles|111|318|14|23|18.3|2.8|2.5|1.66
25624|Caviar d’aubergine, préemballé||49|154|1.3|4.4|13.8|2.7|3.6|1.17
25625|Crêpe ou galette au poisson et / ou fruits de mer, préemballée||111|190|7|15|11|3|1.5|1.18
25626|Macédoine de légumes en salade, avec sauce, préemballée|Macédoine de légumes en sauce|29|129|2.5|3.5|10.7|1.6|4|0.99
25628|Salade César au poulet (salade verte, fromage, croûtons, sauce), préemballée|Salade César|29|151|8.1|4.9|10|1.7|2|0.75
25629|Salade végétarienne à base de boulgour et/ou quinoa et légumes, préemballée|Quinoa boulgour salade taboulé|29|168|3.8|17.4|8.3|4.6|3.3|0.77
25632|Sandwich baguette, thon crudités mayonnaise, vente à emporter|Sandwich thon, crudités, mayonnaise|22|232|9.3|28.8|8.5|2.3|1.8|1.19
25633|Sandwich baguette, jambon beurre, vente à emporter|Sandwich jambon beurre|22|254|10.4|38.8|6|2.1|1.4|1.5
25634|Sandwich baguette, jambon emmental, vente à emporter|Sandwich jambon emmental|22|263|12|34.5|8.2|2.4|1.2|1.43
25635|Lasagnes ou cannellonis au fromage et aux épinards, préemballés|Lasagnes ricotta et aux épinards|34|133|6.1|11.4|6.6|3.5|1.9|0.99
25638|Sandwich baguette, poulet crudités mayonnaise, vente à emporter|Sandwich poulet crudités|22|223|10.3|29.7|6.7|2.8|1.3|1.16
25639|Sandwich baguette, saucisson beurre, vente à emporter|Sandwich saucisson|22|293|10.4|36.9|11.3|1.9|1.2|2.01
25640|Sandwich baguette, camembert beurre, vente à emporter|Sandwich camembert|22|303|11.4|32.9|13.7|1.3|1.4|1.35
25641|Sandwich pain de mie complet, saucisson ou rosette, préemballé|Sandwich saucisson|22|336|11.9|26.3|19.5|2.7|3.5|2.21
25642|Salade de céleri et carotte rémoulade, préemballée||29|80|1|5.4|5.3|3.6|3|0.83
25643|Burger au poulet, préemballé|Supreme chicken Mc chicken|22|230|12.4|25.2|8.4|3.3|2|1.55
25644|Cheeseburger, préemballé|Cheeseburger|22|265|13.6|22.7|13|4.5|1.5|1.21
25645|Sandwich pain de mie complet, bacon crudités, préemballé||22|257|9.3|25.8|12.4|3.2|2.6|1.39
25646|Wrap végétarien fromage crudités||22|246|9.3|19.5|13.8|3.2|3.7|0.9
25647|Wrap poulet crudités||22|222|9.6|23.6|9.2|2.2|2.9|1.18
25648|Wrap jambon crudités||22|234|8.6|25.2|10.4|2.2|3.1|1.37
25649|Crêpe ou galette chèvre, lardon, préemballée|Crêpe ou Galette complète (œuf, jambon, fromage)|111|196|8.1|16.3|10.6|1.1|1.6|1.17
25650|Sandwich pain de mie complet, thon œuf crudités, préemballé||22|196|9.8|23.1|6.7|2.7|2.6|1.09
25651|Sandwich pain de mie complet, saumon fumé, préemballé||22|206|8.6|24.1|7.7|2.9|2.7|1.53
25652|Sandwich pain de mie complet, jambon œuf crudités, préemballé||22|213|9|25.6|7.7|2.9|3.2|1.45
25653|Sandwich pain de mie complet, jambon fromage crudités, préemballé||22|227|9.8|22.9|9.9|3.3|3.4|1.52
25654|Sandwich pain de mie complet, jambon crudités, préemballé||22|197|8.5|22.4|7.6|3.4|2.7|1.59
25655|Sandwich pain viennois, jambon œuf crudités, préemballé||22|236|9.2|26.6|9.8|4.6|2.2|1.38
25656|Sandwich pain viennois, thon œuf crudités, préemballé||22|229|9.7|26.6|8.7|3.9|2.5|1.07
25657|Sandwich pain viennois, poulet œuf crudités, préemballé||22|218|9.9|27|7.3|3.9|2.3|1.08
25658|Sandwich pain viennois, poulet crudités, préemballé||22|234|10.1|26.4|9.3|4.2|2.2|1.11
25659|Sandwich pain polaire, poulet crudités, préemballé||22|218|9.8|28.1|7|5.1|1.9|1.18
25660|Sandwich pain polaire, saumon, préemballé||22|238|10.7|27.2|9.1|4.7|2.2|1.35
25661|Sandwich pain polaire, jambon fromage, préemballé||22|266|10.5|27.2|12.3|5.3|2.3|1.71
25662|Sandwich pain de mie complet, poulet, préemballé||22|229|11.2|25.3|8.5|3.1|3.4|1.43
25663|Sandwich baguette, poulet crudités, préemballé|Sandwich poulet crudités|22|216|9|28.2|7|2.8|2.2|1.48
25664|Salade de pomme de terre au thon, préemballée||29|124|5.6|8.1|7.7|0.7||0.86
25665|Salade de pomme de terre à la saucisse, préemballée||29|156|3.1|8.8|11.6|0.9|2.1|1.28
25666|Salade composée à base de crudités, charcuterie et fromage, avec sauce, préemballée||29|153|7.5|5|10.9|2.6|2.4|0.86
25667|Salade composée à base de crudités et produits de la mer, avec sauce, préemballée||29|120|4.8|7.6|7.5|2.5|1.6|0.7
25668|Salade composée à base de crudités, œuf et produits de la mer, avec sauce, préemballée||29|108|4.8|3.8|7.6|2|2.8|0.53
25669|Salade composée à base de crudités, poulet et fromage, avec sauce, préemballée||29|150|7.1|5.3|10.8|1.7|1.6|0.64
25670|Salade composée à base de crudités et poulet, avec sauce, préemballée||29|88|4.1|4.3|5.3|2.9|3.1|0.41
25671|Pizza au chèvre, préemballée||111|241|9.9|27.1|9.9|4.6|2.2|1.16
25674|Nem ou pâté impérial, préemballé, cuit (aliment moyen)|Nem|23|216|7.5|22.4|10|2.1|2.8|1.18
25900|Soupe aux lentilles, préemballée à réchauffer|Soupe aux lentilles|112|63|3.2|7.6|1.9|1|1.6|0.52
25901|Soupe à la volaille et aux légumes, préemballée à réchauffer|Soupe à la volaille et aux légumes|112|31|3.1|2.6|0.8|1.2|0.4|1.75
25903|Soupe aux légumes variés, préemballée à réchauffer|Soupe aux légumes variés|112|37|0.8|4.5|1.4|1.6|1.2|0.63
25904|Soupe de poissons et/ou crustacés, préemballée à réchauffer|Soupe de poissons et / ou crustacés|112|50|4.1|2.7|2.4|0.9|0.8|0.91
25905|Soupe aux légumes variés, déshydratée reconstituée|Soupe aux légumes variés|112|36|0.8|5.7|0.9|1.4|0.7|0.69
25907|Soupe aux poireaux et pommes de terre, préemballée à réchauffer|Soupe aux poireaux et pommes de terre|112|37|0.9|5.1|1.2|1.2|0.9|0.62
25908|Soupe à la volaille et aux vermicelles, préemballée à réchauffer|Soupe à la volaille et aux vermicelles|112|23|1.2|3.3|0.6|0.7|0.2|0.75
25909|Bouillon de viande et légumes type pot-au-feu, prêt à consommer|Bouillon de viande et légumes type pot-au-feu|112|5.8|0.5|0.2|0.3|0|0|0.82
25910|Soupe à l’oignon, préemballée à réchauffer|Soupe à l’oignon|112|61|1.6|4.3|3.8|2.6|1.4|0.7
25912|Soupe aux champignons, préemballée à réchauffer|Soupe aux champignons|112|40|0.9|4.1|2.1|0.7|0.6|0.73
25913|Soupe à la carotte, préemballée à réchauffer|Soupe à la carotte|112|36|0.7|4|1.6|1.8|1.3|0.64
25914|Soupe à la tomate, préemballée à réchauffer|Soupe à la tomate|112|36|0.8|5.9|0.9|3|0.9|0.63
25915|Soupe chorba frik, à base de viande et de frik|Chorba frik|112|63|3.8|5.4|2.5|0.9|1.9|0.84
25916|Soupe minestrone, préemballée à réchauffer|Soupe minestrone|112|46|1.5|5|1.9|1.5|1.6|0.61
25917|Soupe au pistou, déshydratée reconstituée|Soupe au pistou|112|27|1|4.8|0.3|0.9|0.7|0.69
25919|Soupe de poissons et/ou crustacés, déshydratée reconstituée|Soupe de poissons et / ou crustacés|112|41|0.9|5.7|1.5|1.1|0.4|0.77
25923|Soupe asiatique, avec pâtes, déshydratée reconstituée|Soupe asiatique, avec pâtes|112|38|1.1|5.7|1.1|1.2|0.5|0.75
25924|Soupe marocaine, déshydratée reconstituée|Soupe marocaine|112|40|2.1|6.4|0.5|1.3|1|0.7
25925|Soupe aux poireaux et pommes de terre, déshydratée reconstituée|Soupe aux poireaux et pommes de terre|112|36|0.8|4.9|1.4|0.9|0.5|0.76
25928|Soupe à la volaille et aux légumes, déshydratée reconstituée|Soupe à la volaille et aux légumes|112|27|1|4.6|0.4|0.6|0.5|0.73
25930|Bouillon de bœuf, déshydraté reconstitué|Bouillon de bœuf|112|6.1|0.8|0.4|0.1|0|0|0.33
25932|Soupe aux asperges, déshydratée reconstituée|Soupe aux asperges|112|37|0.8|5.4|1.3|1.2|0.4|0.78
25933|Soupe à la tomate et aux vermicelles, préemballée à réchauffer|Soupe à la tomate et aux vermicelles|112|38|1.2|6.1|0.8|2.1|1|0.7
25934|Soupe aux céréales et aux légumes, déshydratée reconstituée|Soupe aux céréales et aux légumes|112|48|1.4|6.8|1.4|1.2|1.2|0.78
25935|Soupe à la tomate, déshydratée reconstituée|Soupe à la tomate|112|40|1|6.5|1|2.6|0.7|0.69
25936|Soupe aux champignons, déshydratée reconstituée|Soupe aux champignons|112|38|0.7|4.9|1.7|0.5|0.3|0.68
25942|Soupe à l’oignon, déshydratée reconstituée|Soupe à l’oignon|112|19|0.5|3.4|0.4|1|0.3|0.69
25945|Soupe au potiron, préemballée à réchauffer|Soupe au potiron|112|36|0.7|4.5|1.5|2.1|1|0.62
25947|Bouillon de volaille, déshydraté reconstitué|Bouillon de volaille|112|7.2|1.2|0.3|0.1|0|0|0.51
25948|Bouillon de légumes, déshydraté reconstitué|Bouillon de légumes|112|4.8|0.3|0.5|0.2|0.2|0|0.61
25949|Soupe à la tomate et aux vermicelles, déshydratée reconstituée|Soupe à la tomate et aux vermicelles|112|28|0.8|5.4|0.3|1.4|0.3|0.72
25950|Soupe à la volaille et aux vermicelles, déshydratée reconstituée|Soupe à la volaille et aux vermicelles|112|21|0.8|3.9|0.2|0.6|0.3|0.79
25953|Soupe au pistou, préemballée à réchauffer|Soupe au pistou|112|53|1.9|3.9|2.8|1.3|2.1|0.53
25954|Soupe au potiron, déshydratée reconstituée|Soupe au potiron|112|36|0.7|5|1.3|2|0.8|0.59
25955|Soupe asiatique, avec pâtes, préemballée à réchauffer|Soupe asiatique, avec pâtes|112|34|1.3|4.1|1.2|0.6|0.5|0.9
25956|Soupe minestrone, déshydratée reconstituée|Soupe minestrone|112|32|1.1|5.6|0.4|1.2|1|0.68
25957|Soupe au cresson, déshydratée reconstituée|Soupe au cresson|112|25|0.4|4|0.8|0.3|0.2|0.77
25958|Soupe au cresson, préemballée à réchauffer|Soupe au cresson|112|34|1|5.4|0.8|0.9|0.6|0.78
25962|Soupe aux légumes avec fromage, préemballée à réchauffer|Soupe aux légumes avec fromage|112|46|1.3|4.8|2.3|1.6|0.9|0.64
25963|Soupe aux légumes verts, préemballée à réchauffer|Soupe aux légumes verts|112|35|1.1|4|1.4|1.1|1.2|0.61
25964|Soupe aux légumes verts, déshydratée reconstituée|Soupe aux légumes verts|112|32|0.6|4.8|1.1|0.6|0.5|0.65
25965|Soupe aux pois cassés, préemballée à réchauffer|Soupe aux pois cassés|112|49|2.5|5.7|1.5|0.8|1.5|0.57
25967|Soupe froide type gaspacho ou gazpacho, préemballée|Gaspacho ou Gazpacho Alvalle|112|40|0.8|3.2|2.3|2.7|1.1|0.7
25968|Soupe aux asperges, préemballée à réchauffer|Soupe aux asperges|112|58|1.5|3.8|3.8|1|1.1|0.67
25969|Soupe (aliment moyen)|Soupe|112|40|1.4|4.8|1.4|1.6|0.9|0.71
25970|Bouillon de viande et légumes type pot-au-feu, non dégraissé, déshydraté|Bouillon cube|14|212|11.6|28.9|5.4|2.8|0|48.4
25971|Bouillon de viande et légumes type pot-au-feu, dégraissé, déshydraté|Bouillon cube|14|197|10.8|30.9|3.1|2.2|0|48.2
25972|Soupe miso, déshydratée reconstituée|Soupe miso japonaise|112|16|1.2|2.4|0.3|0.9|0.1|1
25973|Soupe aux légumes et aux vermicelles, déshydratée reconstituée||112|36|0.8|6.2|0.8|1.1|0.3|0.71
25974|Soupe aux légumes et aux vermicelles, préemballée à réchauffer||112|37|1.1|5.4|1|1.8|1|0.71
25975|Soupe au bœuf et aux vermicelles, déshydratée reconstituée||112|23|0.9|4.3|0.1|0.7|0.3|0.71
25976|Soupe asiatique, avec poulet et pâtes, préemballée à réchauffer|Soupe asiatique, avec pâtes|112|68|4|6.3|2.8|1.6|0.9|0.78
25990|Mahi-mahi, chair, cuit|Mahi mahi|113|109|23.7|1.5|0.9|0|0|0.28
25991|Mahi-mahi, chair, cru|Mahi mahi|114|85|18.5|1.1|0.7|0|0|0.22
25992|Saumon fumé, aux cinq baies|Saumon mariné|25|199|22.6|1.4|11.4|0.6|0|2.89
25993|Saumon fumé, à l’aneth et au citron|Saumon mariné|25|201|21.2|0.4|12.8|0.4|0|2.67
25994|Maquereau, filet grillé, appertisé, en sauce, égoutté|Maquereau grillé conserve|25|259|18.8|1|19.7|0.8|0.6|0.92
25996|Saumon, cuit, sans précision (aliment moyen)|Saumon|113|205|23.2|0.6|12.2|0|0|0.13
25997|Cabillaud, cuit, sans précision (aliment moyen)|Cabillaud|113|100|23.3|0|0.8|0|0|0.2
25998|Hareng fumé, doux|Hareng fumé|25|163|18.1|0.4|9.9|0.2|0.5|3.78
25999|Anchois, filets, roulés aux câpres, salés, à l’huile, semi-conserve, égouttés|Anchois aux câpres|25|195|22.9|1.6|10.6||1|13.9
26000|Anchois, filets, marinés à l’huile, semi-conserve, égouttés|Anchois à l’huile|25|167|20.6|0.5|9.1|0|0.2|2.52
26001|Bar rayé ou bar d’Amérique, cru|Bar loup|114|113|20.3|0|3.6|0|0|0.19
26002|Carrelet ou plie ou plie commune, pané, frit|Carrelet ou plie, cuit|25|271|14.3|15.2|16.8|0|1|0.59
26003|Carrelet ou plie ou plie commune, cuit à la vapeur|Carrelet ou plie, cuit|113|93|19|0|1.9|0|0|
26004|Œufs de lompe ou œufs de lump, semi-conserve|œufs de lompe|25|78|10.4|1|3.5|0.2|0.4|4.56
26005|Caviar, semi-conserve|Caviar|25|254|25|0|17.1|0|0|
26006|Lieu ou colin d’Alaska, cru||114|73|16.3|0.5|0.6|0|0.1|0.48
26008|Églefin, cuit à la vapeur|Églefin|113|89|20.9|0|0.6|0|0|0.18
26009|Flétan de l’Atlantique ou flétan, cru|Flétan de l’Atlantique ou flétan blanc, cru|114|96|21.2|0|1.3|0|0|0.15
26010|Hareng mariné ou rollmops, préemballé|Rollmops|25|189|13.7|1.9|13.8|0.9|0|2.18
26011|Hareng, cru||114|176|17.7|0|11.7|0|0|0.22
26012|Hareng, frit||113|201|23|0|12.1|0|0|
26013|Hareng fumé, au naturel||25|167|16.5|0.5|11|0|0|3.98
26014|Hareng, grillé/poêlé|Hareng cuit|113|193|21.6|1|11.4|0|0|0.34
26015|Lieu noir, cuit|Lieu noir|113|100|23.1|0.5|0.8|0|0|0.25
26016|Limande-sole, panée, frite||25|206|16.7|11.9|10.2|1|0|0.69
26017|Limande-sole, cuite à la vapeur|Limande-sole|113|98|17.4|1.9|2.3|0|0|0.3
26018|Lotte ou baudroie, crue||114|67|15.1|0|0.7|0|0.1|0.19
26019|Maquereau, rôti/cuit au four|Maquereau cuit|113|228|21.5|0|15.8|0|0|0.21
26020|Maquereau, frit|Maquereau frit|113|186|23.6|0|10.2|0|0|0.21
26021|Merlan, frit||113|127|23.1|0.6|3.6|0|0|0.43
26022|Merlan, cuit à la vapeur|Merlan|113|98|23|0|0.7|0|0|0.28
26023|Cabillaud, rôti/cuit au four|Cabillaud|113|95|22.3|0|0.6|0|0|0.23
26024|Morue, salée, bouillie/cuite à l’eau|Morue|113|113|26|0|1|0|0|5.8
26025|Cabillaud, cuit à la vapeur|Cabillaud|113|106|24.5|0|0.9|0|0|0.16
26026|Mulet, rôti/cuit au four|Mulet|113|143|24.8|0|4.9|0|0|0.18
26027|Pilchard, sauce tomate, appertisé, égoutté|Pilchard, sauce tomate conserve|25|157|13|1.5|11|1|0|1
26028|Nuggets ou croquette panée de poisson, préemballé|Poisson, croquette ou beignet ou nuggets, frit|25|255|13.2|18.4|13.7|1.1|2.5|1.04
26029|Poisson pané, surgelé, cru||25|163|11|15.6|6.1|2.2|0.9|0.69
26030|Poisson pané, frit|Poisson pané, frit, préemballé|25|194|11.9|13.5|10|0.4|0.8|0.84
26031|Raie, rôtie/cuite au four|Raie|113|96|23|0|0.5|0|0|0.38
26033|Roussette ou petite roussette ou saumonette, cuite|Roussette ou saumonette|113|104|25.4|0|0.3|0|0|0.2
26034|Sardine, à l’huile, appertisée, égouttée|Sardine, à l’huile conserve|25|217|23.3|0.3|13.7|0|0|0.88
26035|Sardine, sauce tomate, appertisée, égouttée|Sardine, sauce tomate conserve|25|194|20.2|1.8|11.6|0.5|1|0.7
26036|Saumon, élevage, cru|Saumon, cru, élevage|114|193|20.5|0|12.4|0|0.1|0.16
26037|Saumon fumé||25|184|22.2|0.1|10.5|0.1|0.3|2.86
26038|Saumon, cuit à la vapeur|Saumon|113|199|23|0.9|11.5|0|0|0.13
26039|Thon, au naturel, appertisé, égoutté|Thon, au naturel conserve|25|143|26.8|0|3.9|0|0|0.74
26040|Sardine, à l’huile d’olive, appertisée, égouttée|Sardine, à l’huile d’olive conserve|25|224|23.3|0.1|14.5|0|0|0.79
26041|Thon, rôti/cuit au four|Thon|113|136|29.9|0|1.8|0|0|0.14
26042|Turbot, sauvage, cru|Turbot sauvage, cru|114|92|17.2|0|2.5|0|0|0.24
26043|Cabillaud, cru||114|77|18.1|0|0.6|0|0.1|0.23
26044|Merlu, cru||114|83|17.6|0|1.4|0|0|0.22
26046|Surimi, bâtonnets, tranche ou râpé saveur crabe|Surimi|25|117|7.5|11.8|4.3|2.7|0.7|1.77
26047|Lieu noir, surgelé, cru|Lieu noir, cru|114|82|19.8|0|0.4|0|0|0.2
26048|Merlu, filet, surgelé, cru|Merlu, surgelé, cru|114|89|15.1|1.7|2.4|0|0|0.53
26051|Maquereau, cru||114|198|18.1|0.9|13.5|0|0|0.16
26052|Raie, crue||114|92|21.4|0.5|0.5|0|0|0.35
26053|Thon, cru||114|155|24|2.7|5.4|0|0|0.12
26055|Carrelet ou plie ou plie commune, cru|Carrelet ou plie, cru|114|89|20|0|0.9|0|0|0.2
26056|Œufs de cabillaud, fumés, semi-conserve|œufs de cabillaud, fumés|25|154|29|0.1|4.2||0|2.04
26057|Limande, crue||114|81|18.3|0|0.8|0|0|0.28
26058|Sole, crue||114|77|18|0|0.6|0|0|0.19
26059|Sole, cuite à la vapeur|Sole|113|95|20.3|0|1.5|0|0|0.41
26060|Sole, rôtie/cuite au four|Sole|113|78|15.7|0|1.7|0|0|0.29
26061|Sole, bouillie/cuite à l’eau|Sole|113|69|15|0|1|0|0|0.21
26062|Sole, frite||113|72|15.8|0|1|0|0|0.36
26063|Rascasse ou rascasse de profondeur, crue|Rascasse, crue|114|88|18.9|0|1.3|0|0|
26064|Thon albacore, cru|Thon albacore ou thon jaune, cru|114|112|25|1|0.9|0|0|0.11
26065|Sardine, crue||114|160|19.5|0|9.2|0|0|0.22
26068|Thon listao ou bonite à ventre rayé, cru|Thon listao ou Bonite à ventre rayé, cru|114|97|22|0|1|0|0|0.09
26069|Thon rouge, cru||114|157|23.3|0.6|6.8|0|0|0.1
26072|Bar commun ou loup, cru|Bar loup|114|86|19.1|0.9|0.7|0|0|0.23
26073|Raie, cuite au court-bouillon|Raie|113|98|23.2|0|0.6|0|0|0.4
26074|Roussette ou petite roussette ou saumonette, crue||114|98|23.3|0|0.5|0|0|0.31
26075|Loup de l’Atlantique, cru|Bar loup|114|90|16.6|0|2.6|0|0|0.25
26076|Thon germon ou thon blanc, cru||114|121|27.2|0|1.4|0|0|0.29
26077|Thon germon ou thon blanc, cuit à la vapeur sous pression|Thon germon ou thon blanc|25|165|30|0|5.1|0|0|0.1
26079|Anchois, cru|Anchois|114|129|18.6|0|6.1|0|0|0.18
26080|Dorade royale ou daurade ou vraie daurade, sauvage, crue|Dorade royale, ou daurade ou vraie daurade, crue|114|96|18.1|0.6|2.3|0|0|0.12
26081|Lotte ou baudroie, grillée/poêlée|Lotte ou baudroie|113|98|23|0|0.7|0|0|0.06
26082|Espadon, cru||114|134|18.9|1|6|0|0|0.28
26083|Éperlan, cru||114|85|17.5|0|1.7|0|0|0.39
26084|Cardine franche, crue||114|93|19.9|0|1.5|0|0|
26085|Rouget-barbet de roche, cru||114|158|18.4|0|9.4|0|0|0.17
26086|Maquereau, filet sauce tomate, appertisé, égoutté|Maquereau, sauce tomate conserve|25|240|17.7|5.5|16.3|1.9|0.1|0.58
26087|Maquereau, fumé|Maquereau fumé|25|289|19.8|0.9|22.9|0|0|1.54
26088|Dorade royale ou daurade ou vraie daurade, élevage, crue|Dorade royale ou daurade ou vraie daurade, crue|114|129|20.9|0|5.1|0|0|0.13
26090|Haddock (fumé) ou églefin fumé|Haddock fumé|25|97|22.6|0|0.7|0|0|1.91
26091|Mulet, cru||114|118|20.1|1.4|3.6|0|0|0.18
26092|Truite de mer, crue||114|114|19.6|0.8|3.6|0|0|0.14
26093|Espadon, rôti/cuit au four|Espadon|113|266|28.7|0|16.9|0|0|0.18
26094|Turbot, rôti/cuit au four|Turbot|113|121|21.3|0.8|3.6|0|0|0.25
26095|Merlan, cru||114|79|18.8|0|0.5|0|0|0.16
26096|Maquereau, filet sauce moutarde, appertisé, égoutté|Maquereau, sauce moutarde conserve|25|218|20.8|1.5|14.2|0.8|0.7|1.01
26097|Maquereau, filet au vin blanc, appertisé, égoutté|Maquereau, au vin blanc conserve|25|202|17.8|1|14.1|0.5|0|0.97
26098|Morue, salée, sèche|Morue|25|210|47.6|1.1|1.7|0|0|12.3
26099|Dorade grise ou daurade grise, ou griset, crue|Dorade grise, ou daurade grise, ou griset, crue|114|129|20.5|0|5.3|0|0.5|0.15
26100|Bogue, crue||114|92|17.9|0.5|2|0|0|0.28
26101|Bonite ou bonite à dos rayé, crue|Bonite, crue|114|161|22.3|0|8|0|0|1.35
26102|Maquereau espagnol ou maquereau blanc ou billard, cru||114|135|22.1|0|5.2|0|0|0.15
26103|Denté ou denté commun, cru|Denté, cru|114|102|17|0.7|3.5|0|0|0.19
26104|Saint-Pierre, cru||114|87|19.9|0|0.8|0|0|0.17
26106|Grondin, cru||114|108|19|3.4|2|0|0|
26107|Corb, cru||114|87|20|0|0.8|0|0|
26108|Capelan, cru||114|90|18.7|0|1.7|0|0|0.27
26109|Dorade rose ou daurade rose ou pageot rose, crue|Dorade rose, ou daurade rose, crue|114|102|21|0|2|0|0|
26110|Rouget-barbet de roche, vapeur|Rouget-barbet|114|143|24.1|0|5.2|0|0|0.24
26111|Saupe, crue||114|96|18|0.5|2.5|0|0|
26113|Chinchard, cru||114|116|19|0|4.4|0|0|
26119|Saumon, appertisé, égoutté|Saumon conserve|25|144|21|4.9|4.5|0|0|1.02
26120|Merlu, cuit à l’étouffée|Merlu|113|112|21.2|0|3|0|0|0.25
26122|Églefin, cru||114|76|17.3|1|0.3|0|0|0.16
26123|Maquereau, filet (grillé ou non), au naturel, appertisé, égoutté|Maquereau, au naturel conserve|25|221|18.8|0|16.2|0|0|0.86
26124|Merlan, pané||25|190|12.6|13|9.6|1.7|0.9|0.64
26125|Cabillaud ou morue du Pacifique, cru||114|65|15.3|0|0.4|0|0|0.76
26126|Églefin, grillé/poêlé|Églefin|113|85|20|0|0.6|0|0|0.65
26127|Congre ou congre commun, cru|Congre, cru|114|127|18.3|3.1|4.6|0|0|0.13
26128|Grenadier (de roche), cru||114|69|15.4|0|0.8|0|0|0.24
26129|Lieu jaune ou colin, cru||114|76|17.7|0|0.5|0|0|0.29
26130|Julienne ou lingue, crue|Julienne ou Lingue, crue|114|81|19.2|0|0.4|0|0|0.26
26133|Tacaud, cru||114|81|19.7|0|0.3|0|0|0.2
26134|Lieu noir, cru||114|82|18.8|0|0.8|0|0|0.2
26135|Limande-sole, crue||114|81|17|0|1.4|0|0|0.24
26136|Sardine, grillée/poêlée|Sardine, grillée|113|194|25.1|0|10.4|0|0|0.35
26140|Poisson cuit (aliment moyen)|Poisson|38|142|22.5|0.3|5.6|0|0|0.25
26141|Foie de morue, cru||114|623|5|1|66.6|0|0|1.47
26142|Foie de morue, appertisé, égoutté|Foie de morue, conserve, égoutté|25|433|7.2|1|44.4|0|0|1.12
26146|Vivaneau, cru||114|94|20.5|0|1.3|0|0|0.16
26147|Vivaneau, cuit|Vivaneau|113|121|26.3|0|1.7|0|0|0.14
26148|Rascasse ou rascasse de profondeur, cuite à la vapeur|Rascasse|113|126|24.6|0|3.1|0|0|0.22
26151|Œufs de truite, semi-conserve|œufs de truite|25|209|26.3|4|9.5|0.1|1|2.68
26152|Lieu ou colin d’Alaska, fumé||25|81|18.3|0|0.9|0|0|
26153|Sabre, cru||114|125|18|0|5.9|0|0|0.28
26154|Flétan du Groënland ou flétan noir ou flétan commun, cru||114|168|13.5|0|12.7|0|0|0.43
26157|Carangue, cru||114|104|19.9|0|2.7|0|0|0.22
26159|Coulirou, cru||114|71|17.5|0|0.1|0|0|0.15
26161|Saumon, sauvage, cru|Saumon, cru, sauvage|114|166|21|0|9.2|0|0|0.12
26162|Requin, cru||114|115|20.8|1.3|2.9|0|0|0.2
26166|Orphie commune, crue||114|145|20|3.1|5.9|0|0|0.21
26168|Lompe, crue||114|168|10|0|14.2|0|0|0.17
26170|Brème, cru||114|108|16.9|1|4|0|0|0.11
26171|Omble chevalier, cru||114|103|19.8|0|2.7|0|0|0.14
26172|Loup tacheté, cru||114|108|16.3|0|4.8|0|0|0.26
26173|Sprat, cru||114|189|19.8|0.6|11.9|0|0|
26174|Turbot, cru||114|86|17.9|0|1.6|0|0|0.23
26175|Corégone lavaret ou lavaret, cru|Corégone lavaret, cru|114|115|20.5|0|3.7|0|0|0.13
26177|Anchois, filets, salés, à l’huile, semi-conserve, égouttés|Anchois salé|25|199|24.9|0|11|0|0|14.4
26178|Mérou, cru||114|85|18.6|0.7|0.9|0|0|0.13
26179|Thon germon ou thon blanc, à l’huile d’olive, appertisé, égoutté|Thon germon ou thon blanc, à l’huile d’olive conserve|25|192|31.3|1|7|0|0|0.67
26180|Thon à l’huile de tournesol, entier, appertisé, égoutté|Thon huile de tournesol conserve|25|206|23.3|0.8|12.2||0|0.93
26181|Thon albacore, au naturel, appertisé, égoutté|Thon albacore ou thon jaune, au naturel conserve|25|127|24.8|3.7|1.5|0|0|0.78
26186|Maquereau, mariné|Maquereau mariné|25|185|16.3|0|13.3|0|0|2.29
26192|Lieu jaune ou colin, cuit|Lieu jaune ou colin|113|98|24.4|0|0.2|0|0|0.23
26194|Lingue bleue, crue|Lingue bleue ou Lingue, crue|114|80|18.9|0|0.4|0|0|0.23
26200|Sole tropicale ou sole-langue, crue|Sole tropicale ou Sole langue, crue|114|70|15.7|0.5|0.6|0|0|0.35
26201|Turbot, élevage, cru|Turbot d’élevage, cru|114|109|18.3|0|3.9|0|0|0.19
26205|Bar commun ou loup (Méditerranée), sauvage, cru|Bar loup|114|98|20.1|0|1.9|0|0|0.18
26206|Bar commun ou loup (Méditerranée), élevage, cru|Bar loup|114|124|21.4|0|4.2|0|0|0.12
26208|Baudroie rousse ou Lotte, crue|Baudroie rousse, lotte|114|70|16.7|0|0.4|0|0|0.32
26210|Sébaste du nord ou grand sébaste, ou dorade sébaste, ou daurade sébaste, crue|Sébaste du nord, ou dorade sébaste, ou daurade sébaste, crue|114|90|18.8|0|1.6|0|0|0.18
26211|Saumon, élevage, cuit au micro-onde|Saumon|113|200|24.2|0|11.4|0|0|0.1
26213|Hoki, tout lieu de pêche, cru|Hoki, cru|114|92|17.8|0|2.4|0|0|0.18
26214|Hoki de Nouvelle-Zélande, cru|Grenadier bleu ou hoki de Nouvelle-Zélande, cru|114|76|15.6|0|1.5|0|0|0.14
26217|Saumon, élevage, bouilli/cuit à l’eau|Saumon|113|193|25|0|10.3|0|0|0.08
26219|Grondin perlon, cru||114|97|20.3|0|1.8|0|0|0.14
26222|Dorade grise ou daurade grise ou griset, rôtie/cuite au four|Dorade grise, ou daurade grise|113|127|22.9|1.4|3.3|0|0|
26223|Saumon argenté du Pacifique (coho), cru||114|147|21.4|0|6.8|0|0|0.12
26229|Saumon, grillé/poêlé|Saumon|113|223|25.5|0|13.5|0|0|0.11
26230|Saumon, élevage, rôti/cuit au four|Saumon|113|214|22.1|1|13.5|0|0|0.15
26231|Sardine, filets sans arêtes à l’huile d’olive, appertisés, égouttés|Sardine, filets sans arêtes à l’huile d’olive conserve|25|202|23.2|1.2|11.6|0|0|1.07
26232|Hareng fumé, à l’huile||25|168|15.1|2|11|0|0|4.08
26233|Merlu blanc du Cap, surgelé, cru|Merlu blanc du Cap, cru|114|78|16.1|0|1.5|0|0|0.28
26234|Julienne ou lingue, cuite|Julienne ou Lingue|113|98|24.5|0|0|0|0|0.21
26235|Chinchard maigre, cru||114|97|18.7|0|2.4|0|0|0.16
26236|Chinchard gras, cru||114|147|19.6|0|7.7|0|0|0.14
26237|Hareng maigre, cru||114|111|18.3|0|4.2|0|0|0.19
26238|Hareng gras, cru||114|175|18.7|0.8|10.8|0|0|0.13
26239|Surimi, fourré au fromage frais|Surimi fromage|25|148|6.6|9.2|9.3|2.8|0.5|1.72
26240|Joëls (petits poissons entiers) pour friture, crus||114|89|17.5|0|2.1|0|0|0.27
26241|Empereur, filet, sans peau, cru||114|74|15|0|1.5|0|0|0.21
26242|Thon à la tomate, miettes, appertisées, égouttées|Miettes de thon à la tomate conserve|25|140|13|4.3|7.7|3.7|0.7|1.67
26243|Thon, à la catalane ou à l’escabèche (sauce tomate), appertisé|Thon, à la catalane ou à l’escabèche conserve|25|149|12|6|8.6|3|0|0.99
26244|Rouget-barbet, filet avec peau, surgelé, cru (Thaïlande,Vietnam, Sénégal…)|Rouget-barbet, cru|114|97|16.3|0|3.5|0|0|0.2
26245|Thon à l’huile de tournesol, miettes, appertisées, égouttées|Miettes de thon à l’huile conserve|25|227|23.4|0|14.8|0.1|0|0.85
26247|Flétan du Groënland ou flétan noir ou flétan commun, cuit à la vapeur|Flétan du Groënland ou flétan noir ou flétan commun|113|179|17.3|1.3|11.6|0|0|0.36
26248|Sole, grillée/poêlée|Sole|113|94|23.6|0|0.2|0|0|0.37
26249|Poisson blanc, cuit (aliment moyen)|Poisson blanc|38|114|22|0.3|2.7|0|0|0.28
26256|Ficelle picarde, préemballée|Ficelle picarde|111|151|8.6|11.9|7.5|2.7|0.6|0.75
26257|Salade de carottes râpées, avec sauce, préemballée|Carottes râpées, avec sauce, en barquette|29|74|0.8|5.7|4.8|4.7|2.6|0.71
26258|Salade de betterave, avec sauce, préemballée|Betterave|29|59|1.4|5.1|3|5|2.7|0.8
26259|Salade de chou et carotte ou coleslaw, avec sauce, préemballée|Coleslaw|29|105|0.9|5.8|8.1|4.7|3|0.88
26260|Salade de concombre à la crème/fromage blanc, préemballée|Concombre|29|78|1.1|0.6|7.5|0.6|1.5|0.99
26261|Salade de lentilles et saucisse fumée, préemballée|Salade lentilles saucisse|29|177|7|8.9|11.8|0.9|3.6|0.89
26262|Salade grecque, avec sauce, préemballée|Salde grecque|29|82|2|1.4|7.1|1.4|2|1.04
26263|Salade de riz au thon et légumes, avec sauce, préemballée|Salade nicoise riz|29|145|5.1|16.8|6|1.5|1.8|0.76
26264|Gnocchi à la pomme de terre, à cuire|Gnocchi à la pomme de terre, cru|32|176|4.7|35|1.4|3.2|2.2|1.18
26265|Gnocchi à la semoule, à cuire|Gnocchi à la semoule, cru|32|200|6.2|37|2.6|9.9|1.9|2.21
26266|Croissant au jambon fromage, préemballé|Croissant au jambon fromage|23|258|8.9|22|14.5|2.8|2|1.28
26267|Tarte épinard chèvre, préemballée|Tarte épinard chèvre|111|233|6.7|21.3|13.1|2.5|1.5|0.9
26268|Tielle sétoise, préemballée|Tielle sétoise|111|285|8.5|29.4|14.4|5.6|1.8|1.3
26269|Taboulé ou salade de semoule au poulet, préemballé|Taboulé au poulet|29|176|5.9|20.1|7.5|2.6|2.5|0.99
26270|Pizza au thon, préemballée|Pizza au thon|111|235|10.2|23.7|10.6|3.6|2.1|1.16
26271|Pizza kebab, préemballée|Pizza kebab|111|211|9.4|26.6|7|3|1.9|1.4
26272|Pizza au poulet, préemballée|Pizza au poulet|111|211|9.9|28.2|6.1|4.1|2.1|1.18
26273|Pizza type raclette ou tartiflette, préemballée|Pizza type raclette ou tartiflette|111|246|9.7|27.3|10.4|3.2|1.9|1.24
26274|Pizza au speck ou jambon cru, préemballée|Pizza au speck ou jambon cru|111|234|10.9|27.4|8.5|3.3|2.2|1.34
26275|Œufs de saumon du Pacifique, semi-conserve|œufs de saumon|25|240|30.8|5.2|10.5|0.1|1|2.34
26276|Salade de pâtes au surimi, avec sauce, préemballée|Salade surimi|29|208|4.2|14.1|14.5|1.1|1.7|1
26277|Salade Alaska au surimi, ananas, carottes, avec sauce, préemballée|Salade surimi|29|170|3.8|7.1|13.4|3.4|2.3|1.38
26278|Salade de pâtes au poulet, fromage et crudités, avec sauce, préemballée|Salade composée|29|175|8.2|12.4|9.5|1.5|2.2|0.87
26279|Salade de pâtes aux poulet, œuf, fromage et crudités, avec sauce, préemballée|Salade composée|29|167|8.2|12.4|8.7|1.9|2.2|0.55
26280|Salade de pâtes au jambon cru, fromage et crudités, avec sauce, préemballée|Salade composée|29|191|7.3|15.1|10.6|2.1|2.2|0.58
26281|Salade de chou rouge, avec sauce, préemballée|Coleslaw|29|103|1.2|4.7|8.2|3.9|2.2|0.82
26282|Salade de pâtes au poulet et crudités, avec sauce, préemballée|Salade composée|29|131|5.9|13.5|5.5|2|1.9|0.76
26692|Anchois, filets, marinés à l’orientale (huile, piments…), semi-conserve, égouttés|Anchois à l’huile|25|165|19.6|0.5|9.2||1.1|2.4
26693|Anchois, filets, salés, à l’huile de tournesol, semi-conserve, égouttés|Anchois à l’huile d’olive|25|211|24.5|0.5|12.3||0.8|15.2
26694|Anchois, filets, salés, à l’huile d’olive, semi-conserve, égouttés|Anchois à l’huile d’olive|25|197|25|1.4|9.9||1.1|13.6
26695|Saumon, sauvage, fumé|Saumon fumé|25|121|23.6|0|2.9|0|0|2.93
26696|Saumon, élevage, fumé|Saumon fumé|25|188|22.1|0.1|11|0|0|2.86
26697|Sardine, à l’huile de tournesol, appertisée, égouttée|Sardine, à l’huile de tournesol conserve|25|219|23.5|0.3|13.8||0|0.84
26698|Sardine, à l’huile d’arachide, appertisée, égouttée|Sardine, à l’huile d’arachide, conserve|25|223|21.2|1.1|14.9||0|0.99
26700|Anchois, filets, marinés, semi-conserve, égouttés (aliment moyen)|Anchois|25|186|20.3|0.5|11.3||0.7|4.15
26998|Truite saumonée, sautée/poêlée|Truite saumonée|113|146|22|0|6.4|0|0|0.13
26999|Anguille, cuite (aliment moyen)|Anguille|113|213|22.1|0|13.8|0|0|
27000|Anguille, rôtie/cuite au four|Anguille cuite|113|229|23.6|0|15|0|0|0.16
27001|Anguille, bouillie/cuite à l’eau|Anguille cuite|113|197|20.5|0|12.7|0|0|
27002|Brochet, rôti/cuit au four|Brochet|113|100|23.1|0|0.9|0|0|0.12
27003|Carpe, élevage, crue|Carpe, crue, élevage|114|114|17.7|0|4.8|0|0|0.08
27004|Carpe, rôtie/cuite au four|Carpe, cuite|113|151|21.6|0|7.2|0|0|0.16
27005|Perche ou perche européenne, rôtie/cuite au four|Perche|113|119|22.1|0|3.4|0|0|0.1
27006|Truite, rôtie/cuite au four|Truite|113|183|26.6|0|8.5|0|0|0.17
27007|Truite ou truite fario, cuite à la vapeur|Truite|113|99|19|0|2.6|0|0|
27008|Truite ou truite fario, élevage, crue|Truite d’élevage, crue|114|133|19.3|0|6.2|0|0|0.1
27009|Truite arc en ciel, élevage, crue|Truite arc en ciel, crue|114|132|19|0|6.2|0|0|0.11
27010|Perche ou perche européenne, crue|Perche, crue|114|85|17.9|0.6|1.2|0|0|0.14
27011|Brochet, cru||114|88|18.8|1|0.9|0|0|0.13
27012|Esturgeon d’Europe occidentale, cru|Esturgeon, cru|114|127|17.7|0.9|5.8|0|0|0.12
27014|Truite arc en ciel, élevage, rôtie/cuite au four|Truite arc en ciel|113|143|21.5|0|6.3|0|0|0.13
27015|Truite arc en ciel, élevage, cuite à la vapeur|Truite arc en ciel|113|117|20|0|4.1|0|0|
27016|Anguille, crue|Anguille|114|240|16.1|2.1|18.6|0|0|0.16
27017|Pangas, poisson-chat, machoiron, cru|Pangasius ou Poisson-chat, cru|114|65|13.5|0|1.3|0|0|0.68
27018|Pangas, poisson-chat, machoiron, cuit|Panga|113|79|17.5|0|1|0|0|0.58
27019|Tilapia, cru||114|92|18.1|0|2.1|0|0|0.07
27021|Truite saumonée, crue||114|143|19.2|0|7.4|0|0|0.2
27023|Lotte de rivière, crue||114|77|17.8|0|0.7|0|0|0.22
27024|Sandre, cru||114|87|18.3|1.1|1.1|0|0|0.12
27025|Perche du Nil, crue||114|82|19.1|0|0.7|0|0|0.14
27029|Truite, élevage, fumée|Truite d’élevage, fumée|25|171|22.3|3.2|7.7|0.2|0.3|3.1
27030|Bar commun ou loup, rôti/cuit au four|Bar loup cuit|113|151|22.2|1|6.5|0|0|0.17
27031|Dorade royale ou daurade ou vraie daurade, rôtie/cuite au four|Dorade (Daurade) royale, cuite au four|113|148|23.6|0|5.9|0|0|0.18
28001|Porc, épaule crue|Porc, épaule, crue|115|178|18.9|0.4|11.2|0|0|0.12
28002|Porc, poitrine crue|Porc, poitrine, crue|115|253|17|0|20.5|0|0|0.14
28009|Porc, palette crue|Palette de porc|115|208|24.8|0|12.1|0|0|0.18
28010|Porc, épaule cuite|Porc, épaule|115|253|30|0|14.8|0|0|0.12
28100|Porc, côte crue|Porc, côte, crue|115|164|19.8|0.4|9.3|0|0|0.12
28101|Porc, côte grillée/poêlée|Porc, côte|115|211|29.6|0|10.3|0|0|0.14
28102|Porc, rouelle de jambon crue|Porc, rouelle de jambon, crue|115|149|20.2|0|7.6|0|0|0.14
28103|Porc, rouelle de jambon cuite|Porc, rouelle de jambon|115|266|36.9|0|13.1|0|0|0.18
28104|Porc, carré cru|Porc, carré, cru|115|146|22.7|0.4|5.9|0|0|0.09
28105|Porc, carré cuit|Porc, carré|115|206|34.1|0.6|7.5|0|0|0.1
28202|Porc, filet maigre, en rôti, cuit|Porc, filet, maigre, en rôti|115|198|28.3|0|9.4|0|0|0.15
28203|Porc, filet mignon cuit|Porc, filet mignon|115|168|26.1|0|7.1|0|0|0.13
28204|Porc, filet mignon cru|Porc, filet mignon, cru|115|123|21.2|0.4|4.1|0|0|0.11
28205|Porc, viande, cuite (aliment moyen)|Porc|115|207|29.4|0.2|9.9|0|0|0.12
28300|Porc, rôti cru|Porc, rôti, cru|115|153|22.3|0.5|6.9|0|0|0.1
28301|Porc, rôti cuit|Porc, rôti|115|163|30.5|0.7|4.3|0|0|0.08
28302|Porc, échine crue|Porc, échine, crue|115|238|17.1|0.1|18.8|0|0|0.18
28400|Porc, travers cru|Porc, travers, cru|115|237|18|0.6|18|0|0|0.12
28401|Porc, travers braisé|Porc, travers, braisé|115|332|23.1|0|26.6|0|0|0.12
28451|Porc, échine rôtie/cuite au four|Porc, échine|115|295|26.2|0|21.2|0|0|0.15
28460|Porc, escalope de jambon crue|Porc, escalope de jambon, crue|115|129|21.5|0|4.8|0|0|0.12
28461|Porc, escalope de jambon cuite|Porc, escalope de jambon|115|200|36|0|6.2|0|0|0.19
28470|Porc, bardière découennée crue|Bardière de porc|115|744|4.5|0.1|80.6|0.1|0|0.1
28471|Porc, gorge découennée crue|Gorge de porc|115|475|11.6|0.1|47.5|0.1|0|0.17
28472|Porc, hachage sans jarret, sans bateau, découenné, dégraissé, désossé, cru|Hachage de porc|115|187|18.9|0.2|12.3|0.2|0|0.2
28473|Porc, jambon sans jarret, sans bateau, découenné, dégraissé, désossé, cru|Porc, jambon sans jarret, sans bateau, découenné, dégraisssé, désossé, cru|115|141|20.9|0.3|6.3|0.3|0|0.18
28474|Porc, jambonneau arrière, découenné, dégraisssé, désossé, cru|Jambonneau|115|148|20.2|0.3|7.3|0.3|0|0.22
28475|Porc, maigre 90/10 cru|Maigre de porc|115|212|18.8|0.2|15.1|0.2|0|0.17
28476|Porc, maigre 80/20 cru|Maigre de porc|115|293|17.3|0.3|24.7|0.3|0|0.17
28477|Porc, palette, découennée, dégraissée, désossée, crue|Palette de porc|115|174|19.9|0.2|10.4|0.2|0|0.2
28479|Porc, poitrine cutter, sans mouille, crue|Porc poitrine|115|323|15.9|0.2|28.7|0.2|0|0.18
28480|Porc, rôti filet avec chaînette, cru||115|146|22.3|0.4|6.2|0.4|0|0.16
28501|Lardon nature, cru||26|269|16.6|1|22.1|0.8|0.4|2.72
28502|Poitrine de porc en salaison, fumée, crue|Poitrine de porc, fumée, crue|26|303|15.6|0.8|26.1|0.8|1|2.41
28503|Bresaola||26|172|32.8|0.5|4.3|0|0|5.15
28504|Lardon nature, cuit||26|324|23.8|2|24.5||0|3.8
28505|Corned-beef, appertisé|Corned-beef|26|191|23.2|0.1|10.9|0|0|2.8
28507|Poitrine de porc en salaison, nature, crue||26|288|15.7|0.8|24.7|0.7|0.3|1.93
28530|Oreille de porc demi-sel||26|228|22.5|0.6|15.1||0|0.48
28540|Pied de porc demi-sel||26|137|11.6|0|10|0|0|2.37
28550|Poitrine de porc demi-sel||26|270|16.8|1.3|22|0.6|0|2
28700|Jambon de porc à cuire ou jambon à rôtir/cuire au four|Jambon de porc à cuire ou Jambon à rôtir/cuire au four|30|163|18.8|1.8|9|1|0.2|1.8
28720|Lardon fumé, cru||26|272|16.7|0.3|22.6|0.3|0.3|2.63
28723|Lardon, cru, à teneur réduite en sel||26|246|17.9|0.8|19|0.6|0.1|1.89
28725|Lardon fumé, cuit||26|277|14.7|4.8|22.1|0.9|0|2.59
28727|Filet de bacon|Bacon|30|118|23.1|0.7|2.6|0.1|0|3.18
28800|Jambon cru||116|239|25.9|4.3|13.2|0.8|0|5.67
28801|Jambon cru fumé|Jambon cru, fumé|116|246|24.2|1|16.1|0.5|0|5.17
28803|Jambon cuit, fumé|Jambon blanc, fumé|30|135|20|0.8|5.8|0.6|0.1|1.93
28804|Jambon cru fumé, allégé en matière grasse|Jambon cru, fumé, allégé en matière grasse|116|142|27.7|0.1|3.4||0|4.24
28811|Jambon de Bayonne||116|243|28|4.5|12.6|0.5|0|5.75
28812|Jambon sec||116|230|28.7|0.5|12.6|0.3|0|5.7
28844|Jambon sec de Parme|Jambon de Parme|116|248|27.2|0.3|15.4|0.3|0|5.53
28845|Jambon sec Serrano|Jambon Serrano|116|235|30.4|0.8|12.3|0.4|0|5.02
28850|Coppa||116|284|25|1|20|0.5|0|5.3
28858|Pancetta ou poitrine roulée sèche|Pancetta|116|349|20.2|2.5|28.8|0.4|0|4.14
28860|Viande des Grisons||26|207|38.9|0.6|5.5|0.6|0|3.83
28900|Jambon cuit, supérieur|Jambon blanc, supérieur|30|113|21|0.8|2.8|0.7|0.1|1.87
28901|Jambon cuit, supérieur, avec couenne|Jambon|30|118|20.4|0.9|3.6|0.9|0.2|1.96
28902|Jambon cuit, supérieur, découenné|Jambon|30|117|20.5|0.8|3.5|0.8|0.1|1.87
28905|Jambon à l’os braisé|Jambon à l’os blanc braisé|30|198|21.6|0.3|12.3|0|0|2.97
28906|Jambon cuit, supérieur, découenné dégraissé|Jambon|30|115|20.3|0.1|3.7|0.1|0.3|1.82
28907|Jambon cuit, supérieur, dégraissé découenne, à teneur réduite en sel|Jambon blanc à teneur réduite en sel|30|121|20.8|0.7|3.8|0.7|0.2|1.48
28910|Jambon cuit, choix|Jambon blanc, choix|30|125|19.5|1.7|4.5|1.7|0.1|2.1
28911|Épaule de porc, cuite, choix, découennée dégraissée||30|124|18|2.8|4.5|1.4|0.2|2.33
28912|Jambon cuit, choix, avec couenne|Jambon blanc, choix, avec couenne|30|137|19.4|0.6|6.3|0.1|0|2.53
28913|Jambon cuit, choix, découenné dégraissé|Jambon blanc, choix, découenné dégraissé|30|115|19.6|1.9|3.2|1.3|0.1|1.96
28917|Rond de jambon cuit|Rond de jambon|30|182|20.3|1.4|10.6||0|
28922|Dés, allumettes, râpé ou haché de jambon||30|120|17.9|2.1|4.5|1.7|0.4|2.06
28924|Épaule de porc, cuite, standard, découennée dégraissée||30|123|13.7|2.9|6|2.9|1.3|2.82
28925|Jambon cuit, de Paris, découenné dégraissé|Jambon blanc, de Paris, découenné dégraissé|30|115|20|1.1|3.4||0|
28927|Haché de volaille||26|137|17.7|3.5|5.7|1.4|0.6|1.3
28929|Dés, allumettes, râpé ou haché de jambon de volaille||30|132|18|1.6|5.9|1.2|0.5|2.2
28960|Jambonneau, cuit||30|157|20|5.4|6|0.7|0.4|1.99
28963|Jambon de poulet ou blanc de poulet en tranche|Jambon de poulet|30|105|20.7|1.4|1.8|1.1|0.5|1.86
28964|Jambon de dinde ou blanc de dinde en tranche|Jambon de dinde|30|99|20.9|0|1.7|0|0.4|1.9
28965|Jambon de volaille ou blanc de volaille, à teneur réduite en sel, en tranche||30|108|21.3|1.6|1.6|1.2|0.7|1.38
28976|Rôti de volaille en salaison, cuit|Rôti de volaille en salaison|26|109|22|1.3|1.7|1|0.4|2
29209|Boisson au soja et jus de fruits concentrés, préemballée|végétale lait végétarien|81|56|2.3|9.5|1|5.8|0|0.22
30005|Chipolata cuite|Chipolata|117|283|18.8|0.8|22.4|0.4|0|2.15
30011|Saucisse de Toulouse cuite|Saucisse de Toulouse|117|279|18.8|1.3|22.1|0.6|0|1.71
30050|Chair à saucisse crue|Chair à saucisse, crue|117|323|14.7|0.6|29.1||0|1.39
30051|Chair à saucisse, pur porc, crue||117|258|16.9|0|21.2|0|0|0.14
30052|Farce porc et bœuf crue|Chair à saucisse, porc et bœuf, crue|117|309|11.8|4.4|26.5||2.6|
30102|Saucisse fumée à cuire|Saucisse fumée, à cuire|117|336|15.6|0|30.4|0|0|2.04
30104|Saucisse de Morteau||117|398|16|1.2|36.6|0.5|0|2.6
30105|Saucisse de Montbéliard, à cuire||117|322|17.3|1.7|27.3|0.5|0|2.33
30108|Saucisse de Morteau bouillie/cuite à l’eau|Saucisse de Morteau|117|323|15.2|0|29.1|0|0|2.02
30110|Saucisse de Toulouse crue|Saucisse de Toulouse, crue|117|321|13.3|0.6|29.5|0.5|0|1.89
30115|Chipolata crue|Chipolata, crue|117|253|15.8|1|20.6|0.3|0.4|1.58
30125|Saucisse alsacienne fumée ou gendarme|Saucisse alsacienne fumée ou Gendarme|117|300|19|0|24.9|0|0|2.75
30130|Saucisse de volaille façon charcutière|Saucisse de volaille, façon charcutière|117|239|15.6|1.1|19.1|0.9|0|1.75
30131|Saucisse de volaille type knack|Saucisse de volaille, type Knack|117|236|14|1.8|18.9|1|0|1.87
30134|Saucisse de Francfort||117|279|13.7|3.4|23.4|1|0.2|2
30150|Merguez crue|Merguez, crue|117|301|13.8|1.1|26.8|1.1|0|2.01
30151|Merguez crue (aliment moyen)||117|381|12.8|0.8|36.3||0|
30152|Merguez, pur bœuf, crue||117|436|11|0.1|43.5||0|
30153|Merguez, bœuf et porc, crue|Merguez, porc et bœuf, crue|117|415|11.5|0|41|0|0|
30154|Merguez, bœuf, mouton et porc, crue||117|358|14.6|0|33.3|0|0|
30155|Merguez, bœuf et mouton, cuite|Merguez, bœuf et mouton|117|283|19.8|1.8|21.8|1.6|0|2.33
30156|Merguez, bœuf et mouton, crue||117|315|14|2.8|27.6|0|0|1.58
30176|Saucisse de foie||117|374|11.7|0.9|35.9|0.9|0.3|2.03
30177|Diot cru|Diot, cru|117|342|18|0|30|0|0|2.25
30181|Haché végétal à base de soja, préemballé|végétarien|100|143|11.5|7|5.8|4.2|5.2|0.78
30300|Saucisson sec||118|418|24.2|5.5|33.1|2.5|0.7|4.75
30301|Saucisson sec pur porc||118|417|28.7|1.8|32.3|1.4|0|4.46
30302|Saucisson sec pur porc, qualité supérieure||118|368|27.7|2.1|27.6|1.9|0.2|4.22
30304|Rosette ou fuseau|Rosette|118|392|24.2|4.9|30.7|1.5|0|4.56
30308|Saucisson sec de Lyon pur porc||118|255|12.8|0.8|22|0.8|1|2.54
30309|Saucisse sèche||118|460|27.3|4|37.1|1.2|0.6|4.74
30311|Saucisson sec aux noix et/ou noisettes||118|477|27.7|1.8|39.7|1|0.8|4.31
30312|Pavé au poivre (charcuterie)|miche|26|374|23.5|1.5|30.3|1.1|0.8|4.27
30314|Saucisson sec allégé en matière grasse||118|286|34.6|1.6|15.7|1.6|0.5|5.8
30315|Chorizo||26|425|23.5|1.2|36.1|1.2|0.9|4.24
30316|Chorizo supérieur, doux ou fort, type saucisse sèche|Chorizo|26|474|20.9|1.9|41.9|1.9|0.5|3.91
30317|Chorizo supérieur, doux ou fort, type charcuterie en tranches|Chorizo|26|320|22.6|1.5|23.9|1.5|0.3|4.3
30350|Salami||26|457|17.7|2.6|41.8|0.1|0|4.05
30351|Salami pur porc||26|446|17|0.8|41.5|0.5|0.5|4
30366|Salami type danois|Salami danois|26|455|14.5|2.4|43|0.5|0|4.05
30700|Saucisson à l’ail||26|276|15|0.6|23.6|0.6|0.6|2
30701|Saucisson pur porc cuit|Saucisson cuit pur porc|26|322|13.8|1.3|29||0|1.9
30707|Saucisson brioché, cuit|Saucisson brioché|26|303|14.7|20.9|17.4|3.8|2|1.38
30730|Cervelas||26|278|11.9|1.6|24.8|0.6|0.4|1.95
30731|Cervelas obernois|Cervelas fourré fromage lard|26|305|13|1|27.5|0.6|0.6|2
30732|Cervelas à l’ail, pur porc|Cervelas à l’ail|26|297|12.5|0.2|27.4||0|
30742|Saucisse de Strasbourg ou knack, à cuire|Saucisse de Strasbourg ou Knack|117|291|12.4|1.4|25.9|1.1|1.4|1.99
30743|Saucisse de Strasbourg ou knack, à teneur réduite en sel, à cuire||117|284|12|1.5|25.3|1.4|0.8|1.48
30746|Saucisse cocktail|Saucisse cocktail Knacki ball mini|117|290|12.7|1.5|25.9|1.1|0.3|2.1
30750|Saucisse viennoise crue|Saucisse viennoise, crue|117|233|10.3|0|21.3|0|0|
30764|Saucisse de jambon pur porc||117|236|15.7|4|17.5|0.7|0|2
30766|Saucisse de bière||117|319|13|0|29.7|0|0|
30778|Saucisse de langue à la pistache||117|294|15.3|0.1|25.8||0|
30780|Saucisse (aliment moyen)|Saucisse|117|286|17.4|1.2|23.4|0.8|0.2|2.06
30789|Mortadelle||26|310|15.2|0.7|27.4|0.7|0|2.3
30790|Mortadelle, pur porc||26|310|14.8|4.5|25.8|1|0|2.14
30791|Mortadelle, porc et bœuf||26|304|16.4|2.5|25.4|0|0|3.12
30797|Mortadelle pistachée pur porc||26|317|14.4|0.4|28.2|0.4|2|2.08
30801|Saucisson de cheval type cervelas|Saucisson de cheval|26|244|14.2|1.4|20|1.4|0|2.46
30886|Gelée, autres fruits ou mélange de fruits (extra ou classique)|Gelée de fruits|50|252|0.1|61.9|0.1|60.9|1.2|0.01
30887|Confiture, autres fruits ou mélange de fruits, allégée en sucres (extra ou classique)|Confiture allégée en sucres|50|162|0.8|38|0.2|38|1.8|0.02
30888|Marmelade ou confiture d’autres agrumes ou mélange d’agrumes (extra ou classique)|Marmelade ou confiture d’agrumes|50|243|0.3|59.5|0.2|55.5|1|0.01
30889|Marmelade ou confiture d’orange, allégée en sucres||50|166|0.2|40.6|0.1|39.9|1|0.01
30900|Charcuterie (aliment moyen)|Charcuterie|119|241|18.6|1.9|17.5|0.7|0.3|2.22
30990|Confiture de mûre (extra ou classique)|Gelée de mûre|50|245|0.4|58.3|0.6|56.9|1.3|0.01
30991|Gelée de mûre (extra ou classique)|Gelée de mûre|50|245|0.5|60|0.3|57.4|0.7|0.01
30992|Confiture de rhubarbe (extra ou classique)|Confiture de rhubarbe|50|239|0.3|58.6|0.1|57.7|1.5|0.01
30993|Confiture de pêche (extra ou classique)|Confiture de pêche|50|242|0.3|59.5|0.1|57.4|1.2|0.01
30994|Confiture de figue (extra ou classique)|Confiture de figue|50|243|0.6|59.1|0.2|56.8|1.3|0.01
30995|Confiture de fraise, allégée en sucres|Confiture allégée|50|166|0.3|40.3|0.1|39.6|1.4|0.02
30996|Confiture d’abricot, allégée en sucres|Confiture allégée|50|167|0.4|40.5|0.1|39.5|1.3|0.03
30997|Confiture de framboise, allégée en sucres|Confiture allégée|50|167|0.7|39.2|0.1|37.9|3|0.02
30998|Gelée de framboise (extra ou classique)|Gelée de framboise|50|249|0.6|61|0.1|59.3|0.9|0.01
30999|Confiture ou marmelade, tout type de fruits, sans précision sur la teneur en sucres (aliment moyen)|Confiture ou Marmelade|50|235|0.4|57.1|0.3|55.7|1.3|0.01
31000|Barre chocolatée biscuitée|B ready, Lion, Kit kat, Twix, Mars, Milky way|120|492|5.6|61.4|24.1|43.3|3.7|0.33
31001|Barre chocolatée non biscuitée enrobée|Lion, Milky way, Mars|120|496|3.7|66.4|24.1|47|0.6|0.5
31002|Barre à la noix de coco, enrobée de chocolat|Bounty|120|475|3.9|60.2|23.8|53|3|0.5
31004|Chocolat au lait, tablette|Milka|120|550|7.5|58.9|30.8|56.3|2.9|0.2
31005|Chocolat noir 50 % de cacao environ, tablette|Poulain|120|521|6|53|29.6|46.3|8.3|0.04
31006|Confiture ou marmelade ou gelée, tout type de fruits, non allégée en sucres (aliment moyen)|Confiture ou Marmelade|50|244|0.3|59.3|0.3|57.7|1.3|0.01
31007|Chewing-gum, sucré|Malabar|71|360|0.2|86.4|0.7|68.1|4|0.01
31008|Miel||52|331|0.7|82.1|0|81.1|0|0.01
31009|Chocolat au lait aux céréales croustillantes, tablette||120|515|7.2|60.6|26.6|50.8|2.6|0.52
31010|Chocolat blanc, tablette|Galak|120|563|6.2|57.1|34.2|56|1|0.22
31012|Barre ou confiserie chocolatée au lait|Kinder chocolat, Kinder maxi|120|551|8.8|50.9|34.2|43.3|1.7|0.23
31013|Sorbet, bâtonnet|Oasis, pop|121|103|0.2|24.8|0.3|22.4|0.3|0.01
31014|Pâte de fruits||71|336|1.7|76.6|1.8|69.2|3.9|0.08
31016|Sucre blanc||52|399|0|99.7|0|99.7|0|0.01
31017|Sucre roux||52|393|0.1|98.1|0|97|0|0.07
31018|Chocolat au lait aux fruits secs (noisettes, amandes, raisins, praline), tablette||120|559|8.4|48.7|35.9|43.6|3.5|0.25
31020|Chocolat au lait sans sucres ajoutés, avec édulcorants, tablette|édulcoré light non sucré|120|487|5.8|54.2|34.6|11.3|2|0.34
31021|Ecorce d’orange confite||71|307|0.6|75.6|0.1|65.2|1.1|0.1
31023|Marron glacé||71|320|0.9|77.5|0.5|55.3|2.7|0.07
31024|Confiture de fraise (extra ou classique)|Confiture de fraise|50|248|0.2|60.5|0.5|60.1|0.7|0.02
31026|Chocolat blanc aux fruits secs (noisettes, amandes, raisins, praliné) , tablette||120|579|7.6|48|39.1|45.1|2.4|0.29
31027|Fruit confit||71|297|0.2|72.4|0.1|62.9|3.3|0.14
31028|Bonbon dragéifié|Dragibus, Mentos, Carensac, Skittles|71|378|0.5|89.9|1.9|71.9|0.1|0.1
31030|Chocolat noir sans sucres ajoutés, avec édulcorants, en tablette|édulcoré light non sucré|120|525|8.5|34.1|42.3|2|10.2|0.01
31032|Pâte à tartiner chocolat et noisette|Nutella|120|549|5|57.9|32.4|56.2|3.2|0.12
31034|Sirop d’érable||52|269|0|67.2|0.1|60.2|0|0.03
31035|Barre glacée chocolatée|Glace Snickers, Lion, Bounty, Mars, Nuts, Twix, Milky way, Crunch|122|354|4.8|37|20.5|28.8|1.4|0.23
31036|Dragée amande||71|465|5.2|75.7|14.7|68.3|4.6|0.03
31037|Confiture d’abricot (extra ou classique)|Confiture d’abricot|50|246|0.2|59.7|0.3|56.8|1.1|0.01
31038|Confiture de cerise (extra ou classique)|Confiture de cerise|50|238|0.5|58.1|0.2|57.5|1.1|0.01
31039|Marmelade d’orange ou confiture d’orange (extra ou classique)|Marmelade ou confiture d’orange|50|245|0.2|59.3|0.4|56.9|1.5|0.01
31040|Confiture de lait|Dulce de leche|50|340|6.8|61.7|7.3|49.7|0|0.32
31041|Confiserie au chocolat dragéifiée|Smarties, M&M’s, Maltesers|120|505|5.5|64.9|24.3|57.4|2|0.28
31042|Cacahuète enrobée de chocolat dragéifiée|M&M’s cacahuète|120|499|9.5|55.9|25|50.5|5.9|0.12
31044|Sucre vanillé||52|397|0.1|98.6|0.3|97.2|0.4|0.01
31046|Caramel liquide ou nappage caramel||52|324|0|81|0|61|0|0.01
31047|Gélifiant pour confitures||14|278|0|62|0|62|15|
31050|Guimauve ou marshmallow|Chamallow|71|336|3.3|80.7|0.1|69.9|0|0.08
31052|Praline||71|483|8.7|67.7|19.7|66.3||0
31053|Confiture de prune, par ex. mirabelle, quetsche, reine-claude (extra ou classique)|Confiture de reine claude|50|240|0.3|58.9|0.1|58|1.3|0.01
31054|Chewing-gum, sans sucres||71|206|0.2|76|0.2|0.1|1.9|0.03
31059|Bonbon dur et sucette|Chupa chups, berlingot ,violette, bêtises de Cambrai, sève de pin, miel, anis de Flavigny|71|384|0.2|95.3|0.2|70.4|0.9|0.09
31060|Bonbon gélifié|crocodiles, ourson, cola, Haribo, schtroumpf, tagada|71|339|4.9|76.9|0.5|58.4|1.5|0.02
31062|Confiture de framboise (extra ou classique)|Confiture de framboise|50|232|0.6|55.2|0.2|55.2|2.7|0.01
31063|Bouchée chocolat fourrage fruits à coques et/ou praliné|Schokobon bonbon de chocolat|120|558|9.1|51.5|34.7|46.2|2.1|0.34
31064|Édulcorant à la saccharine||52|5|1.2|0|0|0|0|1.07
31066|Rocher chocolat fourré praliné|Rocher Suchard, Ferrero, Rafaello|120|558|6.5|51.4|35.3|49.2|3.9|0.14
31067|Mélasse de canne||52|300|0|74.7|0.1|74.7|0|0.09
31068|Confiture de myrtille (extra ou classique)|Confiture de myrtilles|50|245|0.2|58.9|0.4|58.9|2.1|0.01
31069|Chocolat noir aux fruits (orange, framboise, poire), tablette||120|539|6.8|45.3|34.4|35.7|10.3|0.08
31070|Chocolat noir aux fruits secs (noisettes, amandes, raisins, praline), tablette||120|567|8.7|40.7|39|38.2|8.4|0.03
31071|Barre chocolatée aux fruits secs|Snickers, Nougatti, Nuts|120|494|7.2|57.6|26|45.1|1.5|0.38
31072|Chocolat noir fourrage confiseur à la menthe|After eight|120|445|2.9|70.2|16|69|4|0
31073|Gâteau moelleux fourré au chocolat et au lait, enrobé de chocolat, préemballé, rayon frais|Barre goûter frais au lait et chocolat avec génoise, Kinder pingui|120|449|6|42.4|28|35.5|1.6|0.22
31074|Chocolat noir 70 % de cacao environ, de dégustation, tablette||120|591|10.4|26.9|46.3|17.9|12.8|0.02
31076|Edulcorant à base de sucre et aspartame (petits morceaux)|Tutti free|52|398|0.8|98.7|0|98.7|0|0
31077|Fructose||52|399|0|99.8|0|95|0|0
31080|Chocolat noir fourré praliné, tablette||120|559|6.4|52.4|34.8|48.8|5.1|0.04
31081|Bonbon tendre, au caramel|caramel mou|71|415|2.2|79.1|10|59.8|0.2|0.56
31082|Préparation de fruits divers (en taux de sucres : confitures allégées en sucres < préparations de fruits < confitures)||50|195|0.5|47.3|0.2|46.2|1.9|0.03
31083|Confiture, autres fruits ou mélange de fruits (extra ou classique)|Confiture|50|244|0.4|59.8|0.1|57.3|1.5|0.02
31084|Chocolat au lait fourré au praliné, tablette||120|559|7.3|52.9|34.9|49.9|2.5|0.2
31085|Chocolat noir 40% de cacao et plus, à pâtisser, tablette||120|546|6.4|51.4|33.1|41.6|8.8|0.01
31087|Édulcorant à base d’extrait de stévia|Pure Via|52|1.2|0.2|0.3|0.2|0|0|2
31089|Sirop d’agave||52|318|0.2|78|0.5|68|0|0.01
31091|Bouchée/bonbon au chocolat fourrage gaufrettes ou biscuit|Kitkat ball|120|521|6.5|55.1|29.4|42.9|4.9|0.32
31092|Calisson d’Aix en Provence||71|440|8|59.8|18|49.6|3.1|0.03
31093|Guimauve ou marshmallow, enrobé de chocolat|Chamallow chocolat, ourson|71|383|4.4|67.5|10.5|56.4|0.5|0.08
31094|Bonbon dur, au caramel|Werther|71|416|1.3|86.6|7.1|72.7|0.1|0.87
31095|Gelée de groseille (extra ou classique)|Gelée de groseille|50|244|0.2|59.7|0|58.7|0.2|0.01
31097|Bonbon tendre|Régalad, Krema,Carambar, Mentos, Batna, Maoam|71|392|0.9|84.3|5.1|66.5|1.5|0.06
31098|Barre chocolat au lait avec nougat|Toblerone|120|532|5.8|60.5|29|60.1|2.9|0.11
31100|Barre céréalière pour petit déjeuner au lait, au chocolat ou non, enrichie en vitamines et minéraux|barre coco pops, barre frosties, barre lion, barre nesquik|123|382|7.1|79.5|3.2|28.1|4.5|0.54
31101|Barre céréalière "équilibre" aux fruits, enrichie en vitamines et minéraux|barre special k fruits|123|382|6.1|73.3|6.5|30.4|4.1|0.75
31102|Barre céréalière "équilibre" au chocolat, enrichie en vitamines et minéraux|barre special k chocolat, mini breaks special k, barre fitness|123|407|6|70.3|10.9|32.3|3.7|0.7
31104|Barre céréalière diététique hypocalorique|barre gerlinéa, barre nesvital|123|391|5.9|71|11.2|8.5|5.8|0.75
31106|Barre céréalière au chocolat|barre extra chocolat, barre granny, trésor stix, prince choco’barre|123|451|6.5|73|14.9|32.9|4.5|0.51
31109|Pollen, partiellement séché||14|358|21.9|52.5|4.2|36.5|11.3|0.22
31111|Pollen, frais|Pollen|14|304|17.5|42.3|5.2|26.8|9.1|0.02
31112|Bonbon gélifié à la réglisse, type rouleau ou batonnet|Zanzigliss, Rotella, Cocobat|71|347|3.6|75.6|1.6|46.3|8.2|1.05
31113|Barre céréalière aux fruits|barre extra, barre grany|123|379|5.5|74.1|7.1|29.6|3.8|0.63
31114|Barre céréalière aux amandes ou noisettes|barre grany|123|444|8.7|60.6|18.2|20.4|4.6|0.45
31115|Barre céréalière au chocolat et aux fruits|barre grany, barre balisto|123|419|5.7|70.4|11.8|34.8|4|0.56
31120|Chocolat, tablette (aliment moyen)||120|552|7.6|50.4|34.2|45.2|6|0.13
31121|Chewing-gum, sans précision sur la teneur en sucres (aliment moyen)||71|263|0.2|79.9|0.4|25.4|2.7|0.02
31122|Bonbon tendre, au caramel enrobé de chocolat|Michoko|71|446|3.3|69.6|16.8|55.5|1.8|0.4
31124|Bonbon dur type collier, sifflet, sucette, pastille, au dextrose|Pez|71|376|0|91.1|1.4|85.6|0|0.3
31125|Pastille rafraîchissante, sans sucres|Tic tac fresh +, Fisherman friend|71|241|0.1|96.3|0.7|0.2|0.4|0.03
31126|Pastille rafraîchissante, sucrée|Tic tac, Vichy|71|390|0.1|96.7|0.4|93.8|0.3|0.04
31127|Nougat tendre||71|437|7|69.3|13.9|60.8|3.3|0.04
31128|Bonbon dur et sucette, sans sucres|Ricola|71|235|0.1|96|0.4|0.1|0|0.07
31129|Préparation aux fruits divers (35% de fruits min, sucres et autre(s) ingrédient(s))|Préparation aux fruits|50|204|0.8|47.4|0.8|45|2.8|0.03
32000|Grains de blé soufflés au miel ou caramel, enrichis en vitamines et minéraux|smacks|124|390|7.3|82.8|2|33.8|5|0.01
32001|Céréales pour petit déjeuner chocolatées, non fourrées, enrichies en vitamines et minéraux|chocapic, chokella, nesquik, crunch, cookie crisp|124|393|8.2|74.7|5.1|22.5|7.1|0.3
32003|Céréales pour petit déjeuner (aliment moyen)|Céréales|124|402|8|73.2|7.2|21.2|6|0.6
32004|Muesli (aliment moyen)|Muesli|124|433|8.9|63.4|14.3|19.4|6.9|0.44
32005|Pétales de maïs nature, enrichis en vitamines et minéraux|corn flakes kellogg’s|124|368|6.9|80|1|7.6|5.5|1.01
32006|Riz soufflé nature, enrichi en vitamines et minéraux|rice krispies|124|388|6.7|86.3|1.2|7.9|2|1
32008|Céréales pour petit déjeuner riches en fibres, au chocolat, enrichies en vitamines et minéraux|weetabix choco, all-bran chocolat|124|389|9.2|71.9|4.7|19.5|9.7|0.19
32012|Riz soufflé chocolaté, non enrichi en vitamines et minéraux|riz soufflé choco rice|124|387|6|83.3|2.3|28.2|3.9|0.71
32013|Céréales pour petit déjeuner chocolatées, non fourrées, non enrichies en vitamines et minéraux|pétales de blé chocolat|124|387|8.6|77.7|3.2|26.8|6.1|0.28
32014|Pétales de maïs nature, non enrichis en vitamines et minéraux|corn flakes nature|124|372|6.9|82.4|0.7|4.1|4.6|1.82
32016|Céréales pour petit déjeuner fourrées au chocolat ou chocolat-noisettes, enrichies en vitamines et minéraux|trésor, lion, wild, crunch max, chocapic, chococrush|124|440|7.1|67|15|26.3|4.4|0.88
32017|Céréales pour petit déjeuner fourrées au chocolat ou chocolat-noisettes, non enrichies en vitamines et minéraux|day beak, x trem|124|457|7|67.2|17.2|29.1|2.3|0.47
32018|Céréales pour petit déjeuner fourrées au lait ou à la vanille, enrichies en vitamines et minéraux|crica lait, jumblies|124|429|10.4|63.9|13.4|26|4.9|0.56
32022|Pétales de céréales au chocolat, avec ou sans fruits à coque, enrichis en vitamines et minéraux|fitness, special k chocolat|124|399|8|74.5|6.3|19.2|6|0.75
32023|Pétales de céréales aux fruits, enrichis en vitamines et minéraux|special k fruits rouges, form|124|377|8.1|80.6|1.6|14.6|4.2|0.77
32025|Pétales de céréales aux fruits à coque, enrichis en vitamines et minéraux|clusters, fitness, gofree|124|392|8.2|73.5|5.5|23.2|6.4|1.04
32028|Pétales de céréales au chocolat, avec ou sans fruits à coque, non enrichis en vitamines et minéraux|form|124|413|7.6|73.6|8.4|20.6|4.9|0.56
32029|Pétales de céréales aux fruits, non enrichis en vitamines et minéraux|stylesse|124|378|8.4|79.7|1.6|12.7|5.4|0.84
32030|Pétales de céréales, nature, sucrées, enrichies en vitamines et minéraux|special k nature, fitness|124|372|8.5|77.7|1.5|12.6|6|0.85
32031|Céréales pour petit déjeuner, enrichies en vitamines et minéraux (aliment moyen)|Céréales|124|408|7.7|72.8|8.2|21.4|5.8|0.67
32032|Céréales pour petit déjeuner, non enrichies en vitamines et minéraux (aliment moyen)|Céréales|124|386|8.4|77.1|3.4|23.5|6|0.43
32033|Céréales pour petit déjeuner riches en fibres, aux fruits ou fruits à coque, enrichies en vitamines et minéraux|fitness, fruit n fibre, riz blé complet|124|395|8.6|64.5|9|23.3|9.5|0.72
32034|Céréales pour petit déjeuner riches en fibres, aux fruits ou fruits à coque, non enrichies en vitamines et minéraux|fibra, bran form|124|374|8.5|71.1|3.9|22.3|9.9|1.51
32035|Céréales pour petit déjeuner riches en fibres, nature, enrichies en vitamines et minéraux|weetabix|124|361|11.9|67.7|2.1|11.7|11.6|1.06
32036|Céréales pour petit déjeuner riches en fibres, nature, non enrichies en vitamines et minéraux|pétale blé complet riz|124|368|8.5|74.8|1.9|15.2|9.4|0.86
32037|Céréales pour petit déjeuner au chocolat et caramel, extrudées, enrichies en vitamines et minéraux|lion, jungle|124|410|8.1|74.7|7.2|23.9|6.4|0.47
32038|Céréales pour petit déjeuner au chocolat et caramel, extrudées, non enrichies en vitamines et minéraux|fusion duo|124|394|9.1|76.2|4.4|27|6.6|0.62
32039|Céréales pour petit déjeuner fourrées au lait ou à la vanille, non enrichies en vitamines et minéraux|day break, x trem|124|440|7.9|67.5|14.5|26.8|3.4|0.53
32040|Grains de blé soufflés au miel ou caramel, non enrichis en vitamines et minéraux|ble caramel souflle miel wizzy|124|382|8.9|77.6|2.5|32|6.5|0.02
32041|Mélange de flocons de céréales, nature, non enrichi en vitamines et minéraux|porridge flocons|124|341|10.2|61.7|3.2|1.5|12.4|0.01
32042|Pétales de céréales, nature, sucrées, non enrichies en vitamines et minéraux|form, petale riz|124|377|8|80.1|1.5|13.9|5.7|0.72
32043|Pétales de céréales, nature, sans sucres ajoutés, non enrichies en vitamines et minéraux|flakes|124|369|12.2|70.2|2.8|0.9|7.3|1.22
32107|Pétales de maïs glacés au sucre, non enrichis en vitamines et minéraux|corn flakes glaces sucre|124|381|6.2|85.4|1|23.4|2.8|1.2
32108|Muesli croustillant aux fruits, avec ou sans fruits à coque et/ou graines, non enrichi en vitamines et minéraux|jordans country crisp|124|442|8.7|62.7|15.7|22.4|7.1|0.12
32109|Muesli croustillant au chocolat, non enrichi en vitamines et minéraux|muesli pepites, muesli croustillant, muesli crunchy|124|446|9.2|64.7|15.1|21.5|6.8|0.31
32110|Muesli floconneux aux fruits, fruits à coque et/ou graines, enrichi en vitamines et minéraux|country store|124|378|9.5|68.9|5.3|20.3|7.4|0.32
32111|Muesli croustillant aux fruits, avec ou sans fruits à coque et/ou graines, enrichi en vitamines et minéraux|muesli crunchy, muesli extra, granola fitness, nourish petales|124|464|8.4|60.4|19.4|19.1|6.7|0.56
32112|Muesli croustillant au chocolat, enrichi en vitamines et minéraux|muesli extra pepites, muesli cruesli chocolat, muesli country crisp|124|469|8|61.9|19.7|22.3|5.3|0.49
32113|Muesli floconneux aux fruits, fruits à coque et/ou graines, sans sucres ajoutés, non enrichi|muesli bjorg, muesli golden, muesli alpen|124|374|10.3|59.8|8.1|13.3|8.9|0.02
32116|Céréales pour petit déjeuner très riches en fibres, nature, enrichies en vitamines et minéraux|all-bran fibre plus|124|327|13.4|43.3|3.8|10.4|33.1|0.51
32121|Pétales de maïs glacés au sucre, enrichis en vitamines et minéraux|frosties, crousti petal|124|381|4.2|88.6|0.5|36.4|2.3|0.81
32129|Boules de maïs soufflées au miel, non enrichies en vitamines et minéraux|boules miel, smileys, ballz|124|389|5.8|87.3|1.4|26.3|2|0.65
32130|Blé khorasan complet soufflé|kamut complet soufflé|124|378|6.7|80.5|2|23.4|4.4|0.03
32131|Riz soufflé chocolaté, enrichi en vitamines et minéraux|coco pops, crispy choc|124|382|6.8|81.8|2|18|4.5|0.62
32133|Boules de maïs soufflées au miel, enrichies en vitamines et minéraux|miel pops, mielak, miel nuts|124|384|5.6|86.6|0.9|22.9|3.2|0.89
32138|Muesli floconneux aux fruits, fruits à coque et/ou graines, non enrichi en vitamines et minéraux|jordan special muesli|124|371|10.6|60.9|7|11.7|9.8|0.06
32139|Muesli enrichi en vitamines et minéraux (aliment moyen)|Muesli|124|436|8.8|63.6|14.6|19.7|6.8|0.47
32140|Flocons d’avoine|quaker oats|124|369|10.6|57.7|7.8|1|11.2|0.01
32141|Muesli non enrichi en vitamines et minéraux (aliment moyen)|Muesli|124|409|9.6|61.8|11.6|17.2|8.4|0.09
32142|Céréales pour petit déjeuner au miel ou caramel, soufflées ou extrudées, enrichies en vitamines et minéraux|golden grahams, cheerios, cini loops|124|388|7.4|75.4|4.6|21.8|6.3|0.91
32143|Céréales pour petit déjeuner au miel ou caramel, soufflées ou extrudées, non enrichies en vitamines et minéraux|honey hoops mops|124|382|6.7|80.1|2.8|21.9|5|0.43
32144|Muesli croustillant aux fruits à coque et/ou graines uniquement, enrichi en vitamines et minéraux|kellogg’s nourish, petales extra pepites|124|433|9.8|63.3|13.8|14.7|8.3|0.56
32145|Muesli croustillant aux fruits à coque et/ou graines uniquement, non enrichi en vitamines et minéraux|country crisp, cruesli golden pepites|124|450|10|61.2|16.5|17.2|6.7|0.22
34000|Lapin, viande braisée|Lapin|17|197|30.4|0|8.4|0|0|0.09
34001|Lapin, viande crue||17|188|20.4|0.6|11.6|0|0|0.14
34002|Lapin, viande cuite|Lapin|17|167|20.5|0.5|9.2|0|0|0.16
34003|Lapin de garenne, viande crue|Lapin de garenne, viande, crue|17|108|21.8|0|2.3|0|0|0.13
34004|Lapin de garenne, viande cuite|Lapin de garenne|17|164|33|0|3.5|0|0|0.11
34500|Grenouille, cuisse, crue||37|70|16.2|0.7|0.3|0|0|0.14
34501|Grenouille, cuisse, grillée/poêlée|Grenouille, cuisse, cuite|36|96|21.9|0|0.9|0|0|0.22
36000|Poule, viande et peau crues|Poule, viande et peau, crue|125|255|17.6|0.4|20.3|0|0|0.18
36001|Poule, viande crue|Poule, viande , crue|125|142|21.3|0|6.3|0|0|0.2
36002|Poulet, cuisse, viande et peau crue|Poulet cru|125|192|17.3|0|13.5|0|0|0.22
36003|Poulet, viande crue|Poulet crue|125|109|20.9|0|2.9|0|0|0.19
36004|Poulet, cuisse, viande et peau rôtie/cuite au four|Poulet|125|205|25.9|0|11.3|0|0|0.23
36005|Poulet, viande et peau rôties/cuites au four|Poulet|125|204|28.9|0|9.9|0|0|0.4
36006|Poulet, cuisse, viande rôtie/cuite au four|Poulet|125|171|24.8|0|8|0|0|0.26
36007|Poulet blanc, viande et peau crues|Poulet cru|125|122|20.8|0|4.3|0|0|0.2
36008|Poulet fermier, viande et peau crues|Poulet cru|125|120|22|0|3.5|0|0|0.21
36014|Poule, cuisse crue|Poule, cuisse, crue|125|131|19.6|0|5.9|0|0|0.27
36016|Poulet, viande et peau crues|Poulet cru|125|173|21.5|0.3|9.5|0|0|0.15
36017|Poulet, filet sans peau cru|Poulet cru|125|110|23.4|0|1.5|0|0|0.11
36018|Poulet, filet sans peau grillé/poêlé|Poulet|125|141|30.1|0|2|0|0|0.14
36019|Poulet, haut de cuisse, viande crue|Poulet cru|125|116|19.7|0|4.1|0|0|0.24
36020|Poulet éviscéré sans abats, cru|Poulet cru|125|210|18.6|0|15.1|0|0|0.18
36022|Poulet, pilon cru|Poulet pilon cru|125|155|18.1|0|9.2|0|0|0.27
36023|Poulet, aile, viande et peau crues|Poulet cru|125|181|20.4|0|11|0|0|0.22
36024|Poulet, cuisse, viande crue|Poulet cru|125|114|19.3|0|4|0|0|0.23
36027|Nuggets ou croquette panée de poulet, préemballé|Poulet, croquette panée ou Nuggets|6|250|15.6|19.4|11.6|1.3|2.4|1.37
36029|Poulet, poitrine, viande et peau crues|Poulet poitrine cru|125|167|20.9|0|9.2|0|0|0.16
36030|Poulet, cuisse, viande bouillie/cuite à l’eau|Poulet|125|188|24.8|0.7|9.5|0|0|0.23
36031|Poulet, cuisse, viande et peau bouillie/cuite à l’eau|Poulet|125|187|26.1|0.3|9.1|0.1|0|0.18
36032|Poulet, poitrine, viande et peau rôties/cuites au four|Poulet poitrine|125|189|29.8|0|7.8|0|0|0.18
36033|Poulet, aile, viande et peau rôties/cuites au four|Poulet|125|247|23.8|0|16.9|0|0|0.25
36035|Poulet, manchons marinés, préemballés, rôtis/cuits au four|Poulet, manchons marinés|6|213|22.4|2.1|12.6|0.6|0.9|1.69
36036|Escalope panée, viennoise ou milanaise, poulet, cuite|Poulet, escalope panée|6|339|7.2|21.7|24|1.9|3.4|1.26
36037|Poulet, cuisse, viande et peau crues bio|Poulet cru bio|125|193|18.1|0|13.3|0|0|0.19
36038|Poulet, cuisse, viande et peau crues label rouge|Poulet cru label rouge|125|173|19.1|0|10.6|0|0|0.21
36039|Poulet, filet sans peau cru, bio|Poulet cru bio|125|118|24.6|0|1.8|0|0|0.1
36040|Poulet, filet sans peau cru, label rouge|Poulet cru label rouge|125|113|25.2|0|1|0|0|0.1
36041|Poulet, filet sans peau grillé/poêlé, bio|Poulet bio|125|144|31.1|0|1.8|0|0|0.12
36042|Volaille, viande cuite (aliment moyen)||16|152|27.8|0|4.4|0|0|0.2
36050|Chapon, viande et peau crues|Chapon, viande et peau, cru|17|195|19.9|0|12.8|0|0|0.14
36051|Chapon, viande et peau rôties/cuites au four|Chapon, viande et peau|17|221|29|0|11.7|0|0|0.12
36100|Caille, viande et peau crues|Caille, viande et peau, crue|17|140|19.6|0|6.8|0|0|0.13
36101|Caille, viande crue|Caille, viande, crue|17|128|21.8|0|4.5|0|0|0.13
36102|Caille, viande et peau cuites|Caille|17|206|26.8|0|10.9|0|0|0.13
36200|Canard, viande et peau rôties/cuites au four|Canard, viande et peau|17|331|19|0|28.4|0|0|0.15
36201|Canard, viande crue|Canard, viande, crue|17|127|18.3|0|6|0|0|0.19
36202|Canard, viande rôtie/cuite au four|Canard, viande|17|194|23.3|0|11.2|0|0|0.39
36203|Canard, cuisse avec peau, sans os, crue||17|104|18.7|0.3|3.1||0|0.26
36204|Canard, viande et peau crues|Canard, viande et peau, cru|17|273|17.4|0|22.6|0|0|0.14
36205|Canard, magret grillé/poêlé|Canard, magret|17|188|26.7|0|9.1|0|0|1.09
36206|Canard, magret cru|Canard, magret, cru|17|337|17.9|0.1|29.4|0.1|0|0.21
36300|Dinde, viande et peau crues|Dinde, viande et peau, crue|126|137|21.6|0|5.6|0|0|0.28
36301|Dinde, viande crue|Dinde, viande, crue|126|108|22.6|0|1.9|0|0|0.3
36302|Dinde, viande rôtie/cuite au four|Dinde, viande|126|151|29.1|0|3.8|0|0|0.25
36304|Dinde, escalope crue|Dinde, escalope, crue|126|108|23.7|0|1.5|0|0|0.28
36305|Dinde, cuisse, viande et peau crues|Dinde, cuisse, viande et peau, crue|126|149|19.7|0|7.8|0|0|0.23
36306|Dinde, escalope grillée/poêlée|Dinde, escalope|126|124|28.5|0|1.1|0|0|0.16
36307|Dinde, cuisse, viande crue|Dinde, cuisse, viande sans peau, crue|126|108|21.3|0|2.5|0|0|0.31
36308|Dinde, escalope rôtie/cuite au four|Dinde, escalope|126|139|30.1|0|2.1|0|0|0.25
36310|Dinde, aile crue|Dinde, aile, crue|126|192|20.2|0|12.3|0|0|0.14
36318|Escalope panée, viennoise ou milanaise, dinde, cuite|Dinde, escalope viennoise ou milanaise ou escalope panée|6|211|14.1|13.5|10.9|1.1|1.3|1.03
36401|Faisan, viande crue|Faisan, viande, cru|69|126|23.2|0|3.7|0|0|0.1
36402|Faisan, viande rôtie/cuite au four|Faisan, viande|69|239|32.4|0|12.1|0|0|0.11
36403|Faisan, viande et peau crues|Faisan, viande et peau, cru|69|164|23.2|0|8|0|0|0.09
36500|Oie, viande crue||17|155|22.8|0|7.1|0|0|0.22
36501|Oie, viande et peau crues|Oie, viande et peau, crue|17|366|15.9|0|33.6|0|0|0.18
36502|Oie, viande rôtie/cuite au four|Oie, viande|17|230|29|0|12.7|0|0|0.19
36503|Oie, viande et peau rôties/cuites au four|Oie, viande et peau|17|298|25.2|0|21.9|0|0|0.18
36600|Pigeon, viande crue|Pigeon, cru|17|213|18|0|15.7|0|0|0.13
36602|Pigeon, viande rôtie/cuite au four|Pigeon|17|213|23.9|0|13|0|0|0.14
36603|Gibier à plumes, viande, cuit (aliment moyen)|Gibier|69|203|24.9|0|11.5|0|0|0.69
36700|Pintade, viande crue|Pintade, crue|17|128|22|0|4.5|0|0|0.17
36702|Pintade, poitrine crue|Pintade, poitrine, crue|17|107|25.1|0|0.7|0|0|0.13
36703|Pintade, cuisse crue|Pintade, cuisse, crue|17|118|22.8|0.2|2.9|0.2|0|0.18
36800|Autruche, viande crue|Autruche|17|159|20.2|0|8.7|0|0|0.18
36801|Autruche, viande cuite|Autruche cuite|17|168|26.2|0|7.1|0|0|0.2
36900|Volaille, cuite (aliment moyen)|Volaille|16|167|27.3|0|6.4|0|0|0.25
37000|Base de pizza (pâte et sauce à la crème), crue|Base de pizza à la crème|14|261|7.7|51.1|2.6|1.8|1|1.75
37001|Pâte à pizza, préemballée, crue|Pâte à pizza crue|105|240|7|44.2|3.5|1.4|2.2|1.31
37002|Base de pizza (pâte et sauce à la tomate), crue|Base de pizza tomatée|14|232|6.9|44.6|2.7|1.5|1|1.75
38104|Chips, beignet ou pétale à la crevette|Chips de crevette|35|508|3.1|63.7|26.6|7.1|1|1.53
38105|Chips de maïs ou tortilla chips, aromatisé|Doritos|35|499|6.5|59.1|25.4|2.8|4.2|1.49
38106|Biscuit ou cracker apéritif, soufflé, goût pomme de terre|Chipster, Monster munch|35|475|4.6|60.6|23|1.4|3.7|3.08
38107|Biscuit ou cracker apéritif, mini bretzel ou sticks|Mini bretzel ou sticks|35|376|11.2|73.7|3.1|2|4.3|4.43
38109|Biscuit apéritif, mini-chou fourré, préemballé|Biscuit apéritif pomme de terre et soja|35|651|9.8|28.2|54.7|5.5|1.4|1.49
38399|Biscuit ou cracker apéritif (aliment moyen)|Biscuit apéro|35|480|10.2|61.2|20.9|4.4|3.3|2.59
38401|Biscuit ou cracker apéritif, à base de blé, au fromage|Monaco|35|519|14.8|47|29.4|4.4|3.9|1.88
38402|Biscuit ou cracker apéritif, à base de blé, nature ou aromatisé|Tuc|35|499|10.4|59.1|23.8|5.5|3.1|2.32
38403|Biscuit ou cracker apéritif, à base de blé, nature, allégé en matière grasse|Biscuit apéritif crackers nature allégé en matière grasse|35|410|6.5|73.1|9.3|4|3.7|3
38404|Biscuit ou cracker apéritif, soufflé, goût cacahuète|Curly|35|487|13.3|54.8|22.9|3.1|4|1.88
38405|Biscuit ou cracker apéritif, tuile, à base de pomme de terre|Pringles|35|521|4.6|59.1|28.8|2.9|3.3|1.62
38406|Cacahuète enrobée d’un biscuit salé ou aromatisé, pour apéritif|Twinuts|35|518|15.8|45.4|29.7|4.5|3.2|2.82
38407|Biscuit ou cracker apéritif, feuilleté (flûtes, torsades, palmiers…), sans fromage|Biscuit apéritif feuilleté|35|476|10.9|59.7|20.7|1.7|3.7|2.55
38408|Biscuit apéritif, crêpe dentelle fourrée, préemballée|Crêpe dentelle au fromage|35|555|9.3|48.8|35.6|14.2|1.2|1.73
38410|Biscuit ou cracker apéritif, feuilleté (flûtes, torsades, palmiers…), au fromage|Biscuit apéritif feuilleté fromage|35|524|13.1|50.2|29.6|2.1|2.2|2.53
38411|Biscuit ou cracker apéritif, à base de blé, assortiment||35|501|8.9|58.2|25.3|6.9|2.8|1.88
38413|Biscuit ou cracker apéritif, gaufrette fourrée||35|585|10.4|39.6|42.4|9.4|2.2|1.86
38414|Gressin, au sésame|Gressins|35|443|12.8|59.3|15.7|3.1|4.6|1.7
38415|Gressin, au sésame, allégé en matière grasse|Gressins|35|427|14|56.8|13.9|1.9|6.8|1.81
38416|Biscuit ou cracker apéritif, à base de riz et cacahuètes enrobées, mélange japonais||35|409|10.8|72|8.3|10.1|1.9|1
38417|Chips de maïs ou tortilla chips, nature||35|488|6.1|62.6|22.5|1.1|4.3|0.88
38419|Biscuit ou cracker apéritif, soufflé, goût bacon||35|513|6.5|62.2|25.9|1.6|2.5|2.2
38420|Biscuit ou cracker apéritif, soufflé, nature||35|464|7.2|64|19.2|3.7|3.5|2.67
38421|Biscuit ou cracker apéritif, soufflé, goût fromage||35|510|7.3|57.6|27.3|3.3|2.6|2.24
38422|Biscuit ou cracker apéritif, soufflé, sans précision (aliment moyen)||35|535|10.5|48.8|32.6|9.6|2.1|1.61
38500|Croûton, à l’ail, aux fines herbes ou aux oignons, préemballé|Croûton|19|484|8.9|59|22.9|4.3|3.4|2.56
38501|Croûton, au fromage, préemballé||19|535|8.2|52.3|32|4|2.7|1.7
39001|Milkshake, de restauration rapide|Milk-shake|89|126|3.4|17.4|4.7|13.6|0.7|0.21
39200|Crème dessert au chocolat, rayon frais|Danette, Petit Nesquik, Petits filous choco, Cremeuh les 2 vaches|89|121|3.5|17.9|3.5|15.4|1.5|0.16
39206|Mousse au chocolat (base laitière), rayon frais|La Laitière, Danette mousse|89|155|5.1|20.3|5.5|19.3|1.8|0.18
39209|Crème caramel, rayon frais|La Laitière, Bonne Maman|89|155|4.8|21|5.7|19.3|0.3|0.15
39210|Mousse au chocolat traditionnelle, rayon frais|Bonne Maman, La Fermière, Michel & Augustin, Malo|92|319|7.4|23.8|21.1|21.4|2.7|0.28
39211|Crème aux œufs (petit pot de crème chocolat, vanille, etc.), rayon frais|Nestlé La Laitière petit pot de crème|89|162|4.3|17.5|8.1|12.9|0.9|0.14
39212|Riz au lait vanille, cannelle ou nature, rayon frais|La Laitière, Bonne Maman|89|121|3|18.9|3.4|10.8|1.2|0.11
39213|Crème brûlée, rayon frais|La Laitière, Rians|89|269|4.4|17.5|20.1|16.3|0.3|0.11
39214|Crème dessert à la vanille, appertisée|Mont Blanc|89|133|3.9|21.1|3.6|16|0.5|0.17
39215|Ile flottante, rayon frais|La Laitière|89|131|4.7|21.4|3|19.4|0.1|0.12
39216|Clafoutis aux fruits, rayon frais|La Laitière|92|198|5.2|29.4|6.4|22.1|1.5|0.19
39218|Semoule au lait, rayon frais|La Laitière|89|132|3.4|18.9|4.7|12.8|0.3|0.11
39220|Liégeois aux fruits, rayon frais|La Laitière, Nestlé Le Viennois|92|145|1.1|17.7|7.3|16.5|1.4|0.05
39229|Crème dessert à la vanille, rayon frais|Danette|89|103|3|16.2|2.9|13.8|0.1|0.12
39230|Crème dessert, rayon frais (aliment moyen)|Danette|89|138|3.5|17.4|5.8|14.9|0.8|0.14
39233|Fondant au chocolat noir et crème anglaise, rayon frais|Rians|92|211|4.5|19|13|14||0.1
39234|Gâteau au chocolat, coeur fondant, rayon frais|Gâteau mœlleux au chocolat|92|373|6.6|41.2|19.5|30.4|3.1|0.14
39235|Mousse liégeoise (chocolat, café, caramel ou vanille), rayon frais|Nestlé Le Viennois mousse|89|177|3.8|19.2|9.3|17.7|0.6|0.13
39236|Pain perdu||92|226|6|30.8|8.4|14.1|1.1|1.22
39246|Crème dessert au café, rayon frais|Danette|89|118|2.9|17.3|4.1|14.4|0.1|0.16
39247|Crème dessert au caramel, rayon frais|Danette|89|108|2.9|18.1|2.7|14.2|0.1|0.19
39248|Mousse au chocolat végétale, rayon frais|Andros Gourmand & végétal|91|262|6.7|24.3|14|23.1|5.1|0.36
39249|Mousse aux fruits, au fromage frais, 0% MG, sucrée, avec édulcorants, enrichie en calcium, rayon frais|Mousse aux fruits|89|52|6.2|5.5|0.1|4.3|1.2|0.09
39250|Mousse aux fruits, au fromage frais, sucrée, rayon frais|Mousse aux fruits|89|144|5|14.4|7.4|11.6|0|0.1
39251|Riz au lait, au caramel, rayon frais|La Laitière|89|146|3|24.5|4|16.5|0.1|0.16
39252|Riz au lait, rhum raisins, rayon frais|La Laitière|89|133|3|22.3|3.4|15.1|0.3|0.13
39253|Mousse au chocolat ou café, sur ganache, rayon frais||89|360|4.6|17.5|29.7|15|2.7|0.14
39254|Crème dessert au chocolat et billes de céréales chocolatées, rayon frais|Danette pop, Mix n croc Choco crac, Choco billes, Crick crack choc|89|140|3.9|22.5|3.8|19.3|0.4|0.18
39400|Lait de poule, sans alcool||92|88|4.5|8.1|4.2|8.1|0|0.14
39401|Pêche melba||106|119|2.1|18.8|3.6|18.2|1.5|0.06
39500|Glace à l’eau ou sorbet ou crème glacée, tout parfum (aliment moyen)||107|249|2.7|32|11.9|25.3|1.1|0.14
39502|Dessert glacé type mystère ou vacherin|Glace, meringue, dôme|106|226|2.9|32.9|9|29.1|1.1|0.11
39503|Glace ou crème glacée, bâtonnet enrobage chocolat|Esquimau, Magnum, Mega, Best, Toblerone, Colosse, Daim, Trium, Haagen-Dazs, Nuii, Côte d’or, Ferrero rocher|122|329|3.3|33.3|20|27.8|1.2|0.17
39505|Crème dessert, appertisée (aliment moyen)|Crème dessert conserve|89|136|3.5|21.5|3.5|16.4|2.1|0.13
39506|Crème dessert au chocolat, appertisée|Mont Blanc|89|138|3.2|21.8|3.4|16.8|3.6|0.1
39509|Glace ou crème glacée, cône (taille standard)|Cornet, Extrême, Cornetto|122|290|3.5|36.8|13.5|25.1|1.5|0.13
39511|Crème dessert, rayon frais ou appertisée (aliment moyen)|Crème dessert conserve|89|138|3.5|17.6|5.8|15|0.8|0.14
39512|Dessert glacé type sundae|Sunday|106|211|2.4|30.8|8.7|27|0.3|0.22
39515|Glace ou crème glacée, en bac|La laitière, Carte d’or, vrac|122|191|2.5|26.1|8.4|21.9|1.5|0.12
39516|Dessert glacé feuilleté, à partager|Viennetta, Passionata, Traviata, Feuilles craquantes|106|242|2.4|27.3|13.6|23.5|0.8|0.14
39517|Glace au yaourt|Frozen yogurt|122|126|3.5|22.7|2.2|20.7|1.5|0.09
39518|Omelette norvégienne||106|212|3.6|34.8|6.5|32.7|0.2|0.15
39519|Poire belle Hélène||106|196|2.7|23.5|9.6|21|2.8|0.04
39520|Glace ou crème glacée, gourmande, en bac|Ben & Jerry’s, Häagen-Dazs|122|231|3.3|29.4|11|24.8|0.9|0.19
39521|Glace ou crème glacée, gourmande, en pot|Ben & Jerry’s, Häagen-Dazs, Grom|122|256|3.9|29.2|13.6|24.9|1|0.22
39522|Glace ou crème glacée, mini cône|Extrême mini, Cornetto mini|122|351|3.9|40.2|19|28.1|2|0.15
39523|Glace ou crème glacée, pot individuel|Mini pot, Häagen-Dazs, Ben & Jerry’s|122|233|3.6|23.3|13.8|18.9|0.7|0.16
39524|Sorbet, en bac|Carte d’or, La laitière, vrac|121|122|0.4|28.7|0.6|24.9|1|0.04
39525|Sorbet, pot individuel||121|126|0.5|28.4|1|25.5|1|0.06
39526|Glace à l’eau|Batonnet, fusée, tube, Pirulo, Calippo, Nestea, Twister, Kim, Yeti|121|84|0.2|20.5|0.2|19.4|0.3|0.02
39527|Glace ou crème glacée, bac ou pot (aliment moyen)||122|171|2.8|25|6.5|21.5|1.5|0.11
39528|Sorbet, cône||121|216|1.8|38.2|5.8|27.7|1.9|0.09
39529|Nougat glacé||106|249|4.5|26.4|13.4|23|2.4|0.09
39530|Citron givré ou orange givrée (sorbet)||106|133|0.1|29.1|1.8|24.4|0|0.03
39531|Glace ou crème glacée, petit pot enfant|Kidcup, cup|122|170|2.3|24.9|6.6|21.8|0.7|0.14
39532|Coupe glacée type café ou chocolat liégeois||106|210|2.7|28.7|9.2|25.8|0.9|0.15
39533|Bûche glacée|Bûchette|106|219|2.8|29.8|9.6|25.6|1|0.16
39534|Coupe glacée parfum pêche Melba ou poire Belle-Hélène||106|160|1.5|28.9|4.1|23.8|0.9|0.08
39535|Glace ou crème glacée, bâtonnet enrobage fruits|Solero|122|160|1.5|26.8|5.1|22.2|0.4|0.09
39700|Crème anglaise, préemballée|Crème anglaise|51|97|3.4|14.8|2.5|12.9|1|0.13
39710|Crème pâtissière instantanée, reconstituée|Crème pâtissière|92|120|3.8|18|3.6|15.3|0|0.2
40002|Cervelle, agneau, crue||127|121|10.4|0.5|8.6||0|0.28
40003|Cervelle, agneau, cuite|Cervelle, agneau|127|142|12.6|0.2|10.2||0|0.34
40004|Cervelle, porc, braisée|Cervelle, porc|127|174|12.4|0|13.8|0|0|0.33
40005|Cervelle, porc, crue||127|128|10.3|1|9.2||0|0.3
40006|Cervelle, veau, crue||127|116|10.3|0.3|8.2||0|0.32
40007|Cervelle, veau, cuite|Cervelle, veau|127|135|11.5|0.6|9.6||0|0.39
40052|Coeur, bœuf, cru|Cœur, bœuf, cru|127|103|18.5|0.6|3|0|0|0.2
40053|Coeur, bœuf, cuit|Cœur, bœuf|127|133|23|0|4.5|0|0|0.15
40054|Coeur, poulet, cru|Cœur, poulet|127|149|15.6|0.7|9.3||0|0.19
40055|Coeur, dinde, cru|Cœur, dinde|127|135|16.7|0.4|7.4|0|0|0.32
40056|Coeur, poulet, cuit|Cœur, poulet, cuit|127|177|26.4|0.1|7.9||0|0.12
40057|Coeur, dinde, cuit|Cœur, dinde, cuit|127|167|24.9|0|7.5|0|0|0.35
40058|Coeur, agneau, cru|Cœur, agneau, cru|127|118|16.5|0.2|5.7|0.2|0|0.22
40059|Coeur, agneau, cuit|Cœur, agneau|127|179|25|1.9|7.9||0|0.16
40060|Coeur, porc, cru|Cœur, porc|127|114|17.3|1.3|4.4|0|0|0.14
40062|Coeur, veau, cru|Cœur, veau|127|105|17.2|0.1|4||0|0.19
40102|Foie, agneau, cru||127|137|21.8|0.2|5.5|0.2|0|0.14
40103|Foie, agneau, cuit|Foie, agneau|127|162|23|4.4|5.8||0|0.31
40104|Foie, génisse, cru||127|136|21|3.3|4.3|0|0|0.15
40105|Foie, génisse, cuit|Foie, génisse|127|165|26.3|2.2|5.7|0|0|0.19
40106|Foie, veau, cru||127|120|15.5|5.6|3.4|0|0|0.16
40107|Foie, veau, cuit|Foie, veau|127|140|19|9.2|3||0|0.21
40108|Foie, volaille, cru||127|134|21.5|1.2|4.8|0|0|0.22
40109|Foie, volaille, cuit||127|164|25.8|0|6.4|0|0|0.25
40110|Foie, lapin, cru||127|134|19|5.4|4|3.8|0|0.17
40111|Foie, poulet, cru||127|114|16.9|0.7|4.8|0|0|0.18
40113|Foie, porc, cuit|Foie, porc|127|159|26|3.8|4.4||0|0.12
40115|Foie, dinde, cru||127|123|18.3|0|5.5|0|0|0.33
40116|Foie, poulet, cuit|Foie, poulet|127|160|24.5|0.9|6.5|0|0|0.19
40118|Foie, dinde, cuit|Foie, dinde|127|182|27|0|8.2|0|0|0.25
40119|Foie, porc, cru||127|124|20.6|1.1|4.2|1.1|0|0.34
40120|Foie, oie, cru||127|129|16.4|6.3|4.3||0|0.35
40121|Foie, canard, cru||127|131|18.7|3.5|4.6||0|0.35
40201|Langue, veau, cuite|Langue, veau|127|237|21|0|17|0|0|0.16
40202|Langue, bœuf, crue||127|195|16.8|0.8|13.8|0.3|0|0.17
40203|Langue, bœuf, cuite|Langue, bœuf|127|236|23.7|0.2|15.6|0|0|0.16
40204|Langue, veau, crue||127|181|16.9|0.8|12.2||0|0.23
40205|Langue, porc, crue||127|222|16.3|0.5|17.2|0|0|0.28
40207|Langue, agneau, crue|Langue agneau|127|167|15.4|1.8|10.9|0.2|0|0.25
40302|Ris, agneau, cru||127|148|14.8|0.2|9.8|0|0|0.19
40303|Ris, agneau, cuit|Ris, agneau|127|228|22.8|0.2|15.1||0|0.13
40304|Ris, veau, cru||127|96|17.2|0|3.1|0|0|0.17
40305|Ris, veau, braisé ou grillé/poêlé|Ris, veau|127|174|21|9.5|5.8|0|0|0.15
40401|Rognon, cuit (aliment moyen)|Rognon|127|165|26.3|0|6.7|0|0|0.25
40402|Rognon, bœuf, cru||127|96|17.1|0.8|2.6|0|0|0.42
40403|Rognon, bœuf, cuit|Rognon, bœuf|127|171|27|0|7|0|0|0.24
40404|Rognon, porc, cru||127|100|16.5|1.1|3.2|0|0|0.3
40405|Rognon, porc, cuit|Rognon, porc|127|144|25.4|0|4.7|0|0|0.2
40406|Rognon, agneau, braisé|Rognon, agneau|127|131|23.7|1|3.6|0|0|0.38
40407|Rognon, agneau, cru||127|94|14.7|1.1|3.4|0.2|0|0.52
40408|Rognon, veau, braisé ou grillé/poêlé|Rognon, veau|127|167|26|0|7|0|0|0.28
40409|Rognon, veau, cru||127|94|15.8|0.8|3.1||0|0.45
40502|Tripes, bœuf, crues||127|82|12.1|0|3.7|0|0|0.24
40600|Sang, bœuf, cru||127|82|19.5|0.8|0.1|0.8|0|0.6
40601|Abat, cuit (aliment moyen)|Abat|127|159|27.4|2.2|4.6|0.1|0.2|0.97
40700|Gésier, poulet, cru|Gésier, poulet|127|99|16.8|0|3.5|0|0|0.19
40701|Gésier, canard, confit, appertisé|Gésier, canard|127|148|32.4|0|2.1|0.1|0.5|1.92
42000|Substitut de repas hypocalorique, crème dessert|Crème dessert Gerlinéa|128|89|6.4|9.3|2.8|6.6|1.2|0.21
42003|Substitut de repas hypocalorique, prêt à boire|Repas comlet Gerlinéa|128|88|6.8|9.8|2.5|7.2|0.2|0.19
42004|Substitut de repas hypocalorique, poudre reconstituée avec lait écrémé|Repas Gerlinéa|128|79|6.1|9.3|1.7|8.9|1.2|0.43
42005|Substitut de repas hypocalorique, poudre reconstituée avec lait écrémé, type milkshake|repas Gerlinéa milk-shake|128|87|6.2|10.1|2.3|9.9|0.6|0.19
42200|Lécithine de soja||14|779|0|8|83|3.3|0|0.04
42501|Poudre cacaotée pour bébé|Poudre cacaotée pour bébé infantile|64|396|8.5|85|1.9|44.5|2.2|0.04
42603|Plat légumes, avec féculent et viande/poisson, dès 6/8 mois|Plat légumes, avec féculent et viande/poisson, dès 6-8 mois, petit pot bébé|94|59|3.6|5.9|1.6|1.6|3.3|0.2
42604|Plat légumes, avec féculent et viande/poisson, dès 8/12 mois|Plat légumes, avec féculent et viande/poisson, dès 8-12 mois, petit pot bébé|94|55|2.8|6.8|1.3|1.4|2.5|0.24
42605|Plat légumes, avec féculent et viande/poisson, dès 12 mois|Plat légumes, avec féculent et viande/poisson, dès 12 mois, petit pot bébé|94|76|2.5|8.9|2.9|0.9|1.9|0.24
42606|Plat légumes, avec féculent et viande/poisson, dès 18 mois|Plat légumes, avec féculent et viande/poisson, dès 18 mois, petit pot bébé|94|67|2.8|9|1.8|1.4|1.6|0.32
51500|Meloukhia, feuilles de corète séchées, en poudre||39|239|23|12.7|1.8|6.9|40|0.17
51502|Meloukhia, sauce, artisanale||46|215|1.1|1.4|21|1.2|8.4|0.95
51510|Frik (blé dur immature concassé), cru||32|323|9.6|55.8|2.2|0|19.3|0.01
51511|Frik (blé dur immature concassé), cuit, sans sel ajouté|Frik (blé dur immature concassé), cuit, non salé|33|76|2|14|0.5|0|3.5|0.01
51550|Feuille de brick ou khatfa, préemballée|Feuille de brick|105|283|7|59|1.5|2|2.5|3.25
53100|Banane plantain, crue|Banane plantain|61|132|1.3|29.6|0.4||2.3|0.01
53101|Banane plantain, cuite|Banane plantain cuite|10|125|0.8|28.9|0.2|14|2.3|0.01
53200|Taro, tubercule, cru||10|105|1.5|22.4|0.2|0.4|4.1|0.03
53201|Taro, tubercule, cuit|Taro, tubercule|10|131|0.5|29.5|0.1|0.5|5.1|0.04
53502|Igname, pelée, crue|Igname, crue|10|111|1.5|23.7|0.2|0.5|4.1|0.02
53503|Igname, épluchée, bouillie/cuite à l’eau|Igname|10|109|1.5|23.6|0.1|0.5|3.9|0.02
53672|Igname, crue||10|111|1.2|23.9|0.2||4.1|0.02
54031|Manioc, racine crue||10|157|1.4|36.3|0.3|1.7|1.8|0.04
54034|Manioc, racine cuite|Manioc|10|135|0.7|32.8|0||0.4|
54035|Gari, semoule de manioc fermentée et séchée||32|340|1.1|81.6|0.7||1.4|0.15
54500|Fruit à pain, cru||99|105|1.1|22.2|0.2|11|4.9|0.01
58100|Gombo, fruit, cru||61|31|1.9|3.8|0.2|1.5|3.2|0.02
58103|Gombo, fruit, cuit|Gombo|65|22|1.9|2|0.2|2|2.5|0.01
76000|Eau minérale Abatilles, embouteillée, plate, faiblement minéralisée (Arcachon, 33)|Abatilles|80|0|0|0|0|0|0|0.02
76001|Eau minérale Aix-les-Bains, embouteillée, plate, faiblement minéralisée (Aix-les-Bains, 73)|Aix-les-Bains|80|0|0|0|0|0|0|0
76002|Eau minérale Aizac, embouteillée, gazeuse, faiblement minéralisée (Aizac, 07)|Aizac|80|0|0|0|0|0|0|0
76004|Eau minérale Amanda, embouteillée, plate, riche en sels minéraux (St-Amand, 59)|Amanda|80|0|0|0|0|0|0|0.01
76006|Eau minérale Arcens, embouteillée, gazeuse, moyennement minéralisée (Arcens, 07)|Arcens|80|0|0|0|0|0|0|0
76007|Eau minérale Ardesy, embouteillée, gazeuse, riche en sels minéraux (Ardes, 63)|Ardesy|80|0|0|0|0|0|0|0.06
76010|Eau minérale Celtic, embouteillée, gazeuse ou plate, très faiblement minéralisée (Niederbronn, 67)|Celtic|80|0|0|0|0|0|0|0
76011|Eau minérale Chambon, embouteillée, plate, faiblement minéralisée (Chambon, 45)|Chambon|80|0|0|0|0|0|0|0
76012|Eau minérale Chantemerle, embouteillée, plate, faiblement minéralisée (Le Pestrin, 07)|Chantemerle|80|0|0|0|0|0|0|0
76013|Eau minérale Chateauneuf, embouteillée, gazeuse, riche en sels minéraux (Chateauneuf, 63)|Chateauneuf|80|0|0|0|0|0|0|0.04
76014|Eau minérale Chateldon, embouteillée, gazeuse, riche en sels minéraux (Chateldon, 63)|Chateldon|80|0|0|0|0|0|0|0
76015|Eau minérale Clos de l’Abbaye, embouteillée, plate, moyennement minéralisée (St-Amand, 59)|Clos de l’Abbaye|80|0.1|0|0|0|0|0|0.01
76016|Eau minérale Contrex, embouteillée, plate, riche en sels minéraux (Contrexéville, 88)|Contrex|80|0|0|0|0|0|0|0
76017|Eau minérale Dax, embouteillée, plate, moyennement minéralisée (Dax, 40)|Dax|80|0.3|0|0.1|0|0|0|0.03
76018|Eau minérale Didier, embouteillée, gazeuse, riche en sels minéraux (Martinique)|Didier|80|0|0|0|0|0|0|0.03
76019|Eau minérale Didier, embouteillée, plate, riche en sels minéraux (Martinique)|Didier|80|0|0|0|0|0|0|0
76020|Eau minérale Evian, embouteillée, plate, faiblement minéralisée (Evian, 74)|Evian|80|0|0|0|0|0|0|0
76022|Eau minérale Hépar, embouteillée, plate, riche en sels minéraux (Vittel, 88)|Hépar|80|0|0|0|0|0|0|0
76023|Eau minérale Hydroxydase, embouteillée, gazeuse, riche en sels minéraux (Le Breuil sur Couze, 63)|Hydroxydase|80|1|0|0|0|0|0|0.06
76024|Eau minérale Vernière, embouteillée, gazeuse, moyennement minéralisée (Les Aires, 34)|Vernière|80|0|0|0|0|0|0|0
76025|Eau minérale Luchon, embouteillée, plate, faiblement minéralisée (Luchon, 31)|Luchon|80|0|0|0|0|0|0|0
76027|Eau minérale Mont-Roucous, embouteillée, plate, très faiblement minéralisée (Lacaune, 81)|Mont-Roucous|80|0|0|0|0|0|0|0
76029|Eau minérale Orée du bois, embouteillée, plate, moyennement minéralisée (St-Amand, 59)|Orée du bois|80|0|0|0|0|0|0|0.01
76030|Eau minérale Orezza, embouteillée, gazeuse, moyennement minéralisée (Rapaggio, 20B)|Orezza|80|0|0|0|0|0|0|0
76031|Eau minérale Parot, embouteillée, gazeuse, moyennement minéralisée (St-Romain-le-Puy, 42)|Parot|80|0|0|0|0|0|0|0.02
76032|Eau minérale Plancoet, embouteillée, gazeuse ou plate, faiblement minéralisée (Plancoet, 22)|Plancœt|80|0|0|0|0|0|0|0.01
76033|Eau minérale Propiac, embouteillée, plate, riche en sels minéraux (Propiac, 26)|Propiac|80|0.9|0|0|0|0|0|0.17
76034|Eau minérale Puits St-Georges, embouteillée, gazeuse, moyennement minéralisée (St-Romain-le-Puy, 42)|Puits St-Georges|80|0|0|0|0|0|0|0.01
76035|Eau minérale Quézac, embouteillée, gazeuse, moyennement minéralisée (Quézac, 48)|Quézac|80|0|0|0|0|0|0|0
76036|Eau minérale Reine des basaltes, embouteillée, gazeuse, moyennement minéralisée (Asperjoc, 07)|Reine des basaltes|80|0|0|0|0|0|0|0
76037|Eau minérale Rozana, embouteillée, gazeuse, riche en sels minéraux (Beauregard, 63)|Rozana|80|0|0|0|0|0|0|0.11
76038|Eau minérale Sail-les-Bains, embouteillée, plate, faiblement minéralisée (Sail-les-Bains, 42)|Sail-les-Bains|80|0|0|0|0|0|0|0.01
76039|Eau minérale Salvetat, embouteillée, gazeuse, moyennement minéralisée (La Salvetat, 34)|Salvetat|80|0.1|0|0|0|0|0|0
76043|Eau minérale St-Amand, embouteillée, gazeuse ou plate, moyennement minéralisée (St-Amand, 59)|St-Amand|80|0|0|0|0|0|0|0.01
76044|Eau minérale St-Antonin, embouteillée, plate, riche en sels minéraux (St-Antonin-Noble-Val, 82)|St-Antonin|80|0.1|0|0|0|0|0|0
76046|Eau minérale St-Diéry, embouteillée, gazeuse, riche en sels minéraux (St-Diéry, 63)|St-Diéry|80|0|0|0|0|0|0|0.02
76047|Eau minérale Ste-Marguerite, embouteillée, gazeuse, moyennement minéralisée (St-Maurice, 63)|Ste-Marguerite|80|0|0|0|0|0|0|0.04
76049|Eau minérale St-Yorre, embouteillée, gazeuse, riche en sels minéraux (Saint-Yorre, 03)|St-Yorre|80|0|0|0|0|0|0|0.05
76050|Eau minérale Thonon, embouteillée, plate, faiblement minéralisée (Thonon, 74)|Thonon|80|0|0|0|0|0|0|0
76052|Eau minérale Vals-Vivaraise, embouteillée, gazeuse, moyennement minéralisée (Vals, 07)||80|0|0|0|0|0|0|
76053|Eau minérale Ventadour, embouteillée, gazeuse, faiblement minéralisée (Le Pestrin, 07)|Ventadour|80|0.1|0|0|0|0|0|0
76054|Eau minérale Vernet, embouteillée, gazeuse, faiblement minéralisée (Prades, 07)|Vernet|80|0|0|0|0|0|0|0
76055|Eau minérale Vichy Célestins, embouteillée, gazeuse, riche en sels minéraux (Saint-Yorre, 03)|Vichy Célestins|80|0.1|0|0|0|0|0|0.04
76056|Eau minérale Vittel, embouteillée, plate, moyennement minéralisée (Vittel, 88)|Vittel|80|0.1|0|0|0|0|0|0
76057|Eau minérale Volvic, embouteillée, plate, faiblement minéralisée (Volvic, 63)|Volvic|80|0|0|0|0|0|0|0
76058|Eau minérale Volvic active, embouteillée, gazeuse, faiblement minéralisée (Volvic, 63)|Volvic active|80|0|0|0|0|0|0|0
76059|Eau minérale Wattwiller, embouteillée, gazeuse ou plate, faiblement minéraliséee (Wattwiller, 68)|Wattwiller|80|0|0|0|0|0|0|0
76060|Eau minérale Perrier, embouteillée, gazeuse, faiblement minéralisée (Vergèse, 30)|Perrier|80|0|0|0|0|0|0|0
76061|Eau minérale Badoit, embouteillée, gazeuse, moyennement minéralisée (St-Galmier, 42)|Badoit|80|0|0|0|0|0|0|0.01
76062|Eau minérale Avra, embouteillée, plate, faiblement minéralisée (Grèce)|Avra|80|0|0|0|0|0|0|0
76063|Eau minérale Beckerich, embouteillée, plate, faiblement minéralisée (Luxembourg)|Beckerich|80|0|0|0|0|0|0|0
76065|Eau minérale Chaudfontaine, embouteillée, plate, faiblement minéralisée (Belgique)|Chaudfontaine|80|0|0|0|0|0|0|0.01
76066|Eau minérale Christinen Brunnen, embouteillée, plate, moyennement minéralisée (Allemagne)|Christinen Brunnen|80|0|0|0|0|0|0|0.05
76067|Eau minérale Courmayeur, embouteillée, plate, riche en sels minéraux (Italie)|Courmayeur|80|0|0|0|0|0|0|0
76069|Eau minérale Levissima, embouteillée, plate, faiblement minéralisée (Italie)|Levissima|80|0|0|0|0|0|0|0
76070|Eau minérale Luso, embouteillée, plate, très faiblement minéralisée (Portugal)|Luso|80|0|0|0|0|0|0|0
76071|Eau minérale Néro, embouteillée, plate, faiblement minéralisée (Grèce)|Néro|80|0|0|0|0|0|0|0.01
76072|Eau minérale Penacova, embouteillée, plate, très faiblement minéralisée (Portugal)|Penacova|80|0|0|0|0|0|0|0
76074|Eau minérale San Bernardo, embouteillée, gazeuse ou plate, très faiblement minéralisée (Italie)|San Bernardo|80|0|0|0|0|0|0|0
76075|Eau minérale San Pellegrino, embouteillée, gazeuse, moyennement minéralisée (Italie)|San Pellegrino|80|0|0|0|0|0|0|0.01
76076|Eau minérale Spa-Reine, embouteillée, gazeuse ou plate, moyennement minéralisée (Belgique)|Spa-Reine|80|0|0|0|0|0|0|0
76078|Eau minérale Valvert, embouteillée, plate, faiblement minéralisée (Belgique)|Valvert|80|0|0|0|0|0|0|0
76079|Eau minérale Appollinaris, embouteillée, plate, riche en sels minéraux (Allemagne)|Appollinaris|80|0|0|0|0|0|0|0.02
76081|Eau minérale Biovive, embouteillée, plate, faiblement minéralisée (Dax, 40)|Biovive|80|0|0|0|0|0|0|0
76082|Eau minérale La Cairolle, embouteillée, plate, riche en sels minéraux (Les Aires, 34)|La Cairolle|80|0.4|0|0.1|0|0|0|0
76083|Eau minérale Cilaos, embouteillée, gazeuse, riche en sels minéraux (Cilaos, 974)|Cilaos|80|0|0|0|0|0|0|0
76085|Eau minérale La Française, embouteillée, plate, riche en sels minéraux (Propiac, 26)|La Française|80|0.5|0|0|0|0|0|0.16
76086|Eau minérale Montcalm, embouteillée, plate, très faiblement minéralisée (Auzat, 09)|Montcalm|80|0|0|0|0|0|0|0
76087|Eau minérale Montclar, embouteillée, plate, faiblement minéralisée (Montclar, 04)|Montclar|80|0|0|0|0|0|0|0
76088|Eau minérale Nessel, embouteillée, gazeuse, moyennement minéralisée (Soultzmatt, 68)|Nessel|80|0.3|0|0.1|0|0|0|0.01
76089|Eau minérale Ogeu, embouteillée, gazeuse, faiblement minéralisée (Ogeu-les-Bains, 64)|Ogeu|80|0.1|0|0|0|0|0|0.01
76090|Eau minérale Ogeu, embouteillée, plate, faiblement minéralisée (Ogeu-les-Bains, 64)|Ogeu|80|0.1|0|0|0|0|0|0
76091|Eau minérale Prince Noir, embouteillée, plate, riche en sels minéraux (St-Antonin-Noble-Val, 82)|Prince Noir|80|0|0|0|0|0|0|0
76092|Eau minérale St-Alban, embouteillée, gazeuse, moyennement minéralisée (St-Alban, 42)|St-Alban|80|0|0|0|0|0|0|0
76093|Eau minérale St-Géron, embouteillée, gazeuse, moyennement minéralisée (St-Géron, 43)|St-Géron|80|0.3|0|0.1|0|0|0|0.01
76094|Eau minérale St-Michel-de-Mourcairol, embouteillée, gazeuse, moyennement minéralisée (Les Aires, 34)|St-Michel-de-Mourcairol|80|0.3|0|0.1|0|0|0|0
76095|Eau minérale Treignac, embouteillée, plate, très faiblement minéralisée (Treignac, 19)|Treignac|80|0|0|0|0|0|0|0
76096|Eau minérale Vals, embouteillée, gazeuse, moyennement minéralisée (Vals-les-Bains, 07)|Vals|80|0.1|0|0|0|0|0|0
76097|Eau minérale Vauban, embouteillée, plate, moyennement minéralisée (St-Amand-les-Eaux, 59)|Vauban|80|0.3|0|0.1|0|0|0|0.01
76101|Eau minérale Mont-Blanc, embouteillée, plate, faiblement minéralisée (Italie)|Mont-Blanc|80|0|0|0|0|0|0|0
76102|Eau minérale Eden (La Goa), embouteillée, plate, faiblement minéralisée (Suisse)|Eden|80|0|0|0|0|0|0|0
76103|Eau minérale Velleminfroy, embouteillée, gazeuse ou plate, riche en sels minéraux (Chatenois, 70)|Velleminfroy|80|0|0|0|0|0|0|0
96778|Pâte à pizza, préemballée, cuite|Pâte à pizza|105|321|7.8|54.6|7.1|3.3|2.5|1.7
96781|Amidon de riz||12|343|0.6|85|0||0|
`;
