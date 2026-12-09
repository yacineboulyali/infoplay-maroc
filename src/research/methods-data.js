export const lessons = [
  {
    title: ['Du sujet à la question', 'من الموضوع إلى سؤال البحث'],
    intro: ['Un sujet désigne un domaine. Le problème décrit une difficulté. La question précise ce que tu veux établir. Une hypothèse propose une réponse que les données peuvent mettre à l’épreuve.', 'الموضوع يحدد المجال، والإشكالية تصف الصعوبة، والسؤال يحدد ما تريد معرفته، والفرضية تقترح إجابة يمكن اختبارها بالبيانات.'],
    steps: ['Sujet · IA et formation', 'Problème · réponses difficiles à vérifier', 'Question · effet des extraits', 'Hypothèse · hausse du taux de réponses soutenues'],
    exercises: [
      ['Classe « IA en formation », « réponses invérifiables » et « les extraits augmentent-ils le taux de réponses soutenues ? ».', 'صنّف العبارات إلى موضوع وإشكالية وسؤال.', 'Sujet, problème, question, dans cet ordre.'],
      ['Précise la question en nommant le corpus, les conditions et la mesure.', 'حدّد مجموعة الوثائق وشروط المقارنة ومقياس التقييم.', 'Sur 100 questions bilingues, comparer le même assistant avec et sans extraits et mesurer la proportion de réponses soutenues.'],
      ['Formule une hypothèse et donne un résultat qui irait à son encontre.', 'صغ فرضية واذكر نتيجة تخالفها.', 'On prévoit une hausse avec extraits. Un taux égal ou inférieur va à l’encontre de cette prédiction sur les données observées.'],
    ],
  },
  {
    title: ['Lire et comparer les articles', 'قراءة المقالات ومقارنتها'],
    intro: ['Repère la question, les données, la méthode, le résultat et les limites. Une revue systématique fixe un protocole de recherche et des critères de sélection avant le tri des études.', 'استخرج سؤال الدراسة وبياناتها ومنهجها ونتائجها وحدودها. حدّد بروتوكول البحث ومعايير الاختيار قبل فرز الدراسات في المراجعة المنهجية.'],
    steps: ['Question de revue', 'Requête documentaire', 'Sélection par critères', 'Matrice des études'],
    exercises: [
      ['Deux systèmes répondent à 80 questions. Celui avec extraits obtient le meilleur taux. Que vérifier dans l’article ?', 'أجاب نظامان عن 80 سؤالًا. تفوّق النظام الذي يستخدم المقتطفات. ما الذي تتحقق منه في المقال؟', 'Vérifie si le modèle, les questions et la notation étaient identiques.'],
      ['Écris une requête sur les assistants documentaires en arabe et fixe deux critères d’inclusion.', 'اكتب استعلامًا للبحث عن المساعدات الوثائقية بالعربية ومعيارين للإدراج.', 'Exemple de requête : (RAG OR document question answering) AND Arabic. Inclure les études avec un corpus arabe et une mesure explicite du soutien par les sources.'],
      ['Compare trois articles par langue, corpus, méthode et mesure. Formule une lacune.', 'قارن ثلاثة مقالات حسب اللغة والبيانات والمنهج والمقياس، ثم صغ فجوة بحثية.', 'Situe la lacune dans les études lues, par exemple une mesure présente en français mais absente pour l’arabe dans ces trois études.'],
    ],
  },
  {
    title: ['Concevoir une expérience', 'تصميم تجربة'],
    intro: ['Dans une comparaison contrôlée, fais varier le facteur étudié. Garde les mêmes questions et le même modèle. Fixe une règle de notation et réserve un jeu de test pour l’évaluation finale.', 'غيّر العامل المدروس وحده في المقارنة المضبوطة، وثبّت النموذج والأسئلة. حدّد قاعدة التقييم واحتفظ بمجموعة اختبار للتقييم النهائي.'],
    steps: ['Hypothèse', 'Même modèle et mêmes questions', 'Avec ou sans extraits', 'Évaluation commune'],
    exercises: [
      ['Identifie le facteur manipulé et la mesure de résultat.', 'حدّد العامل الذي تغيّره ومقياس النتيجة.', 'Facteur : présence des extraits. Mesure : proportion des réponses dont les affirmations essentielles sont soutenues.'],
      ['Une réponse exacte cite un passage hors sujet. Comment la noter ?', 'إجابة صحيحة تستشهد بمقطع غير ذي صلة. كيف تقيّمها؟', 'Correcte sur le fond, sans soutien par le passage cité. Note les deux dimensions séparément.'],
      ['Le système est réglé après lecture des erreurs du test. Comment réparer le protocole ?', 'تم تعديل النظام بعد الاطلاع على أخطاء الاختبار. كيف تصلح البروتوكول؟', 'Utilise ces questions pour le développement et estime le score final sur un jeu réservé après les réglages.'],
    ],
  },
  {
    title: ['Interpréter les résultats quantitatifs', 'تفسير النتائج الكمية'],
    intro: ['Un taux divise le nombre de succès par le nombre de questions. Un écart entre taux s’exprime en points de pourcentage. Dans une étude observationnelle, des facteurs comme la difficulté peuvent expliquer une association.', 'النسبة تساوي عدد النجاحات مقسومًا على عدد الأسئلة. يعبّر عن الفرق بين النسب بالنقاط المئوية. قد تفسّر عوامل مثل صعوبة الأسئلة الارتباط في دراسة رصدية.'],
    steps: ['Compter', 'Calculer les taux', 'Mesurer l’écart', 'Délimiter la conclusion'],
    exercises: [
      ['Calcule l’écart entre 20 et 35 réponses soutenues sur 50 questions.', 'احسب الفرق بين 20 و35 إجابة مدعومة من أصل 50 سؤالًا.', '40 % et 70 %, soit +30 points de pourcentage.'],
      ['Sur les mêmes questions, 33 résultats s’améliorent et 8 se détériorent. Quel est le gain net ?', 'في الأسئلة نفسها تحسنت 33 نتيجة وتراجعت 8. ما صافي التحسن؟', '25 réponses soutenues de plus. Les deux nombres montrent que le gain global masque des détériorations.'],
      ['Les documents longs sont associés à plus d’erreurs. Quelle autre variable étudier ?', 'ترتبط الوثائق الطويلة بأخطاء أكثر. ما المتغير الآخر الذي يمكن دراسته؟', 'La difficulté des questions. Compare des questions de difficulté similaire dans un même domaine.'],
    ],
  },
  {
    title: ['Entretiens et méthodes mixtes', 'المقابلات والمناهج المختلطة'],
    intro: ['Un entretien explore les pratiques et les raisons. Un code résume une idée dans un extrait. Une méthode mixte met ces observations en relation avec des mesures pour éclairer une même question.', 'تستكشف المقابلة الممارسات وأسبابها. يلخّص الرمز فكرة من مقتطف. يربط المنهج المختلط هذه الملاحظات بالقياسات للإجابة عن سؤال مشترك.'],
    steps: ['Question ouverte', 'Extrait anonymisé', 'Code et thème', 'Lien avec les mesures'],
    exercises: [
      ['Réécris « Pourquoi les citations rendent-elles l’assistant plus fiable ? » en question ouverte.', 'حوّل هذا السؤال الموجّه إلى سؤال مفتوح حول استخدام الإحالات.', 'Que fais-tu quand l’assistant affiche une référence ? Peux-tu raconter un exemple ?'],
      ['Code « Le lien ouvre 80 pages » et « Je trouve vite le passage surligné ». Quel thème les relie ?', 'رمّز عبارتي فتح وثيقة طويلة والعثور سريعًا على النص المظلل، وحدّد موضوعهما المشترك.', 'Localisation difficile et repérage facilité. Thème : facilité à retrouver la preuve.'],
      ['Le temps de vérification baisse pour certains enseignants. Qui interroger et comment protéger les participants ?', 'انخفض وقت التحقق لبعض المدرسين. من تقابل وكيف تحمي المشاركين؟', 'Interroger des personnes avec et sans gain de temps, après consentement. Retirer les identifiants des extraits et comparer les pratiques décrites.'],
    ],
  },
  {
    title: ['Algorithmes, preuve et reproductibilité', 'الخوارزميات والبرهان وقابلية إعادة الإنتاج'],
    intro: ['Une preuve établit une propriété sous des hypothèses explicites. Un invariant reste vrai à chaque étape. Pour reproduire une expérience, documente les données, les réglages et la règle d’évaluation.', 'يثبت البرهان خاصية ضمن افتراضات واضحة. يبقى الثابت صحيحًا في كل خطوة. وثّق البيانات والإعدادات وقاعدة التقييم لإعادة التجربة.'],
    steps: ['Hypothèses', 'Initialisation', 'Conservation de l’invariant', 'Conclusion'],
    exercises: [
      ['Le calcul de chaque score prend un temps constant. Quel est le coût du parcours de n passages ?', 'إذا كان حساب كل درجة ثابت التكلفة، فما تعقيد فحص n مقطعًا؟', 'Temps O(n), mémoire auxiliaire O(1) si seuls le meilleur score et son indice sont conservés.'],
      ['Quel invariant prouve que le parcours renvoie un maximum ?', 'ما الثابت الذي يثبت أن الفحص يعيد الدرجة القصوى؟', 'Après i passages, le score conservé est le maximum du préfixe lu. Vrai au premier passage, préservé par comparaison, vrai sur toute la liste à la fin.'],
      ['Rédige une fiche permettant de reprendre l’expérience avec extraits.', 'اكتب بطاقة تسمح بإعادة تجربة المقتطفات.', 'Indique modèle et version, corpus, répartition des questions, instructions, paramètres, grille et règle de résolution des désaccords.'],
    ],
  },
  {
    title: ['Concevoir et évaluer un outil', 'تصميم أداة وتقييمها'],
    intro: ['En recherche par conception, tu construis un artefact pour répondre à un besoin, puis tu l’évalues. Pour un outil de vérification, mesure à la fois le temps et la justesse des décisions.', 'في البحث بالتصميم تبني أداة لحل حاجة ثم تقيّمها. في أداة التحقق، قِس الوقت وصحة القرارات معًا.'],
    steps: ['Besoin', 'Prototype', 'Évaluation', 'Itération'],
    exercises: [
      ['Propose une fonction qui aide un enseignant à vérifier une affirmation.', 'اقترح وظيفة تساعد المدرّس على التحقق من ادعاء.', 'Afficher le passage source et sa page à côté de l’affirmation.'],
      ['Compare une interface avec titre seul à une interface avec passage. Comment gérer l’ordre ?', 'قارن واجهتين، إحداهما تعرض العنوان والثانية المقطع. كيف تضبط ترتيب العرض؟', 'Répartis les participants entre les deux ordres et utilise des tâches de difficulté comparable. Mesure le temps et les validations correctes.'],
      ['Les vérifications sont plus rapides, mais les validations erronées augmentent. Que tester ?', 'أصبح التحقق أسرع لكن الأخطاء زادت. ما الذي تختبره؟', 'Tester une interface où il faut retrouver la phrase qui soutient l’affirmation. Mesurer à nouveau temps et taux d’erreur.'],
    ],
  },
  {
    title: ['Construire un mini-projet doctoral', 'بناء مقترح دكتوراه مصغّر'],
    intro: ['Un projet doctoral relie une lacune documentée à une question, une méthode et des preuves. La conclusion dépend du protocole et du périmètre des données.', 'يربط المقترح فجوة موثقة بسؤال ومنهج وأدلة. تعتمد الخلاصة على البروتوكول ونطاق البيانات.'],
    steps: ['Lacune', 'Question', 'Méthode et preuves', 'Contribution et limites'],
    exercises: [
      ['Associe effet des extraits, pratiques des enseignants et garantie du meilleur score à trois méthodes.', 'اربط أثر المقتطفات وممارسات المدرسين وضمان الدرجة القصوى بثلاثة مناهج.', 'Expérience comparative, étude qualitative et preuve théorique.'],
      ['Rédige deux pages où la question, la preuve nécessaire et l’analyse sont reliées.', 'اكتب صفحتين تربطان السؤال والدليل المطلوب والتحليل.', 'Pour un effet des extraits, comparer les deux conditions sur les mêmes questions et rapporter l’écart ainsi que les résultats par langue.'],
      ['Présente ton projet en cinq minutes. Quelle conclusion défendrais-tu si le gain attendu ne se manifeste pas ?', 'قدّم مشروعك في خمس دقائق. ما الخلاصة إذا لم يظهر التحسن المتوقع؟', 'Décris l’écart observé, son incertitude et le périmètre du test. Discute quelles autres données permettraient de préciser l’effet.'],
    ],
  },
];
