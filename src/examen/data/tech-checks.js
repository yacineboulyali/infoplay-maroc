// Transfert immédiat sur des données différentes de l'exemple de la carte.
export const checks={
  bits:[
    ['Avec les poids 8, 4, 2, 1, comment coder 10 ?','1010','1001','0110','10 = 8 + 2. On active la première et la troisième position.'],
    ['Une image brute de 10 × 10 pixels à 16 bits par pixel occupe combien d’octets ?','200','1 600','100','100 × 16 donne 1 600 bits, soit 200 octets après division par huit.']],
  system:[
    ['Quelle étape prépare le chargement du noyau après le micrologiciel ?','Le chargeur de démarrage','Le navigateur','Le tableur','Le chargeur lance le système avant la session et ses applications.'],
    ['Depuis /cours/c, que donne cd .. puis pwd ?','/cours','/c','/cours/c','Deux points désignent le dossier parent. pwd en affiche le chemin.']],
  model:[
    ['Une classe peut avoir 30 élèves. Quel champ peut se répéter ?','Eleve.classe_id','La clé primaire de Classe','La clé primaire de Eleve','Les élèves ont des clés distinctes et partagent la référence à la même classe.'],
    ['Quelle ligne peut suivre (1,3,2024) avec une clé élève, cours, année ?','(1,3,2025)','Une copie de (1,3,2024)','(NULL,3,2024) avec élève obligatoire','La nouvelle année distingue les deux inscriptions.']],
  join:[
    ['Trois élèves ont respectivement les références 1, 1 et NULL. La classe 1 existe. Combien de lignes après jointure interne sur la clé ?','2','1','3','Les deux élèves de la classe 1 trouvent chacun une correspondance. Le troisième est écarté.'],
    ['Après LEFT JOIN, comment obtenir un effectif nul pour une classe vide ?','COUNT(e.id)','COUNT(*)','COUNT(c.id)','Seule la clé de l’élève est NULL sur la ligne conservée pour la classe vide.']],
  group:[
    ['Sur 9, 10, 11, combien de lignes restent après WHERE note >= 10 ?','2','1','3','La borne 10 est incluse. Le filtre conserve 10 et 11.'],
    ['Quelle est la moyenne SQL de 18, NULL, 0 ?','9','6','18','18 et zéro sont deux valeurs connues. NULL ne contribue pas au calcul.']],
  office:[
    ['En recopiant =C4*$F$2 deux lignes plus bas, que devient la formule ?','=C6*$F$2','=C6*$F$4','=C4*$F$2','C4 est relative et passe à C6. La référence absolue reste fixe.'],
    ['Quelle agrégation donne le chiffre d’affaires pour deux ventes de 30 et 70 ?','Somme : 100','Nombre : 2','Moyenne : 50','Le chiffre d’affaires additionne les montants de vente.']],
  algo:[
    ['Avec i = 4 et s = 0, on additionne i puis on le diminue de 1 tant que i > 0. Quelle valeur finale pour s ?','10','6','4','On ajoute 4 + 3 + 2 + 1. Zéro termine la boucle.'],
    ['Avant une recherche dichotomique par nom, que faut-il garantir ?','Le tri par nom','Un nombre pair de lignes','Des noms de même longueur','L’ordre sur la clé permet d’écarter une moitié sans perdre une réponse possible.']],
  c:[
    ['int x = 2; int *p = &x; *p *= 3; Que vaut x ?','6','2','3','L’écriture via *p modifie la case de x, donc 2 × 3.'],
    ['Si p = t + 2, quelle case valide représente p[1] dans un tableau de cinq éléments ?','t[3]','t[1]','t[2]','On avance de deux éléments puis d’un élément supplémentaire.']],
  objects:[
    ['Après b = a, quel effet produit b.solde = 9 sur le compte lu par a ?','Son solde vaut 9','Il conserve nécessairement son ancien solde','Un nouveau compte apparaît','Les deux références visent le même compte. Aucun constructeur n’a été appelé.'],
    ['Un Chat est un Animal. Vers quelle classe pointe le triangle de généralisation ?','Animal','Chat','Les deux','Le triangle vide désigne la classe générale.']],
  ip:[
    ['Quel est le réseau de 192.168.1.78/26 ?','192.168.1.64','192.168.1.0','192.168.1.128','78 appartient au bloc 64 à 127. Le premier nombre du bloc désigne le réseau.'],
    ['Pour joindre un serveur distant via un routeur, quelle MAC faut-il résoudre sur le premier réseau Ethernet ?','Celle de la passerelle','Celle du serveur distant','Celle de son propre poste','Le prochain saut est la passerelle locale. ARP ne franchit pas le routeur.']],
  web:[
    ['Quel chemin le navigateur transmet-il pour https://ecole.test/a?x=2#bas ?','/a?x=2','/a?x=2#bas','/a','Les paramètres sont transmis. Le fragment #bas reste local.'],
    ['Quel champ masque les adresses des autres invités à une réunion ?','Cci','Cc','Objet','Les destinataires en copie cachée ne sont pas affichés aux autres invités.']],
};