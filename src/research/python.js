import { h } from '../utils/dom.js';
import { engineOf } from '../games/index.js';
import { audio } from '../audio/audio.js';

const missions = [
  ['Variables · Compter les articles', 'Complète la variable qui conserve le nombre de notices importées.', 'fill', {
    lines: [['[[nombre_articles|print|2026]] = 48', 'Un nom de variable permet de réutiliser la valeur 48.']]
  }],
  ['Types · Décrire une étude', 'Associe chaque valeur Python au type attendu.', 'match', {
    pairs: [['"Jeu adaptatif"', 'str'], ['32', 'int'], ['0.85', 'float'], ['True', 'bool']]
  }],
  ['Entrées et sorties · Annoter une notice', 'Classe les opérations selon leur rôle.', 'sort', {
    cats: ['Saisir', 'Afficher'],
    items: [['input("DOI : ")', 0], ['print("Notice enregistrée")', 1], ['print(nombre_articles)', 1]]
  }],
  ['Calculs · Taux de sélection', 'Choisis la formule qui calcule le taux de sélection en pourcentage.', 'quiz', {
    qs: [['Sur 80 notices examinées, 20 sont retenues.', ['20 / 80 * 100', '80 / 20 * 100', '20 // 80 * 100'], 'Le taux est de 25 %.']]
  }],
  ['Conditions · Filtrer une étude', 'Complète la règle d’inclusion, qui accepte aussi les études publiées en 2020.', 'fill', {
    lines: [['if annee [[>=|>|<]] 2020:', '>= inclut 2020 et les années qui suivent.']]
  }],
  ['Boucles · Parcourir un corpus', 'Remets le script dans l’ordre. Les points marquent l’indentation.', 'order', {
    steps: ['titres = ["Étude A", "Étude B"]', 'for titre in titres:', '····print(titre)']
  }],
  ['Listes · Collecter des identifiants', 'Ajoute un DOI fictif à la liste des notices.', 'fill', {
    lines: [['doi_retenus.[[append|remove|clear]]("DOI-exemple")', 'append ajoute un élément à la fin de la liste.']]
  }],
  ['Fonctions · Réutiliser un calcul', 'Choisis ce que renvoie la fonction pour 5 inclusions sur 20 notices.', 'quiz', {
    qs: [['def taux(inclus, total):\n    return inclus / total\n\ntaux(5, 20)', ['0.25', '25', '4'], 'return transmet la proportion au code appelant.']]
  }],
  ['Mini-projet · Présélection SLR', 'Remets le script de présélection dans l’ordre. Les points marquent l’indentation.', 'order', {
    steps: ['annees = [2019, 2020, 2024]', 'retenues = []', 'for annee in annees:', '····if annee >= 2020:', '········retenues.append(annee)', 'print(retenues)'],
    eq: [[0, 1]]
  }]
];

export function pythonResearch() {
  const panel = h('div');
  const picker = h('select', { id: 'research-python-mission', onchange: () => show(Number(picker.value)) },
    missions.map(([title], i) => h('option', { value: i }, title)));

  function show(index) {
    const [, task, mechanic, data] = missions[index];
    const stage = h('div');
    const engine = engineOf(mechanic)(stage, data);
    const feedback = h('div', { role: 'status' });
    const check = h('button', { type: 'button', class: 'btn primary', onclick: () => {
      const result = engine.check();
      if (result.unanswered || result.incomplete) {
        feedback.textContent = result.incomplete || 'Complète les réponses avant de vérifier.';
        audio.play('wrong');
        return;
      }
      engine.reveal(result);
      audio.feedback(result.items, result.correct / result.total, 0);
      stage.inert = true;
      check.disabled = true;
      feedback.replaceChildren(h('p', null, `${result.correct} / ${result.total}`),
        h('ul', null, result.items.map(({ ok, msg }) => h('li', null, ok ? '✓ ' : '✗ ', msg))));
    } }, 'Vérifier');
    panel.replaceChildren(h('p', null, task), stage,
      h('div', { class: 'research-actions' }, check,
        h('button', { type: 'button', class: 'btn', onclick: () => {
          show(index);
          panel.querySelector('button').focus();
        } }, 'Rejouer')), feedback);
  }

  show(0);
  return h('section', { class: 'research-panel', 'aria-labelledby': 'research-python' },
    h('h2', { id: 'research-python' }, 'Apprendre Python pour la recherche'),
    h('label', { for: picker.id }, 'Choisir une mission'), picker, panel);
}
