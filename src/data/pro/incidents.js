// Chaque ligne décrit un incident, la décision attendue et une erreur plausible.
export const incidents = {
  'm205-s1': [
    ['Nadia cherche quatre commandes dans plusieurs onglets.', 'Regrouper les commandes dans la barre d’accès rapide', 'Réduire le ruban pour masquer les onglets'],
    ['Nadia veut un espace Courriers avec deux groupes nommés.', 'Créer un onglet personnalisé avec ses groupes', 'Renommer le document Courriers'],
    ['Le poste de Nadia va être remplacé.', 'Exporter les personnalisations du ruban avant le changement', 'Copier uniquement le dernier courrier']
  ],
  'm205-s2': [
    ['Le titre doit rester sur toute la largeur.', 'Appliquer les deux colonnes au texte sélectionné sous le titre', 'Appliquer les colonnes au document entier'],
    ['Seule l’annexe centrale doit pivoter.', 'Isoler l’annexe par deux sauts de section et régler son orientation', 'Insérer deux simples sauts de page et changer toute l’orientation'],
    ['Le second article doit commencer en haut de la colonne suivante.', 'Insérer un saut de colonne avant cet article', 'Insérer un saut de page avant cet article']
  ],
  'm205-s3': [
    ['Les 42 titres de niveau 1 doivent changer de taille.', 'Modifier le style Titre 1 déjà appliqué aux 42 titres', 'Modifier uniquement le premier titre en sélectionnant son texte'],
    ['Chaque nouveau rapport doit reprendre la même structure.', 'Distribuer un modèle Word avec les styles et sections', 'Distribuer une capture du rapport précédent'],
    ['La charte change pour toutes les couleurs liées au thème.', 'Mettre à jour la palette du thème', 'Modifier seulement la couleur de page']
  ],
  'm205-s4': [
    ['Le volet de navigation ignore les titres en gras.', 'Attribuer un style de titre hiérarchique', 'Augmenter la taille du gras'],
    ['Un chapitre et ses trois sous-parties changent de place.', 'Déplacer le titre parent avec son contenu en mode Plan', 'Déplacer seulement le texte du titre'],
    ['Une sous-partie apparaît au même niveau que son chapitre.', 'Abaisser son niveau dans le plan', 'Ajouter des espaces devant le titre']
  ],
  'm205-s5': [
    ['Trois pages ajoutées ont décalé les références du sommaire.', 'Actualiser la table des matières', 'Corriger uniquement le premier numéro à la main'],
    ['Une image est absente de la liste des figures.', 'Ajouter une légende Figure puis actualiser la liste', 'Renommer le fichier image'],
    ['Le terme Budget manque dans l’index.', 'Marquer les occurrences utiles puis actualiser l’index', 'Mettre le terme en gras dans le corps du texte']
  ],
  'm205-s6': [
    ['Deux stagiaires homonymes ont des horaires différents.', 'Vérifier les horaires par identifiant individuel', 'Fusionner les lignes qui portent le même nom'],
    ['Les 150 aperçus affichent le même nom.', 'Remplacer le nom fixe par le champ de fusion Nom', 'Corriger le nom dans la première lettre seulement'],
    ['Une convocation contient une heure vide.', 'Suspendre cette convocation et consulter le planning validé', 'Recopier l’heure de la ligne précédente']
  ],
  'm205-s7': [
    ['La couverture doit rester sans en-tête.', 'Activer Première page différente dans la section concernée', 'Effacer l’en-tête commun à toutes les pages'],
    ['Le texte de l’annexe remplace aussi l’en-tête précédent.', 'Désactiver Lier au précédent avant de modifier cet en-tête', 'Ajouter un saut de ligne dans cet en-tête'],
    ['Les candidats doivent choisir une seule filière autorisée.', 'Insérer une liste déroulante de filières', 'Insérer une zone de texte libre']
  ],
  'm205-s8': [
    ['Deux réviseurs doivent justifier leurs corrections.', 'Activer le suivi des modifications avant la relecture', 'Accepter immédiatement toutes les modifications sans historique'],
    ['Une macro inconnue promet de nettoyer le rapport.', 'Faire contrôler son code et sa provenance avant exécution', 'Activer toutes les macros pour ce poste'],
    ['La copie publique affiche encore les noms des auteurs dans ses propriétés.', 'Inspecter et nettoyer les métadonnées de la copie', 'Renommer simplement le fichier']
  ],
  'm205-s9': [
    ['Les ventes strictement supérieures à 5 000 DH doivent ressortir.', 'Créer une règle de mise en forme conditionnelle > 5000', 'Créer une règle >= 5000'],
    ['Une échéance passée mais réglée apparaît en retard.', 'Combiner date dépassée et statut impayé', 'Comparer seulement la date à aujourd’hui'],
    ['Les nouvelles lignes restent sans couleur malgré des ventes élevées.', 'Contrôler la plage couverte par la règle', 'Modifier le format monétaire des anciennes lignes']
  ],
  'm205-s10': [
    ['Le bouton Mars ouvre la feuille Avril.', 'Corriger la destination du lien interne', 'Changer uniquement le texte visible du bouton'],
    ['Le logo déformé doit retrouver ses proportions.', 'Repartir du logo original et verrouiller ses proportions', 'Étendre seulement sa largeur au hasard'],
    ['La macro doit rester disponible après fermeture du classeur.', 'Enregistrer le classeur contenant la macro en XLSM', 'Enregistrer le classeur en XLSX']
  ],
  'm205-s11': [
    ['La direction veut suivre douze mois consécutifs.', 'Tracer une courbe avec les mois dans l’ordre chronologique', 'Trier les mois par chiffre d’affaires avant de tracer la courbe'],
    ['Il faut comparer les résultats de huit commerciaux.', 'Utiliser des barres avec une échelle commune partant de zéro', 'Utiliser huit graphiques avec des échelles différentes sans légende'],
    ['Le graphique ignore les ventes de décembre.', 'Vérifier que décembre figure dans la plage source', 'Changer la couleur de novembre']
  ],
  'm205-s12': [
    ['Le service demande les clients actifs de Fès uniquement.', 'Combiner Ville = Fès ET Statut = Actif', 'Retenir Ville = Fès OU Statut = Actif'],
    ['Les montants doivent rester associés aux clients pendant le tri.', 'Trier les lignes complètes sur le montant', 'Trier uniquement les cellules de montant'],
    ['Les villes en lignes doivent devenir des colonnes dans une copie.', 'Utiliser le collage spécial Transposer', 'Inverser l’ordre de tri des villes']
  ],
  'm205-s13': [
    ['Un même client apparaît en plusieurs groupes séparés.', 'Trier par client avant de calculer les sous-totaux', 'Trier uniquement par montant avant les sous-totaux'],
    ['Les trois agences ont les mêmes produits dans des ordres différents.', 'Consolider par libellés de produits vérifiés', 'Additionner les lignes par position sans vérifier les libellés'],
    ['Le total consolidé vaut le double des ventes détaillées.', 'Exclure les lignes de totaux déjà incluses avec le détail', 'Diviser systématiquement chaque vente par deux']
  ],
  'm205-s14': [
    ['Le tableau croisé affiche le nombre de ventes au lieu des recettes.', 'Vérifier les montants numériques et choisir Somme', 'Conserver Nombre et appliquer un format monétaire'],
    ['Une nouvelle agence manque après ajout de lignes.', 'Inclure les lignes dans la source puis actualiser le tableau', 'Renommer une agence existante'],
    ['Le directeur veut filtrer les résultats par ville en un clic.', 'Ajouter un segment Ville connecté au tableau', 'Supprimer les lignes des autres villes dans la source']
  ],
  'm205-s15': [
    ['La quantité saisie doit être un entier de 1 à 50 inclus.', 'Valider les nombres entiers entre 1 et 50 avec alerte bloquante', 'Afficher zéro décimale sans contrôler la saisie'],
    ['Les employés doivent saisir les quantités sans écraser les formules.', 'Déverrouiller les entrées et protéger la feuille avec les calculs verrouillés', 'Verrouiller les entrées et laisser les calculs modifiables'],
    ['Une formule a été écrasée hier dans le classeur partagé versionné.', 'Comparer avec la version précédente et récupérer la formule vérifiée', 'Restaurer tout le classeur sans vérifier les saisies du jour']
  ],
  'm205-s16': [
    ['La macro mensuelle traite 100 lignes mais le nouveau rapport en contient 135.', 'Adapter la plage et tester la dernière ligne sur une copie', 'Réutiliser la plage fixe des 100 premières lignes'],
    ['Une seconde exécution ajoute un deuxième tableau identique.', 'Réutiliser le tableau existant après vérification', 'Créer un nouveau tableau à chaque lancement'],
    ['Le graphique diffusé présente encore les données du mois précédent.', 'Actualiser la synthèse et comparer ses totaux au mois courant', 'Changer seulement le mois dans le titre']
  ],
  'm205-s17': [
    ['Le logo doit apparaître sur toutes les diapositives utilisant le même masque.', 'Ajouter le logo dans le masque commun', 'Placer le logo sur la première diapositive normale'],
    ['Les nouvelles diapositives doivent respecter la charte graphique.', 'Définir les couleurs et polices du thème', 'Colorer manuellement les diapositives déjà créées'],
    ['Une disposition particulière masque le pied de page.', 'Vérifier son espace réservé et les réglages du pied de page', 'Modifier uniquement la date du fichier']
  ],
  'm205-s18': [
    ['Le bouton Retour renvoie à une mauvaise diapositive.', 'Corriger la cible de l’action et tester en diaporama', 'Modifier seulement la forme du bouton'],
    ['Les trois indices apparaissent simultanément.', 'Régler leur ordre et leur déclenchement au clic', 'Changer la transition entre les diapositives'],
    ['Le PDF doit permettre de lire toutes les étapes animées.', 'Créer des pages statiques distinctes et vérifier le PDF exporté', 'Compter sur la lecture des animations PowerPoint dans le PDF']
  ],
  'm205-s19': [
    ['La règle Factures classe aussi des publicités.', 'Affiner les critères et tester sur des exemples positifs et négatifs', 'Classer tous les messages contenant le mot prix'],
    ['La réponse à un fournisseur est attendue vendredi.', 'Ajouter un indicateur de suivi avec échéance vendredi', 'Marquer seulement le message comme lu'],
    ['Une facture doit être retrouvée par expéditeur et période.', 'Combiner les critères expéditeur et date dans la recherche', 'Limiter la recherche aux messages non lus']
  ],
  'm205-s20': [
    ['Un partenaire change d’adresse avant la diffusion du rapport.', 'Vérifier la nouvelle adresse et mettre à jour la fiche et le groupe', 'Réutiliser les destinataires du dernier envoi'],
    ['La signature officielle vient de changer.', 'Mettre à jour la signature et contrôler un brouillon issu du modèle', 'Modifier uniquement la signature d’un ancien message envoyé'],
    ['Le rapport final doit être relu avant vendredi.', 'Affecter une tâche de relecture avec échéance et rappel', 'Archiver le rapport dans les éléments envoyés']
  ],
  eg1: [
    ['Le poste démarre mais l’écran indique Aucun signal.', 'Vérifier le câble vidéo et la source sélectionnée', 'Réinstaller immédiatement le traitement de texte'],
    ['Les applications ralentissent quand la mémoire vive est saturée.', 'Contrôler la consommation de mémoire des processus', 'Augmenter la résolution de l’écran'],
    ['Le service veut retrouver les documents après extinction.', 'Enregistrer sur un support de stockage persistant', 'Garder les documents uniquement en mémoire vive']
  ],
  eg2: [
    ['Le service doit envoyer une copie numérique d’une lettre papier.', 'Numériser la lettre puis vérifier la lisibilité du fichier', 'Imprimer une seconde copie papier'],
    ['Tous les postes signalent que l’imprimante réseau est hors ligne.', 'Vérifier son alimentation et sa connexion au réseau', 'Réinstaller le traitement de texte sur un seul poste'],
    ['Un téléphone professionnel perdu contient des documents internes.', 'Alerter le service informatique et demander le verrouillage à distance', 'Attendre la prochaine synchronisation sans prévenir le service']
  ],
  eg3: [
    ['Le dossier Inventaire doit rester récupérable si le disque tombe en panne.', 'Sauvegarder sur un support indépendant autorisé', 'Créer un raccourci sur le même disque'],
    ['Le technicien veut contrôler le contenu du dossier courant sous DOS.', 'Utiliser DIR pour lister les fichiers', 'Utiliser CLS pour afficher les fichiers'],
    ['L’équipe veut prouver que la sauvegarde est exploitable.', 'Restaurer dans un dossier de test et comparer les fichiers', 'Vérifier uniquement la présence du nom de l’archive']
  ]
};
