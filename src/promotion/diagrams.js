// États illustrés parallèles aux trois étapes du cours.
export const diagrams={
 algo:['8   14   19','8   [14]   19','indice → 1'],
 c:['n [7]','p ──→ n [7]','p ──→ n [8]'],
 objet:['Devoir d','d → Projet','Projet.points() → 15'],
 web:['Navigateur → POST','Serveur → 23 > 20','422 ← Serveur'],
 sql:['Classe [id]','Classe 1 ── * Élève','Élève.classe_id → Classe.id'],
 os:['13 = 1101₂','11 | 01','101 | 01 = 21'],
 ip:['IPv4 • 32 bits','26 réseau | 6 hôte','.64 ┃ .65 … .126 ┃ .127'],
 office:['B2 [12]   F1 [2]','C2 = B2 × $F$1','C3 = B3 × $F$1'],
 ia:['Capteur → 31 °C','31 > 30 → alerte','Mesure → contrôle → décision'],
 plan:['Objectif → répéter','Entrées → trace → sortie','Papier ⇄ poste'],
 gestion:['Élève → professeur','Professeur → indice','Élève → prédiction → test'],
 eval:['Cellule [12]','Formule absente','Source modifiée → [12]'],
 rem:['x = x + 1 ?','x [3] → [4]','y [3] → [6]'],
 growth:['محاولة فردية','مساعدة جزئية','إنجاز مستقل'],
 group:['دور واحد','رصد المشاركة','تبادل الأدوار']
}
export const further={
 algo:'Pour traiter un fichier de lignes « nom,note », lire chaque chaîne, séparer les champs et convertir la note avant de construire un enregistrement. Une fonction retourne une valeur, une procédure peut modifier une structure. En récursivité, préciser le cas de base et la quantité qui décroît. Dans un arbre de recherche ordonné, comparer à la racine puis choisir un sous-arbre.',
 c:'Avec char ligne[80], fgets(ligne, sizeof ligne, f) lit au plus 79 caractères et termine la chaîne en cas de succès. Tester le retour avant usage. Une déclaration absente peut produire un diagnostic à la compilation. Un pointeur invalide peut compiler puis produire un comportement indéfini.',
 objet:'Java • parcourir une List<Note> avec for (Note n : notes). Intercepter une IllegalArgumentException au point de saisie pour indiquer la plage attendue. En Python, traiter ValueError autour de int(texte) sans masquer les autres erreurs.',
 web:'Une session associe un identifiant opaque à un état côté serveur. Un cookie de session peut porter les attributs Secure, HttpOnly et SameSite. Contrôler les droits à chaque requête et encoder les données au moment de les afficher.',
 sql:'Cas d’utilisation • Enseignant → enregistrer une note. Séquence • Enseignant → formulaire → service → base, puis confirmation en sens inverse. Planifier une recette sur une classe fictive et suivre le nombre de scénarios validés. Avant DELETE FROM Note WHERE id=7, vérifier la ligne dans une transaction et l’intégrité des relations.',
 os:'En tourniquet, chaque processus prêt dispose au plus d’un quantum avant de retourner en queue. Un processus bloqué sur le disque ne consomme pas son quantum suivant. Le contrôleur signale la fin de l’entrée-sortie au processeur.',
 ip:'Une étoile centralise les liaisons autour du commutateur. En cas de panne, vérifier lien, configuration IP, passerelle puis résolution DNS. Le pare-feu filtre selon des règles, un IDS signale les anomalies et un IPS peut bloquer le trafic suspect. Pour un courriel inattendu, vérifier la demande par un canal connu sans ouvrir la pièce jointe.',
 office:'Une fusion Word associe un modèle aux lignes du tableur. Prévisualiser les enregistrements avant export PDF. Pour la messagerie distinguer SMTP pour l’envoi et IMAP pour la consultation. Pour une vidéo, MP4 est un conteneur et H.264 un codec. Réduire le débit diminue le poids et peut dégrader les détails.'
}
