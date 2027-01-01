import { traceCode } from './code.js';

export const labs = {
  bits:['Codage binaire','Teste 255 puis 256. Combien de bits faut-il ?','13','256'],
  system:['Terminal virtuel','Commandes simulées : pwd, ls, cd dossier, cd .., cd /. Aucun accès à tes fichiers.','pwd\nls\ncd cours\nls\npwd','cd /home/aya/cours\ncd ..\npwd'],
  model:['SQLite · contraintes','Crée une table ou change la classe 3 en 9 pour tester la clé étrangère.',
    "INSERT INTO Eleve VALUES (6,'Lina',3,17);\nSELECT * FROM Eleve;",
    "CREATE TABLE Club(id INTEGER PRIMARY KEY, nom TEXT UNIQUE);\nINSERT INTO Club VALUES(1,'Robotique');\nSELECT * FROM Club;"],
  join:['SQLite · jointures','Remplace LEFT JOIN par INNER JOIN. Observe la classe sans élève.',
    'SELECT c.nom, e.nom AS eleve\nFROM Classe c LEFT JOIN Eleve e\nON c.id = e.classe_id\nORDER BY c.id, e.id;',
    'SELECT e.nom FROM Eleve e\nLEFT JOIN Classe c ON e.classe_id = c.id\nWHERE c.id IS NULL;'],
  group:['SQLite · agrégats','Compare COUNT(*) et COUNT(note) quand une note manque. Modifie ensuite le seuil du HAVING.',
    'SELECT classe_id, COUNT(*) AS total,\nCOUNT(note) AS notes, AVG(note) AS moyenne\nFROM Eleve WHERE classe_id IS NOT NULL\nGROUP BY classe_id;',
    'SELECT classe_id, AVG(note) AS moyenne\nFROM Eleve GROUP BY classe_id\nHAVING AVG(note) >= 12;'],
  office:['Tableur · plage A1:A20','Première ligne : nombres séparés par ; puis une formule par ligne. Fonctions : SOMME, MOYENNE, MIN, MAX, NB.',
    '10;14;8;16\n=SOMME(A1:A4)\n=MOYENNE(A1:A4)','5;8;12;19\n=MIN(A2:A4)\n=MAX(A1:A3)'],
  algo:['Algorithme · trace','Teste une autre borne et observe la somme à chaque passage.',
    'i ← 4\ns ← 0\nwhile (i > 0) {\n  s += i\n  i--\n}\nprint(s)',
    'note ← 10\nif (note >= 10) {\n  print(1)\n} else {\n  print(0)\n}'],
  c:['C · instructions entières','Modifie x puis écris dans *p. Le pointeur et la variable partagent la même case.',
    'int x = 5;\nint *p = &x;\n*p += 3;\nx *= 2;\nprintf("%d", *p);',
    'int i = 3;\nint s = 0;\nwhile (i > 0) {\n  s += i;\n  i--;\n}\nprintf("%d", s);'],
  objects:['Java · références','Classe fournie : Compte(int solde). Compare deux références au même objet et deux objets distincts.',
    'Compte a = new Compte(20);\nCompte b = a;\nb.solde -= 4;\nSystem.out.println(a.solde);',
    'Compte a = new Compte(20);\nCompte b = new Compte(20);\nb.solde -= 4;\nSystem.out.println(a.solde);'],
  ip:['Calcul IPv4','Écris une adresse IPv4 avec son préfixe. Compare /24 et /26.',
    '192.168.1.130/26','10.0.0.9/30'],
  web:['Trajet HTTP et HTTPS','Saisis une URL HTTP(S). Simulation locale sans requête réseau, avec TCP et sans cache.',
    'https://exemple.test:8443/cours?unite=3','http://exemple.test/'],
};
function step(title,text) { return {title,text}; }
export function simulate(key,input) {
  const s = input.trim();
  if (!s || s.length>3000) throw Error('Saisie attendue · 1 à 3 000 caractères.');
  if (key==='bits') {
    if (!/^\d+$/.test(s) || +s>65535) throw Error('Entre un entier de 0 à 65 535.');
    let n=+s, bits='';
    const trace=[];
    do {
      bits=n%2+bits;
      trace.push(step(n+' ÷ 2','Quotient '+Math.floor(n/2)+' · reste '+n%2+' placé à gauche → '+bits));
      n=Math.floor(n/2);
    } while(n);
    return [...trace,step(bits+'₂',s+' en base dix · '+bits.length+' bit(s) sans zéro initial.')];
  }
  if (key==='system') {
    const dirs={'/':['home','tmp'],'/home':['aya'],'/home/aya':['cours','images'],'/home/aya/cours':['algo.txt'],'/home/aya/images':[],'/tmp':[]};
    let path='/home/aya';
    return s.split(/\n+/).map(line=>{
      const cmd=line.trim();
      if(cmd==='pwd') return step(cmd,'Répertoire courant : '+path);
      if(cmd==='ls') return step(cmd,path+' → '+(dirs[path].join(' · ')||'dossier vide'));
      if(!cmd.startsWith('cd ')) throw Error('Utilise pwd, ls ou cd : '+cmd);
      const arg=cmd.slice(3).trim();
      const parts=arg.startsWith('/')?[]:path.split('/').filter(Boolean);
      for(const name of arg.split('/')) {
        if(name==='..') parts.pop();
        else if(name && name!=='.') parts.push(name);
        if(!dirs['/'+parts.join('/')]) throw Error('Dossier absent : '+name+' · utilise ls.');
      }
      path='/'+parts.join('/');
      return step(cmd,'Nouveau répertoire : '+path);
    });
  }
  if(key==='office') {
    const [data,...formulas]=s.split(/\n+/);
    const values=data.split(';').map(t=>t.trim()?Number(t.replace(',','.')):NaN);
    if (!values.every(Number.isFinite)||values.length>20||!formulas.length) throw Error('Indique 1 à 20 nombres puis une formule sur la ligne suivante.');
    return [step('Cellules',values.map((v,i)=>'A'+(i+1)+' = '+v).join(' · ')),...formulas.map(f=>{
      const m=f.trim().toUpperCase().match(/^=(SOMME|MOYENNE|MIN|MAX|NB)\(A(\d+):A(\d+)\)$/);
      if(!m||+m[2]<1||+m[3]<+m[2]||+m[3]>values.length) throw Error('Vérifie la formule et la plage : '+f);
      const a=values.slice(+m[2]-1,+m[3]), sum=a.reduce((x,y)=>x+y,0);
      const result={SOMME:sum,MOYENNE:sum/a.length,MIN:Math.min(...a),MAX:Math.max(...a),NB:a.length}[m[1]];
      return step(f,a.join(' · ')+' → '+m[1]+(m[1]==='MOYENNE'?' ('+sum+' ÷ '+a.length+')':'')+' = '+result);
    })];
  }
  if(key==='ip') {
    const m=s.match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/);
    if(!m||m[1].split('.').some(x=>+x>255)||+m[2]>32) throw Error('Format attendu : 192.168.1.130/26.');
    const ip=m[1].split('.').reduce((n,x)=>256*n+Number(x),0);
    const host=32-Number(m[2]), size=2**host, start=Math.floor(ip/size)*size;
    const dotted=n=>[24,16,8,0].map(k=>n>>>k&255).join('.');
    return [step('Masque '+dotted(2**32-size),host+' bits hôte → '+size+' adresse(s).'),
      step('Réseau '+dotted(start),'Bloc de '+size+' adresse(s) · dernière adresse '+dotted(start+size-1)),
      step('Adresses utilisables',host<2?(host?'Deux extrémités pour un lien point à point.':'Adresse unique.') :
        dotted(start+1)+' à '+dotted(start+size-2)+' · '+(size-2)+' hôtes après exclusion du réseau et de la diffusion.')];
  }
  if(key==='web') {
    let u;
    try {u=new URL(s);} catch {throw Error('Exemple : https://exemple.test/cours');}
    if(!['http:','https:'].includes(u.protocol)||u.username||u.password) throw Error('Utilise HTTP ou HTTPS sans identifiants.');
    const secure=u.protocol==='https:';
    return [step(u.hostname,/^[\d.]+$|^\[/.test(u.hostname)?'Adresse IP fournie.':'DNS · recherche de l’adresse du serveur.'),
      step('TCP · port '+(u.port||(secure?443:80)),'Ouverture de la connexion vers '+u.host),
      ...(secure?[step('TLS','Vérification du certificat et négociation du chiffrement.')]:[]),
      step('GET '+u.pathname+u.search,'Requête HTTP · le fragment après # reste dans le navigateur.')];
  }
  return traceCode(s,key);
}