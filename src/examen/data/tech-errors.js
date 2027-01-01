import { reminders } from './tech-reminders.js';
// Les distracteurs sont associés avant le mélange des choix.
const reasons={
 M1:[
  ['Le système coordonne les ressources. Le schéma décrit ici les étapes du calcul.','Les périphériques servent à saisir ou restituer des informations, pas à décrire toute la transformation.'],
  ['Le toucher fournit une entrée, mais l’écran affiche aussi des résultats.','La dalle détecte également les gestes de l’utilisateur.'],
  ['Recopier ne permet pas de voir ce qui survit à une extinction.','La sanction ne corrige pas la confusion entre stockage et mémoire de travail.'],
  ['14 h correspondent aux réseaux et à Internet.','22 h correspondent au module des logiciels.']],
 M2:[
  ['6 h ne couvrent pas la durée prévue pour le traitement de texte.','22 h représentent tout le module des logiciels.'],
  ['La note seule n’indique pas pourquoi les espaces posent problème.','Un changement de police ou de marge peut casser le centrage par espaces.'],
  ['Connaître le terme ne prouve pas que l’élève sait créer les dossiers.','Reconnaître des mots ne montre pas la maîtrise du geste demandé.'],
  ['Les parenthèses règlent les priorités de calcul, pas la recopie.','Un graphique affiche les résultats sans fixer la référence de la formule.']],
 M3:[
  ['L’affectation fait partie des instructions de base au tronc commun.','Une condition permet de choisir un chemin au tronc commun.'],
  ['L’erreur vient du sens attribué à l’égalité et non d’une étape du développement.','L’élève applique une conception mathématique précise. Rien ne permet de conclure à un blocage affectif.'],
  ['Une valeur unique ne révèle pas ce qui se passe dans l’autre branche.','Une instruction bien écrite peut contenir une mauvaise borne.'],
  ['Ces trois essais parcourent les intervalles sans vérifier la valeur exacte des seuils.','Ces extrêmes laissent la zone intermédiaire et les deux seuils sans contrôle.'],
  ['L’abstraction conserve les attributs pertinents en écartant les détails.','Reconnaître des motifs consiste à chercher ce qui revient dans plusieurs cas.']],
 M4:[
  ['Un même bâtiment peut héberger beaucoup de postes sans devenir un réseau étendu.','Le débit peut varier pour une même étendue géographique.'],
  ['Une panne de poste isole ce poste. Ici le point commun à toutes les liaisons tombe.','Sans autre chemin, les postes ne peuvent plus échanger à travers le centre.'],
  ['Internet transporte également le courrier et de nombreux autres services.','Le navigateur est le logiciel utilisé pour consulter des pages.'],
  ['Le chat privilégie la conversation. La pièce jointe accompagne ici un message différé.','Le moteur recherche des ressources sans adresser le document à son destinataire.']],
 bits:[['1001 active les poids 8 et 1.','0110 active les poids 4 et 2.'],['Le produit obtenu est encore en bits.','Cent correspond au nombre de pixels. Chacun utilise deux octets.']],
 system:[['Un navigateur suppose un système déjà chargé.','Le tableur est une application utilisateur.'],['Le dossier parent conserve le chemin /cours.','La commande de déplacement a déjà retiré le dernier dossier.']],
 model:[['Deux classes ne peuvent pas avoir la même clé primaire.','Chaque élève possède un identifiant distinct.'],['La même combinaison de trois valeurs existe déjà.','La référence à l’élève est obligatoire.']],
 join:[['Le même numéro de classe peut correspondre à deux lignes élèves.','Une référence NULL ne vérifie pas une égalité de jointure.'],['COUNT(*) conserve la ligne produite même sans élève.','La classe existe toujours et sa propre clé reste renseignée.']],
 group:[['La note égale à la borne est également retenue.','La note 9 est inférieure au seuil.'],['Diviser par trois revient à traiter la valeur absente comme un zéro.','Le zéro enregistré compte dans le dénominateur.']],
 office:[['Les deux dollars empêchent la ligne de F2 de changer.','C4 ne contient aucun verrou de ligne.'],['Le nombre compte les ventes sans additionner les montants.','La moyenne est la valeur par vente, pas le total.']],
 algo:[['La somme de 1 à 3 oublie le terme initial 4.','Il faut additionner les valeurs successives, pas compter les tours.'],['Une liste impaire a également un élément central.','La comparaison lexicographique accepte des noms de longueurs différentes.']],
 c:[['Tu as conservé la valeur avant l’écriture via le pointeur.','Trois est le facteur et non le produit.'],['Tu as ignoré le décalage initial de deux cases.','Cette case est la base p[0].']],
 objects:[['La référence b désigne la même instance que a.','Aucun constructeur n’est appelé.'],['Chat est le type spécialisé.','La généralisation est orientée vers le type général.']],
 ip:[['Le premier bloc se termine à 63.','Ce bloc commence après l’adresse 78.'],['Une trame Ethernet vise le prochain saut local.','La MAC du poste est celle de la source, pas de la destination.']],
 web:[['Le fragment après # est traité par le navigateur.','Le paramètre de recherche fait partie de la requête.'],['Les destinataires en copie visible peuvent lire les adresses.','L’objet renseigne le sujet du courrier.']],
};
export function enrichCard(card,key,i){
  const check=card.check;
  let j=0;
  const feedback=check.o.map((_,n)=>n===check.a?check.why:reasons[key][i][j++]);
  return {...card,keys:card.keys||reminders[key]?.[i],check:{...check,feedback}};
}
export const addieErrors=[
 ['La palette graphique ne renseigne pas sur la possibilité de se connecter.','Le nom du fichier ne mesure pas les ressources des élèves.'],
 ['Une préférence déclarée ne démontre pas une compétence observable.','Regarder décrit une activité sans preuve de compréhension.'],
 ['Une liste ne montre pas comment les postes échangent.','Une définition seule ne rend pas la panne visible.'],
 ['Un lien donne accès au contenu mais ne collecte pas de réponse.','Montrer la solution avant la tâche empêche une production autonome.'],
 ['Le nombre de diapositives décrit le support et non l’intérêt des élèves.','La durée du fichier ne dit rien sur la participation réelle.'],
];
export const revised={
 'M3-0-5-342':[null,'Une instruction valide peut produire un résultat faux. Le test manuel examine aussi les valeurs obtenues.','Le test sur papier complète les essais sur machine.','Une trace manuelle ne mesure pas le temps réel sur le processeur.','Essaie une entrée connue et compare le résultat prévu avec la trace.'],
 'M3-0-9-346':['Le besoin guide le choix des données utiles.',null,'Le traitement utilise les données qui doivent être identifiées au préalable.','Un résultat calculé se déduit des entrées et du traitement.','Pars de la question à résoudre et termine par la sortie.'],
 'M3-0-60-396':['Il manque le contrôle manuel avant la traduction en programme.',null,'Programmer avant de formaliser la méthode inverse les étapes demandées.','Le test prévu porte sur l’algorithme avant la programmation.','Cherche le test placé entre algorithme et programme.'],
};
