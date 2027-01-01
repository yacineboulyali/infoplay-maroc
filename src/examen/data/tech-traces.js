// Exemples de transfert : valeurs différentes du QCM pour permettre une vraie prédiction.
export const traces={
  bits:[
    ['Base 4|21₄|2 × 4 + 1|9','Multiplie chaque chiffre par le poids de sa position, puis additionne.'],
    ['ASCII|C : 43|+ 3|F : 46','Une lettre de départ compte pour zéro déplacement. Les codes sont écrits en hexadécimal.'],
    ['Pixels|3 × 2|9 × 2|6 → 18','Tripler une seule dimension triple les pixels. Si les deux dimensions changent, multiplie leurs facteurs.']],
  system:[
    ['Chemin|/a/b/c|cd ..|/a/b','Un déplacement vers le parent enlève le dernier composant du chemin.'],
    ['Amorçage|Disque|Chargeur|Système','Repère la dernière étape réussie avant la panne. Une session nécessite un système déjà chargé.'],
    ['Ressources|Hôte|Hyperviseur|2 invités','Un logiciel de virtualisation répartit les ressources physiques entre des environnements distincts.']],
  model:[
    ['Clé composée|A · 4|2024|2025','Deux inscriptions du même élève au même cours peuvent différer par leur année. Élimine une colonne et vérifie si une collision apparaît.'],
    ['Référence|Classe 3|NULL|Sans lien','Une référence facultative peut manquer. Une valeur numérique renseignée doit désigner une ligne existante.'],
    ['Dépendance|Article 8|Nom unique|3 ventes','Une caractéristique stable du produit doit pouvoir changer en un seul endroit, indépendamment des ventes.'],
    ['Association|A → X|A → Y|B → X','Une ligne par paire permet à chaque extrémité de participer à plusieurs associations.'],
    ['Intégrité|Classe 2|2 élèves|RESTRICT','Avant de supprimer la ligne parente, repère les lignes qui dépendent encore de sa clé.'],
    ['Contraintes|Valeur|Présence|Unicité','Une donnée obligatoire et non répétée impose deux règles indépendantes. Vérifie les cas du vide et du doublon.']],
  join:[
    ['Paires|2 × clé 7|3 × clé 7|6 lignes','Chaque occurrence à gauche rencontre chacune des occurrences compatibles à droite. Multiplie les effectifs pour une même clé.'],
    ['Homonymes|Ali · 1|Ali · 2|2 clés','La projection choisit ce qui reste visible. Si tu retires la clé, deux personnes peuvent devenir indiscernables.'],
    ['Jointure|A et B|A → 1|B → NULL','Place du côté conservé la table dont aucune ligne ne doit disparaître. Les colonnes sans correspondance restent nulles.'],
    ['Mise à jour|5 lignes|WHERE id=4|1 cible','Le filtre détermine les lignes ciblées. La valeur écrite par SET ne sert pas à sélectionner les lignes.'],
    ['Clés communes|7 · Rabat|7 · Fès|0 paire','Une jointure naturelle teste tous les noms communs. Un seul attribut différent peut empêcher la correspondance.'],
    ['Sans prêt|A → 7|B → NULL|B seul','Après la jointure externe, repère le lecteur dont la clé du côté prêt est absente.']],
  group:[
    ['Comptage|0 · NULL|2 lignes|1 valeur','Une ligne portant NULL existe toujours. Distingue le nombre de lignes et le nombre de mesures.'],
    ['Filtrage|9 · 12 · 14|12 · 14|2 réussites','Filtre les notes, constitue les groupes puis teste le décompte de chaque groupe.'],
    ['Doublons|X X NULL|X NULL|1 code','Supprime les répétitions avant de compter les valeurs renseignées.'],
    ['Conjonction|8 ≥ 5|1 = 0|V ET F','Chaque comparaison produit un résultat. Une seule condition fausse suffit à écarter la ligne.'],
    ['Regroupement|X X Y Z|X:2 Y:1 Z:1|3 lignes','Le nombre de groupes détermine le nombre de lignes avant un éventuel HAVING.'],
    ['Moyenne|8 0 NULL|8 ÷ 2|4','Le dénominateur contient les valeurs connues, zéro compris.']],
  office:[
    ['Saisie|4,5|Entier ?|Refus','Un affichage arrondi ne change pas la valeur saisie. Teste une valeur décimale et une valeur hors limites.'],
    ['Agrégation|20 et 60|Somme|80','Distingue le total de deux ventes, leur nombre et leur montant moyen.'],
    ['Macro|Événement|Action|État','Choisis le moment où l’action doit être déclenchée avant de choisir le nom de l’événement.']],
  algo:[
    ['DIV 2|9 → 4|4 → 2|2 → 1 → 0','Compte les flèches, pas les valeurs. La dernière division amène le compteur à zéro.'],
    ['Dichotomie|7 éléments|3 puis 1|3 examens','Compte aussi la comparaison avec le dernier candidat. Le milieu examiné est retiré en cas d’échec.'],
    ['Test final|x = 8|x − 3|5 < 8','Le corps précède le premier test. Une condition vraie à la sortie met fin à la boucle.'],
    ['Booléens|V ET F|NON F|Vrai','Traite la parenthèse comme une valeur unique avant d’appliquer la négation.'],
    ['Sélection|4A 4B 2|2 4B 4A|2 4B 4A','Inscris les étiquettes sur les valeurs qui se déplacent. Après un échange, cherche le minimum uniquement dans le suffixe restant.'],
    ['Boucles|i = 1|i = 2|1 + 2 = 3','Additionne le travail de chaque tour. La borne interne varie avec le compteur extérieur.']],
  c:[
    ['Adresse|x = 5|*p += 2|x = 7','Suis une seule case mémoire. La modification via *p est visible lors de la prochaine lecture de x.'],
    ['Macro|F(1+2)|1+2*1+2|5','Pour F(x) défini par x*x, conserve les opérateurs de l’argument lors de la substitution. Calcule ensuite les multiplications.'],
    ['Indices|p = t + 2|p[1]|t[3]','Le premier décalage fixe la base. Le second est relatif à cette nouvelle base.'],
    ['Tableau|4 entiers|16 octets|16 ÷ 4','Si un entier occupe quatre octets, divise la taille totale par quatre. Ce calcul exige le tableau lui-même.'],
    ['Trace|i=2, s=0|i=1, s=2|i=0, s=3','À chaque passage, additionne la valeur courante puis décrémente. Distingue la somme du compteur.'],
    ['Division|11 ÷ 4|2 reste 3|quotient 2','Deux entiers produisent un quotient entier en C++. Le modulo fournit le reste.']],
  objects:[
    ['Références|a → n°1|b → n°1|b → null','Supprimer une référence ne supprime pas le lien des autres variables avec la même instance.'],
    ['Champ static|n = 0|new → 1|alias → 1','Chaque appel du constructeur incrémente le champ partagé. Copier une référence ne lance pas le constructeur.'],
    ['Abstraction|Forme|aire()|Disque','Une classe concrète doit fournir le comportement abstrait dont elle hérite si aucune implémentation ne lui est transmise.'],
    ['Multiplicité|Auteur|0 livre|3 livres','Teste une collection vide puis plusieurs éléments. La borne inférieure et la borne supérieure doivent accepter les deux cas.'],
    ['Héritage|Disque|est une|Forme','Suis la relation du cas spécialisé vers la catégorie générale.'],
    ['Instances|a=1, b=1|a.n++|a=2, b=1','Une nouvelle instance possède son propre état. Modifier un champ non statique de a ne modifie pas b.']],
  ip:[
    ['IPv4|/28|4 bits|16 − 2','Pour un sous-réseau classique, retire l’adresse du réseau et celle de diffusion après avoir calculé la taille du bloc.'],
    ['Trame|Poste|Passerelle|Serveur','La première trame ne franchit pas le routeur. La destination IP finale et la première destination Ethernet peuvent différer.'],
    ['IPv6|128 bits|/48|80 restants','Soustrais la longueur du préfixe de la taille complète de l’adresse.']],
  web:[
    ['URL|http://h:81|Port écrit|81','Une valeur explicite dans l’URL est prioritaire sur le port par défaut.'],
    ['Séquence|Bloc 2|Bloc 1|Flux 1, 2','Pour restituer un flux, identifie la position de chaque octet, indépendamment de l’ordre d’arrivée.'],
    ['Messagerie|Envoyer|Serveur|Consulter','Identifier séparément le protocole qui transmet le message et celui qui synchronise les dossiers.']],
};
