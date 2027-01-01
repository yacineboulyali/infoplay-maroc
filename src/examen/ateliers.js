import { h } from '../utils/dom.js';
import { workshops, sets } from './data/ateliers.js';

function simulator(id) {
  const cases = {
    M1: ['Codage sur quatre bits', 'Nombre à représenter', 0,15,9, n =>
      n.toString(2).padStart(4,'0') + ' → ' + [8,4,2,1].map(w => (n & w) ? w : 0).join(' + ') + ' = ' + n],
    M2: ['Classe(id) : A, B, C · Élève(id, classe_id) : (1,A), (2,A), (3,B)',
      'Classe à interroger',0,2,0, n => {
        const key = 'ABC'[n];
        const rows = [[1,'A'],[2,'A'],[3,'B']].filter(r => r[1] === key);
        return "SELECT c.id, COUNT(e.id) FROM Classe c LEFT JOIN Eleve e ON e.classe_id = c.id WHERE c.id = '" + key + "' GROUP BY c.id\n→ " +
          key + ' | ' + rows.length + ' · ' + (rows.length ? 'Élèves : ' + rows.map(r => r[0]).join(', ') : 'La classe reste visible. INNER JOIN ne renverrait aucune ligne.');
      }],
    M3: ['Trace en C · Tester les seuils 6 et 12', 'Âge',0,18,6, n =>
      'if (age < 6) prix = 0;\nelse if (age <= 12) prix = 20;\nelse prix = 40;\n→ ' + n + ' < 6 : ' +
      (n < 6 ? 'vrai' : 'faux → ' + n + ' <= 12 : ' + (n <= 12 ? 'vrai' : 'faux')) +
      ' → ' + (n < 6 ? 0 : n <= 12 ? 20 : 40) + ' DH'],
    M4: ['Étoile · 6 postes et un commutateur central fonctionnel', 'Câbles de postes débranchés',0,6,1, n =>
      (6-n) + ' postes reliés · ' + (6-n)*(5-n)/2 + ' paires pouvant communiquer. Chaque câble coupé isole son poste.'],
  };
  const [title,label,min,max,value,trace] = cases[id];
  const out = h('output');
  const input = h('input', {type:'range',min,max,value});
  function update() {
    const n = Number(input.value);
    const val = id === 'M2' ? 'ABC'[n] : String(n);
    input.setAttribute('aria-valuetext', val);
    out.textContent = val + '\n' + trace(n);
  }
  input.oninput = update;
  update();
  return h('div', {class:'ex-lab-demo'}, h('b', null,title),h('label',null,label,input),out);
}

export function workshop(id) {
  if (!workshops[id]) return null;
  const panel = h('details',{class:'ex-lab'},h('summary',null,id + ' · ' + workshops[id][0]));
  panel.addEventListener('toggle', () => {
    if (!panel.open || panel.children.length > 1) return;
    const series = sets(id);
    const choose = h('select',{'aria-label':'Série de questions'},series.map(([name,items],i) =>
      h('option',{value:String(i)},name + ' (' + items.length + ')')));
    const stage = h('div',{'aria-live':'polite'});
    let index, score, errors, list;
    function start(items) {
      index = score = 0;
      errors = [];
      list = items;
      render();
    }
    function render() {
      const [name,items] = series[choose.selectedIndex];
      const last = choose.selectedIndex === series.length-1;
      if (index === list.length) {
        stage.replaceChildren(h('b',null,'Résultat · ' + score + '/' + list.length),
          errors.length ? h('button',{onclick:()=>start(errors)},'Revoir mes erreurs') : h('button',{onclick:()=>start(items)},'Recommencer'),
          !last ? h('button',{onclick:()=>{choose.selectedIndex++; choose.onchange();}},'Suite · ' + series[choose.selectedIndex+1][0]) : null);
        return;
      }
      const item = list[index];
      const feedback = h('div');
      const buttons = item.options.map((opt,i)=>h('button',{onclick:()=>{
        buttons.forEach((b,j)=>{ b.disabled=true; if (j===item.answer) b.classList.add('correct'); });
        const ok = i === item.answer;
        if (ok) score++; else errors.push(item);
        const reason=item.coach?.w?.[i]||item.fbw?.[i];
        feedback.replaceChildren(h('strong',null,ok ? 'Exact !' : 'Réponse attendue · ' + item.options[item.answer]),
          h('p',null,!ok && reason && reason!==item.just ? reason+' '+item.just : item.just),h('button',{onclick:()=>{index++;render();}},index+1===list.length?'Voir le bilan':'Question suivante'));
        feedback.lastChild.focus({preventScroll:true});
      }},opt));
      stage.replaceChildren(h('small',null,(index+1)+'/'+list.length+' · '+(item.exam || item.ctx || name)),
        name.startsWith('2020') ? h('a',{href:'https://mesconcours.ma/concours/enseignement/2020-1446/',target:'_blank',rel:'noopener'},'Exercices inspirés du sujet 2020 · source secondaire ↗') :
        item.exam ? h('small',null,'Adaptation de la banque d’annales') :
        last ? h('small',null,'Prévision pédagogique · question non officielle') : null,
        h('p',null,h('b',null,item.q)), ...buttons, feedback);
    }
    choose.onchange = ()=>start(series[choose.selectedIndex][1]);
    panel.append(simulator(id),choose,stage);
    choose.onchange();
  });
  return panel;
}
