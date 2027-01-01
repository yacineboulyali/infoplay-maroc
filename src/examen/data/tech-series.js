import { units } from './specialite.js';
import { predictions } from './specialite-pred.js';
import { distance } from './addie-2020.js';
import { prompts } from './tech-hints.js';
import { traces } from './tech-traces.js';
import { addieErrors } from './tech-errors.js';

const guides = {
  bits:['Repère la base, la position ou le nombre de bits par pixel.','Un octet contient huit bits. En base b, le rang k pèse b à la puissance k.'],
  system:['Identifie la couche concernée : démarrage, noyau ou application.','Distingue l’action demandée du logiciel qui la rend possible.'],
  model:['Détermine ce qui identifie une ligne et ce qui relie deux tables.','Vérifie la règle sur deux enregistrements qui partagent une même référence.'],
  join:['Trace les paires qui vérifient la condition de jointure.','Repère les lignes sans correspondance et les éventuels doublons.'],
  group:['Écris les lignes qui restent avant de calculer le résultat.','Distingue filtrage des lignes, agrégation et filtrage des groupes.'],
  office:['Veux-tu contrôler une saisie, agréger des valeurs ou lancer une action ?','Vérifie ce que produit l’outil sur deux lignes de valeurs différentes.'],
  algo:['Trace une ligne par passage en notant le test et les valeurs.','Vérifie le premier et le dernier passage, y compris le cas où le test échoue.'],
  c:['Repère les types, les adresses et les opérateurs avant le calcul.','Réécris chaque instruction séparément en suivant la valeur de la case visée.'],
  objects:['Distingue la classe, ses instances et les références.','Dessine une boîte par objet et une flèche pour chaque référence.'],
  ip:['Identifie la famille IP, la taille du préfixe et la destination.','Sépare adresse réseau, adresse locale de liaison et rôle de la passerelle.'],
  web:['Repère le service recherché et la couche qui le fournit.','Distingue protocole applicatif, transport et numéro de port.'],
};
export const techBank=[];
function build(part,key,id,check,src,extra={}) {
  const [hint,rule]=guides[key];
  const item={part,id:'tech-'+id,technical:true,lang:'fr',type:'qcm',num:techBank.length+1,
    q:check.q,options:check.o,answer:check.a,just:check.why,src,
    example:check.example,diagram:check.trace?{key,trace:check.trace}:null,
    coach:{h:[hint,prompts[id]||check.example||rule],k:rule,w:check.feedback||check.o.map((_,i)=>i===check.a?null:prompts[id]||hint)},...extra};
  techBank.push(item);
  return item;
}
for(const [part,chapters] of Object.entries(units)) {
  for(const [key,title,,,qs] of chapters) {
    predictions[key].forEach((q,i)=>{
      const [trace,example]=traces[key][i];
      build(part,key,key+'-flash-'+i,{...q,trace,example},'InfoPlay · '+title+' · Entraînement prédictif',{topic:key});
    });
    for(const q of qs.filter(q=>q.year<=2025)){
      const exam=q.year+' · Q'+q.number+' · '+title+' · adaptation';
      build(part,key,q.year+'-'+q.number,q,'Concours de recrutement · '+exam,{exam,year:q.year,contest:true,url:q.url});
    }
  }
}
distance.forEach(([ctx,q,o,a,why],i)=>{
  const item=build('M4','web','addie-'+i,{q,o,a,why},'Exercice inspiré du sujet 2020 · ADDIE',{exam:'2020 · notion de '+ctx,year:2020,url:'https://mesconcours.ma/concours/enseignement/2020-1446/'});
  item.coach.h=['Identifie la phase ADDIE demandée : '+ctx+'.','Distingue les besoins, les objectifs, les supports, le déploiement et les résultats.'];
  let j=0;
  item.coach.w=o.map((_,n)=>n===a?null:addieErrors[i][j++]);
  item.coach.k='ADDIE · Analyse, conception, développement, mise en œuvre, évaluation.';
});

function makeSeries(part,suffix,title,items,year) {
  return {id:'tech-'+part+'-'+suffix,part,title,technical:true,year,
    questions:items.map((q,i)=>({type:'qcm',ref:q.id,a:q.answer,
      pts:(Math.floor(80/items.length)+Number(i<80%items.length))/4}))};
}
export function technicalSeries(part,related=[]) {
  if (!units[part]) return [];
  const bank=techBank.filter(q=>q.part===part);
  const flash=units[part].map(([key,title])=>makeSeries(part,key,title,bank.filter(q=>q.topic===key)));
  const annual=[];
  for(let year=2025;year>=2020;year--){
    const contest=bank.filter(q=>q.year===year&&q.contest);
    const pro=[...bank.filter(q=>q.year===year&&!q.contest),...related.filter(q=>q.year===year)];
    for(const [kind,items,label] of [['pro',pro,'Examen professionnel · applications'],['concours',contest,'Concours de recrutement · spécialité']]){
      for(let i=0;i<items.length;i+=10) annual.push(makeSeries(part,year+'-'+kind+'-'+i,label+(items.length>10?' · '+(1+i/10):''),items.slice(i,i+10),year));
    }
  }
  return [...flash,...annual];
}
