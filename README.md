# Atelier Dev BFK-TECH (application installable)

Parcours d'apprentissage du développement : 25 modules, 117 leçons, quiz, glossaire.
Fonctionne hors ligne une fois installé, avec synchronisation facultative de la progression (Supabase).

## Mettre en ligne avec GitHub Pages

1. Sur GitHub, crée un dépôt nommé `atelier-dev` (public : GitHub Pages gratuit l'exige).
2. Dans un terminal, depuis ce dossier :

```
git init
git add .
git commit -m "Atelier Dev : version installable"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/atelier-dev.git
git push -u origin main
```

3. Sur GitHub : Settings > Pages > Source « Deploy from a branch » > branche `main`, dossier `/ (root)` > Save.
4. Après une à deux minutes, l'adresse est : `https://TON-COMPTE.github.io/atelier-dev/`

## Installer sur l'appareil

- Android (Chrome) : menu ⋮ > « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- iPhone (Safari) : Partager > « Sur l'écran d'accueil ».
- Ordinateur (Chrome ou Edge) : icône d'installation dans la barre d'adresse.

## Synchronisation

Onglet Parcours, tout en bas : « Activer sur cet appareil » crée une clé secrète.
Sur l'autre appareil : « Lier cet appareil » et colle la clé. Ne partage jamais cette clé.

## Mettre à jour le contenu

1. Modifie les fichiers du dossier `content/`.
2. Dans `sw.js`, change `VERSION` (par exemple `atelier-v2`) pour que les appareils rechargent la nouvelle version.
3. `git add . && git commit -m "Mise à jour" && git push`

## Fichiers

- `index.html` : l'interface, la progression et la synchronisation
- `content/` : les leçons, quiz, glossaire (a.js à e.js, shared.js, extra.js)
- `sw.js` : service worker (hors ligne)
- `manifest.webmanifest` et `icons/` : installation sur l'appareil
