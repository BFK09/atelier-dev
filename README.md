# Atelier Dev BFK-TECH (application installable)

Parcours d'apprentissage du développement, du niveau 0 à l'expert : 12 niveaux, 53 modules, 223 leçons, 134 exercices corrigés, quiz, bac à sable, glossaire et plan de 12 semaines.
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

## Réglages, thèmes et mot de passe

Onglet ⚙ Réglages : catalogue de 8 thèmes, mode clair/sombre/noir, taille du texte, police, interligne, largeur, animations.

Mot de passe : dans Réglages > Sécurité, saisis un mot de passe (12 caractères minimum). L'application calcule un code (empreinte PBKDF2-SHA-256) ; le mot de passe lui-même n'est jamais stocké ni envoyé. Colle ce code dans `index.html` à la place de `const GATE="";` (tout en haut, dans le premier `<script>`), puis mets en ligne. Pour retirer le mot de passe : remets `const GATE="";`.
Attention : le site reste public ; le verrou empêche d'ouvrir l'application, il ne rend pas les fichiers de cours secrets.

## Synchronisation

Onglet ⚙ Réglages, carte « Synchronisation » : « Activer sur cet appareil » crée une clé secrète.
Sur l'autre appareil : « Lier cet appareil » et colle la clé. Ne partage jamais cette clé.

## Organisation du parcours

- `content/ordre.js` range les modules en niveaux (NIVEAUX) et donne les prérequis de chaque module (PRE). Un module s'ouvre quand ses prérequis sont validés (leçons + quiz). Chaque notion est enseignée dans un module placé avant ceux qui s'en servent.
- Une leçon peut contenir `ex` (exercice « À toi » : `q` l'énoncé, `sol` la solution, `sb` le code de départ pour le bac à sable) et `err` (erreurs fréquentes).
- Onglet « Bac à sable » : HTML, CSS et JavaScript exécutés dans un cadre isolé, avec la console, même hors ligne.

## Mettre à jour le contenu

1. Modifie les fichiers du dossier `content/` (nouveaux modules : un fichier `n-*.js`, puis ajoute l'id dans `ordre.js`).
2. Dans `sw.js`, change `VERSION` (par exemple `atelier-v2`) pour que les appareils rechargent la nouvelle version.
3. `git add . && git commit -m "Mise à jour" && git push`

## Fichiers

- `index.html` : l'interface, la progression, les réglages, le mot de passe et la synchronisation
- `content/` : modules d'origine (a.js à e.js), nouveaux modules (n-outils, n-php, n-laravel, n-js, n-autres, n-mobile-pro), compléments (enrich.js), niveaux et prérequis (ordre.js), plan (plan.js), glossaire et fiches (shared.js, extra.js) et le plan sur 3 mois (plan.js, onglet « Mon plan »)
- `sw.js` : service worker (hors ligne)
- `manifest.webmanifest` et `icons/` : installation sur l'appareil
