// Parties du module « Examen professionnel » et leurs leçons courtes.
// Une leçon = une suite de cartes : texte bref, schéma animé (v), repère scientifique (fact) et mini-défi (check).
// Types de schéma : flow, cycle, pyramid, triangle, rings, versus, grid, stages, bars, tree, branch, trace, line, star.
// Couleurs : celles des modules d’InfoPlay (m1 #2b3fc4, m2 #0a7467, m3 #c8431a, m4 #6d3aa8), du bleu OFPPT et de m5.
// Chaque élément d'un schéma est [libellé, détail] ; le détail s'affiche quand on touche l'élément.

import { LESSON_D1 } from './lesson-d1.js';
import { LESSON_D2 } from './lesson-d2.js';
import { LESSON_D3 } from './lesson-d3.js';
import { LESSON_D4 } from './lesson-d4.js';
import { LESSON_A1, LESSON_A2, LESSON_A3, LESSON_A7 } from './lesson-a.js';
import { LESSON_S1, LESSON_S2, LESSON_S3, LESSON_S4, LESSON_S5 } from './lesson-s.js';

export const GROUPS = [
  { id: 'D', title: 'Didactique de l’informatique', sub: 'Planifier, gérer, évaluer, remédier · 80 % de l’épreuve', lang: 'fr', icon: '🎯' },
  { id: 'M', title: 'Programme du tronc commun', sub: 'Les 4 modules : contenus, démarches, erreurs types', lang: 'fr', icon: '💻' },
  { id: 'A', title: 'علوم التربية', sub: 'علم النفس، السوسيولوجيا، الأخلاقيات، التوجيه، الدمج، التقويم', lang: 'ar', icon: '🧠' },
  { id: 'S', title: 'دراسة وضعيات مهنية', sub: 'الاختبار الثاني · الثانوي التأهيلي · حوليات 2022–2025 مع سنة كل سؤال', lang: 'ar', icon: '🔎' },
];

export const PARTS = [
  // =====================================================================
  { id: 'D1', group: 'D', lang: 'fr', icon: '🗺️', color: '#2b3fc4', title: 'Planification des apprentissages', short: 'Planifier', weight: '25 % de la didactique',
    lesson: LESSON_D1 },
  // =====================================================================
  { id: 'D2', group: 'D', lang: 'fr', icon: '🧭', color: '#0a7467', title: 'Gestion des apprentissages', short: 'Gérer', weight: '25 % de la didactique',
    lesson: LESSON_D2 },
  // =====================================================================
  { id: 'D3', group: 'D', lang: 'fr', icon: '📏', color: '#c8431a', title: 'Évaluation des apprentissages', short: 'Évaluer', weight: '25 % de la didactique',
    lesson: LESSON_D3 },
  // =====================================================================
  { id: 'D4', group: 'D', lang: 'fr', icon: '🩺', color: '#6d3aa8', title: 'Remédiation des apprentissages', short: 'Remédier', weight: '25 % de la didactique',
    lesson: LESSON_D4 },
  // =====================================================================
  { id: 'M1', group: 'M', lang: 'fr', icon: '🖥️', color: '#2b3fc4', title: 'M1 · Généralités sur les systèmes informatiques', short: 'M1 · 8 h', weight: '8 h · premier module de l’année',
    lesson: [
      { t: 'Le schéma qui structure tout', p: 'Données d’entrée → traitement → résultats. Les élèves décrivent une situation réelle avec ces trois cases avant de nommer les notions.',
        v: { type: 'flow', steps: [['Données d’entrée', 'Prix lus par le code-barres.'], ['Traitement', 'Calcul automatique du total par le processeur.'], ['Résultats', 'Le ticket de caisse imprimé.']] },
        fact: { t: 'Le mot-clé didactique est « automatique » : c’est lui qui distingue l’informatique d’un calcul à la main.', src: 'MEN (2005), programme du TC, module 1' },
        check: { q: 'Notes → calcul de la moyenne → moyenne obtenue illustre :', o: ['Le système d’exploitation', 'Le schéma du traitement de l’information', 'Les périphériques'], a: 1, why: 'Entrée, traitement, résultat : c’est le schéma du traitement de l’information.' } },
      { t: 'Classer les composants', p: 'On classe selon le sens de circulation de l’information. Touche chaque branche.',
        v: { type: 'tree', root: 'Ordinateur', kids: [['Unité centrale', 'Processeur, RAM (volatile), ROM (démarrage).'], ['Entrée', 'Clavier, souris, scanner, micro.'], ['Sortie', 'Écran, imprimante, haut-parleurs.'], ['Stockage / E-S', 'Disque, SSD, clé USB ; l’écran tactile est entrée ET sortie.']] },
        fact: { t: 'On vérifie la compréhension par la classification justifiée de composants jamais vus en classe.', src: 'Tardif (1999), Le transfert des apprentissages' },
        check: { q: 'Un écran tactile est un périphérique :', o: ['D’entrée seulement', 'De sortie seulement', 'D’entrée et de sortie'], a: 2, why: 'Il affiche (sortie) et capte le toucher (entrée).' } },
      { t: 'RAM ou disque ?', p: 'La confusion mémoire / stockage est fréquente. Une situation vécue la lève mieux qu’une définition.',
        v: { type: 'versus', a: ['RAM (mémoire vive)', ['Rapide', 'Volatile : effacée à l’extinction', 'Garde les données en cours']], b: ['Disque / SSD', ['Plus lent', 'Permanent', 'Garde les fichiers enregistrés']] },
        fact: { t: 'Situation-problème : « l’exposé a disparu après une coupure ». Les élèves font des hypothèses avant l’institutionnalisation.', src: 'Meirieu (1987)' },
        check: { q: 'Une remédiation pour un élève qui confond RAM et disque :', o: ['Lui faire recopier la définition', 'Faire constater la perte d’un document non enregistré', 'Lui retirer des points'], a: 1, why: 'Il constate lui-même la volatilité de la RAM.' } },
      { t: 'La progression annuelle', p: 'Le module 1 ouvre l’année et installe le vocabulaire réutilisé partout. Total : 60 h + 8 h d’évaluation.',
        v: { type: 'bars', unit: 'h', items: [['M1 Généralités', 8, 'Définitions (2 h), structure de l’ordinateur (4 h), logiciels et domaines (2 h).'], ['M2 Logiciels', 22, 'Système d’exploitation, traitement de texte, tableur.'], ['M3 Algorithmique', 16, 'Séquentiel et sélectif.'], ['M4 Réseaux', 14, 'Réseau local et Internet.']] },
        fact: { t: 'Trois dimensions de l’enseignement : scientifique, technique et sociétale.', src: 'MEN (2005), Orientations' },
        check: { q: 'Le volume horaire du module 1 est de :', o: ['8 h', '14 h', '22 h'], a: 0, why: 'M1 = 8 h.' } },
    ] },
  // =====================================================================
  { id: 'M2', group: 'M', lang: 'fr', icon: '📝', color: '#0a7467', title: 'M2 · Les logiciels', short: 'M2 · 22 h', weight: '22 h · SE, traitement de texte, tableur',
    lesson: [
      { t: 'Trois parties, 22 heures', p: 'Le traitement de texte occupe la plus grande part. Chaque partie se travaille par une production qui a du sens.',
        v: { type: 'bars', unit: 'h', items: [['Système d’exploitation', 6, 'Fichiers, dossiers, arborescence.'], ['Traitement de texte', 10, 'Saisie, mise en forme, production selon un cahier des charges.'], ['Tableur', 6, 'Formules, recopie, références, graphiques.']] },
        fact: { t: 'On évalue le produit ET la procédure : un produit juste peut cacher une démarche inefficace.', src: 'MEN (2005), programme du TC, module 2' },
        check: { q: 'Le volume de la partie traitement de texte est de :', o: ['6 h', '10 h', '22 h'], a: 1, why: 'Traitement de texte = 10 h.' } },
      { t: 'Produit ou procédure ?', p: 'Le titre semble centré… mais avec des espaces. Afficher les marques de mise en forme révèle la procédure.',
        v: { type: 'versus', a: ['Procédure fragile', ['Centrer avec des espaces', 'Taper la moyenne à la main', 'Recopier une formule sans $']], b: ['Procédure adaptée', ['Outil d’alignement centré', 'Formule =MOYENNE(B2:D2)', 'Référence absolue $B$1']] },
        fact: { t: 'Faire comparer les deux procédures (espaces / alignement) traite la représentation erronée.', src: 'Astolfi (1997)' },
        check: { q: 'Un élève centre un titre avec des espaces. Meilleure intervention :', o: ['Le noter zéro', 'Faire comparer avec l’alignement centré', 'Ignorer car le résultat est juste'], a: 1, why: 'La comparaison montre pourquoi l’outil d’alignement est la bonne procédure.' } },
      { t: 'Copier ou déplacer ?', p: 'Deux opérations qui se ressemblent à l’écran. Les faire exécuter et comparer lève la confusion.',
        v: { type: 'versus', a: ['Copier', ['Crée un second exemplaire', 'Le fichier reste à l’origine', 'Ctrl+C puis Ctrl+V']], b: ['Déplacer', ['Change seulement l’emplacement', 'Le fichier quitte l’origine', 'Ctrl+X puis Ctrl+V, ou glisser']] },
        fact: { t: 'L’évaluation la plus authentique : organiser une arborescence réelle et retrouver un fichier.', src: 'Wiggins (1990), authentic assessment' },
        check: { q: 'L’évaluation la plus valide de « créer une arborescence » :', o: ['Définir le mot « dossier »', 'Créer et organiser une arborescence demandée', 'Un QCM de vocabulaire'], a: 1, why: 'La tâche correspond exactement à l’objectif : alignement.' } },
      { t: 'La logique du tableur', p: 'L’intérêt du tableur, c’est le calcul automatique : changer une donnée met le résultat à jour. Touche chaque étape.',
        v: { type: 'flow', steps: [['Données', 'Notes saisies en B2:D2.'], ['Formule', '=(B2+C2+D2)/3 : les parenthèses comptent.'], ['Recopie', 'Les références relatives s’adaptent ligne par ligne.'], ['Cellule fixe', 'Un taux en B1 recopié exige $B$1.'], ['Mise à jour', 'On change une note : la moyenne se recalcule.']] },
        fact: { t: 'La présence d’une cellule fixe (taux de TVA) est une variable didactique : elle rend nécessaire la référence absolue.', src: 'Brousseau (1998)' },
        check: { q: 'Une formule recopiée donne des résultats faux car elle visait une cellule fixe. Il manque :', o: ['Une parenthèse', 'Une référence absolue ($)', 'Un graphique'], a: 1, why: 'La cellule fixe doit être bloquée par $.' } },
    ] },
  // =====================================================================
  { id: 'M3', group: 'M', lang: 'fr', icon: '🧮', color: '#c8431a', title: 'M3 · Algorithmique et programmation', short: 'M3 · 16 h', weight: '16 h · séquentiel et sélectif',
    lesson: [
      { t: 'Le module en trois parties', p: 'Selon le document officiel, le TC couvre l’algorithme, les variables, les types, les instructions de base, le séquentiel et le sélectif. Pas de boucles.',
        v: { type: 'bars', unit: 'h', items: [['Notion d’algorithme', 4, 'Séances 1 et 2 : données, traitement, résultats.'], ['Structures de contrôle', 6, 'Séances 3 à 5 : séquentielle et sélective.'], ['Langages de programmation', 6, 'Séances 6 à 8 : transcrire, exécuter, corriger.']] },
        fact: { t: 'Les orientations recommandent un langage structuré proche de la pensée algorithmique, sans en imposer un, et des programmes préparés hors classe.', src: 'MEN (2005), Orientations, module 3' },
        check: { q: 'Quel contenu ne figure pas au programme d’algorithmique du TC ?', o: ['L’affectation', 'La structure sélective', 'Les structures répétitives'], a: 2, why: 'Les boucles ne sont pas au programme du TC.' } },
      { t: 'L’affectation n’est pas une égalité', p: 'x ← x + 1 : on calcule d’abord à droite, puis on range dans la case de gauche. Regarde la variable évoluer.',
        v: { type: 'trace', rows: [['x ← 3', 'x = 3'], ['x ← x + 1', 'x = 4'], ['y ← x * 2', 'x = 4 · y = 8'], ['x ← y', 'x = 8 · y = 8 (y ne se vide pas)']] },
        fact: { t: 'Faire tracer les valeurs successives d’une variable est la remédiation la plus efficace contre la confusion affectation / égalité.', src: 'Samurçay (1985) ; du Boulay (1986)' },
        check: { q: 'Un élève juge x ← x + 1 « impossible ». Il s’agit d’un obstacle :', o: ['Épistémologique', 'Ontogénétique', 'Psychologique'], a: 0, why: 'Le concept informatique heurte le sens mathématique de « = ».' } },
      { t: 'La structure sélective', p: 'Quand le résultat dépend d’une condition, il faut un choix. Touche les deux branches.',
        v: { type: 'branch', cond: 'moyenne ≥ 10 ?', yes: ['Vrai', 'Écrire « Admis »'], no: ['Faux', 'Écrire « Non admis »'] },
        fact: { t: 'Une situation-problème efficace : une seule suite d’instructions ne suffit pas, plusieurs solutions existent, un jeu de tests permet de valider.', src: 'Meirieu (1987) ; MEN (2005)' },
        check: { q: 'Pour vérifier une structure conditionnelle, on doit :', o: ['Tester une seule valeur', 'Tester les deux chemins et les cas limites', 'Relire la syntaxe'], a: 1, why: 'Chaque branche et chaque seuil doivent être testés.' } },
      { t: 'Le jeu de tests aux seuils', p: 'Remise à partir de 200 DH et 500 DH. Les erreurs se cachent autour des seuils (< ou ≤ ?).',
        v: { type: 'line', min: 150, max: 550, marks: [[199, '199', 'Juste sous le 1er seuil'], [200, '200', 'Seuil exact : < ou ≤ ?'], [499, '499', 'Juste sous le 2e seuil'], [500, '500', 'Seuil exact']] },
        fact: { t: 'L’analyse des valeurs limites est une technique classique de test logiciel.', src: 'Myers (1979), The Art of Software Testing' },
        check: { q: 'Le jeu de tests le plus pertinent pour les seuils 200 et 500 :', o: ['100, 300, 600', '199, 200, 499, 500', '0, 1000'], a: 1, why: 'Il teste chaque seuil et la valeur juste en dessous.' } },
      { t: 'La pensée informatique', p: 'Quatre compétences mentales, utiles bien au-delà du code.',
        v: { type: 'grid', items: [['✂️', 'Décomposition', 'Découper un problème en sous-problèmes.'], ['🔁', 'Motifs', 'Repérer ce qui se répète.'], ['🎯', 'Abstraction', 'Garder l’essentiel, ignorer le détail.'], ['📋', 'Algorithme', 'Écrire la suite d’étapes.']] },
        fact: { t: 'En C, on compare deux chaînes avec strcmp(a, b) == 0, pas avec == qui compare des adresses.', src: 'Wing (2006) ; Kernighan & Ritchie (1988)' },
        check: { q: 'Découper un problème complexe en sous-problèmes relève de :', o: ['L’abstraction', 'La décomposition', 'La reconnaissance de motifs'], a: 1, why: 'C’est la décomposition.' } },
    ] },
  // =====================================================================
  { id: 'M4', group: 'M', lang: 'fr', icon: '🌐', color: '#6d3aa8', title: 'M4 · Réseaux et Internet', short: 'M4 · 14 h', weight: '14 h · réseau 4 h, Internet 10 h',
    lesson: [
      { t: 'Classer selon l’étendue', p: 'Le critère n’est pas le nombre de machines mais l’étendue géographique. 200 postes dans un bâtiment restent un LAN.',
        v: { type: 'rings', rings: [['PAN', 'Personnel : téléphone + montre.'], ['LAN', 'Local : la salle, l’établissement.'], ['MAN', 'Une ville.'], ['WAN', 'Un pays, le monde (Internet).']] },
        fact: { t: 'Un réseau local fonctionne sans Internet : il sert d’abord à partager des ressources (imprimante, fichiers).', src: 'Tanenbaum & Wetherall (2011)' },
        check: { q: 'Le critère de classement PAN / LAN / MAN / WAN est :', o: ['Le nombre d’ordinateurs', 'L’étendue géographique', 'La vitesse'], a: 1, why: 'C’est l’étendue géographique.' } },
      { t: 'La topologie en étoile', p: 'Tous les postes passent par un commutateur central. Touche le commutateur pour simuler une panne.',
        v: { type: 'star', center: ['Commutateur', 'S’il tombe en panne, tout le réseau s’arrête.'], nodes: ['Poste 1', 'Poste 2', 'Poste 3', 'Imprimante', 'Serveur', 'Poste 4'] },
        fact: { t: 'Le protocole TCP/IP permet l’interconnexion des réseaux qui forment Internet.', src: 'Tanenbaum & Wetherall (2011)' },
        check: { q: 'Dans une topologie en étoile, la panne du commutateur central provoque :', o: ['La panne d’un seul poste', 'L’arrêt de tout le réseau', 'Rien'], a: 1, why: 'Toutes les communications passent par lui.' } },
      { t: 'Internet n’est pas le Web', p: 'Internet est l’infrastructure ; le Web est un service qui l’utilise, comme la messagerie.',
        v: { type: 'versus', a: ['Internet', ['Réseau mondial de réseaux', 'Câbles, routeurs, TCP/IP', 'Infrastructure']], b: ['Web', ['Pages hypertextes', 'Consultées avec un navigateur', 'Un service parmi d’autres']] },
        fact: { t: 'Remédiation : trier des cartes « infrastructure » et « service ».', src: 'Berners-Lee (1999), Weaving the Web' },
        check: { q: 'Le Web est :', o: ['Le réseau Internet lui-même', 'Un service qui fonctionne sur Internet', 'Un navigateur'], a: 1, why: 'Le Web est un service parmi d’autres sur Internet.' } },
      { t: 'Choisir le service selon le besoin', p: 'On part toujours du besoin de communication ou d’information.',
        v: { type: 'grid', items: [['✉️', 'Messagerie', 'Asynchrone, avec pièce jointe : envoyer un exposé.'], ['💬', 'Chat', 'Synchrone : échanger en temps réel.'], ['🌍', 'Web', 'Consulter des pages hypertextes.'], ['🔎', 'Moteur de recherche', 'Trouver des pages ; le navigateur les affiche.']] },
        fact: { t: 'Esprit critique : vérifier l’auteur, la date, les sources et comparer plusieurs sites.', src: 'Wineburg & McGrew (2019)' },
        check: { q: 'Envoyer un exposé avec pièce jointe à l’enseignant relève :', o: ['Du chat', 'De la messagerie électronique', 'Du moteur de recherche'], a: 1, why: 'Échange asynchrone avec pièce jointe : messagerie.' } },
    ] },
  // =====================================================================
  { id: 'A1', group: 'A', lang: 'ar', icon: '🧠', color: '#6d3aa8', title: 'نظريات التعلم وعلم النفس التربوي', short: 'علم النفس', weight: '40 % من المكون الأول',
    lesson: LESSON_A1 },
  // =====================================================================
  { id: 'A2', group: 'A', lang: 'ar', icon: '👥', color: '#c8431a', title: 'سوسيولوجيا وسيكوسوسيولوجيا التربية', short: 'السوسيولوجيا', weight: '40 % من المكون الأول',
    lesson: LESSON_A2 },
  // =====================================================================
  { id: 'A3', group: 'A', lang: 'ar', icon: '⚖️', color: '#0a7467', title: 'الحقوق والواجبات والأخلاقيات المهنية · وضعيات مهنية', short: 'الأخلاقيات', weight: 'محور تكميلي',
    lesson: LESSON_A3 },
  // =====================================================================
  { id: 'A4', group: 'A', lang: 'ar', icon: '🏫', color: '#005ca9', title: 'الحياة المدرسية ومجالس المؤسسة ومشروعها · وضعيات مهنية', short: 'الحياة المدرسية', weight: 'محور تكميلي',
    lesson: [
      { img: 'card-A4-01', t: 'مجالس المؤسسة', p: 'لكل مجلس اختصاصه حسب النظام الأساسي الخاص بمؤسسات التربية والتعليم العمومي.',
        v: { type: 'grid', items: [['🏛️', 'مجلس التدبير', 'يصادق على برنامج العمل ويتتبع الأولويات.'], ['📚', 'المجلس التربوي', 'الشؤون التربوية والأنشطة الداعمة.'], ['🧪', 'المجالس التعليمية', 'تنسيق طرائق تدريس المادة وتقويمها.'], ['👨‍🎓', 'مجالس الأقسام', 'تتبع نتائج المتعلمين وسلوكهم ومسارهم.']] },
        fact: { t: 'المرسوم 2.02.376 (2002) بمثابة النظام الأساسي الخاص بمؤسسات التربية والتعليم العمومي.', src: 'المرسوم 2.02.376' },
        check: { q: 'المجلس الذي يناقش تنسيق طرائق تقويم مادة معينة:', o: ['مجلس التدبير', 'مجلس التعليم', 'مجلس القسم'], a: 1, why: 'المجالس التعليمية خاصة بالمادة.' } },
      { img: 'card-A4-02', t: 'دورة مشروع المؤسسة', p: 'كل مشروع يبدأ بتشخيص، ولا ينتهي إلا بتقويم الأثر.',
        v: { type: 'cycle', steps: [['التشخيص', 'تحديد الحاجات والأولويات.'], ['التخطيط', 'أهداف محددة وقابلة للقياس.'], ['التنفيذ', 'الأنشطة والأندية والورشات.'], ['التتبع والتقويم', 'مؤشرات الإنجاز والأثر.']] },
        fact: { t: 'غاية الحياة المدرسية: تنمية التعلمات والقيم والمشاركة.', src: 'وزارة التربية الوطنية (2008)، دليل الحياة المدرسية' },
        check: { q: 'في مشروع المؤسسة، الخطوة التي تسبق التخطيط:', o: ['التنفيذ', 'التشخيص وتحديد الأولويات', 'الحفل الختامي'], a: 1, why: 'لا تخطيط دون تشخيص.' } },
      { img: 'card-A4-03', t: 'مؤشر إنجاز أم مؤشر أثر؟', p: 'الأول يقيس ما فعلناه، والثاني يقيس ما تغير فعلا.',
        v: { type: 'versus', a: ['مؤشر إنجاز', ['ما نُفذ', 'عدد الورشات المنظمة', 'عدد المشاركين']], b: ['مؤشر أثر', ['ما تغير', 'انخفاض حوادث نشر الصور دون إذن', 'تحسن جودة المشاريع']] },
        fact: { t: 'مشاركة المتعلمين في اختيار الأنشطة تعزز الانخراط والدافعية.', src: 'Deci & Ryan (1985)' },
        check: { q: '«عدد الورشات المنظمة» هو مؤشر:', o: ['أثر', 'إنجاز', 'جودة'], a: 1, why: 'يقيس ما نُفذ، لا ما تغير.' } },
    ] },
  // =====================================================================
  { id: 'A5', group: 'A', lang: 'ar', icon: '🧭', color: '#2b3fc4', title: 'التوجيه والمشروع الشخصي للمتعلم', short: 'التوجيه', weight: 'محور تكميلي',
    lesson: [
      { img: 'card-A5-01', t: 'بناء المشروع الشخصي', p: 'التوجيه عملية مستمرة طوال المسار، والمشروع يُراجع كلما تغيرت اهتمامات المتعلم.',
        v: { type: 'cycle', steps: [['معرفة الذات', 'الميول والقدرات والقيم.'], ['استكشاف المسارات', 'معلومات رسمية ومحدثة.'], ['القرار المستنير', 'الجمع بين معرفة الذات والمعلومات.'], ['التخطيط', 'خطوات وأهداف متدرجة.'], ['المراجعة', 'تعديل المشروع عند تغير الاهتمامات.']] },
        fact: { t: 'نظرية سوبر: المسار المهني يتطور عبر مراحل الحياة.', src: 'Super (1980) ؛ Holland (1997)' },
        check: { q: 'أول مرحلة في بناء المشروع الشخصي:', o: ['اختيار الشعبة', 'معرفة الذات والميول', 'سؤال الأصدقاء'], a: 1, why: 'كل مشروع يبدأ من معرفة الذات.' } },
      { img: 'card-A5-02', t: 'دور أستاذ المعلوميات', p: 'لا يقرر بدل المتعلم، بل يكشف ميوله ويوجهه إلى معلومات موثوقة.',
        v: { type: 'versus', a: ['ممارسات سليمة', ['كشف الميول والمهارات', 'توجيه إلى المصادر الرسمية', 'ملف إنجاز رقمي للتأمل', 'صورة واقعية للمهن الرقمية']], b: ['أخطاء يجب تجنبها', ['ربط المهن بجنس المتعلم', 'وعود توظيف', 'فرض قرار على المتعلم أو الأسرة', 'الخلط بين الخطأ والهوية']] },
        fact: { t: 'عند خلاف المتعلم والأسرة: الإنصات للطرفين وعرض معلومات وبدائل دون فرض قرار.', src: 'Dweck (2006) ؛ Super (1980)' },
        check: { q: 'من الأخطاء الواجب تجنبها في التوجيه:', o: ['ربط المهن بجنس المتعلم', 'استعمال ملف الإنجاز', 'الاعتماد على المصادر الرسمية'], a: 0, why: 'التوجيه المنصف لا يربط المهن بالجنس.' } },
    ] },
  // =====================================================================
  { id: 'A6', group: 'A', lang: 'ar', icon: '♿', color: '#0e7490', title: 'التربية الدامجة والإنصاف والتكييف · وضعيات مهنية', short: 'الدمج', weight: 'محور تكميلي',
    lesson: [
      { img: 'card-A6-01', t: 'الدمج الحقيقي', p: 'الحضور في القاعة لا يكفي. الدمج يعني إزالة العوائق التي تمنع المشاركة.',
        v: { type: 'versus', a: ['إدماج شكلي', ['حضور دون مشاركة', 'الحواجز باقية', 'نفس التعليمات للجميع']], b: ['تربية دامجة', ['إزالة العوائق', 'مشاركة الجميع', 'تكييف دون المساس بالهدف']] },
        fact: { t: 'المشروع البيداغوجي الفردي هو الأداة الأساسية لتمدرس طفل في وضعية إعاقة.', src: 'UNESCO (1994) ؛ البرنامج الوطني للتربية الدامجة (2019)' },
        check: { q: 'حضور المتعلم دون إزالة الحواجز التي تمنع مشاركته:', o: ['تربية دامجة', 'إدماج شكلي', 'تفريق بيداغوجي'], a: 1, why: 'الحواجز باقية: إدماج شكلي.' } },
      { img: 'card-A6-02', t: 'التصميم الشامل للتعلم', p: 'ثلاثة مبادئ تجعل الدرس متاحا للجميع منذ البداية.',
        v: { type: 'grid', items: [['👁️', 'تنويع العرض', 'وسائل بصرية وسمعية ونصية.'], ['✍️', 'تنويع التعبير', 'طرق متعددة لإظهار التعلم.'], ['❤️', 'تنويع الانخراط', 'الاهتمام والمثابرة والتنظيم الذاتي.']] },
        fact: { t: 'معلومة يُعبَّر عنها باللون وحده حاجز بصري: نضيف تسميات ورموزا.', src: 'CAST (2018), UDL Guidelines 2.2' },
        check: { q: 'مبادئ التصميم الشامل للتعلم الثلاثة هي تنويع:', o: ['العرض والتعبير والانخراط', 'التقويم والدعم والعقاب', 'الوقت والمكان والأستاذ'], a: 0, why: 'هذه مبادئ UDL الثلاثة.' } },
      { img: 'card-A6-03', t: 'تكييف في Excel', p: 'إذا كان الهدف المقوَّم هو إنشاء صيغة، فالتكييف المقبول لا يمس هذه المهارة.',
        v: { type: 'flow', steps: [['ملاحظة', 'ما الحاجة؟ ضعف البصر.'], ['تحديد الحاجز', 'حاجز بصري، لا معرفي.'], ['التكييف', 'تكبير العرض ووقت إضافي، مع الحفاظ على المهارة.'], ['التتبع', 'إنجاز الجدول باستقلالية في وقت قريب من زملائه.']] },
        fact: { t: 'صعوبة استعمال الفأرة تُعالج باختصارات لوحة المفاتيح ومكان مناسب.', src: 'CAST (2018)' },
        check: { q: 'معيار نجاح التكييف:', o: ['إعفاء المتعلم من المهمة', 'تحسن إنجاز المتعلم واستقلاليته', 'خفض المعايير'], a: 1, why: 'التكييف ينجح إذا تحسن الإنجاز والاستقلالية.' } },
    ] },
  // =====================================================================
  { id: 'A7', group: 'A', lang: 'ar', icon: '📊', color: '#1f2f9b', title: 'الديداكتيك العام والتقويم والدعم', short: 'التقويم', weight: '20 % من المكون الأول',
    lesson: LESSON_A7 },
  // ===================================================================== S · دراسة وضعيات مهنية (الاختبار الثاني)
  { id: 'S1', group: 'S', lang: 'ar', icon: '🔎', color: '#6d3aa8', title: 'منهجية دراسة وضعية مهنية', short: 'المنهجية', weight: 'شكل الاختبار وقراءة الوضعية',
    lesson: LESSON_S1 },
  { id: 'S2', group: 'S', lang: 'ar', icon: '🗂️', color: '#005ca9', title: 'مشروع المؤسسة المندمج', short: 'مشروع المؤسسة', weight: 'موضوع 2025 · المذكرة 24×014',
    lesson: LESSON_S2 },
  { id: 'S3', group: 'S', lang: 'ar', icon: '📈', color: '#c8431a', title: 'المردودية الداخلية والافتحاص والتقويم', short: 'المردودية', weight: 'موضوع 2024 · مؤشرات 2025',
    lesson: LESSON_S3 },
  { id: 'S4', group: 'S', lang: 'ar', icon: '🤝', color: '#0a7467', title: 'الشراكة وجمعيات الآباء والتواصل', short: 'الشراكة', weight: 'موضوع 2023 · انفتاح 2025',
    lesson: LESSON_S4 },
  { id: 'S5', group: 'S', lang: 'ar', icon: '🧑‍🏫', color: '#2b3fc4', title: 'المهننة والقيادة التربوية ودور المدرس', short: 'المهننة', weight: 'موضوع 2022 · قيادة 2025',
    lesson: LESSON_S5 },
];

export const partById = (id) => PARTS.find((p) => p.id === id);
