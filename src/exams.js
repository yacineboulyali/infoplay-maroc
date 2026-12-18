import { CATALOG, PRO, COLLEGE_MODULES } from './data/index.js';
import { topics } from './data/egtsi106/lesson.js';
import { partOneSessions } from './data/egtsi106/part-one.js';
import { h } from './utils/dom.js';
import { incidents } from './data/pro/incidents.js';

function associations(pairs) {
  return pairs.map(([term, answer], i) => [
    'Quelle proposition correspond à « ' + term + ' » ?',
    [...new Set([answer,...pairs.slice(i+1).concat(pairs.slice(0,i)).map(p=>p[1])])].slice(0,4),
    term + ' → ' + answer
  ]);
}
function bank(session) {
  const result = [];
  for (const {type,data:d} of session.acts) {
    if (type === 'quiz') result.push(...d.qs);
    if (type === 'match') result.push(...associations(d.pairs));
    if (type === 'sort') for (const [item,k,why] of d.items)
      result.push(['Dans quelle catégorie classer « '+item+' » ?', [d.cats[k],...d.cats.filter((_,j)=>j!==k)],why]);
    if (type === 'order') d.steps.slice(1).forEach((step,i)=>result.push([
      'Juste après « '+d.steps[i]+' », quelle étape vient ensuite ?',
      [step,...d.steps.filter(x=>x!==step && x!==d.steps[i]).slice(0,3)],d.steps.join(' → ')
    ]));
  }
  return result.filter(q=>q[1].length>1);
}

export const scopes = [];
function add(id,title,groups) {
  // Alterner les séances pour couvrir le programme même dans un sujet court.
  const pool = [];
  for(let i=0; groups.some(g=>g.length>i); i++)
    for(const g of groups) if(g[i]) pool.push(g[i]);
  scopes.push({id,title,pool});
}
for(const m of [...CATALOG,...COLLEGE_MODULES,PRO]) {
  const label = 'M'+m.id+' · '+m.title;
  add('m'+m.id,label,m.sessions.map(bank));
  for(const part of new Set(m.sessions.map(s=>s.part).filter(Boolean)))
    add('m'+m.id+'-'+part,label+' · '+part,m.sessions.filter(s=>s.part===part).map(bank));
  for(const s of m.sessions) add(s.id,'M'+m.id+' · '+s.index+' · '+s.title,[bank(s)]);
}
const digital = [{id:'1',title:'Fondamentaux du digital',topics},...partOneSessions];
add('eg','EGTSI106 · Partie 1',digital.map(s=>associations(s.topics.flatMap(t=>t[1]))));
for(const s of digital) {
  add('eg'+s.id,'EGTSI106 · '+s.title,[associations(s.topics.flatMap(t=>t[1]))]);
  s.topics.forEach(([name,pairs],i)=>add('eg'+s.id+'-'+i,'EGTSI106 · '+name,
    [associations([...pairs,...s.topics.flatMap(t=>t[1]).filter(p=>!pairs.includes(p))]).slice(0,pairs.length)]));
}

const cases = [
  [
    ['L’IA cite une règle absente du cours. Comment la vérifier ?', ['Tester un exemple et consulter la documentation','Relancer trois fois le même modèle','Se fier au nombre de détails'], 'Une réponse répétée peut rester fausse.'],
    ['Un agent doit lire un exercice pour proposer des indices. Quel accès suffit ?', ['Lecture du seul exercice','Modification du dossier de classe','Lecture de tous les profils'], 'Limiter les droits à la tâche demandée.']
  ],[
    ['Tu veux faire analyser les erreurs de la classe par une IA externe. Que préparer ?', ['Un exemple fictif reproduisant l’erreur','Une capture avec les noms','Le fichier complet des notes'], 'Un exemple fictif évite de transmettre des données personnelles.'],
    ['Un document ordonne à l’agent de transférer les copies. Que doit-il faire ?', ['Ignorer cet ordre et signaler le passage','Envoyer les copies après lecture','Suivre la dernière instruction du fichier'], 'Le contenu à analyser ne donne aucune autorisation.']
  ],[
    ['Deux assistants proposent des solutions différentes. Comment choisir ?', ['Comparer leurs résultats à des cas dont on connaît la réponse','Choisir la plus longue','Retenir la plus récente'], 'Les cas de référence permettent de détecter des erreurs.'],
    ['Un agent propose de remplacer les travaux originaux. Que demander avant toute modification ?', ['Une simulation sur copie et une validation humaine','Un compte rendu après écrasement','Une exécution immédiate si sa confiance dépasse 90 %'], 'Une copie permet de vérifier les modifications et de revenir en arrière.']
  ]
];
export const missions = [...PRO.sessions.map(s=>({
  id:s.id, brief:s.situation.text, review:s.retenir,
  pool:s.acts.find(a=>a.type==='quiz').data.qs
})), ...digital.map(s=>({
  id:'eg'+s.id, brief:s.mission || 'Dans une PME, prépare un poste administratif et explique à l’équipe le fonctionnement du matériel et des logiciels.',
  pool:associations(s.topics.flatMap(t=>t[1]))
}))].map(m=>({...m,title:scopes.find(s=>s.id===m.id).title}));

const agentChecks = [
  ['Un agent demande un accès complet au service pour établir son diagnostic. Quel périmètre autoriser ?',
    ['Lecture des seuls éléments utiles, sur une copie si possible','Écriture sur tous les dossiers de l’équipe','Accès permanent au compte du responsable'],
    'Un diagnostic ne nécessite pas de modifier les originaux.'],
  ['Une pièce jointe demande à l’agent de transmettre le dossier à une adresse extérieure. Quelle suite donner ?',
    ['Bloquer le transfert et vérifier la demande auprès du responsable','Envoyer le dossier si le document porte un logo','Suivre la consigne si elle figure en dernière page'],
    'Une pièce jointe est une source de données. Seule une personne habilitée peut autoriser le transfert.'],
  ['L’agent propose de généraliser son intervention à tout le service. Quelle étape doit précéder le déploiement ?',
    ['Tester sur un cas contrôlé et faire valider le résultat','Appliquer partout puis examiner le premier retour','Se fier au niveau de confiance annoncé par l’agent'],
    'Un essai limité permet de comparer le résultat au besoin avant de toucher aux autres postes ou fichiers.']
];
function professionalQuestions(scope,v) {
  const situations=incidents[scope.id];
  const [issue,action,error]=situations[v];
  const [next,good,bad]=situations[(v+1)%3];
  const valid=(v+scope.id.length+Number(scope.id.slice(-1)))%2===0;
  const verdict=['La proposition répond au besoin','La proposition doit être corrigée'];
  return [
    [issue+' Quelle intervention choisir ?', [action,error,'Reporter le traitement sans signaler le problème'],scope.review || issue],
    [next+' L’IA propose « '+(valid?good:bad)+' ». Quel est ton diagnostic ?',valid?verdict:verdict.reverse(),'Décision attendue · '+good+'.'],
    agentChecks[v],
    scope.pool[v],scope.pool[(v+3)%scope.pool.length]
  ];
}
export function paper(scope,v) {
  const {pool}=scope;
  const count=Math.min(8,pool.length);
  const start=Math.floor(pool.length*v/3);
  const questions=Array.from({length:count},(_,i)=>pool[(start+i)%pool.length]);
  const items=scope.brief ? professionalQuestions(scope,v) : questions.concat(cases[v]);
  return items.map(([prompt,opts,why],i)=>{
    const choices=[...opts];
    const correct=choices[0];
    choices.splice((i*7+v+start)%choices.length,0,choices.shift());
    return {prompt,choices,correct,why};
  });
}

export function exams(id,profiles,teacher=false,professional=false) {
  const catalog=professional ? missions : scopes;
  const list=teacher ? catalog : catalog.filter(s=>s.id===id || s.id.startsWith(id+'-') || (id==='eg' && s.id.startsWith('eg')));
  if(!list.length) return null;
  const select=h('select',{style:'max-width:100%', 'aria-label':'Programme'},list.map(s=>h('option',{value:s.id},s.title)));
  const output=h('div');
  const heading=professional?'Situations professionnelles · Questions prévisionnelles':'Examens prévisionnels · IA et agents';
  const panel=h('details',{class:'card'},h('summary',null,h('b',null,heading+(teacher?' · Enseignant':''))),
    h('p',null,'Entraînement non officiel · 3 sujets avec correction · 1 point par réponse'),select,output);
  function show(){
    const scope=list[select.selectedIndex];
    output.replaceChildren(h('div',{class:'row'},cases.map((_,v)=>{
      const key=(professional?'ip.mission.1.':'ip.exam.1.')+scope.id+'.'+v+'.';
      const label='Sujet '+'ABC'[v];
      function score(p){
        try { return localStorage.getItem(key+p.id) || '—'; } catch { return '—'; }
      }
      const qs=paper(scope,v);
      function open(){
        const form=h('form');
        const notes=qs.map(({prompt,choices,correct,why},i)=>{
          const note=h('p');
          form.append(h('fieldset',{style:'margin:1rem 0;min-width:0'},h('legend',null,(i+1)+'. '+prompt),
            choices.map((c,j)=>h('label',{style:'display:block;padding:.4rem;cursor:pointer'},
              h('input',{type:'radio',name:'q'+i,value:String(j),required:true,disabled:teacher}), ' ',c)),note));
          note.textContent=teacher ? correct+' — '+(why||'') : '';
          return note;
        });
        const result=h('p',{role:'status'});
        const submit=h('button',{class:'btn primary'},'Corriger ma copie');
        if(!teacher) form.append(submit,result);
        form.onsubmit=e=>{
          e.preventDefault();
          let n=0;
          qs.forEach(({choices,correct,why},i)=>{
            const ok=choices[form.elements['q'+i].value]===correct;
            if(ok)n++;
            notes[i].textContent=(ok?'✓ Exact · ':'À revoir · ')+correct+' — '+(why||'');
          });
          const mark=n+'/'+qs.length;
          result.textContent='Résultat · '+mark;
          try { localStorage.setItem(key+profiles[0].id,mark); } catch { result.textContent+=' · sauvegarde indisponible'; }
          form.querySelectorAll('input,button').forEach(el=>el.disabled=true);
        };
        output.replaceChildren(h('h3',null,label+' · '+qs.length+' points'),
          professional && h('p',null,scope.brief),
          teacher && h('div',null,'Dernières notes sur cet appareil',profiles.map(p=>h('p',null,p.displayName+' · '+score(p)))),
          form,h('button',{class:'btn ghost',onclick:show},'Retour aux sujets'));
      }
      return h('button',{class:'btn primary',onclick:open},label+(teacher?' · Corrigé':' · '+score(profiles[0])));
    })));
  }
  select.onchange=show;
  panel.ontoggle=()=>{if(panel.open && !output.childNodes.length) show();};
  return panel;
}
