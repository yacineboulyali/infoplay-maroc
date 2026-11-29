// Simulations pas à pas — D3 Évaluation, D4 Remédiation, M1 à M4 (programme du tronc commun).
const st = (c, s, reset) => ({ c, s, ...(reset ? { reset: true } : {}) });
const OK = '#1f8a4c'; const KO = '#c8431a'; const GOLD = '#d99a00'; const BLUE = '#2b3fc4'; const TEAL = '#0a7467'; const PUR = '#6d3aa8';

export default {
  // ===================== D3 =====================
  'D3:Évaluer, en trois temps': { steps: [
    st('Recueillir : des traces de l’apprentissage (productions, observations, réponses).', [
      { k: 'icon', x: 16, y: 50, e: '📥', l: 'Recueillir', c: BLUE }], true),
    st('Juger : comparer ces traces à des critères et indicateurs.', [
      { k: 'arrow', x1: 24, y1: 50, x2: 40, y2: 50 }, { k: 'icon', x: 50, y: 50, e: '⚖️', l: 'Juger', c: GOLD }]),
    st('Décider : poursuivre, réguler, remédier ou certifier. Évaluer n’est pas seulement noter.', [
      { k: 'arrow', x1: 60, y1: 50, x2: 76, y2: 50 }, { k: 'icon', x: 86, y: 50, e: '🧭', l: 'Décider', c: OK, fx: 'pulse' }]),
  ] },

  'D3:Les fonctions dans le temps': { steps: [
    st('Avant l’apprentissage : diagnostique. Repérer prérequis et représentations.', [
      { k: 'bar', x: 50, y: 88, w: 86, v: 100, c: PUR, l: 'séquence' }, { k: 'chip', x: 12, y: 60, t: 'Diagnostique', c: BLUE }], true),
    st('Pendant : formative (réguler) ou formatrice (l’élève s’auto-évalue avec les critères).', [
      { k: 'chip', x: 40, y: 40, t: 'Formative', c: TEAL }, { k: 'chip', x: 40, y: 60, t: 'Formatrice', c: TEAL }]),
    st('Après : sommative, le bilan des acquis.', [
      { k: 'chip', x: 68, y: 60, t: 'Sommative', c: GOLD }]),
    st('En fin de cycle : certificative, une validation officielle. C’est l’usage des résultats qui fixe la fonction.', [
      { k: 'chip', x: 90, y: 40, t: 'Certificative', c: OK, fx: 'pulse' }]),
  ] },

  'D3:Évaluation normative ou critériée ?': { steps: [
    st('Normative : on classe les copies les unes par rapport aux autres. Ali est « 3e sur 30 ».', [
      { k: 'box', x: 20, y: 30, w: 16, t: '1er', c: GOLD }, { k: 'box', x: 20, y: 50, w: 16, t: '2e', c: GOLD }, { k: 'box', x: 20, y: 70, w: 16, t: '3e', c: BLUE, fx: 'pulse' },
      { k: 'chip', x: 20, y: 90, t: 'Normative', c: GOLD }], true),
    st('Critériée : on compare la production à des critères fixés à l’avance. Ali maîtrise 3 critères sur 4.', [
      { k: 'box', x: 72, y: 26, w: 34, t: 'Critère 1 ✓', c: OK }, { k: 'box', x: 72, y: 42, w: 34, t: 'Critère 2 ✓', c: OK },
      { k: 'box', x: 72, y: 58, w: 34, t: 'Critère 3 ✓', c: OK }, { k: 'box', x: 72, y: 74, w: 34, t: 'Critère 4 ✗', c: KO },
      { k: 'chip', x: 72, y: 90, t: 'Critériée (APC)', c: OK }]),
  ] },

  'D3:Critère et indicateurs': { steps: [
    st('Le critère : une qualité générale attendue, « mise en forme respectée ».', [
      { k: 'box', x: 50, y: 14, w: 52, t: 'Critère : mise en forme', c: BLUE }], true),
    st('Les indicateurs : ce qu’on voit concrètement sur la copie.', [
      { k: 'arrow', x1: 44, y1: 22, x2: 22, y2: 44 }, { k: 'arrow', x1: 50, y1: 22, x2: 50, y2: 44 }, { k: 'arrow', x1: 56, y1: 22, x2: 78, y2: 44 },
      { k: 'box', x: 22, y: 56, w: 26, t: 'Titre centré', c: TEAL }, { k: 'box', x: 50, y: 56, w: 26, t: 'Gras, taille 16', c: TEAL }, { k: 'box', x: 78, y: 56, w: 26, t: 'Justifié', c: TEAL }]),
    st('On coche chaque indicateur : le jugement devient explicite et vérifiable.', [
      { k: 'chip', x: 22, y: 80, t: '✓', c: OK }, { k: 'chip', x: 50, y: 80, t: '✓', c: OK }, { k: 'chip', x: 78, y: 80, t: '✗', c: KO }]),
  ] },

  'D3:Grilles, barèmes et rubriques': { steps: [
    st('Rubrique analytique : chaque critère est jugé séparément, avec ses niveaux.', [
      { k: 'box', x: 24, y: 24, w: 40, t: 'Exactitude : 3/4', c: BLUE }, { k: 'box', x: 24, y: 42, w: 40, t: 'Présentation : 2/4', c: BLUE },
      { k: 'box', x: 24, y: 60, w: 40, t: 'Autonomie : 4/4', c: BLUE }, { k: 'chip', x: 24, y: 82, t: 'Analytique : précise', c: BLUE }], true),
    st('Rubrique holistique : un seul jugement global, plus rapide mais moins précis.', [
      { k: 'box', x: 76, y: 42, w: 34, t: 'Niveau global : B', c: GOLD }, { k: 'chip', x: 76, y: 82, t: 'Holistique : rapide', c: GOLD }]),
    st('Dans les deux cas, la grille rend le jugement plus transparent et plus cohérent entre correcteurs.', [
      { k: 'chip', x: 50, y: 10, t: 'Transparence ✓', c: OK, fx: 'pulse' }]),
  ] },

  'D3:Choisir l’outil d’évaluation': { steps: [
    st('Je veux vérifier des connaissances sur beaucoup de contenus : le QCM.', [
      { k: 'box', x: 22, y: 26, w: 32, t: '☑️ QCM', sub: 'connaissances', c: BLUE }], true),
    st('Je veux une justification approfondie : la question ouverte.', [
      { k: 'box', x: 78, y: 26, w: 32, t: '✍️ Question ouverte', sub: 'justifier', c: TEAL }]),
    st('Je veux voir une démarche et l’autonomie : l’observation structurée avec une grille.', [
      { k: 'box', x: 22, y: 72, w: 32, t: '👀 Observation', sub: 'démarche', c: GOLD }]),
    st('Je veux voir la progression dans le temps : le portfolio.', [
      { k: 'box', x: 78, y: 72, w: 32, t: '📂 Portfolio', sub: 'progression', c: OK }]),
  ] },

  'D3:Tâche complexe et évaluation authentique': { steps: [
    st('Une situation nouvelle : « préparer le budget de la sortie scolaire » avec des données jamais vues.', [
      { k: 'box', x: 50, y: 14, w: 64, t: 'Budget de la sortie scolaire', c: BLUE }], true),
    st('L’élève choisit lui-même ses ressources : formules, mise en forme, graphique.', [
      { k: 'char', who: 'student', x: 22, y: 60, c: TEAL, mood: 'think' },
      { k: 'chip', x: 55, y: 44, t: '=SOMME', c: TEAL }, { k: 'chip', x: 55, y: 60, t: 'mise en forme', c: TEAL }, { k: 'chip', x: 55, y: 76, t: 'graphique', c: TEAL }]),
    st('Il produit un résultat proche d’un usage réel, évalué avec une grille aux critères connus.', [
      { k: 'box', x: 84, y: 60, w: 26, t: 'Budget ✓', sub: 'grille', c: OK, fx: 'glow' }, { k: 'char', who: 'student', x: 22, y: 60, c: TEAL, mood: 'happy' }]),
  ] },

  'D3:Validité et fiabilité': { steps: [
    st('Validité : l’épreuve vise-t-elle la bonne cible ? Un QCM de définitions pour évaluer « créer un tableau » rate la cible.', [
      { k: 'icon', x: 25, y: 46, e: '🎯', l: 'créer un tableau', c: BLUE }, { k: 'arrow', x1: 60, y1: 20, x2: 36, y2: 30, c: KO, dash: true },
      { k: 'chip', x: 25, y: 84, t: 'Non valide', c: KO }], true),
    st('Fiabilité : les résultats sont-ils stables ? Même copie, deux correcteurs : 17 et 8.', [
      { k: 'char', who: 'teacher', x: 62, y: 58, l: '17/20' }, { k: 'char', who: 'teacher', x: 84, y: 58, skin: 1, c: TEAL, l: '8/20' },
      { k: 'chip', x: 73, y: 86, t: 'Non fiable', c: KO }]),
    st('Les deux sont indépendantes : une épreuve peut être fiable (stable) sans être valide (elle mesure autre chose).', [
      { k: 'box', x: 50, y: 14, w: 62, t: 'Fiable ≠ valide', c: PUR, fx: 'glow' }]),
  ] },

  'D3:Les biais de notation': { steps: [
    st('Deux copies au raisonnement identique.', [
      { k: 'box', x: 28, y: 40, w: 26, t: '📄 A', sub: 'belle écriture', c: BLUE }, { k: 'box', x: 72, y: 40, w: 26, t: '📄 B', sub: 'écriture brouillonne', c: BLUE }], true),
    st('Effet de halo : la belle présentation fait monter la note du raisonnement.', [
      { k: 'chip', x: 28, y: 70, t: '16/20 (halo)', c: GOLD, fx: 'pulse' }]),
    st('Effet Horn (inverse) : un défaut visible fait baisser toute la note.', [
      { k: 'chip', x: 72, y: 70, t: '9/20 (Horn)', c: KO, fx: 'shake' }]),
    st('Parade : grille de critères, correction anonyme et critère par critère.', [
      { k: 'box', x: 50, y: 90, w: 56, t: 'Grille + anonymat', c: OK, fx: 'glow' }]),
  ] },

  'D3:Un feedback qui fait progresser': { steps: [
    st('Où vais-je ? Rappeler le but : « l’algorithme doit afficher admis dès 10 ».', [
      { k: 'char', who: 'teacher', x: 18, y: 58 }, { k: 'box', x: 60, y: 18, w: 46, t: 'But : admis dès 10', c: BLUE }], true),
    st('Où en suis-je ? Dire précisément ce qui est réussi et ce qui ne l’est pas.', [
      { k: 'chip', x: 60, y: 42, t: '✓ structure correcte', c: OK }, { k: 'chip', x: 60, y: 56, t: '✗ cas 10 faux', c: KO }]),
    st('Et après ? Une piste concrète : « teste la moyenne égale à 10 ». C’est le feedforward.', [
      { k: 'box', x: 60, y: 80, w: 46, t: 'Teste moy = 10', c: OK, fx: 'glow' }, { k: 'char', who: 'student', x: 92, y: 60, c: TEAL, mood: 'happy' }]),
  ] },

  // ===================== D4 =====================
  'D4:La boucle de remédiation': { steps: [
    st('Évaluer : recueillir des traces.', [
      { k: 'icon', x: 50, y: 12, e: '📥', l: 'Évaluer', c: BLUE }], true),
    st('Identifier l’erreur précise, puis diagnostiquer sa cause.', [
      { k: 'arrow', x1: 58, y1: 18, x2: 78, y2: 34 }, { k: 'icon', x: 84, y: 42, e: '🔎', l: 'Identifier', c: TEAL },
      { k: 'arrow', x1: 82, y1: 52, x2: 72, y2: 72 }, { k: 'icon', x: 66, y: 82, e: '🩺', l: 'Diagnostiquer', c: GOLD }]),
    st('Remédier avec une autre entrée que le cours initial.', [
      { k: 'arrow', x1: 58, y1: 84, x2: 40, y2: 84 }, { k: 'icon', x: 32, y: 82, e: '🧩', l: 'Remédier', c: PUR }]),
    st('Réévaluer sur une situation nouvelle : la boucle se referme.', [
      { k: 'arrow', x1: 26, y1: 72, x2: 18, y2: 52 }, { k: 'icon', x: 16, y: 42, e: '✅', l: 'Réévaluer', c: OK, fx: 'pulse' },
      { k: 'arrow', x1: 22, y1: 34, x2: 42, y2: 18, c: OK, dash: true }]),
  ] },

  'D4:L’erreur, un outil pour enseigner': { steps: [
    st('L’erreur observée : l’élève écrit 1101 1101 pour 1313.', [
      { k: 'box', x: 16, y: 40, w: 26, t: '1101 1101', sub: 'erreur', c: KO }], true),
    st('Son raisonnement : il a codé « 13 » et « 13 » séparément. L’erreur a une logique.', [
      { k: 'arrow', x1: 30, y1: 40, x2: 40, y2: 40 }, { k: 'bub', x: 52, y: 22, w: 26, t: '13 | 13', think: true }]),
    st('L’obstacle : il applique au grand nombre une procédure valable pour les petits.', [
      { k: 'box', x: 52, y: 60, w: 30, t: 'Obstacle', sub: 'procédure surgénéralisée', c: GOLD }]),
    st('La remédiation fait évoluer ce raisonnement, au lieu de sanctionner l’erreur.', [
      { k: 'arrow', x1: 68, y1: 60, x2: 76, y2: 60 }, { k: 'box', x: 86, y: 60, w: 24, t: 'Remédiation', c: OK, fx: 'glow' }]),
  ] },

  'D4:Quatre familles d’obstacles': { steps: [
    st('Épistémologique : un ancien savoir résiste. Le « = » des maths gêne le « ← » de l’affectation.', [
      { k: 'box', x: 25, y: 22, w: 40, t: '🧩 Épistémologique', sub: 'x = x + 1 ?!', c: BLUE }], true),
    st('Didactique : créé par l’enseignement. L’analogie des verres fait croire que A se vide après B ← A.', [
      { k: 'box', x: 75, y: 22, w: 40, t: '👩‍🏫 Didactique', sub: 'analogie trompeuse', c: TEAL }]),
    st('Ontogénétique : lié au développement et au niveau d’abstraction de l’élève.', [
      { k: 'box', x: 25, y: 72, w: 40, t: '🌱 Ontogénétique', sub: 'abstraction', c: GOLD }]),
    st('Psychologique : la peur de l’erreur ou « je suis nul en maths » bloque l’élève.', [
      { k: 'box', x: 75, y: 72, w: 40, t: '💭 Psychologique', sub: 'peur, croyance', c: KO, fx: 'shake' }]),
  ] },

  'D4:Choisir le bon niveau d’intervention': { steps: [
    st('Qui est concerné ? Une erreur partagée par la majorité : remédiation collective.', [
      { k: 'char', who: 'student', x: 12, y: 58, c: KO, mood: 'sad' }, { k: 'char', who: 'student', x: 24, y: 58, c: KO, mood: 'sad', skin: 1 }, { k: 'char', who: 'student', x: 36, y: 58, c: KO, mood: 'sad', skin: 2 },
      { k: 'chip', x: 24, y: 88, t: 'majorité → collective', c: BLUE }], true),
    st('Une partie de la classe : groupe de besoin temporaire. Un élève : aide individuelle.', [
      { k: 'char', who: 'student', x: 64, y: 58, c: GOLD }, { k: 'char', who: 'student', x: 76, y: 58, c: GOLD, skin: 1 },
      { k: 'char', who: 'student', x: 92, y: 58, c: TEAL, skin: 2 }, { k: 'chip', x: 70, y: 88, t: 'groupe de besoin', c: GOLD }, { k: 'chip', x: 92, y: 28, t: 'aide', c: TEAL }]),
    st('Quand intervenir ? Erreur bloquante : tout de suite. Erreurs variées à analyser : remédiation différée.', [
      { k: 'chip', x: 50, y: 12, t: 'bloquante → immédiate • variées → différée', c: PUR }]),
  ] },

  'D4:Des aides qui rendent autonome': { steps: [
    st('Étapes graduées : on découpe la tâche. L’aide est encore forte.', [
      { k: 'bar', x: 30, y: 22, w: 40, v: 80, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 42, w: 40, v: 20, c: OK, l: 'Autonomie' }], true),
    st('Fiche méthode : elle guide les étapes sans donner la réponse.', [
      { k: 'bar', x: 30, y: 22, w: 40, v: 55, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 42, w: 40, v: 45, c: OK, l: 'Autonomie' }], true),
    st('Checklist : l’élève vérifie lui-même son travail.', [
      { k: 'bar', x: 30, y: 22, w: 40, v: 30, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 42, w: 40, v: 70, c: OK, l: 'Autonomie' }], true),
    st('Autorégulation : il repère et corrige seul ses erreurs. La remédiation a réussi.', [
      { k: 'bar', x: 30, y: 22, w: 40, v: 10, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 42, w: 40, v: 92, c: OK, l: 'Autonomie' },
      { k: 'char', who: 'student', x: 78, y: 56, c: TEAL, mood: 'happy', l: 'autonome' }], true),
  ] },

  'D4:Les stratégies de remédiation': { steps: [
    st('Comparaison : mettre côte à côte une solution juste et une solution erronée.', [
      { k: 'box', x: 22, y: 26, w: 34, t: '⚖️ Comparaison', sub: 'juste vs erronée', c: BLUE }], true),
    st('Contre-exemple : un cas où la solution échoue révèle sa limite.', [
      { k: 'box', x: 78, y: 26, w: 34, t: '🚫 Contre-exemple', sub: 'la limite apparaît', c: KO }]),
    st('Verbalisation : l’élève commente son algorithme ligne par ligne et repère son incohérence.', [
      { k: 'box', x: 22, y: 72, w: 34, t: '🗣️ Verbalisation', sub: 'expliquer à voix haute', c: TEAL }]),
    st('Décomposition : un problème imbriqué devient une suite de sous-problèmes simples.', [
      { k: 'box', x: 78, y: 72, w: 34, t: '🧩 Décomposition', sub: 'sous-problèmes', c: OK }]),
  ] },

  'D4:Le cas =B2+C2+D2/3': { steps: [
    st('Constat : avec 12, 14 et 15, la moyenne affichée est 31, pas 13,7.', [
      { k: 'box', x: 50, y: 16, w: 46, t: '=B2+C2+D2/3 → 31', c: KO, fx: 'shake' }], true),
    st('Analyse : la division passe avant l’addition. Seul D2 est divisé par 3.', [
      { k: 'chip', x: 30, y: 40, t: '12 + 14 + (15/3)', c: GOLD }, { k: 'chip', x: 72, y: 40, t: '= 31', c: KO }]),
    st('Origine : la priorité des opérations n’est pas maîtrisée. Remédiation : tester et comparer avec des parenthèses.', [
      { k: 'box', x: 50, y: 64, w: 50, t: '=(B2+C2+D2)/3 → 13,7', c: OK, in: 'up' }]),
    st('Vérification : construire seul une nouvelle moyenne, pondérée cette fois.', [
      { k: 'chip', x: 50, y: 88, t: 'nouvelle tâche ✓', c: OK, fx: 'pulse' }]),
  ] },

  'D4:Représentations erronées : trois cas': { steps: [
    st('Faire émerger : « écrivez 1313 en binaire ». Un élève écrit 1101 1101.', [
      { k: 'char', who: 'student', x: 18, y: 58, c: TEAL }, { k: 'box', x: 50, y: 22, w: 30, t: '1101 1101', c: KO }], true),
    st('Son raisonnement : il code « 13 » et « 13 » séparément.', [
      { k: 'bub', x: 22, y: 22, w: 24, t: '13 | 13', think: true }]),
    st('Contre-exemple : on reconvertit 1101 1101 en décimal… on obtient 221, pas 1313. Déstabilisation !', [
      { k: 'arrow', x1: 50, y1: 32, x2: 50, y2: 46, c: KO }, { k: 'box', x: 50, y: 56, w: 22, t: '221 ≠ 1313', c: KO, fx: 'shake' },
      { k: 'char', who: 'student', x: 18, y: 58, c: TEAL, mood: 'think' }]),
    st('Nouvelle méthode : divisions successives par 2. 1313 = 10100100001.', [
      { k: 'box', x: 78, y: 82, w: 38, t: '10100100001', sub: 'divisions par 2', c: OK, fx: 'glow' }, { k: 'char', who: 'student', x: 18, y: 58, c: TEAL, mood: 'happy' }]),
  ] },

  // ===================== M1 =====================
  'M1:Le schéma qui structure tout': { steps: [
    st('À la caisse du supermarché : les prix sont lus par le code-barres. Ce sont les données d’entrée.', [
      { k: 'icon', x: 16, y: 46, e: '🏷️', l: 'Entrée', c: BLUE }], true),
    st('Le processeur calcule le total, automatiquement. C’est le traitement.', [
      { k: 'arrow', x1: 24, y1: 46, x2: 40, y2: 46 }, { k: 'icon', x: 50, y: 46, e: '⚙️', l: 'Traitement', c: GOLD, fx: 'spin' }]),
    st('Le ticket imprimé : le résultat. Le mot-clé didactique est « automatique ».', [
      { k: 'arrow', x1: 60, y1: 46, x2: 76, y2: 46 }, { k: 'icon', x: 86, y: 46, e: '🧾', l: 'Résultat', c: OK, fx: 'pulse' },
      { k: 'chip', x: 50, y: 84, t: 'traitement AUTOMATIQUE', c: PUR }]),
  ] },

  'M1:Classer les composants': { steps: [
    st('L’unité centrale traite : processeur, RAM, ROM.', [
      { k: 'box', x: 50, y: 50, w: 28, t: 'Unité centrale', sub: 'processeur, RAM', c: GOLD }], true),
    st('Entrée : l’information va vers l’ordinateur (clavier, souris).', [
      { k: 'icon', x: 14, y: 50, e: '⌨️', l: 'Entrée', c: BLUE }, { k: 'arrow', x1: 22, y1: 50, x2: 34, y2: 50, c: BLUE }]),
    st('Sortie : l’information va vers l’utilisateur (écran, imprimante).', [
      { k: 'arrow', x1: 66, y1: 50, x2: 78, y2: 50, c: OK }, { k: 'icon', x: 86, y: 50, e: '🖨️', l: 'Sortie', c: OK }]),
    st('Stockage (disque, clé USB) et périphériques d’entrée-sortie : l’écran tactile affiche ET capte le toucher.', [
      { k: 'icon', x: 50, y: 86, e: '💾', l: 'Stockage', c: PUR }, { k: 'arrow', x1: 50, y1: 66, x2: 50, y2: 76, c: PUR },
      { k: 'icon', x: 50, y: 14, e: '📱', l: 'Entrée + sortie', c: TEAL }, { k: 'arrow', x1: 50, y1: 24, x2: 50, y2: 36, c: TEAL }]),
  ] },

  'M1:RAM ou disque ?': { steps: [
    st('Un élève tape son exposé : le travail en cours est dans la RAM, rapide.', [
      { k: 'char', who: 'student', x: 16, y: 58, c: TEAL, mood: 'happy' }, { k: 'box', x: 50, y: 30, w: 26, t: 'RAM', sub: 'exposé en cours', c: GOLD }], true),
    st('Coupure de courant ! La RAM est volatile : le travail non enregistré disparaît.', [
      { k: 'icon', x: 82, y: 22, e: '⚡', c: KO, fx: 'shake' }, { k: 'box', x: 50, y: 30, w: 26, t: 'RAM', sub: 'vide', c: KO },
      { k: 'char', who: 'student', x: 16, y: 58, c: TEAL, mood: 'sad' }], true),
    st('Enregistré sur le disque, le fichier est permanent : il est toujours là au redémarrage.', [
      { k: 'box', x: 50, y: 70, w: 30, t: 'Disque / SSD', sub: 'exposé.docx ✓', c: OK, fx: 'glow' }, { k: 'char', who: 'student', x: 16, y: 58, c: TEAL, mood: 'happy' }]),
  ] },

  'M1:La progression annuelle': { steps: [
    st('M1 ouvre l’année (8 h) et installe le vocabulaire.', [
      { k: 'bar', x: 40, y: 18, w: 56, v: 36, c: BLUE, l: 'M1 Généralités · 8 h' }], true),
    st('M2 logiciels, le plus long (22 h).', [
      { k: 'bar', x: 40, y: 38, w: 56, v: 100, c: TEAL, l: 'M2 Logiciels · 22 h' }]),
    st('M3 algorithmique (16 h), puis M4 réseaux et Internet (14 h). Total : 60 h + 8 h d’évaluation.', [
      { k: 'bar', x: 40, y: 58, w: 56, v: 73, c: GOLD, l: 'M3 Algorithmique · 16 h' }, { k: 'bar', x: 40, y: 78, w: 56, v: 64, c: PUR, l: 'M4 Réseaux · 14 h' }]),
  ] },

  // ===================== M2 =====================
  'M2:Trois parties, 22 heures': { steps: [
    st('Système d’exploitation : 6 h (fichiers, dossiers, arborescence).', [
      { k: 'bar', x: 45, y: 24, w: 60, v: 60, c: BLUE, l: 'Système d’exploitation · 6 h' }], true),
    st('Traitement de texte : 10 h, la plus grande part.', [
      { k: 'bar', x: 45, y: 48, w: 60, v: 100, c: TEAL, l: 'Traitement de texte · 10 h' }]),
    st('Tableur : 6 h. Chaque partie se travaille par une production qui a du sens.', [
      { k: 'bar', x: 45, y: 72, w: 60, v: 60, c: GOLD, l: 'Tableur · 6 h' }]),
  ] },

  'M2:Produit ou procédure ?': { steps: [
    st('À l’écran, le titre semble bien centré. Le produit paraît correct.', [
      { k: 'box', x: 50, y: 30, w: 60, t: 'Rapport de stage', c: BLUE }], true),
    st('On affiche les marques de mise en forme (¶) : des espaces ! La procédure est fragile.', [
      { k: 'box', x: 50, y: 30, w: 60, t: '·········Rapport de stage', c: KO, fx: 'shake' }], true),
    st('Procédure adaptée : l’outil d’alignement centré. Le titre reste centré même si le texte change.', [
      { k: 'box', x: 50, y: 30, w: 60, t: 'Rapport de stage', c: OK }, { k: 'chip', x: 50, y: 62, t: '≡ Centrer', c: OK, fx: 'pulse' },
      { k: 'chip', x: 50, y: 86, t: 'On évalue le produit ET la procédure', c: PUR }], true),
  ] },

  'M2:Copier ou déplacer ?': { steps: [
    st('Un fichier dans le dossier A.', [
      { k: 'box', x: 22, y: 30, w: 26, t: '📁 A', c: BLUE }, { k: 'box', x: 78, y: 30, w: 26, t: '📁 B', c: BLUE },
      { k: 'icon', x: 22, y: 60, e: '📄', l: 'exposé' }], true),
    st('Copier : un deuxième exemplaire apparaît dans B. Il y en a maintenant deux.', [
      { k: 'arrow', x1: 30, y1: 60, x2: 68, y2: 60, c: OK }, { k: 'icon', x: 78, y: 60, e: '📄', l: 'exposé', c: OK },
      { k: 'chip', x: 50, y: 86, t: 'Copier = 2 exemplaires', c: OK }]),
    st('Déplacer : le fichier quitte A et arrive dans B. Un seul exemplaire.', [
      { k: 'box', x: 22, y: 30, w: 26, t: '📁 A', c: BLUE }, { k: 'box', x: 78, y: 30, w: 26, t: '📁 B', c: BLUE },
      { k: 'icon', x: 22, y: 60, e: '📄', o: 0.2 }, { k: 'arrow', x1: 30, y1: 60, x2: 68, y2: 60, c: GOLD },
      { k: 'icon', x: 78, y: 60, e: '📄', l: 'exposé', c: GOLD }, { k: 'chip', x: 50, y: 86, t: 'Déplacer = 1 exemplaire', c: GOLD }], true),
  ] },

  'M2:La logique du tableur': { steps: [
    st('Les données : trois notes en B2, C2, D2.', [
      { k: 'box', x: 18, y: 24, w: 14, t: '12', sub: 'B2', c: BLUE }, { k: 'box', x: 34, y: 24, w: 14, t: '14', sub: 'C2', c: BLUE }, { k: 'box', x: 50, y: 24, w: 14, t: '15', sub: 'D2', c: BLUE }], true),
    st('La formule =(B2+C2+D2)/3 calcule la moyenne. Les parenthèses comptent.', [
      { k: 'arrow', x1: 58, y1: 24, x2: 70, y2: 24 }, { k: 'box', x: 82, y: 24, w: 22, t: '13,7', sub: '=(B2+C2+D2)/3', c: OK }]),
    st('Recopiée vers le bas, la formule s’adapte ligne par ligne (références relatives). Une cellule fixe exige $B$1.', [
      { k: 'chip', x: 82, y: 50, t: 'ligne 3 → B3, C3, D3', c: TEAL }, { k: 'chip', x: 82, y: 64, t: 'taux fixe → $B$1', c: PUR }]),
    st('On change une note : la moyenne se recalcule seule. C’est tout l’intérêt du calcul automatique.', [
      { k: 'box', x: 50, y: 24, w: 14, t: '18', sub: 'D2', c: GOLD, fx: 'pulse' }, { k: 'box', x: 82, y: 24, w: 22, t: '14,7', sub: 'mise à jour', c: OK, fx: 'glow' }]),
  ] },

  // ===================== M3 =====================
  'M3:Le module en trois parties': { steps: [
    st('Notion d’algorithme : 4 h. On part de problèmes concrets.', [
      { k: 'bar', x: 45, y: 24, w: 60, v: 66, c: BLUE, l: 'Notion d’algorithme · 4 h' }], true),
    st('Structures de contrôle : 6 h. Séquentielle et sélective seulement (pas de boucles au TC).', [
      { k: 'bar', x: 45, y: 48, w: 60, v: 100, c: TEAL, l: 'Structures de contrôle · 6 h' }]),
    st('Langages de programmation : 6 h. On transcrit des algorithmes déjà compris.', [
      { k: 'bar', x: 45, y: 72, w: 60, v: 100, c: GOLD, l: 'Langages · 6 h' }]),
  ] },

  'M3:L’affectation n’est pas une égalité': { steps: [
    st('La variable x est une case mémoire. Elle contient 5.', [
      { k: 'box', x: 30, y: 40, w: 20, t: '5', sub: 'x', c: BLUE }], true),
    st('x ← x + 1 : on calcule d’abord la partie droite avec la valeur actuelle : 5 + 1 = 6.', [
      { k: 'chip', x: 70, y: 24, t: 'x ← x + 1', c: PUR }, { k: 'box', x: 70, y: 46, w: 22, t: '5 + 1 = 6', c: GOLD }]),
    st('Puis on range le résultat dans la case de gauche : x vaut maintenant 6. L’ancienne valeur est remplacée.', [
      { k: 'arrow', x1: 60, y1: 46, x2: 40, y2: 42, c: OK }, { k: 'box', x: 30, y: 40, w: 20, t: '6', sub: 'x', c: OK, fx: 'pulse' }]),
    st('En maths, x = x + 1 est impossible. En algorithmique, ← est une action, pas une égalité.', [
      { k: 'chip', x: 50, y: 82, t: '= (égalité) ≠ ← (affectation)', c: KO }]),
  ] },

  'M3:La structure sélective': { steps: [
    st('On lit la moyenne d’un élève : 12.', [
      { k: 'box', x: 50, y: 14, w: 28, t: 'moy ← 12', c: BLUE }], true),
    st('La condition « moy ≥ 10 » est évaluée : vrai ou faux ?', [
      { k: 'arrow', x1: 50, y1: 22, x2: 50, y2: 34 }, { k: 'box', x: 50, y: 42, w: 28, t: 'moy ≥ 10 ?', c: GOLD, fx: 'pulse' }]),
    st('Vrai : on suit la branche « alors » et on affiche « Admis ».', [
      { k: 'arrow', x1: 42, y1: 50, x2: 24, y2: 68, c: OK, l: 'vrai' }, { k: 'box', x: 22, y: 80, w: 26, t: 'Admis', c: OK, fx: 'glow' }]),
    st('Avec 8, on suivrait la branche « sinon » : « Non admis ». Il faut tester les deux chemins.', [
      { k: 'arrow', x1: 58, y1: 50, x2: 76, y2: 68, c: KO, l: 'faux' }, { k: 'box', x: 78, y: 80, w: 28, t: 'Non admis', c: KO }]),
  ] },

  'M3:Le jeu de tests aux seuils': { steps: [
    st('Remise à partir de 200 DH et de 500 DH. Où se cachent les erreurs ?', [
      { k: 'bar', x: 50, y: 50, w: 86, v: 100, c: TEAL, l: '0 ———— 200 ———— 500 ———— DH' }], true),
    st('Tester loin des seuils (100, 300, 900) ne révèle rien : les erreurs < ou ≤ passent inaperçues.', [
      { k: 'chip', x: 16, y: 24, t: '100', c: GOLD }, { k: 'chip', x: 44, y: 24, t: '300', c: GOLD }, { k: 'chip', x: 86, y: 24, t: '900', c: GOLD }]),
    st('On teste juste avant et pile sur chaque seuil : 199, 200, 499, 500.', [
      { k: 'chip', x: 33, y: 78, t: '199', c: KO, d: 0 }, { k: 'chip', x: 40, y: 78, t: '200', c: OK, d: 200 },
      { k: 'chip', x: 64, y: 78, t: '499', c: KO, d: 400 }, { k: 'chip', x: 71, y: 78, t: '500', c: OK, d: 600 }]),
    st('Si 200 ne déclenche pas la remise, la condition est « > » au lieu de « ≥ ». Le test aux seuils l’a révélé.', [
      { k: 'box', x: 50, y: 92, w: 50, t: '> au lieu de ≥ détecté', c: OK, fx: 'glow' }]),
  ] },

  'M3:La pensée informatique': { steps: [
    st('Décomposition : découper un gros problème (organiser une kermesse) en sous-problèmes.', [
      { k: 'box', x: 22, y: 24, w: 34, t: '✂️ Décomposition', c: BLUE }], true),
    st('Reconnaissance de motifs : repérer ce qui se répète (chaque stand suit le même schéma).', [
      { k: 'box', x: 78, y: 24, w: 34, t: '🔁 Motifs', c: TEAL }]),
    st('Abstraction : ignorer les détails inutiles pour garder l’essentiel.', [
      { k: 'box', x: 22, y: 72, w: 34, t: '🎯 Abstraction', c: GOLD }]),
    st('Algorithme : écrire la suite d’étapes qui résout le problème. Utile bien au-delà du code.', [
      { k: 'box', x: 78, y: 72, w: 34, t: '📋 Algorithme', c: OK, fx: 'glow' }]),
  ] },

  // ===================== M4 =====================
  'M4:Classer selon l’étendue': { steps: [
    st('PAN : quelques mètres, le téléphone et la montre connectée.', [
      { k: 'box', x: 50, y: 50, w: 18, t: 'PAN', sub: '📱⌚', c: PUR, in: 'grow' }], true),
    st('LAN : la salle informatique, l’établissement.', [
      { k: 'box', x: 50, y: 24, w: 36, t: 'LAN', sub: 'la salle', c: BLUE }]),
    st('MAN : une ville. WAN : un pays, le monde (Internet).', [
      { k: 'box', x: 20, y: 80, w: 28, t: 'MAN', sub: 'ville', c: TEAL }, { k: 'box', x: 80, y: 80, w: 28, t: 'WAN', sub: 'monde', c: GOLD }]),
    st('200 postes dans un même bâtiment ? Toujours un LAN : le critère est l’étendue, pas le nombre de machines.', [
      { k: 'chip', x: 50, y: 92, t: 'critère = étendue', c: OK, fx: 'pulse' }]),
  ] },

  'M4:La topologie en étoile': { steps: [
    st('Au centre, le commutateur. Chaque poste y est relié.', [
      { k: 'icon', x: 50, y: 50, e: '🔀', l: 'commutateur', c: BLUE },
      { k: 'icon', x: 18, y: 22, e: '🖥️' }, { k: 'icon', x: 82, y: 22, e: '🖥️' }, { k: 'icon', x: 18, y: 80, e: '🖥️' }, { k: 'icon', x: 82, y: 80, e: '🖥️' },
      { k: 'arrow', x1: 24, y1: 27, x2: 43, y2: 44 }, { k: 'arrow', x1: 76, y1: 27, x2: 57, y2: 44 },
      { k: 'arrow', x1: 24, y1: 75, x2: 43, y2: 56 }, { k: 'arrow', x1: 76, y1: 75, x2: 57, y2: 56 }], true),
    st('Un message passe d’un poste à l’autre en traversant le commutateur.', [
      { k: 'chip', x: 34, y: 34, t: '✉️', c: OK, fx: 'pulse' }]),
    st('Panne du commutateur : plus rien ne passe, tout le réseau s’arrête. C’est le point faible de l’étoile.', [
      { k: 'icon', x: 50, y: 50, e: '🔀', l: 'en panne', c: KO, fx: 'shake' },
      { k: 'icon', x: 18, y: 22, e: '🖥️', o: 0.3 }, { k: 'icon', x: 82, y: 22, e: '🖥️', o: 0.3 }, { k: 'icon', x: 18, y: 80, e: '🖥️', o: 0.3 }, { k: 'icon', x: 82, y: 80, e: '🖥️', o: 0.3 }], true),
  ] },

  'M4:Internet n’est pas le Web': { steps: [
    st('Internet : l’infrastructure, des réseaux reliés par des routeurs et le protocole TCP/IP.', [
      { k: 'icon', x: 20, y: 70, e: '🖧', c: BLUE }, { k: 'icon', x: 50, y: 80, e: '🖧', c: BLUE }, { k: 'icon', x: 80, y: 70, e: '🖧', c: BLUE },
      { k: 'arrow', x1: 26, y1: 72, x2: 44, y2: 78, c: BLUE }, { k: 'arrow', x1: 56, y1: 78, x2: 74, y2: 72, c: BLUE },
      { k: 'chip', x: 50, y: 94, t: 'Internet = infrastructure', c: BLUE }], true),
    st('Le Web : un service qui roule sur Internet, des pages hypertextes lues dans un navigateur.', [
      { k: 'box', x: 30, y: 24, w: 30, t: '🌍 Web', sub: 'pages', c: TEAL }, { k: 'arrow', x1: 30, y1: 34, x2: 30, y2: 58, c: TEAL, dash: true }]),
    st('La messagerie est un autre service sur la même infrastructure. Internet ≠ Web.', [
      { k: 'box', x: 70, y: 24, w: 30, t: '✉️ Messagerie', sub: 'service', c: GOLD }, { k: 'arrow', x1: 70, y1: 34, x2: 70, y2: 58, c: GOLD, dash: true }]),
  ] },

  'M4:Choisir le service selon le besoin': { steps: [
    st('Besoin : envoyer un exposé avec pièce jointe, réponse plus tard → messagerie (asynchrone).', [
      { k: 'box', x: 22, y: 24, w: 34, t: '✉️ Messagerie', sub: 'asynchrone', c: BLUE }], true),
    st('Besoin : échanger en temps réel → chat (synchrone).', [
      { k: 'box', x: 78, y: 24, w: 34, t: '💬 Chat', sub: 'synchrone', c: TEAL }]),
    st('Besoin : consulter des pages → le Web. Les trouver → un moteur de recherche (le navigateur les affiche).', [
      { k: 'box', x: 22, y: 72, w: 34, t: '🌍 Web', sub: 'consulter', c: GOLD }, { k: 'box', x: 78, y: 72, w: 34, t: '🔎 Moteur', sub: 'trouver', c: PUR }]),
  ] },
};
