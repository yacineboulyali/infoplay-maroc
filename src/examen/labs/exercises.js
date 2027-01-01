import {simulate} from './scenarios.js';
import {traceCode} from './code.js';

const basic=(task,solution,hint,why,accept)=>({task,solution,hint,why,accept});
const sql=(task,solution,hint,why)=>({task,solution,hint,why,sql:true});
const code=(task,solution,hint,why,expected,init=n=>'int n = '+n+';',state)=>({task,solution,hint,why,expected,init,state});
const account=n=>'Compte a = new Compte('+n+');';
const pair=n=>account(n)+' Compte b = new Compte(5);';
const cash=(a,b)=>rows=>rows.get('a')==='Compte #1 · solde '+a && rows.get('b')==='Compte #2 · solde '+b;
const lines=s=>s.trim().split(/\n+/).map(l=>l.trim());
export const exercises={
  bits:[
    basic('Entre le nombre décimal qui produit 1011 en binaire.','11','Place les poids 8, 4, 2, 1 sous les bits.','Les bits actifs valent 8 + 2 + 1.',s=>+s===11),
    basic('Trouve le plus petit entier positif qui demande huit bits.','128','Le dernier entier sur sept bits vaut 127.','Le premier bit de poids 2⁷ donne 10000000.',s=>+s===128),
    basic('Entre la valeur sur huit bits dont seuls les bits 7, 5 et 0 valent 1. Le bit 0 est à droite.','161','Additionne trois puissances de deux.','128 + 32 + 1 donne 10100001.',s=>+s===161),
  ],
  system:[
    basic('Depuis /home/aya, affiche le chemin courant.','pwd','Utilise la commande qui affiche le dossier de travail.','pwd affiche le chemin absolu, ls liste le contenu.',s=>s==='pwd'),
    basic('Entre dans cours et termine en affichant son contenu.','cd cours\nls','Change de dossier avant de lister.','Le dossier cours contient algo.txt.',(s,t)=>t.at(-1).title==='ls'&&t.at(-1).text.includes('algo.txt')),
    basic('Visite cours, rejoins images en chemin relatif puis affiche le chemin final.','cd cours\ncd ../images\npwd','Remonte au dossier parent avant de rejoindre le dossier voisin.','.. ramène à aya. images est au même niveau que cours.',(s,t)=>t.some(x=>x.text.endsWith('/aya/cours'))&&t.at(-1).title==='pwd'&&t.at(-1).text.endsWith('/aya/images')&&!/cd\s+\//.test(s)),
  ],
  office:[
    basic('Écris 8;12;15 sur la première ligne et calcule la somme de A1 à A3.','8;12;15\n=SOMME(A1:A3)','Commence la formule par =.','La plage inclut ses deux bornes. 8 + 12 + 15 = 35.'),
    basic('Avec 5;10;14;18 calcule la moyenne des trois dernières cellules.','5;10;14;18\n=MOYENNE(A2:A4)','Exclus A1 de la plage.','La somme 42 divisée par trois donne 14.'),
    basic('Avec 4;16;9;0 affiche le minimum puis le maximum de toute la plage, une formule par ligne.','4;16;9;0\n=MIN(A1:A4)\n=MAX(A1:A4)','Réutilise la plage A1:A4 pour les deux calculs.','Le zéro est une valeur. Les bornes observées sont 0 et 16.'),
  ],
  ip:[
    basic('Écris 192.168.1.10 avec un préfixe qui laisse 8 bits hôtes.','192.168.1.10/24','Le préfixe mesure la partie réseau.','32 − 8 = 24 bits réseau.'),
    basic('Associe à 10.0.0.12 le plus petit bloc IPv4 classique permettant 30 hôtes utilisables.','10.0.0.12/27','Ajoute deux adresses avant de chercher une puissance de deux.','32 adresses exigent 5 bits hôtes. Le préfixe vaut 27.'),
    basic('Écris le premier hôte du bloc de 64 adresses contenant 192.168.2.154, avec son préfixe.','192.168.2.129/26','Les blocs débutent à 0, 64, 128 et 192.','Le réseau débute à 128. Ajoute un pour le premier hôte. Six bits restent disponibles.'),
  ],
  web:[
    basic('Écris une URL HTTP pour la page /cours sur ecole.test au port par défaut.','http://ecole.test/cours','Commence par http:// puis ajoute le nom et le chemin.','Le port HTTP par défaut est 80.'),
    basic('Utilise HTTPS sur ecole.test au port 8443 pour joindre /notes.','https://ecole.test:8443/notes','Place le port après le nom avec deux-points.','Le port explicite remplace 443 sans désactiver TLS.'),
    basic('Ouvre /recherche sur ecole.test en HTTPS, paramètre q=sql et fragment aide.','https://ecole.test/recherche?q=sql#aide','La requête commence par ? et le fragment par #.','Seul /recherche?q=sql est transmis avec GET. Le navigateur conserve #aide.'),
  ],
  model:[
    sql('Ajoute la classe 10 nommée Oasis.','INSERT INTO Classe(id,nom) VALUES(10,\'Oasis\');','Précise les colonnes dans le même ordre que les valeurs.','Le nom est du texte entre apostrophes. La clé 10 doit être libre.'),
    sql('Inscris Lina, identifiant 20, dans la classe 3 avec une note de 15.','INSERT INTO Eleve VALUES(20,\'Lina\',3,15);','Consulte le schéma pour retrouver la clé étrangère.','La troisième valeur référence Classe.id. La note doit être comprise entre 0 et 20.'),
    sql('Affecte tous les élèves sans classe à la classe 3 sans changer les autres.','UPDATE Eleve SET classe_id=3 WHERE classe_id IS NULL;','Teste une valeur absente avec IS NULL.','WHERE protège les élèves déjà affectés. Une égalité avec NULL ne sélectionne aucune ligne.'),
    sql('Augmente de 2 les notes strictement inférieures à 10, seulement en classe 1.','UPDATE Eleve SET note=note+2 WHERE classe_id=1 AND note<10;','Combine les deux conditions avec AND.','Le calcul part de la note existante. Les notes inconnues ne satisfont pas le filtre.'),
    sql('Supprime uniquement les classes qui ne contiennent aucun élève.','DELETE FROM Classe WHERE NOT EXISTS (SELECT 1 FROM Eleve WHERE Eleve.classe_id=Classe.id);','Cherche pour chaque classe si une ligne liée existe.','NOT EXISTS évite le piège des références NULL qui rendent NOT IN incertain.'),
  ],
  join:[
    sql('Affiche le nom de chaque élève affecté puis le nom de sa classe, une ligne par élève.','SELECT e.nom,c.nom FROM Eleve e JOIN Classe c ON e.classe_id=c.id;','Compare la référence de l’élève à la clé de classe.','Une jointure interne exclut les élèves sans correspondance.'),
    sql('Affiche tous les noms des élèves puis leur classe, même sans affectation.','SELECT e.nom,c.nom FROM Eleve e LEFT JOIN Classe c ON e.classe_id=c.id;','La table à conserver se place à gauche.','La classe manquante devient NULL et la ligne élève reste visible.'),
    sql('Affiche uniquement les noms des classes vides.','SELECT c.nom FROM Classe c LEFT JOIN Eleve e ON e.classe_id=c.id WHERE e.id IS NULL;','Conserve les classes puis cherche la clé élève absente.','Une clé primaire non renseignée dans la ligne jointe signale une absence de correspondance.'),
    sql('Donne le nom de chaque classe puis son effectif, y compris zéro.','SELECT c.nom,COUNT(e.id) FROM Classe c LEFT JOIN Eleve e ON e.classe_id=c.id GROUP BY c.id;','Compte la clé côté élève, pas les lignes produites.','COUNT(*) compterait une ligne pour une classe vide. COUNT(e.id) ignore NULL.'),
    sql('Affiche chaque paire d’élèves de la même classe une fois, avec leurs deux identifiants dans l’ordre croissant.','SELECT a.id,b.id FROM Eleve a JOIN Eleve b ON a.classe_id=b.classe_id AND a.id<b.id;','Utilise deux alias de la même table.','La comparaison stricte des clés élimine les auto-paires et les doublons inversés.'),
  ],
  group:[
    sql('Compte les notes renseignées dans toute la table Eleve.','SELECT COUNT(note) FROM Eleve;','Passe la colonne à COUNT.','COUNT(note) exclut les notes absentes et inclut les zéros.'),
    sql('Renvoie la moyenne des notes connues de la classe 1.','SELECT AVG(note) FROM Eleve WHERE classe_id=1;','Filtre la classe avant le calcul.','AVG divise par le nombre de notes non nulles.'),
    sql('Pour chaque classe ayant des élèves, affiche classe_id puis la meilleure note. Exclus les élèves sans classe.','SELECT classe_id,MAX(note) FROM Eleve WHERE classe_id IS NOT NULL GROUP BY classe_id;','Regroupe après avoir retiré les références absentes.','MAX calcule une valeur par groupe. Un groupe sans note connue renvoie NULL.'),
    sql('Affiche classe_id et la moyenne des classes dont la moyenne atteint 12. Ignore les élèves sans classe.','SELECT classe_id,AVG(note) FROM Eleve WHERE classe_id IS NOT NULL GROUP BY classe_id HAVING AVG(note)>=12;','Le filtre de moyenne doit intervenir après le regroupement.','WHERE filtre les élèves et HAVING filtre les moyennes de classe.'),
    sql('Renvoie les identifiants des classes ayant au moins deux notes de 10 ou plus. Ignore les élèves sans classe.','SELECT classe_id FROM Eleve WHERE classe_id IS NOT NULL AND note>=10 GROUP BY classe_id HAVING COUNT(*)>=2;','Retire les notes insuffisantes avant de compter.','Une moyenne élevée ne garantit pas que deux élèves ont réussi.'),
  ],
  algo:[
    code('Affiche le double de n.','print(n * 2)','Utilise n dans le calcul.','Le même programme doit fonctionner pour chaque entrée.',n=>[2*n]),
    code('Affiche 1 si n atteint 10, sinon 0.','if (n >= 10) { print(1) } else { print(0) }','Teste précisément la borne 10.','Le signe >= inclut le seuil de réussite.',n=>[+(n>=10)]),
    code('Affiche le reste de la division de n par 2.','print(n % 2)','Utilise le modulo.','Le reste vaut 0 pour un nombre pair et 1 pour un impair positif.',n=>[n%2]),
    code('Affiche successivement les entiers de n à 1. Pour zéro, aucun affichage.','while (n > 0) { print(n); n--; }','Décrémente après chaque affichage.','Le test strict évite d’afficher zéro.',n=>Array.from({length:n},(_,i)=>n-i)),
    code('Affiche une seule fois la somme de 1 à n, ou 0 si n vaut 0.','s = 0; while (n > 0) { s += n; n--; } print(s)','Initialise un accumulateur avant la boucle.','Ajoute chaque terme puis affiche après la boucle.',n=>[n*(n+1)/2]),
  ],
  c:[
    code('Affiche le quotient entier de n par 3.','printf("%d", n / 3);','Utilise la division entière.','La partie fractionnaire est retirée pour ces entiers positifs.',n=>[Math.trunc(n/3)]),
    code('Affiche le dernier chiffre décimal de n.','printf("%d", n % 10);','Calcule le reste modulo 10.','Le quotient retire les unités, le reste les conserve.',n=>[n%10]),
    code('Déclare un pointeur p vers n, ajoute 4 à n via *p puis affiche n.','int *p = &n; *p += 4; printf("%d", n);','Prends l’adresse avec & puis écris avec *.','Le pointeur contient une adresse. *p donne accès à la valeur.',n=>[n+4],undefined,(n,r,t)=>r.get('p')==='&n'&&+r.get('n')===n+4&&t.some(x=>/^\*p\s*[+]?=/.test(x.title))),
    code('Permute n et m puis affiche n et m dans cet ordre avec deux affichages.','int temp=n; n=m; m=temp; print(n); print(m);','Conserve la valeur de n avant de la remplacer.','La variable temporaire empêche de perdre la première valeur.',n=>[7,n],n=>'int n='+n+'; int m=7;',(n,r)=>+r.get('n')===7&&+r.get('m')===n),
    code('Affiche la somme des entiers pairs de 0 à n inclus.','int s=0; while(n>0){ if(n%2==0){s+=n;} n--; } print(s);','Décrémente même quand n est impair.','Teste la parité avant l’addition. Le compteur évolue à chaque passage.',n=>[Math.floor(n/2)*(Math.floor(n/2)+1)]),
  ],
  objects:[
    code('Affiche le solde du compte a.','System.out.println(a.solde);','Lis le champ avec un point.','a est la référence, a.solde est la valeur numérique.',n=>[n],account),
    code('Crédite a de 5 et affiche son nouveau solde.','a.solde += 5; print(a.solde);','Modifie le champ avant de l’afficher.','Afficher une addition seule ne modifie pas le compte.',n=>[n+5],account,(n,r)=>r.get('a')==='Compte #1 · solde '+(n+5)),
    code('Crée une référence b vers a. Ajoute 2 via b puis affiche le solde de a.','Compte b = a; b.solde += 2; print(a.solde);','Ne construis pas de deuxième compte.','Deux références au même objet voient la même modification.',n=>[n+2],account,(n,r,t)=>r.get('a')===r.get('b')&&r.get('a')==='Compte #1 · solde '+(n+2)&&t.some(x=>/^b\.solde\s*[+]?=/.test(x.title))),
    code('Crée b comme copie indépendante du solde de a. Ajoute 3 à b puis affiche a.solde et b.solde.','Compte b=new Compte(a.solde); b.solde+=3; print(a.solde); print(b.solde);','Construis un nouveau Compte avec la valeur actuelle.','Deux instances permettent de modifier b sans changer a.',n=>[n,n+3],account,(n,r)=>cash(n,n+3)(r)),
    code('Si a possède au moins 4, transfère 4 de a vers b. Affiche les deux soldes dans cet ordre dans tous les cas.','if(a.solde>=4){a.solde-=4; b.solde+=4;} print(a.solde); print(b.solde);','Regroupe le débit et le crédit dans le même bloc.','Le transfert conserve le total. Aucun débit si le solde est insuffisant.',n=>n>=4?[n-4,9]:[n,5],pair,(n,r)=>cash(n>=4?n-4:n,n>=4?9:5)(r)),
  ],
};

export function checkLocal(key,ex,input) {
  if (ex.expected) {
    let steps;
    for (const n of [4,0,3,10,13,2]) {
      const init=ex.init(n);
      const out=[];
      try {steps=traceCode(init+'\n'+input,key,out);}
      catch(e){throw Error(init+' → '+e.message);}
      const expected=ex.expected(n);
      const mismatch=Array.from({length:Math.max(out.length,expected.length)},(_,i)=>i).find(i=>out[i]!==expected[i]);
      if(mismatch!==undefined) return {steps,issue:init+' · Affichage '+(mismatch+1)+' : attendu '+(expected[mismatch]??'aucun')+', obtenu '+(out[mismatch]??'aucun')+'.'};
      if(ex.state&&!ex.state(n,new Map(steps.at(-1).rows),steps)) return {steps,issue:init+' · Sortie correcte, mais vérifie les variables, les références et les écritures demandées.'};
    }
    return {steps:traceCode(ex.init(4)+'\n'+input,key),summary:'6 jeux de valeurs validés.'};
  }
  const steps=simulate(key,input);
  const ok=ex.accept?ex.accept(input.trim(),steps):key==='office'?
    lines(input).map(x=>x.toUpperCase()).join('\n')===ex.solution:
    key==='web'?new URL(input).href===ex.solution:input.trim()===ex.solution;
  return {steps,issue:ok?null:'Compare les étapes obtenues avec les données et le résultat demandés.'};
}