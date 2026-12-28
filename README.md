# Mon alimentation

Journal alimentaire pour téléphone : repas, macros, eau, jeûne intermittent et poids.
Application web installable, qui fonctionne hors connexion. Le journal reste sur le téléphone ; seul le code d’un produit scanné est envoyé à Open Food Facts.

## Installer sur le téléphone

Ouvrir https://jeremiepermentier.github.io/alimentation_app/ puis :

- **iPhone** (Safari) : Partager, puis « Sur l’écran d’accueil ».
- **Android** (Chrome) : menu ⋮, puis « Installer l’application ».

## Repas enregistrés

Dans un repas du journal, « Enregistrer ce repas » garde ses aliments et leurs quantités. Il apparaît ensuite en haut de l’écran d’ajout,
où un geste le note en entier. Enregistrer sous le même nom remplace l’ancien.

## Avec l’application Muscu

[Muscu](https://github.com/JeremiePermentier/app_muscu) : « Copier pour Alimentation » à la fin d’une séance, puis ici, dans le journal,
« Coller ma séance ». La copie contient tout l’historique et chaque séance n’est reprise qu’une fois. Sur iPhone, chaque
icône de l’écran d’accueil a son propre stockage : les deux applications ne peuvent pas lire leurs données directement.

## Objectif ajusté

`src/domain/adjust.ts` mesure le besoin réel : calories mangées, moins les séances, moins 7 700 kcal par kilo de variation du poids
(pente des pesées, sur 14 à 35 jours). Un nouvel objectif n’est proposé que si l’écart dépasse l’incertitude, et rien ne change sans accord.

## Que manger ?

`src/domain/ideas.ts` classe les recettes et les repas enregistrés selon les calories et les protéines qui reviennent au repas,
en écartant ce qui a été mangé ces trois derniers jours, puis propose des aliments simples riches en protéines.
`src/domain/cuisine.ts` range les recettes par style et dit lesquelles vont en gamelle, froides ou à réchauffer. Les idées alternent les styles ; le midi
en semaine, elles se limitent à ce qui s'emporte, sauf si on décoche « Midi en gamelle ».
Le journal d'un jour à venir propose un menu (`src/domain/menu.ts`) : entrée, plat et dessert, choisis ensemble pour approcher les calories du déjeuner et 200 g de
fruits et légumes, réserves d'abord. Une fois le repas noté, il propose de quoi compléter les calories.

## Bilan de la semaine

`src/domain/review.ts` compare les moyennes de la semaine (lundi à dimanche, sans la journée en cours) à l’objectif et à la semaine d’avant,
puis choisit un seul conseil, le plus utile. Il s’annonce dans le journal du lundi au mercredi.

## Menus et courses

Les menus couvrent sept jours. `src/domain/plan.ts` additionne les ingrédients des repas prévus et pas encore notés,
les multiplie par le nombre de personnes et les range par rayon, d’après le code Ciqual.

## Réserves

Recettes, puis Réserves : ce qu’on a à la maison. Chaque changement du journal baisse ou remonte les quantités (`followJournal` dans
`src/domain/pantry.ts`, appelé par `update`) ; le cuit est converti en sec par les calories. Les réserves basses arrivent dans la liste de
courses, avec des idées pour varier selon les 28 derniers jours (`src/domain/variety.ts`).

« Courses pour tenir » (une semaine, deux semaines ou un mois) : `src/domain/stockUp.ts` choisit des produits qui ouvrent assez de plats complets,
de préférence au placard, puis déroule les déjeuners, dîners et petits-déjeuners préparés à la maison, gamelles comprises (jours par semaine réglables) ni prévus ni notés, à une part par personne, pour en
déduire les quantités.

Les légumes, les fruits rouges et le poisson sont comptés surgelés (`FROZEN` dans `src/domain/pantry.ts`), sauf si on décoche « Acheter en surgelé ».

## Saisons

`src/domain/season.ts` : mois de saison des fruits et légumes frais, en France. Une recette hors saison passe après les autres dans les idées,
les menus et le catalogue, sauf si tout est déjà en réserve, et les courses n'en tiennent pas compte. Un plat cuit reste possible toute l'année
quand son légume s'achète surgelé.

## Aliments écartés

La croix d'une ligne de « Courses pour tenir », le bouton d'une recette ou celui des objectifs écartent un aliment (`src/domain/avoid.ts`), sous toutes
ses fiches. Les recettes du catalogue qui en contiennent quittent les idées et passent en fin de liste ailleurs ; les recettes personnelles restent.

## Fibres, sucres et sel

Repères pour un adulte : 30 g de fibres (Anses), 100 g de sucres hors lactose (Anses), 5 g de sel (OMS). Une valeur inconnue est signalée,
jamais comptée pour zéro (`src/domain/extras.ts`). Le sel ajouté en cuisinant n’est pas compté.

## Répartition des repas

Chaque repas a sa part de l’objectif : 25, 35, 30 et 10 % au départ, à changer dans Objectifs. Le repère des repas à venir suit ce qui
a été mangé, sans dépasser une fois et demie la part prévue (`src/domain/shares.ts`).

## Protéines pour la musculation

Dans Objectifs : 1,6, 1,8 ou 2 g par kilo de poids, fourchette de la [prise de position de l’ISSN](https://link.springer.com/doi/10.1186/s12970-017-0177-8)
et de la [méta-analyse de Morton et al.](https://pubmed.ncbi.nlm.nih.gov/28698222/) (peu de gain au-delà de 1,6).
`src/domain/protein.ts` répartit ce qui manque sur les repas à venir.

## Développer

```bash
npm install
npm run dev     # serveur local
npm test        # calculs, recherche, sauvegarde
npm run build   # version finale dans dist/
```

Chaque envoi sur `main` lance les tests puis met le site à jour.

Recettes du catalogue : `src/domain/recipeBook.ts` (valeurs calculées depuis Ciqual).

## Organisation

- `src/domain` : calculs, dates, base d’aliments, relecture des sauvegardes (sans interface, testé)
- `src/screens` : les écrans
- `src/store.ts` : enregistrement dans le navigateur (`localStorage`)

## Données

Valeurs nutritionnelles : Anses, table de composition nutritionnelle des aliments
[Ciqual 2025](https://doi.org/10.57745/RDMHWY), converties par `scripts/ciqual.py`.
Produits scannés : [Open Food Facts](https://world.openfoodfacts.org) (licence ODbL), interrogé uniquement au moment du scan.
Lecture des codes : zxing-wasm (licence MIT), servie avec l’application.
Dépense des activités : [Compendium 2024](https://pacompendium.com), dans `src/domain/sports.ts`.
Les noms courts et les portions de `src/domain/commonFoods.ts` sont propres à l’application.
