import { h } from '../../utils/dom.js';
import { labs, simulate } from './scenarios.js';
import { exercises, checkLocal } from './exercises.js';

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
async function sql(text,solution,mutation) {
  await loadSql();
  const url=URL.createObjectURL(new Blob([globalThis.infoPlaySqlWorker],{type:'text/javascript'}));
  try {
    const worker=new Worker(url);
    try {
      return await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Délai dépassé. Réduis le volume de la requête.')),4500);
        worker.onmessage=({data})=>{
          clearTimeout(timer);
          if (data.error) reject(Error(data.error)); else resolve(data);
        };
        worker.onerror=()=>{clearTimeout(timer);reject(Error('Exécution interrompue. Vérifie la requête.'));};
        worker.postMessage({text,solution,mutation});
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
  const list=exercises[key];
  const drafts=[initial], passed=new Set();
  const task=h('div',{class:'lab-task'});
  const picker=h('select',{'aria-label':'Mode et exercice'},h('option',null,'Exploration libre'),
    list.map((_,i)=>h('option',null,'Exercice '+(i+1)+' · '+(i===0?'Découverte':i===list.length-1?'Défi':'Pratique'))));
  const example=button('Autre exemple',()=>reset(other));
  let index=0;
  function choose(n) {
    drafts[index]=editor.value;
    index=n;
    picker.selectedIndex=n;
    const ex=list[n-1];
    example.hidden=!!ex;
    run.textContent=ex?'▶ Vérifier ma solution':'▶ Exécuter';
    task.replaceChildren();
    if (ex) {
      task.append(h('b',null,ex.task));
      if(ex.init) task.append(h('pre',null,'Déjà fourni · '+ex.init(4)),h('small',null,'Les valeurs changent pendant les tests. Écris seulement la suite.'));
      if(ex.sql) task.append(h('small',null,'Une instruction · deux jeux de données. Respecte l’ordre des colonnes. Les lignes peuvent être dans tout ordre.'));
      task.append(h('details',null,h('summary',null,'Indice'),h('p',null,ex.hint)));
    }
    reset(drafts[n]??'');
  }
  picker.onchange=()=>choose(picker.selectedIndex);
  function feedback(ex,issue,summary) {
    const box=h('div',{class:'lab-grade',role:'status'},
      h('strong',null,issue?'À revoir':'Bravo · exercice validé'),
      h('p',null,issue||summary||ex.why));
    if (issue) box.append(h('p',null,'Indice · '+ex.hint));
    else {
      passed.add(index);
      picker.options[index].textContent=picker.options[index].textContent.replace(/^(?!✓ )/,'✓ ');
      box.append(h('small',null,passed.size+' / '+list.length+' exercices validés pendant cette séance'));
    }
    box.append(h('details',null,h('summary',null,'Correction expliquée'),h('pre',null,ex.solution),h('p',null,ex.why)));
    if(!issue && index<list.length) box.append(h('div',{class:'lab-tools'},button('Exercice suivant →',()=>choose(index+1))));
    return box;
  }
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
    const ex=list[index-1];
    if(!editor.value.trim()){out.replaceChildren('Écris d’abord ta solution.');return;}
    run.disabled=true;
    out.replaceChildren('Calcul en cours…');
    try {
      const input=editor.value;
      const result=database?await sql(input,ex?.solution,!!ex&&key==='model'):
        ex?checkLocal(key,ex,input):{steps:simulate(key,input)};
      if(ticket===version) {
        out.replaceChildren();
        if(ex) out.append(feedback(ex,result.issue,result.summary));
        out.append(trace(result.steps));
      }
    } catch(e) {
      if(ticket===version) out.replaceChildren(ex?feedback(ex,e.message):h('p',{role:'alert'},e.message));
    } finally {run.disabled=false;}
  });
  editor.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click();}};
  return h('details',{class:'ex-code-lab'},
    h('summary',null,'Simulateur · '+title),
    picker,task,
    coding?h('small',null,'Sous-ensemble pédagogique, sans compilation. Entiers, + − * / %, comparaisons, if / else et while avec accolades, print(x). Une instruction par ligne ou séparée par ;. Limite de 250 étapes.'):null,
    database?h('details',null,h('summary',null,'Tables de départ · réinitialisées à chaque exécution'),
      table(['Classe.id','nom'],[[1,'Atlas'],[2,'Rif'],[3,'Souss']]),
      table(['Eleve.id','nom','classe_id','note'],[[1,'Aya',1,16],[2,'Ali',1,8],[3,'Amal',2,14],[4,'Yassine',2,'NULL'],[5,'Sara','NULL',10]]),
      h('p',null,'Eleve.classe_id → Classe.id · note entre 0 et 20. Sépare les instructions par ; pour les exécuter ensemble.')):null,
    h('p',{class:'lab-free-hint'},hint),
    editor,h('div',{class:'lab-tools'},run,example,button('Réinitialiser',()=>reset(index?'':initial))),out);
}
