import { units } from './specialite.js';
import { checks } from './tech-checks.js';
import { enrichCard } from './tech-errors.js';

// Une situation concrète, sa trace en trois temps et un transfert en classe.
const topics = {
  bits:['De la carte au bit','Comment coder un nombre quand chaque carte ne peut montrer que sa face ou son dos ?',
    ['8 · 4 · 2 · 1','Attribuer à chaque position une puissance de deux. Le poids double en allant vers la gauche.'],
    ['8 + 4 + 1','Choisir les cartes qui forment 13. Laisser la carte 2 retournée.'],
    ['1101','Écrire 1 pour chaque carte visible et 0 pour les autres. Vérifier par la somme des poids.'],
    'Un élève écrit 1101 1101 pour 1313. Fais-lui calculer la valeur du mot obtenu. Il représente 221, car le premier bloc pèse seize fois plus que le second.',
    'Mesurer le poids d’une image','Le nombre de pixels et le nombre de bits par pixel sont deux grandeurs distinctes.',
    ['20 × 10','La largeur multipliée par la hauteur donne 200 pixels.'],['24 bits','Trois composantes de huit bits par pixel donnent 4 800 bits au total.'],['600 octets','Diviser le nombre de bits par huit. Ce calcul ignore les en-têtes et la compression.'],
    'Propose deux images de même taille en pixels mais codées sur 8 et 24 bits. La seconde exige trois fois plus de mémoire brute.'],
  system:['Du démarrage au bureau','Après la mise sous tension, à quel moment le logiciel de traitement de texte peut-il être lancé ?',
    ['UEFI','Le micrologiciel initialise le matériel nécessaire au démarrage.'],['Chargeur','Il localise le noyau et organise son chargement en mémoire.'],['Système','Le noyau gère les ressources. La session permet ensuite de lancer les applications.'],
    'Un disque est visible dans le micrologiciel mais aucun système ne démarre. Fais identifier la dernière étape réussie avant de chercher une panne du chargeur.',
    'Se repérer dans une arborescence','Un chemin absolu part de la racine. Un chemin relatif dépend du dossier courant.',
    ['pwd','Afficher le dossier initial, par exemple /home/aya.'],['cd cours','Le chemin relatif conduit à /home/aya/cours.'],['cd ..','Revenir au parent /home/aya. La commande ls en liste le contenu sans déplacer le curseur.'],
    'Deux élèves tapent cd cours depuis deux dossiers différents. Demande à chacun de lancer pwd avant de comparer les résultats.'],
  model:['De la règle de gestion au schéma','Une classe accueille plusieurs élèves. Où conserver le nom de la classe pour éviter de le réécrire ?',
    ['Classe','Une ligne par classe. La clé primaire id est unique et non nulle.'],['Élève','Une ligne par élève. Le champ classe_id référence la clé de Classe.'],['1 → N','Plusieurs élèves peuvent porter la même clé étrangère. Une contrainte UNIQUE sur ce champ empêcherait ce lien.'],
    'Distribue une fiche Classe 7 et trois fiches Élève. Fais écrire 7 sur chaque fiche élève puis change uniquement le nom de la classe.',
    'Modéliser une inscription','Un élève suit plusieurs cours et chaque cours accueille plusieurs élèves.',
    ['Élève','Donner à chaque élève une clé stable, indépendante du nom.'],['Inscription','Relier un élève et un cours par deux clés étrangères. Ajouter année si le cours peut être repris.'],['Unicité','Une clé composée élève, cours, année interdit deux inscriptions identiques la même année.'],
    'Essaie trois lignes (4,2,2024), (4,2,2025), (4,2,2025). Seule la troisième viole la clé composée.'],
  join:['Reconstruire une information','Comment afficher le nom de la classe de chaque élève sans le recopier dans la table Eleve ?',
    ['FROM','Partir de Eleve e. Identifier la colonne e.classe_id.'],['JOIN','Relier Classe c par ON e.classe_id = c.id. Chaque correspondance produit une ligne.'],['SELECT','Projeter e.nom et c.nom. Une jointure interne ne conserve pas les élèves sans classe.'],
    'Inverse l’ordre des lignes de Classe. Le résultat logique ne dépend pas de la position des fiches, mais de la comparaison des clés.',
    'Pourquoi une classe disparaît-elle ?','Une liste des effectifs doit aussi montrer les classes vides.',
    ['Classe c','Placer les classes à gauche de LEFT JOIN pour les conserver toutes.'],['Eleve e','Pour une classe vide, les colonnes de droite prennent la valeur NULL.'],['COUNT(e.id)','Grouper par c.id. COUNT(e.id) renvoie zéro pour une classe vide alors que COUNT(*) compte une ligne.'],
    'Ajoute une classe sans élève dans le simulateur. Compare le résultat avec INNER JOIN puis LEFT JOIN.'],
  group:['Filtrer avant ou après le calcul','Quelles classes ont au moins deux élèves ayant obtenu la moyenne ?',
    ['WHERE','Garder les élèves affectés dont la note est au moins 10.'],['GROUP BY','Réunir les réussites par classe_id. Chaque groupe représente une classe.'],['HAVING','Tester COUNT(*) >= 2 sur chaque groupe et sélectionner les clés retenues.'],
    'Dans la classe A, les notes sont 20, 9 et 9. La moyenne dépasse 10, mais une seule note atteint le seuil. Les deux critères ne sont pas équivalents.',
    'Zéro et absence de note','Un zéro est une mesure connue. NULL indique ici une note manquante.',
    ['12 · 0 · NULL','COUNT(*) compte trois lignes, même celle qui ne contient pas de note.'],['COUNT(note)','Deux notes sont connues et leur somme vaut 12.'],['AVG(note)','Diviser 12 par 2 donne 6. Remplacer NULL par zéro donnerait 4 et modifierait le sens du calcul.'],
    'Demande au groupe de prévoir l’effet du remplacement de NULL par 12 puis de vérifier dans SQLite.'],
  office:['Recopier sans déplacer le taux','Un montant varie par ligne. Le taux de remise est unique pour toute la feuille.',
    ['B2','La référence relative suit la ligne lors de la recopie.'],['$E$1','Les deux signes dollar verrouillent la colonne et la ligne du taux.'],['=B3*$E$1','Après recopie de =B2*$E$1 une ligne plus bas, seul le montant change.'],
    'Place 100 puis 200 dans la colonne B et 10 % dans E1. Les remises doivent valoir 10 et 20. Fais expliquer une seconde remise à zéro.',
    'De la saisie à la synthèse','Une feuille de ventes contient des régions écrites de plusieurs façons.',
    ['Contrôler','Proposer une liste de régions et une alerte bloquante pour la saisie directe.'],['Structurer','Une ligne par vente, une colonne par champ et des montants numériques.'],['Regrouper','Dans un tableau croisé, mettre Région en lignes et Somme des montants en valeurs.'],
    'Compare le nombre de ventes et leur somme sur deux ventes de 20 et 80. Les résultats 2 et 100 répondent à deux questions distinctes.'],
  algo:['Tracer une boucle','Pour additionner les entiers de 1 à 3, quelles variables faut-il suivre ?',
    ['s = 0, i = 3','Initialiser la somme à zéro et le compteur à trois.'],['s += i','À chaque tour, ajouter le compteur à la somme puis décrémenter le compteur.'],['s = 6','Les états successifs sont (3,2), (5,1), (6,0). La condition i > 0 devient fausse.'],
    'Fais retirer la décrémentation. Le compteur ne se rapproche plus de zéro. Le simulateur interrompt la boucle après sa limite de sécurité.',
    'Comparer deux stratégies de recherche','Une recherche dichotomique exige des données ordonnées selon la clé recherchée.',
    ['15 valeurs','Comparer la cible à la valeur centrale. En cas d’échec, écarter le milieu et la moitié impossible.'],['7 puis 3','Répéter la comparaison sur la zone encore possible.'],['1 valeur','Au maximum quatre milieux sont examinés pour quinze valeurs triées.'],
    'Sur [2, 12, 5], chercher 5 en utilisant le milieu 12 ferait écarter la bonne moitié. Commence par vérifier le prérequis de tri.'],
  c:['Suivre une adresse en C','Un pointeur permet de modifier une variable existante en utilisant son adresse.',
    ['int x = 4','Une case mémoire nommée x contient 4.'],['int *p = &x','Le pointeur p contient l’adresse de x. Il ne reçoit pas une copie de 4.'],['*p += 3','La lecture puis l’écriture de la case désignée font passer x à 7.'],
    'Dessine deux cases x et p puis une flèche de p vers x. Change x directement et demande ce que lit *p.',
    'Du tableau au pointeur','Un décalage sur un pointeur compte des éléments du type pointé.',
    ['t[0] = 4','Pour int t[] = {4,7,11,15}, le premier élément est à l’indice zéro.'],['p = t + 1','p pointe sur t[1], qui vaut 7.'],['p[2] = 15','Le décalage supplémentaire de deux éléments conduit à t[3]. Ne pas dépasser les limites du tableau.'],
    'Dans une fonction recevant int *t, sizeof(t) mesure le pointeur. Passe la longueur du tableau comme paramètre séparé.'],
  objects:['Deux noms, un seul objet','Une affectation de référence ne construit aucun objet supplémentaire.',
    ['a : 20','Construire un compte a de solde 20.'],['b = a','Les deux références désignent le même compte.'],['b.solde -= 4','Le solde lu par a vaut également 16. Une nouvelle instance aurait un état indépendant.'],
    'Fais remplacer Compte b = a par Compte b = new Compte(a.solde). Compare les numéros des objets dans la trace.',
    'De la classe au diagramme UML','Un diagramme de classes décrit une structure. Il faut préciser le sens de chaque relation.',
    ['Classe','Regrouper le nom, les attributs et les opérations du type.'],['Association','La multiplicité 0..* du côté Livre autorise zéro ou plusieurs livres pour un auteur.'],['Héritage','Une généralisation pointe par un triangle vide vers la classe la plus générale.'],
    'Une Voiture est un Véhicule mais possède un Moteur. Distingue une généralisation et un lien entre deux objets.'],
  ip:['Découper un réseau IPv4','Comment situer 192.168.1.130/26 dans son bloc ?',
    ['/26','Sur 32 bits, 26 désignent le préfixe et 6 restent pour les hôtes.'],['64 adresses','Les blocs débutent à 0, 64, 128 et 192 dans le dernier octet.'],['128 à 191','Le réseau finit par 128 et la diffusion par 191. Les hôtes vont de 129 à 190.'],
    'Teste les adresses .191 et .192 avec le même préfixe. Elles appartiennent à deux blocs voisins.',
    'Choisir le prochain saut','La destination IP et la destination de la première trame ne désignent pas toujours la même machine.',
    ['Préfixe','Comparer la destination avec les routes disponibles.'],['Passerelle','Pour une destination distante, choisir le routeur du prochain saut.'],['ARP','Sur Ethernet IPv4, chercher la MAC du prochain saut local si elle manque dans le cache.'],
    'Fais dessiner le chemin vers un serveur situé sur un autre réseau. La première trame vise la passerelle, le paquet vise le serveur.'],
  web:['Lire une URL','Que se passe-t-il pour https://ecole.test:8443/notes?q=1#aide dans une simulation HTTP sur TCP ?',
    ['DNS','Résoudre le nom ecole.test en adresse IP en l’absence de cache.'],['TCP et TLS','Ouvrir la connexion vers le port explicite 8443 puis négocier TLS.'],['GET','Envoyer /notes?q=1. Le fragment #aide est traité localement par le navigateur.'],
    'Retire :8443 et relance la simulation. HTTPS emploie alors le port 443 par défaut.',
    'Distinguer les services de messagerie','Un enseignant souhaite envoyer une invitation puis la retrouver sur plusieurs appareils.',
    ['SMTP','Le client soumet le message et les serveurs le transfèrent.'],['IMAP','Le client consulte les dossiers et synchronise la boîte distante.'],['Cci','Pour une invitation collective, masquer les adresses aux autres destinataires.'],
    'Simule un envoi à trois familles avec des adresses fictives. Compare ce que les destinataires voient avec Cc et Cci.'],
};

export function technicalCards(part) {
  return (units[part]||[]).flatMap(([key,title])=>[0,6].map((offset,i)=>{
    const [t,p,a,b,c,example]=topics[key].slice(offset);
    const steps=[a,b,c];
    const [q,good,bad,other,why]=checks[key][i];
    const check={q,o:[good,bad,other],a:0,why};
    return enrichCard({t,p,example,key,technical:true,keys:[a[1],b[1]],v:{type:'flow',steps},
      fact:{t:c[1],src:'InfoPlay · Complément de spécialité · '+title},
      check},key,i);
  }));
}
