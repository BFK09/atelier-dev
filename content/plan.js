/* Mon plan sur 3 mois : 12 semaines, du lundi 4 janvier au dimanche 28 mars 2027.
   Chaque semaine : un thème, un exercice sur un de tes projets, un critère « je sais faire »
   et les modules de l'Atelier qui l'accompagnent (identifiants des modules, ex. "b1" ; liste et prérequis dans content/ordre.js).
   Pour changer le plan : modifie ce fichier, puis change VERSION dans sw.js. */
window.PLAN = {
  debut: "2027-01-04",
  intro: "Environ 5 h par semaine : deux soirs d'une heure pour le cours, 2 h le week-end pour l'exercice, 30 min pour cocher et noter ce qui t'a bloqué. Claude explique, c'est toi qui tapes le code. Si une semaine saute, décale le plan d'une semaine plutôt que d'en faire deux à la fois.",
  mois: [
    { nom: "Mois 1, janvier : les bases du web", but: "Fin janvier, tu construis une petite page interactive sans demander le code à Claude.",
      semaines: [
        { t: "HTML et Git", ex: "Sur le site vitrine BFK-TECH, remplace les blocs génériques par header, nav, main et footer, puis ajoute à la main une page « Mes réalisations ». Envoie chaque étape sur GitHub avec un commit qui dit ce que tu as changé.",
          ok: "Je crée une page HTML propre sans aide et je la publie avec git add, commit et push.", mods: ["o1", "o2", "a2", "b1"] },
        { t: "CSS et affichage sur téléphone", ex: "Rends la page « Mes réalisations » lisible sur téléphone avec Flexbox et une media query, sans framework.",
          ok: "J'explique la différence entre margin et padding, et je centre un bloc avec Flexbox.", mods: ["b2"] },
        { t: "JavaScript, la logique", ex: "Écris un petit calculateur de stock (entrées, sorties, reste), comme dans BFK Maquis, mais en JavaScript dans le navigateur.",
          ok: "J'écris une fonction qui calcule un total à partir d'une liste, avec une condition et une boucle.", mods: ["a3", "b3"] },
        { t: "JavaScript et la page", ex: "Pour l'outil librairie, fais un formulaire qui ajoute un article à une liste affichée et la garde après rechargement (localStorage). Bilan du mois : demande à Claude de cacher 3 bugs dans ce code, puis trouve-les seul avec la console du navigateur.",
          ok: "Je relie un bouton à une fonction et je trouve une erreur grâce à la console.", mods: ["o3", "j1"] }
      ] },
    { nom: "Mois 2, février : les données et le serveur", but: "Fin février, tu comprends le trajet complet d'une donnée : du formulaire jusqu'à la base, et retour.",
      semaines: [
        { t: "JSON et chargement de données", leger: true, ex: "Dans l'outil librairie, charge la liste d'articles depuis un fichier JSON avec fetch et affiche-la dans un tableau.",
          ok: "Je lis un fichier JSON et j'en affiche le contenu dans la page.", mods: ["j1", "a1", "x1"] },
        { t: "SQL, interroger une table", ex: "Avec SQLite (logiciel DB Browser for SQLite), recrée la table des produits de Gestopharm à partir de ton fichier Excel. Écris ensuite les requêtes : produits en rupture, valeur totale du stock, stock par catégorie. GROUP BY fait le même travail qu'un tableau croisé dynamique.",
          ok: "J'écris une requête avec WHERE, ORDER BY et GROUP BY sans aide.", mods: ["c1", "s1"] },
        { t: "SQL, relier les tables", ex: "Ajoute une table des mouvements (entrées et sorties) liée aux produits, puis calcule le stock restant avec un JOIN. Ajoute, modifie et supprime quelques lignes.",
          ok: "Je dessine 3 tables liées sur papier et j'écris le JOIN qui les rassemble.", mods: ["s1"] },
        { t: "PHP et le formulaire côté serveur", ex: "Sur ton ordinateur (avec Laragon ou XAMPP), fais une page PHP qui enregistre une vente dans la base et affiche la liste des ventes. Utilise des requêtes préparées, qui protègent contre l'injection SQL. Bilan du mois : 3 bugs cachés à trouver sans IA.",
          ok: "J'explique ce qui se passe entre le clic sur « Enregistrer » et la nouvelle ligne en base.", mods: ["p1", "p2"] }
      ] },
    { nom: "Mois 3, mars : Laravel et l'autonomie", but: "Fin mars, tu sais monter une petite application Laravel complète et présenter ton découpage d'un cahier des charges.",
      semaines: [
        { t: "Laravel, l'organisation du projet", leger: true, ex: "Crée un projet Laravel « mini-librairie » avec une page qui liste les articles. Repère le rôle de chaque dossier : routes, contrôleurs, vues Blade (le modèle MVC).",
          ok: "Pour une page donnée, je montre où se trouvent sa route, son contrôleur et sa vue.", mods: ["p3", "l1"] },
        { t: "Laravel et la base de données", ex: "Ajoute à la mini-librairie la création, la modification et la suppression d'articles, avec une migration, un modèle Eloquent et la validation des formulaires.",
          ok: "Je crée moi-même une migration et un formulaire validé.", mods: ["l2"] },
        { t: "Connexion, rôles et sécurité", ex: "Ajoute une connexion avec deux rôles, gérant et vendeur, où seul le gérant voit la valeur du stock. Mets ensuite le projet en ligne sur un hébergement de test.",
          ok: "J'explique comment un mot de passe est stocké et à quoi sert la protection CSRF d'un formulaire.", mods: ["l3"] },
        { t: "Projet de synthèse", ex: "Reprends le cahier des charges d'EduEnglish Corner. Découpe-le en écrans, en tables et en tâches, estime le temps de chaque tâche, puis fais relire ce découpage par un développeur confirmé. Bilan final : une séance « casser et réparer » sans IA sur la mini-librairie.",
          ok: "Je présente mon découpage et mon estimation à quelqu'un en 10 minutes, et je réponds à ses questions.", mods: ["l4"] }
      ] }
  ],
  verifier: [
    "Une case par semaine : coche-la seulement si tu l'as fait sans aide.",
    "Bilan de fin de mois (semaines 4, 8 et 12) : trouver 3 bugs cachés sans IA. Vise moins d'une heure au troisième bilan.",
    "Test d'explication : choisis un fichier d'un de tes projets et explique-le à voix haute. Là où tu bloques, tu sais ce qu'il faut revoir.",
    "Journal : une ligne par semaine dans un fichier notes.md de ton dépôt, « appris » et « bloqué ».",
    "Relecture : fin février et fin mars, montre ton code à un développeur confirmé et note ses remarques."
  ]
};
