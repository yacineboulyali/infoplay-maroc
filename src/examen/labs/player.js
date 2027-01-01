import { h } from '../../utils/dom.js';
import { labs, simulate } from './scenarios.js';

let loading;
function loadSql() {
  if (!loading) loading=new Promise((resolve,reject)=>{
    const script=h('script',{src:'./sql-lab.js'});
    script.onload=resolve;
    script.onerror=()=>{loading=null; reject(Error('Moteur SQLite indisponible. Vérifie le fichier sql-lab.js.'));};
    document.head.append(script);
  });
  return loading;
}
async function sql(text) {
  await loadSql();
  const url=URL.createObjectURL(new Blob([globalThis.infoPlaySqlWorker],{type:'text/javascript'}));
  try {
    const worker=new Worker(url);
    try {
      return await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Délai dépassé. Réduis le volume de la requête.')),4500);
        worker.onmessage=({data})=>{
          clearTimeout(timer);
          if (data.error) reject(Error(data.error)); else resolve(data.steps);
        };
        worker.onerror=()=>{clearTimeout(timer);reject(Error('Exécution interrompue. Vérifie la requête.'));};
        worker.postMessage(text);
      });
    } finally {worker.terminate();}
  } finally {URL.revokeObjectURL(url);}
}
function table(cols,rows) {
  return h('div',{class:'lab-scroll'},h('table',null,
    h('thead',null,h('tr',null,cols.map(c=>h('th',{scope:'col'},c)))),
    h('tbody',null,rows.map(r=>h('tr',null,r.map(v=>h('td',null,v)))))));
}
function button(text,onclick) {return h('button',{type:'button',onclick},text);}
function trace(steps) {
  let i=0;
  const body=h('div',{class:'lab-result','aria-live':'polite'});
  const back=button('← Retour',()=>show(i-1));
  const next=button('Suivant →',()=>show(i+1));
  const end=button('Résultat',()=>show(steps.length-1));
  const first=button('Début',()=>show(0));
  function show(n) {
    i=n;
    const {title,text,cols,rows,plan}=steps[i];
    back.disabled=first.disabled=i===0;
    next.disabled=end.disabled=i===steps.length-1;
    body.replaceChildren(h('div',null,h('small',null,'Étape '+(i+1)+' / '+steps.length),
      h('pre',null,title),h('p',null,text),
      cols?.length ? table(cols,rows) : null,
      plan?.length ? h('details',null,h('summary',null,'Plan SQLite'),h('ol',null,plan.map(t=>h('li',null,t)))) : null));
  }
  show(0);
  return h('div',null,steps.length>1?h('div',{class:'lab-tools'},first,back,next,end):null,body);
}
export function laboratory(key) {
  const [title,hint,initial,other]=labs[key];
  const database=['model','join','group'].includes(key);
  const coding=['algo','c','objects'].includes(key);
  const editor=h('textarea',{rows:Math.max(2,initial.split('\n').length),maxlength:3000,spellcheck:'false',autocapitalize:'off','aria-label':title,value:initial});
  const out=h('div',{class:'lab-out'});
  let version=0;
  function reset(text) {
    version++;
    editor.value=text;
    out.replaceChildren();
    editor.focus();
  }
  editor.oninput=()=>{version++;out.replaceChildren();};
  const run=button('▶ Exécuter',async()=>{
    const ticket=++version;
    run.disabled=true;
    out.replaceChildren('Calcul en cours…');
    try {
      const steps=database?await sql(editor.value):simulate(key,editor.value);
      if(ticket===version) out.replaceChildren(trace(steps));
    } catch(e) {
      if(ticket===version) out.replaceChildren(h('p',{role:'alert'},e.message));
    } finally {run.disabled=false;}
  });
  editor.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click();}};
  return h('details',{class:'ex-code-lab'},
    h('summary',null,'Simulateur · '+title),
    h('p',null,hint),
    coding?h('small',null,'Sous-ensemble pédagogique, sans compilation. Entiers, + − * / %, comparaisons, if / else et while avec accolades, print(x). Une instruction par ligne ou séparée par ;. Limite de 250 étapes.'):null,
    database?h('details',null,h('summary',null,'Tables de départ · réinitialisées à chaque exécution'),
      table(['Classe.id','nom'],[[1,'Atlas'],[2,'Rif'],[3,'Souss']]),
      table(['Eleve.id','nom','classe_id','note'],[[1,'Aya',1,16],[2,'Ali',1,8],[3,'Amal',2,14],[4,'Yassine',2,'NULL'],[5,'Sara','NULL',10]]),
      h('p',null,'Eleve.classe_id → Classe.id · note entre 0 et 20. Sépare les instructions par ; pour les exécuter ensemble.')):null,
    editor,h('div',{class:'lab-tools'},run,button('Autre exemple',()=>reset(other)),button('Réinitialiser',()=>reset(initial))),out);
}
