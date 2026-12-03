// Fiches « leçon rapide » de chaque partie : l'essentiel de ce qu'interrogent les annales (examens d'aptitude
// 2021-2025, concours 2024-2026), en blocs interactifs (voir src/examen/notes.js). Chaque fiche se termine par les
// questions déjà tombées sur la partie (bloc « ann ») et renvoie aux annales probables 2026.

export const NOTES_PARTS = {
// ===================================================================== D · Didactique (français)
D1: { blocks: [
  { k:'nums', t:'Repères chiffrés', items:[
    ['3','dimensions','Orientations 2005 : scientifique, technique, sociétale.'],
    ['60 h','+ 8 h d’évaluation','TC : M1 8 h · M2 22 h · M3 16 h · M4 14 h.'],
    ['6','niveaux de Bloom','Taxonomie révisée (Anderson & Krathwohl, 2001) : mémoriser, comprendre, appliquer, analyser, évaluer, créer.'],
    ['3','composantes de Mager','Comportement observable + conditions + critère de réussite.'] ] },
  { k:'list', t:'Les trois échelles de la planification', items:[
    'Progression annuelle : ordre des modules et répartition horaire (le module 1 ouvre l’année).',
    'Séquence (unité, module) : objectifs, situations, évaluation diagnostique, formative, sommative.',
    'Séance (fiche) : objectif opérationnel, prérequis, déroulement (découverte → construction → institutionnalisation → application → évaluation), supports, durée.',
    'Alignement pédagogique (Biggs) : objectif, activité et évaluation visent la même chose.' ] },
  { k:'acc', t:'Concepts à maîtriser', items:[
    ['Transposition didactique (Chevallard)','Savoir savant → savoir à enseigner (programme) → savoir enseigné (classe). L’enseignant sélectionne, simplifie, organise, reformule (concours 2026, Q4).'],
    ['Objectif opérationnel (Mager)','Décrit le comportement attendu de l’élève, observable, avec conditions et critère (concours 2026, Q31).'],
    ['Bloom révisée','Analyser = décomposer et relier (Q32) ; Évaluer = juger selon des critères (Q33) ; Créer = niveau le plus élevé.'],
    ['Compétence (APC)','Savoir-agir complexe mobilisant des ressources en situation (Tardif, Roegiers) ; on l’évalue par une situation d’intégration.'],
    ['Situation-problème (Meirieu)','Obstacle à franchir, plusieurs solutions possibles, validation par l’élève (jeu de tests en algorithmique).'],
    ['Outil numérique et planification','Un outil (IA, simulateur, robot) se choisit pour sa contribution à l’objectif, pas pour sa nouveauté.'] ] },
  { k:'trap', t:'Pièges fréquents', items:[
    ['Évaluer est le niveau le plus élevé de Bloom révisée','Le plus élevé est Créer ; Évaluer vient juste avant.'],
    ['L’objectif opérationnel précise le contenu enseigné','Il précise le comportement attendu de l’élève.'],
    ['Planifier, c’est réguler','Planifier = anticiper avant la classe ; réguler = ajuster pendant ou après.'],
    ['Le TC enseigne les boucles','Module 3 du TC : séquentiel et sélectif seulement.'] ] },
] },
D2: { blocks: [
  { k:'acc', t:'Théorie des situations (Brousseau)', items:[
    ['Contrat didactique','Attentes réciproques, en grande partie implicites, entre enseignant, élève et savoir (concours 2026, Q5).'],
    ['Dévolution','L’enseignant fait accepter à l’élève la responsabilité du problème, sans imposer la procédure (Q23).'],
    ['Situation adidactique','L’élève agit sur un milieu qui rétroagit ; l’enseignant ne donne pas la solution (Q7).'],
    ['Institutionnalisation','L’enseignant donne un statut officiel au savoir construit, en fin d’activité.'],
    ['Effet Topaze','Questions de plus en plus faciles jusqu’à obtenir la réponse : la tâche perd son sens.'],
    ['Effet Jourdain','L’enseignant reconnaît un savoir savant dans une réponse banale de l’élève.'],
    ['Glissement métacognitif','L’étude des méthodes remplace celle du savoir visé (Q21).'],
    ['Tétraèdre didactique','Enseignant – élève – savoir + outil ou dispositif technologique (Q8).'] ] },
  { k:'tabs', t:'Approche, méthode, technique, modalité', tabs:[
    ['Approche',['Choix global qui oriente tout l’enseignement.','Exemples : approche par compétences, par problèmes, par projet, inclusive.']],
    ['Méthode',['Démarche organisée pour faire apprendre.','Exemples : expositive, démonstrative, interrogative, active, inductive, déductive.']],
    ['Technique',['Outil concret au service d’une méthode.','Exemples : questionnement oral, brainstorming, schéma, débat, jeu de rôle (concours 2026, Q42).']],
    ['Modalité',['Façon d’organiser l’activité.','Exemples : travail individuel, en binômes, en groupes (Q45), en classe entière.']] ] },
  { k:'list', t:'Gérer la classe d’informatique', items:[
    'Brainstorming : en début de séance, sans jugement, pour faire émerger les représentations (Q36, Q39).',
    'Collaborer = construire ensemble une même solution ; coopérer = se répartir les tâches (Q35).',
    'Étayage (Bruner) : aide ajustée qui se retire progressivement ; ce n’est pas faire à la place.',
    'Classe inversée : apports avant la classe, pratique et accompagnement individualisé en classe (Q34).',
    'Robot programmable : rétroaction visible de chaque modification du programme.',
    'IA générative : faire expliquer, tester et justifier le code obtenu.' ] },
  { k:'trap', t:'Pièges fréquents', items:[
    ['Guider par des questions jusqu’à la procédure attendue = dévolution','C’est reprendre le problème (risque d’effet Topaze).'],
    ['Découper le programme puis assembler = collaboratif','C’est coopératif ; collaborer suppose une co-construction.'],
    ['Le questionnement oral est une méthode','Dans une méthode interrogative, il est une technique.'] ] },
] },
D3: { blocks: [
  { k:'tabs', t:'Fonctions de l’évaluation', tabs:[
    ['Diagnostique',['Avant l’apprentissage.','Repérer acquis et lacunes pour ajuster (concours 2026, Q16).']],
    ['Formative',['Pendant l’apprentissage.','Informer l’élève et l’enseignant pour réguler (Scriven, Bloom) ; feedback (Q25).']],
    ['Sommative',['En fin de séquence.','Faire le bilan des acquis.']],
    ['Certificative / pronostique',['Certificative : attester officiellement (diplôme).','Pronostique : prédire une réussite pour orienter ou sélectionner.']] ] },
  { k:'nums', t:'Régulations (Allal)', items:[
    ['Avant','proactive','Anticiper : prédire les erreurs avant d’exécuter un programme (Q24).'],
    ['Pendant','interactive','Ajuster au fil des échanges en classe.'],
    ['Après','rétroactive','Revenir sur les erreurs constatées après un contrôle.'] ] },
  { k:'acc', t:'Docimologie et qualité de la mesure', items:[
    ['Fidélité','Même résultat quel que soit le correcteur ou le moment ; améliorée par une grille critériée commune.'],
    ['Validité','L’épreuve mesure bien ce qu’elle vise ; une compétence se mesure par une tâche de production.'],
    ['Effets parasites','Halo (un trait de l’élève influence la note), contraste ou ordre (copie jugée par rapport à la précédente), stéréotypie, Pygmalion (attentes).'],
    ['Grille critériée et règles de Roegiers','3/4 des points aux critères minimaux, 1/4 au perfectionnement ; critère maîtrisé si réussi 2 fois sur 3.'],
    ['Feedback efficace (Hattie & Timperley)','Où vais-je ? Où en suis-je ? Comment avancer ? « Faux » seul ne suffit pas.'],
    ['Correction automatique et IA','L’enseignant contrôle les critères et garde la décision finale.'] ] },
  { k:'trap', t:'Pièges fréquents', items:[
    ['Test de début d’unité = pronostique','C’est diagnostique ; la pronostique sert à orienter.'],
    ['Deux correcteurs en désaccord = problème de validité','C’est un problème de fidélité.'] ] },
] },
D4: { blocks: [
  { k:'list', t:'La démarche de remédiation', items:[
    '1. Repérer l’erreur (évaluation formative ou contrôle).',
    '2. Analyser sa nature : représentation, procédure, consigne mal comprise, surcharge cognitive…',
    '3. Choisir une activité différente qui agit sur la cause (conflit cognitif, trace, manipulation, jeu de tests).',
    '4. Vérifier que l’erreur a disparu dans une situation nouvelle.' ] },
  { k:'acc', t:'Obstacles et erreurs', items:[
    ['Obstacle ontogénique','Lié au développement cognitif de l’élève (concours 2026, Q6).'],
    ['Obstacle didactique','Créé par les choix d’enseignement (exemple unique, analogie mal maîtrisée).'],
    ['Obstacle épistémologique','Connaissance antérieure valide ailleurs qui gêne la nouvelle : = mathématique contre = d’affectation (Q10).'],
    ['Conception persistante','Une idée qui résiste aux contre-exemples fait obstacle à la construction du concept (Q50).'],
    ['Statut de l’erreur (Astolfi)','L’erreur est un indicateur des processus de pensée, à analyser.'],
    ['Conflit cognitif','Confronter la conception à une observation qui la contredit : même smartphone, autre réseau, autre adresse IP.'] ] },
  { k:'trap', t:'Ne pas confondre', items:[
    ['Remédiation','Traiter une difficulté identifiée par une activité ciblée (Q17, Q53).'],
    ['Régulation','Ajuster en continu l’enseignement ou l’apprentissage.'],
    ['Différenciation','Varier les parcours pour tous selon les profils, objectifs communs.'],
    ['Consolidation','Renforcer un acquis juste, non une erreur.'] ] },
  { k:'list', t:'Erreurs typiques en informatique', items:[
    'Confusion RAM / stockage ; copier / déplacer ; Internet / Web.',
    '= et == en C ; x ← x + 1 jugé « impossible » ; variable qui « garde » ses anciennes valeurs.',
    'Programme compilé = programme juste (Q15) : faire construire un jeu de tests.',
    'Référence relative au lieu de $B$1 ; seuil > au lieu de ≥.',
    'Adresse IP vue comme identité fixe du téléphone (situation 1 du concours 2026).' ] },
] },
// ===================================================================== M · Programme du TC (français)
M1: { blocks: [
  { k:'nums', t:'Le module en bref', items:[
    ['8 h','module 1','Définitions (2 h), structure de l’ordinateur (4 h), logiciels et domaines (2 h).'],
    ['3','cases','Entrée → traitement → sortie : le schéma qui structure tout.'],
    ['2','familles de logiciels','Logiciel de base (système d’exploitation) et logiciels d’application.'] ] },
  { k:'acc', t:'Contenus et pièges', items:[
    ['Information et traitement automatique','L’informatique traite l’information de façon automatique ; le mot-clé didactique est « automatique ».'],
    ['Composants','Unité centrale (processeur, RAM volatile, ROM), périphériques d’entrée, de sortie, d’entrée-sortie (écran tactile), stockage.'],
    ['RAM / stockage','La RAM garde les données en cours et s’efface ; le stockage garde les fichiers.'],
    ['IA et applications','Un assistant d’IA reste une application : entrée (question), traitement (serveurs), sortie (réponse).'] ] },
  { k:'trap', t:'Représentations à faire évoluer', items:[
    ['« L’IA comprend comme un humain »','Elle produit du texte probable ; on le montre en analysant ses erreurs (conflit cognitif).'],
    ['« Il faut ajouter de la RAM pour garder les photos »','Les photos vont dans le stockage ; la RAM est volatile.'] ] },
] },
M2: { blocks: [
  { k:'bar', t:'Les 22 heures du module 2', unit:'heures', items:[
    ['SE','Système d’exploitation',1,6,'Fichiers, dossiers, arborescence, copier ou déplacer, chemins.'],
    ['TdT','Traitement de texte',7,16,'Saisie, mise en forme (styles), production selon un cahier des charges.'],
    ['Tableur','Tableur',17,22,'Formules, recopie, références relatives et absolues, graphiques.'] ] },
  { k:'list', t:'Points didactiques', items:[
    'Évaluer le produit ET la procédure : un titre centré avec des espaces cache une procédure fragile.',
    'Situation authentique : organiser une arborescence réelle, un espace cloud partagé avec des droits d’accès.',
    'Tableur : la cellule fixe (taux) rend nécessaire la référence absolue $B$1 (variable didactique).',
    'Quand un outil (modèle, IA) produit à la place de l’élève, observer la démarche et faire expliquer les choix.' ] },
] },
M3: { blocks: [
  { k:'bar', t:'Les 16 heures du module 3', unit:'heures', items:[
    ['Notion','Notion d’algorithme',1,4,'Données, traitement, résultats ; variables, types, affectation.'],
    ['Structures','Structures de contrôle',5,10,'Séquentielle et sélective (si… alors… sinon).'],
    ['Langage','Langages de programmation',11,16,'Transcrire, exécuter, corriger ; langage structuré au choix.'] ] },
  { k:'acc', t:'À retenir', items:[
    ['Pas de boucles au TC','Le programme s’arrête aux structures séquentielle et sélective.'],
    ['Affectation','x ← x + 1 : on calcule à droite puis on range à gauche ; la trace des variables corrige les conceptions.'],
    ['Jeu de tests','Tester chaque branche et chaque borne (199, 200, 499, 500).'],
    ['Pensée computationnelle (Wing)','Décomposition, motifs, abstraction, algorithme (concours 2026, Q9).'],
    ['Compilation','Le compilateur vérifie la syntaxe, pas la logique (Q15).'],
    ['= et ==','Obstacle épistémologique venu des mathématiques (Q10).'] ] },
  { k:'trap', t:'IA et algorithmique', items:[
    ['Adopter la solution d’une IA telle quelle','La faire réécrire avec les structures du programme et la tester.'] ] },
] },
M4: { blocks: [
  { k:'nums', t:'Le module en bref', items:[
    ['14 h','module 4','Réseau local 4 h, Internet 10 h.'],
    ['4','étendues','PAN, LAN, MAN, WAN : critère = étendue géographique.'] ] },
  { k:'acc', t:'Contenus clés', items:[
    ['Topologies','Étoile (commutateur central : sa panne arrête tout), bus, anneau.'],
    ['Adresse IP','Attribuée par le réseau (souvent DHCP), elle change d’un réseau à l’autre ; ce n’est pas une identité fixe (situation 1 du concours 2026).'],
    ['Internet / Web','Internet est l’infrastructure ; le Web, un service parmi d’autres (messagerie, chat…).'],
    ['Citoyenneté numérique','Analyser une situation sous ses dimensions éthiques, sociales et sécuritaires (Q22).'],
    ['Hameçonnage','Lien, pièce jointe, urgence, expéditeur douteux ; démarche d’investigation sur un cas réel (Q55-Q60).'],
    ['IA et données','Ne pas confier de données personnelles à un service en ligne (loi 09.08).'] ] },
  { k:'list', t:'Le concours 2026 sur ce module', items:[
    'Situation 1 : représentations de l’adresse IP (identifiant permanent, erreur conceptuelle, obstacle, variable didactique = le réseau, conflit cognitif, remédiation, procédural sans conceptuel).',
    'Situation 2 : courriel suspect (étude de cas, démarche investigative, enseignant accompagnateur, confrontation des raisonnements, argumentation).' ] },
] },
// ===================================================================== A · علوم التربية (عربية)
A1: { blocks: [
  { k:'tabs', t:'أربعة أسماء لا تُخلط', tabs:[
    ['بياجي',['التعلم إعادة تنظيم للخطاطات بفعل نشاط المتعلم (مباراة 2026، Q61).','استيعاب، ملاءمة (تعديل الخطاطة، Q78)، توازن؛ الصراع المعرفي محرك التعلم (Q62).','4 مراحل: حسية حركية، ما قبل العمليات، العمليات الملموسة، العمليات الصورية.']],
    ['فيغوتسكي',['منطقة النمو القريب: بين ما ينجزه المتعلم وحده وما ينجزه بمساعدة (Q63).','اللغة أداة وسيطة لبناء التفكير (Q66).','التعلم يسبق النمو ويقوده.']],
    ['برونر',['السند (étayage): مساعدة مؤقتة تُسحب تدريجيا (Q64).','أنماط التمثل: عملي ← أيقوني ← رمزي.','المنهاج الحلزوني والتعلم بالاكتشاف.']],
    ['أوزوبل',['التعلم ذو المعنى: ربط جوهري بين الجديد والمعارف السابقة (Q68).','المنظمات المتقدمة.']] ] },
  { k:'acc', t:'مفاهيم أخرى من المواضيع', items:[
    ['ما وراء المعرفة','وعي المتعلم بعملياته المعرفية وتنظيمها: تخطيط، مراقبة، تقويم (Q71، Q74، Q101).'],
    ['العائق الإبستمولوجي (باشلار)','معرفة سابقة من الحس المشترك تقاوم المفهوم الجديد (Q99).'],
    ['المنظور المعرفي','التعلم معالجة للمعلومات وتنظيمها واسترجاعها (Q67).'],
    ['سيغلر','الأمواج المتداخلة: استراتيجيات تتعايش ويتغير تواترها.'] ] },
  { k:'trap', t:'فخاخ', items:[
    ['منطقة النمو القريب: ما يعجز عنه حتى مع المساعدة','ما ينجزه بالمساعدة؛ ما يعجز عنه رغمها خارج المنطقة.'],
    ['الملاءمة = إدماج تجربة دون تغيير الخطاطة','هذا الاستيعاب؛ الملاءمة تعديل الخطاطة.'] ] },
] },
A2: { blocks: [
  { k:'acc', t:'سوسيولوجيا التربية', items:[
    ['بورديو وباسرون','الرأسمال الثقافي، العنف الرمزي، الهابيتوس، المدرسة تعيد إنتاج اللامساواة وتضفي عليها الشرعية (Q88).'],
    ['بودلو وإستابليه (1971)','المدرسة الرأسمالية منقسمة إلى شبكتين (Q96).'],
    ['بيكر (Becker)','الوصم: أحكام المدرسين وتصنيفاتهم تصنع الفشل (Q103).'],
    ['غوفمان','الوصمة: الجسد، الشخصية، القبيلة (Q93).'],
    ['فريدمان','المدرسة الموازية: الإعلام والمحيط (Q75)؛ إيليتش: مجتمع بلا مدارس.'],
    ['ديوي','«المدرسة والمجتمع» (Q86)، التعلم بالعمل.'] ] },
  { k:'acc', t:'دينامية الجماعة والتواصل', items:[
    ['ليفين','أنماط القيادة: سلطوي (إنتاج مرتفع بحضور المدرس وتوتر بعد خروجه، Q118)، ديمقراطي، فوضوي.'],
    ['مورينو','السوسيومترية والسوسيوغرام: التجاذب والتنافر (Q87، Q95).'],
    ['رينجلمان','كبر المجموعة ← تراجع جهد الفرد (Q104)؛ كولر عكسه.'],
    ['التعلم التعاوني','الاعتماد المتبادل الإيجابي والمسؤولية الفردية (Q81).'],
    ['شانون وويفر','مرسل، ترميز، قناة، تشويش، فك الترميز، مستقبل.'] ] },
] },
A3: { blocks: [
  { k:'link', to:'REF', x:'كل أرقام القانون الإطار 51.17 والرؤية 2015-2030 والقانون 59.21 وخارطة الطريق في بطاقة «مرجعيات الإصلاح» التفاعلية.' },
  { k:'nums', t:'أرقام المرجعيات', items:[
    ['10 / 59','أبواب / مواد','القانون الإطار 51.17 (ظهير 1.19.113، 9 غشت 2019).'],
    ['4 / 23','فصول / رافعات','الرؤية الاستراتيجية 2015-2030.'],
    ['10 / 113','أبواب / مواد','القانون 59.21 المتعلق بالتعليم المدرسي (2026).'] ] },
  { k:'acc', t:'الأخلاقيات المهنية', items:[
    ['صورة التلميذ ومعطياته','معطى شخصي (القانون 09.08): إذن الأولياء، قناة مؤسسية، غرض تربوي.'],
    ['التواصل الرقمي','قنوات مؤسسية، لغة مهنية، احترام الخصوصية، عدم إقحام التلاميذ في الحسابات الشخصية.'],
    ['ميثاق المتعلم (المادة 26)','حقوق المتعلم وواجباته، جزء من النظام الداخلي.'],
    ['الحياد والإنصاف','معاملة متساوية، تقويم منصف، عدم التمييز (الإنصاف في المادة 2).'],
    ['التسلسل المرجعي','الدستور ← القانون الإطار (تشريعي) ← الرؤية (توجيهي) ← القوانين والمراسيم ← المذكرات.'] ] },
] },
A4: { blocks: [
  { k:'tabs', t:'مجالس المؤسسة', tabs:[
    ['مجلس التدبير',['يصادق على مشروع المؤسسة وبرنامج العمل السنوي ويتتبع تنفيذهما.','يدرس النظام الداخلي والشراكات والحاجات.']],
    ['المجلس التربوي',['يعد مشروع المؤسسة ويقترح الأنشطة التربوية والموازية.','ينسق بين المجالس التعليمية.']],
    ['المجالس التعليمية',['مجلس لكل مادة: البرمجة، التنسيق، اختيار الوسائل، تقويم التعلمات.']],
    ['مجالس الأقسام',['تتبع التلاميذ، الدعم، قرارات الانتقال والتوجيه.']] ] },
  { k:'acc', t:'الحياة المدرسية', items:[
    ['القيادة الموزعة','قرار مقتسم وأدوار متكاملة بين المدير والأساتذة والشركاء (مباراة 2026، Q90).'],
    ['التنمر (أولويس)','أفعال سلبية مقصودة متكررة ضمن علاقة مختلة القوة (Q119)؛ والإلكتروني امتداد له.'],
    ['القانون 59.21','نظام للرصد المبكر للمهددين بالانقطاع (المادة 15)؛ جمعيات: الآباء، الارتقاء بالحياة المدرسية والأنشطة المندمجة، الرياضة المدرسية (المادة 36).'],
    ['الأندية','فضاء للأنشطة المندمجة (نادي البرمجة والروبوتيك) يقرر بشكل تشاركي.'] ] },
] },
A5: { blocks: [
  { k:'tabs', t:'السلوكية والتعلم الاجتماعي', tabs:[
    ['سكينر',['التعزيز الإيجابي يضيف مثيرا محببا؛ التعزيز السلبي يسحب مثيرا مزعجا؛ كلاهما يزيد السلوك (Q65).','العقاب يخفض احتمال السلوك.','جدول التعزيز المتغير يقاوم الانطفاء.']],
    ['بافلوف',['الإشراط الكلاسيكي: اقتران مثير شرطي بمثير طبيعي.']],
    ['باندورا',['التعلم بملاحظة نموذج دون تعزيز مباشر (Q69).','التعزيز البديل (Q91).','الفعالية الذاتية: اعتقاد بالقدرة على النجاح (Q73)؛ أقوى مصادرها تجارب التمكن.']] ] },
  { k:'acc', t:'الدماغ والذاكرة والوجدان', items:[
    ['الذاكرة العاملة','احتفاظ مؤقت بالمعلومات ومعالجتها (Q117)، محدودة السعة.'],
    ['الحمل المعرفي (سويلر)','مهمة معقدة تتجاوز سعة الذاكرة العاملة (Q70، Q97) ← تجزئة ودعامات.'],
    ['الوظائف التنفيذية','الانتباه، الكف، المرونة (Q72)؛ تعدد المهام الرقمية يرهقها.'],
    ['غولمان','الذكاء العاطفي: الوعي بالذات، الضبط، الدافعية، التعاطف، المهارات الاجتماعية.'],
    ['إريكسون','المراهقة: الهوية مقابل تشتت الأدوار.'],
    ['فرويد','آليات الدفاع: التسامي (توجيه الدوافع نحو أنشطة مقبولة، Q94)، الإسقاط، الكبت…'] ] },
] },
A6: { blocks: [
  { k:'trap', t:'إدماج أم دمج؟', items:[
    ['الإدماج','يدخل التلميذ نظاما ثابتا وعليه أن يتكيف.'],
    ['الدمج (inclusion)','المدرسة ترصد الحواجز التي تصنعها البيئة وتزيلها (مباراة 2026، Q83).'] ] },
  { k:'acc', t:'التفريق والإنصاف', items:[
    ['البيداغوجيا الفارقية','أهداف مشتركة، إيقاعات ومسارات ودعامات متنوعة (Q80)؛ لا منهاج لكل تلميذ ولا خفض للمتطلبات.'],
    ['التصميم الشامل للتعلم','تعدد وسائل التمثيل والتعبير والانخراط منذ التخطيط.'],
    ['TaRL','تشخيص ثم تجميع حسب المستوى الفعلي في التعلمات الأساس (مؤسسات الريادة).'],
    ['تكافؤ الفرص','إزالة الحواجز غير العادلة أمام تعلم الجميع (Q89).'],
    ['المادة 25 من القانون الإطار','مخطط وطني متكامل للتربية الدامجة في أجل 3 سنوات.'] ] },
] },
A7: { blocks: [
  { k:'acc', t:'التخطيط', items:[
    ['ماجر','الهدف الإجرائي: أداء + شروط + معيار (Q102).'],
    ['بلوم المنقحة','أعقد مستوى: الإبداع (Q79).'],
    ['كراثوول (الوجداني)','التلقي، الاستجابة، التثمين، التنظيم، التطبع بالقيمة (Q120: المبادرة والدفاع عن القيمة = تثمين).'],
    ['التدريس الصريح','نمذجة ← ممارسة موجهة ← ممارسة مستقلة (Q85).'],
    ['القسم المعكوس','المحتوى قبل الحصة، والتطبيق والمواكبة أثناءها (Q82).'] ] },
  { k:'acc', t:'التقويم والدوسيمولوجيا', items:[
    ['الثبات والصدق','الثبات: النتيجة نفسها مع مصحح آخر (Q98)؛ الصدق: قياس ما يُراد قياسه.'],
    ['أثر التباين','ورقة متوسطة بعد ورقة ممتازة تُنقط أقل (Q76).'],
    ['بييرون','مؤسس الدوسيمولوجيا (Q116).'],
    ['روجيرز','3/4 للحد الأدنى و1/4 للإتقان، ومعيار محقق في 2 من 3 فرص.'] ] },
] },
// ===================================================================== S · دراسة وضعيات مهنية (عربية)
S1: { blocks: [
  { k:'link', to:'REF', x:'الإطار العام لأي وضعية = الإصلاح ومرجعياته: افتح بطاقة «مرجعيات الإصلاح».' },
  { k:'list', t:'خطوات الجواب في الاختبار الثاني', items:[
    '1. قراءة الوضعية مرتين: الفاعلون، المعطيات الرقمية، المشكل.',
    '2. الإطار العام: ربط الوضعية بالإصلاح (الرؤية 2015-2030، القانون الإطار 51.17، خارطة الطريق 2022-2026، القانون 59.21).',
    '3. الإشكالية: سؤال مركزي مفتوح يجمع عناصر الوضعية.',
    '4. التحليل: الأسباب والعوامل، معززة بالمؤشرات والمرجعيات.',
    '5. الحلول: واقعية، تشاركية، مؤطرة مرجعيا، مع المتدخلين وأدوارهم ومؤشرات التتبع.' ] },
  { k:'trap', t:'أخطاء شائعة', items:[
    ['تلخيص الوضعية بدل تحديد إطارها','الإطار = سياق الإصلاح ومرجعياته.'],
    ['حلول تتطلب الوزارة أو تمويلا ضخما','حلول في حدود المؤسسة ومجالسها وشركائها.'] ] },
] },
S2: { blocks: [
  { k:'p', x:'المادة 2 من القانون الإطار: مشروع المؤسسة «الإطار المنهجي الموجه لمجهودات جميع الفاعلين التربويين والشركاء» و«الآلية العملية» لتحسين جودة التعلمات؛ والمادة 33 من القانون 59.21 تحيل تفاصيله إلى نص تنظيمي.' },
  { k:'list', t:'دورة المشروع', items:[
    'التشخيص التشاركي: المؤشرات، أداة SWOT، الأولويات.',
    'التخطيط: أهداف ومؤشرات SMART (قيمة الانطلاق، القيمة المستهدفة، الأجل).',
    'التنفيذ: أدوار المجالس والأساتذة والشركاء.',
    'التتبع والتقويم: مؤشرات، تقارير، تعديل.' ] },
  { k:'tabs', t:'أدوار المجالس في المشروع', tabs:[
    ['مجلس التدبير',['يصادق ويتتبع التنفيذ ويقوم.']],
    ['المجلس التربوي',['يعد المشروع ويقترحه.']],
    ['الشركاء',['جمعية الآباء، الجماعات الترابية، المقاولات بموجب اتفاقيات.']] ] },
] },
S3: { blocks: [
  { k:'acc', t:'المفاهيم', items:[
    ['المردودية الداخلية','النجاح، التكرار، الانقطاع، مدة إتمام السلك.'],
    ['المردودية الخارجية','اندماج الخريجين المهني والاجتماعي.'],
    ['التقييم الداخلي والخارجي (المادة 54)','الداخلي: الوزارة؛ الخارجي: المجلس الأعلى للتربية والتكوين والبحث العلمي.'],
    ['الافتحاص','فحص منهجي للأداء من أجل التحسين لا الزجر.'],
    ['التقييمات الدولية','PISA (15 سنة)، TIMSS (الرياضيات والعلوم)، PIRLS (القراءة).'],
    ['خارطة الطريق 2022-2026','70% تحكم في التعلمات الأساس، تقليص الهدر بالثلث، مضاعفة الأنشطة الموازية.'] ] },
] },
S4: { blocks: [
  { k:'acc', t:'الشراكة والانفتاح', items:[
    ['المادة 6','الإصلاح مسؤولية مشتركة بين الدولة والأسرة والمجتمع المدني والفاعلين الاقتصاديين والاجتماعيين.'],
    ['المادة 46','تنويع التمويل بإسهام الجماعات الترابية والمؤسسات العمومية والقطاع الخاص.'],
    ['القانون 59.21 (المادة 36)','قوانين أساسية نموذجية لجمعية الآباء وجمعية الارتقاء بالحياة المدرسية وجمعية الرياضة المدرسية.'],
    ['شروط الشراكة','اتفاقية مكتوبة، مصلحة المتعلم، حماية المعطيات (09.08)، حياد المؤسسة، مصادقة مجلس التدبير.'],
    ['إشراك الأسرة','تواصل منتظم وإيجابي عبر قنوات مؤسسية.'] ] },
] },
S5: { blocks: [
  { k:'acc', t:'المهننة والقيادة', items:[
    ['النظام الأساسي','المرسوم 2.24.140 (2024) عوض المرسوم 2.02.854 (2003).'],
    ['المادتان 37 و38','دلائل مرجعية للوظائف والكفاءات؛ التكوين الأساسي شرط لازم.'],
    ['الممارس التأملي (شون)','التأمل في الفعل وحول الفعل.'],
    ['التكوين المستمر','ذاتي وتشاركي: مجموعات الممارسة المهنية، تبادل الموارد، البحث التدخلي.'],
    ['القيادة التربوية','المدرس فاعل في المجالس والمشروع؛ قيادة موزعة.'] ] },
] },
};
