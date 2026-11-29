// Simulations pas à pas — D1 Planification et D2 Gestion des apprentissages. Clé « partie:titre de la carte ».
const st = (c, s, reset) => ({ c, s, ...(reset ? { reset: true } : {}) });
const OK = '#1f8a4c'; const KO = '#c8431a'; const GOLD = '#d99a00'; const BLUE = '#2b3fc4'; const TEAL = '#0a7467'; const PUR = '#6d3aa8';

export default {
  // ===================== D1 =====================
  'D1:Planifier à trois échelles': { steps: [
    st('L’année : le plan annuel répartit les quatre modules et les évaluations.', [
      { k: 'box', x: 50, y: 14, w: 80, t: 'Année', sub: 'M1 → M2 → M3 → M4', c: BLUE, in: 'down' }], true),
    st('La séquence : plusieurs séances autour d’un même objectif, par exemple « le tableur ».', [
      { k: 'box', x: 50, y: 36, w: 60, t: 'Séquence', sub: '6 séances : tableur', c: TEAL, in: 'down' }]),
    st('La séance : 2 h avec un objectif opérationnel, des étapes et une évaluation.', [
      { k: 'box', x: 50, y: 58, w: 40, t: 'Séance', sub: '2 h', c: GOLD, in: 'down' }]),
    st('L’activité : chaque étape de la séance. Aucune échelle ne remplace les autres.', [
      { k: 'box', x: 50, y: 80, w: 24, t: 'Activité', c: OK, in: 'down', fx: 'pulse' }]),
  ] },

  'D1:La chaîne de planification': { steps: [
    st('On part du programme officiel, puis on vise une compétence.', [
      { k: 'chip', x: 10, y: 30, t: 'Programme', c: PUR }, { k: 'arrow', x1: 18, y1: 30, x2: 24, y2: 30 },
      { k: 'chip', x: 33, y: 30, t: 'Compétence', c: BLUE }], true),
    st('On en tire des objectifs observables et on vérifie les prérequis.', [
      { k: 'arrow', x1: 42, y1: 30, x2: 48, y2: 30 }, { k: 'chip', x: 57, y: 30, t: 'Objectifs', c: TEAL },
      { k: 'arrow', x1: 65, y1: 30, x2: 71, y2: 30 }, { k: 'chip', x: 80, y: 30, t: 'Prérequis', c: GOLD }]),
    st('On construit une situation-problème, des activités, puis l’évaluation…', [
      { k: 'arrow', x1: 80, y1: 38, x2: 80, y2: 56 }, { k: 'chip', x: 80, y: 64, t: 'Situation', c: KO },
      { k: 'arrow', x1: 71, y1: 64, x2: 63, y2: 64 }, { k: 'chip', x: 54, y: 64, t: 'Activités', c: TEAL },
      { k: 'arrow', x1: 45, y1: 64, x2: 37, y2: 64 }, { k: 'chip', x: 28, y: 64, t: 'Évaluation', c: BLUE }]),
    st('…et la remédiation si besoin. Chaque maillon reste cohérent avec le précédent.', [
      { k: 'arrow', x1: 20, y1: 64, x2: 14, y2: 64 }, { k: 'chip', x: 8, y: 80, t: 'Remédiation', c: OK, fx: 'pulse' }]),
  ] },

  'D1:Compétence, transfert et intégration': { steps: [
    st('Des ressources isolées : savoirs, savoir-faire, savoir-être. Seules, elles ne font pas une compétence.', [
      { k: 'box', x: 18, y: 25, w: 22, t: 'Savoir', sub: 'formule', c: BLUE }, { k: 'box', x: 18, y: 50, w: 22, t: 'Savoir-faire', sub: 'recopier', c: TEAL },
      { k: 'box', x: 18, y: 75, w: 22, t: 'Savoir-être', sub: 'rigueur', c: GOLD }], true),
    st('Face à une situation nouvelle, l’élève les mobilise ensemble : c’est l’intégration.', [
      { k: 'arrow', x1: 30, y1: 25, x2: 52, y2: 48 }, { k: 'arrow', x1: 30, y1: 50, x2: 52, y2: 50 }, { k: 'arrow', x1: 30, y1: 75, x2: 52, y2: 52 },
      { k: 'char', who: 'student', x: 62, y: 52, c: TEAL, mood: 'think' }]),
    st('Il résout une tâche qu’il n’a jamais vue (frais d’une sortie scolaire) : c’est le transfert, preuve de la compétence.', [
      { k: 'box', x: 84, y: 40, w: 26, t: 'Tâche nouvelle ✓', c: OK, fx: 'glow' }, { k: 'char', who: 'student', x: 62, y: 52, c: TEAL, mood: 'happy' }]),
  ] },

  'D1:Formuler un objectif opérationnel': { steps: [
    st('« Connaître les réseaux » : impossible à observer. Que doit faire l’élève exactement ?', [
      { k: 'box', x: 50, y: 25, w: 50, t: '« Connaître les réseaux »', c: KO, fx: 'shake' }, { k: 'bub', x: 50, y: 62, w: 34, t: 'Comment le vérifier ?', think: true }], true),
    st('On ajoute un verbe d’action observable : « distinguer ».', [
      { k: 'box', x: 50, y: 25, w: 70, t: 'Distinguer un réseau local d’Internet', c: TEAL }], true),
    st('Puis des conditions (« à partir de cinq situations ») et un critère (« sans erreur »). L’objectif est opérationnel.', [
      { k: 'chip', x: 28, y: 50, t: '+ conditions', c: BLUE }, { k: 'chip', x: 72, y: 50, t: '+ critère', c: GOLD },
      { k: 'box', x: 50, y: 78, w: 40, t: 'Opérationnel ✓', c: OK, fx: 'glow' }]),
  ] },

  'D1:Bloom révisé : six niveaux': { steps: [
    st('Base de la pyramide : mémoriser (« citer ») puis comprendre (« expliquer »).', [
      { k: 'box', x: 50, y: 90, w: 86, t: 'Mémoriser', c: BLUE, in: 'up' }, { k: 'box', x: 50, y: 75, w: 74, t: 'Comprendre', c: TEAL, in: 'up' }], true),
    st('Puis appliquer (une procédure connue) et analyser (trouver une cause).', [
      { k: 'box', x: 50, y: 60, w: 62, t: 'Appliquer', c: GOLD, in: 'up' }, { k: 'box', x: 50, y: 45, w: 50, t: 'Analyser', c: KO, in: 'up' }]),
    st('Puis évaluer (juger selon des critères) et, au sommet, créer (produire du nouveau).', [
      { k: 'box', x: 50, y: 30, w: 38, t: 'Évaluer', c: PUR, in: 'up' }, { k: 'box', x: 50, y: 14, w: 26, t: 'Créer', c: OK, in: 'up', fx: 'glow' }]),
    st('Piège : on classe d’après l’opération mentale réelle, pas d’après le verbe. « Expliquer » une réponse apprise par cœur = mémoriser.', [
      { k: 'chip', x: 88, y: 50, t: 'Tâche réelle > verbe', c: KO, fx: 'pulse' }]),
  ] },

  'D1:L’alignement pédagogique': { steps: [
    st('Objectif : « construire un algorithme conditionnel ».', [
      { k: 'box', x: 50, y: 15, w: 50, t: 'Objectif : construire', c: BLUE }], true),
    st('Activité alignée : les élèves construisent et testent des algorithmes.', [
      { k: 'arrow', x1: 54, y1: 24, x2: 74, y2: 46, c: OK }, { k: 'box', x: 80, y: 56, w: 34, t: 'Activité : construire', c: TEAL }]),
    st('Évaluation désalignée : on demande une définition. Elle ne mesure pas l’objectif.', [
      { k: 'arrow', x1: 70, y1: 66, x2: 32, y2: 66, c: KO, dash: true }, { k: 'box', x: 20, y: 56, w: 34, t: 'Évaluation : définir ✗', c: KO, fx: 'shake' }]),
    st('Alignement rétabli : l’évaluation demande aussi de construire un algorithme. Les trois visent la même chose.', [
      { k: 'box', x: 20, y: 56, w: 34, t: 'Évaluation : construire ✓', c: OK, fx: 'glow' }, { k: 'arrow', x1: 26, y1: 46, x2: 46, y2: 24, c: OK }], true),
  ] },

  'D1:Prérequis et diagnostic': { steps: [
    st('Avant les formules, l’élève doit savoir lire une adresse de cellule (B2). C’est un prérequis.', [
      { k: 'box', x: 50, y: 16, w: 40, t: 'Nouveau : formules', c: BLUE }, { k: 'box', x: 50, y: 82, w: 44, t: 'Prérequis : adresse B2', c: GOLD }], true),
    st('Diagnostic en début de séance : trois questions rapides.', [
      { k: 'icon', x: 20, y: 50, e: '?', l: 'diagnostic', c: TEAL, fx: 'pulse' }]),
    st('Résultat : la moitié de la classe ne maîtrise pas les adresses.', [
      { k: 'bar', x: 76, y: 50, w: 30, v: 50, c: KO, l: 'Prérequis acquis' }]),
    st('Décision : un rappel ciblé d’abord, puis les formules reposent sur une base solide.', [
      { k: 'bar', x: 76, y: 50, w: 30, v: 92, c: OK, l: 'Après rappel' }, { k: 'arrow', x1: 50, y1: 72, x2: 50, y2: 26, c: OK }]),
  ] },

  'D1:La situation-problème': { steps: [
    st('Une tâche qui a du sens : « calculer la moyenne de toute la classe avant la réunion ».', [
      { k: 'box', x: 50, y: 16, w: 60, t: '🎯 Moyenne de 40 élèves', c: BLUE }], true),
    st('Avec ses ressources actuelles (calcul à la main), l’élève bute : un obstacle à sa portée.', [
      { k: 'char', who: 'student', x: 22, y: 60, c: TEAL, mood: 'think' }, { k: 'icon', x: 50, y: 60, e: '🚧', c: KO, l: 'obstacle', fx: 'shake' }]),
    st('Des contraintes (temps limité) et plusieurs solutions possibles poussent à chercher.', [
      { k: 'chip', x: 80, y: 44, t: '⏱️ 10 min', c: GOLD }, { k: 'chip', x: 80, y: 60, t: '2 solutions', c: PUR }]),
    st('Le besoin d’apprendre la formule naît de la situation. Le savoir nouveau franchit l’obstacle.', [
      { k: 'char', who: 'student', x: 22, y: 60, c: TEAL, mood: 'happy' }, { k: 'arrow', x1: 32, y1: 52, x2: 66, y2: 82, c: OK },
      { k: 'box', x: 76, y: 85, w: 30, t: '=MOYENNE()', c: OK, fx: 'glow' }]),
  ] },

  'D1:Approche, méthode, technique': { steps: [
    st('L’approche est le cadre général : l’approche par compétences.', [
      { k: 'box', x: 50, y: 50, w: 92, t: '', c: PUR, o: 0.35 }, { k: 'chip', x: 50, y: 16, t: 'Approche : APC', c: PUR }], true),
    st('La méthode organise la démarche dans ce cadre : active, démonstrative, interrogative…', [
      { k: 'box', x: 50, y: 56, w: 64, t: '', c: TEAL, o: 0.45 }, { k: 'chip', x: 50, y: 34, t: 'Méthode : active', c: TEAL }]),
    st('La technique est le procédé concret de classe : binôme, brainstorming, jeu de rôle.', [
      { k: 'box', x: 50, y: 64, w: 30, t: 'Technique', sub: 'binôme', c: GOLD, fx: 'pulse' }]),
  ] },

  'D1:Activité réelle, différenciation, consigne': { steps: [
    st('L’élève clique comme l’enseignant sans choisir : il manipule, mais réfléchit peu.', [
      { k: 'char', who: 'student', x: 25, y: 58, c: TEAL, mood: 'neutral', l: 'imite' }, { k: 'bar', x: 72, y: 30, w: 32, v: 20, c: KO, l: 'Activité cognitive' }], true),
    st('Une consigne précise (données, tâche, résultat attendu) le fait décider et justifier.', [
      { k: 'box', x: 72, y: 62, w: 40, t: 'Données → tâche → résultat', c: BLUE },
      { k: 'char', who: 'student', x: 25, y: 58, c: TEAL, mood: 'think', l: 'décide' }, { k: 'bar', x: 72, y: 30, w: 32, v: 85, c: OK, l: 'Activité cognitive' }], true),
    st('L’enseignant guide par des questions, et différencie les aides pour les élèves en difficulté.', [
      { k: 'char', who: 'teacher', x: 50, y: 60, l: 'guide' }, { k: 'bub', x: 50, y: 22, w: 30, t: 'Pourquoi ce choix ?' }]),
  ] },

  'D1:Critère, indicateur, remédiation': { steps: [
    st('Critère : une qualité générale attendue, « respect de la mise en forme ».', [
      { k: 'box', x: 50, y: 16, w: 50, t: 'Critère : mise en forme', c: BLUE }], true),
    st('Indicateurs : des signes observables qui le vérifient, « titre centré », « police 14 ».', [
      { k: 'arrow', x1: 44, y1: 26, x2: 30, y2: 42 }, { k: 'arrow', x1: 56, y1: 26, x2: 70, y2: 42 },
      { k: 'chip', x: 28, y: 50, t: 'Titre centré', c: TEAL }, { k: 'chip', x: 72, y: 50, t: 'Police 14', c: TEAL }]),
    st('L’évaluation formative montre que 60 % échouent sur « titre centré ». On analyse la cause (centrage avec des espaces).', [
      { k: 'bar', x: 28, y: 72, w: 30, v: 40, c: KO, l: 'Réussite' }]),
    st('Remédiation ciblée (outil d’alignement), puis on revérifie sur une nouvelle tâche.', [
      { k: 'bar', x: 28, y: 72, w: 30, v: 88, c: OK, l: 'Après remédiation' }, { k: 'icon', x: 72, y: 76, e: '↻', c: OK, l: 'revérifier', fx: 'spin' }]),
  ] },

  'D1:Le triangle pédagogique': { steps: [
    st('Trois pôles : le savoir, l’enseignant, l’élève (Houssaye).', [
      { k: 'icon', x: 50, y: 14, e: '📘', l: 'Savoir', c: BLUE }, { k: 'char', who: 'teacher', x: 18, y: 78, l: 'Enseignant' },
      { k: 'char', who: 'student', x: 82, y: 78, c: TEAL, l: 'Élève' }], true),
    st('Enseigner : l’axe enseignant–savoir. Former : l’axe enseignant–élève.', [
      { k: 'arrow', x1: 24, y1: 62, x2: 44, y2: 24, c: GOLD, l: 'Enseigner' }, { k: 'arrow', x1: 28, y1: 80, x2: 72, y2: 80, c: PUR, l: 'Former' }]),
    st('Apprendre : l’axe élève–savoir. Le pôle laissé de côté « fait le mort ».', [
      { k: 'arrow', x1: 76, y1: 62, x2: 56, y2: 24, c: OK, l: 'Apprendre' }]),
  ] },

  'D1:La transposition didactique': { steps: [
    st('Le savoir savant : celui des chercheurs (théorie des graphes, compilation…).', [
      { k: 'box', x: 50, y: 12, w: 70, t: 'Savoir savant', c: PUR, in: 'down' }], true),
    st('Transposition externe : les programmes et manuels sélectionnent et simplifient → savoir à enseigner.', [
      { k: 'arrow', x1: 50, y1: 20, x2: 50, y2: 30 }, { k: 'box', x: 50, y: 38, w: 56, t: 'Savoir à enseigner', sub: 'programmes', c: BLUE, in: 'down' }]),
    st('Transposition interne : le professeur en fait son cours → savoir enseigné.', [
      { k: 'arrow', x1: 50, y1: 47, x2: 50, y2: 56 }, { k: 'box', x: 50, y: 63, w: 42, t: 'Savoir enseigné', sub: 'le cours', c: TEAL, in: 'down' }]),
    st('Enfin, le savoir appris : ce que l’élève retient vraiment et sait utiliser.', [
      { k: 'arrow', x1: 50, y1: 72, x2: 50, y2: 80 }, { k: 'box', x: 50, y: 88, w: 30, t: 'Savoir appris', c: OK, in: 'down', fx: 'glow' }]),
  ] },

  'D1:Les situations de Brousseau': { steps: [
    st('Dévolution : l’enseignant fait accepter le problème. L’élève en devient responsable.', [
      { k: 'char', who: 'teacher', x: 18, y: 58, l: 'confie' }, { k: 'arrow', x1: 28, y1: 50, x2: 44, y2: 50 },
      { k: 'char', who: 'student', x: 55, y: 58, c: TEAL, mood: 'think', l: 'responsable' }], true),
    st('Action : l’élève essaie ; le milieu répond (le programme marche ou non). L’enseignant se retire.', [
      { k: 'icon', x: 82, y: 40, e: '💻', l: 'milieu', c: BLUE }, { k: 'arrow', x1: 64, y1: 48, x2: 74, y2: 44 }, { k: 'arrow', x1: 74, y1: 52, x2: 64, y2: 56, c: KO },
      { k: 'char', who: 'teacher', x: 18, y: 58, l: 'se retire', o: 0.35 }]),
    st('Formulation puis validation : il explique sa stratégie et prouve que sa solution est juste.', [
      { k: 'bub', x: 55, y: 20, w: 30, t: 'Ma stratégie…' }, { k: 'chip', x: 82, y: 72, t: 'Preuve ✓', c: OK }]),
    st('Institutionnalisation : l’enseignant officialise le savoir, qui devient une référence pour tous.', [
      { k: 'char', who: 'teacher', x: 18, y: 58, l: 'officialise' }, { k: 'box', x: 18, y: 18, w: 30, t: 'Savoir de référence', c: OK, fx: 'glow' }]),
  ] },

  'D1:Variable didactique ou de contexte ?': { steps: [
    st('Problème des récipients : deux récipients, l’élève trouve une stratégie simple.', [
      { k: 'icon', x: 30, y: 50, e: '🫙', l: 'A' }, { k: 'icon', x: 50, y: 50, e: '🫙', l: 'B' }, { k: 'chip', x: 40, y: 82, t: 'Stratégie 1', c: BLUE }], true),
    st('Variable de contexte : on remplace « eau » par « jus ». L’habillage change, la stratégie non.', [
      { k: 'chip', x: 78, y: 24, t: 'eau → jus', c: GOLD }, { k: 'chip', x: 78, y: 40, t: 'même stratégie', c: GOLD }]),
    st('Variable didactique : on ajoute un troisième récipient. La stratégie doit changer, donc l’apprentissage aussi.', [
      { k: 'icon', x: 30, y: 50, e: '🫙', l: 'A' }, { k: 'icon', x: 50, y: 50, e: '🫙', l: 'B' }, { k: 'icon', x: 70, y: 50, e: '🫙', l: 'C', fx: 'pulse' },
      { k: 'chip', x: 50, y: 82, t: 'Nouvelle stratégie : variable didactique', c: OK }], true),
  ] },

  'D1:Les orientations officielles du tronc commun': { steps: [
    st('Trois dimensions de l’enseignement de l’informatique : scientifique, technique et sociétale.', [
      { k: 'chip', x: 20, y: 14, t: 'Scientifique', c: BLUE }, { k: 'chip', x: 50, y: 14, t: 'Technique', c: TEAL }, { k: 'chip', x: 80, y: 14, t: 'Sociétale', c: GOLD }], true),
    st('Quatre modules : M1 généralités (8 h), M2 logiciels (22 h)…', [
      { k: 'bar', x: 30, y: 38, w: 40, v: 36, c: BLUE, l: 'M1 · 8 h' }, { k: 'bar', x: 30, y: 58, w: 40, v: 100, c: TEAL, l: 'M2 · 22 h' }]),
    st('…M3 algorithmique (16 h) et M4 réseaux et Internet (14 h). Total : 60 h + 8 h d’évaluation.', [
      { k: 'bar', x: 74, y: 38, w: 40, v: 73, c: GOLD, l: 'M3 · 16 h' }, { k: 'bar', x: 74, y: 58, w: 40, v: 64, c: PUR, l: 'M4 · 14 h' },
      { k: 'chip', x: 50, y: 84, t: 'Souplesse : à l’intérieur d’un module', c: OK }]),
  ] },

  // ===================== D2 =====================
  'D2:Gérer les apprentissages : piloter, pas dérouler': { steps: [
    st('Dérouler : l’enseignant suit son plan, quoi qu’il arrive. La classe semble occupée…', [
      { k: 'char', who: 'teacher', x: 20, y: 58, l: 'déroule' }, { k: 'bar', x: 70, y: 30, w: 36, v: 100, c: GOLD, l: 'Plan exécuté' },
      { k: 'bar', x: 70, y: 54, w: 36, v: 30, c: KO, l: 'Élèves qui apprennent' }], true),
    st('Piloter : il observe en continu qui apprend vraiment…', [
      { k: 'char', who: 'teacher', x: 20, y: 58, l: 'observe', mood: 'think' }, { k: 'icon', x: 20, y: 22, e: '👀', c: BLUE }], true),
    st('…et ajuste : regroupe, relance, explique autrement. L’apprentissage réel augmente.', [
      { k: 'bar', x: 70, y: 54, w: 36, v: 85, c: OK, l: 'Élèves qui apprennent' }, { k: 'chip', x: 70, y: 80, t: 'ajuster', c: OK }]),
  ] },

  'D2:Résolution de problèmes et démonstration': { steps: [
    st('Un problème réel : « afficher admis ou non admis selon la moyenne ».', [
      { k: 'box', x: 50, y: 14, w: 60, t: 'Problème : admis / non admis', c: BLUE }], true),
    st('Analyse : données (moyenne), résultat attendu, cas à distinguer (≥ 10 ou < 10).', [
      { k: 'chip', x: 22, y: 36, t: 'Données', c: TEAL }, { k: 'chip', x: 50, y: 36, t: 'Résultat', c: TEAL }, { k: 'chip', x: 78, y: 36, t: 'Cas', c: TEAL }]),
    st('Solution : l’algorithme, puis le programme.', [
      { k: 'box', x: 50, y: 58, w: 44, t: 'Si moy ≥ 10 alors…', c: GOLD }]),
    st('Test avec un jeu d’essai (9, 10, 11) ; s’il y a une erreur, hypothèse, correction et nouveau test.', [
      { k: 'chip', x: 28, y: 84, t: '9 · 10 · 11', c: PUR }, { k: 'icon', x: 72, y: 84, e: '↻', c: OK, l: 'corriger', fx: 'spin' }]),
  ] },

  'D2:L’étayage : une aide qui s’efface': { steps: [
    st('Démonstration : l’enseignant montre et commente. L’aide est maximale.', [
      { k: 'bar', x: 30, y: 20, w: 40, v: 100, c: BLUE, l: 'Aide de l’enseignant' }, { k: 'bar', x: 30, y: 40, w: 40, v: 10, c: OK, l: 'Autonomie' }], true),
    st('Pratique guidée : questions intermédiaires et indices.', [
      { k: 'bar', x: 30, y: 20, w: 40, v: 65, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 40, w: 40, v: 40, c: OK, l: 'Autonomie' }], true),
    st('Pratique assistée : aide seulement sur demande.', [
      { k: 'bar', x: 30, y: 20, w: 40, v: 30, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 40, w: 40, v: 70, c: OK, l: 'Autonomie' }], true),
    st('Autonomie : l’élève vérifie et corrige seul. Une aide qui ne s’efface pas crée la dépendance.', [
      { k: 'bar', x: 30, y: 20, w: 40, v: 5, c: BLUE, l: 'Aide' }, { k: 'bar', x: 30, y: 40, w: 40, v: 95, c: OK, l: 'Autonomie' },
      { k: 'char', who: 'student', x: 76, y: 56, c: TEAL, mood: 'happy', l: 'seul' }], true),
  ] },

  'D2:La zone proximale de développement': { steps: [
    st('Au centre : ce que l’élève réussit seul.', [
      { k: 'box', x: 50, y: 50, w: 22, t: 'Seul', c: OK, in: 'grow' }], true),
    st('Autour : ce qu’il réussit avec l’aide de l’enseignant ou d’un pair. C’est là qu’on enseigne (ZPD, Vygotski).', [
      { k: 'box', x: 50, y: 22, w: 48, t: 'Avec aide = ZPD', c: GOLD, fx: 'glow' }]),
    st('Plus loin : hors de portée pour l’instant. Trop facile ou trop difficile, on n’apprend pas.', [
      { k: 'box', x: 50, y: 84, w: 48, t: 'Hors de portée', c: KO, o: 0.7 }]),
  ] },

  'D2:Différencier dans une classe hétérogène': { steps: [
    st('Un objectif commun pour toute la classe : « créer un graphique ».', [
      { k: 'box', x: 50, y: 14, w: 50, t: '🎯 Créer un graphique', c: BLUE },
      { k: 'char', who: 'student', x: 22, y: 64, c: KO }, { k: 'char', who: 'student', x: 50, y: 64, c: TEAL, skin: 1 }, { k: 'char', who: 'student', x: 78, y: 64, c: GOLD, skin: 2 }], true),
    st('Ce qui varie : les supports et les aides. Fiche guidée, aide graduée…', [
      { k: 'chip', x: 22, y: 36, t: 'fiche guidée', c: TEAL }, { k: 'chip', x: 50, y: 36, t: 'aide sur demande', c: TEAL }]),
    st('…et un défi d’approfondissement pour l’élève rapide. L’objectif ne baisse pour personne.', [
      { k: 'chip', x: 78, y: 36, t: '🚀 défi', c: PUR },
      { k: 'char', who: 'student', x: 22, y: 64, c: KO, mood: 'happy' }, { k: 'char', who: 'student', x: 50, y: 64, c: TEAL, skin: 1, mood: 'happy' }, { k: 'char', who: 'student', x: 78, y: 64, c: GOLD, skin: 2, mood: 'happy' }]),
  ] },

  'D2:Un groupe vraiment coopératif': { steps: [
    st('Un groupe où un seul élève manipule : les autres regardent. Ce n’est pas coopératif.', [
      { k: 'char', who: 'student', x: 30, y: 58, c: TEAL, l: 'fait tout' }, { k: 'char', who: 'student', x: 55, y: 58, c: GOLD, skin: 1, mood: 'neutral' },
      { k: 'char', who: 'student', x: 78, y: 58, c: KO, skin: 2, mood: 'neutral' }], true),
    st('Interdépendance positive : un objectif commun, on réussit ensemble.', [
      { k: 'icon', x: 54, y: 18, e: '🎯', c: OK, l: 'objectif commun' }]),
    st('Responsabilité individuelle et rôles tournants : manipulateur, vérificateur, rapporteur.', [
      { k: 'chip', x: 30, y: 88, t: 'manipule', c: BLUE }, { k: 'chip', x: 55, y: 88, t: 'vérifie', c: TEAL }, { k: 'chip', x: 78, y: 88, t: 'rapporte', c: GOLD },
      { k: 'char', who: 'student', x: 55, y: 58, c: GOLD, skin: 1, mood: 'happy' }, { k: 'char', who: 'student', x: 78, y: 58, c: KO, skin: 2, mood: 'happy' }]),
  ] },

  'D2:Consigne, questions et temps d’attente': { steps: [
    st('Consigne précise : la tâche, les données, la production attendue.', [
      { k: 'char', who: 'teacher', x: 18, y: 58 }, { k: 'bub', x: 30, y: 20, w: 40, t: 'Tâche • données • résultat' }], true),
    st('Un élève la reformule : on vérifie vraiment la compréhension.', [
      { k: 'char', who: 'student', x: 70, y: 58, c: TEAL }, { k: 'bub', x: 72, y: 20, w: 34, t: 'Il faut calculer…' }]),
    st('Question ouverte… puis 3 à 5 secondes de silence : tout le monde a le temps de réfléchir.', [
      { k: 'bar', x: 50, y: 88, w: 40, v: 100, c: GOLD, l: '⏱️ temps d’attente' }]),
    st('Relance : « Peux-tu préciser ou justifier ? » La réponse partielle devient complète.', [
      { k: 'chip', x: 50, y: 70, t: 'Peux-tu justifier ?', c: OK, fx: 'pulse' }]),
  ] },

  'D2:Réguler de façon proportionnée': { steps: [
    st('Observer : qui se trompe ? Combien d’élèves ?', [
      { k: 'icon', x: 15, y: 50, e: '👀', l: 'observer', c: BLUE }], true),
    st('Diagnostiquer : quelle est la cause de l’erreur ?', [
      { k: 'arrow', x1: 22, y1: 50, x2: 32, y2: 50 }, { k: 'icon', x: 39, y: 50, e: '🔍', l: 'cause', c: TEAL }]),
    st('Intervenir à la bonne échelle : 70 % de la classe → régulation collective ; 2 élèves → aide ciblée.', [
      { k: 'arrow', x1: 46, y1: 46, x2: 58, y2: 30 }, { k: 'chip', x: 72, y: 26, t: '70 % → collective', c: GOLD },
      { k: 'arrow', x1: 46, y1: 54, x2: 58, y2: 70 }, { k: 'chip', x: 72, y: 74, t: '2 élèves → ciblée', c: GOLD }]),
    st('Vérifier l’effet : une nouvelle tâche contrôle l’acquisition.', [
      { k: 'icon', x: 90, y: 50, e: '✓', c: OK, l: 'vérifier', fx: 'pulse' }]),
  ] },

  'D2:Le contrat didactique et ses effets': { steps: [
    st('Contrat didactique : des attentes implicites. L’élève attend la réponse, l’enseignant attend que l’élève cherche.', [
      { k: 'char', who: 'teacher', x: 20, y: 58 }, { k: 'char', who: 'student', x: 80, y: 58, c: TEAL, mood: 'think' },
      { k: 'arrow', x1: 30, y1: 50, x2: 70, y2: 50, dash: true }], true),
    st('Effet Topaze : l’enseignant multiplie les indices jusqu’à souffler la réponse.', [
      { k: 'bub', x: 30, y: 20, w: 32, t: 'C’est « Si… alors » ?' }, { k: 'chip', x: 50, y: 84, t: 'Topaze', c: KO }]),
    st('Effet Jourdain : il voit un savoir savant dans une réponse banale. Glissement : l’outil remplace la notion.', [
      { k: 'chip', x: 22, y: 84, t: 'Jourdain', c: GOLD }, { k: 'chip', x: 78, y: 84, t: 'Glissement', c: PUR }]),
  ] },

  'D2:Motivation et discipline': { steps: [
    st('Un élève ne participe pas. Avant de sanctionner, on cherche la cause.', [
      { k: 'char', who: 'student', x: 25, y: 58, c: TEAL, mood: 'sad' }, { k: 'bub', x: 70, y: 24, w: 32, t: 'Pourquoi ?', think: true }], true),
    st('Incompréhension, prérequis manquant, timidité… La réponse dépend de la cause.', [
      { k: 'chip', x: 70, y: 52, t: 'prérequis ?', c: GOLD }, { k: 'chip', x: 70, y: 68, t: 'timidité ?', c: GOLD }]),
    st('Prévenir plutôt que réagir : règles claires, tâche engageante, rappel calme en cas de perturbation légère.', [
      { k: 'char', who: 'student', x: 25, y: 58, c: TEAL, mood: 'happy' }, { k: 'chip', x: 70, y: 86, t: 'prévention', c: OK, fx: 'pulse' }]),
  ] },

  'D2:Incidents techniques en salle': { steps: [
    st('Un seul poste en panne : on réorganise localement (binôme, poste voisin).', [
      { k: 'icon', x: 18, y: 40, e: '🖥️', l: '1 poste', c: KO }, { k: 'chip', x: 18, y: 72, t: 'binôme', c: OK }], true),
    st('Internet coupé : une alternative hors ligne garde l’objectif.', [
      { k: 'icon', x: 50, y: 40, e: '🌐', l: 'Internet', c: KO }, { k: 'chip', x: 50, y: 72, t: 'documents hors ligne', c: OK }]),
    st('Réseau entier en panne : le plan B préparé (activité papier, débranchée).', [
      { k: 'icon', x: 82, y: 40, e: '🔌', l: 'réseau', c: KO }, { k: 'chip', x: 82, y: 72, t: 'plan B papier', c: OK }]),
    st('L’objectif d’apprentissage reste le même ; seule la réponse s’adapte à l’ampleur de la panne.', [
      { k: 'box', x: 50, y: 90, w: 60, t: 'Même objectif, réponse proportionnée', c: BLUE, fx: 'glow' }]),
  ] },

  'D2:Choisir les outils numériques': { steps: [
    st('On part de l’objectif et du public, pas de l’outil à la mode.', [
      { k: 'icon', x: 50, y: 50, e: '🎯', l: 'objectif + public', c: BLUE, fx: 'pulse' }], true),
    st('Débutants en programmation : un EDI simple. Productions de groupe : un dossier partagé.', [
      { k: 'box', x: 20, y: 22, w: 26, t: '💻 EDI simple', c: TEAL }, { k: 'box', x: 80, y: 22, w: 30, t: '📁 Dossier partagé', c: TEAL }]),
    st('Structure abstraite : une simulation. Cours en ligne : un LMS (Moodle) ou un MOOC.', [
      { k: 'box', x: 20, y: 80, w: 26, t: '🎞️ Simulation', c: GOLD }, { k: 'box', x: 80, y: 80, w: 30, t: '🎓 LMS / MOOC', c: GOLD }]),
  ] },

  'D2:Informatique débranchée et réseaux sociaux': { steps: [
    st('Sans ordinateur : des élèves jouent le rôle d’un algorithme de tri avec des cartes.', [
      { k: 'char', who: 'student', x: 15, y: 58, c: TEAL }, { k: 'char', who: 'student', x: 30, y: 58, c: GOLD, skin: 1 },
      { k: 'chip', x: 22, y: 26, t: '3 · 1 · 2 → 1 · 2 · 3', c: BLUE }, { k: 'chip', x: 22, y: 88, t: 'débranché', c: BLUE }], true),
    st('En ligne : un groupe fermé prolonge la classe (questions, partage).', [
      { k: 'icon', x: 72, y: 40, e: '💬', l: 'groupe fermé', c: TEAL }]),
    st('Dans les deux cas l’enseignant organise et encadre : règles, modération, objectif clair.', [
      { k: 'char', who: 'teacher', x: 72, y: 70, l: 'encadre' }]),
  ] },
};
