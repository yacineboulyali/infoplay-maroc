export const proposalErrors={
 M1:[
 ['Le poids suivant vaut deux fois 8, sans ajouter une unité.','18 est la valeur à représenter. Un poids binaire est une puissance de deux.'],
 ['La dictée ne permet pas de manipuler une adresse mémoire.','Un seul élève effectuerait les opérations. Il faut observer le raisonnement de chacun.'],
 ['Le temps de démarrage mesure une durée, pas la conservation des données.','Le nombre de fichiers ne permet pas de comparer une valeur en RAM et une donnée enregistrée.'],
 ['Recopier ne modifie pas la lecture décimale des positions.','Un zéro initial conserve la même valeur. Il ne fait pas apparaître les poids.']],
 M2:[
 ['Une liste dans une cellule complique les contrôles sur chaque adhésion.','Un élève ne pourrait plus fréquenter deux clubs.'],
 ['Les positions ne garantissent pas la correspondance des clés.','Une même classe peut être référencée par plusieurs élèves légitimes.'],
 ['Ce calcul remplace une absence par zéro et divise par trois.','Deux notes connues suffisent pour calculer une moyenne.'],
 ['ORDER BY ordonne les résultats mais ne retire aucun groupe.','Cette condition compare le numéro de classe, pas son effectif.'],
 ['La jointure interne élimine la classe vide avant le comptage.','La ligne conservée par LEFT JOIN est comptée par COUNT(*) même sans élève.'],
 ['UNIQUE empêcherait plusieurs élèves de partager une classe.','La valeur par défaut ne garantit ni l’existence de la classe ni une valeur obligatoire.'],
 ['Le produit peut être vendu en quantités différentes selon la commande.','Un client peut commander plusieurs produits en quantités distinctes.'],
 ['Le dollar devant 1 verrouille la ligne du taux.','B2 est relative et descend d’une ligne.']],
 M3:[
 ['Le tri ajoute des comparaisons répétées et détourne l’attention du premier branchement.','Une somme sans condition se limite à une séquence.'],
 ['Le second élève ne peut ni formuler sa prédiction ni expliquer l’écart.','Une copie identique ne révèle pas la première opération mal comprise.'],
 ['Il faudrait convertir un opérande avant la division.','La division entière ne fait pas un arrondi au plus proche.'],
 ['!= teste une différence.','Les nombres négatifs satisferaient aussi cette condition.'],
 ['Avec 11, les deux conditions sont vraies.','Avec 13, les deux conditions sont fausses.'],
 ['En C, ces tableaux sont convertis en pointeurs dans cette comparaison.','Une même taille ne garantit pas les mêmes caractères.'],
 ['8 dépasse la borne de cette progression.','Cette liste avance d’une unité et oublie le pas de deux.'],
 ['Le nom de la classe ne change pas le partage du champ.','L’arrondi modifie la précision, sans séparer les états des deux objets.']],
 M4:[
 ['Une marque ne décrit ni les liaisons ni l’usage du réseau.','Une adresse identifie une destination et non l’organisation des connexions.'],
 ['Un site distant non disponible localement requiert une liaison externe.','Un serveur distant reste inaccessible pendant la coupure.'],
 ['Le troisième octet diffère dans le préfixe de 24 bits.','Tous les bits hôtes sont à 1. Cette adresse est réservée à la diffusion.'],
 ['La consultation d’une page reste un usage du Web.','Un moteur de recherche Web ne montre pas un autre service Internet.']],
};
export function feedbackFor(options,answer,why,errors) {
  let j=0;
  return options.map((_,i)=>i===answer?why:errors[j++]);
}