# Mon alimentation

Journal alimentaire pour téléphone : repas, macros, eau, jeûne intermittent et poids.
Application web installable, qui fonctionne hors connexion. Aucune donnée ne quitte le téléphone.

## Installer sur le téléphone

Ouvrir https://jeremiepermentier.github.io/alimentation_app/ puis :

- **iPhone** (Safari) : Partager, puis « Sur l’écran d’accueil ».
- **Android** (Chrome) : menu ⋮, puis « Installer l’application ».

## Développer

```bash
npm install
npm run dev     # serveur local
npm test        # calculs, recherche, sauvegarde
npm run build   # version finale dans dist/
```

Chaque envoi sur `main` lance les tests puis met le site à jour.

## Organisation

- `src/domain` : calculs, dates, base d’aliments, relecture des sauvegardes (sans interface, testé)
- `src/screens` : les écrans
- `src/store.ts` : enregistrement dans le navigateur (`localStorage`)

Les valeurs de `src/domain/foodTable.ts` sont des moyennes usuelles arrondies, à titre indicatif.
