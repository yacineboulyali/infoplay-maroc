// Interpréteur pédagogique à entiers, sans exécution de JavaScript saisi.
const name = '[A-Za-z_]\\w*';
const target = '(?:\\*'+name+'|'+name+'(?:\\.solde)?)';
const ops = new Map([
  ['==',(a,b)=>+(a===b)],['!=',(a,b)=>+(a!==b)],['<',(a,b)=>+(a<b)],['>',(a,b)=>+(a>b)],
  ['<=',(a,b)=>+(a<=b)],['>=',(a,b)=>+(a>=b)],['+',(a,b)=>a+b],['-',(a,b)=>a-b],
  ['*',(a,b)=>a*b],['/',(a,b)=>Math.trunc(a/b)],['%',(a,b)=>a%b],
]);
function checked(n) {
  if (!Number.isSafeInteger(n)) throw Error('Entier hors limites ou division par zéro.');
  return n;
}
function expression(source,read) {
  const tokens = source.match(/[A-Za-z_]\w*(?:\.solde)?|\d+|==|!=|<=|>=|\S/g) || [];
  let pos = 0;
  function atom() {
    const t = tokens[pos++];
    if (t === '-') return -atom();
    if (t === '(') {
      const v = parse(0);
      if (tokens[pos++] !== ')') throw Error('Parenthèse fermante attendue.');
      return v;
    }
    if (/^\d+$/.test(t)) return checked(Number(t));
    if (t === '*') return read('*'+(tokens[pos++] || ''));
    if (!t || !/^[A-Za-z_]/.test(t)) throw Error('Valeur attendue.');
    return read(t);
  }
  function parse(min) {
    let v = atom();
    while (ops.has(tokens[pos])) {
      const op = tokens[pos];
      const prec = ['*','/','%'].includes(op) ? 4 : ['+','-'].includes(op) ? 3 : ['==','!='].includes(op) ? 1 : 2;
      if (prec < min) break;
      pos++;
      v = checked(ops.get(op)(v,parse(prec+1)));
    }
    return v;
  }
  const value = parse(0);
  if (pos !== tokens.length) throw Error('Symbole inattendu : '+tokens[pos]);
  return value;
}
export function traceCode(source,mode) {
  if (source.length > 3000) throw Error('Limite de 3 000 caractères.');
  const parts = source.replace(/\/\/[^\n]*/g,'').replace(/[;{}]/g,c=>c===';'?'\n':'\n'+c+'\n')
    .split('\n').map(s=>s.trim()).filter(Boolean);
  let pos = 0, serial = 0;
  const vars = new Map(), steps = [], output = [];
  function block(nested=false) {
    const list = [];
    while (pos < parts.length && parts[pos] !== '}') {
      const line = parts[pos++];
      const cond = line.match(/^(while|if)\s*\((.+)\)$/);
      if (cond) {
        if (parts[pos++] !== '{') throw Error('Ajoute { après '+line);
        const yes = block(true);
        let no = [];
        if (cond[1]==='if' && parts[pos]==='else') {
          pos++;
          if (parts[pos++] !== '{') throw Error('Ajoute { après else.');
          no = block(true);
        }
        list.push({line,cond,yes,no});
      } else list.push({line});
    }
    if (nested && parts[pos++] !== '}') throw Error('Accolade fermante manquante.');
    return list;
  }
  function value(key) {
    if (!vars.has(key)) throw Error('Variable inconnue : '+key);
    return vars.get(key);
  }
  function cell(key) {
    if (key.startsWith('*')) {
      const ptr = value(key.slice(1));
      if (!ptr.ptr) throw Error('Pointeur attendu : '+key);
      return cell(ptr.ptr);
    }
    if (key.endsWith('.solde')) {
      const obj = value(key.split('.')[0]);
      if (!obj.id) throw Error('Compte attendu : '+key);
      return {get:()=>obj.solde,set:n=>{obj.solde=n;}};
    }
    return {get:()=>value(key),set:n=>vars.set(key,n)};
  }
  const calc = s=>expression(s,k=>checked(cell(k).get()));
  function record(title,text) {
    if (steps.length>=250) throw Error('Limite de 250 étapes. Vérifie la condition de boucle.');
    steps.push({title,text,cols:['Variable','Valeur'],rows:Array.from(vars,([k,v])=>
      [k,v.ptr?'&'+v.ptr:v.id?'Compte #'+v.id+' · solde '+v.solde:String(v)])});
  }
  function instruction(line) {
    let m = line.match(/^(?:print|System\.out\.println)\((.*)\)$/) || line.match(/^printf\("%d(?:\\n)?",\s*(.+)\)$/);
    if (m) {
      const v = calc(m[1]); output.push(v);
      return record(line,'Affichage de '+v+' · Sortie cumulée : '+output.join(' '));
    }
    m = line.match(new RegExp('^int\\s*\\*('+name+')\\s*=\\s*&('+name+')$'));
    if (m && mode==='c') {
      checked(value(m[2]));
      if (vars.has(m[1])) throw Error('Nom déjà utilisé.');
      vars.set(m[1],{ptr:m[2]});
      return record(line,'Le pointeur '+m[1]+' désigne la case de '+m[2]+'.');
    }
    m = line.match(new RegExp('^(?:Compte\\s+)?('+name+')\\s*=\\s*(?:new Compte\\((.+)\\)|('+name+'))$'));
    if (m && mode==='objects' && (m[2] || vars.get(m[3])?.id)) {
      const obj = m[2] ? {id:++serial,solde:calc(m[2])} : value(m[3]);
      vars.set(m[1],obj);
      return record(line,m[2]?'Création du compte #'+obj.id:'Référence copiée. Les deux noms désignent le même compte.');
    }
    m = line.match(new RegExp('^(int\\s+)?('+target+')\\s*(\\+\\+|--|[+*/%-]?=|←)\\s*(.*)$'));
    if (!m) throw Error('Instruction non reconnue. Consulte les exemples.');
    const [,decl,key,op,rhs] = m;
    if (decl && (vars.has(key) || /[*.]/.test(key))) throw Error('Déclaration incorrecte ou nom déjà utilisé.');
    if (typeof vars.get(key)==='object') throw Error('Utilise *p ou le champ .solde pour modifier une valeur.');
    const dest = cell(key);
    const unary = op==='++'||op==='--';
    if (unary && rhs) throw Error('Sépare les instructions par un point-virgule.');
    const n = unary ? 1 : calc(rhs);
    const next = op==='='||op==='←' ? n : checked(ops.get(op[0])(checked(dest.get()),n));
    dest.set(next);
    record(line,'Écriture de '+next+' dans '+key+(key.startsWith('*')?' via la référence vers '+value(key.slice(1)).ptr:'')+'.');
  }
  function run(list) {
    for (const s of list) {
      if (!s.cond) {
        try { instruction(s.line); } catch(e) { throw Error(s.line+' → '+e.message); }
        continue;
      }
      do {
        const ok = calc(s.cond[2]) !== 0;
        record(s.line,ok?'Test vrai · exécuter le bloc.':s.cond[1]==='while'?'Test faux · sortie de boucle.':'Test faux · passer au cas contraire.');
        run(ok?s.yes:s.no);
        if (!ok) break;
      } while (s.cond[1]==='while');
    }
  }
  const program = block();
  if (pos !== parts.length) throw Error('Accolade fermante inattendue.');
  run(program);
  if (!steps.length) throw Error('Écris une instruction.');
  return steps;
}