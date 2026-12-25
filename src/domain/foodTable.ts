/**
 * Valeurs moyennes usuelles pour 100 g, arrondies, saisies à la main (pas un extrait de Ciqual).
 * Glucides hors fibres. Colonnes : nom|kcal|protéines|glucides|lipides|portion en g|libellé.
 * L'identifiant d'un aliment découle de son nom : renommer une ligne la détache des favoris.
 */
export const FOOD_TABLE = `
Pomme|53|0.3|11.6|0.3|150|1 pomme
Banane|90|1.1|20|0.3|120|1 banane
Poire|55|0.4|12|0.2|160|1 poire
Orange|46|0.9|9|0.2|150|1 orange
Clémentine|47|0.8|9.5|0.2|70|1 clémentine
Pamplemousse|38|0.7|7.5|0.1|150|1/2 fruit
Citron|28|0.8|3.5|0.3|60|1 citron
Kiwi|58|1.1|11|0.6|75|1 kiwi
Fraises|33|0.7|6|0.3|150|1 bol
Framboises|42|1.2|5|0.6|125|1 barquette
Myrtilles|55|0.8|11|0.4|100|1 bol
Cerises|64|1.1|14|0.2|125|1 bol
Raisin|70|0.7|16|0.3|125|1 grappe
Pêche|41|0.9|8.5|0.2|140|1 pêche
Nectarine|44|1.1|9|0.2|140|1 nectarine
Abricot|45|0.9|9|0.2|45|1 abricot
Prune|48|0.7|10|0.3|60|1 prune
Melon|33|0.8|7|0.2|200|1/2 melon
Pastèque|33|0.6|7.5|0.1|250|1 tranche
Ananas|52|0.5|11.5|0.2|150|2 tranches
Mangue|64|0.7|14|0.3|150|1/2 mangue
Figue fraîche|68|0.9|14.5|0.3|50|1 figue
Datte séchée|290|2|68|0.4|24|3 dattes
Pruneau|240|2.2|55|0.5|40|4 pruneaux
Abricot sec|250|3.1|55|0.5|40|5 abricots
Raisins secs|305|3|71|0.6|30|1 poignée
Compote sans sucre ajouté|52|0.3|11.5|0.2|100|1 pot
Avocat|170|1.8|2.5|16.5|80|1/2 avocat
Tomate|19|0.9|2.8|0.2|120|1 tomate
Tomates cerises|26|1.1|4|0.4|100|10 tomates
Concombre|13|0.7|1.8|0.1|100|1 portion
Salade verte|15|1.3|1.4|0.3|80|1 bol
Mâche|19|2|0.9|0.4|50|1 bol
Roquette|25|2.6|2.1|0.7|40|1 bol
Carotte crue|37|0.8|7|0.3|100|1 carotte
Carottes cuites|33|0.7|5.7|0.3|150|1 portion
Courgette cuite|18|1.1|2|0.4|150|1 portion
Aubergine cuite|32|0.9|5|0.3|150|1 portion
Poivron rouge|30|1|5|0.3|120|1 poivron
Brocoli cuit|29|2.6|2.3|0.5|150|1 portion
Chou-fleur cuit|24|1.8|2.3|0.4|150|1 portion
Chou de Bruxelles cuit|40|3|4|0.5|150|1 portion
Haricots verts cuits|29|1.9|3.5|0.2|150|1 portion
Petits pois cuits|74|5|9.5|0.5|150|1 portion
Épinards cuits|26|3|1|0.5|150|1 portion
Champignons de Paris|24|2.8|1.8|0.4|100|1 portion
Oignon|38|1.2|7|0.2|60|1/2 oignon
Poireau cuit|27|1|4|0.3|150|1 portion
Fenouil|20|1.2|2.5|0.2|100|1 portion
Endive|16|1|2.4|0.1|100|1 endive
Radis|15|0.8|2|0.1|80|1 botte
Betterave cuite|46|1.7|8.5|0.1|100|1 portion
Potiron cuit|27|1|5|0.2|200|1 portion
Butternut cuite|42|1|8.5|0.2|200|1 portion
Asperges cuites|24|2.4|1.8|0.3|150|1 portion
Maïs en conserve|98|3|17|1.7|80|1 portion
Patate douce cuite|80|1.6|17|0.1|180|1 portion
Pomme de terre cuite à l’eau|80|1.8|17|0.1|200|1 portion
Purée de pommes de terre|95|2|13.5|3.3|200|1 portion
Frites|290|3.8|35|14|150|1 portion
Pommes de terre rissolées|175|2.5|24|7|150|1 portion
Riz blanc cuit|140|2.8|31|0.4|180|1 assiette
Riz complet cuit|140|3|28|1|180|1 assiette
Pâtes cuites|140|5|28|0.7|200|1 assiette
Pâtes complètes cuites|135|5.5|25|0.9|200|1 assiette
Semoule cuite|140|4.6|28|0.5|180|1 assiette
Boulgour cuit|105|3.5|20|0.4|180|1 assiette
Quinoa cuit|120|4.4|19.5|1.9|180|1 assiette
Gnocchis cuits|155|3.8|32|0.8|200|1 assiette
Lentilles cuites|115|9|16|0.5|180|1 portion
Pois chiches cuits|140|8.3|18|2.8|150|1 portion
Haricots rouges cuits|115|8.5|15|0.6|150|1 portion
Haricots blancs cuits|110|8|14|0.6|150|1 portion
Baguette|275|9|56|1.4|50|1/5 baguette
Pain de campagne|255|8.5|50|1.4|50|1 tranche
Pain complet|245|9|44|2|50|1 tranche
Pain aux céréales|270|10|45|4|50|1 tranche
Pain de mie|275|8|49|4.2|30|1 tranche
Pain de mie complet|255|9|42|4.2|30|1 tranche
Biscotte|390|11|73|5|20|2 biscottes
Galette de riz|385|8|81|3|18|2 galettes
Tortilla de blé|310|8|50|8|60|1 tortilla
Croissant|410|8|45|21.5|55|1 croissant
Pain au chocolat|420|8|46|22|65|1 pain au chocolat
Brioche|370|8.5|52|14|40|1 tranche
Pain aux raisins|330|7|48|12|100|1 pièce
Crêpe nature|205|6.5|28|7|50|1 crêpe
Galette de sarrasin|175|5.5|32|2|80|1 galette
Flocons d’avoine|370|13|59|7|50|1 bol
Muesli|365|10|62|7|50|1 bol
Granola|455|9.5|58|19|50|1 bol
Corn flakes|375|7.5|83|0.9|35|1 bol
Lait demi-écrémé|46|3.3|4.8|1.5|200|1 verre
Lait écrémé|34|3.4|4.9|0.1|200|1 verre
Lait entier|65|3.2|4.8|3.6|200|1 verre
Boisson au soja nature|38|3.4|1|2|200|1 verre
Boisson à l’avoine|45|0.6|7.5|1.2|200|1 verre
Boisson à l’amande sans sucre|15|0.5|0.3|1.2|200|1 verre
Yaourt nature|58|4|5|2.5|125|1 pot
Yaourt nature 0 %|42|4.5|5.5|0.1|125|1 pot
Yaourt aux fruits|90|3.4|13.5|2.3|125|1 pot
Yaourt grec|115|5|4.5|8.5|150|1 pot
Yaourt au soja nature|50|4|2|2.4|100|1 pot
Skyr nature|60|10.5|4|0.2|150|1 pot
Fromage blanc 0 %|46|7.5|4|0.1|100|1 portion
Fromage blanc 3 %|75|7.2|3.8|3.2|100|1 portion
Petit-suisse|115|9|3.5|7|60|1 petit-suisse
Comté|418|27|0.5|34|30|1 part
Emmental|380|28|0.5|29|30|1 part
Gruyère râpé|385|28|1|30|20|1 poignée
Camembert|280|20|0.5|22|30|1 part
Brie|330|18|0.5|28|30|1 part
Roquefort|370|19|1|32|30|1 part
Fromage de chèvre frais|205|12|2|16.5|30|1 part
Bûche de chèvre|290|18|1|24|30|1 part
Mozzarella|255|18|1.5|19.5|60|1/2 boule
Feta|265|15|1.5|22|40|1 part
Parmesan|395|33|1|29|15|1 cuillère à soupe
Reblochon|320|20|0.5|27|30|1 part
Raclette|355|23|1|29|60|2 tranches
Œuf dur|145|12.5|0.7|10|60|1 œuf
Œuf au plat|185|13|0.7|14.5|60|1 œuf
Omelette nature|165|11.5|0.7|13|120|2 œufs
Poulet, blanc cuit|145|29.5|0.5|2.5|120|1 blanc
Poulet, cuisse cuite|205|25|0.2|11.5|130|1 cuisse
Dinde, escalope cuite|140|30|0.5|2|120|1 escalope
Steak haché 5 % cuit|150|25|0.2|5.5|100|1 steak
Steak haché 15 % cuit|230|24|0.2|15|100|1 steak
Bœuf, bavette cuite|200|27|0.2|10|120|1 pièce
Bœuf, rumsteck cuit|165|29|0.2|5.5|120|1 pièce
Rôti de bœuf|160|28|0.5|5|100|2 tranches
Veau, escalope cuite|155|31|0.2|3.2|120|1 escalope
Porc, filet mignon cuit|155|27|0.3|5|120|1 portion
Porc, côte cuite|230|28|0.2|13|130|1 côte
Agneau, gigot cuit|210|27|0.2|11|120|1 portion
Canard, magret cuit|230|27|0.3|13.5|120|1/2 magret
Jambon blanc|115|20.5|1|3|45|1 tranche
Jambon cru|230|27|0.5|13.5|30|2 tranches
Blanc de dinde en tranches|105|21.5|1.2|1.5|40|1 tranche
Lardons fumés|270|16.5|1|22|50|1 poignée
Saucisson sec|420|26|2|34|30|5 tranches
Saucisse de Toulouse cuite|285|18|1|23|125|1 saucisse
Merguez cuite|285|17|1.5|23.5|60|1 merguez
Chorizo|420|22|3|35.5|30|5 tranches
Pâté de campagne|320|14|3|28|40|1 tranche
Rillettes|430|15|0.5|41|30|1 portion
Saumon cuit|215|23|0|13.5|120|1 pavé
Saumon fumé|180|22.5|0.5|9.8|40|1 tranche
Cabillaud cuit|90|20.5|0|0.8|130|1 filet
Colin cuit|90|19.5|0|1.2|130|1 filet
Truite cuite|165|22|0|8.5|130|1 filet
Thon en conserve au naturel|112|25.5|0|1|70|1/2 boîte
Thon frais cuit|150|29|0|3.8|120|1 pavé
Sardines à l’huile|215|24|0.3|13|70|1/2 boîte
Maquereau cuit|240|22|0|17|100|1 filet
Crevettes cuites|95|21.5|0.3|0.9|100|1 portion
Moules cuites|115|17|5|3|150|1 portion
Surimi|105|8|13|2.3|50|3 bâtonnets
Poisson pané|215|12.5|18|10|100|2 pièces
Tofu nature|130|13.5|2|7.5|100|1 portion
Tempeh|175|18|5|8.5|100|1 portion
Seitan|135|25|5|1.7|100|1 portion
Falafel|275|10|24|13.5|80|4 falafels
Houmous|290|7|11|23|40|2 cuillères
Tarama|480|7|8|46.5|30|2 cuillères
Guacamole|165|1.7|4|15|40|2 cuillères
Tapenade|280|1.5|4|28|20|1 cuillère
Huile d’olive|900|0|0|100|10|1 cuillère à soupe
Huile de colza|900|0|0|100|10|1 cuillère à soupe
Beurre|745|0.7|0.6|82|10|1 noix
Beurre demi-sel|730|0.7|0.6|80.5|10|1 noix
Crème fraîche 30 %|300|2.3|2.8|31|30|1 cuillère
Crème légère 15 %|165|2.8|4.2|15|30|1 cuillère
Lait de coco|190|1.8|3|19|100|1/2 brique
Mayonnaise|715|1.2|2|78|15|1 cuillère à soupe
Ketchup|105|1.3|23.5|0.2|15|1 cuillère à soupe
Moutarde|150|7|4|11|10|1 cuillère à café
Vinaigrette|460|0.6|4|49|15|1 cuillère à soupe
Sauce tomate|55|1.5|7|2|100|1 portion
Pesto|450|5|5|45.5|25|1 cuillère
Sauce soja|65|8|8|0.1|10|1 cuillère
Amandes|620|22|8|53|25|1 poignée
Noix|690|15|7|66|25|1 poignée
Noisettes|665|15|7|62|25|1 poignée
Noix de cajou|600|18|27|46.5|25|1 poignée
Pistaches|600|21|17|48|25|1 poignée
Cacahuètes grillées salées|610|26|14|49|25|1 poignée
Beurre de cacahuète|620|25|14|51|15|1 cuillère à soupe
Graines de chia|445|19|5|31|10|1 cuillère à soupe
Graines de tournesol|605|21|14|50|15|1 cuillère à soupe
Olives vertes|150|1.2|0.8|15.5|30|10 olives
Chocolat noir 70 %|570|8|36|42|20|2 carrés
Chocolat au lait|545|7.5|57|31.5|20|2 carrés
Pâte à tartiner|540|6|57|31|15|1 cuillère à soupe
Miel|325|0.4|81|0|10|1 cuillère à café
Confiture|250|0.4|61|0.1|20|1 cuillère
Sucre|400|0|100|0|5|1 morceau
Sirop d’érable|265|0|66|0.1|20|1 cuillère à soupe
Biscuits secs|440|7|74|12.5|25|3 biscuits
Cookie au chocolat|490|5.5|62|24|40|1 cookie
Madeleine|440|6|52|23|25|1 madeleine
Barre de céréales|410|6|68|12|25|1 barre
Chips|540|6|51|34|30|1 petit bol
Glace à la vanille|200|3.5|24|10|60|1 boule
Sorbet|125|0.4|30|0.3|60|1 boule
Crème dessert au chocolat|130|3.5|20|4|100|1 pot
Mousse au chocolat|180|4.5|22|8|60|1 pot
Tarte aux pommes|255|2.8|36|10.5|120|1 part
Gâteau au chocolat|410|6|46|22|80|1 part
Quiche lorraine|270|9.5|18|17.5|150|1 part
Pizza margherita|235|10|31|7.5|200|1/2 pizza
Pizza reine|230|11|28|7.8|200|1/2 pizza
Hamburger|255|13|27|10.5|150|1 burger
Cheeseburger|265|14|25|12|160|1 burger
Kebab|225|12|19|11|350|1 sandwich
Sandwich jambon-beurre|275|11|34|10|200|1 sandwich
Croque-monsieur|270|14|24|13|150|1 croque
Lasagnes à la bolognaise|140|7.5|13|6.2|300|1 part
Hachis parmentier|125|7|11|5.8|300|1 part
Ratatouille|60|1.2|5.5|3.3|200|1 portion
Couscous au poulet|130|8|15|3.8|350|1 assiette
Paella|140|8|18|3.7|300|1 assiette
Chili con carne|115|8.5|9|4.2|300|1 assiette
Blanquette de veau|125|12|4|6.7|250|1 assiette
Bœuf bourguignon|120|13|3.5|5.5|250|1 assiette
Curry de poulet|125|12|5|6.3|250|1 assiette
Sushi|150|6|25|2.6|200|6 pièces
Nems|225|8|22|11|100|2 nems
Taboulé|165|4|24|5.5|150|1 portion
Salade de riz|140|4|20|4.8|200|1 portion
Soupe de légumes|38|1|5.5|1|300|1 bol
Gratin dauphinois|140|3.5|13|8|200|1 part
Café noir|2|0.1|0.3|0|100|1 tasse
Thé nature|1|0|0.2|0|200|1 tasse
Cappuccino|45|2.3|4|2.2|180|1 tasse
Jus d’orange|44|0.7|9.5|0.1|200|1 verre
Jus de pomme|45|0.1|11|0.1|200|1 verre
Soda au cola|42|0|10.5|0|330|1 canette
Soda sans sucre|1|0|0.1|0|330|1 canette
Limonade|38|0|9.5|0|250|1 verre
Bière blonde|43|0.4|3|0|250|1 demi
Vin rouge|85|0.1|0.5|0|125|1 verre
Vin blanc|82|0.1|1.5|0|125|1 verre
Champagne|82|0.2|1.5|0|125|1 coupe
`;
