import {diagrams,further} from './diagrams.js'
import {practice} from './practice.js'
import {lessons,reference as ref,selected,migrate,score,mean,remaining,members,weight} from './program.js'
import {lab,esc} from './labs.js'
import {QUESTIONS} from '../examen/engine.js'

const paths={'':'Tableau de bord',cours:'Cours',exercices:'Exercices',revision:'Révision',examens:'Examens blancs',annales:'Annales',resultats:'Résultats',oral:'Oral'}
const link=(path,label)=>'<a href="#/promotion'+(path?'/'+path:'')+'">'+esc(label)+'</a>'
const button=(action,label)=>'<button data-action="'+action+'">'+esc(label)+'</button>'
const lang=l=>l.domain==='ar'?'lang="ar" dir="rtl"':'lang="fr" dir="ltr"'
const date=()=>new Date().toLocaleDateString('fr-CA')
const fmt=n=>Number(n.toFixed(2)).toLocaleString('fr')
const day=86400000
const groups={...ref.papers,...ref.domains,court:['Entraînement court']}
const list=g=>g==='court'?[lessons[0],lessons[6],lessons[7]]:members(g)
const time=g=>g==='court'?30:ref.domains[g]?ref.minutes*ref.domains[g][2]/20:ref.minutes
const cases='Lycée Atlas • Le lycée organise ses ateliers, gère les notes et équipe une salle informatique. Toutes les données sont fictives.'
export function promotion([,page='',id],profile='invite'){
  const el=document.createElement('main')
  el.className='promo'
  const key='infoplay.promotion.'+(profile||'invite')
  let s
  try{s=migrate(JSON.parse(localStorage.getItem(key)||'{}'))}
  catch{el.textContent='Sauvegarde illisible ou plus récente. Données conservées.';return el}
  const find=q=>el.querySelector(q)
  function save(){
    try{localStorage.setItem(key,JSON.stringify(s))}
    catch{find('[role=alert]').textContent='Sauvegarde impossible. Exportez votre bilan avant de quitter.'}
  }
  const skill=l=>s.skills[l.id]||{}
  const status=l=>['À revoir','À revoir','Acquis'][skill(l).value]||'Non étudié'
  const ratings=()=>Object.fromEntries(lessons.map(l=>[l.id,skill(l).value]))
  const priority=l=> (skill(l).due>Date.now()?0:20)+weight(l)*ref.papers[ref.domains[l.domain][1]][1]*(2-(skill(l).value||0))+(skill(l).errors||0)+(skill(l).low?4:0)
  const plan=()=>[...lessons].sort((a,b)=>priority(b)-priority(a))
  function record(l,value,low=false){
    const old=skill(l),errors=(old.errors||0)+Number(value<2)
    const gap=value<2||low?1:Math.min(28,(old.gap||1)*3)
    s.skills[l.id]={value,errors,low,gap,due:Date.now()+gap*day}
    s.xp+=5*value
    if(s.lastDay!==date()){
      s.streak=Date.parse(date())-Date.parse(s.lastDay)===day?s.streak+1:1
      s.lastDay=date()
    }
  }
  const row=(l,path='cours')=>'<div class="pr-row"><bdi '+lang(l)+'>'+link(path+'/'+l.id,l.title)+'</bdi><small>'+status(l)+(skill(l).errors?' · '+skill(l).errors+' erreur(s)':'')+'</small></div>'
  function dashboard(){
    return '<div class="pr-lead"><div><strong>Secondaire qualifiant · Maroc</strong><h2>Votre prochaine séance</h2><p dir="auto">'+esc(plan()[0].title)+'</p>'+link('cours/'+plan()[0].id,'Commencer →')+(s.last?link('cours/'+s.last,'Reprendre'):'')+'</div><div>'+link('diagnostic','Diagnostic initial')+link('examens','Examens blancs')+link('revision','Plan de révision')+'</div></div>'+
    '<p>'+s.xp+' XP · Série de '+s.streak+' jour(s) · '+(s.xp>=50?'Badge Régularité':s.xp?'Badge Premier pas':'Premier badge dès 5 XP')+' · '+link('quiz','Questions flash')+'</p>'+
    '<div class="pr-grid">'+Object.entries(ref.papers).map(([k,[name,coef]])=>'<section><small>Coefficient '+coef+' · '+ref.minutes+' min · Réponses ouvertes</small><h2>'+name+'</h2><strong>'+fmt(score(members(k),ratings())*5)+' % de maîtrise</strong>'+
      Object.entries(ref.domains).filter(([,d])=>d[1]===k).map(([g,[title,,points]])=>'<h3><bdi>'+title+'</bdi> · '+points+'/20 · '+points*5+' %</h3><progress aria-label="'+title+'" max="20" value="'+score(members(g),ratings())+'"></progress>'+members(g).map(l=>row(l)).join('')).join('')+'</section>').join('')+'</div><p>Maîtrise déclarée selon les critères validés, pondérée par domaine. Les compétences non étudiées comptent pour zéro. Les XP sont indépendants.</p>'
  }
  const current=lessons.find(l=>l.id===id)
  const area=(value='',ar=false)=>'<label>'+(ar?'إجابتك':'Votre réponse')+'<textarea id="answer" dir="auto" maxlength="12000">'+esc(value)+'</textarea></label>'
  const rubric=(items,ar=false)=>'<h3>'+(ar?'عناصر الإجابة المقترحة':'Corrigé proposé')+'</h3>'+items.map((x,i)=>'<label><input type="checkbox" class="criterion" value="'+i+'"> '+esc(x)+'</label>').join('')
  const count=()=>el.querySelectorAll('.criterion:checked').length
  let step=0,reveal=false,index=0,quizAnswer,clock
  const quiz=selected.map(k=>QUESTIONS.find(q=>q.id===k)).filter(Boolean)
  function lesson(l){
    const ar=l.domain==='ar'
    if(page==='cours'){
      s.last=l.id;save()
      return '<section '+lang(l)+'><h2>'+l.title+'</h2><strong>'+l.problem+'</strong><p>'+l.course+'</p><div class="pr-stage">'+l.steps.map((v,i)=>'<div '+(i>step?'class="pr-hidden"':'')+'><strong>0'+(i+1)+'</strong> '+esc(v)+'<code>'+esc(diagrams[id][i])+'</code>'+'</div>').join('')+'</div>'+
        button('step',step===2?(ar?'إعادة':'Rejouer'):(ar?'التالي':'Étape suivante'))+button('print',ar?'طباعة':'Imprimer la fiche')+(further[id]?'<p>'+esc(further[id])+'</p>':'')+'<div id="lab"></div><h3>'+esc(l.task)+'</h3><details><summary>'+(ar?'تلميح':'Indice')+'</summary>'+esc(l.steps[1])+'</details>'+area(s.drafts['guide'+id],ar)+'<details><summary>'+(ar?'التصحيح':'Correction guidée')+'</summary>'+l.key.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>'+link('exercices/'+id,ar?'تمرين مستقل':'Exercice autonome →')+'</section>'
    }
    return '<section '+lang(l)+'><h2>'+l.title+'</h2><p>'+esc(practice[id][0])+'</p>'+area(s.drafts[id],ar)+(reveal?rubric(practice[id].slice(1),ar)+'<label><input id="low" type="checkbox"> '+(ar?'بحاجة إلى مراجعة':'Je doute encore')+'</label>'+button('rate',ar?'تسجيل':'Enregistrer mon auto-évaluation')+button('retry',ar?'إعادة':'Réessayer'):button('check',ar?'تأكيد':'Valider'))+'</section>'
  }
  function review(){
    const days=s.deadline?Math.max(0,Math.ceil((Date.parse(s.deadline)-Date.parse(date()))/day)+1):7
    const slots=Math.floor(s.minutes/15)
    return '<section><h2>Plan de révision</h2><label>Minutes par jour<input id="minutes" type="number" min="15" max="240" step="15" required value="'+s.minutes+'"></label><label>Échéance<input id="deadline" type="date" value="'+esc(s.deadline)+'"></label>'+button('plan','Actualiser')+
    '<p>'+days+' jours · '+slots+' séquence(s) de 15 min par jour. Priorité aux révisions dues, aux erreurs, aux hésitations et au poids des domaines. Recalcul après chaque bilan.</p>'+
    plan().map((l,i)=>'<h3>'+(i>=days*slots?'Hors créneaux':'Jour '+(1+Math.floor(i/slots)))+(skill(l).due?' · Rappel le '+new Date(skill(l).due).toLocaleDateString('fr'):'')+(skill(l).low?' · À consolider':'')+'</h3>'+row(l,'exercices')).join('')+'</section>'
  }
  function exam(){
    const a=s.active
    if(!a)return '<p>Sujets originaux · '+cases+' Les points sont répartis également entre modules de chaque domaine et ramenés sur 20 pour les formats partiels. Les formats courts sont pédagogiques.</p><div class="pr-grid">'+Object.entries(groups).map(([g,[name]])=>'<section><h2 dir="auto">'+name+'</h2><p>'+time(g)+' min · '+list(g).length+' questions</p>'+button('start-'+g,'Démarrer')+'</section>').join('')+'</div>'
    const ls=list(a.group),l=ls[a.i],points=20*weight(l)/ls.reduce((v,x)=>v+weight(x),0)
    return '<section><h2>'+groups[a.group][0]+'</h2><p>'+cases+'</p>'+(a.done?'<strong>Copie remise · Cochez chaque critère satisfait pour la moitié des points de la question.</strong>':'<strong id="clock"></strong>')+
      '<div>'+ls.map((x,i)=>button('go-'+i,(a.i===i?'→ ':'')+(i+1)+(a.flags[x.id]?' ⚑':'')+(a.answers[x.id]?.trim()?' ✓':''))).join('')+'</div><div '+lang(l)+'><h3>'+l.title+' · '+fmt(points)+' pts</h3><p>'+esc(l.exam)+'</p>'+
      (a.done?'<pre dir="auto">'+esc(a.answers[l.id])+'</pre>'+rubric(l.solution,l.domain==='ar'):area(a.answers[l.id],l.domain==='ar'))+'</div>'+
      (a.done?button('mark','Confirmer les critères et continuer')+' '+Object.keys(a.marks).length+'/'+ls.length:
      button('flag',a.flags[l.id]?'Retirer le repère':'À revoir')+button('submit','Remettre la copie'))+'</section>'
  }
  function results(){
    const last=k=>s.history.find(h=>h.group===k)
    return '<section><h2>Bilans auto-évalués</h2>'+(last('info')&&last('edu')?'<strong>Moyenne écrite des derniers blancs · '+fmt(mean(last('info').note,last('edu').note))+'/20</strong>':'Les deux blancs complets sont nécessaires pour la moyenne pondérée (2 × informatique + pédagogie) / 3.')+s.history.map(h=>'<details><summary>'+h.date+' · '+groups[h.group][0]+' · '+fmt(h.note)+'/20</summary>'+list(h.group).map(l=>'<h3>'+l.title+' · '+h.marks[l.id]+'/2 critères</h3><pre dir="auto">'+esc(h.answers[l.id])+'</pre>').join('')+'</details>').join('')+button('export','Exporter le bilan JSON')+'</section>'
  }
  function content(){
    if(s.active)return exam()
    if(page==='examens')return exam()
    if(page==='resultats')return results()
    if(page==='revision')return review()
    if(page==='diagnostic'){
      const l=lessons[index]
      return '<section '+lang(l)+'><h2>'+(index+1)+'/15 · '+l.title+'</h2><p>'+esc(l.task)+'</p>'+area(s.drafts['diag'+l.id],l.domain==='ar')+(reveal?rubric(l.key,l.domain==='ar')+button('diag','Enregistrer et continuer'):button('check','Comparer ma réponse'))+'</section>'
    }
    if(page==='quiz'){
      const q=quiz[index]
      return '<section dir="auto" lang="'+q.lang+'"><h2>'+esc(q.q)+'</h2>'+q.options.map((o,i)=>button('pick-'+i,o)).join('')+(quizAnswer!=null?'<p>'+(quizAnswer===q.answer?'✓ ':'✗ ')+esc(q.options[q.answer])+' · '+esc(q.just)+'</p>'+button('next','Suite'):'')+'<p>InfoPlay · '+esc(q.exam||q.id)+'</p></section>'
    }
    if(page==='cours'||page==='exercices')return current?lesson(current):'<section><h2>'+paths[page]+'</h2>'+lessons.map(l=>row(l,page)).join('')+'</section>'
    if(page==='annales')return '<section><h2>Documents · '+ref.date+'</h2>'+ref.links.map((url,i)=>'<p><a target="_blank" rel="noopener" href="'+url+'">'+['Fiche de spécialité','Fiche de didactique et sciences de l’éducation','Sujet signalé · archive externe à confirmer'][i]+' ↗</a></p>').join('')+'<p>Liens externes sur Wadifa Info. Aucun corrigé officiel intégré. Les blancs et leurs corrigés sont des propositions InfoPlay.</p>'+'<a href="#/examen">Compléments · compétence professionnelle et vie scolaire</a></section>'
    if(page==='oral')return '<section><h2>Oral · Situation professionnelle</h2><p>Un parent conteste une note issue du tableur. Présentez votre démarche au jury, puis expliquez comment réagir si plusieurs bulletins sont touchés.</p>'+area(s.drafts.oral)+'<details><summary>Grille proposée</summary>Écouter sans exposer les autres dossiers. Vérifier la formule et les références sur une copie fictive, documenter la cause, faire valider la rectification et contrôler les lignes voisines avec le même protocole.</details></section>'
    return dashboard()
  }
  function draw(){
    clearInterval(clock)
    if(s.active&&!remaining(s.active.end))s.active.done=true
    el.innerHTML='<div role="alert"></div><small>ENSEIGNANTS   /   RÉFÉRENTIEL '+ref.date+'</small><h1 tabindex="-1">Promotion sur diplôme <bdi lang="ar">الترقية بالشهادة</bdi></h1>'+
      (s.active?'':'<nav aria-label="Promotion">'+Object.entries(paths).map(([p,t])=>link(p,t)).join('')+'</nav>')+content()
    if(page==='cours'&&current&&!s.active)lab(find('#lab'),id)
    if(s.active?.done)el.querySelectorAll('.criterion').forEach((c,i)=>c.checked=s.active.checks[list(s.active.group)[s.active.i].id]?.includes(i))
    if(find('#answer'))find('#answer').oninput=e=>{
      if(s.active){
        if(!remaining(s.active.end))return draw()
        s.active.answers[list(s.active.group)[s.active.i].id]=e.target.value
      }else s.drafts[page==='diagnostic'?'diag'+lessons[index].id:page==='cours'?'guide'+id:page==='oral'?'oral':id]=e.target.value
      save()
    }
    if(find('#clock')){
      const tick=()=>{
        if(!el.isConnected)return clearInterval(clock)
        const left=remaining(s.active.end)
        if(!left){s.active.done=true;draw();return}
        find('#clock').textContent=Math.floor(left/60)+' min '+String(left%60).padStart(2,'0')+' s'
      }
      clock=setInterval(tick,500)
      find('#clock').textContent='Temps restant · '+remaining(s.active.end)+' s'
    }
    save()
  }
  el.onclick=e=>{
    const action=e.target.dataset.action
    if(!action)return
    const [cmd,arg]=action.split('-'),a=s.active
    if(a&&!a.done&&!remaining(a.end))return draw()
    switch(cmd){
      case 'step':step=(step+1)%3;find('.pr-stage').querySelectorAll('div').forEach((d,i)=>d.classList.toggle('pr-hidden',i>step));e.target.textContent=current.domain==='ar'?(step===2?'إعادة':'التالي'):(step===2?'Rejouer':'Étape suivante');return
      case 'print':return window.print()
      case 'plan':if(!find('#minutes').reportValidity())return;s.minutes=+find('#minutes').value;s.deadline=find('#deadline').value;break
      case 'check':reveal=true;break
      case 'retry':reveal=false;break
      case 'diag':record(lessons[index],count());reveal=false;if(++index===lessons.length){save();location.hash='/promotion/revision';return}break
      case 'rate':record(current,count(),find('#low').checked);save();location.hash='/promotion/revision';return
      case 'pick':quizAnswer=+arg;break
      case 'next':quizAnswer=null;index=(index+1)%quiz.length;break
      case 'start':s.active={group:arg,i:0,answers:{},marks:{},checks:{},flags:{},end:Date.now()+time(arg)*60000};break
      case 'go':a.i=+arg;break
      case 'flag':{const k=list(a.group)[a.i].id;a.flags[k]=!a.flags[k];break}
      case 'submit':if(!confirm('Remettre définitivement toutes les réponses ?'))return;a.done=true;break
      case 'mark':{
        const ls=list(a.group),k=ls[a.i].id
        a.checks[k]=[...el.querySelectorAll('.criterion:checked')].map(c=>+c.value)
        a.marks[k]=count()
        a.i=ls.findIndex(l=>a.marks[l.id]==null)
        if(a.i<0){
          ls.forEach(l=>record(l,a.marks[l.id]))
          s.history.unshift({...a,date:date(),note:score(ls,a.marks)})
          delete s.active;save()
          if(page!=='resultats'){location.hash='/promotion/resultats';return}
        }
        break
      }
      case 'export':{
        const download=document.createElement('a')
        download.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}))
        download.download='promotion.json';download.click();setTimeout(()=>URL.revokeObjectURL(download.href),1000);return
      }
    }
    draw()
    find('h1').focus()
  }
  draw()
  return el
}


