/* Organisation du parcours en niveaux, et prérequis de chaque module.
   Chargé APRÈS tous les fichiers de modules (a.js ... e.js, n-*.js, enrich.js) et AVANT plan.js.
   - NIVEAUX : l'ordre d'affichage. Chaque notion est enseignée dans un module placé avant ceux qui s'en servent.
   - PRE : un module s'ouvre quand tous ses prérequis sont validés (leçons + quiz).
   Pour ajouter un module : écris-le dans un fichier n-*.js, ajoute son id dans NIVEAUX et ses prérequis dans PRE. */
(function () {
  const NIVEAUX = [
    { name: "Niveau 0 — Ton poste de travail", ico: "🧰", desc: "Les deux outils que tu utiliseras tous les jours : l'éditeur et le terminal.", mods: ["o1", "o2"] },
    { name: "Niveau 1 — Les bases indispensables", ico: "🌱", desc: "Comprendre la machine et le réseau, enregistrer ton travail avec Git, penser comme un programme, et apprendre avec l'IA sans copier.", mods: ["a1", "a2", "a3", "o4"] },
    { name: "Niveau 2 — Le web côté navigateur", ico: "🎨", desc: "HTML, CSS et JavaScript, les outils du navigateur, puis de vraies petites applications.", mods: ["b1", "b2", "b3", "o3", "j1"] },
    { name: "Niveau 3 — Le serveur avec PHP et MySQL", ico: "🐘", desc: "Ton serveur local, le langage PHP, les bases de données et le trajet complet d'une donnée.", mods: ["x1", "p1", "c1", "s1", "p2", "p3"] },
    { name: "Niveau 4 — Laravel, le framework PHP", ico: "🧱", desc: "Construire une application complète et professionnelle : fil rouge Gestopharm.", mods: ["l1", "l2", "l3", "l4"] },
    { name: "Niveau 5 — JavaScript moderne, côté outils et serveur", ico: "🟩", desc: "Node, npm, les API en JavaScript, TypeScript et Tailwind.", mods: ["b4", "n1", "c2", "n2", "t1", "w1"] },
    { name: "Niveau 6 — React et les back-ends tout prêts", ico: "⚛️", desc: "Des interfaces modernes reliées à tes API, et Supabase pour aller vite.", mods: ["b5", "r1", "r2", "sb1"] },
    { name: "Niveau 7 — Sécurité et données avancées", ico: "🛡️", desc: "Approfondir l'authentification, la sécurité complète et les autres façons de stocker les données.", mods: ["c3", "c5", "c4"] },
    { name: "Niveau 8 — Élargir : autres frameworks et langages", ico: "🧭", desc: "Une fois une pile maîtrisée : Vue, Angular, Python, Django, WordPress et le panorama des langages.", mods: ["v1", "g1", "a4", "d2", "dj1", "wp1", "d3"] },
    { name: "Niveau 9 — Applications mobiles", ico: "📱", desc: "Concevoir pour le téléphone, puis React Native et Flutter en pratique.", mods: ["d1", "rn1", "fl1"] },
    { name: "Niveau 10 — Ingénierie professionnelle", ico: "🏗️", desc: "Tests, travail en équipe, serveurs, mise en ligne, performance et design.", mods: ["e1", "e2", "e3", "dep1", "e5", "e6"] },
    { name: "Niveau 11 — Expert et carrière", ico: "🎓", desc: "Architecture, IA dans les applications, projets de synthèse et portfolio.", mods: ["e4", "e7", "e8"] }
  ];

  const PRE = {
    o1: [], o2: [],
    a1: [], a2: ["o2"], a3: [], o4: ["a2"],
    b1: ["o1"], b2: ["b1"], b3: ["b2", "a3"], o3: ["b3"], j1: ["o3"],
    x1: ["o2", "a1"], p1: ["x1", "b1", "a3"], c1: ["a3"], s1: ["c1", "x1"], p2: ["p1", "s1"], p3: ["p2"],
    l1: ["p3"], l2: ["l1", "s1"], l3: ["l2"], l4: ["l3"],
    b4: ["j1", "o2"], n1: ["b4"], c2: ["n1", "a1"], n2: ["c2", "s1"], t1: ["n1"], w1: ["b4", "b2"],
    b5: ["j1", "b4"], r1: ["b5", "t1"], r2: ["r1", "n2"], sb1: ["r2", "s1"],
    c3: ["l3"], c5: ["c3", "p2"], c4: ["s1", "n2"],
    v1: ["r1"], g1: ["t1", "r1", "n2"], a4: ["a3"], d2: ["a4", "s1"], dj1: ["a4", "s1", "p3"], wp1: ["p1", "x1"], d3: ["a4", "p1", "b3"],
    d1: ["r2"], rn1: ["d1", "r2"], fl1: ["d1", "p3"],
    e1: ["l4", "n2"], e2: ["a2"], e3: ["o2", "a2"], dep1: ["e3", "l4", "r1"], e5: ["dep1"], e6: ["b2"],
    e4: ["e1", "c4"], e7: ["o4", "n2"], e8: ["l4", "r2"]
  };

  const parId = {};
  (window.PHASES || []).forEach(p => p.mods.forEach(m => { parId[m.id] = m; }));
  (window.XMODS || []).forEach(m => { parId[m.id] = m; });

  const places = new Set();
  const phases = NIVEAUX.map(n => ({
    name: n.name, ico: n.ico, desc: n.desc,
    mods: n.mods.filter(id => parId[id]).map(id => { places.add(id); const m = parId[id]; m.pre = PRE[id] || []; return m; })
  }));
  const restants = Object.keys(parId).filter(id => !places.has(id));
  if (restants.length) phases.push({ name: "Autres modules", ico: "📦", desc: "Modules pas encore classés dans un niveau.", mods: restants.map(id => { const m = parId[id]; m.pre = PRE[id] || []; return m; }) });

  window.PHASES = phases;
  window.PRE = PRE;
})();
