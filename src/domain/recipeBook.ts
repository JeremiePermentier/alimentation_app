/**
 * Catalogue de recettes. Première ligne : id|nom|minutes|parts|couleurs|drapeaux
 * (v = végétarien, m = petit-déjeuner, l = pratique le midi, s = collation, d = dessert, e = entrée, p = soupe, a = salade, f = poisson, b = viande, t = pâtes, r = riz, z = pizza, w = sandwich). Puis les ingrédients, pesés crus sauf mention contraire,
 * « identifiant:grammes:libellé » (un nombre est un code Ciqual), et enfin les étapes.
 */
export const RECIPE_BOOK = `
bol-saumon|Bol saumon, riz et avocat|25|2|rWOGK|lfr
9119:140:Riz basmati cru;26036:240:Pavé de saumon cru;avocat:140:Avocat;concombre:150:Concombre;11104:20:Sauce soja;15010:6:Graines de sésame
Faites cuire le riz, puis laissez-le tiédir.
Saisissez le saumon à la poêle, 3 à 4 minutes de chaque côté, sans matière grasse.
Coupez l’avocat et le concombre en tranches.
Répartissez le tout dans deux bols, arrosez de sauce soja et parsemez de sésame.

dahl|Dahl de lentilles corail|30|4|oOWRG|v
20535:280:Lentilles corail sèches;18041:200:Lait de coco;20169:400:Tomates concassées en boîte;oignon:120:Oignon;11000:8:Ail;11005:8:Curry en poudre;huile-de-colza:10:Huile de colza
Faites revenir l’oignon et l’ail hachés dans l’huile, puis ajoutez le curry.
Versez les lentilles rincées, les tomates, le lait de coco et 40 cl d’eau.
Laissez mijoter 20 minutes en remuant. Salez en fin de cuisson.

salade-pois-chiches|Salade de pois chiches et feta|10|2|lBGRW|vla
20532:265:Pois chiches en boîte, égouttés;feta:80:Feta;tomates-cerises:200:Tomates cerises;concombre:200:Concombre;20238:40:Oignon rouge;huile-d-olive:15:Huile d’olive;2007:20:Jus de citron
Rincez et égouttez les pois chiches.
Coupez les tomates, le concombre et l’oignon.
Mélangez avec l’huile et le citron, puis émiettez la feta par-dessus.

omelette-herbes|Omelette aux champignons|15|1|bYYBG|v
22000:165:Œufs (3);champignons-de-paris:100:Champignons;beurre:8:Beurre;11014:5:Persil frais
Faites dorer les champignons émincés dans le beurre.
Versez les œufs battus, salez, poivrez et laissez prendre à feu doux.
Ajoutez le persil, pliez l’omelette et servez.

porridge|Porridge banane et myrtilles|10|1|bWYPB|vm
flocons-d-avoine:50:Flocons d’avoine;lait-demi-ecreme:250:Lait demi-écrémé;banane:100:Banane;myrtilles:50:Myrtilles;miel:8:Miel
Faites chauffer les flocons dans le lait 5 minutes en remuant.
Ajoutez la banane en rondelles, les myrtilles et le miel.

tartine-avocat|Tartine avocat et œuf|10|1|lBGWY|vm
pain-complet:70:Pain complet;avocat:80:Avocat;22000:55:Œuf (1);2007:5:Jus de citron
Faites cuire l’œuf 6 minutes dans l’eau bouillante, puis écalez-le.
Écrasez l’avocat avec le citron, salez et poivrez.
Tartinez le pain grillé et ajoutez l’œuf coupé en deux.

bol-fromage-blanc|Fromage blanc, granola et fruits rouges|5|1|rWWBR|vm
fromage-blanc-3:200:Fromage blanc 3 %;granola:40:Granola;framboises:80:Framboises;miel:8:Miel
Versez le fromage blanc dans un bol.
Ajoutez les framboises, le granola et le miel juste avant de manger.

pancakes|Pancakes à la banane|20|2|oBYBR|vm
banane:200:Bananes;22000:110:Œufs (2);flocons-d-avoine:80:Flocons d’avoine;11046:4:Levure chimique;huile-de-colza:6:Huile de colza
Mixez les bananes, les œufs, les flocons et la levure.
Laissez reposer 5 minutes.
Faites cuire de petites louches 2 minutes de chaque côté dans une poêle huilée.

skyr-kiwi|Skyr, kiwi et noix|5|1|lWGBY|vm
skyr-nature:200:Skyr nature;13021:150:Kiwis;flocons-d-avoine:40:Flocons d’avoine;15005:15:Noix;miel:8:Miel
Versez le skyr dans un bol et mélangez-le avec les flocons.
Ajoutez les kiwis en morceaux, les noix concassées et le miel.

avoine-nuit|Avoine de la veille aux framboises|5|1|rWYRB|vm
flocons-d-avoine:50:Flocons d’avoine;skyr-nature:100:Skyr nature;lait-demi-ecreme:120:Lait demi-écrémé;framboises:80:Framboises;15034:10:Graines de lin
La veille, mélangez les flocons, le skyr, le lait et les graines de lin dans un bocal.
Fermez et laissez une nuit au réfrigérateur.
Le matin, ajoutez les framboises et mangez froid.

porridge-pomme|Porridge pomme et cannelle|10|1|oWYBG|vm
flocons-d-avoine:50:Flocons d’avoine;lait-demi-ecreme:250:Lait demi-écrémé;pomme:120:Pomme;11025:1:Cannelle;15005:15:Noix
Coupez la pomme en petits dés.
Faites chauffer les flocons, la pomme et la cannelle dans le lait 5 à 7 minutes en remuant.
Parsemez de noix concassées.

porridge-cacao|Porridge cacao et beurre de cacahuète|10|1|yBYWB|vm
flocons-d-avoine:50:Flocons d’avoine;lait-demi-ecreme:250:Lait demi-écrémé;18100:8:Cacao non sucré;banane:80:Banane;15202:15:Beurre de cacahuète
Mélangez les flocons et le cacao, puis versez le lait.
Faites chauffer 5 minutes en remuant.
Ajoutez la banane en rondelles et le beurre de cacahuète.

oeufs-saumon|Œufs brouillés au saumon fumé|10|1|bYOBG|mf
22000:110:Œufs (2);26037:50:Saumon fumé;pain-complet:60:Pain complet;beurre:5:Beurre;11003:3:Ciboulette fraîche
Battez les œufs et poivrez-les. Ne salez pas, le saumon l’est déjà.
Faites-les cuire dans le beurre à feu doux, en remuant sans arrêt.
Servez sur le pain grillé, avec le saumon et la ciboulette.

tartine-jambon|Tartines jambon et fromage frais|5|1|yBPWR|mb
pain-complet:70:Pain complet;12069:30:Fromage frais à tartiner allégé;28900:60:Jambon cuit supérieur;tomates-cerises:80:Tomates cerises
Faites griller le pain et étalez le fromage frais.
Ajoutez le jambon et les tomates cerises coupées en deux.

omelette-epinards|Omelette épinards et feta|10|1|lYGWB|vm
22000:165:Œufs (3);20059:60:Pousses d’épinards;feta:30:Feta;huile-d-olive:5:Huile d’olive;pain-complet:40:Pain complet
Faites tomber les épinards 1 minute dans l’huile.
Versez les œufs battus et laissez prendre à feu doux.
Émiettez la feta, pliez l’omelette et servez avec le pain.

smoothie-fraise|Smoothie banane, fraises et avoine|5|1|rPWYR|vm
banane:100:Banane;13014:100:Fraises;lait-demi-ecreme:200:Lait demi-écrémé;skyr-nature:100:Skyr nature;flocons-d-avoine:25:Flocons d’avoine
Mettez tous les ingrédients dans un mixeur.
Mixez 1 minute, jusqu’à ce que les flocons disparaissent, et buvez aussitôt.

tartine-ricotta|Tartines ricotta, poire et noix|5|1|yBWGB|vm
pain-complet:70:Pain complet;19585:80:Ricotta;13037:100:Poire;15005:10:Noix;miel:5:Miel
Faites griller le pain et étalez la ricotta.
Ajoutez la poire en lamelles, les noix concassées et le miel.

pain-perdu|Pain perdu aux fraises|15|2|oBYRW|vm
pain-complet:160:Pain complet;22000:110:Œufs (2);lait-demi-ecreme:150:Lait demi-écrémé;11025:1:Cannelle;beurre:8:Beurre;13014:200:Fraises
Battez les œufs avec le lait et la cannelle.
Trempez les tranches de pain des deux côtés, le temps qu’elles s’imbibent.
Faites-les dorer dans le beurre 2 à 3 minutes de chaque côté. Servez avec les fraises.

tofu-brouille|Tofu brouillé aux tomates|10|1|yYRBG|vm
20904:150:Tofu ferme;tomates-cerises:100:Tomates cerises;huile-d-olive:5:Huile d’olive;11005:2:Curry en poudre;pain-complet:60:Pain complet
Émiettez le tofu à la fourchette.
Faites-le dorer 5 minutes dans l’huile avec le curry, puis ajoutez les tomates coupées en deux.
Laissez cuire 2 minutes, salez et servez avec le pain grillé.

muffins-avoine|Muffins banane, avoine et chocolat|35|6|bBYBW|vm
banane:250:Bananes;22000:110:Œufs (2);flocons-d-avoine:150:Flocons d’avoine;skyr-nature:100:Skyr nature;31074:40:Chocolat noir 70 %;11046:8:Levure chimique
Préchauffez le four à 180 °C.
Mixez les bananes, les œufs, les flocons, le skyr et la levure, puis ajoutez le chocolat haché.
Répartissez dans 6 moules et enfournez 20 à 25 minutes. Une part correspond à un muffin.
Gardez-les 2 à 3 jours au réfrigérateur, ou congelez-les.

poulet-legumes|Poulet rôti aux légumes|45|4|oBGRY|b
36017:560:Filets de poulet crus;20020:400:Courgettes;20041:300:Poivrons;4008:600:Pommes de terre épluchées;huile-d-olive:30:Huile d’olive;11000:8:Ail
Préchauffez le four à 200 °C.
Coupez les légumes en morceaux, mélangez-les avec l’huile et l’ail, et enfournez 15 minutes.
Ajoutez le poulet et poursuivez 25 minutes, jusqu’à ce qu’il soit cuit à cœur.

curry-poulet|Curry de poulet au lait de coco|30|4|yYBWG|br
36017:500:Filets de poulet crus;18041:300:Lait de coco;9119:240:Riz basmati cru;oignon:150:Oignon;20041:200:Poivron;11005:10:Curry en poudre;huile-de-colza:10:Huile de colza
Faites cuire le riz.
Faites dorer l’oignon et le poulet en dés dans l’huile.
Ajoutez le poivron, le curry et le lait de coco, puis laissez mijoter 15 minutes.
Vérifiez que le poulet est cuit à cœur et servez avec le riz.

pates-bolognaise|Pâtes à la bolognaise|35|4|rYRRG|bt
9810:320:Pâtes sèches;6250:400:Bœuf haché 5 % cru;sauce-tomate:400:Coulis de tomate;oignon:120:Oignon;carotte-crue:120:Carottes;huile-d-olive:15:Huile d’olive;parmesan:30:Parmesan
Faites revenir l’oignon et les carottes en petits dés dans l’huile.
Ajoutez le bœuf et faites-le bien cuire en l’émiettant.
Versez le coulis et laissez mijoter 20 minutes.
Servez sur les pâtes cuites, avec le parmesan.

chili|Chili con carne|40|4|rRRBG|b
6250:400:Bœuf haché 5 % cru;20524:400:Haricots rouges en boîte, égouttés;20169:400:Tomates concassées en boîte;20041:200:Poivron;oignon:150:Oignon;11042:4:Cumin;11049:4:Paprika;huile-de-colza:10:Huile de colza
Faites revenir l’oignon, le poivron et le bœuf dans l’huile.
Ajoutez les épices, les tomates et les haricots rincés.
Laissez mijoter 25 minutes à feu doux.

chili-vegetarien|Chili végétarien|35|4|oRKYG|v
20524:500:Haricots rouges en boîte, égouttés;mais-en-conserve:200:Maïs en boîte, égoutté;20169:500:Tomates concassées en boîte;20041:250:Poivrons;oignon:150:Oignon;11042:4:Cumin;11049:4:Paprika;huile-d-olive:20:Huile d’olive
Faites revenir l’oignon et les poivrons dans l’huile.
Ajoutez les épices, puis les tomates, les haricots et le maïs.
Laissez mijoter 20 minutes.

cabillaud-poireaux|Cabillaud et fondue de poireaux|25|2|bWGGY|f
26043:300:Dos de cabillaud cru;20039:400:Poireaux;creme-legere-15:80:Crème légère 15 %;beurre:10:Beurre;4008:300:Pommes de terre épluchées
Faites cuire les pommes de terre à l’eau.
Faites fondre les poireaux émincés dans le beurre 15 minutes à couvert, puis ajoutez la crème.
Posez le poisson sur les poireaux, couvrez et laissez cuire 8 minutes.

saumon-brocoli|Saumon au four et brocoli|25|2|lOGGY|f
26036:260:Pavés de saumon crus;20057:400:Brocoli;9340:100:Quinoa cru;huile-d-olive:10:Huile d’olive;2007:15:Jus de citron
Enfournez le saumon 12 à 15 minutes à 200 °C.
Faites cuire le quinoa, et le brocoli 6 minutes à la vapeur.
Assaisonnez d’huile et de citron.

wok-crevettes|Nouilles sautées aux crevettes|20|2|yYOGR|ft
9821:140:Nouilles aux œufs sèches;crevettes-cuites:200:Crevettes cuites décortiquées;carotte-crue:150:Carottes;20057:150:Brocoli;11104:30:Sauce soja;11000:4:Ail;huile-de-colza:15:Huile de colza
Faites cuire les nouilles, puis égouttez-les.
Faites sauter les carottes et le brocoli en petits morceaux 6 minutes dans l’huile, avec l’ail.
Ajoutez les crevettes, les nouilles et la sauce soja, et mélangez 2 minutes à feu vif.

tofu-saute|Tofu sauté au sésame|20|2|lTGRW|vr
tofu-nature:250:Tofu ferme;20041:200:Poivron;20057:250:Brocoli;9119:120:Riz basmati cru;11104:30:Sauce soja;15010:10:Graines de sésame;huile-de-colza:15:Huile de colza
Faites cuire le riz.
Faites dorer le tofu en dés dans l’huile, puis réservez-le.
Faites sauter les légumes 6 minutes, puis remettez le tofu avec la sauce soja.
Parsemez de sésame et servez avec le riz.

taboule|Taboulé aux herbes et poulet|20|4|lWGRG|lab
9610:240:Semoule crue;36017:320:Filets de poulet crus;20276:300:Tomates;concombre:250:Concombre;11014:30:Persil frais;11027:15:Menthe fraîche;2007:60:Jus de citron;huile-d-olive:35:Huile d’olive
Versez le même volume d’eau bouillante sur la semoule, couvrez 5 minutes, puis égrainez.
Faites cuire le poulet à la poêle, à cœur, et coupez-le en dés.
Mélangez avec les légumes en dés, les herbes hachées, le citron et l’huile.

soupe-potiron|Velouté de potiron|35|4|oOOOW|vp
20044:1000:Potiron;4008:250:Pommes de terre épluchées;oignon:120:Oignon;creme-legere-15:80:Crème légère 15 %;huile-d-olive:10:Huile d’olive
Faites revenir l’oignon dans l’huile.
Ajoutez le potiron et les pommes de terre en morceaux, couvrez d’eau et laissez cuire 25 minutes.
Mixez avec la crème, salez et poivrez.

soupe-lentilles|Soupe de lentilles et carottes|40|4|yBOGB|vp
20585:240:Lentilles vertes sèches;carotte-crue:300:Carottes;20039:200:Poireau;oignon:120:Oignon;20169:200:Tomates concassées en boîte;huile-d-olive:20:Huile d’olive
Faites revenir l’oignon, le poireau et les carottes dans l’huile.
Ajoutez les lentilles rincées, les tomates et 1,2 litre d’eau.
Laissez cuire 30 minutes. Salez en fin de cuisson.

gratin-courgettes|Gratin de courgettes au fromage|45|4|yGYGW|v
20020:900:Courgettes;22000:165:Œufs (3);creme-legere-15:200:Crème légère 15 %;gruyere-rape:100:Emmental râpé;oignon:120:Oignon;huile-d-olive:10:Huile d’olive
Préchauffez le four à 180 °C.
Faites revenir l’oignon et les courgettes en rondelles 10 minutes dans l’huile, puis égouttez.
Versez dans un plat avec les œufs battus et la crème.
Couvrez de fromage et enfournez 25 minutes.

wrap-dinde|Wrap dinde et crudités|10|1|oTGRW|lbw
tortilla-de-ble:60:Tortilla de blé;blanc-de-dinde-en-tranches:80:Blanc de dinde;salade-verte:30:Salade;20276:80:Tomate;fromage-de-chevre-frais:30:Fromage de chèvre frais
Tartinez la tortilla de fromage frais.
Ajoutez la dinde, la salade et la tomate en tranches.
Roulez serré et coupez en deux.

salade-thon|Salade de pommes de terre et thon|30|2|bYPGW|laf
4008:400:Pommes de terre épluchées;thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;20061:200:Haricots verts;22000:110:Œufs (2);20276:150:Tomates;vinaigrette:30:Vinaigrette
Faites cuire les pommes de terre et les haricots verts à l’eau.
Faites durcir les œufs 9 minutes.
Mélangez avec le thon et les tomates, puis assaisonnez.

pates-epinards|Pâtes ricotta et épinards|20|2|lYGWG|vt
9810:160:Pâtes sèches;20059:300:Épinards frais;19585:150:Ricotta;11000:4:Ail;huile-d-olive:10:Huile d’olive
Faites cuire les pâtes et gardez un peu d’eau de cuisson.
Faites tomber les épinards 3 minutes dans l’huile avec l’ail.
Mélangez avec la ricotta, les pâtes et un filet d’eau de cuisson.

filet-mignon|Filet mignon à la moutarde et haricots verts|35|2|yBGYW|b
28204:280:Filet mignon de porc cru;20061:350:Haricots verts;4008:400:Pommes de terre épluchées;creme-legere-15:80:Crème légère 15 %;11013:20:Moutarde;huile-d-olive:10:Huile d’olive
Faites cuire les pommes de terre et les haricots à la vapeur, 15 à 20 minutes.
Coupez le filet en tranches épaisses et dorez-les dans l’huile, 4 à 5 minutes de chaque côté, jusqu’à ce qu’elles soient cuites à cœur.
Baissez le feu, ajoutez la crème et la moutarde, et laissez épaissir 2 minutes.

hache-patate-douce|Bœuf haché et purée de patate douce|30|2|oOBGR|b
6250:250:Bœuf haché 5 % cru;4101:450:Patates douces épluchées;20057:300:Brocoli;lait-demi-ecreme:60:Lait demi-écrémé;huile-d-olive:10:Huile d’olive
Faites cuire les patates douces en cubes dans l’eau, 15 minutes. Ajoutez le brocoli dans un panier vapeur au-dessus.
Écrasez les patates douces avec le lait, salez et poivrez.
Formez deux steaks et faites-les cuire à cœur dans l’huile, à la poêle.

dinde-champignons|Escalopes de dinde aux champignons|25|2|lWBGY|br
36304:280:Escalopes de dinde crues;champignons-de-paris:300:Champignons;creme-legere-15:100:Crème légère 15 %;oignon:80:Oignon;9102:120:Riz complet cru;huile-d-olive:10:Huile d’olive
Lancez la cuisson du riz, selon le temps indiqué sur le paquet.
Dorez les escalopes dans l’huile, 4 à 5 minutes de chaque côté, puis réservez-les.
Faites revenir l’oignon et les champignons 6 minutes, ajoutez la crème, puis remettez la dinde 2 minutes.

truite-papillote|Truite en papillote et courgettes|35|2|bOGYW|f
27021:260:Filets de truite saumonée crus;20020:400:Courgettes;4008:400:Pommes de terre épluchées;2007:20:Jus de citron;11014:5:Persil frais;huile-d-olive:15:Huile d’olive
Préchauffez le four à 200 °C. Faites cuire les pommes de terre dans l’eau, 20 minutes.
Déposez les courgettes en fines rondelles et le poisson sur du papier cuisson, avec le citron et l’huile, puis refermez.
Enfournez 15 à 18 minutes et servez avec le persil.

merlu-tomate|Merlu à la tomate et boulgour|25|2|rWRYG|f
26044:320:Dos de merlu cru;20169:400:Tomates concassées en boîte;9690:120:Boulgour cru;oignon:100:Oignon;11000:4:Ail;huile-d-olive:15:Huile d’olive
Faites revenir l’oignon et l’ail dans l’huile, puis laissez mijoter les tomates 10 minutes.
Pendant ce temps, faites cuire le boulgour.
Posez le poisson dans la sauce, couvrez et laissez cuire 8 minutes à feu doux.

fajitas-poulet|Fajitas de poulet aux poivrons|25|2|yRGTB|b
36017:280:Filets de poulet crus;20041:300:Poivrons;oignon:120:Oignon;tortilla-de-ble:160:Tortillas de blé (4);skyr-nature:80:Skyr nature;11049:4:Paprika;11042:2:Cumin;huile-d-olive:10:Huile d’olive
Coupez le poulet, les poivrons et l’oignon en lanières, puis mélangez avec les épices.
Saisissez le tout dans l’huile à feu vif, 10 minutes, jusqu’à ce que le poulet soit cuit à cœur.
Garnissez les tortillas chaudes et ajoutez le skyr en guise de sauce.

aubergines-farcies|Aubergines farcies au bœuf|50|2|lPRBY|b
20053:600:Aubergines;6250:250:Bœuf haché 5 % cru;20169:300:Tomates concassées en boîte;oignon:100:Oignon;parmesan:30:Parmesan;huile-d-olive:15:Huile d’olive
Coupez les aubergines en deux, huilez-les et enfournez 25 minutes à 200 °C.
Faites revenir l’oignon et le bœuf, puis ajoutez les tomates et la chair des aubergines. Laissez réduire 10 minutes.
Garnissez les aubergines, parsemez de parmesan et enfournez 10 minutes.

shakshuka|Shakshuka, œufs à la tomate|30|2|oRWYG|v
22000:220:Œufs (4);20169:400:Tomates concassées en boîte;20041:200:Poivron;oignon:120:Oignon;11042:3:Cumin;11049:3:Paprika;huile-d-olive:15:Huile d’olive;pain-complet:120:Pain complet
Faites revenir l’oignon et le poivron 8 minutes dans l’huile, avec les épices.
Ajoutez les tomates et laissez mijoter 10 minutes.
Creusez quatre trous, cassez-y les œufs, couvrez et laissez prendre 6 à 8 minutes. Servez avec le pain.

curry-pois-chiches|Curry de pois chiches aux épinards|25|3|bYGRW|vr
20532:400:Pois chiches en boîte, égouttés;20059:300:Épinards frais;20169:400:Tomates concassées en boîte;18041:150:Lait de coco;9119:150:Riz basmati cru;oignon:120:Oignon;11005:8:Curry en poudre;huile-de-colza:10:Huile de colza
Faites cuire le riz.
Faites revenir l’oignon dans l’huile avec le curry, puis ajoutez les tomates, les pois chiches et le lait de coco.
Laissez mijoter 12 minutes, ajoutez les épinards et attendez qu’ils tombent.

lentilles-butternut|Lentilles, butternut rôtie et chèvre|40|2|yOBWG|va
20585:130:Lentilles vertes sèches;20138:500:Butternut épluchée;fromage-de-chevre-frais:80:Fromage de chèvre frais;15005:20:Noix;11013:10:Moutarde;2007:15:Jus de citron;huile-d-olive:20:Huile d’olive
Préchauffez le four à 200 °C. Enfournez la butternut en cubes avec la moitié de l’huile, 30 minutes.
Faites cuire les lentilles 20 à 25 minutes dans l’eau, puis égouttez-les.
Mélangez avec le reste d’huile, la moutarde et le citron. Ajoutez la butternut, le chèvre et les noix.

gnocchis-brocoli|Gnocchis poêlés, brocoli et mozzarella|20|2|rYGWR|vt
26264:300:Gnocchis à poêler;20057:350:Brocoli;19590:125:Mozzarella;sauce-tomate:200:Coulis de tomate;huile-d-olive:10:Huile d’olive
Faites cuire le brocoli 5 minutes à la vapeur.
Dorez les gnocchis dans l’huile 6 à 8 minutes, en remuant.
Ajoutez le coulis et le brocoli, puis la mozzarella en morceaux. Couvrez 2 minutes pour la faire fondre.

minestrone|Minestrone aux haricots blancs|35|3|lRYGO|vp
20511:400:Haricots blancs en boîte, égouttés;carotte-crue:200:Carottes;20020:250:Courgette;20169:400:Tomates concassées en boîte;9810:100:Pâtes sèches;oignon:120:Oignon;huile-d-olive:20:Huile d’olive
Faites revenir l’oignon, les carottes et la courgette en dés 5 minutes dans l’huile.
Ajoutez les tomates et 1 litre d’eau, puis laissez mijoter 15 minutes.
Ajoutez les pâtes et les haricots, et poursuivez jusqu’à ce que les pâtes soient cuites.

pates-thon|Salade de pâtes au thon|20|2|bYPRY|laft
9810:160:Pâtes sèches;thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;tomates-cerises:200:Tomates cerises;mais-en-conserve:100:Maïs en boîte, égoutté;huile-d-olive:20:Huile d’olive;2007:15:Jus de citron
Faites cuire les pâtes, puis rincez-les à l’eau froide.
Mélangez avec le thon, les tomates coupées en deux et le maïs.
Assaisonnez avec l’huile et le citron. Se garde jusqu’au lendemain au réfrigérateur.

bol-poulet-quinoa|Bol poulet, quinoa et avocat|25|2|lWGOB|lb
9340:130:Quinoa cru;36017:260:Filets de poulet crus;avocat:100:Avocat;carotte-crue:150:Carottes;concombre:150:Concombre;11104:20:Sauce soja;huile-d-olive:10:Huile d’olive
Faites cuire le quinoa, puis laissez-le tiédir.
Coupez le poulet en lanières et faites-le cuire à cœur dans l’huile, 8 à 10 minutes. Ajoutez la sauce soja.
Servez avec les carottes râpées, le concombre et l’avocat.

riz-nicoise|Salade de riz niçoise|25|2|yWGRY|vlar
9119:140:Riz basmati cru;22000:220:Œufs (4);20061:200:Haricots verts;20276:200:Tomates;vinaigrette:40:Vinaigrette
Faites cuire le riz et refroidissez-le vite sous l’eau froide.
Faites cuire les œufs 10 minutes et les haricots 8 minutes à l’eau bouillante.
Mélangez le tout avec les tomates et la vinaigrette. Gardez au réfrigérateur et mangez dans la journée.

sandwich-poulet|Sandwich poulet et crudités|10|1|oBWRG|lbw
pain-complet:110:Pain complet;poulet-blanc-cuit:90:Blanc de poulet cuit;12069:30:Fromage frais à tartiner allégé;20276:80:Tomate;salade-verte:30:Salade
Étalez le fromage frais sur le pain.
Ajoutez le poulet en tranches, la tomate et la salade, puis refermez.

wrap-thon|Wraps thon et carottes râpées|10|1|rTPOG|lfw
tortilla-de-ble:120:Tortillas de blé (2);thon-en-conserve-au-naturel:100:Thon au naturel, égoutté;skyr-nature:50:Skyr nature;carotte-crue:80:Carotte;salade-verte:30:Salade;2007:5:Jus de citron
Écrasez le thon avec le skyr et le citron, poivrez.
Répartissez sur les tortillas avec la carotte râpée et la salade.
Roulez en serrant et coupez en deux.

lentilles-saumon|Salade de lentilles au saumon fumé|30|2|bBOGW|laf
20585:160:Lentilles vertes sèches;26037:100:Saumon fumé;concombre:150:Concombre;skyr-nature:80:Skyr nature;11013:10:Moutarde;2007:15:Jus de citron;huile-d-olive:15:Huile d’olive
Faites cuire les lentilles 20 à 25 minutes dans l’eau, puis rincez-les à l’eau froide.
Mélangez le skyr, la moutarde, le citron et l’huile.
Ajoutez le concombre en dés, le saumon en lanières et la sauce.

boulgour-betterave|Boulgour, betterave et feta|20|2|rWPWB|vla
9690:140:Boulgour cru;20003:250:Betterave cuite;feta:100:Feta;15005:20:Noix;salade-verte:40:Salade;huile-d-olive:10:Huile d’olive;2007:15:Jus de citron
Faites cuire le boulgour, puis laissez-le refroidir.
Ajoutez la betterave en dés, la feta émiettée et les noix.
Assaisonnez avec l’huile et le citron, et servez sur la salade.

semoule-pois-chiches|Semoule aux légumes et pois chiches|20|2|oYGRB|vl
9681:130:Semoule de couscous sèche;20532:265:Pois chiches en boîte, égouttés;20020:250:Courgette;20041:150:Poivron;huile-d-olive:20:Huile d’olive;11042:3:Cumin
Faites dorer la courgette et le poivron en dés 10 minutes dans l’huile, avec le cumin.
Ajoutez les pois chiches et réchauffez 3 minutes.
Versez de l’eau bouillante sur la semoule, couvrez 5 minutes, puis mélangez. Bon chaud ou froid.

tartine-sardines|Tartines de sardines à la tomate|5|1|bBPRG|lf
pain-complet:110:Pain complet;26034:95:Sardines en boîte, égouttées;20276:120:Tomate;salade-verte:30:Salade;2007:5:Jus de citron
Écrasez les sardines avec le citron et poivrez.
Étalez sur le pain grillé, ajoutez la tomate en tranches et servez avec la salade.

riz-saute|Riz sauté au jambon et petits pois|20|2|lWGRY|lbr
9119:150:Riz basmati cru;22000:110:Œufs (2);20084:150:Petits pois surgelés;28900:100:Jambon cuit supérieur;carotte-crue:100:Carotte;11104:15:Sauce soja;huile-de-colza:10:Huile de colza
Faites cuire le riz.
Faites revenir la carotte en petits dés et les petits pois 6 minutes dans l’huile.
Ajoutez les œufs battus et remuez, puis le riz, le jambon en dés et la sauce soja.

salade-cesar|Salade César légère|20|2|yGBWG|lab
36017:280:Filets de poulet crus;20270:150:Jeunes pousses d’épinards;pain-complet:100:Pain complet;parmesan:30:Parmesan;skyr-nature:100:Skyr nature;11013:10:Moutarde;2007:10:Jus de citron;huile-d-olive:20:Huile d’olive
Coupez le pain en dés et dorez-le avec la moitié de l’huile.
Faites cuire le poulet à cœur dans le reste d’huile, 5 à 6 minutes de chaque côté, puis tranchez-le.
Mélangez le skyr, la moutarde, le citron et la moitié du parmesan.
Servez la salade avec le poulet, la sauce, les croûtons et le reste du parmesan.

quesadillas|Quesadillas aux haricots rouges|15|2|rTRYG|vl
tortilla-de-ble:160:Tortillas de blé (4);20524:250:Haricots rouges en boîte, égouttés;gruyere-rape:60:Emmental râpé;20041:150:Poivron;mais-en-conserve:80:Maïs en boîte, égoutté;11049:3:Paprika
Écrasez grossièrement les haricots avec le paprika, puis ajoutez le maïs et le poivron en petits dés.
Étalez sur deux tortillas, parsemez de fromage et couvrez avec les deux autres.
Faites dorer 3 minutes de chaque côté à la poêle, sans matière grasse, et coupez en parts.

skyr-amandes|Skyr, framboises et amandes|5|1|rWRBW|vs
skyr-nature:150:Skyr nature;framboises:80:Framboises;15000:12:Amandes
Versez le skyr dans un bol.
Ajoutez les framboises et les amandes concassées.

pomme-cacahuete|Pomme et beurre de cacahuète|5|1|lWGBR|vs
pomme:150:Pomme;15202:15:Beurre de cacahuète
Coupez la pomme en quartiers et retirez le cœur.
Étalez le beurre de cacahuète dessus, ou servez-le à part pour y tremper les quartiers.

houmous|Houmous et bâtonnets de légumes|15|4|oTOGW|vs
20532:265:Pois chiches en boîte, égouttés;carotte-crue:300:Carottes;concombre:200:Concombre;huile-d-olive:20:Huile d’olive;2007:30:Jus de citron;15010:15:Graines de sésame;11000:4:Ail;11042:2:Cumin
Mixez les pois chiches, l’huile, le citron, le sésame, l’ail et le cumin avec 3 cuillères à soupe d’eau. Salez à votre goût.
Coupez les carottes et le concombre en bâtonnets.
Le houmous se garde 2 à 3 jours au réfrigérateur, dans une boîte fermée.

oeufs-tomates|Œufs durs et tomates cerises|10|1|yWRYR|vs
22000:110:Œufs (2);tomates-cerises:100:Tomates cerises
Faites cuire les œufs 10 minutes dans l’eau bouillante, puis passez-les sous l’eau froide.
Écalez-les et servez avec les tomates.

boules-dattes|Boules dattes, avoine et cacao|15|6|bBTBW|vs
13011:150:Dattes sèches dénoyautées;flocons-d-avoine:100:Flocons d’avoine;15202:60:Beurre de cacahuète;18100:15:Cacao non sucré
Mixez tous les ingrédients avec 2 cuillères à soupe d’eau, jusqu’à obtenir une pâte qui colle.
Formez 12 boules. Une part correspond à 2 boules.
Gardez-les jusqu’à une semaine au réfrigérateur.

shake-cacao|Shake banane et cacao|5|1|yBYWB|vs
lait-demi-ecreme:250:Lait demi-écrémé;skyr-nature:100:Skyr nature;banane:80:Banane;18100:8:Cacao non sucré
Mettez tous les ingrédients dans un mixeur.
Mixez 30 secondes et buvez aussitôt.

tartine-concombre|Tartine fromage frais et concombre|5|1|lBWGG|vs
pain-complet:45:Pain complet;12069:35:Fromage frais à tartiner allégé;concombre:60:Concombre;11003:2:Ciboulette fraîche
Faites griller le pain et étalez le fromage frais.
Ajoutez le concombre en rondelles et la ciboulette, puis poivrez.

fromage-blanc-poire|Fromage blanc, poire et noix|5|1|bWGBY|vs
fromage-blanc-3:150:Fromage blanc 3 %;13037:100:Poire;15005:10:Noix;11025:1:Cannelle
Coupez la poire en dés.
Mélangez-la au fromage blanc, puis ajoutez les noix concassées et la cannelle.

roules-dinde|Roulés de dinde au fromage frais|5|1|rRWGG|sb
blanc-de-dinde-en-tranches:80:Blanc de dinde;12069:35:Fromage frais à tartiner allégé;concombre:80:Concombre
Étalez le fromage frais sur les tranches de dinde.
Posez un bâtonnet de concombre sur chacune et roulez.

glace-banane|Glace minute banane et skyr|5|1|oYWYB|vs
banane:120:Banane;skyr-nature:80:Skyr nature
La veille, congelez la banane en rondelles.
Mixez-la avec le skyr jusqu’à obtenir une crème glacée, et mangez aussitôt.

barres-avoine|Barres d’avoine maison|30|8|yTBWB|vs
flocons-d-avoine:200:Flocons d’avoine;miel:60:Miel;15202:60:Beurre de cacahuète;15000:50:Amandes;22000:55:Œuf (1);31074:30:Chocolat noir 70 %
Préchauffez le four à 170 °C.
Mélangez le miel, le beurre de cacahuète et l’œuf, puis ajoutez les flocons, les amandes et le chocolat hachés.
Tassez dans un petit plat recouvert de papier cuisson et enfournez 18 à 20 minutes.
Laissez refroidir avant de couper en 8 barres. Gardez-les 3 à 4 jours au réfrigérateur.

compote-skyr|Compote pomme-poire et skyr|25|4|lYGWB|vs
pomme:400:Pommes;13037:300:Poires;skyr-nature:400:Skyr nature;11025:1:Cannelle
Épluchez les fruits et coupez-les en morceaux.
Faites-les cuire 15 à 20 minutes à couvert avec un fond d’eau et la cannelle, puis écrasez-les.
Laissez refroidir et servez avec le skyr. La compote se garde 3 jours au réfrigérateur.

mousse-chocolat|Mousse au chocolat et skyr|15|4|yBBWB|vd
31074:80:Chocolat noir 70 %;skyr-nature:300:Skyr nature;miel:20:Miel
Faites fondre le chocolat au bain-marie, puis laissez-le tiédir 5 minutes.
Mélangez-le vivement avec un tiers du skyr et le miel, puis ajoutez le reste du skyr.
Laissez au moins 1 heure au réfrigérateur.

riz-au-lait|Riz au lait à la cannelle|45|4|bWWYB|vd
9100:100:Riz rond cru;lait-demi-ecreme:750:Lait demi-écrémé;miel:40:Miel;11025:2:Cannelle
Portez le lait à frémissement avec la cannelle, puis versez le riz.
Laissez cuire 35 à 40 minutes à feu très doux, en remuant souvent.
Ajoutez le miel hors du feu. Servez tiède ou froid.

crumble-pommes|Crumble aux pommes et à l’avoine|45|4|oYBWB|vd
pomme:600:Pommes;flocons-d-avoine:100:Flocons d’avoine;9435:40:Farine de blé;beurre:40:Beurre;miel:30:Miel;11025:2:Cannelle
Préchauffez le four à 180 °C. Coupez les pommes en morceaux dans un plat, avec la cannelle.
Mélangez du bout des doigts les flocons, la farine, le beurre et le miel.
Répartissez sur les pommes et enfournez 30 minutes, jusqu’à ce que le dessus soit doré.

pommes-au-four|Pommes au four, noix et raisins secs|35|2|rWGBB|vd
pomme:320:Pommes (2);15005:20:Noix;13046:20:Raisins secs;miel:15:Miel;11025:1:Cannelle
Préchauffez le four à 180 °C et retirez le cœur des pommes.
Garnissez-les de noix hachées, de raisins secs, de miel et de cannelle.
Enfournez 25 à 30 minutes avec un fond d’eau dans le plat.

fondant-banane|Fondant au chocolat et à la banane|35|8|yBYBB|vd
31074:150:Chocolat noir 70 %;banane:240:Bananes bien mûres;22000:165:Œufs (3);9435:50:Farine de blé;11046:5:Levure chimique
Préchauffez le four à 180 °C et faites fondre le chocolat.
Écrasez les bananes, puis mélangez-les avec les œufs, le chocolat, la farine et la levure.
Versez dans un moule de 20 cm et enfournez 18 à 20 minutes : le centre doit rester moelleux.

creme-tofu-chocolat|Crème au chocolat et tofu soyeux|10|4|lBWBR|vd
20906:400:Tofu soyeux;31074:100:Chocolat noir 70 %;miel:20:Miel
Faites fondre le chocolat au bain-marie.
Mixez-le avec le tofu et le miel jusqu’à obtenir une crème bien lisse.
Laissez au moins 2 heures au réfrigérateur.

salade-fruits|Salade de fruits d’hiver|10|3|lGOYW|vd
13024:220:Clémentines;13021:180:Kiwis;pomme:150:Pomme;banane:120:Banane;2007:15:Jus de citron
Épluchez les fruits et coupez-les en morceaux.
Mélangez avec le citron, qui évite qu’ils brunissent.
Laissez 30 minutes au réfrigérateur avant de servir.

flan-oeufs|Flan aux œufs|50|6|yYWYB|vd
lait-demi-ecreme:500:Lait demi-écrémé;22000:220:Œufs (4);miel:70:Miel
Préchauffez le four à 160 °C et faites tiédir le lait avec le miel.
Battez les œufs, versez le lait dessus en remuant, puis filtrez dans 6 petits pots.
Enfournez 30 à 35 minutes au bain-marie. Laissez refroidir, puis gardez au réfrigérateur.

cheesecake-skyr|Cheesecake au skyr et citron|55|8|bWYWB|vd
skyr-nature:500:Skyr nature;12069:150:Fromage frais à tartiner allégé;22000:110:Œufs (2);miel:80:Miel;9435:30:Farine de blé;2007:30:Jus de citron;flocons-d-avoine:100:Flocons d’avoine;beurre:40:Beurre
Préchauffez le four à 160 °C. Mixez les flocons avec le beurre fondu et tassez au fond d’un moule de 20 cm.
Fouettez le skyr, le fromage frais, le miel, les œufs, la farine et le citron, puis versez.
Enfournez 40 minutes et laissez refroidir dans le four entrouvert.
Laissez une nuit au réfrigérateur avant de couper 8 parts.

clafoutis-poires|Clafoutis aux poires|50|6|oYWGY|vd
13037:500:Poires;22000:165:Œufs (3);lait-demi-ecreme:250:Lait demi-écrémé;9435:80:Farine de blé;miel:50:Miel
Préchauffez le four à 180 °C et disposez les poires en morceaux dans un plat.
Fouettez les œufs, le miel et la farine, puis ajoutez le lait peu à peu.
Versez sur les poires et enfournez 35 à 40 minutes.

verrine-fraises|Verrine fraises et granola|5|1|rRWBR|vd
13014:150:Fraises;fromage-blanc-3:120:Fromage blanc 3 %;granola:20:Granola
Coupez les fraises en morceaux.
Alternez le fromage blanc et les fraises dans un verre, puis finissez par le granola.

crepes|Crêpes légères|40|4|yYYWB|vd
9435:200:Farine de blé;22000:165:Œufs (3);lait-demi-ecreme:450:Lait demi-écrémé;beurre:15:Beurre
Fouettez la farine et les œufs, puis ajoutez le lait peu à peu. Laissez reposer 15 minutes.
Faites cuire de fines crêpes dans une poêle légèrement beurrée, 1 minute par face.
Une part correspond à 2 crêpes, sans garniture.

veloute-poireaux|Velouté poireaux et pommes de terre|35|4|lGWYW|vp
20039:600:Poireaux;4008:400:Pommes de terre épluchées;oignon:100:Oignon;creme-legere-15:80:Crème légère 15 %;huile-d-olive:15:Huile d’olive
Faites revenir l’oignon et les poireaux émincés 5 minutes dans l’huile.
Ajoutez les pommes de terre en cubes, couvrez d’eau et laissez cuire 20 minutes.
Mixez avec la crème, puis salez en goûtant.

soupe-tomate-lentilles|Soupe de tomates et lentilles corail|30|4|rROOY|vp
20169:800:Tomates concassées en boîte;20535:180:Lentilles corail sèches;carotte-crue:150:Carottes;oignon:120:Oignon;huile-d-olive:15:Huile d’olive;11042:3:Cumin
Faites revenir l’oignon et les carottes en dés 5 minutes dans l’huile, avec le cumin.
Ajoutez les tomates, les lentilles rincées et 80 cl d’eau.
Laissez cuire 20 minutes, puis mixez plus ou moins selon votre goût.

veloute-carottes|Velouté carottes, coco et gingembre|35|4|oOOWY|vp
carotte-crue:700:Carottes;4008:200:Pommes de terre épluchées;oignon:120:Oignon;18041:200:Lait de coco;11006:3:Gingembre en poudre;huile-de-colza:10:Huile de colza
Faites revenir l’oignon dans l’huile avec le gingembre.
Ajoutez les carottes et les pommes de terre en rondelles, couvrez d’eau et laissez cuire 25 minutes.
Mixez avec le lait de coco.

soupe-pois-casses|Soupe de pois cassés|60|4|lGOGY|vp
20515:280:Pois cassés secs;carotte-crue:200:Carottes;20039:150:Poireau;oignon:120:Oignon;huile-d-olive:15:Huile d’olive
Faites revenir l’oignon, le poireau et les carottes 5 minutes dans l’huile.
Ajoutez les pois cassés rincés et 1,2 litre d’eau.
Laissez cuire 45 à 50 minutes à couvert, jusqu’à ce que les pois s’écrasent, puis mixez. Salez à la fin.

veloute-brocoli|Velouté de brocoli au fromage frais|25|4|yGGWG|vp
20057:700:Brocoli;4008:250:Pommes de terre épluchées;oignon:120:Oignon;12069:150:Fromage frais à tartiner allégé;huile-d-olive:10:Huile d’olive
Faites revenir l’oignon dans l’huile.
Ajoutez les pommes de terre en petits cubes et le brocoli, couvrez d’eau et laissez cuire 15 minutes.
Mixez avec le fromage frais.

veloute-champignons|Velouté de champignons|30|4|bBWBG|vp
champignons-de-paris:700:Champignons;4008:250:Pommes de terre épluchées;oignon:120:Oignon;creme-legere-15:150:Crème légère 15 %;beurre:15:Beurre;11014:5:Persil frais
Faites revenir l’oignon et les champignons 8 minutes dans le beurre.
Ajoutez les pommes de terre en petits cubes et 70 cl d’eau, puis laissez cuire 15 minutes.
Mixez avec la crème et servez avec le persil.

soupe-poulet-nouilles|Soupe de poulet aux nouilles|25|2|yYOWG|pb
36017:240:Filets de poulet crus;9863:110:Nouilles aux œufs sèches;carotte-crue:150:Carottes;champignons-de-paris:120:Champignons;20039:100:Poireau;11104:25:Sauce soja;11006:2:Gingembre en poudre
Portez 1 litre d’eau à ébullition avec les carottes, le poireau, la sauce soja et le gingembre.
Ajoutez le poulet en fines lanières et les champignons, et laissez cuire 10 minutes, jusqu’à ce que le poulet soit cuit à cœur.
Ajoutez les nouilles et poursuivez selon le temps du paquet.

soupe-patate-douce|Soupe de patate douce et pois chiches|35|4|rOTRG|vp
4101:600:Patates douces épluchées;20532:265:Pois chiches en boîte, égouttés;20169:400:Tomates concassées en boîte;oignon:120:Oignon;11005:6:Curry en poudre;huile-d-olive:15:Huile d’olive
Faites revenir l’oignon dans l’huile avec le curry.
Ajoutez les patates douces en cubes, les tomates et 70 cl d’eau, puis laissez cuire 20 minutes.
Mixez la moitié de la soupe, ajoutez les pois chiches et réchauffez 5 minutes.

soupe-petits-pois|Velouté de petits pois à la menthe|20|4|lGGWG|vp
20084:700:Petits pois surgelés;4008:150:Pommes de terre épluchées;oignon:120:Oignon;skyr-nature:120:Skyr nature;11027:8:Menthe fraîche;huile-d-olive:10:Huile d’olive
Faites revenir l’oignon dans l’huile, puis ajoutez les pommes de terre en petits cubes et 80 cl d’eau.
Après 8 minutes, ajoutez les petits pois et laissez cuire 6 minutes.
Mixez avec la menthe et servez avec le skyr.

soupe-chou-haricots|Soupe au chou et haricots blancs|45|4|bGWOY|vp
20069:400:Chou vert;20511:400:Haricots blancs en boîte, égouttés;carotte-crue:200:Carottes;4008:300:Pommes de terre épluchées;oignon:120:Oignon;huile-d-olive:20:Huile d’olive
Faites revenir l’oignon, les carottes et le chou émincé 8 minutes dans l’huile.
Ajoutez les pommes de terre en cubes et 1,2 litre d’eau, et laissez cuire 25 minutes.
Ajoutez les haricots et réchauffez 5 minutes.

soupe-crevettes-coco|Soupe de crevettes au lait de coco|25|2|rOWGW|pf
crevettes-cuites:200:Crevettes cuites décortiquées;18041:200:Lait de coco;9119:100:Riz basmati cru;champignons-de-paris:150:Champignons;carotte-crue:120:Carottes;11005:5:Curry en poudre;2007:15:Jus de citron
Faites cuire le riz à part.
Portez à frémissement le lait de coco, 50 cl d’eau et le curry, puis ajoutez les carottes en fines rondelles et les champignons. Laissez cuire 12 minutes.
Ajoutez les crevettes 2 minutes, puis le citron. Servez sur le riz.

gaspacho|Gaspacho|15|3|bRRGR|vpe
20276:800:Tomates bien mûres;concombre:200:Concombre;20041:150:Poivron rouge;pain-complet:60:Pain complet;huile-d-olive:25:Huile d’olive;11000:4:Ail
Coupez les légumes en morceaux et mixez-les avec le pain, l’ail et l’huile.
Allongez avec un peu d’eau froide, puis salez et poivrez.
Laissez au moins 2 heures au réfrigérateur et servez bien froid.

salade-grecque|Salade grecque|10|2|bRGWP|va
20276:350:Tomates;concombre:250:Concombre;feta:120:Feta;13032:60:Olives noires en bocal, égouttées;20238:50:Oignon rouge;huile-d-olive:15:Huile d’olive;pain-complet:100:Pain complet
Coupez les tomates et le concombre en gros morceaux, et l’oignon en fines lamelles.
Ajoutez les olives, la feta et l’huile. Goûtez avant de saler : la feta et les olives le sont déjà.
Servez avec le pain.

salade-chevre-chaud|Salade de chèvre chaud aux noix|15|2|lGWBR|va
12812:100:Bûche de chèvre;pain-complet:100:Pain complet;salade-verte:120:Salade;tomates-cerises:150:Tomates cerises;15005:20:Noix;miel:10:Miel;huile-d-olive:10:Huile d’olive;11090:10:Vinaigre de cidre
Posez le chèvre en rondelles sur le pain avec un filet de miel, et passez 5 minutes sous le gril du four.
Mélangez la salade et les tomates avec l’huile et le vinaigre.
Ajoutez les tartines chaudes et les noix.

salade-endives|Salade d’endives, pomme et comté|10|2|yWGYB|a
20026:350:Endives;pomme:150:Pomme;comte:70:Comté;15005:30:Noix;11013:10:Moutarde;11090:10:Vinaigre de cidre;huile-de-colza:15:Huile de colza
Émincez les endives et coupez la pomme et le comté en dés.
Mélangez la moutarde, le vinaigre et l’huile.
Assaisonnez et ajoutez les noix au dernier moment.

tomates-mozzarella|Tomates, mozzarella et basilic|10|2|rRWRG|va
20276:450:Tomates;19590:150:Mozzarella;11033:8:Basilic frais;huile-d-olive:15:Huile d’olive;11091:10:Vinaigre balsamique;pain-complet:80:Pain complet
Coupez les tomates et la mozzarella en tranches, puis alternez-les dans un plat.
Arrosez d’huile et de vinaigre, puis parsemez de basilic.
Servez avec le pain.

salade-poulet-orange|Salade de poulet à l’orange et quinoa|25|2|oWOGB|alb
36017:260:Filets de poulet crus;9340:100:Quinoa cru;orange:300:Oranges;20099:100:Mâche;15000:20:Amandes;huile-d-olive:15:Huile d’olive
Faites cuire le quinoa, puis laissez-le refroidir.
Faites cuire le poulet à cœur dans la moitié de l’huile, 5 à 6 minutes de chaque côté, puis tranchez-le.
Mélangez la mâche, le quinoa et les oranges en morceaux, avec leur jus et le reste d’huile.
Ajoutez le poulet et les amandes concassées.

salade-maquereau|Salade de haricots verts, maquereau et œufs|30|2|bGYWB|alf
20061:350:Haricots verts;4008:300:Pommes de terre épluchées;26123:120:Maquereau au naturel en boîte, égoutté;22000:110:Œufs (2);20238:40:Oignon rouge;vinaigrette:30:Vinaigrette
Faites cuire les pommes de terre 20 minutes dans l’eau, et ajoutez les haricots pour les 10 dernières.
Faites cuire les œufs 10 minutes à part, puis écalez-les.
Mélangez les légumes tiédis avec l’oignon et la vinaigrette. Ajoutez le maquereau et les œufs.

coleslaw|Coleslaw léger|15|3|oWOWG|vae
20116:400:Chou blanc;carotte-crue:250:Carottes;skyr-nature:150:Skyr nature;11013:15:Moutarde;2007:20:Jus de citron;huile-de-colza:15:Huile de colza
Râpez finement le chou et les carottes.
Mélangez le skyr, la moutarde, le citron et l’huile, puis salez légèrement.
Mélangez le tout et laissez 1 heure au réfrigérateur.

salade-mexicaine|Salade mexicaine au quinoa|25|3|rRYGW|val
9340:140:Quinoa cru;20524:250:Haricots rouges en boîte, égouttés;mais-en-conserve:140:Maïs en boîte, égoutté;20041:150:Poivron;avocat:120:Avocat;2007:25:Jus de citron;huile-d-olive:15:Huile d’olive;11042:2:Cumin
Faites cuire le quinoa, puis laissez-le refroidir.
Ajoutez les haricots, le maïs et le poivron en dés.
Assaisonnez avec le citron, l’huile et le cumin. Ajoutez l’avocat au moment de servir.

carottes-orange|Carottes râpées à l’orange et raisins secs|10|3|yOOYB|vae
carotte-crue:450:Carottes;orange:180:Orange;13046:40:Raisins secs;huile-d-olive:20:Huile d’olive;2007:15:Jus de citron
Râpez les carottes et coupez l’orange en petits morceaux.
Mélangez avec les raisins, l’huile et le citron.
Laissez 15 minutes au réfrigérateur avant de servir.

salade-crevettes|Salade de crevettes, avocat et pamplemousse|15|2|lOGRW|af
crevettes-cuites:240:Crevettes cuites décortiquées;avocat:140:Avocat;13180:300:Pamplemousse rose;salade-verte:80:Salade;huile-d-olive:10:Huile d’olive;pain-complet:80:Pain complet
Pelez le pamplemousse et détachez les quartiers, en gardant le jus.
Coupez l’avocat en lamelles et disposez le tout sur la salade, avec les crevettes.
Arrosez du jus et de l’huile, et servez avec le pain.

salade-boeuf|Salade de bœuf aux herbes et riz|25|2|rBWGO|abr
6201:240:Steaks de bœuf crus;9119:110:Riz basmati cru;concombre:200:Concombre;carotte-crue:150:Carottes;11027:10:Menthe fraîche;11104:15:Sauce soja;2007:30:Jus de citron
Faites cuire le riz.
Saisissez les steaks à la poêle selon la cuisson que vous aimez, laissez-les reposer 5 minutes, puis tranchez-les finement.
Mélangez le concombre et les carottes en lamelles avec la sauce soja, le citron et la menthe.
Servez le bœuf et les légumes sur le riz.

celeri-remoulade|Céleri rémoulade léger au jambon|15|2|yWWRG|alb
20055:450:Céleri-rave;28900:160:Jambon cuit supérieur;pomme:120:Pomme;skyr-nature:130:Skyr nature;11013:20:Moutarde;2007:20:Jus de citron;huile-de-colza:10:Huile de colza
Râpez le céleri et arrosez-le aussitôt de citron.
Mélangez le skyr, la moutarde et l’huile, puis enrobez le céleri.
Ajoutez la pomme en petits dés et le jambon en lanières.

lasagnes-epinards|Lasagnes ricotta et épinards|55|4|lGWRW|vt
9810:200:Feuilles de lasagnes sèches;20083:600:Épinards surgelés;19585:400:Ricotta;sauce-tomate:500:Coulis de tomate;gruyere-rape:80:Emmental râpé;11000:4:Ail
Préchauffez le four à 180 °C. Faites décongeler les épinards à la poêle avec l’ail, puis égouttez-les bien.
Mélangez-les avec la ricotta et poivrez.
Alternez coulis, lasagnes et ricotta dans un plat, en finissant par le coulis et l’emmental.
Enfournez 35 minutes, jusqu’à ce que les pâtes soient tendres.

boulettes-lentilles|Boulettes de lentilles à la tomate|50|3|rBRBG|v
20585:200:Lentilles vertes sèches;flocons-d-avoine:70:Flocons d’avoine;22000:55:Œuf (1);oignon:120:Oignon;20169:400:Tomates concassées en boîte;huile-d-olive:20:Huile d’olive;11042:4:Cumin
Faites cuire les lentilles 25 minutes dans l’eau et égouttez-les bien.
Mixez-les grossièrement avec les flocons, l’œuf, le cumin et la moitié de l’oignon, puis formez une quinzaine de boulettes.
Dorez-les 8 minutes dans la moitié de l’huile, puis réservez-les.
Faites revenir le reste de l’oignon, ajoutez les tomates, laissez mijoter 10 minutes et remettez les boulettes.

nouilles-tofu-fume|Nouilles au tofu fumé et brocoli|20|2|yYGTO|vt
20912:200:Tofu fumé;9863:120:Nouilles aux œufs sèches;20057:250:Brocoli;carotte-crue:150:Carottes;11104:15:Sauce soja;huile-de-colza:10:Huile de colza;15010:6:Graines de sésame
Faites cuire les nouilles selon le paquet, puis égouttez-les.
Faites sauter les carottes et le brocoli en petits morceaux 8 minutes dans l’huile, avec un fond d’eau.
Ajoutez le tofu en dés 3 minutes, puis les nouilles, la sauce soja et le sésame.

burger-haricots|Burgers de haricots rouges|25|2|oBRGR|vw
20524:250:Haricots rouges en boîte, égouttés;flocons-d-avoine:50:Flocons d’avoine;22000:55:Œuf (1);pain-complet:140:Pain complet;20276:120:Tomate;salade-verte:40:Salade;skyr-nature:50:Skyr nature;11049:3:Paprika;huile-d-olive:10:Huile d’olive
Écrasez les haricots, mélangez-les avec les flocons, l’œuf et le paprika, et laissez reposer 5 minutes.
Formez deux galettes et dorez-les 5 minutes de chaque côté dans l’huile.
Servez entre des tranches de pain grillé, avec le skyr, la tomate et la salade.

parmentier-lentilles|Parmentier de lentilles et patate douce|55|4|oOBOG|v
20585:260:Lentilles vertes sèches;4101:700:Patates douces épluchées;carotte-crue:200:Carottes;oignon:120:Oignon;sauce-tomate:200:Coulis de tomate;lait-demi-ecreme:60:Lait demi-écrémé;huile-d-olive:20:Huile d’olive
Faites cuire les lentilles 25 minutes dans l’eau. Faites cuire les patates douces en cubes 15 minutes à part, puis écrasez-les avec le lait.
Faites revenir l’oignon et les carottes en petits dés 8 minutes dans l’huile, puis ajoutez les lentilles et le coulis.
Versez dans un plat, couvrez de purée et enfournez 20 minutes à 200 °C.

risotto-champignons|Risotto aux champignons|35|2|bWBWG|vr
9100:150:Riz rond cru;champignons-de-paris:350:Champignons;oignon:80:Oignon;12069:80:Fromage frais à tartiner allégé;beurre:10:Beurre;huile-d-olive:5:Huile d’olive;11014:5:Persil frais
Faites dorer les champignons 8 minutes dans l’huile, puis réservez-les.
Faites revenir l’oignon dans le beurre, ajoutez le riz et remuez 2 minutes.
Versez 60 cl d’eau chaude, louche après louche, en remuant souvent, pendant 18 à 20 minutes.
Ajoutez hors du feu le fromage frais, les champignons et le persil.

frittata|Frittata poivron, pommes de terre et feta|35|3|yYRWG|v
22000:330:Œufs (6);4008:300:Pommes de terre épluchées;20041:200:Poivron;oignon:100:Oignon;feta:70:Feta;huile-d-olive:15:Huile d’olive
Faites cuire les pommes de terre en petits dés 10 minutes dans l’eau.
Faites revenir l’oignon et le poivron 8 minutes dans l’huile, puis ajoutez les pommes de terre.
Versez les œufs battus, émiettez la feta et laissez prendre 10 à 12 minutes à feu doux, à couvert. Bon chaud ou froid.

poivrons-farcis|Poivrons farcis au quinoa et pois chiches|50|2|rRWTG|v
20041:500:Poivrons (4);9340:100:Quinoa cru;20532:150:Pois chiches en boîte, égouttés;20169:200:Tomates concassées en boîte;feta:70:Feta;huile-d-olive:10:Huile d’olive;11042:2:Cumin
Préchauffez le four à 200 °C et faites cuire le quinoa.
Mélangez-le avec les pois chiches, les tomates, le cumin et la moitié de la feta.
Garnissez les poivrons coupés en deux, ajoutez l’huile et le reste de feta.
Enfournez 30 minutes avec un fond d’eau dans le plat.

polenta-oeufs|Polenta crémeuse, champignons et œufs|20|2|bYBWY|v
9614:120:Polenta précuite;lait-demi-ecreme:300:Lait demi-écrémé;champignons-de-paris:300:Champignons;22000:220:Œufs (4);gruyere-rape:30:Emmental râpé;huile-d-olive:10:Huile d’olive
Dorez les champignons 8 minutes dans la moitié de l’huile.
Portez le lait et 30 cl d’eau à frémissement, versez la polenta en pluie et remuez 5 minutes. Ajoutez l’emmental.
Faites cuire les œufs au plat dans le reste d’huile, et servez-les sur la polenta avec les champignons.

tofu-cacahuete|Tofu sauce cacahuète et haricots verts|25|2|oTGWB|vr
20904:260:Tofu ferme;9119:110:Riz basmati cru;20061:300:Haricots verts;15202:40:Beurre de cacahuète;11104:20:Sauce soja;2007:15:Jus de citron;huile-de-colza:5:Huile de colza
Faites cuire le riz et les haricots verts.
Dorez le tofu en dés 8 minutes dans l’huile.
Délayez le beurre de cacahuète avec la sauce soja, le citron et 5 cuillères à soupe d’eau chaude.
Versez sur le tofu et les haricots, réchauffez 1 minute et servez avec le riz.

ratatouille-oeufs|Ratatouille aux œufs|45|2|lPGRY|v
20053:300:Aubergine;20020:300:Courgettes;20041:150:Poivron;20169:400:Tomates concassées en boîte;oignon:100:Oignon;22000:220:Œufs (4);huile-d-olive:20:Huile d’olive;pain-complet:80:Pain complet
Faites revenir l’oignon, l’aubergine et le poivron en dés 10 minutes dans l’huile.
Ajoutez les courgettes et les tomates, et laissez mijoter 25 minutes.
Creusez quatre trous, cassez-y les œufs et couvrez 6 à 8 minutes. Servez avec le pain.

pizza-legumes|Pizza aux légumes et mozzarella|30|3|yTRGW|vz
23402:260:Pâte à pizza;sauce-tomate:150:Coulis de tomate;19590:150:Mozzarella;20020:200:Courgette;20041:100:Poivron;20217:40:Roquette;huile-d-olive:5:Huile d’olive
Préchauffez le four à 220 °C.
Faites revenir la courgette et le poivron en fines lamelles 5 minutes dans l’huile.
Étalez la pâte, puis le coulis, les légumes et la mozzarella en morceaux.
Enfournez 12 à 15 minutes et ajoutez la roquette à la sortie du four.

saumon-laque|Saumon laqué soja et miel, riz et épinards|25|2|lOWGB|fr
26036:240:Pavés de saumon crus;9119:110:Riz basmati cru;20083:400:Épinards surgelés;11104:20:Sauce soja;miel:15:Miel;2007:10:Jus de citron;11006:2:Gingembre en poudre
Faites cuire le riz, et faites réchauffer les épinards à la poêle.
Mélangez la sauce soja, le miel, le citron et le gingembre.
Faites cuire le saumon 4 minutes de chaque côté dans une poêle antiadhésive, puis versez la sauce et laissez-la épaissir 1 minute.
Servez le saumon sur le riz, avec les épinards.

cabillaud-croute|Cabillaud en croûte d’herbes|35|2|yWGYB|f
26043:320:Dos de cabillaud crus;4008:450:Pommes de terre épluchées;20061:250:Haricots verts;7500:30:Chapelure;11014:10:Persil frais;11000:4:Ail;huile-d-olive:20:Huile d’olive
Préchauffez le four à 200 °C. Faites cuire les pommes de terre 20 minutes dans l’eau, et ajoutez les haricots pour les 10 dernières.
Mélangez la chapelure, le persil haché, l’ail écrasé et les trois quarts de l’huile.
Étalez sur le poisson et enfournez 12 à 15 minutes, jusqu’à ce que la chair se détache facilement.
Servez avec les légumes et le reste d’huile.

parmentier-poisson|Parmentier de poisson aux poireaux|50|4|bWGYW|f
26134:500:Filets de lieu noir crus;4008:800:Pommes de terre épluchées;20039:500:Poireaux;lait-demi-ecreme:150:Lait demi-écrémé;creme-legere-15:100:Crème légère 15 %;gruyere-rape:40:Emmental râpé;huile-d-olive:15:Huile d’olive
Préchauffez le four à 200 °C. Faites cuire les pommes de terre 20 minutes dans l’eau, puis écrasez-les avec le lait.
Faites fondre les poireaux émincés 12 minutes dans l’huile, puis ajoutez la crème.
Retirez les arêtes du poisson, coupez-le en morceaux et mélangez-le aux poireaux dans un plat.
Couvrez de purée et d’emmental, puis enfournez 25 minutes.

curry-poisson|Curry de poisson au lait de coco|25|3|oYWRG|fr
26134:400:Filets de lieu noir crus;18041:200:Lait de coco;20169:300:Tomates concassées en boîte;20041:150:Poivron;oignon:120:Oignon;9119:160:Riz basmati cru;11005:8:Curry en poudre;huile-de-colza:10:Huile de colza
Faites cuire le riz.
Faites revenir l’oignon et le poivron 6 minutes dans l’huile, avec le curry.
Ajoutez les tomates et le lait de coco, et laissez mijoter 8 minutes.
Ajoutez le poisson en gros morceaux et laissez cuire 6 minutes à feu doux, sans trop remuer.

moules-fenouil|Moules à la tomate et au fenouil|25|2|bKROG|f
10014:300:Chair de moules (4 fois ce poids avec les coquilles);20028:250:Fenouil;20169:300:Tomates concassées en boîte;oignon:100:Oignon;11000:6:Ail;huile-d-olive:15:Huile d’olive;pain-complet:140:Pain complet
Rincez les moules et jetez celles qui sont cassées ou qui restent ouvertes quand on les tapote.
Faites revenir l’oignon, l’ail et le fenouil émincés 8 minutes dans l’huile, puis ajoutez les tomates.
Ajoutez les moules, couvrez et laissez cuire 5 à 6 minutes à feu vif. Jetez celles qui ne se sont pas ouvertes.
Servez avec le pain.

calamars-tomate|Calamars mijotés à la tomate|50|3|rWRYG|fr
10001:500:Calamars nettoyés crus;20169:400:Tomates concassées en boîte;20041:200:Poivron;oignon:120:Oignon;11000:6:Ail;9119:170:Riz basmati cru;huile-d-olive:20:Huile d’olive;11049:3:Paprika
Faites revenir l’oignon, l’ail et le poivron 6 minutes dans l’huile.
Ajoutez les calamars en anneaux 3 minutes, puis les tomates et le paprika.
Laissez mijoter 35 minutes à couvert, jusqu’à ce que les calamars soient tendres.
Servez avec le riz.

sardines-four|Sardines au four, tomates et semoule|25|2|bBRYG|f
26065:240:Filets de sardines crus;tomates-cerises:300:Tomates cerises;9610:120:Semoule crue;2007:20:Jus de citron;huile-d-olive:10:Huile d’olive;11014:8:Persil frais;11042:2:Cumin
Préchauffez le four à 200 °C.
Disposez les tomates coupées en deux et les sardines dans un plat, avec l’huile et le cumin, puis enfournez 12 minutes.
Versez 15 cl d’eau bouillante sur la semoule, couvrez 5 minutes et égrainez.
Servez avec le citron et le persil.

dorade-fenouil|Dorade au four, fenouil et pommes de terre|45|2|lWGYO|f
26088:260:Filets de dorade crus;4008:450:Pommes de terre épluchées;20028:300:Fenouil;2007:20:Jus de citron;huile-d-olive:15:Huile d’olive;11093:5:Aneth frais
Préchauffez le four à 200 °C.
Coupez les pommes de terre et le fenouil en fines tranches, mélangez-les avec l’huile et enfournez 30 minutes.
Posez la dorade dessus, arrosez de citron et poursuivez 10 minutes.
Parsemez d’aneth.

saint-jacques|Saint-Jacques et écrasé de petits pois|25|2|bWGGY|f
10045:280:Noix de Saint-Jacques crues;20084:400:Petits pois surgelés;4008:300:Pommes de terre épluchées;creme-legere-15:50:Crème légère 15 %;beurre:15:Beurre;11027:5:Menthe fraîche
Faites cuire les pommes de terre en petits cubes 12 minutes dans l’eau, et ajoutez les petits pois pour les 5 dernières.
Égouttez, puis écrasez avec la crème et la menthe.
Séchez les noix et saisissez-les 1 à 2 minutes de chaque côté dans le beurre bien chaud.

tacos-poisson|Tacos de poisson au chou rouge|20|2|rTWPG|f
26129:280:Filets de lieu jaune crus;7815:160:Tortillas de blé (4 petites);20014:200:Chou rouge;avocat:80:Avocat;skyr-nature:100:Skyr nature;2007:20:Jus de citron;11049:3:Paprika;huile-d-olive:10:Huile d’olive
Émincez finement le chou et mélangez-le avec la moitié du citron.
Enrobez le poisson de paprika et faites-le cuire 3 minutes de chaque côté dans l’huile.
Mélangez le skyr et le reste du citron. Réchauffez les tortillas à la poêle.
Garnissez de chou, de poisson émietté, d’avocat et de sauce.

pates-saumon|Pâtes au saumon et aux courgettes|20|2|oYOGW|ft
9810:140:Pâtes sèches;26036:180:Pavés de saumon crus;20020:350:Courgettes;12069:80:Fromage frais à tartiner allégé;2007:15:Jus de citron;huile-d-olive:5:Huile d’olive;11093:5:Aneth frais
Faites cuire les pâtes et gardez un verre d’eau de cuisson.
Faites revenir les courgettes en petits dés 8 minutes dans l’huile, puis ajoutez le saumon en cubes 4 minutes.
Ajoutez le fromage frais, le citron et un peu d’eau de cuisson.
Mélangez avec les pâtes et l’aneth.

thon-sesame|Thon au sésame, brocoli et riz|20|2|yRWGB|fr
26064:260:Steaks de thon crus;15010:15:Graines de sésame;9119:120:Riz basmati cru;20057:350:Brocoli;11104:15:Sauce soja;2007:15:Jus de citron;huile-de-colza:15:Huile de colza
Faites cuire le riz, et le brocoli 8 minutes à la vapeur.
Enrobez le thon de sésame et faites-le cuire 3 minutes de chaque côté dans l’huile, ou plus longtemps si vous l’aimez bien cuit.
Mélangez la sauce soja et le citron.
Servez le thon tranché sur le riz, avec le brocoli et la sauce.

boeuf-carottes|Bœuf braisé aux carottes|180|4|oBOYO|b
6270:600:Paleron de bœuf cru;carotte-crue:800:Carottes;4008:600:Pommes de terre épluchées;oignon:200:Oignons;20068:40:Concentré de tomate;9435:15:Farine de blé;huile-d-olive:20:Huile d’olive;11038:2:Thym séché
Coupez la viande en morceaux et dorez-la 8 minutes dans l’huile, puis ajoutez les oignons émincés.
Saupoudrez de farine, remuez, puis ajoutez le concentré de tomate, le thym et de l’eau à hauteur.
Laissez mijoter 1 h 30 à feu doux et à couvert.
Ajoutez les carottes en rondelles et les pommes de terre en morceaux, et poursuivez 45 minutes à 1 heure, jusqu’à ce que la viande soit fondante.

blanquette-veau|Blanquette de veau légère|120|4|yWOBW|br
6560:600:Épaule de veau crue;carotte-crue:400:Carottes;champignons-de-paris:300:Champignons;20039:200:Poireau;creme-legere-15:120:Crème légère 15 %;9435:25:Farine de blé;2007:15:Jus de citron;9119:200:Riz basmati cru
Couvrez la viande en morceaux d’eau froide, portez à ébullition et retirez l’écume.
Ajoutez les carottes et le poireau en rondelles, et laissez mijoter 1 h 15 à couvert. Ajoutez les champignons pour les 15 dernières minutes.
Faites cuire le riz. Prélevez 40 cl de bouillon.
Délayez la farine dans la crème, versez dans le bouillon et faites épaissir 3 minutes en remuant.
Ajoutez le citron, puis mélangez à la viande et aux légumes.

tajine-agneau|Tajine d’agneau aux pruneaux|120|4|rBKYO|b
21505:560:Épaule d’agneau maigre crue;13042:120:Pruneaux secs;carotte-crue:400:Carottes;oignon:200:Oignons;9610:200:Semoule crue;15000:20:Amandes;huile-d-olive:15:Huile d’olive;11025:3:Cannelle;11006:3:Gingembre en poudre
Dorez l’agneau en morceaux 8 minutes dans l’huile, puis ajoutez les oignons et les épices.
Ajoutez les carottes et 50 cl d’eau, et laissez mijoter 1 h 15 à couvert.
Ajoutez les pruneaux et poursuivez 20 minutes.
Versez 25 cl d’eau bouillante sur la semoule, couvrez 5 minutes et égrainez. Servez avec les amandes concassées.

boeuf-brocoli|Bœuf sauté au brocoli|20|2|lBGWO|br
6206:260:Rumsteck cru;20057:400:Brocoli;carotte-crue:120:Carotte;9119:120:Riz basmati cru;11104:25:Sauce soja;miel:8:Miel;11000:4:Ail;huile-de-colza:15:Huile de colza
Faites cuire le riz. Coupez le bœuf en fines lanières.
Saisissez-le 2 minutes à feu vif dans la moitié de l’huile, puis réservez-le.
Faites sauter le brocoli et la carotte 8 minutes dans le reste d’huile, avec l’ail et un fond d’eau.
Remettez le bœuf avec la sauce soja et le miel, et mélangez 1 minute.

poulet-basquaise|Poulet basquaise|55|4|rRYGW|br
36019:600:Hauts de cuisse de poulet crus, sans peau ni os;20041:500:Poivrons;20169:400:Tomates concassées en boîte;oignon:200:Oignons;9119:240:Riz basmati cru;huile-d-olive:20:Huile d’olive;11000:6:Ail;11049:4:Paprika
Dorez le poulet 6 minutes dans l’huile, puis réservez-le.
Faites revenir les oignons, les poivrons et l’ail 10 minutes, puis ajoutez les tomates et le paprika.
Remettez le poulet, couvrez et laissez mijoter 30 minutes, jusqu’à ce qu’il soit cuit à cœur.
Servez avec le riz.

poulet-choufleur|Poulet au paprika et chou-fleur rôti|45|2|oOWYG|b
36019:300:Hauts de cuisse de poulet crus, sans peau ni os;20016:500:Chou-fleur;4008:350:Pommes de terre épluchées;huile-d-olive:20:Huile d’olive;11049:4:Paprika;skyr-nature:80:Skyr nature;2007:10:Jus de citron
Préchauffez le four à 200 °C.
Mélangez le poulet, le chou-fleur en bouquets et les pommes de terre en petits cubes avec l’huile et le paprika.
Étalez sur une plaque et enfournez 35 minutes, en remuant à mi-cuisson, jusqu’à ce que le poulet soit cuit à cœur.
Servez avec le skyr mélangé au citron.

steak-frites|Steak et frites au four|45|2|yBYGY|b
6206:280:Steaks de rumsteck crus;4008:600:Pommes de terre épluchées;salade-verte:120:Salade;vinaigrette:20:Vinaigrette;huile-de-colza:20:Huile de colza
Préchauffez le four à 210 °C. Coupez les pommes de terre en bâtonnets, rincez-les et séchez-les bien.
Mélangez-les avec les trois quarts de l’huile et enfournez 30 à 35 minutes, en les retournant à mi-cuisson.
Faites cuire les steaks dans le reste d’huile, 2 à 4 minutes de chaque côté selon votre goût.
Servez avec la salade assaisonnée.

porc-ananas|Sauté de porc à l’ananas|25|3|yYBRW|br
28204:400:Filet mignon de porc cru;13002:300:Ananas;20041:200:Poivron;oignon:120:Oignon;9119:180:Riz basmati cru;11104:25:Sauce soja;11006:3:Gingembre en poudre;huile-de-colza:15:Huile de colza
Faites cuire le riz.
Dorez le porc en cubes 6 minutes dans l’huile, puis réservez-le.
Faites sauter l’oignon et le poivron 6 minutes, puis ajoutez l’ananas en morceaux et le gingembre.
Remettez le porc avec la sauce soja et 5 cl d’eau, et laissez cuire 5 minutes, jusqu’à ce qu’il soit cuit à cœur.

escalope-milanaise|Escalopes de veau panées et tagliatelles|30|2|bYRTG|bt
6521:260:Escalopes de veau crues;22000:55:Œuf (1);7500:40:Chapelure;9810:130:Tagliatelles sèches;sauce-tomate:200:Coulis de tomate;huile-d-olive:20:Huile d’olive;salade-verte:80:Salade
Aplatissez les escalopes, passez-les dans l’œuf battu puis dans la chapelure.
Faites cuire les pâtes et réchauffez le coulis.
Dorez les escalopes 3 à 4 minutes de chaque côté dans l’huile.
Servez avec les pâtes à la tomate et la salade.

boulettes-boeuf|Boulettes de bœuf à la tomate et semoule|35|3|rBRYG|b
6250:400:Bœuf haché 5 % cru;22000:55:Œuf (1);7500:30:Chapelure;20169:400:Tomates concassées en boîte;20020:300:Courgettes;oignon:120:Oignon;9610:150:Semoule crue;huile-d-olive:15:Huile d’olive;11042:4:Cumin
Mélangez le bœuf, l’œuf, la chapelure et le cumin, puis formez une quinzaine de boulettes.
Dorez-les 6 minutes dans l’huile et réservez-les.
Faites revenir l’oignon et les courgettes 6 minutes, puis ajoutez les tomates et les boulettes. Laissez mijoter 12 minutes, jusqu’à ce qu’elles soient cuites à cœur.
Versez 20 cl d’eau bouillante sur la semoule, couvrez 5 minutes et égrainez.

lapin-moutarde|Lapin à la moutarde|65|4|yBYOW|b
34001:560:Lapin cru, désossé;11013:50:Moutarde;creme-legere-15:120:Crème légère 15 %;4008:800:Pommes de terre épluchées;carotte-crue:400:Carottes;oignon:120:Oignon;huile-d-olive:10:Huile d’olive;11038:2:Thym séché
Badigeonnez le lapin de moutarde et dorez-le 8 minutes dans l’huile, avec l’oignon.
Ajoutez les carottes, le thym et 30 cl d’eau, et laissez mijoter 45 minutes à couvert.
Faites cuire les pommes de terre 20 minutes à part.
Ajoutez la crème au lapin et réchauffez 3 minutes sans faire bouillir.

hachis-parmentier|Hachis parmentier|50|4|bBYOY|b
6250:500:Bœuf haché 5 % cru;4008:900:Pommes de terre épluchées;carotte-crue:200:Carottes;oignon:150:Oignon;sauce-tomate:150:Coulis de tomate;lait-demi-ecreme:180:Lait demi-écrémé;gruyere-rape:50:Emmental râpé;huile-d-olive:15:Huile d’olive
Faites cuire les pommes de terre 20 minutes dans l’eau, puis écrasez-les avec le lait.
Faites revenir l’oignon et les carottes en petits dés 8 minutes dans l’huile.
Ajoutez le bœuf et faites-le cuire 6 à 8 minutes, puis ajoutez le coulis.
Versez dans un plat, couvrez de purée et d’emmental, puis enfournez 20 minutes à 200 °C.

carbonara|Spaghettis à la carbonara|20|2|yYBWY|bt
9810:160:Spaghettis secs;28720:80:Lardons fumés;22000:165:Œufs (3);parmesan:30:Parmesan
Faites cuire les pâtes et gardez un verre d’eau de cuisson.
Dorez les lardons à la poêle sans matière grasse, puis jetez le gras rendu.
Battez les œufs avec le parmesan et du poivre.
Hors du feu, mélangez les pâtes bien chaudes, les lardons, les œufs et un peu d’eau de cuisson, en remuant vite pour obtenir une sauce crémeuse.

pates-pesto|Pâtes au pesto, haricots verts et mozzarella|20|2|lYGWG|t
9810:150:Pâtes sèches;20061:300:Haricots verts;pesto:40:Pesto;19590:100:Mozzarella;tomates-cerises:150:Tomates cerises
Faites cuire les pâtes, et ajoutez les haricots verts pour les 10 dernières minutes.
Égouttez en gardant un peu d’eau de cuisson.
Mélangez hors du feu avec le pesto et l’eau de cuisson, puis ajoutez les tomates coupées en deux et la mozzarella en dés.

penne-arrabbiata|Penne à l’arrabbiata et pois chiches|25|2|rYRTG|vt
9810:140:Penne sèches;20169:400:Tomates concassées en boîte;20532:200:Pois chiches en boîte, égouttés;20151:5:Piment;11000:8:Ail;huile-d-olive:15:Huile d’olive;11014:6:Persil frais
Faites revenir l’ail et le piment émincés 1 minute dans l’huile, à feu doux.
Ajoutez les tomates et les pois chiches, et laissez mijoter 15 minutes.
Faites cuire les pâtes pendant ce temps.
Mélangez avec la sauce et le persil.

pates-poulet|Pâtes au poulet et aux champignons|25|2|bYBWG|bt
9810:140:Tagliatelles sèches;36017:260:Filets de poulet crus;champignons-de-paris:300:Champignons;oignon:80:Oignon;creme-legere-15:100:Crème légère 15 %;huile-d-olive:10:Huile d’olive;11014:6:Persil frais
Faites dorer le poulet en lanières 6 minutes dans l’huile, puis réservez-le.
Faites revenir l’oignon et les champignons 8 minutes dans la même poêle.
Faites cuire les pâtes pendant ce temps.
Remettez le poulet avec la crème et laissez cuire 3 minutes, jusqu’à ce qu’il soit cuit à cœur. Mélangez avec les pâtes et le persil.

pates-sardines|Pâtes aux sardines et au citron|20|2|yYBOG|ft
9810:150:Spaghettis secs;26040:120:Sardines à l’huile d’olive, égouttées;20028:250:Fenouil;7500:20:Chapelure;2007:20:Jus de citron;huile-d-olive:10:Huile d’olive;11000:4:Ail
Faites revenir le fenouil émincé 12 minutes dans l’huile avec l’ail et un fond d’eau.
Faites cuire les pâtes et gardez un verre d’eau de cuisson.
Dorez la chapelure 2 minutes à sec dans une autre poêle.
Ajoutez les sardines écrasées, le citron et les pâtes au fenouil, allongez d’eau de cuisson et parsemez de chapelure.

linguine-crevettes|Linguines aux crevettes, tomates et ail|20|2|rYORG|ft
9810:160:Linguines sèches;crevettes-cuites:220:Crevettes cuites décortiquées;tomates-cerises:300:Tomates cerises;20217:60:Roquette;11000:8:Ail;huile-d-olive:20:Huile d’olive;2007:10:Jus de citron
Faites cuire les pâtes et gardez un verre d’eau de cuisson.
Faites revenir l’ail 1 minute dans l’huile, puis ajoutez les tomates coupées en deux et laissez cuire 6 minutes.
Ajoutez les crevettes 2 minutes, puis le citron.
Mélangez avec les pâtes, un peu d’eau de cuisson et la roquette.

bolognaise-lentilles|Bolognaise de lentilles corail|35|4|oYROG|vt
9870:280:Pâtes complètes sèches;20535:180:Lentilles corail sèches;20169:800:Tomates concassées en boîte;carotte-crue:200:Carottes;oignon:150:Oignon;20068:40:Concentré de tomate;huile-d-olive:20:Huile d’olive;11000:6:Ail
Faites revenir l’oignon, l’ail et les carottes en petits dés 8 minutes dans l’huile.
Ajoutez les lentilles rincées, les tomates, le concentré et 25 cl d’eau.
Laissez mijoter 20 minutes en remuant de temps en temps, en ajoutant de l’eau si la sauce accroche.
Faites cuire les pâtes et servez-les avec la sauce.

pates-dinde-brocoli|Pâtes complètes à la dinde et au brocoli|25|2|lYGTR|bt
9870:140:Pâtes complètes sèches;36304:260:Escalopes de dinde crues;20057:350:Brocoli;12069:70:Fromage frais à tartiner allégé;huile-d-olive:10:Huile d’olive;11000:4:Ail
Faites cuire les pâtes, et ajoutez le brocoli en petits bouquets pour les 5 dernières minutes. Gardez un verre d’eau de cuisson.
Faites dorer la dinde en lanières 7 à 8 minutes dans l’huile avec l’ail, jusqu’à ce qu’elle soit cuite à cœur.
Ajoutez le fromage frais et un peu d’eau de cuisson, puis mélangez le tout.

pates-gorgonzola|Pâtes au gorgonzola, épinards et noix|20|2|bYGWB|t
9810:150:Pâtes sèches;12524:70:Gorgonzola;20059:300:Épinards frais;lait-demi-ecreme:80:Lait demi-écrémé;15005:20:Noix
Faites cuire les pâtes.
Faites fondre les épinards 3 minutes à la poêle, puis pressez-les pour retirer l’eau.
Faites fondre le gorgonzola dans le lait à feu doux.
Mélangez avec les pâtes et les épinards, puis ajoutez les noix concassées.

gratin-pates|Gratin de pâtes au jambon et courgettes|45|4|yYRGW|bt
9810:260:Macaronis secs;28900:240:Jambon cuit supérieur;20020:500:Courgettes;lait-demi-ecreme:400:Lait demi-écrémé;9435:30:Farine de blé;beurre:20:Beurre;gruyere-rape:80:Emmental râpé
Préchauffez le four à 200 °C. Faites cuire les pâtes 2 minutes de moins que sur le paquet.
Faites revenir les courgettes en dés 8 minutes dans une poêle antiadhésive.
Faites fondre le beurre, ajoutez la farine, puis le lait peu à peu en fouettant jusqu’à ce que la sauce épaississe.
Mélangez le tout avec le jambon dans un plat, couvrez d’emmental et enfournez 20 minutes.

pates-aubergine|Pâtes à l’aubergine et à la ricotta|35|2|rYPRW|vt
9810:150:Pâtes sèches;20053:400:Aubergine;20169:400:Tomates concassées en boîte;19585:120:Ricotta;11000:6:Ail;huile-d-olive:20:Huile d’olive;11033:6:Basilic frais
Faites dorer l’aubergine en dés 12 minutes dans l’huile, en remuant souvent.
Ajoutez l’ail et les tomates, et laissez mijoter 12 minutes.
Faites cuire les pâtes et mélangez-les avec la sauce.
Servez avec la ricotta et le basilic.

pates-grecque|Salade de pâtes à la grecque|20|2|bYRPW|vlat
9870:140:Pâtes complètes sèches;feta:90:Feta;13032:40:Olives noires en bocal, égouttées;tomates-cerises:200:Tomates cerises;concombre:200:Concombre;20238:40:Oignon rouge;huile-d-olive:10:Huile d’olive;2007:15:Jus de citron
Faites cuire les pâtes, puis rincez-les à l’eau froide et égouttez-les bien.
Coupez les tomates, le concombre et l’oignon.
Mélangez avec les olives, la feta, l’huile et le citron. Goûtez avant de saler.

paella|Paella au poulet et aux crevettes|50|4|yYORG|bfr
9100:280:Riz rond cru;36019:320:Hauts de cuisse de poulet crus, sans peau ni os;crevettes-cuites:200:Crevettes cuites décortiquées;30315:50:Chorizo;20041:250:Poivron;20084:150:Petits pois surgelés;20169:200:Tomates concassées en boîte;oignon:120:Oignon;huile-d-olive:15:Huile d’olive;11049:4:Paprika;11089:2:Curcuma
Dorez le poulet en morceaux et le chorizo 6 minutes dans l’huile.
Ajoutez l’oignon et le poivron 6 minutes, puis les tomates, les épices et le riz.
Versez 80 cl d’eau chaude et laissez cuire 18 minutes à feu moyen, sans remuer.
Ajoutez les petits pois et les crevettes, poursuivez 5 minutes, puis laissez reposer 5 minutes à couvert.

risotto-asperges|Risotto aux asperges et petits pois|35|2|lWGYG|r
9100:150:Riz rond cru;20279:250:Asperges vertes;20084:180:Petits pois surgelés;oignon:80:Oignon;parmesan:40:Parmesan;huile-d-olive:15:Huile d’olive
Faites cuire les asperges en tronçons et les petits pois 5 minutes dans l’eau, puis gardez cette eau bien chaude.
Faites revenir l’oignon dans l’huile, ajoutez le riz et remuez 2 minutes.
Versez environ 60 cl de l’eau de cuisson, louche après louche, en remuant souvent, pendant 18 à 20 minutes.
Ajoutez les légumes et le parmesan hors du feu.

nasi-goreng|Riz sauté au poulet et à l’œuf|25|2|oYBOG|br
9119:130:Riz basmati cru;36017:200:Filets de poulet crus;22000:110:Œufs (2);carotte-crue:120:Carotte;20069:150:Chou vert;oignon:80:Oignon;11104:20:Sauce soja;11000:4:Ail;20151:3:Piment;huile-de-colza:15:Huile de colza
Faites cuire le riz, puis étalez-le pour qu’il refroidisse un peu.
Faites sauter le poulet en petits morceaux 6 minutes dans la moitié de l’huile, puis ajoutez l’oignon, l’ail, le piment, la carotte et le chou en fines lamelles. Laissez cuire 6 minutes.
Ajoutez le riz et la sauce soja, et faites sauter 3 minutes à feu vif.
Faites cuire les œufs au plat dans le reste d’huile et posez-les dessus.

dal-riz|Dal de lentilles corail et riz|30|4|yYOWG|vr
20535:260:Lentilles corail sèches;9119:220:Riz basmati cru;18041:150:Lait de coco;20169:400:Tomates concassées en boîte;20059:150:Épinards frais;oignon:150:Oignon;11005:8:Curry en poudre;11006:3:Gingembre en poudre;huile-de-colza:15:Huile de colza
Faites revenir l’oignon 5 minutes dans l’huile avec le curry et le gingembre.
Ajoutez les lentilles rincées, les tomates, le lait de coco et 50 cl d’eau.
Laissez mijoter 18 minutes en remuant de temps en temps. Faites cuire le riz pendant ce temps.
Ajoutez les épinards 2 minutes et servez avec le riz.

tomates-farcies|Tomates farcies au bœuf et riz|60|4|rRBWG|br
20276:1000:Tomates (8);6250:450:Bœuf haché 5 % cru;9119:220:Riz basmati cru;oignon:120:Oignon;22000:55:Œuf (1);7500:25:Chapelure;11014:15:Persil frais;11000:6:Ail;huile-d-olive:25:Huile d’olive
Préchauffez le four à 180 °C. Coupez le chapeau des tomates et videz-les en gardant la chair.
Mélangez le bœuf, l’œuf, la chapelure, le persil, l’ail et la moitié de l’oignon, puis garnissez les tomates.
Étalez dans un plat le riz cru, le reste d’oignon, l’huile, la chair des tomates mixée et 35 cl d’eau chaude.
Posez les tomates dessus et enfournez 45 minutes, jusqu’à ce que la viande soit cuite à cœur et le riz tendre. Ajoutez un peu d’eau en cours de cuisson si besoin.

biryani-poulet|Riz épicé au poulet, façon biryani|50|4|yYBRG|br
9119:260:Riz basmati cru;36019:500:Hauts de cuisse de poulet crus, sans peau ni os;skyr-nature:150:Skyr nature;oignon:250:Oignons;20169:200:Tomates concassées en boîte;13046:40:Raisins secs;11005:10:Curry en poudre;11025:1:Cannelle;huile-de-colza:20:Huile de colza;11094:10:Coriandre fraîche
Mélangez le poulet en morceaux avec le skyr et le curry.
Faites dorer les oignons émincés 10 minutes dans l’huile. Ajoutez le poulet et les tomates, et laissez mijoter 12 minutes.
Pendant ce temps, faites cuire le riz 6 minutes dans l’eau avec la cannelle, puis égouttez-le.
Étalez le riz et les raisins sur le poulet, couvrez et laissez cuire 12 minutes à feu très doux, jusqu’à ce que le poulet soit cuit à cœur. Parsemez de coriandre.

bibimbap|Bol de riz au bœuf façon bibimbap|30|2|rWBOG|br
9100:140:Riz rond cru;6206:200:Rumsteck cru;22000:110:Œufs (2);carotte-crue:150:Carotte;20059:200:Épinards frais;champignons-de-paris:150:Champignons;11104:25:Sauce soja;miel:6:Miel;15010:8:Graines de sésame;huile-de-colza:15:Huile de colza
Faites cuire le riz.
Mélangez le bœuf en fines lanières avec la moitié de la sauce soja et le miel.
Faites sauter séparément la carotte en bâtonnets, les champignons et les épinards, quelques minutes chacun, dans la moitié de l’huile.
Saisissez le bœuf 2 minutes à feu vif, puis faites cuire les œufs au plat dans le reste d’huile.
Disposez tout sur le riz avec le sésame et le reste de sauce soja.

bol-mexicain|Bol de riz mexicain aux haricots rouges|25|2|oWRYG|vlr
9102:120:Riz complet cru;20524:220:Haricots rouges en boîte, égouttés;mais-en-conserve:100:Maïs en boîte, égoutté;tomates-cerises:150:Tomates cerises;avocat:80:Avocat;skyr-nature:80:Skyr nature;2007:20:Jus de citron;11049:3:Paprika;11042:2:Cumin;huile-d-olive:10:Huile d’olive
Faites cuire le riz selon le temps du paquet.
Réchauffez les haricots et le maïs 5 minutes dans l’huile, avec le paprika et le cumin.
Disposez-les sur le riz avec les tomates et l’avocat.
Ajoutez le skyr mélangé au citron.

salade-riz-thon|Salade de riz complet au thon|30|2|bWPYR|lafr
9102:130:Riz complet cru;thon-en-conserve-au-naturel:160:Thon au naturel, égoutté;mais-en-conserve:100:Maïs en boîte, égoutté;20041:150:Poivron;concombre:150:Concombre;olives-vertes:30:Olives vertes, égouttées;huile-d-olive:15:Huile d’olive;2007:15:Jus de citron
Faites cuire le riz, rincez-le à l’eau froide et égouttez-le bien.
Coupez le poivron et le concombre en dés.
Mélangez le tout avec le thon, le maïs, les olives, l’huile et le citron. Gardez au réfrigérateur.

risotto-butternut|Risotto à la courge butternut et au chèvre|40|2|oOWOG|vr
9100:150:Riz rond cru;20138:450:Courge butternut;fromage-de-chevre-frais:80:Fromage de chèvre frais;oignon:80:Oignon;15005:15:Noix;huile-d-olive:10:Huile d’olive
Faites revenir l’oignon et la courge en petits dés 8 minutes dans l’huile.
Ajoutez le riz et remuez 2 minutes.
Versez 60 cl d’eau chaude, louche après louche, en remuant souvent, pendant 18 à 20 minutes.
Ajoutez le chèvre hors du feu, puis les noix concassées.

gratin-riz|Gratin de riz aux courgettes et à la feta|50|4|lGWYW|vr
9119:220:Riz basmati cru;20020:800:Courgettes;22000:220:Œufs (4);feta:120:Feta;lait-demi-ecreme:200:Lait demi-écrémé;gruyere-rape:50:Emmental râpé;oignon:120:Oignon;huile-d-olive:15:Huile d’olive
Préchauffez le four à 200 °C et faites cuire le riz.
Faites revenir l’oignon et les courgettes en rondelles 10 minutes dans l’huile.
Battez les œufs avec le lait, puis mélangez avec le riz, les courgettes et la feta émiettée.
Versez dans un plat, couvrez d’emmental et enfournez 25 minutes.

riz-lentilles|Riz aux lentilles et oignons dorés|45|3|yWBBW|vlr
9119:150:Riz basmati cru;20585:180:Lentilles vertes sèches;oignon:400:Oignons;huile-d-olive:30:Huile d’olive;11042:4:Cumin;skyr-nature:200:Skyr nature;2007:15:Jus de citron
Faites cuire les lentilles 15 minutes dans une grande casserole d’eau.
Faites dorer les oignons émincés 20 minutes dans l’huile, à feu moyen, en remuant souvent.
Ajoutez le riz et le cumin aux lentilles, et poursuivez 12 minutes, jusqu’à ce que tout soit tendre. Égouttez.
Mélangez avec la moitié des oignons, couvrez du reste et servez avec le skyr mélangé au citron.

pizza-margherita|Pizza margherita, pâte maison|110|3|rTRWG|vz
9435:270:Farine de blé;11045:5:Levure de boulanger sèche;11017:4:Sel;huile-d-olive:20:Huile d’olive;sauce-tomate:180:Coulis de tomate;19590:200:Mozzarella;11033:8:Basilic frais;11035:1:Origan séché
Mélangez la farine et le sel, puis ajoutez la levure délayée dans 16 cl d’eau tiède et les trois quarts de l’huile.
Pétrissez 8 minutes, couvrez et laissez lever 1 h à 1 h 15, jusqu’à ce que la pâte double de volume.
Préchauffez le four à 240 °C avec la plaque. Étalez la pâte finement sur du papier cuisson.
Garnissez de coulis, d’origan et de mozzarella bien égouttée, puis enfournez 10 à 12 minutes.
Ajoutez le basilic et le reste d’huile à la sortie du four.

pizza-reine|Pizza reine|30|2|yRWRB|bz
23402:240:Pâte à pizza;sauce-tomate:120:Coulis de tomate;28900:120:Jambon cuit supérieur;champignons-de-paris:200:Champignons;19590:100:Mozzarella;11035:1:Origan séché
Préchauffez le four à 220 °C.
Faites revenir les champignons émincés 6 minutes à la poêle, sans matière grasse, pour retirer leur eau.
Étalez le coulis sur la pâte, puis le jambon, les champignons et la mozzarella.
Saupoudrez d’origan et enfournez 12 à 15 minutes.

pizza-chevre-miel|Pizza chèvre, miel et noix|25|2|lWGWB|vz
23402:240:Pâte à pizza;12069:80:Fromage frais à tartiner allégé;12812:90:Bûche de chèvre;20059:150:Épinards frais;15005:15:Noix;miel:12:Miel;20217:30:Roquette
Préchauffez le four à 220 °C et faites fondre les épinards 3 minutes à la poêle, puis pressez-les.
Étalez le fromage frais sur la pâte, puis les épinards et le chèvre en rondelles.
Enfournez 12 à 15 minutes.
Ajoutez les noix, le miel et la roquette à la sortie du four.

pizza-thon|Pizza au thon, oignon et olives|25|2|bRTPK|fz
23402:240:Pâte à pizza;sauce-tomate:140:Coulis de tomate;thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;20238:80:Oignon rouge;13032:20:Olives noires en bocal, égouttées;19590:80:Mozzarella;11035:1:Origan séché
Préchauffez le four à 220 °C.
Étalez le coulis sur la pâte, puis le thon émietté, l’oignon en fines lamelles et les olives.
Ajoutez la mozzarella et l’origan, et enfournez 12 à 15 minutes.

pizza-poulet|Pizza au poulet, poivron et maïs|35|2|oRYRG|bz
23402:240:Pâte à pizza;sauce-tomate:120:Coulis de tomate;36017:180:Filet de poulet cru;20041:120:Poivron;mais-en-conserve:60:Maïs en boîte, égoutté;19590:80:Mozzarella;huile-d-olive:5:Huile d’olive;11049:3:Paprika
Préchauffez le four à 220 °C.
Faites cuire le poulet en petits dés et le poivron 8 minutes dans l’huile, avec le paprika, jusqu’à ce que le poulet soit cuit à cœur.
Étalez le coulis sur la pâte, puis le poulet, le poivron, le maïs et la mozzarella.
Enfournez 12 à 15 minutes.

pizza-boeuf|Pizza au bœuf épicé et à l’œuf|35|3|rRBYR|bz
23402:260:Pâte à pizza;sauce-tomate:150:Coulis de tomate;6250:250:Bœuf haché 5 % cru;oignon:100:Oignon;20041:120:Poivron;22000:165:Œufs (3);gruyere-rape:40:Emmental râpé;11042:3:Cumin;huile-d-olive:5:Huile d’olive
Préchauffez le four à 220 °C.
Faites revenir l’oignon et le poivron 5 minutes dans l’huile, puis ajoutez le bœuf et le cumin, et faites-le cuire 6 minutes.
Étalez le coulis sur la pâte, puis la viande et l’emmental, et enfournez 8 minutes.
Cassez les œufs dessus et poursuivez 6 à 7 minutes, jusqu’à ce que le blanc soit pris.

pizza-jambon-cru|Pizza au jambon cru et à la roquette|25|2|lRRGW|bz
23402:240:Pâte à pizza;sauce-tomate:120:Coulis de tomate;19590:100:Mozzarella;28800:45:Jambon cru;tomates-cerises:150:Tomates cerises;20217:60:Roquette
Préchauffez le four à 220 °C.
Étalez le coulis sur la pâte, puis la mozzarella et les tomates coupées en deux.
Enfournez 12 à 15 minutes.
Ajoutez le jambon et la roquette à la sortie du four.

pizza-reblochon|Pizza pommes de terre et reblochon|45|3|yWYBG|bz
23402:260:Pâte à pizza;4008:300:Pommes de terre épluchées;12045:100:Reblochon;28720:60:Lardons fumés;oignon:120:Oignon;creme-legere-15:80:Crème légère 15 %;salade-verte:120:Salade
Préchauffez le four à 220 °C. Coupez les pommes de terre en fines rondelles et faites-les cuire 8 minutes dans l’eau.
Faites dorer les lardons et l’oignon émincé 8 minutes à la poêle, puis jetez le gras.
Étalez la crème sur la pâte, puis les pommes de terre, les lardons, l’oignon et le reblochon en tranches.
Enfournez 15 minutes et servez avec la salade.

pizza-fromages|Pizza aux quatre fromages|25|3|bWYWB|z
23402:260:Pâte à pizza;sauce-tomate:150:Coulis de tomate;19590:100:Mozzarella;12524:40:Gorgonzola;12812:50:Bûche de chèvre;gruyere-rape:40:Emmental râpé;salade-verte:120:Salade
Préchauffez le four à 220 °C.
Étalez le coulis sur la pâte.
Répartissez les fromages en petits morceaux et enfournez 12 à 15 minutes.
Servez avec la salade.

pizza-pita|Pizza express sur pain pita|15|1|yTRWG|vz
7180:80:Pain pita (1);sauce-tomate:60:Coulis de tomate;19590:60:Mozzarella;tomates-cerises:80:Tomates cerises;champignons-de-paris:60:Champignons;11035:1:Origan séché;20217:20:Roquette
Préchauffez le four à 220 °C.
Étalez le coulis sur le pain, puis les champignons en fines lamelles, les tomates coupées en deux et la mozzarella.
Saupoudrez d’origan et enfournez 8 à 10 minutes.
Ajoutez la roquette avant de servir.

pizza-skyr|Pizza à la pâte au skyr et à la dinde|35|2|oTRRG|bz
9435:180:Farine de blé;skyr-nature:180:Skyr nature;11046:6:Levure chimique;sauce-tomate:120:Coulis de tomate;blanc-de-dinde-en-tranches:100:Blanc de dinde;19590:80:Mozzarella;20020:150:Courgette;huile-d-olive:5:Huile d’olive
Préchauffez le four à 220 °C.
Mélangez la farine, la levure et le skyr, puis pétrissez 2 minutes. Ajoutez un peu de farine si la pâte colle.
Étalez-la sur du papier cuisson et précuisez-la 6 minutes.
Garnissez de coulis, de courgette en rondelles très fines, de dinde et de mozzarella. Ajoutez l’huile et enfournez 12 minutes.

pizza-pois-chiches|Pizza à la farine de pois chiches|35|2|yYRPW|vz
9580:160:Farine de pois chiches;huile-d-olive:20:Huile d’olive;sauce-tomate:120:Coulis de tomate;20053:200:Aubergine;feta:70:Feta;tomates-cerises:120:Tomates cerises;11035:1:Origan séché
Fouettez la farine avec 28 cl d’eau et la moitié de l’huile, puis laissez reposer 15 minutes.
Préchauffez le four à 230 °C. Faites dorer l’aubergine en fines tranches 8 minutes dans le reste d’huile.
Versez la pâte sur une plaque couverte de papier cuisson, sur 5 mm d’épaisseur, et précuisez-la 10 minutes.
Garnissez de coulis, d’aubergine, de tomates et de feta. Saupoudrez d’origan et enfournez 8 minutes.

sandwich-jambon|Sandwich jambon, emmental et crudités|10|1|yTPYG|lbw
7001:120:Baguette;28900:70:Jambon cuit supérieur;emmental:25:Emmental;12069:20:Fromage frais à tartiner allégé;20276:70:Tomate;salade-verte:30:Salade;11013:5:Moutarde
Mélangez le fromage frais et la moutarde, puis étalez-les sur le pain.
Ajoutez le jambon, l’emmental, la tomate en rondelles et la salade.

pan-bagnat|Sandwich niçois au thon et à l’œuf|15|1|bTYRG|lfw
7001:110:Baguette;thon-en-conserve-au-naturel:80:Thon au naturel, égoutté;22000:55:Œuf (1);20276:80:Tomate;20238:15:Oignon rouge;13032:15:Olives noires en bocal, égouttées;salade-verte:20:Salade;huile-d-olive:7:Huile d’olive
Faites cuire l’œuf 10 minutes dans l’eau bouillante, puis écalez-le. Ouvrez le pain et arrosez-le d’huile.
Ajoutez la salade, la tomate et l’œuf en rondelles, le thon émietté, l’oignon et les olives.
Emballez bien serré et laissez 30 minutes au réfrigérateur : le pain s’imprègne des saveurs.

club-poulet|Club sandwich poulet et œuf|15|1|oTWRY|lbw
pain-de-mie-complet:90:Pain de mie complet (3 tranches);poulet-blanc-cuit:90:Blanc de poulet cuit;22000:55:Œuf (1);skyr-nature:40:Skyr nature;11013:5:Moutarde;20276:80:Tomate;salade-verte:30:Salade
Faites cuire l’œuf 10 minutes dans l’eau bouillante, puis écalez-le. Faites griller le pain et mélangez le skyr et la moutarde.
Étalez la sauce, puis montez un étage de poulet et de salade, et un étage de tomate et d’œuf.
Pressez légèrement et coupez en triangles.

bagel-saumon|Bagel au saumon fumé et concombre|10|1|lTOGW|lfw
7258:90:Bagel (1);26037:60:Saumon fumé;12069:40:Fromage frais à tartiner allégé;concombre:80:Concombre;2007:5:Jus de citron;11093:3:Aneth frais
Faites griller le bagel coupé en deux.
Mélangez le fromage frais, le citron et l’aneth, puis étalez-les.
Ajoutez le concombre en fines rondelles et le saumon.

sandwich-houmous|Sandwich houmous, betterave et carotte|10|1|rTPOG|vlw
pain-aux-cereales:120:Pain aux céréales;houmous:60:Houmous;20003:80:Betterave cuite;carotte-crue:60:Carotte;feta:25:Feta;salade-verte:25:Salade
Étalez le houmous sur le pain.
Ajoutez la betterave en fines tranches, la carotte râpée, la feta émiettée et la salade.

sandwich-oeuf|Sandwich œuf et ciboulette|15|1|yTYWG|vlw
pain-complet:110:Pain complet;22000:110:Œufs (2);skyr-nature:40:Skyr nature;11013:5:Moutarde;11003:3:Ciboulette fraîche;concombre:60:Concombre;salade-verte:25:Salade
Faites cuire les œufs 10 minutes dans l’eau bouillante, puis écalez-les.
Écrasez-les à la fourchette avec le skyr, la moutarde et la ciboulette, puis poivrez.
Étalez sur le pain, puis ajoutez le concombre en rondelles et la salade.

sandwich-rosbif|Sandwich au rosbif et cornichons|10|1|bTBGR|lbw
pain-aux-cereales:110:Pain aux céréales;6210:90:Rosbif cuit;12069:25:Fromage frais à tartiner allégé;11013:8:Moutarde;11004:20:Cornichons;20217:20:Roquette;20276:60:Tomate
Mélangez le fromage frais et la moutarde, puis étalez-les sur le pain.
Ajoutez le rosbif en fines tranches, les cornichons, la tomate et la roquette.

croque-monsieur|Croque-monsieur léger au four|20|1|yTYRG|bw
pain-de-mie-complet:120:Pain de mie complet (4 tranches);28900:80:Jambon cuit supérieur;gruyere-rape:35:Emmental râpé;12069:30:Fromage frais à tartiner allégé;lait-demi-ecreme:20:Lait demi-écrémé;salade-verte:80:Salade
Préchauffez le four à 200 °C.
Étalez le fromage frais sur le pain, ajoutez le jambon et la moitié de l’emmental, puis fermez les deux croques.
Mouillez le dessus avec le lait, ajoutez le reste d’emmental et enfournez 10 à 12 minutes.
Servez avec la salade.

burger-boeuf|Burger de bœuf maison|25|2|rTBRG|bw
7262:140:Pains à burger complets (2);6250:250:Bœuf haché 5 % cru;12726:30:Cheddar;20276:120:Tomate;20238:40:Oignon rouge;salade-verte:50:Salade;skyr-nature:50:Skyr nature;11013:8:Moutarde;11004:20:Cornichons;huile-de-colza:5:Huile de colza
Formez deux steaks et faites-les cuire 4 à 5 minutes de chaque côté dans l’huile, jusqu’à ce qu’ils soient cuits à cœur. Posez le cheddar dessus en fin de cuisson.
Mélangez le skyr, la moutarde et les cornichons hachés.
Faites griller les pains, puis montez les burgers avec la sauce, la salade, le steak, la tomate et l’oignon.

burger-poulet|Burger de poulet croustillant au four|35|2|oTYGW|bw
7262:140:Pains à burger complets (2);36017:240:Filets de poulet crus;7500:35:Chapelure;22000:55:Œuf (1);20116:120:Chou blanc;carotte-crue:60:Carotte;skyr-nature:80:Skyr nature;2007:10:Jus de citron;11049:3:Paprika;huile-d-olive:10:Huile d’olive
Préchauffez le four à 210 °C. Aplatissez le poulet, passez-le dans l’œuf battu, puis dans la chapelure mélangée au paprika.
Arrosez d’huile et enfournez 18 à 20 minutes en le retournant à mi-cuisson, jusqu’à ce qu’il soit cuit à cœur.
Mélangez le chou et la carotte râpés avec le skyr et le citron.
Faites griller les pains et garnissez-les de poulet et de chou.

pita-falafels|Pitas aux falafels maison|35|2|lTBGW|vw
7180:160:Pains pita (2);20532:265:Pois chiches en boîte, égouttés;9580:30:Farine de pois chiches;oignon:60:Oignon;11014:15:Persil frais;11042:4:Cumin;huile-d-olive:15:Huile d’olive;skyr-nature:100:Skyr nature;2007:10:Jus de citron;concombre:100:Concombre;20276:100:Tomate
Séchez bien les pois chiches. Mixez-les grossièrement avec la farine, l’oignon, le persil et le cumin, puis formez 10 petites boulettes aplaties.
Dorez-les 4 minutes de chaque côté dans l’huile.
Mélangez le skyr et le citron.
Garnissez les pitas chaudes de falafels, de crudités et de sauce.

panini-mozzarella|Sandwich chaud tomate, mozzarella et basilic|15|1|rTRWG|vw
7170:100:Pain panini (1);19590:80:Mozzarella;20276:100:Tomate;11033:5:Basilic frais;huile-d-olive:5:Huile d’olive;20217:30:Roquette
Garnissez le pain de mozzarella égouttée, de tomate en fines rondelles et de basilic.
Badigeonnez l’extérieur d’huile et faites-le griller 3 minutes de chaque côté dans une poêle, en appuyant avec une casserole.
Servez avec la roquette.

poireaux-vinaigrette|Poireaux vinaigrette aux œufs|30|4|lGYWG|ev
20039:700:Poireaux;22000:110:Œufs (2);huile-d-olive:20:Huile d’olive;11013:15:Moutarde;11090:15:Vinaigre de cidre;11003:5:Ciboulette fraîche
Faites cuire les poireaux 20 minutes à la vapeur et les œufs 10 minutes à l’eau.
Fouettez la moutarde, le vinaigre et l’huile.
Nappez les poireaux tièdes de sauce, puis ajoutez les œufs hachés et la ciboulette.

oeufs-mimosa|Œufs mimosa au fromage blanc|20|2|lYWGY|ev
22000:220:Œufs (4);fromage-blanc-3:60:Fromage blanc 3 %;11013:8:Moutarde;11003:5:Ciboulette fraîche;salade-verte:80:Salade
Faites cuire les œufs 10 minutes, passez-les sous l’eau froide et écalez-les.
Coupez-les en deux et écrasez les jaunes avec le fromage blanc et la moutarde.
Garnissez les blancs, parsemez de ciboulette et servez sur la salade.

melon-jambon|Melon et jambon cru|10|4|lORGO|eb
13026:700:Melon;28800:90:Jambon cru;11033:4:Basilic frais;20217:40:Roquette
Coupez le melon en tranches fines et retirez l’écorce.
Répartissez-le avec la roquette, puis ajoutez le jambon cru et le basilic.

concombre-yaourt|Concombre au yaourt et à la menthe|10|3|bGWGl|ev
concombre:450:Concombre;yaourt-grec:150:Yaourt à la grecque;11027:6:Menthe fraîche;11000:3:Ail;2007:10:Jus de citron
Coupez le concombre en fines rondelles, salez-le et laissez-le égoutter 5 minutes.
Mélangez le yaourt, l’ail râpé, le citron et la menthe, puis ajoutez le concombre.

betterave-chevre|Betterave, chèvre frais et noix|10|3|rPWBG|ev
20003:350:Betterave cuite;fromage-de-chevre-frais:75:Fromage de chèvre frais;15005:20:Noix;20099:60:Mâche;huile-de-colza:8:Huile de colza;11091:10:Vinaigre balsamique
Coupez la betterave en tranches fines et disposez-la sur la mâche.
Émiettez le chèvre, ajoutez les noix, puis arrosez d’huile et de vinaigre.

avocat-crevettes|Avocats aux crevettes|10|2|lGrWG|ef
avocat:160:Avocat;crevettes-cuites:120:Crevettes cuites décortiquées;fromage-blanc-3:50:Fromage blanc 3 %;11013:5:Moutarde;2007:10:Jus de citron;11093:3:Aneth frais
Mélangez le fromage blanc, la moutarde, le citron et l’aneth, puis ajoutez les crevettes.
Coupez l’avocat en deux, retirez le noyau et garnissez-le.

tartare-saumon-fume|Tartare de saumon fumé et concombre|15|3|ryGWG|ef
26037:150:Saumon fumé;concombre:200:Concombre;skyr-nature:80:Skyr nature;11093:5:Aneth frais;2007:15:Jus de citron
Coupez le saumon et le concombre en petits dés.
Mélangez-les avec le skyr, le citron et l’aneth.
Laissez 10 minutes au frais avant de servir.

carpaccio-courgettes|Carpaccio de courgettes au parmesan|10|3|lGYGW|e
20020:350:Courgettes;parmesan:30:Parmesan;15025:12:Pignons de pin;huile-d-olive:10:Huile d’olive;2007:15:Jus de citron
Taillez les courgettes crues en rubans avec un économe.
Arrosez-les d’huile et de citron, puis laissez reposer 5 minutes.
Ajoutez le parmesan en copeaux et les pignons grillés à sec.

coeurs-artichaut|Cœurs d’artichaut, tomates et feta|10|3|lGRWG|eva
20155:240:Cœurs d’artichaut en boîte, égouttés;tomates-cerises:200:Tomates cerises;feta:70:Feta;huile-d-olive:10:Huile d’olive;11035:1:Origan séché;2007:10:Jus de citron
Coupez les cœurs d’artichaut et les tomates en deux.
Mélangez-les avec l’huile, le citron et l’origan, puis émiettez la feta.

asperges-oeufs|Asperges et œufs mollets|20|2|yGGYW|ev
20279:400:Asperges vertes;22000:110:Œufs (2);huile-d-olive:10:Huile d’olive;11013:8:Moutarde;2007:10:Jus de citron
Faites cuire les asperges 6 minutes à l’eau bouillante salée.
Faites cuire les œufs 6 minutes, passez-les sous l’eau froide et écalez-les.
Mélangez la moutarde, le citron et l’huile, nappez les asperges et ajoutez les œufs.

champignons-farcis|Champignons farcis au fromage frais|25|3|oBWGT|ev
champignons-de-paris:450:Gros champignons;12069:110:Fromage frais à tartiner allégé;7500:20:Chapelure;11000:4:Ail;11014:8:Persil frais
Retirez les pieds des champignons et hachez-les avec l’ail et le persil.
Mélangez-les avec le fromage frais et garnissez les têtes.
Saupoudrez de chapelure et enfournez 15 minutes à 200 °C.

salade-vermicelles|Salade fraîcheur aux crevettes, façon rouleau de printemps|20|3|lWrGO|efa
9900:90:Vermicelles de riz secs;crevettes-cuites:150:Crevettes cuites décortiquées;carotte-crue:120:Carottes;concombre:120:Concombre;salade-verte:60:Salade;11027:6:Menthe fraîche;11104:15:Sauce soja;2007:20:Jus de citron
Trempez les vermicelles dans l’eau bouillante, 4 minutes, puis rincez-les à l’eau froide.
Râpez la carotte et coupez le concombre en bâtonnets.
Mélangez avec la salade, les crevettes et la menthe, puis arrosez de sauce soja et de citron.

bruschetta-tomates|Bruschettas à la tomate et au basilic|15|4|rTRGR|ev
7001:160:Baguette;20276:300:Tomates;11000:4:Ail;11033:6:Basilic frais;huile-d-olive:16:Huile d’olive
Coupez la baguette en tranches et faites-les griller, puis frottez-les d’ail.
Coupez les tomates en dés et mélangez-les avec l’huile et le basilic.
Répartissez sur le pain et servez aussitôt.

rillettes-thon|Rillettes de thon au citron|10|4|bTWGY|ef
thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;12069:80:Fromage frais à tartiner allégé;2007:15:Jus de citron;11003:5:Ciboulette fraîche;7001:120:Baguette
Écrasez le thon à la fourchette avec le fromage frais, le citron et la ciboulette.
Servez bien frais, sur des tranches de baguette grillées.

soupe-miso|Soupe miso au tofu|10|2|oTWGK|evp
20916:35:Miso;tofu-nature:120:Tofu ferme;champignons-de-paris:80:Champignons;20987:3:Algue nori;11006:1:Gingembre en poudre
Faites cuire les champignons émincés 5 minutes dans 50 cl d’eau frémissante avec le gingembre.
Ajoutez le tofu en petits dés et coupez le feu.
Délayez le miso dans une louche de bouillon, reversez-le et ajoutez l’algue en lanières.

veloute-courgettes|Velouté de courgettes au fromage frais|25|4|lGGWG|evp
20020:700:Courgettes;4008:200:Pommes de terre épluchées;oignon:80:Oignon;12069:80:Fromage frais à tartiner allégé;huile-d-olive:8:Huile d’olive
Faites revenir l’oignon dans l’huile, ajoutez les courgettes et les pommes de terre en morceaux.
Couvrez d’eau et laissez cuire 15 minutes.
Mixez avec le fromage frais, salez et poivrez.

veloute-choufleur|Velouté de chou-fleur au curry|30|4|yWYWG|evp
20016:700:Chou-fleur;lait-demi-ecreme:250:Lait demi-écrémé;oignon:100:Oignon;creme-legere-15:60:Crème légère 15 %;huile-de-colza:8:Huile de colza;11005:4:Curry en poudre
Faites revenir l’oignon et le curry dans l’huile.
Ajoutez le chou-fleur, le lait et 40 cl d’eau, puis laissez cuire 20 minutes.
Mixez avec la crème et salez.

verrines-crabe|Verrines avocat, crabe et pamplemousse|15|4|rGWrO|ef
10005:170:Crabe en boîte, égoutté;avocat:200:Avocat;13180:250:Pamplemousse rose;fromage-blanc-3:60:Fromage blanc 3 %;11093:4:Aneth frais;2007:10:Jus de citron
Écrasez l’avocat avec le citron et répartissez-le dans quatre verres.
Mélangez le crabe, le fromage blanc et l’aneth, puis versez par-dessus.
Terminez par le pamplemousse en petits morceaux.

radis-petits-pois|Salade de radis, petits pois et feta|10|3|rGRWG|eva
20045:200:Radis;20084:200:Petits pois surgelés;feta:70:Feta;11027:5:Menthe fraîche;huile-d-olive:10:Huile d’olive;2007:15:Jus de citron
Faites cuire les petits pois 4 minutes à l’eau bouillante et rafraîchissez-les.
Ajoutez les radis en rondelles, la feta émiettée et la menthe, puis l’huile et le citron.

endives-roquefort|Endives, poire et roquefort|10|3|yWGbB|ea
20026:300:Endives;13037:160:Poire;roquefort:40:Roquefort;15005:15:Noix;huile-de-colza:8:Huile de colza;11090:10:Vinaigre de cidre
Émincez les endives et coupez la poire en dés.
Ajoutez le roquefort et les noix, puis assaisonnez d’huile et de vinaigre.

pasteque-feta|Salade de pastèque, feta et menthe|10|4|rRWGK|eva
13036:700:Pastèque;feta:90:Feta;concombre:150:Concombre;11027:6:Menthe fraîche;huile-d-olive:8:Huile d’olive;2007:10:Jus de citron
Coupez la pastèque et le concombre en cubes.
Ajoutez la feta et la menthe, puis un filet d’huile et de citron. Servez bien frais.

poivrons-marines|Poivrons marinés à l’ail|40|4|oRORG|ev
20087:600:Poivrons rouges;huile-d-olive:20:Huile d’olive;11000:6:Ail;11091:10:Vinaigre balsamique;11014:5:Persil frais
Faites rôtir les poivrons 30 minutes à 220 °C, jusqu’à ce que la peau noircisse.
Laissez-les tiédir dans un saladier couvert, pelez-les et coupez-les en lanières.
Ajoutez l’huile, le vinaigre, l’ail et le persil, puis laissez mariner au frais.

oeufs-cocotte|Œufs cocotte aux épinards|20|2|lGYWG|ev
22000:110:Œufs (2);20083:200:Épinards surgelés;creme-legere-15:50:Crème légère 15 %;gruyere-rape:20:Emmental râpé
Faites fondre les épinards à la poêle et répartissez-les dans deux petits plats.
Ajoutez la crème, cassez un œuf dans chacun et parsemez de fromage.
Enfournez 12 minutes à 180 °C : le jaune doit rester coulant.

figues-chevre|Figues rôties au chèvre et au miel|15|3|yPWTG|ev
13012:300:Figues;buche-de-chevre:70:Bûche de chèvre;miel:10:Miel;20217:60:Roquette;11038:1:Thym séché
Ouvrez les figues en croix et glissez un morceau de chèvre dans chacune.
Ajoutez le miel et le thym, puis enfournez 10 minutes à 200 °C.
Servez sur la roquette.

taboule-choufleur|Taboulé de chou-fleur|15|4|lWGRG|eva
20016:450:Chou-fleur;20276:200:Tomates;concombre:200:Concombre;13046:30:Raisins secs;11014:15:Persil frais;11027:8:Menthe fraîche;huile-d-olive:18:Huile d’olive;2007:30:Jus de citron
Mixez le chou-fleur cru par à-coups, jusqu’à obtenir une semoule.
Ajoutez les légumes en petits dés, les raisins secs et les herbes.
Assaisonnez d’huile et de citron, puis laissez reposer au frais.

harengs-pommes|Harengs fumés et pommes de terre tièdes|25|3|bYBWG|ef
25998:130:Hareng fumé doux;4008:350:Pommes de terre épluchées;20238:40:Oignon rouge;fromage-blanc-3:80:Fromage blanc 3 %;11013:8:Moutarde;11003:5:Ciboulette fraîche
Faites cuire les pommes de terre 20 minutes à l’eau et coupez-les en rondelles.
Mélangez le fromage blanc, la moutarde et la ciboulette.
Ajoutez le hareng en morceaux et l’oignon émincé, puis nappez de sauce.

crevettes-ail|Crevettes poêlées à l’ail et au persil|10|2|orOGr|ef
crevettes-cuites:220:Crevettes cuites décortiquées;11000:8:Ail;11014:10:Persil frais;huile-d-olive:12:Huile d’olive;2007:15:Jus de citron
Faites chauffer l’huile et l’ail haché 1 minute, sans le colorer.
Ajoutez les crevettes et faites-les sauter 3 minutes à feu vif.
Terminez par le persil et le citron.

cakes-jambon-olives|Mini-cakes jambon et olives|35|8|oTrGY|sb
9435:150:Farine de blé;22000:165:Œufs (3);lait-demi-ecreme:100:Lait demi-écrémé;28900:120:Jambon cuit supérieur;gruyere-rape:60:Emmental râpé;olives-vertes:50:Olives vertes, égouttées;huile-d-olive:20:Huile d’olive;11046:8:Levure chimique
Mélangez la farine et la levure, puis ajoutez les œufs, le lait et l’huile.
Incorporez le jambon en dés, les olives et le fromage.
Versez dans huit petits moules et enfournez 25 minutes à 180 °C.

pois-chiches-grilles|Pois chiches grillés au paprika|35|3|oTOTR|sv
20532:265:Pois chiches en boîte, égouttés;huile-d-olive:10:Huile d’olive;11049:3:Paprika;11042:2:Cumin
Rincez les pois chiches et séchez-les bien dans un torchon.
Mélangez-les avec l’huile et les épices.
Enfournez 30 minutes à 200 °C en remuant à mi-cuisson.

galettes-riz-avocat|Galettes de riz à l’avocat|5|1|lWGRG|sv
galette-de-riz:18:Galettes soufflées au riz (2);avocat:60:Avocat;tomates-cerises:60:Tomates cerises;2007:5:Jus de citron
Écrasez l’avocat avec le citron, salez et poivrez.
Tartinez les galettes et ajoutez les tomates coupées en deux.

popcorn-chocolat|Pop-corn au chocolat noir|10|2|yWTBW|sv
9231:50:Pop-corn nature, sans huile;31074:25:Chocolat noir 70 %
Faites éclater le maïs à sec, dans une casserole couverte.
Faites fondre le chocolat, versez-le en filet et laissez durcir 5 minutes au frais.

boules-abricot|Boules abricot, amande et coco|15|6|oOWBO|sv
13001:150:Abricots secs;15000:70:Amandes;flocons-d-avoine:60:Flocons d’avoine;15007:20:Noix de coco râpée
Mixez les abricots, les amandes et les flocons avec une cuillère d’eau.
Formez douze petites boules et roulez-les dans la noix de coco.
Laissez 30 minutes au frais. Comptez deux boules par part.

cookies-banane|Cookies banane, avoine et pépites de chocolat|25|6|yTBKY|sv
banane:240:Bananes;flocons-d-avoine:160:Flocons d’avoine;31074:50:Chocolat noir 70 %
Écrasez les bananes et mélangez-les avec les flocons et le chocolat haché.
Formez douze petits tas sur une plaque et aplatissez-les.
Enfournez 15 minutes à 180 °C. Comptez deux cookies par part.

yaourt-mangue|Yaourt à la grecque, mangue et coco|5|1|yWOYW|sv
yaourt-grec:150:Yaourt à la grecque;mangue:120:Mangue;15007:5:Noix de coco râpée
Coupez la mangue en dés.
Versez-la sur le yaourt et parsemez de noix de coco.

smoothie-vert|Smoothie vert kiwi, banane et épinards|5|2|lGGlG|sv
13021:150:Kiwis;banane:150:Banane;20059:60:Épinards frais;lait-demi-ecreme:250:Lait demi-écrémé;miel:8:Miel
Lavez les épinards et coupez les fruits.
Mixez le tout 1 minute, jusqu’à ce que la boisson soit bien lisse.

smoothie-peche|Smoothie pêche et skyr|5|2|oOWoO|sv
peche:280:Pêches;skyr-nature:200:Skyr nature;lait-demi-ecreme:150:Lait demi-écrémé;miel:10:Miel
Coupez les pêches en morceaux.
Mixez-les avec le skyr, le lait et le miel. Servez frais.

chips-patate-douce|Chips de patate douce au four|40|3|oOOOR|sv
4101:400:Patates douces épluchées;huile-d-olive:12:Huile d’olive;11049:2:Paprika
Coupez les patates douces en rondelles très fines et séchez-les.
Mélangez-les avec l’huile et le paprika, puis étalez-les sans les superposer.
Enfournez 25 minutes à 160 °C en les retournant. Elles croustillent en refroidissant.

guacamole-legumes|Guacamole maison et bâtonnets de légumes|15|3|lGGOR|sv
avocat:220:Avocat;20276:100:Tomate;20238:25:Oignon rouge;2007:15:Jus de citron;11094:5:Coriandre fraîche;carotte-crue:150:Carottes;concombre:150:Concombre
Écrasez l’avocat avec le citron.
Ajoutez la tomate et l’oignon en petits dés, puis la coriandre. Salez.
Servez avec les carottes et le concombre en bâtonnets.

rillettes-sardines|Tartines de rillettes de sardines|10|2|bTBWY|sf
26034:90:Sardines en boîte, égouttées;12069:50:Fromage frais à tartiner allégé;2007:10:Jus de citron;pain-complet:70:Pain complet
Écrasez les sardines avec le fromage frais et le citron.
Tartinez-en le pain grillé et poivrez.

brochettes-mozzarella|Brochettes tomate, mozzarella et basilic|10|2|rRWGR|sv
19590:100:Mozzarella;tomates-cerises:200:Tomates cerises;11033:5:Basilic frais;11091:5:Vinaigre balsamique
Coupez la mozzarella en cubes.
Alternez tomates, basilic et mozzarella sur des piques, puis ajoutez un trait de vinaigre.

houmous-betterave|Houmous de betterave et pain pita|15|5|rPrTP|sv
20532:265:Pois chiches en boîte, égouttés;20003:150:Betterave cuite;15010:15:Graines de sésame;huile-d-olive:12:Huile d’olive;2007:20:Jus de citron;7180:120:Pains pita (2)
Mixez les pois chiches, la betterave, le sésame, l’huile et le citron. Salez.
Ajoutez un peu d’eau si la pâte est trop épaisse.
Servez avec le pain pita grillé et coupé en triangles.

pain-banane|Pain à la banane et aux noix|60|10|yTBYB|sv
banane:350:Bananes bien mûres;9435:180:Farine de blé;22000:110:Œufs (2);15005:50:Noix;miel:40:Miel;huile-de-colza:30:Huile de colza;11046:10:Levure chimique
Écrasez les bananes, puis ajoutez les œufs, le miel et l’huile.
Incorporez la farine, la levure et les noix concassées.
Versez dans un moule à cake et enfournez 45 minutes à 175 °C.

dattes-fourrees|Dattes au beurre de cacahuète|10|4|oBTBK|sv
13011:120:Dattes sèches dénoyautées;15202:40:Beurre de cacahuète;31074:15:Chocolat noir 70 %
Ouvrez les dattes et garnissez-les de beurre de cacahuète.
Nappez de chocolat fondu et laissez durcir 10 minutes au frais.

raisin-comte|Raisin, comté et noix|5|1|yGYBG|s
raisin:120:Raisin;comte:25:Comté;15005:8:Noix
Coupez le comté en dés.
Servez-le avec le raisin et les noix.

crackers-graines|Crackers maison aux graines|35|6|oTKTB|sv
9435:150:Farine de blé;15010:30:Graines de sésame;15034:25:Graines de lin;huile-d-olive:25:Huile d’olive;11038:1:Thym séché
Mélangez la farine, les graines, le thym et l’huile, puis ajoutez environ 6 cl d’eau pour former une boule.
Étalez très finement entre deux feuilles de papier cuisson et découpez en carrés.
Enfournez 15 à 20 minutes à 180 °C, jusqu’à ce que les bords dorent.

concombre-thon|Barquettes de concombre au thon|10|2|bGTWG|sf
concombre:300:Concombre;thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;12069:50:Fromage frais à tartiner allégé;11003:4:Ciboulette fraîche
Coupez le concombre en deux dans la longueur et retirez les graines.
Mélangez le thon, le fromage frais et la ciboulette, garnissez et coupez en tronçons.

muffins-legumes|Mini-flans aux légumes|35|4|lGYRG|sv
22000:220:Œufs (4);20020:150:Courgettes;20041:100:Poivron;feta:60:Feta;lait-demi-ecreme:60:Lait demi-écrémé
Coupez les légumes en petits dés et faites-les revenir 5 minutes.
Battez les œufs avec le lait, puis ajoutez les légumes et la feta.
Versez dans huit moules à muffins et enfournez 20 minutes à 180 °C.

tortilla-chips|Triangles de tortilla croustillants et salsa|20|3|rTRGT|sv
7815:120:Tortillas de blé (3);20276:250:Tomates;20238:30:Oignon rouge;11094:5:Coriandre fraîche;2007:10:Jus de citron;huile-d-olive:6:Huile d’olive
Coupez les tortillas en triangles, badigeonnez-les d’huile et enfournez 8 minutes à 190 °C.
Mélangez les tomates et l’oignon en petits dés avec la coriandre et le citron.
Servez la salsa bien fraîche avec les triangles.

tiramisu-leger|Tiramisu léger au skyr|20|4|oWBWB|dv
skyr-nature:300:Skyr nature;19584:80:Mascarpone;24430:90:Biscuits à la cuillère;18004:120:Café préparé;31016:25:Sucre;18100:6:Cacao non sucré
Fouettez le skyr, le mascarpone et le sucre.
Trempez rapidement les biscuits dans le café froid.
Alternez biscuits et crème dans quatre verres, puis laissez 3 heures au frais.
Saupoudrez de cacao au moment de servir.

panna-cotta|Panna cotta aux fruits rouges|15|4|rWrRW|d
lait-demi-ecreme:300:Lait demi-écrémé;creme-legere-15:200:Crème légère 15 %;miel:35:Miel;11007:6:Gélatine;13997:200:Fruits rouges
Faites ramollir la gélatine 10 minutes dans l’eau froide.
Chauffez le lait, la crème et le miel sans bouillir, puis ajoutez la gélatine essorée.
Versez dans quatre verres et laissez prendre 4 heures au frais.
Ajoutez les fruits rouges mixés.

iles-flottantes|Îles flottantes|30|4|yYWTW|dv
lait-demi-ecreme:500:Lait demi-écrémé;22000:220:Œufs (4);31016:60:Sucre;15000:15:Amandes
Séparez les blancs des jaunes. Fouettez les jaunes avec 40 g de sucre et versez le lait chaud.
Remettez à feu doux en remuant, sans faire bouillir, jusqu’à ce que la crème nappe la cuillère. Laissez refroidir.
Montez les blancs en neige avec le reste du sucre et faites-les cuire en quatre boules, 30 secondes au micro-ondes.
Posez-les sur la crème et ajoutez les amandes grillées.

creme-brulee|Crèmes brûlées légères|60|4|yYTYB|dv
lait-demi-ecreme:250:Lait demi-écrémé;creme-legere-15:200:Crème légère 15 %;22000:165:Œufs (3);31016:40:Sucre;31017:20:Sucre roux
Chauffez le lait et la crème, puis versez-les sur les œufs battus avec le sucre.
Répartissez dans quatre petits plats et enfournez 40 minutes à 120 °C.
Laissez refroidir, saupoudrez de sucre roux et passez 2 minutes sous le gril.

tarte-pommes|Tarte aux pommes|50|8|oTYTB|dv
23414:230:Pâte brisée pur beurre;pomme:700:Pommes;compote-sans-sucre-ajoute:150:Compote sans sucre ajouté;miel:20:Miel
Étalez la pâte dans un moule et piquez-la.
Répartissez la compote, puis les pommes en fines lamelles.
Arrosez de miel et enfournez 35 minutes à 190 °C.

tarte-citron|Tarte au citron|50|8|yYYTW|dv
23414:230:Pâte brisée pur beurre;22000:220:Œufs (4);2007:130:Jus de citron;31016:110:Sucre;beurre:35:Beurre;9510:15:Fécule de maïs
Faites cuire la pâte à blanc 20 minutes à 180 °C.
Fouettez les œufs, le sucre et la fécule, puis ajoutez le jus de citron.
Faites épaissir à feu doux en remuant, hors du feu ajoutez le beurre.
Versez sur la pâte et laissez 2 heures au frais.

tarte-abricots|Tarte aux abricots et aux amandes|50|8|oOTOB|dv
23414:230:Pâte brisée pur beurre;abricot:600:Abricots;15000:60:Amandes;22000:55:Œuf (1);31017:35:Sucre roux
Mixez les amandes avec le sucre, puis ajoutez l’œuf.
Étalez cette crème sur la pâte et disposez les abricots coupés en deux.
Enfournez 35 minutes à 190 °C.

brownie-haricots|Brownie aux haricots rouges|35|8|oBKBT|dv
20524:250:Haricots rouges en boîte, égouttés;22000:165:Œufs (3);31074:80:Chocolat noir 70 %;miel:70:Miel;18100:25:Cacao non sucré;15005:40:Noix;11046:5:Levure chimique
Rincez les haricots et mixez-les finement avec les œufs et le miel.
Ajoutez le chocolat fondu, le cacao et la levure, puis les noix.
Enfournez 22 minutes à 180 °C et laissez refroidir avant de couper.

gateau-yaourt|Gâteau au yaourt|45|8|yTYTW|dv
yaourt-nature:125:Yaourt nature;9435:200:Farine de blé;31016:90:Sucre;22000:165:Œufs (3);huile-de-colza:50:Huile de colza;11046:10:Levure chimique
Mélangez le yaourt, le sucre et les œufs.
Ajoutez la farine et la levure, puis l’huile.
Versez dans un moule et enfournez 35 minutes à 180 °C.

cake-carottes|Gâteau aux carottes et aux noix|60|10|oOTBW|dv
carotte-crue:300:Carottes;9435:180:Farine de blé;22000:165:Œufs (3);31017:80:Sucre roux;15005:60:Noix;huile-de-colza:50:Huile de colza;11046:10:Levure chimique;11025:4:Cannelle
Râpez finement les carottes.
Fouettez les œufs, le sucre et l’huile, puis ajoutez la farine, la levure et la cannelle.
Incorporez les carottes et les noix, puis enfournez 45 minutes à 175 °C.

peches-roties|Pêches rôties au miel et aux amandes|25|4|oOROB|dv
peche:600:Pêches;miel:25:Miel;15000:30:Amandes;fromage-blanc-3:200:Fromage blanc 3 %
Coupez les pêches en deux et posez-les dans un plat.
Ajoutez le miel et les amandes concassées, puis enfournez 20 minutes à 190 °C.
Servez tiède avec le fromage blanc.

ananas-roti|Ananas rôti à la cannelle|25|4|yYBYG|dv
13002:700:Ananas;miel:25:Miel;11025:2:Cannelle;yaourt-grec:150:Yaourt à la grecque
Coupez l’ananas en tranches épaisses.
Badigeonnez-les de miel et de cannelle, puis enfournez 20 minutes à 200 °C.
Servez chaud avec le yaourt.

perles-coco|Perles de tapioca au coco et à la mangue|30|4|yWYWO|dv
4000:60:Perles de tapioca;18041:150:Lait de coco;lait-demi-ecreme:350:Lait demi-écrémé;miel:25:Miel;mangue:250:Mangue
Portez à frémissement le lait, le lait de coco et le miel.
Versez le tapioca en pluie et laissez cuire 20 minutes à feu doux en remuant.
Répartissez dans quatre verres, laissez refroidir et ajoutez la mangue en dés.

glace-fruits-rouges|Glace minute aux fruits rouges|5|3|rRPRr|dv
13997:350:Fruits rouges surgelés;skyr-nature:200:Skyr nature;miel:35:Miel
Mixez les fruits encore surgelés avec le skyr et le miel.
Raclez les bords et mixez de nouveau, jusqu’à une texture de glace. Servez aussitôt.

poires-chocolat|Poires pochées au chocolat|30|4|yWBKW|dv
13037:640:Poires;31074:80:Chocolat noir 70 %;lait-demi-ecreme:60:Lait demi-écrémé;miel:15:Miel;15000:15:Amandes
Épluchez les poires et pochez-les 20 minutes dans de l’eau frémissante avec le miel.
Faites fondre le chocolat dans le lait chaud.
Nappez les poires égouttées et ajoutez les amandes.

semoule-lait|Gâteau de semoule aux raisins|25|4|yTYBT|dv
9610:80:Semoule fine crue;lait-demi-ecreme:700:Lait demi-écrémé;31016:35:Sucre;13046:40:Raisins secs
Portez le lait à ébullition avec le sucre et les raisins.
Versez la semoule en pluie et remuez 8 minutes à feu doux.
Versez dans quatre ramequins et laissez refroidir.

far-breton|Far breton aux pruneaux|60|8|yTPTY|dv
lait-demi-ecreme:600:Lait demi-écrémé;9435:140:Farine de blé;22000:220:Œufs (4);31016:70:Sucre;13042:200:Pruneaux secs;beurre:15:Beurre
Fouettez les œufs et le sucre, ajoutez la farine, puis le lait petit à petit.
Répartissez les pruneaux dans un plat beurré et versez la pâte.
Enfournez 50 minutes à 180 °C.

clafoutis-cerises|Clafoutis aux cerises|50|6|rTRYR|dv
cerises:500:Cerises;lait-demi-ecreme:300:Lait demi-écrémé;22000:165:Œufs (3);9435:90:Farine de blé;31016:60:Sucre
Répartissez les cerises dans un plat.
Fouettez les œufs, le sucre et la farine, puis versez le lait.
Versez sur les fruits et enfournez 40 minutes à 180 °C.

madeleines|Madeleines au citron|30|8|yTYTY|dv
9435:120:Farine de blé;22000:110:Œufs (2);31016:80:Sucre;beurre:70:Beurre;2007:15:Jus de citron;11046:5:Levure chimique
Fouettez les œufs et le sucre, puis ajoutez la farine et la levure.
Versez le beurre fondu et le citron, puis laissez reposer 1 heure au frais.
Remplissez seize empreintes et enfournez 10 minutes à 210 °C. Comptez deux madeleines par part.

cookies-chocolat|Cookies aux pépites de chocolat|25|10|oTKTB|dv
9435:170:Farine de blé;31074:90:Chocolat noir 70 %;31017:80:Sucre roux;beurre:70:Beurre;22000:55:Œuf (1);11046:5:Levure chimique
Mélangez le beurre mou et le sucre, puis ajoutez l’œuf.
Incorporez la farine, la levure et le chocolat haché.
Formez dix boules, aplatissez-les un peu et enfournez 11 minutes à 180 °C.

soupe-fraises|Soupe de fraises à la menthe|10|4|rRRGR|dv
13014:700:Fraises;miel:25:Miel;2007:20:Jus de citron;11027:6:Menthe fraîche;fromage-blanc-3:160:Fromage blanc 3 %
Mixez les deux tiers des fraises avec le miel et le citron.
Coupez les autres en morceaux et ajoutez-les avec la menthe.
Servez bien frais avec une cuillère de fromage blanc.

rhubarbe-fraises|Compote de rhubarbe et de fraises|25|4|rrRrR|dv
13047:500:Rhubarbe;13014:300:Fraises;31016:60:Sucre;skyr-nature:200:Skyr nature
Coupez la rhubarbe en tronçons et faites-la cuire 15 minutes à feu doux avec le sucre.
Ajoutez les fraises et poursuivez 5 minutes.
Laissez refroidir et servez avec le skyr.

verrine-marron|Verrines à la crème de marron|10|4|oWBWT|dv
fromage-blanc-3:500:Fromage blanc 3 %;15013:120:Crème de marron;24520:20:Meringue
Répartissez la crème de marron au fond de quatre verres.
Ajoutez le fromage blanc bien froid.
Émiettez la meringue par-dessus juste avant de servir.

crumble-fruits-rouges|Crumble aux fruits rouges|35|6|rTRTB|dv
13997:600:Fruits rouges;flocons-d-avoine:80:Flocons d’avoine;9435:60:Farine de blé;31017:45:Sucre roux;beurre:50:Beurre
Répartissez les fruits dans un plat.
Mélangez du bout des doigts les flocons, la farine, le sucre et le beurre.
Parsemez cette pâte sur les fruits et enfournez 25 minutes à 190 °C.

cake-chocolat-courgette|Moelleux chocolat et courgette|40|8|lKBKG|dv
20020:200:Courgettes;31074:130:Chocolat noir 70 %;22000:165:Œufs (3);31016:60:Sucre;9435:80:Farine de blé;11046:6:Levure chimique
Râpez finement la courgette et pressez-la pour retirer l’eau.
Mélangez les œufs, le sucre et le chocolat fondu, puis la farine et la levure.
Ajoutez la courgette et enfournez 28 minutes à 180 °C.

granola-maison|Granola maison aux noisettes|35|8|oTBTK|mv
flocons-d-avoine:250:Flocons d’avoine;noisettes:60:Noisettes;miel:60:Miel;huile-de-colza:20:Huile de colza;13046:50:Raisins secs;11025:3:Cannelle
Mélangez les flocons, les noisettes concassées, la cannelle, le miel et l’huile.
Étalez sur une plaque et enfournez 25 minutes à 150 °C en remuant à mi-cuisson.
Ajoutez les raisins secs et laissez refroidir. Se garde trois semaines dans un bocal.

gaufres-avoine|Gaufres légères à l’avoine|25|4|yTYTR|mv
flocons-d-avoine:160:Flocons d’avoine;22000:165:Œufs (3);lait-demi-ecreme:200:Lait demi-écrémé;banane:120:Banane;11046:6:Levure chimique;13014:200:Fraises
Mixez les flocons, les œufs, le lait, la banane et la levure.
Laissez reposer 10 minutes, puis faites cuire dans un gaufrier chaud.
Servez avec les fraises.

bircher|Bircher muesli à la pomme|10|2|lWTGB|mv
flocons-d-avoine:90:Flocons d’avoine;yaourt-nature:250:Yaourt nature;pomme:200:Pomme;noisettes:20:Noisettes;13046:20:Raisins secs;2007:10:Jus de citron
La veille, mélangez les flocons, le yaourt, les raisins secs et un peu d’eau.
Le matin, ajoutez la pomme râpée, le citron et les noisettes concassées.

galette-oeuf-jambon|Galette de sarrasin œuf et jambon|10|1|oBYrG|mb
galette-de-sarrasin:80:Galette de sarrasin (1);22000:55:Œuf (1);28900:45:Jambon cuit supérieur;gruyere-rape:15:Emmental râpé
Réchauffez la galette à la poêle et cassez l’œuf au centre.
Ajoutez le jambon et le fromage autour du jaune, puis repliez les bords.
Laissez cuire 4 minutes à feu doux.

bol-mangue|Bol mangue, banane et coco|10|1|yYOWG|mv
mangue:120:Mangue;banane:80:Banane;skyr-nature:150:Skyr nature;granola:25:Granola;15007:5:Noix de coco râpée
Mixez la mangue et la banane avec le skyr.
Versez dans un bol, puis ajoutez le granola et la noix de coco.

porridge-poire|Porridge poire et amandes|10|1|yWTBW|mv
flocons-d-avoine:50:Flocons d’avoine;lait-demi-ecreme:250:Lait demi-écrémé;13037:120:Poire;15000:12:Amandes;11025:1:Cannelle
Faites chauffer les flocons dans le lait 5 minutes en remuant.
Ajoutez la poire en dés, la cannelle et les amandes concassées.

burrito-oeufs|Tortilla du matin aux œufs et haricots rouges|15|2|oTYRG|mv
tortilla-de-ble:120:Tortillas de blé (2);22000:165:Œufs (3);20524:120:Haricots rouges en boîte, égouttés;20276:120:Tomate;gruyere-rape:25:Emmental râpé
Brouillez les œufs à feu doux avec la tomate en dés.
Ajoutez les haricots rincés et réchauffez 2 minutes.
Garnissez les tortillas, ajoutez le fromage et roulez.

oeufs-coque|Œufs à la coque et mouillettes|8|1|yWYTY|mv
22000:110:Œufs (2);pain-de-campagne:60:Pain de campagne;beurre:8:Beurre;orange:150:Orange
Plongez les œufs 3 minutes dans l’eau bouillante.
Coupez le pain grillé et beurré en mouillettes, et servez avec l’orange.

tartine-houmous-oeuf|Tartine houmous et œuf|10|1|yTTYG|mv
pain-complet:70:Pain complet;houmous:40:Houmous;22000:55:Œuf (1);concombre:80:Concombre
Faites cuire l’œuf 6 minutes, puis écalez-le.
Tartinez le pain grillé de houmous, ajoutez le concombre et l’œuf coupé en deux.

tartine-banane|Tartines banane et beurre de cacahuète|5|1|yTYBY|mv
pain-complet:80:Pain complet;15202:20:Beurre de cacahuète;banane:100:Banane;11025:1:Cannelle
Faites griller le pain et tartinez-le de beurre de cacahuète.
Ajoutez la banane en rondelles et la cannelle.

skyr-peche|Skyr, pêche et muesli|5|1|oWOTB|mv
skyr-nature:200:Skyr nature;peche:140:Pêche;muesli:45:Muesli;miel:6:Miel
Coupez la pêche en morceaux.
Versez le skyr dans un bol, puis ajoutez la pêche, le muesli et le miel.

crepes-saumon|Tortilla au saumon fumé et fromage frais|5|1|rTrWG|mf
tortilla-de-ble:60:Tortilla de blé (1);26037:50:Saumon fumé;12069:40:Fromage frais à tartiner allégé;concombre:80:Concombre;11093:2:Aneth frais
Tartinez la tortilla de fromage frais.
Ajoutez le saumon, le concombre en lamelles et l’aneth, puis roulez.

tartine-fruits-rouges|Tartines fromage blanc et fruits rouges|5|1|rTWRP|mv
pain-aux-cereales:80:Pain aux céréales;fromage-blanc-3:120:Fromage blanc 3 %;13997:100:Fruits rouges;miel:8:Miel
Faites griller le pain et étalez le fromage blanc.
Ajoutez les fruits rouges et le miel.

muffins-oeufs|Muffins d’œufs jambon et poivron|30|3|yYRrG|mb
22000:330:Œufs (6);28900:90:Jambon cuit supérieur;20041:150:Poivron;gruyere-rape:30:Emmental râpé;11003:5:Ciboulette fraîche
Coupez le jambon et le poivron en petits dés.
Battez les œufs, puis ajoutez le reste.
Versez dans six moules à muffins et enfournez 20 minutes à 180 °C. Comptez deux muffins par part.

poulet-citron-olives|Tajine de poulet au citron et aux olives|55|4|yOYGT|b
36019:560:Hauts de cuisse de poulet crus, sans peau ni os;oignon:250:Oignon;13009:120:Citron;olives-vertes:80:Olives vertes, égouttées;9681:240:Semoule de couscous sèche;huile-d-olive:15:Huile d’olive;11006:3:Gingembre en poudre;11089:3:Curcuma
Faites dorer le poulet et l’oignon émincé dans l’huile avec les épices.
Ajoutez le citron en quartiers et 25 cl d’eau, puis laissez mijoter 35 minutes à couvert.
Ajoutez les olives 10 minutes avant la fin et servez avec la semoule.

poulet-tikka|Poulet tikka et riz|40|4|oORWG|br
36017:560:Filets de poulet crus;9119:240:Riz basmati cru;yaourt-nature:200:Yaourt nature;20169:400:Tomates concassées en boîte;oignon:120:Oignon;creme-legere-15:60:Crème légère 15 %;huile-de-colza:12:Huile de colza;11005:8:Curry en poudre;11049:5:Paprika
Mélangez le poulet en morceaux avec le yaourt et les épices, puis laissez mariner 15 minutes.
Faites dorer l’oignon dans l’huile, ajoutez le poulet et saisissez-le 5 minutes.
Ajoutez les tomates, laissez mijoter 15 minutes, puis versez la crème.
Servez avec le riz.

poulet-yassa|Poulet yassa|55|4|yYTWG|br
36019:560:Hauts de cuisse de poulet crus, sans peau ni os;oignon:500:Oignons;9119:240:Riz basmati cru;2007:80:Jus de citron;11013:30:Moutarde;huile-de-colza:18:Huile de colza
Mélangez le poulet, les oignons émincés, le citron et la moutarde, puis laissez mariner 1 heure au frais.
Faites dorer le poulet dans l’huile, retirez-le et faites fondre les oignons 15 minutes.
Remettez le poulet avec 15 cl d’eau et laissez mijoter 25 minutes. Servez avec le riz.

poulet-miel|Poulet au miel et carottes rôties|40|2|oOTGO|b
36017:280:Filets de poulet crus;carotte-crue:400:Carottes;4008:300:Pommes de terre épluchées;miel:15:Miel;11013:15:Moutarde;huile-d-olive:12:Huile d’olive;11038:1:Thym séché
Coupez les carottes et les pommes de terre en bâtonnets, mélangez-les avec l’huile et le thym, puis enfournez 15 minutes à 200 °C.
Badigeonnez le poulet de miel et de moutarde et posez-le sur les légumes.
Poursuivez la cuisson 20 minutes.

couscous-poulet|Couscous au poulet et aux légumes|60|4|oOTGR|b
36019:480:Hauts de cuisse de poulet crus, sans peau ni os;9681:240:Semoule de couscous sèche;carotte-crue:300:Carottes;20020:300:Courgettes;20064:200:Navets;20532:200:Pois chiches en boîte, égouttés;20068:30:Concentré de tomate;huile-d-olive:12:Huile d’olive;11042:4:Cumin;11049:4:Paprika
Faites dorer le poulet dans l’huile avec les épices.
Ajoutez les carottes, les navets, le concentré de tomate et 1 litre d’eau, puis laissez cuire 25 minutes.
Ajoutez les courgettes et les pois chiches, et poursuivez 15 minutes.
Servez avec la semoule et le bouillon.

couscous-legumes|Couscous aux légumes et aux pois chiches|45|4|oOTGR|v
9681:260:Semoule de couscous sèche;20532:400:Pois chiches en boîte, égouttés;carotte-crue:300:Carottes;20020:300:Courgettes;20138:300:Courge butternut;20169:400:Tomates concassées en boîte;13046:40:Raisins secs;huile-d-olive:18:Huile d’olive;11042:5:Cumin
Faites revenir les carottes et la courge dans l’huile avec le cumin.
Ajoutez les tomates et 60 cl d’eau, puis laissez cuire 20 minutes.
Ajoutez les courgettes, les pois chiches et les raisins, et poursuivez 12 minutes.
Servez avec la semoule.

goulash|Goulash de bœuf au paprika|150|4|rBRYO|b
6270:560:Paleron de bœuf cru;oignon:300:Oignons;20041:300:Poivrons;4008:600:Pommes de terre épluchées;20169:400:Tomates concassées en boîte;huile-de-colza:12:Huile de colza;11049:12:Paprika
Faites dorer la viande en cubes dans l’huile, puis ajoutez les oignons et le paprika.
Ajoutez les tomates et 40 cl d’eau, puis laissez mijoter 1 h 30 à couvert.
Ajoutez les poivrons et les pommes de terre, et poursuivez 40 minutes.

boeuf-stroganoff|Bœuf Stroganoff aux champignons|30|3|oBTWG|bt
6206:400:Rumsteck cru;champignons-de-paris:300:Champignons;oignon:120:Oignon;creme-legere-15:120:Crème légère 15 %;9870:210:Pâtes complètes sèches;huile-de-colza:10:Huile de colza;11013:15:Moutarde;11049:4:Paprika
Faites cuire les pâtes.
Saisissez le bœuf en lanières 2 minutes à feu vif, puis réservez-le.
Faites dorer l’oignon et les champignons, ajoutez le paprika, la moutarde et la crème.
Remettez la viande 1 minute et servez avec les pâtes.

bo-bun|Bo bun au bœuf|30|2|lWBGO|lab
6206:220:Rumsteck cru;9900:120:Vermicelles de riz secs;carotte-crue:150:Carottes;concombre:150:Concombre;salade-verte:80:Salade;15001:20:Cacahuètes;11104:25:Sauce soja;2007:20:Jus de citron;huile-de-colza:8:Huile de colza;11027:6:Menthe fraîche
Trempez les vermicelles 4 minutes dans l’eau bouillante et rincez-les.
Saisissez le bœuf en lanières dans l’huile avec la moitié de la sauce soja.
Répartissez la salade, les vermicelles et les légumes râpés, puis ajoutez le bœuf.
Terminez par le reste de sauce, le citron, la menthe et les cacahuètes.

porc-caramel|Porc au caramel et riz|45|3|oBWGB|br
28204:420:Filet mignon de porc cru;9119:180:Riz basmati cru;20057:300:Brocoli;31017:35:Sucre roux;11104:40:Sauce soja;oignon:100:Oignon;huile-de-colza:10:Huile de colza;11006:2:Gingembre en poudre
Faites dorer le porc en cubes et l’oignon dans l’huile, puis retirez-les.
Faites fondre le sucre avec une cuillère d’eau, puis ajoutez la sauce soja, le gingembre et 15 cl d’eau.
Remettez la viande et laissez mijoter 20 minutes.
Servez avec le riz et le brocoli vapeur.

porc-pommes|Rôti de porc aux pommes|75|4|rBYYG|b
28104:600:Rôti de porc cru;pomme:500:Pommes;4008:600:Pommes de terre épluchées;oignon:150:Oignon;huile-de-colza:15:Huile de colza;11038:2:Thym séché
Faites dorer le rôti dans l’huile sur toutes ses faces.
Placez-le dans un plat avec les oignons, les pommes de terre, le thym et un verre d’eau.
Enfournez 35 minutes à 180 °C, ajoutez les pommes et poursuivez 25 minutes.

saucisses-lentilles|Saucisses de Toulouse aux lentilles|50|4|oBGBO|b
30110:400:Saucisses de Toulouse crues (4);20585:280:Lentilles vertes sèches;carotte-crue:250:Carottes;oignon:120:Oignon;11013:20:Moutarde;11038:2:Thym séché
Faites dorer les saucisses sans matière grasse, puis réservez-les.
Faites revenir l’oignon et les carottes dans la même cocotte.
Ajoutez les lentilles, le thym et 90 cl d’eau, puis laissez cuire 25 minutes.
Remettez les saucisses 10 minutes et ajoutez la moutarde.

endives-jambon|Endives au jambon|50|4|yWrYG|b
20026:900:Endives (8);28900:320:Jambon cuit supérieur;lait-demi-ecreme:500:Lait demi-écrémé;9435:40:Farine de blé;beurre:25:Beurre;gruyere-rape:80:Emmental râpé
Faites cuire les endives 20 minutes à la vapeur et égouttez-les bien.
Préparez une béchamel avec le beurre, la farine et le lait.
Roulez chaque endive dans du jambon, nappez de sauce et parsemez de fromage.
Enfournez 20 minutes à 200 °C.

magret-figues|Magret de canard aux figues|30|3|rBPYG|b
36206:350:Magret de canard cru;13012:250:Figues;20061:450:Haricots verts;miel:12:Miel;11091:20:Vinaigre balsamique
Quadrillez la peau du magret et posez-le côté peau dans une poêle froide.
Laissez cuire 8 minutes à feu moyen en retirant la graisse, puis 4 minutes côté chair.
Faites revenir les figues 3 minutes avec le miel et le vinaigre.
Servez avec les haricots verts vapeur.

lasagnes-bolognaise|Lasagnes à la bolognaise|75|6|rRTYR|bt
6250:500:Bœuf haché 5 % cru;9810:250:Lasagnes sèches;sauce-tomate:700:Coulis de tomate;oignon:150:Oignon;carotte-crue:150:Carottes;lait-demi-ecreme:500:Lait demi-écrémé;9435:40:Farine de blé;beurre:30:Beurre;gruyere-rape:90:Emmental râpé;11035:2:Origan séché
Faites revenir l’oignon, les carottes et le bœuf, puis ajoutez le coulis et l’origan. Laissez mijoter 20 minutes.
Préparez une béchamel avec le beurre, la farine et le lait.
Alternez lasagnes, sauce à la viande et béchamel, puis terminez par le fromage.
Enfournez 35 minutes à 180 °C.

macaronis-fromage|Macaronis au fromage et au chou-fleur|35|4|yYTWG|vt
9810:280:Macaronis secs;20016:500:Chou-fleur;lait-demi-ecreme:450:Lait demi-écrémé;gruyere-rape:120:Emmental râpé;9435:30:Farine de blé;beurre:20:Beurre;11013:10:Moutarde;7500:20:Chapelure
Faites cuire les macaronis et le chou-fleur dans la même eau, puis égouttez.
Préparez une béchamel avec le beurre, la farine et le lait, puis ajoutez le fromage et la moutarde.
Mélangez, saupoudrez de chapelure et passez 10 minutes au four à 210 °C.

pad-thai|Pad thaï aux crevettes|25|2|oTrGY|ft
9900:140:Nouilles de riz sèches;crevettes-cuites:180:Crevettes cuites décortiquées;22000:110:Œufs (2);20183:150:Pousses de haricot mungo;15001:20:Cacahuètes;11104:25:Sauce soja;2007:25:Jus de citron;31017:8:Sucre roux;huile-de-colza:10:Huile de colza
Trempez les nouilles dans l’eau chaude, puis égouttez-les.
Brouillez les œufs dans l’huile, ajoutez les nouilles, la sauce soja, le sucre et le citron.
Ajoutez les crevettes et les pousses, puis faites sauter 3 minutes.
Parsemez de cacahuètes concassées.

quiche-lorraine|Quiche lorraine allégée|50|6|yYTrY|lb
23414:230:Pâte brisée pur beurre;28900:150:Jambon cuit supérieur;28720:60:Lardons fumés;22000:220:Œufs (4);lait-demi-ecreme:250:Lait demi-écrémé;creme-legere-15:100:Crème légère 15 %;gruyere-rape:40:Emmental râpé
Étalez la pâte dans un moule et piquez-la.
Répartissez le jambon en dés et les lardons dorés à sec.
Battez les œufs, le lait et la crème, versez et parsemez de fromage.
Enfournez 35 minutes à 190 °C.

quiche-poireaux|Quiche aux poireaux et au chèvre|60|6|lGTWG|lv
23414:230:Pâte brisée pur beurre;20039:600:Poireaux;buche-de-chevre:100:Bûche de chèvre;22000:220:Œufs (4);lait-demi-ecreme:300:Lait demi-écrémé;huile-d-olive:10:Huile d’olive
Faites fondre les poireaux émincés 15 minutes dans l’huile.
Étalez la pâte, répartissez les poireaux et le chèvre en rondelles.
Versez les œufs battus avec le lait et enfournez 35 minutes à 190 °C.

quiche-sans-pate|Quiche sans pâte au thon et à la tomate|45|4|rYRTG|lf
thon-en-conserve-au-naturel:200:Thon au naturel, égoutté;22000:220:Œufs (4);lait-demi-ecreme:400:Lait demi-écrémé;9435:90:Farine de blé;20276:300:Tomates;gruyere-rape:60:Emmental râpé
Fouettez les œufs, la farine et le lait.
Ajoutez le thon émietté, les tomates en dés et le fromage.
Versez dans un plat et enfournez 35 minutes à 190 °C.

tarte-tomates|Tarte à la tomate et à la moutarde|45|6|rRTGR|lv
23424:230:Pâte feuilletée pur beurre;20276:700:Tomates;11013:40:Moutarde;gruyere-rape:80:Emmental râpé;11035:2:Origan séché
Étalez la pâte, piquez-la et badigeonnez-la de moutarde.
Ajoutez le fromage, puis les tomates en rondelles bien égouttées et l’origan.
Enfournez 30 minutes à 200 °C.

omelette-espagnole|Tortilla espagnole aux pommes de terre|35|3|yYTYG|lv
22000:330:Œufs (6);4008:500:Pommes de terre épluchées;oignon:150:Oignon;huile-d-olive:18:Huile d’olive;salade-verte:100:Salade
Faites cuire les pommes de terre en fines rondelles et l’oignon 15 minutes dans l’huile, à couvert.
Versez les œufs battus et laissez prendre 8 minutes à feu doux.
Retournez l’omelette à l’aide d’une assiette et poursuivez 3 minutes. Servez avec la salade.

galette-complete|Galettes complètes œuf, jambon et champignons|20|2|oBYrB|b
galette-de-sarrasin:160:Galettes de sarrasin (2);22000:110:Œufs (2);28900:90:Jambon cuit supérieur;gruyere-rape:50:Emmental râpé;champignons-de-paris:200:Champignons;salade-verte:80:Salade
Faites dorer les champignons émincés à la poêle.
Réchauffez une galette, cassez un œuf au centre, ajoutez le jambon, le fromage et les champignons.
Repliez les bords et laissez cuire 4 minutes. Servez avec la salade.

gratin-choufleur|Gratin de chou-fleur au jambon|45|3|yWYrW|b
20016:900:Chou-fleur;28900:200:Jambon cuit supérieur;lait-demi-ecreme:350:Lait demi-écrémé;9435:30:Farine de blé;beurre:20:Beurre;gruyere-rape:70:Emmental râpé
Faites cuire le chou-fleur 12 minutes à la vapeur.
Préparez une béchamel avec le beurre, la farine et le lait.
Mélangez avec le jambon en dés, ajoutez le fromage et enfournez 20 minutes à 200 °C.

cabillaud-chorizo|Cabillaud au chorizo et haricots blancs|25|2|oWROG|fb
26043:300:Dos de cabillaud crus;30315:35:Chorizo;20511:250:Haricots blancs en boîte, égouttés;20169:300:Tomates concassées en boîte;oignon:80:Oignon;11014:5:Persil frais
Faites revenir le chorizo en rondelles avec l’oignon, sans matière grasse.
Ajoutez les tomates et les haricots rincés, puis laissez mijoter 10 minutes.
Posez le poisson dessus, couvrez et laissez cuire 8 minutes. Ajoutez le persil.

saumon-lentilles|Saumon poêlé et lentilles à la moutarde|35|2|rBOGr|f
26036:240:Pavés de saumon crus;20585:120:Lentilles vertes sèches;carotte-crue:150:Carottes;oignon:80:Oignon;fromage-blanc-3:60:Fromage blanc 3 %;11013:12:Moutarde
Faites cuire les lentilles 25 minutes avec les carottes et l’oignon en petits dés.
Saisissez le saumon côté peau 6 minutes, puis 2 minutes de l’autre côté.
Mélangez les lentilles égouttées avec la moutarde et le fromage blanc, et servez avec le saumon.

brandade|Brandade de cabillaud|45|4|yYWTG|f
26043:500:Dos de cabillaud crus;4008:800:Pommes de terre épluchées;lait-demi-ecreme:250:Lait demi-écrémé;huile-d-olive:35:Huile d’olive;11000:10:Ail;7500:20:Chapelure;salade-verte:150:Salade
Faites cuire les pommes de terre à l’eau et écrasez-les.
Pochez le poisson 8 minutes dans le lait avec l’ail, puis émiettez-le.
Mélangez avec la purée, l’huile et un peu de lait. Saupoudrez de chapelure.
Enfournez 15 minutes à 210 °C et servez avec la salade.

lotte-curry|Lotte au curry et au lait de coco|30|3|oOWGY|fr
26018:480:Queue de lotte crue;9119:180:Riz basmati cru;18041:150:Lait de coco;20169:200:Tomates concassées en boîte;20041:200:Poivron;oignon:100:Oignon;huile-de-colza:8:Huile de colza;11005:8:Curry en poudre
Faites revenir l’oignon et le poivron dans l’huile avec le curry.
Ajoutez les tomates et le lait de coco, puis laissez mijoter 10 minutes.
Ajoutez la lotte en morceaux et laissez cuire 8 minutes. Servez avec le riz.

poke-thon|Bol de thon, mangue et avocat façon poke|25|2|yROGW|lfr
26064:220:Steaks de thon crus;9119:130:Riz basmati cru;mangue:150:Mangue;avocat:80:Avocat;concombre:120:Concombre;11104:25:Sauce soja;15010:6:Graines de sésame
Faites cuire le riz et laissez-le tiédir.
Saisissez le thon 1 minute de chaque côté et coupez-le en dés. Arrosez-le de sauce soja.
Répartissez le riz, le thon, la mangue, l’avocat et le concombre, puis parsemez de sésame.

crevettes-mangue|Crevettes sautées à la mangue et au riz|20|2|yrYGO|fr
crevettes-cuites:220:Crevettes cuites décortiquées;mangue:200:Mangue;9119:130:Riz basmati cru;20041:150:Poivron;11104:20:Sauce soja;huile-de-colza:12:Huile de colza;2007:15:Jus de citron;11094:5:Coriandre fraîche
Faites cuire le riz.
Faites sauter le poivron 5 minutes dans l’huile, puis ajoutez les crevettes et la mangue 3 minutes.
Ajoutez la sauce soja, le citron et la coriandre, puis servez sur le riz.

saumon-papillote|Saumon en papillote aux petits légumes|30|2|rOGrY|f
26036:240:Pavés de saumon crus;carotte-crue:150:Carottes;20039:150:Poireau;4008:350:Pommes de terre épluchées;creme-legere-15:40:Crème légère 15 %;11093:4:Aneth frais;2007:10:Jus de citron
Faites cuire les pommes de terre 20 minutes à la vapeur.
Taillez la carotte et le poireau en fins bâtonnets et répartissez-les sur deux feuilles de papier cuisson.
Ajoutez le saumon, la crème, le citron et l’aneth, puis fermez.
Enfournez 18 minutes à 200 °C.

tempeh-legumes|Tempeh sauté aux légumes et riz|25|2|oBGRW|vr
20917:200:Tempeh;9119:130:Riz basmati cru;20057:200:Brocoli;20041:150:Poivron;11104:30:Sauce soja;huile-de-colza:10:Huile de colza;miel:10:Miel;15010:6:Graines de sésame
Faites cuire le riz.
Faites dorer le tempeh en dés dans l’huile, 6 minutes.
Ajoutez les légumes en petits morceaux et faites sauter 6 minutes.
Versez la sauce soja et le miel, laissez caraméliser 1 minute et ajoutez le sésame.

curry-legumes|Curry de légumes au lait de coco et riz|40|4|yOGYW|vr
9119:260:Riz basmati cru;4101:400:Patates douces épluchées;20016:400:Chou-fleur;20084:200:Petits pois surgelés;18041:250:Lait de coco;oignon:120:Oignon;tofu-nature:200:Tofu ferme;huile-de-colza:10:Huile de colza;11005:10:Curry en poudre
Faites revenir l’oignon et le curry dans l’huile.
Ajoutez la patate douce, le chou-fleur, le lait de coco et 30 cl d’eau, puis laissez cuire 20 minutes.
Ajoutez les petits pois et le tofu en dés, et poursuivez 6 minutes. Servez avec le riz.

potimarron-farci|Potimarron farci au boulgour et à la feta|60|4|oOTWG|v
20132:1400:Potimarron, chair;9690:200:Boulgour cru;feta:150:Feta;champignons-de-paris:250:Champignons;oignon:120:Oignon;15005:40:Noix;huile-d-olive:15:Huile d’olive
Coupez les potimarrons en deux, videz-les et enfournez-les 30 minutes à 190 °C.
Faites cuire le boulgour. Faites dorer l’oignon et les champignons dans l’huile.
Mélangez avec la feta et les noix, garnissez les potimarrons et poursuivez 15 minutes.

tian-legumes|Tian de légumes à la mozzarella|65|3|rRGPW|v
20276:500:Tomates;20020:450:Courgettes;20053:300:Aubergine;19590:200:Mozzarella;oignon:150:Oignon;huile-d-olive:20:Huile d’olive;7110:120:Pain complet;11038:2:Thym séché
Faites fondre l’oignon et étalez-le dans un plat.
Rangez les légumes en rondelles, en alternant avec la mozzarella.
Arrosez d’huile, ajoutez le thym et enfournez 50 minutes à 180 °C.
Servez avec le pain grillé.

galettes-legumes|Galettes de légumes et sauce au yaourt|35|3|lGOYW|v
20020:300:Courgettes;carotte-crue:250:Carottes;4008:250:Pommes de terre épluchées;22000:165:Œufs (3);9435:90:Farine de blé;feta:80:Feta;yaourt-nature:150:Yaourt nature;huile-d-olive:18:Huile d’olive;11027:4:Menthe fraîche
Râpez les légumes, salez-les et pressez-les pour retirer l’eau.
Ajoutez les œufs, la farine et la feta.
Faites dorer de petites galettes dans l’huile, 4 minutes par face.
Servez avec le yaourt à la menthe.

lentilles-oeufs|Lentilles aux œufs mollets et épinards|35|2|yBYGB|vl
20585:140:Lentilles vertes sèches;22000:220:Œufs (4);20059:120:Épinards frais;carotte-crue:120:Carottes;oignon:80:Oignon;11013:12:Moutarde;huile-d-olive:12:Huile d’olive;11090:10:Vinaigre de cidre
Faites cuire les lentilles 25 minutes avec la carotte et l’oignon en dés.
Faites cuire les œufs 6 minutes et écalez-les.
Mélangez les lentilles égouttées avec les épinards, la moutarde, l’huile et le vinaigre, puis ajoutez les œufs.

salade-piemontaise|Salade piémontaise légère|30|3|yYrRG|lab
4008:600:Pommes de terre épluchées;28900:180:Jambon cuit supérieur;22000:165:Œufs (3);20276:250:Tomates;11004:60:Cornichons;fromage-blanc-3:150:Fromage blanc 3 %;11013:15:Moutarde;11003:5:Ciboulette fraîche
Faites cuire les pommes de terre en cubes 12 minutes et les œufs 10 minutes.
Mélangez le fromage blanc, la moutarde et la ciboulette.
Ajoutez le jambon, les tomates, les cornichons, les pommes de terre et les œufs en morceaux. Servez frais.

salade-lyonnaise|Salade aux lardons, croûtons et œuf mollet|20|2|lGrYT|ab
salade-verte:200:Salade;28720:80:Lardons fumés;22000:110:Œufs (2);7001:80:Baguette;11013:10:Moutarde;11090:15:Vinaigre de cidre;huile-de-colza:8:Huile de colza
Faites dorer les lardons, puis la baguette en cubes dans la même poêle.
Faites cuire les œufs 6 minutes et écalez-les.
Assaisonnez la salade de moutarde, de vinaigre et d’huile, puis ajoutez le reste.

soupe-oignon|Soupe à l’oignon gratinée|60|4|yBTYB|vp
oignon:900:Oignons;7001:160:Baguette;gruyere-rape:120:Emmental râpé;beurre:20:Beurre;huile-d-olive:10:Huile d’olive;9435:15:Farine de blé
Faites fondre les oignons émincés 30 minutes à feu doux dans le beurre et l’huile.
Ajoutez la farine, puis 1,2 litre d’eau, et laissez cuire 20 minutes. Salez.
Versez dans quatre bols, ajoutez le pain grillé et le fromage, et passez 5 minutes sous le gril.

potage-legumes|Potage de légumes et pain grillé|40|4|oOGYW|vp
carotte-crue:350:Carottes;20039:300:Poireau;4008:350:Pommes de terre épluchées;20064:200:Navets;creme-legere-15:80:Crème légère 15 %;pain-complet:160:Pain complet
Coupez les légumes en morceaux et couvrez-les d’eau.
Laissez cuire 25 minutes, puis mixez avec la crème.
Servez avec le pain grillé.

pho-boeuf|Soupe pho au bœuf|35|2|oBWGR|pb
6206:220:Rumsteck cru;9900:120:Vermicelles de riz secs;20183:150:Pousses de haricot mungo;oignon:100:Oignon;11104:25:Sauce soja;11006:2:Gingembre en poudre;11094:8:Coriandre fraîche;2007:15:Jus de citron
Faites frémir 1 litre d’eau avec l’oignon émincé, le gingembre et la sauce soja, 20 minutes.
Ajoutez les vermicelles et laissez cuire 3 minutes.
Répartissez dans deux bols avec les pousses et le bœuf cru en tranches très fines.
Versez le bouillon bouillant, qui cuit la viande, puis ajoutez la coriandre et le citron.

harira|Harira aux pois chiches et lentilles|50|4|oRTGO|vp
20169:600:Tomates concassées en boîte;20532:265:Pois chiches en boîte, égouttés;20585:140:Lentilles vertes sèches;oignon:150:Oignon;carotte-crue:150:Carottes;huile-d-olive:15:Huile d’olive;11042:4:Cumin;11006:2:Gingembre en poudre;11094:10:Coriandre fraîche;pain-complet:120:Pain complet
Faites revenir l’oignon et les carottes dans l’huile avec les épices.
Ajoutez les tomates, les lentilles et 1 litre d’eau, puis laissez cuire 30 minutes.
Ajoutez les pois chiches et la coriandre, poursuivez 8 minutes et servez avec le pain.

pot-au-feu|Pot-au-feu|180|4|oBOGY|b
6270:700:Paleron de bœuf cru;carotte-crue:400:Carottes;20039:400:Poireaux;20064:300:Navets;4008:600:Pommes de terre épluchées;oignon:120:Oignon;11013:30:Moutarde
Couvrez la viande et l’oignon d’eau froide, portez à frémissement et écumez.
Laissez cuire 2 heures à feu très doux.
Ajoutez les carottes, les navets et les poireaux, puis les pommes de terre 15 minutes après.
Poursuivez 30 minutes et servez avec la moutarde.

wrap-falafels|Wraps aux falafels et crudités|15|2|lTGRW|lvw
tortilla-de-ble:120:Tortillas de blé (2);falafel:160:Falafels;yaourt-nature:80:Yaourt nature;carotte-crue:100:Carottes;concombre:100:Concombre;salade-verte:40:Salade;11027:3:Menthe fraîche
Réchauffez les falafels au four ou à la poêle.
Mélangez le yaourt et la menthe, puis tartinez-en les tortillas.
Ajoutez les crudités et les falafels, puis roulez.

croque-saumon|Croque-monsieur au saumon et épinards|20|1|rTrGY|fw
pain-de-mie-complet:60:Pain de mie complet (2 tranches);26037:50:Saumon fumé;20059:40:Épinards frais;12069:30:Fromage frais à tartiner allégé;gruyere-rape:20:Emmental râpé
Tartinez le pain de fromage frais, puis ajoutez le saumon et les épinards.
Fermez, parsemez de fromage et enfournez 12 minutes à 200 °C.

pizza-saumon|Pizza au saumon fumé et à la crème|25|2|rTrWG|fz
23402:240:Pâte à pizza;26037:100:Saumon fumé;creme-legere-15:80:Crème légère 15 %;20238:50:Oignon rouge;20217:40:Roquette;11093:3:Aneth frais
Étalez la pâte, puis ajoutez la crème et l’oignon émincé.
Enfournez 12 minutes à 230 °C.
Ajoutez le saumon, la roquette et l’aneth à la sortie du four.

onigiri-thon|Onigiris au thon|35|2|lWTKG|lfr
9100:170:Riz rond cru;thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;12069:40:Fromage frais à tartiner allégé;11104:10:Sauce soja;11090:15:Vinaigre de cidre;20987:4:Algue nori;15010:6:Graines de sésame
Rincez le riz, faites-le cuire à couvert 12 minutes, puis laissez reposer 10 minutes. Ajoutez le vinaigre et laissez tiédir.
Mélangez le thon, le fromage frais et la sauce soja.
Les mains mouillées, formez 6 boules de riz avec une cuillère de thon au centre, puis aplatissez-les en triangles.
Roulez-les dans le sésame et entourez-les d’une bande d’algue. Gardez au frais jusqu’au repas.

teriyaki-poulet|Poulet teriyaki, riz et brocoli|25|2|oWTGK|lbr
9119:140:Riz basmati cru;36017:260:Filets de poulet crus;20057:300:Brocoli;11104:30:Sauce soja;miel:20:Miel;11006:1:Gingembre en poudre;15010:6:Graines de sésame;huile-de-colza:8:Huile de colza
Faites cuire le riz, et le brocoli 5 minutes à l’eau bouillante.
Dorez le poulet en morceaux 8 minutes dans l’huile, à cœur.
Ajoutez la sauce soja, le miel et le gingembre, et laissez réduire 2 minutes.
Servez sur le riz avec le brocoli et le sésame.

oyakodon|Poulet et œuf sur riz, façon oyakodon|25|2|yWYTG|lbr
9119:140:Riz basmati cru;36017:200:Filets de poulet crus;22000:165:Œufs (3);oignon:150:Oignon;11104:25:Sauce soja;31016:6:Sucre;11003:6:Ciboulette fraîche
Faites cuire le riz.
Laissez mijoter l’oignon émincé 5 minutes avec 15 cl d’eau, la sauce soja et le sucre. Ajoutez le poulet en petits morceaux et poursuivez 7 minutes.
Versez les œufs battus, couvrez et laissez prendre 2 minutes, plus longtemps si le plat est à emporter.
Déposez sur le riz et parsemez de ciboulette.

gyudon|Bœuf et oignons fondants sur riz, façon gyudon|25|2|oWTRG|lbr
9119:140:Riz basmati cru;6206:240:Rumsteck cru;oignon:250:Oignons;11104:30:Sauce soja;31016:8:Sucre;11006:1:Gingembre en poudre;huile-de-colza:8:Huile de colza
Faites cuire le riz.
Faites fondre les oignons émincés 10 minutes dans l’huile avec un peu d’eau.
Ajoutez la sauce soja, le sucre, le gingembre et le bœuf en tranches très fines, puis laissez cuire 3 minutes.
Servez sur le riz avec le jus.

yakisoba|Nouilles sautées au porc et au chou, façon yakisoba|25|2|oTGOB|lbt
9863:140:Nouilles aux œufs sèches;28204:200:Filet mignon de porc cru;20069:200:Chou vert;carotte-crue:120:Carotte;oignon:80:Oignon;11104:30:Sauce soja;20068:15:Concentré de tomate;miel:10:Miel;huile-de-colza:10:Huile de colza
Faites cuire les nouilles et égouttez-les. Mélangez la sauce soja, le concentré de tomate et le miel.
Saisissez le porc en fines lamelles 5 minutes dans l’huile.
Ajoutez l’oignon, la carotte et le chou émincés, et faites sauter 7 minutes.
Ajoutez les nouilles et la sauce, et mélangez 2 minutes sur le feu.

poulet-katsu|Poulet pané au four, riz et chou, façon katsu|35|2|yWTGO|lbr
9119:130:Riz basmati cru;36017:260:Filets de poulet crus;22000:55:Œuf (1);7500:50:Chapelure;20116:200:Chou blanc;sauce-tomate:60:Coulis de tomate;11104:15:Sauce soja;miel:8:Miel;huile-de-colza:12:Huile de colza
Aplatissez le poulet, trempez-le dans l’œuf battu puis dans la chapelure.
Arrosez d’huile et enfournez 20 minutes à 210 °C, en retournant à mi-cuisson.
Faites cuire le riz et émincez très finement le chou.
Réchauffez le coulis avec la sauce soja et le miel, puis servez avec le poulet en tranches.

okonomiyaki|Galette japonaise au chou et aux crevettes, façon okonomiyaki|30|2|oYGrW|lf
20069:300:Chou vert;9435:100:Farine de blé;22000:110:Œufs (2);crevettes-cuites:150:Crevettes cuites décortiquées;11104:15:Sauce soja;miel:8:Miel;skyr-nature:40:Skyr nature;huile-de-colza:12:Huile de colza
Mélangez la farine, les œufs et 10 cl d’eau, puis ajoutez le chou très finement émincé et les crevettes.
Formez deux galettes épaisses dans une poêle huilée et faites-les cuire 6 minutes de chaque côté à feu moyen.
Nappez de sauce soja mélangée au miel et d’un peu de skyr. Se mange chaud ou froid.

sandwich-japonais|Sandwich japonais aux œufs|15|1|yWYWG|vlw
pain-de-mie-complet:80:Pain de mie complet (2 tranches);22000:110:Œufs (2);skyr-nature:40:Skyr nature;11013:5:Moutarde;11003:4:Ciboulette fraîche
Faites cuire les œufs 10 minutes à l’eau bouillante, puis refroidissez-les et écalez-les.
Écrasez-les à la fourchette avec le skyr, la moutarde et la ciboulette.
Garnissez le pain, pressez légèrement et coupez en deux.

chirashi-saumon|Riz vinaigré au saumon fumé et à l’avocat, façon chirashi|25|2|rWOGK|lfr
9100:150:Riz rond cru;26037:140:Saumon fumé;avocat:120:Avocat;carotte-crue:120:Carotte;11090:20:Vinaigre de cidre;31016:5:Sucre;11104:15:Sauce soja;20987:2:Algue nori;15010:6:Graines de sésame
Faites cuire le riz, puis ajoutez le vinaigre et le sucre. Laissez refroidir.
Râpez la carotte et coupez l’avocat et le saumon en lamelles.
Disposez sur le riz avec l’algue émiettée et le sésame. Ajoutez la sauce soja au moment de manger.

bol-maki|Bol façon maki au surimi et à l’avocat|25|2|rWrGK|lfr
9100:150:Riz rond cru;surimi:160:Surimi;avocat:120:Avocat;carotte-crue:120:Carotte;11090:20:Vinaigre de cidre;11104:15:Sauce soja;20987:3:Algue nori;15010:8:Graines de sésame
Faites cuire le riz, ajoutez le vinaigre et laissez refroidir.
Coupez le surimi et l’avocat en dés, et râpez la carotte.
Répartissez sur le riz, puis terminez par l’algue en lanières, le sésame et la sauce soja.

omurice|Omelette fourrée au riz et au poulet, façon omurice|30|2|yYWRG|br
9119:110:Riz basmati cru;22000:220:Œufs (4);36017:150:Filets de poulet crus;oignon:80:Oignon;20084:80:Petits pois surgelés;sauce-tomate:120:Coulis de tomate;huile-de-colza:10:Huile de colza
Faites cuire le riz. Dorez l’oignon et le poulet en petits dés 8 minutes dans la moitié de l’huile.
Ajoutez les petits pois, le riz et les deux tiers du coulis, puis laissez cuire 5 minutes.
Faites deux omelettes fines dans le reste d’huile, garnissez-les de riz et repliez-les. Nappez du reste de coulis.

nouilles-froides-sesame|Nouilles froides au sésame, carotte et œuf|20|2|oTOYG|vlt
9863:140:Nouilles aux œufs sèches;22000:110:Œufs (2);carotte-crue:200:Carottes;20183:120:Pousses de haricot mungo;15202:25:Beurre de cacahuète;11104:25:Sauce soja;2007:15:Jus de citron;15010:8:Graines de sésame
Faites cuire les nouilles, puis rincez-les à l’eau froide. Faites cuire les œufs 10 minutes à l’eau bouillante. Ébouillantez les pousses 1 minute.
Délayez le beurre de cacahuète avec la sauce soja, le citron et 3 cuillères d’eau chaude.
Mélangez avec les nouilles, la carotte râpée et les pousses. Ajoutez les œufs et le sésame.

nems-poulet|Nems au poulet, cuits au four|50|3|lTBGO|lb
feuille-de-riz:100:Galettes de riz à rouler (12);36017:300:Filets de poulet crus;9900:50:Vermicelles de riz secs;carotte-crue:120:Carotte;champignons-de-paris:100:Champignons;oignon:60:Oignon;22000:55:Œuf (1);11104:20:Sauce soja;huile-de-colza:18:Huile de colza;salade-verte:100:Salade;11027:6:Menthe fraîche
Trempez les vermicelles 4 minutes dans l’eau bouillante, puis coupez-les. Hachez finement le poulet, l’oignon et les champignons.
Mélangez avec la carotte râpée, l’œuf et la sauce soja.
Humidifiez chaque galette, garnissez-la, rabattez les côtés et roulez serré.
Badigeonnez d’huile et enfournez 25 minutes à 210 °C, en les retournant à mi-cuisson. Servez avec la salade et la menthe.

bol-nems|Bol de vermicelles aux nems tout prêts|20|2|lWTGO|lb
nems:240:Nems au poulet surgelés;9900:110:Vermicelles de riz secs;carotte-crue:200:Carottes;salade-verte:80:Salade;11104:20:Sauce soja;2007:20:Jus de citron;11027:6:Menthe fraîche
Faites chauffer les nems au four comme indiqué sur le paquet.
Trempez les vermicelles 4 minutes dans l’eau bouillante et rincez-les.
Répartissez les vermicelles, la carotte râpée, la salade et la menthe, puis les nems coupés en morceaux.
Arrosez de sauce soja et de citron. En gamelle, gardez la sauce à part.

rouleaux-crevettes|Rouleaux de printemps aux crevettes|30|2|lWrGO|lf
feuille-de-riz:65:Galettes de riz à rouler (8);crevettes-cuites:180:Crevettes cuites décortiquées;9900:70:Vermicelles de riz secs;carotte-crue:120:Carotte;salade-verte:60:Salade;11027:8:Menthe fraîche;11104:20:Sauce soja;15202:20:Beurre de cacahuète;2007:10:Jus de citron
Trempez les vermicelles 4 minutes dans l’eau bouillante, puis rincez-les. Râpez la carotte.
Humidifiez une galette, déposez salade, vermicelles, carotte, menthe et crevettes, rabattez les côtés et roulez.
Mélangez la sauce soja, le beurre de cacahuète, le citron et un peu d’eau chaude pour tremper.
En gamelle, séparez les rouleaux par une feuille de salade pour qu’ils ne collent pas.

rouleaux-tofu|Rouleaux de printemps au tofu et à la mangue|30|2|lWOGY|vl
feuille-de-riz:65:Galettes de riz à rouler (8);tofu-nature:200:Tofu ferme;mangue:150:Mangue;carotte-crue:120:Carotte;9900:60:Vermicelles de riz secs;11027:8:Menthe fraîche;11104:25:Sauce soja;15202:20:Beurre de cacahuète;huile-de-colza:6:Huile de colza
Coupez le tofu en bâtonnets et dorez-les 6 minutes dans l’huile avec la moitié de la sauce soja.
Trempez les vermicelles 4 minutes dans l’eau bouillante, puis rincez-les. Coupez la mangue et la carotte en bâtonnets fins.
Humidifiez les galettes, garnissez-les et roulez-les serré.
Servez avec le reste de sauce soja mélangé au beurre de cacahuète et à un peu d’eau chaude.

banh-mi|Sandwich vietnamien au poulet, façon bánh mì|20|2|oTWOG|lbw
7001:220:Baguette;36017:220:Filets de poulet crus;carotte-crue:150:Carottes;20116:80:Chou blanc;11090:15:Vinaigre de cidre;31016:4:Sucre;11104:15:Sauce soja;skyr-nature:40:Skyr nature;11094:8:Coriandre fraîche;huile-de-colza:8:Huile de colza
Râpez les carottes et le chou, et laissez-les mariner avec le vinaigre et le sucre.
Faites cuire le poulet en lanières 8 minutes dans l’huile, à cœur, et terminez par la sauce soja.
Tartinez la baguette de skyr, puis ajoutez le poulet, les légumes égouttés et la coriandre.

poulet-cajou|Poulet aux noix de cajou et riz|25|2|oWTYG|lbr
9119:130:Riz basmati cru;36017:240:Filets de poulet crus;noix-de-cajou:35:Noix de cajou;20041:200:Poivron;oignon:100:Oignon;11104:25:Sauce soja;miel:10:Miel;huile-de-colza:8:Huile de colza
Faites cuire le riz.
Dorez le poulet en dés 6 minutes dans l’huile, puis ajoutez l’oignon et le poivron. Laissez cuire 7 minutes.
Ajoutez la sauce soja, le miel et les noix de cajou, mélangez 1 minute et servez avec le riz.

nouilles-boeuf|Nouilles sautées au bœuf et au brocoli|20|2|oTBGO|lbt
9863:140:Nouilles aux œufs sèches;6206:220:Rumsteck cru;20057:250:Brocoli;carotte-crue:100:Carotte;11104:30:Sauce soja;miel:10:Miel;11000:4:Ail;huile-de-colza:10:Huile de colza
Faites cuire les nouilles avec le brocoli en petits bouquets, puis égouttez.
Saisissez le bœuf en lanières et la carotte en fines rondelles 4 minutes dans l’huile, avec l’ail.
Ajoutez les nouilles, le brocoli, la sauce soja et le miel, et faites sauter 2 minutes.

wrap-coreen|Wraps au bœuf à la coréenne|25|2|rTBGO|lbw
tortilla-de-ble:130:Tortillas de blé (2);6250:220:Bœuf haché 5 % cru;20069:120:Chou vert;carotte-crue:100:Carotte;11104:25:Sauce soja;miel:12:Miel;11000:4:Ail;11088:1:Piment de Cayenne;11090:10:Vinaigre de cidre;15010:6:Graines de sésame
Faites revenir le bœuf avec l’ail 8 minutes, puis ajoutez la sauce soja, le miel et le piment.
Émincez le chou et râpez la carotte, puis mélangez avec le vinaigre.
Garnissez les tortillas, parsemez de sésame et roulez serré.

piadina|Galette italienne au jambon cru et à la mozzarella, façon piadina|10|2|rTRWG|lb
tortilla-de-ble:130:Tortillas de blé (2);28800:80:Jambon cru;19590:125:Mozzarella;20217:40:Roquette;12069:30:Fromage frais à tartiner allégé
Tartinez les tortillas de fromage frais, puis ajoutez la mozzarella bien égouttée en tranches et le jambon.
Repliez et faites dorer 2 minutes de chaque côté dans une poêle sèche.
Glissez la roquette à l’intérieur. Se mange chaud ou froid.

sandwich-italien|Sandwich italien dinde, pesto et mozzarella|10|1|lTGWR|lbw
7170:90:Pain panini;blanc-de-dinde-en-tranches:70:Blanc de dinde;19590:50:Mozzarella;pesto:12:Pesto;20217:15:Roquette
Tartinez le pain de pesto.
Ajoutez la dinde, la mozzarella égouttée et la roquette, puis refermez. Pour le midi, emballez-le bien serré.

pates-froides-pesto|Pâtes froides au poulet, pesto et petits pois|20|2|lYGWG|lbt
9810:140:Pâtes sèches;poulet-blanc-cuit:180:Blanc de poulet cuit;20084:150:Petits pois surgelés;pesto:30:Pesto;2007:10:Jus de citron
Faites cuire les pâtes, en ajoutant les petits pois 4 minutes avant la fin.
Égouttez et rincez à l’eau froide.
Mélangez avec le poulet en dés, le pesto et le citron. Gardez au frais jusqu’au repas.

calzone|Calzone au jambon et aux champignons|35|2|rTRWB|lb
23402:260:Pâte à pizza;28900:90:Jambon cuit supérieur;champignons-de-paris:200:Champignons;19590:100:Mozzarella;sauce-tomate:100:Coulis de tomate;11035:2:Origan séché
Faites dorer les champignons émincés jusqu’à ce qu’ils n’aient plus d’eau.
Partagez la pâte en deux disques, puis garnissez-en la moitié de coulis, jambon, champignons, mozzarella et origan.
Repliez, soudez les bords et enfournez 18 minutes à 220 °C. Se mange chaud ou froid.

frittata-pates|Frittata aux pâtes et aux petits pois|25|3|yYYGW|vlt
9810:120:Pâtes sèches;22000:275:Œufs (5);20084:200:Petits pois surgelés;19585:120:Ricotta;oignon:80:Oignon;huile-d-olive:10:Huile d’olive
Faites cuire les pâtes et les petits pois, puis égouttez-les.
Faites revenir l’oignon dans l’huile, dans une poêle qui va au four.
Ajoutez les pâtes, les petits pois et les œufs battus avec la ricotta.
Laissez prendre 5 minutes à feu doux, puis 10 minutes au four à 180 °C. Coupez en parts, à manger chaudes ou froides.

arancini|Boulettes de riz à la mozzarella au four, façon arancini|50|3|oYWRG|vlr
9100:200:Riz rond cru;19590:100:Mozzarella;22000:110:Œufs (2);7500:60:Chapelure;sauce-tomate:200:Coulis de tomate;20217:60:Roquette;huile-d-olive:15:Huile d’olive
Faites cuire le riz 18 minutes, égouttez-le et laissez-le refroidir. Mélangez-le avec un œuf.
Formez 9 boulettes avec un dé de mozzarella au centre.
Passez-les dans l’autre œuf battu, puis dans la chapelure. Arrosez d’huile.
Enfournez 25 minutes à 210 °C. Servez avec le coulis chaud et la roquette.

boulettes-dinde-polenta|Boulettes de dinde à l’italienne et polenta|35|3|rYTRG|lb
36304:360:Escalopes de dinde crues;19585:80:Ricotta;7500:30:Chapelure;20169:400:Tomates concassées en boîte;oignon:80:Oignon;9614:150:Polenta précuite;11035:3:Origan séché;huile-d-olive:12:Huile d’olive
Hachez finement la dinde, puis mélangez avec la ricotta, la chapelure et l’origan. Formez 15 petites boulettes.
Dorez-les 5 minutes dans l’huile, ajoutez l’oignon haché, puis les tomates, et laissez mijoter 15 minutes.
Faites cuire la polenta dans l’eau comme indiqué sur le paquet et servez avec les boulettes.

gnocchis-four|Gnocchis au four, tomate et mozzarella|25|2|rYRWG|vlt
26264:300:Gnocchis à poêler;20169:300:Tomates concassées en boîte;19590:125:Mozzarella;20083:150:Épinards surgelés;11000:4:Ail;11035:2:Origan séché
Faites chauffer les épinards et l’ail à la poêle jusqu’à ce que l’eau s’évapore.
Mélangez dans un plat avec les gnocchis, les tomates et l’origan.
Couvrez de mozzarella et enfournez 18 minutes à 210 °C.

cake-jambon-olives|Cake salé au jambon et aux olives|60|6|yYRGW|lb
9435:180:Farine de blé;22000:165:Œufs (3);lait-demi-ecreme:120:Lait demi-écrémé;28900:180:Jambon cuit supérieur;olives-vertes:80:Olives vertes, égouttées;gruyere-rape:80:Emmental râpé;11046:10:Levure chimique;huile-d-olive:40:Huile d’olive
Mélangez la farine et la levure, puis ajoutez les œufs, le lait et l’huile.
Ajoutez le jambon en dés, les olives et le fromage.
Versez dans un moule à cake et enfournez 45 minutes à 180 °C.
Une part suffit avec une salade ou une soupe. Les tranches se congèlent bien.

muffins-epinards|Muffins salés aux épinards et au chèvre|35|3|lGWYG|vl
20083:250:Épinards surgelés;9435:140:Farine de blé;22000:110:Œufs (2);fromage-de-chevre-frais:100:Fromage de chèvre frais;yaourt-nature:125:Yaourt nature;11046:7:Levure chimique;huile-d-olive:20:Huile d’olive
Faites chauffer les épinards et pressez-les bien.
Mélangez les œufs, le yaourt et l’huile, puis la farine et la levure.
Ajoutez les épinards et le chèvre émietté, puis répartissez dans 9 moules.
Enfournez 22 minutes à 180 °C.

galette-roulee-saumon|Galettes de sarrasin roulées au saumon fumé|10|2|rBOWG|lf
galette-de-sarrasin:180:Galettes de sarrasin (2);26037:120:Saumon fumé;12069:80:Fromage frais à tartiner allégé;20099:40:Mâche;2007:5:Jus de citron;11093:3:Aneth frais
Mélangez le fromage frais, le citron et l’aneth, puis tartinez-en les galettes.
Ajoutez le saumon et la mâche, et roulez serré.
Coupez en deux ou en bouchées, à manger froides.

galette-poulet-champignons|Galettes de sarrasin au poulet et aux champignons|25|2|oBYrB|lb
galette-de-sarrasin:180:Galettes de sarrasin (2);36017:200:Filets de poulet crus;champignons-de-paris:200:Champignons;creme-legere-15:60:Crème légère 15 %;gruyere-rape:40:Emmental râpé;11013:8:Moutarde
Dorez le poulet en dés et les champignons émincés 10 minutes à la poêle.
Ajoutez la crème et la moutarde, et laissez réduire 2 minutes.
Garnissez les galettes, ajoutez le fromage, repliez et réchauffez 2 minutes de chaque côté.

galettes-pommes-de-terre|Galettes de pommes de terre au jambon|30|2|yYTRG|lb
4008:450:Pommes de terre épluchées;22000:110:Œufs (2);28900:90:Jambon cuit supérieur;9435:30:Farine de blé;oignon:60:Oignon;gruyere-rape:30:Emmental râpé;huile-de-colza:14:Huile de colza
Râpez les pommes de terre et l’oignon, puis pressez-les dans un torchon.
Mélangez avec les œufs, la farine, le jambon en petits dés et le fromage.
Faites dorer 6 petites galettes dans l’huile, 5 minutes de chaque côté. Se mangent chaudes ou froides.

chaussons-saumon|Chaussons au saumon et aux poireaux|45|3|rYOGW|lf
23414:230:Pâte brisée pur beurre;26036:220:Pavés de saumon crus;20039:300:Poireaux;creme-legere-15:50:Crème légère 15 %;11013:8:Moutarde
Faites fondre les poireaux émincés 12 minutes avec un peu d’eau, puis ajoutez la crème et la moutarde.
Coupez la pâte en trois, garnissez de poireaux et de saumon en dés.
Repliez, soudez les bords et enfournez 25 minutes à 190 °C. Se mange chaud ou froid.

sandwich-chevre-pomme|Sandwich au chèvre, pomme et noix|10|1|yTWGB|vlw
pain-de-campagne:100:Pain de campagne;fromage-de-chevre-frais:50:Fromage de chèvre frais;pomme:80:Pomme;15005:10:Noix;miel:5:Miel;20099:15:Mâche
Tartinez le pain de chèvre et ajoutez le miel.
Ajoutez la pomme en fines tranches, les noix et la mâche, puis refermez.

burrito-poulet|Burritos au poulet et aux haricots rouges|30|2|rTWRY|lbr
tortilla-de-ble:130:Tortillas de blé (2);36017:180:Filets de poulet crus;20524:125:Haricots rouges en boîte, égouttés;9119:60:Riz basmati cru;mais-en-conserve:80:Maïs en boîte, égoutté;sauce-tomate:80:Coulis de tomate;11049:3:Paprika;11042:2:Cumin;huile-de-colza:6:Huile de colza
Faites cuire le riz.
Dorez le poulet en dés 8 minutes dans l’huile avec les épices, puis ajoutez les haricots, le maïs et le coulis. Laissez réduire 4 minutes.
Garnissez les tortillas de riz et de poulet, rabattez les côtés et roulez.
Faites dorer 2 minutes à la poêle pour qu’ils tiennent bien.

burrito-boeuf|Tortillas gratinées au bœuf, façon enchiladas|35|2|rTBRY|lb
tortilla-de-ble:130:Tortillas de blé (2);6250:200:Bœuf haché 5 % cru;oignon:80:Oignon;20524:100:Haricots rouges en boîte, égouttés;sauce-tomate:150:Coulis de tomate;gruyere-rape:40:Emmental râpé;11042:3:Cumin;11049:3:Paprika
Faites revenir l’oignon et le bœuf 8 minutes avec les épices, puis ajoutez les haricots et la moitié du coulis.
Roulez les tortillas garnies dans un plat, puis nappez du reste de coulis et de fromage.
Enfournez 15 minutes à 200 °C.

wrap-oeufs-avocat|Wraps aux œufs, avocat et maïs|15|2|yTYGR|vlw
tortilla-de-ble:130:Tortillas de blé (2);22000:220:Œufs (4);avocat:100:Avocat;mais-en-conserve:80:Maïs en boîte, égoutté;2007:10:Jus de citron;11049:2:Paprika;huile-de-colza:5:Huile de colza
Faites deux omelettes fines dans l’huile, avec le paprika.
Écrasez l’avocat avec le citron et étalez-le sur les tortillas.
Ajoutez une omelette et du maïs sur chacune, puis roulez serré.

empanadas|Empanadas au bœuf, au four|45|4|oYBRG|lb
23414:230:Pâte brisée pur beurre;6250:280:Bœuf haché 5 % cru;oignon:120:Oignon;20041:120:Poivron;olives-vertes:40:Olives vertes, égouttées;20068:25:Concentré de tomate;11042:3:Cumin;11049:3:Paprika
Faites revenir l’oignon, le poivron en petits dés et le bœuf 10 minutes, avec les épices et le concentré de tomate. Ajoutez les olives.
Découpez 8 disques de pâte, garnissez-les, repliez et soudez les bords à la fourchette.
Enfournez 22 minutes à 200 °C. Se mangent chaudes ou froides.

samoussas-boeuf|Samoussas au bœuf et aux petits pois, au four|40|3|oYBGO|lb
23430:110:Feuilles de brick (8);6250:280:Bœuf haché 5 % cru;20084:150:Petits pois surgelés;oignon:100:Oignon;11005:5:Curry en poudre;11006:1:Gingembre en poudre;yaourt-nature:125:Yaourt nature;huile-de-colza:12:Huile de colza;11094:5:Coriandre fraîche
Faites revenir l’oignon et le bœuf 8 minutes avec les épices, puis ajoutez les petits pois 5 minutes.
Coupez les feuilles de brick en deux, déposez une cuillère de farce au bout et pliez en triangles.
Badigeonnez d’huile et enfournez 12 minutes à 200 °C.
Servez avec le yaourt à la coriandre.

wrap-tandoori|Wraps au poulet épicé et au yaourt, façon tandoori|25|2|oTOWG|lbw
tortilla-de-ble:130:Tortillas de blé (2);36017:220:Filets de poulet crus;yaourt-nature:125:Yaourt nature;carotte-crue:120:Carotte;11005:4:Curry en poudre;11049:3:Paprika;2007:10:Jus de citron;11027:4:Menthe fraîche;huile-de-colza:6:Huile de colza
Mélangez le poulet en lanières avec un tiers du yaourt, le curry, le paprika et le citron.
Faites-le cuire 9 minutes dans l’huile, à cœur.
Mélangez le reste du yaourt avec la menthe et tartinez-en les tortillas.
Ajoutez la carotte râpée et le poulet, puis roulez.

butter-chicken|Poulet au beurre allégé et riz, façon butter chicken|35|3|oWORG|lbr
9119:200:Riz basmati cru;36017:360:Filets de poulet crus;sauce-tomate:300:Coulis de tomate;yaourt-nature:125:Yaourt nature;creme-legere-15:60:Crème légère 15 %;oignon:120:Oignon;beurre:15:Beurre;11005:6:Curry en poudre;11006:1:Gingembre en poudre;11000:5:Ail
Mélangez le poulet en dés avec le yaourt et la moitié du curry.
Faites fondre l’oignon et l’ail dans le beurre, puis ajoutez le gingembre et le reste du curry.
Ajoutez le poulet, laissez cuire 6 minutes, versez le coulis et laissez mijoter 12 minutes.
Terminez par la crème et servez avec le riz.

pita-chawarma|Pitas au poulet épicé, façon chawarma|25|2|oTOWG|lbw
7180:140:Pains pita (2);36019:240:Hauts de cuisse de poulet crus, sans peau ni os;20014:120:Chou rouge;yaourt-nature:100:Yaourt nature;2007:15:Jus de citron;11042:3:Cumin;11049:3:Paprika;11025:1:Cannelle;11000:4:Ail;huile-d-olive:6:Huile d’olive
Mélangez le poulet en lanières avec les épices, la moitié du citron et l’huile.
Faites-le cuire 10 minutes à la poêle bien chaude.
Émincez finement le chou et mélangez-le avec le reste du citron. Mélangez le yaourt et l’ail.
Garnissez les pitas de chou, de poulet et de sauce.

bricks-thon|Bricks au thon et aux pommes de terre, au four|40|2|yYTGW|lf
23430:80:Feuilles de brick (6);thon-en-conserve-au-naturel:140:Thon au naturel, égoutté;4008:250:Pommes de terre épluchées;22000:55:Œuf (1);11014:8:Persil frais;11042:2:Cumin;huile-d-olive:12:Huile d’olive
Faites cuire les pommes de terre à l’eau, puis écrasez-les avec le thon, l’œuf, le persil et le cumin.
Déposez la farce sur les feuilles et pliez-les en rouleaux.
Badigeonnez d’huile et enfournez 15 minutes à 200 °C. Se mangent chaudes ou froides.

borek-feta|Feuilletés croustillants aux épinards et à la feta, façon börek|35|3|lYGWG|vl
23430:120:Feuilles de brick (9);20083:450:Épinards surgelés;feta:150:Feta;22000:55:Œuf (1);oignon:80:Oignon;huile-d-olive:15:Huile d’olive;15010:5:Graines de sésame
Faites chauffer les épinards avec l’oignon haché et pressez-les bien.
Ajoutez la feta émiettée et l’œuf.
Garnissez les feuilles, roulez-les en cigares, badigeonnez d’huile et parsemez de sésame.
Enfournez 18 minutes à 200 °C.

galettes-lentilles|Galettes de lentilles corail et sauce au yaourt|35|2|oOYWG|vl
20535:140:Lentilles corail sèches;carotte-crue:120:Carotte;22000:55:Œuf (1);flocons-d-avoine:40:Flocons d’avoine;yaourt-nature:125:Yaourt nature;11042:3:Cumin;11094:6:Coriandre fraîche;2007:10:Jus de citron;huile-d-olive:12:Huile d’olive
Faites cuire les lentilles 10 minutes, égouttez-les bien et laissez-les tiédir.
Mélangez avec la carotte râpée, l’œuf, les flocons et le cumin, puis laissez reposer 10 minutes.
Faites dorer 8 petites galettes dans l’huile, 4 minutes de chaque côté.
Servez avec le yaourt mélangé au citron et à la coriandre.

wrap-cesar|Wraps au poulet façon César|15|2|yTWGY|lbw
tortilla-de-ble:130:Tortillas de blé (2);poulet-blanc-cuit:180:Blanc de poulet cuit;salade-verte:60:Salade;parmesan:20:Parmesan;skyr-nature:70:Skyr nature;11013:6:Moutarde;2007:8:Jus de citron
Mélangez le skyr, la moutarde, le citron et le parmesan.
Tartinez-en les tortillas, puis ajoutez le poulet en lanières et la salade.
Roulez serré et coupez en deux.

sandwich-dinde-coleslaw|Sandwich à la dinde, cheddar et chou croquant|15|1|oTWOY|lbw
pain-complet:100:Pain complet;blanc-de-dinde-en-tranches:80:Blanc de dinde;12726:20:Cheddar;20116:50:Chou blanc;carotte-crue:40:Carotte;skyr-nature:30:Skyr nature;11013:5:Moutarde
Émincez finement le chou, râpez la carotte et mélangez avec le skyr et la moutarde.
Garnissez le pain de dinde, de cheddar et de chou, puis refermez.

bagel-thon|Bagel au thon et au fromage frais|10|1|rTWGR|lfw
7258:85:Bagel;thon-en-conserve-au-naturel:80:Thon au naturel, égoutté;12069:35:Fromage frais à tartiner allégé;11004:20:Cornichons;20099:15:Mâche;2007:5:Jus de citron
Mélangez le thon, le fromage frais, le citron et les cornichons hachés.
Faites griller le bagel, garnissez-le de thon et de mâche, puis refermez.
`;
