// Chaque série contient une réponse correcte suivie de deux erreurs plausibles.
export const checkpoints = [
  [
    ['Quel énoncé est une question de recherche ?', 'Les extraits augmentent-ils le taux de réponses soutenues ?', 'L’IA dans la formation', 'Les références sont parfois difficiles à vérifier'],
    ['Quel protocole isole le rôle des extraits ?', 'Même modèle et mêmes questions, avec puis sans extraits', 'Un modèle en arabe et un autre en français', 'Des questions plus simples pour la condition avec extraits'],
    ['On prédit une hausse avec extraits. Quel résultat contredit cette prédiction sur le corpus ?', '45 % avec extraits et 55 % sans extraits', '60 % avec extraits et 50 % sans extraits', 'Un modèle plus rapide avec extraits'],
  ],
  [
    ['Quel détail faut-il vérifier avant d’attribuer le gain aux extraits ?', 'L’identité du modèle et la règle de notation', 'Le nombre de pages de l’article', 'La date à laquelle le PDF a été téléchargé'],
    ['Quelle requête couvre deux termes voisins et exige l’arabe ?', '(RAG OR document question answering) AND Arabic', 'RAG AND document question answering AND Arabic', 'RAG OR document question answering OR Arabic'],
    ['Quelle conclusion les trois articles étudiés permettent-ils ?', 'Aucun des trois ne compare directement arabe et français', 'Aucun chercheur n’a travaillé sur la comparaison', 'L’arabe sera toujours moins bien évalué'],
  ],
  [
    ['Quelle variable est manipulée ?', 'La présence des extraits', 'Le taux final de réponses soutenues', 'La difficulté des questions'],
    ['La réponse est exacte, mais le passage cité est hors sujet. Quelle note donner ?', 'Exacte et non soutenue par le passage', 'Exacte et soutenue', 'Inexacte et soutenue'],
    ['Quand évaluer sur les questions réservées ?', 'Après avoir terminé les réglages', 'À chaque modification des instructions', 'Avant de choisir les mesures, pour retenir la plus favorable'],
  ],
  [
    ['De 20 à 35 réponses soutenues sur 50, quel est l’écart ?', '+30 points de pourcentage', '+15 points de pourcentage', '+75 points de pourcentage'],
    ['33 améliorations et 8 détériorations donnent quel gain net ?', '25 réponses soutenues de plus', '33 réponses soutenues de plus', '41 réponses soutenues de plus'],
    ['Comment examiner le rôle de la longueur des documents ?', 'Comparer des questions de difficulté similaire dans un même domaine', 'Changer aussi de modèle entre documents longs et courts', 'Supprimer toutes les questions où le modèle se trompe'],
  ],
  [
    ['Quelle question invite à décrire une pratique ?', 'Que fais-tu quand l’assistant affiche une référence ?', 'Les références te font-elles gagner du temps ?', 'Pourquoi les références améliorent-elles tes décisions ?'],
    ['Quel thème relie une recherche longue dans un PDF et le repérage immédiat d’un passage surligné ?', 'La facilité à retrouver la preuve', 'La justesse de la réponse du modèle', 'La confidentialité des données'],
    ['Quel choix relie les entretiens aux temps mesurés ?', 'Interroger des enseignants avec et sans gain de temps', 'Interroger uniquement les utilisateurs les plus rapides', 'Masquer les mesures jusqu’à la fin et analyser les deux études indépendamment'],
  ],
  [
    ['Si on double le nombre de passages, comment évolue le nombre de scores calculés ?', 'Il double', 'Il reste constant', 'Il est multiplié par quatre'],
    ['Après les scores 3, 8 et 5, quel maximum intermédiaire est conservé ?', '8', '5', '10'],
    ['Quel ensemble permet de reprendre la comparaison ?', 'Version du modèle, corpus, réglages, instructions et grille', 'Nom du modèle et score global', 'Captures d’écran des meilleures réponses uniquement'],
  ],
  [
    ['Quelle fonction répond directement au besoin de vérifier une affirmation ?', 'Afficher le passage source près de l’affirmation', 'Animer le logo au démarrage', 'Afficher le nombre total de documents'],
    ['Comment limiter l’effet d’apprentissage en comparant deux interfaces ?', 'Alterner l’ordre de passage entre les participants', 'Toujours commencer par l’interface avec passage', 'Laisser les participants essayer uniquement leur interface préférée'],
    ['Le prototype est plus rapide mais provoque davantage d’erreurs. Que mesurer au prochain essai ?', 'Le temps et les validations erronées', 'Le temps uniquement', 'Le nombre de clics uniquement'],
  ],
  [
    ['Quelle méthode teste si les extraits améliorent le taux de réponses soutenues ?', 'Une expérience comparative', 'Des entretiens uniquement', 'Une preuve de complexité algorithmique'],
    ['Quelle mesure répond à la question sur le soutien des réponses ?', 'La proportion de réponses dont toutes les affirmations essentielles sont soutenues', 'La longueur moyenne des réponses', 'Le nombre de documents disponibles'],
    ['Que dire si le gain attendu ne se manifeste pas ?', 'Rapporter l’écart observé, son incertitude et les conditions du test', 'Conclure que les extraits sont inutiles partout', 'Écarter les questions sans gain puis recalculer'],
  ],
];
