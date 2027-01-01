// sql.js 1.13.0 (asm.js, MIT) est concaténé à ce fichier à la construction.
const seed = `
PRAGMA foreign_keys = ON;
CREATE TABLE Classe(id INTEGER PRIMARY KEY, nom TEXT UNIQUE NOT NULL);
CREATE TABLE Eleve(id INTEGER PRIMARY KEY, nom TEXT NOT NULL, classe_id INTEGER REFERENCES Classe(id), note REAL CHECK(note BETWEEN 0 AND 20));
INSERT INTO Classe VALUES (1,'Atlas'),(2,'Rif'),(3,'Souss');
INSERT INTO Eleve VALUES (1,'Aya',1,16),(2,'Ali',1,8),(3,'Amal',2,14),(4,'Yassine',2,NULL),(5,'Sara',NULL,10);`;

// Repères de lecture logique, distincts du plan physique renvoyé par SQLite.
function explain(sql) {
  const clean = sql.replace(/'([^']|'')*'|"([^"]|"")*"|--[^\n]*|\/\*[\s\S]*?\*\//g,' ').toUpperCase().trim();
  const steps = [];
  const add = (title,text)=>steps.push({title,text});
  if (/^(SELECT|WITH)\b/.test(clean)) {
    if (/\bFROM\b/.test(clean)) add('FROM','Identifie les tables sources et leurs alias. Chaque ligne fournit les valeurs de départ.');
    if (/\bLEFT\s+(OUTER\s+)?JOIN\b/.test(clean)) add('LEFT JOIN','Pour chaque ligne de gauche, cherche toutes les correspondances. Sans correspondance, les colonnes de droite valent NULL.');
    if (/\bINNER\s+JOIN\b/.test(clean)) add('INNER JOIN','Seules les paires qui satisfont la condition de liaison participent au résultat.');
    if (/\bWHERE\b/.test(clean)) add('WHERE','Filtre les lignes avant le regroupement. Une condition fausse ou inconnue élimine la ligne.');
    if (/\bGROUP\s+BY\b/.test(clean)) add('GROUP BY','Les lignes de même clé sont rassemblées. Chaque groupe fournit une ligne avant le filtre HAVING.');
    if (/\b(COUNT|AVG|SUM|MIN|MAX)\s*\(/.test(clean)) add('Agrégats','COUNT(*) compte les lignes. COUNT(colonne) et AVG(colonne) ignorent les valeurs NULL, mais prennent en compte les zéros.');
    if (/\bHAVING\b/.test(clean)) add('HAVING','Applique la condition aux groupes déjà calculés.');
    if (/\bSELECT\s+DISTINCT\b/.test(clean)) add('DISTINCT','Élimine les doublons sur la combinaison complète des colonnes projetées.');
    if (/\bORDER\s+BY\b/.test(clean)) add('ORDER BY','Classe les lignes selon les clés indiquées. ASC est croissant et DESC décroissant.');
    if (/\bLIMIT\b/.test(clean)) add('LIMIT','Borne le nombre de lignes renvoyées par la requête.');
  } else if (/^CREATE TABLE\b/.test(clean)) add('CREATE TABLE','Définis les colonnes et les contraintes. La table reste disponible pour les instructions suivantes de cet essai.');
  else if (/^INSERT\b/.test(clean)) add('INSERT','SQLite vérifie les contraintes de la table avant d’accepter les nouvelles lignes.');
  else if (/^(UPDATE|DELETE)\b/.test(clean)) add('Lignes ciblées',/\bWHERE\b/.test(clean)?'Contrôle les lignes visées par le filtre.':'Sans filtre, toutes les lignes de la table sont visées.');
  return steps;
}
const variant = `
UPDATE Eleve SET note=12 WHERE id=2;
INSERT INTO Classe VALUES(4,'Toubkal'),(5,'Zerhoun');
INSERT INTO Eleve VALUES(6,'Imane',1,3),(7,'Idris',2,10),(8,'Mouna',NULL,0),(9,'Zineb',4,11),(10,'Hiba',4,13);`;
const view = 'SELECT * FROM Classe ORDER BY id; SELECT * FROM Eleve ORDER BY id;';
function compare(SQL,query,solution,mutation) {
  for (const extra of ['',variant]) {
    const results = [solution,query].map(source=>{
      const db = new SQL.Database();
      try {
        db.run(seed+extra);
        if (!mutation) db.run('PRAGMA query_only=ON;');
        // La requête de lecture est limitée avant de matérialiser les résultats.
        const result = mutation ? (db.run(source),db.exec(view)) :
          db.exec('SELECT * FROM ('+source.trim().replace(/;$/,'')+'\n) LIMIT 51');
        return result.map(t=>t.values.map(r=>JSON.stringify(r)).sort()).flat();
      } finally { db.close(); }
    });
    const [expected,actual]=results;
    const prefix=extra?'Test 2 · données modifiées':'Test 1 · données initiales';
    if(expected.length!==actual.length) return prefix+' : '+expected.length+' lignes attendues, '+actual.length+' obtenues'+(mutation?' dans les deux tables.':'.');
    const i=expected.findIndex((row,k)=>row!==actual[k]);
    if(i!==-1) return prefix+' · Après tri, ligne '+(i+1)+' : attendu '+expected[i]+', obtenu '+actual[i]+'.';
  }
  return null;
}
self.onmessage = async ({data}) => {
  let db;
  try {
    const SQL = await initSqlJs();
    db = new SQL.Database();
    db.run(seed);
    const steps = [];
    let count = 0;
    let query;
    for (const stmt of db.iterateStatements(data.text)) {
      if (++count > 12) throw Error('Limite de 12 instructions par essai.');
      const sql = stmt.getSQL().trim();
      query=sql;
      if (data.solution && (count>1 || !(data.mutation ? /^(UPDATE|DELETE|INSERT)\b/i : /^(SELECT|WITH)\b/i).test(sql)))
        throw Error(data.mutation?'Écris une seule modification des données.':'Écris une seule requête SELECT ou WITH.');
      const cols = stmt.getColumnNames();
      if (cols.length > 20) throw Error('Sélectionne au maximum 20 colonnes.');
      const rows = [];
      let more = false;
      while (stmt.step()) {
        if (rows.length === 50) { more = true; break; }
        rows.push(stmt.get().map(v => v === null ? 'NULL' : v instanceof Uint8Array ? '[BLOB]' : String(v).slice(0,180)));
      }
      const plan = [];
      if (/^(SELECT|WITH)\b/i.test(sql)) {
        const info = db.exec('EXPLAIN QUERY PLAN '+sql)[0];
        for (const row of info?.values.slice(0,10) || []) {
          const detail = row[3];
          const action = detail.startsWith('SCAN') ? 'Parcours' : detail.startsWith('SEARCH') ? 'Recherche ciblée' :
            detail.includes('TEMP B-TREE') ? 'Structure temporaire de tri ou de regroupement' : 'Opération';
          plan.push(action+' · '+detail);
        }
      }
      const text = cols.length ? (more ? '50 premières lignes' : rows.length+' ligne(s)') :
        /^(INSERT|DELETE|UPDATE|REPLACE)\b/i.test(sql) ? db.getRowsModified()+' ligne(s) modifiée(s)' : 'Instruction exécutée';
      steps.push(...explain(sql),{title:sql,text,cols,rows,plan});
    }
    if (!steps.length) throw Error('Écris une instruction SQL.');
    const issue=data.solution ? compare(SQL,query,data.solution,data.mutation) : null;
    if(data.mutation) for (const result of db.exec(view)) steps.push({title:result.columns.length===2?'Classe':'Eleve',text:'Après modification',cols:result.columns,rows:result.values.map(r=>r.map(x=>x??'NULL'))});
    self.postMessage({steps,issue,summary:'Deux jeux de données validés.'});
  } catch(e) {
    const hint = /FOREIGN KEY/.test(e.message) ? 'Vérifie que la classe référencée existe.' :
      /UNIQUE/.test(e.message) ? 'Cette clé ou ce nom existe déjà.' :
      /no such/.test(e.message) ? 'Vérifie les tables, colonnes et alias.' : 'Vérifie la syntaxe et les contraintes.';
    self.postMessage({error:e.message+' · '+hint});
  } finally { db?.close(); }
};
