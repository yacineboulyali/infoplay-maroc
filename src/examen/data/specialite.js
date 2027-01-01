// Adaptations originales. Le numéro renvoie au sujet de recrutement, pas à l'examen professionnel.
import { detailedCheck } from './tech-guides.js';
const refs = ['2020','2021-657','2022-658','2023-968','2024-970','2025-972','2026-1596'];
function question(year, number, q, o, a, why) {
  return detailedCheck({ year, number, q, o, a, why, url:'https://mesconcours.ma/concours/enseignement/' + refs[year-2020] + '/' });
}
export const units = {
  M1: [
    ['bits','Codage et mémoire', ['333₄','+ 1','1000₄'], ['Chaque chiffre vaut de 0 à 3.','Le dernier 3 devient 0 et transmet une retenue.','La retenue traverse les trois positions.'],[
      question(2020,28,'En base quatre, quelle écriture suit 33333 ?', ['33334','100000','10000'],1,'Les cinq chiffres sont au maximum. Une unité de plus donne 4⁵.'),
      question(2021,5,'A vaut 41 en hexadécimal dans la table ASCII. Quel code représente D ?', ['44','45','4D'],0,'Les majuscules se suivent. Trois rangs après 41, on atteint 44 en hexadécimal.'),
      question(2021,22,'Une image brute de 100 × 80 pixels utilise 24 bits par pixel. Combien d’octets hors en-tête et bourrage ?', ['8 000','192 000','24 000'],2,'Chaque pixel occupe trois octets. Multiplier 8 000 par 3.'),
    ]],
    ['system','Démarrage et système', ['UEFI','Chargeur','Noyau'], ['Le micrologiciel initialise le matériel.','Le chargeur prépare le système.','Le noyau gère mémoire, processus et périphériques.'],[
      question(2026,58,'Au démarrage, qui initialise le matériel avant de passer la main au chargeur ?', ['Le navigateur','Le micrologiciel UEFI','Le traitement de texte'],1,'Le micrologiciel s’exécute avant les applications et lance la chaîne de démarrage.'),
      question(2025,43,'Dans un terminal Linux, comment vérifier le répertoire de travail courant ?', ['pwd','ls','cd ..'],0,'pwd affiche le chemin courant. ls liste les entrées et cd .. change de dossier.'),
      question(2026,59,'Pour tester simultanément deux systèmes invités sur un PC, quel outil choisir ?', ['Un éditeur','Un compresseur','Un hyperviseur'],2,'La virtualisation attribue à chaque invité ses propres ressources virtuelles.'),
    ]],
  ],
  M2: [
    ['model','Modèle relationnel et clés', ['Classe','id = 7','Élèves'], ['Chaque classe possède une clé primaire.','La valeur 7 identifie une seule classe.','Plusieurs élèves peuvent porter la même référence 7.'],[
      question(2026,38,'Dans Élève, quel champ garantit avec une contrainte que la classe indiquée existe ?', ['Une clé étrangère vers Classe(id)','Un champ texte libre','Un index simple'],0,'La contrainte référentielle vérifie les valeurs non nulles. Ajouter NOT NULL si la classe est obligatoire.'),
      question(2026,31,'Le téléphone du club est copié sur chaque adhésion. Quel changement évite les mises à jour contradictoires ?', ['Trier les adhésions','Stocker le téléphone dans Club et référencer Club','Doubler la colonne'],1,'Le téléphone dépend du club. Le stocker une seule fois évite les anomalies de mise à jour.'),
      question(2025,76,'Dans Access, comment rattacher plusieurs commandes à un client ?', ['Un fichier par commande','Une colonne par commande','Une relation de Client.id vers Commande.client_id'],2,'La clé du client peut apparaître dans plusieurs commandes, ce qui modélise le lien un-à-plusieurs.'),
      question(2024,47,'Quelle déclaration SQL crée une table dont le numéro identifie chaque ligne ?', ['CREATE TABLE Livre (num INT PRIMARY KEY, titre VARCHAR(80))','CREATE Livre (num INT)','SELECT num FROM Livre'],0,'CREATE TABLE définit la structure. PRIMARY KEY impose un identifiant unique et non nul.'),
    ]],
    ['join','Jointures et requêtes SQL', ['Livre','id = 3','Prêts'], ['La table Livre associe id et titre.','La condition compare Livre.id et Pret.livre_id.','Deux prêts de ce livre produisent deux lignes jointes.'],[
      question(2020,27,'Deux tables partagent uniquement le champ code, de type entier. Sur quoi porte NATURAL JOIN ?', ['Les numéros de ligne','L’égalité des deux codes','Toutes les paires sans condition'],1,'Une jointure naturelle compare les colonnes de même nom. Vérifier les types et les éventuels autres noms communs.'),
      question(2024,49,'Quelle requête liste une seule fois chaque identifiant de lecteur ayant emprunté, avec intégrité référentielle ?', ['SELECT DISTINCT lecteur_id FROM Pret WHERE lecteur_id IS NOT NULL','SELECT * FROM Lecteur','SELECT COUNT(*) FROM Pret'],0,'Les prêts désignent les emprunteurs. DISTINCT élimine les répétitions de la même clé, sans confondre les homonymes.'),
      question(2025,75,'Dans Access, quelle opération lit les titres empruntés sans changer les enregistrements ?', ['Suppression','Mise à jour','Sélection'],2,'Une requête de sélection renvoie des données et peut combiner des tables sans modifier leurs lignes.'),
      question(2023,29,"Comment rectifier seulement le prénom de l’élève 12 ?", ["UPDATE Eleve SET prenom = 'Aya'","UPDATE Eleve SET prenom = 'Aya' WHERE id = 12","INSERT INTO Eleve VALUES (12,'Aya')"],1,'Le filtre limite la mise à jour à la ligne ciblée. INSERT tenterait de créer une ligne.'),
    ]],
    ['group','Filtres et agrégats SQL', ['A A B','GROUP BY','A:2 B:1'], ['Trois lignes contiennent deux valeurs distinctes.','On constitue un groupe par valeur.','COUNT(*) mesure la taille de chaque groupe.'],[
      question(2021,24,'Après GROUP BY ville, comment retenir les villes avec au moins 12 écoles ?', ['WHERE COUNT(*) >= 12','ORDER BY ville','HAVING COUNT(*) >= 12'],2,'HAVING teste le résultat du comptage après regroupement.'),
      question(2022,50,'Quelle expression compte les dossiers dont la date de clôture manque ?', ['SELECT COUNT(*) FROM Dossier WHERE fin IS NULL','SELECT COUNT(fin) FROM Dossier WHERE fin IS NULL','SELECT COUNT(*) FROM Dossier WHERE fin = NULL'],0,'IS NULL sélectionne les dossiers ouverts. COUNT(fin) ignorerait précisément les valeurs nulles.'),
      question(2026,39,'Quelle clause élimine les notes absentes avant de former les groupes ?', ['ORDER BY note','WHERE note IS NOT NULL','HAVING COUNT(*) > 1'],1,'WHERE filtre les lignes avant GROUP BY. HAVING teste les groupes.'),
      question(2024,46,'Sur les couples (A,1), (A,2), (A,1), combien de lignes produit SELECT DISTINCT classe, niveau ?', ['1','3','2'],2,'Le caractère distinct porte sur le couple entier. Seul (A,1) est répété.'),
    ]],
    ['office','Tableur et automatisation', ['Saisie','Contrôle','Synthèse'], ['Une ligne représente une vente.','Limiter les quantités à des entiers positifs.','Regrouper le chiffre d’affaires par région.'],[
      question(2025,69,'Quel outil Excel limite la saisie à une liste de régions autorisées ?', ['Validation des données','Tri croissant','Mise en forme conditionnelle'],0,'La validation de type liste avec alerte bloquante contrôle la saisie. Une couleur seule signale une anomalie.'),
      question(2025,72,'Comment explorer les ventes par région puis par mois sans réécrire les formules ?', ['Fusionner les cellules','Créer un tableau croisé dynamique','Imprimer les lignes'],1,'Les champs du tableau croisé peuvent être déplacés et les ventes agrégées par somme.'),
      question(2021,13,'Dans Access, quel objet regroupe une suite d’actions à lancer depuis un bouton sans écrire de code VBA ?', ['Une relation','Un index','Une macro'],2,'La macro exécute les actions configurées lors de l’événement du bouton.'),
    ]],
  ],
  M3: [
    ['algo','Algorithmes et boucles', ['8 tours','4 puis 2','+1 = 15'], ['La première boucle interne compte huit passages.','La borne est divisée par deux à chaque étape.','On compte 8 + 4 + 2 + 1 passages avant de sortir.'],[
      question(2020,25,'Dans une liste triée de 1 024 éléments, on divise par deux la zone à examiner. Comment évolue le nombre maximal d’étapes ?', ['Linéairement','En O(log n)','En O(n²)'],1,'Après k divisions il reste environ n/2ᵏ candidats. Le nombre de divisions est logarithmique.'),
      question(2021,7,'On part de i = 12. Tant que i > 0, on ajoute i au total initialement nul puis i prend la partie entière de i/2. Quel total obtient-on ?', ['22','24','21'],0,'Les valeurs successives sont 12, 6, 3 et 1. Leur somme est 22.'),
      question(2023,3,'Quelle boucle garantit un premier passage même si la condition de sortie est déjà vraie ?', ['Tant que','Pour avec zéro itération','Répéter… jusqu’à'],2,'La condition de sortie est testée après le corps de Répéter.'),
      question(2025,1,'Pour a = 4 et b = 9, que vaut ((a = 4) ET (b ≠ 8)) OU y, pour tout booléen y ?', ['Cela dépend de y','Vrai','Faux'],1,'Les deux tests sont vrais. Vrai OU y reste vrai.'),
      question(2026,12,'Le tri par sélection échange le premier élément avec le minimum. Sur [2A, 2B, 1], quel ordre obtient-on après cet échange ?', ['1, 2B, 2A','1, 2A, 2B','2B, 1, 2A'],0,'Le 1 échange sa place avec 2A. Les deux clés égales sont inversées, ce qui démontre la non-stabilité de cette variante.'),
    ]],
    ['c','C et C++ · Pointeurs et traces', ['x = 5','p = &x','*p = 8'], ['Une variable contient 5.','Le pointeur mémorise son adresse.','Écrire 8 à travers p change x en 8.'],[
      question(2020,16,'En C++, int x = 5; int *p = &x; ++(*p); x += 2; Quelle valeur lit-on via *p ?', ['5','6','8'],2,'Le pointeur vise toujours x. Les deux modifications sont séquencées séparément, donc 5 + 1 + 2 = 8.'),
      question(2021,12,'En C, la macro SOM(a,b) se développe en a+b sans parenthèses. Que donne 3*SOM(2,4) ?', ['10','18','14'],0,'Après substitution, 3*2+4 vaut 10. Définir la macro avec ((a)+(b)) pour protéger les priorités.'),
      question(2022,36,'En C, int t[] = {7,12,5,9}; que vaut *(t+2) ?', ['12','5','9'],1,'Le décalage compte les éléments à partir de l’indice zéro. *(t+2) désigne t[2].'),
      question(2022,37,'Dans void f(int *t), que mesure sizeof(t) ?', ['La longueur du tableau','La taille du premier entier','La taille du pointeur en octets'],2,'La taille du pointeur dépend de la plateforme. Transmettre séparément le nombre d’éléments.'),
      question(2024,41,'En C, seul I majuscule est déclaré. Que produit while (I > 0) { i--; } ?', ['Un diagnostic pour identifiant non déclaré','Un décompte valide','Une sortie immédiate'],0,'Le C distingue I et i. Il faut décrémenter I pour modifier le compteur déclaré.'),
      question(2024,40,'En C++, quel fragment lit un entier dans la variable x avec le flux standard ?', ['std::cout << x','std::cin >> x','std::cin << x'],1,'L’opérateur >> extrait une valeur du flux d’entrée vers la variable.'),
    ]],
    ['objects','Objets, Java et UML', ['x','z = x','1 objet'], ['x désigne une instance.','L’affectation copie la référence.','Modifier l’objet via z se voit aussi via x.'],[
      question(2020,31,'Une classe Java abstraite peut-elle être instanciée directement avec new ?', ['Oui si elle a un constructeur','Non','Oui si elle est publique'],1,'On instancie une sous-classe concrète. Le constructeur de la classe abstraite peut participer à cette initialisation.'),
      question(2023,31,'Pour montrer les attributs de Livre et son association avec Auteur, quel diagramme UML choisir ?', ['Classes','Séquence','Activités'],0,'Le diagramme de classes présente les types, leurs membres et leurs relations statiques.'),
      question(2026,22,'En Java, x et z désignent le même objet. Son champ j vaut 2. Après z.j += 3, que vaut x.j ?', ['2','3','5'],2,'Les références sont distinctes mais pointent sur une seule instance. Le champ modifié vaut 5.'),
      question(2026,32,'En UML, où pointe le triangle vide d’une flèche de généralisation ?', ['Vers la sous-classe','Vers la classe générale','Vers une méthode'],1,'La ligne continue part du type spécialisé et pointe vers son parent.'),
    ]],
  ],
  M4: [
    ['ip','Adressage et routage', ['IPv4','/26','6 bits'], ['Une adresse IPv4 comporte 32 bits.','Le préfixe réserve 26 bits au réseau.','Il reste 6 bits, soit 64 combinaisons.'],[
      question(2020,2,'Combien de bits restent pour la partie hôte dans une adresse IPv4 en /25 ?', ['25','7','8'],1,'Les 25 premiers bits forment le préfixe, il reste 32 − 25 = 7 bits.'),
      question(2020,3,'Sur un réseau Ethernet IPv4, comment retrouver l’adresse MAC du prochain saut à partir de son IP locale ?', ['ARP','DNS','SMTP'],0,'ARP associe une adresse IPv4 locale à une adresse de liaison. Pour une destination distante, on cherche la MAC de la passerelle.'),
      question(2025,49,'Combien d’octets contient une adresse IPv6 complète ?', ['4','8','16'],2,'Une adresse IPv6 contient 128 bits, soit 16 octets.'),
      question(2026,62,'Quel équipement choisit le prochain saut entre deux réseaux IP ?', ['Un concentrateur','Un routeur','Un répéteur'],1,'Le routeur consulte sa table de routage pour transmettre le paquet.'),
    ]],
    ['web','Services et protocoles', ['Client','TCP 443','HTTPS'], ['Le navigateur demande une page.','Le serveur HTTPS classique écoute sur TCP 443.','TLS protège les échanges HTTP de cette connexion.'],[
      question(2025,55,'Quel port un client utilise-t-il par défaut pour une URL http sans port explicite ?', ['80','25','443'],0,'HTTP utilise par défaut le port 80. HTTPS utilise le port 443.'),
      question(2026,50,'Quel protocole de transport fournit un flux ordonné avec retransmission des segments perdus ?', ['UDP','ARP','TCP'],2,'TCP numérote les données et utilise accusés de réception et retransmissions.'),
      question(2026,63,'Quel protocole assure le transfert du courrier entre serveurs de messagerie ?', ['IMAP','SMTP','DNS'],1,'SMTP transporte les messages. IMAP permet de consulter une boîte aux lettres.'),
    ]],
  ],
};
