import { h } from '../utils/dom.js';
import { units } from './data/specialite.js';
import { unitStatus } from './labs/progress.js';
import { exercises } from './labs/exercises.js';
import { predictions } from './data/specialite-pred.js';
import { simPlayer } from './sim.js';
import { traces } from './data/tech-traces.js';
import { methods } from './data/tech-methods.js';

// Dessins vectoriels intégrés, également disponibles hors connexion.
const art = {
  bits: ['#2443a8','<rect x="31" y="41" width="138" height="61" rx="12"/><path d="M68 42v60m32-60v60m33-60v60"/><text x="100" y="80">1 0 1 1</text>'],
  system:['#22567d','<rect x="62" y="32" width="76" height="76" rx="12"/><path d="M80 17v15m20-15v15m20-15v15M80 108v15m20-15v15m20-15v15M47 50h15M47 70h15M47 90h15m76-40h15m-15 20h15m-15 20h15"/><text x="100" y="78">CPU</text>'],
  model:['#006e68','<rect x="25" y="28" width="60" height="68" rx="6"/><rect x="115" y="48" width="60" height="68" rx="6"/><path d="M25 49h60m30 20h60M85 60h15v26h15m-10-8 10 8-10 8"/><text x="55" y="80">id</text><text x="145" y="100">fk</text>'],
  join:['#176356','<circle cx="76" cy="70" r="44"/><circle cx="124" cy="70" r="44"/><path fill="#ffce70" d="M100 33a44 44 0 0 1 0 74 44 44 0 0 1 0-74Z"/>'],
  group:['#146077','<path d="M40 107h120M52 97V66h18v31m21 0V28h18v69m21 0V49h18v48"/><path stroke="#ffce70" stroke-dasharray="6 8" d="M32 58h136"/>'],
  office:['#117452','<rect x="36" y="25" width="128" height="90" rx="7"/><path d="M36 54h128M36 84h128M80 25v90m42-90v90"/><rect fill="#ffce70" x="81" y="55" width="40" height="28"/>'],
  algo:['#994123','<path d="M100 17 140 48 100 79 60 48Z M60 48H32v49m108-49h28v49"/><circle cx="32" cy="105" r="11"/><circle cx="168" cy="105" r="11"/><text x="100" y="56">?</text>'],
  c:['#93403a','<path d="M62 41 30 70l32 29m76-58 32 29-32 29M111 31 89 109"/><circle fill="#ffce70" cx="153" cy="28" r="7"/>'],
  objects:['#843a65','<rect x="69" y="18" width="62" height="35" rx="7"/><path d="M100 53v19H51v19m49-19h49v19"/><rect x="22" y="91" width="58" height="32" rx="6"/><rect x="120" y="91" width="58" height="32" rx="6"/>'],
  ip:['#62379a','<path d="M42 35 158 105M42 105 158 35"/><circle cx="100" cy="70" r="23" fill="#ffce70"/><circle cx="42" cy="35" r="13"/><circle cx="42" cy="105" r="13"/><circle cx="158" cy="35" r="13"/><circle cx="158" cy="105" r="13"/>'],
  web:['#42438f','<circle cx="100" cy="70" r="50"/><ellipse cx="100" cy="70" rx="23" ry="50"/><path d="M50 70h100M59 43h82M59 97h82"/>'],
};
function picture(key, width) {
  const [color, shape] = art[key];
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140"><rect width="200" height="140" rx="18" fill="'+color+'"/><circle cx="170" cy="8" r="83" fill="white" opacity=".08"/><g stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><style>text{font:bold 22px monospace;text-anchor:middle;fill:white;stroke:none}</style>'+shape+'</g></svg>';
  return h('img',{width,alt:'',loading:'lazy',src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
}
export function unitLinks(p, base, st) {
  return units[p.id]?.map(([key,title,,,qs]) => h('a',{class:'ex-lesson-tile ex-unit-link',href:base+'/p/'+p.id+'/lecon/'+key},
    picture(key,72),h('span',null,h('b',null,title),h('small',null,qs.length+' adaptations · '+predictions[key].length+' questions prédictives'),
      h('small',null,unitStatus(st,key,exercises[key].length)))));
}
export function unitLesson(p, key) {
  const unit = units[p.id]?.find(u=>u[0]===key);
  if (!unit) return p;
  const [,title,,,questions] = unit;
  const lesson = questions.map(check=>({
    t:title, key, check, p:'Complément de spécialité · '+check.year+' · Q'+check.number,
    fact:{t:'Question adaptée du concours de recrutement des enseignants. Correction pédagogique InfoPlay.',src:'Consulter la source · Concours Maroc ↗'},
  }));
  for (const check of predictions[key]) {
    const source = questions.find(q => q.year+'.'+q.number === check.ref);
    lesson.push({
      t:title, key, check:{...check,url:source.url}, p:'Question prédictive · Entraînement non officiel',
      fact:{t:'Exercice original inspiré du thème du concours de recrutement '+source.year+' · Q'+source.number+'.',
        src:'Consulter le sujet de référence ↗'},
    });
  }
  for (const [i,card] of lesson.entries()) {
    const {check}=card;
    const [trace,example]=check.trace?[check.trace,check.example]:traces[key][i-questions.length];
    const [topic,...values]=trace.split('|');
    const [intro,...actions]=methods[key];
    card.t=title+' · '+topic;
    card.p+=' — '+intro;
    card.example='Cache la dernière étape et essaie de la retrouver. '+values.join(' → ')+'.';
    card.keys=[example,actions[2]];
    card.v={type:'flow',steps:values.map((v,j)=>[v,actions[j]+' '+(j===2?example:'')])};
  }
  return {...p,extra:true,lesson};
}
export function correctionSimulation(q,color) {
  if(!q.diagram) return null;
  const {key,trace}=q.diagram;
  const [t,...values]=trace.split('|');
  const steps=values.map((v,i)=>[v,i===2?q.example:methods[key][i+1]]);
  const panel=h('details',{class:'ex-tech-review'},h('summary',null,'Rejouer l’exemple · '+t));
  panel.addEventListener('toggle',()=>{
    if(panel.open && panel.children.length===1) panel.append(unitSimulation({key,t,v:{steps}},color));
  });
  return panel;
}
export function unitSimulation(card,color) {
  const points=card.v.steps;
  const steps=points.map(([t,c],i)=>({c,s:[
    ...(i ? [{k:'arrow',x1:58,y1:30*i-2,x2:58,y2:30*i+8}] : []),
    {k:'chip',x:14,y:19+i*30,t:String(i+1),d:0,c:'#155e75'},
    {k:'box',x:58,y:19+i*30,w:65,t,d:120,in:'left',c:i===2?'#08735e':color},
  ]}));
  const cover=h('div',{class:'ex-tech-scene',style:'--scene:'+color},picture(card.key,110),
    h('div',null,points.map(([t],i)=>h('b',{style:'--step:'+i},t))));
  return simPlayer({steps},{color,lang:'fr',title:card.t,cover:{node:cover,c:card.t}});
}
