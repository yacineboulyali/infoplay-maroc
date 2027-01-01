import { QUESTIONS, byId, isAnnales } from '../engine.js';
import { corrections } from './diplome-corrections.js';

export const workshops = {
  M1: ['Systèmes et codage', ['os', 'ia'], [53,60,61,62,66,92]],
  M2: ['Tableur, conception de bases et SQL', ['office','sql'], [80,82,83,89,90]],
  M3: ['Algorithmique, C et objets', ['algo','c','objet'], [5,6,7,8,10,11,15,17,18,19,27,31,33,35,36,37,38,40,42,49,51]],
  M4: ['Réseaux et Internet', ['ip','web'], [75,76,91,93,94,96]],
};
const labels = { os:'Systèmes', ia:'IA', office:'Bureautique', sql:'Bases de données', algo:'Algorithmique', c:'Langage C', objet:'Objets', ip:'Réseaux IP', web:'Web' };
const axes = ['Planification', 'Gestion', 'Évaluation', 'Remédiation'];
const proposals = {
  M1: [
    ['Pour représenter 18 en binaire, quelle carte ajouter à 8, 4, 2, 1 ?', ['9','16','18'],1,'Les poids doublent. 18 = 16 + 2, soit 10010.'],
    ['Un seul PC fonctionne. Comment faire manipuler la mémoire à toute la classe ?', ['Simuler des cases adressées en groupes','Dicter le cours','Réserver le PC au meilleur élève'],0,'Chaque groupe joue une écriture puis une lecture à une adresse donnée.'],
    ['Quel test distingue RAM et stockage persistant ?', ['Chronométrer le démarrage','Compter les fichiers','Comparer une donnée en RAM seule et un fichier enregistré après extinction complète'],2,'Sans restauration de session, la RAM volatile perd son contenu.'],
    ['Un élève lit 101 comme cent un. Quelle première activité ?', ['Recopier 101','Décomposer en 1×4 + 0×2 + 1×1','Ajouter un zéro à gauche'],1,'La décomposition fait apparaître la base et donne 5.'],
  ],
  M2: [
    ['Un élève fréquente plusieurs clubs et chaque club accueille plusieurs élèves. Quel modèle évite de répéter leurs noms ?', ['Un champ clubs contenant une liste','Une table Adhésion avec les deux identifiants comme clé composée','Un club unique par élève'],1,'Une ligne par couple élève–club matérialise la relation plusieurs-à-plusieurs et interdit les doublons.'],
    ['Sans SGBD, comment simuler une jointure interne sur Classe.id = Élève.classe_id ?', ['Former une ligne par paire correspondante','Aligner les lignes par position','Supprimer les identifiants répétés avant la jointure'],0,'Deux élèves de la même classe donnent deux paires. Une classe vide ne produit aucune ligne.'],
    ['Notes de la classe A : 8, 12, NULL. Que renvoie SELECT AVG(note) FROM Notes WHERE classe = \'A\' ?', ['6,67','NULL','10'],2,'AVG ignore NULL. Il divise 20 par deux notes connues.'],
    ['Un élève écrit WHERE COUNT(*) > 2 après GROUP BY classe. Quelle correction ?', ['ORDER BY COUNT(*)','HAVING COUNT(*) > 2','WHERE classe > 2'],1,'HAVING filtre les groupes après agrégation. WHERE filtre les lignes avant le regroupement.'],
    ['Comment afficher les classes vides avec un effectif nul ?', ['LEFT JOIN depuis Classe et COUNT(e.id) avec GROUP BY sur la classe','INNER JOIN et COUNT(*)','LEFT JOIN et COUNT(*)'],0,'Pour la classe vide, la clé non nulle de l’élève devient NULL dans la ligne produite. COUNT(e.id) l’ignore.'],
    ['Quelle contrainte interdit un élève sans classe valide ?', ['UNIQUE seul sur classe_id','DEFAULT 0','classe_id NOT NULL et clé étrangère contrôlée vers Classe(id)'],2,'NOT NULL impose une valeur et la clé étrangère impose une classe existante.'],
    ['Une commande contient plusieurs produits. Où placer la quantité achetée de chaque produit ?', ['Dans Produit','Dans LigneCommande liée au produit et à la commande','Dans Client'],1,'La quantité dépend de la ligne de commande et varie entre commandes.'],
    ['En recopiant =B2*$E$1 une ligne plus bas, quelle formule permet de vérifier le résultat ?', ['=B3*$E$1','=B3*$E$2','=B2*$E$1'],0,'La référence B2 est relative. Les deux coordonnées de E1 restent fixes.'],
  ],
  M3: [
    ['Pour introduire if / else en C, quelle tâche isole la sélection ?', ['Trier un tableau','Afficher admis si note ≥ 10, sinon ajourné','Calculer uniquement une somme'],1,'Un seuil et deux sorties suffisent pour opposer les branches.'],
    ['En binôme, comment rendre visible une erreur de mise à jour de x ?', ['Un élève prédit la trace, l’autre exécute, puis ils inversent','Le plus rapide code seul','Les deux copient le corrigé'],0,'Comparer la prédiction aux valeurs observées localise la première divergence.'],
    ['En C, int x = 7, y = 2; double z = x / y; Quelle valeur prend z ?', ['3,5','4','3,0'],2,'Les opérandes sont entiers. La division donne 3 avant la conversion en double.'],
    ['En C, if (x = 0) échoue même lorsque x valait 0. Quel changement teste l’égalité ?', ['x != 0','x == 0','x <= 0'],1,'L’affectation écrit zéro et produit une condition fausse. == compare sans modifier x.'],
    ['Quel test révèle la différence entre âge < 12 et âge <= 12 ?', ['12','11','13'],0,'Seule la borne 12 change de branche.'],
    ['Deux chaînes C de même contenu sont dans des tableaux distincts. Quel test compare leur texte ?', ['a == b','sizeof a == sizeof b','strcmp(a, b) == 0'],2,'Pour deux chaînes terminées par zéro, strcmp compare les caractères et renvoie zéro en cas d’égalité.'],
    ['En Python, que vaut list(range(2, 7, 2)) ?', ['[2, 4, 6, 8]','[2, 4, 6]','[2, 3, 4, 5, 6]'],1,'On part de 2 avec un pas de 2 et une borne supérieure exclue.'],
    ['Deux objets Compte partagent par erreur le même solde de classe. Que faut-il faire ?', ['Initialiser un solde propre à chaque instance','Renommer la classe','Arrondir le solde'],0,'Chaque compte doit posséder son propre état. Tester un dépôt sur un seul compte.'],
  ],
  M4: [
    ['Quelle activité distingue topologie et service ?', ['Citer des marques','Dessiner les liaisons puis identifier la messagerie utilisée','Mémoriser une adresse'],1,'La topologie décrit les connexions. Le service répond à un besoin.'],
    ['Internet tombe mais le réseau local fonctionne. Quel exercice reste réalisable sans accès externe ?', ['Transférer un fichier entre deux postes du même réseau configurés pour le partage','Ouvrir un site distant non mis en cache','Envoyer un courriel via un serveur distant'],0,'Les deux postes peuvent communiquer via le commutateur local.'],
    ['Quel poste appartient au même sous-réseau que 192.168.4.10/24 ?', ['192.168.5.10/24','192.168.4.255/24','192.168.4.90/24'],2,'Le préfixe est 192.168.4 et .255 est l’adresse de diffusion de ce réseau.'],
    ['Un élève confond le Web et Internet. Quel contre-exemple proposer ?', ['Une page HTML','Un transfert SFTP sur Internet sans navigateur','Une recherche Web'],1,'Internet transporte aussi des services distincts du Web.'],
  ],
};
const distance = [
  ['Analyse', 'Avant de prévoir une capsule en ligne, quelle information recueillir ?', ['Accès réel des élèves au matériel et au réseau','Couleur du générique','Nom du fichier final'],0,'Le diagnostic détermine les formats accessibles.'],
  ['Conception', 'Quel objectif observable vise la topologie ?', ['Apprécier les réseaux','Identifier une étoile et justifier le rôle du point central','Regarder une vidéo'],1,'Identifier et justifier produisent des traces évaluables.'],
  ['Développement', 'Que montrer pour faire comprendre la panne du point central d’une étoile simple ?', ['Une liste de sites','Une définition seule','Le trajet avant et après la coupure du commutateur central'],2,'La comparaison montre que les échanges entre postes dépendent du point central.'],
  ['Mise en œuvre', 'Quelle organisation permet de suivre les réponses individuelles dans Teams ?', ['Publier un devoir avec consigne et remise individuelle','Déposer uniquement un lien','Afficher la correction avant la tâche'],0,'Le devoir recueille une production par élève.'],
  ['Évaluation', 'Comment étudier l’attractivité du dispositif à distance ?', ['Compter les diapositives','Croiser participation et retours anonymes sur l’intérêt','Mesurer uniquement la durée du fichier'],1,'Les traces de participation et les perceptions apportent deux éclairages complémentaires.'],
];
export function sets(id) {
  const [,topics,related] = workshops[id];
  const groups = new Map();
  const add = (name, item) => {
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(item);
  };
  if (id === 'M4') for (const [ctx,q,options,answer,just] of distance)
    add('2020 · ADDIE', {ctx,q,options,answer,just});
  // Les suffixes aN correspondent aux identifiants historiques immuables des annales.
  for (const item of QUESTIONS.filter(x => isAnnales(x) && x.year >= 2020 &&
    (x.part === id || (x.part.startsWith('D') && related.includes(Number(x.id.split('-a')[1])))))
    .sort((a,b) => a.year - b.year)) add(item.year + ' · Annales', item);
  for (const key of topics) for (const [source] of corrections[key])
    add(labels[key], byId('q792:' + source));
  proposals[id].forEach(([q,options,answer,just],i) =>
    add('Questions prédictives', {q,options,answer,just,ctx:i < 4 ? axes[i] : 'Approfondissement'}));
  return [...groups];
}