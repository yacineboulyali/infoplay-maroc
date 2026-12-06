import { h } from '../utils/dom.js';

const LESSONS = [
  { id: 'variables', title: 'Variables', icon: '📦', level: 'Débutant', objective: 'Stocker et réutiliser une information.', task: 'Quel code affiche 12 ?', hint: 'Une variable associe un nom à une valeur.', translation: 'ما الرمز الذي يعرض 12؟', hintAr: 'المتغير يربط اسماً بقيمة.', choices: ['nombre = 12\nprint(nombre)', 'print("nombre")', 'nombre == 12'], answer: 0, explanation: 'La variable nombre contient 12, puis print affiche sa valeur.' },
  { id: 'types', title: 'Types de données', icon: '🧩', level: 'Débutant', objective: 'Distinguer texte, nombres et booléens.', task: 'Quel est le type de « Bonjour » ?', hint: 'Un texte entre guillemets est une chaîne de caractères.', translation: 'ما نوع "Bonjour"؟', hintAr: 'النص بين علامتي اقتباس هو سلسلة محارف.', choices: ['int', 'str', 'bool'], answer: 1, explanation: '« Bonjour » est un texte : son type Python est str.' },
  { id: 'print', title: 'Afficher et saisir', icon: '⌨️', level: 'Débutant', objective: 'Utiliser print() et input().', task: 'Quelle fonction affiche un message à l’écran ?', hint: 'Elle porte un nom anglais qui signifie « imprimer ».', translation: 'ما الدالة التي تعرض رسالة على الشاشة؟', hintAr: 'اسمها يعني الطباعة بالإنجليزية.', choices: ['input()', 'print()', 'show()'], answer: 1, explanation: 'print() affiche une valeur ou un message.' },
  { id: 'calculs', title: 'Opérations', icon: '➕', level: 'Débutant', objective: 'Calculer avec les opérateurs Python.', task: 'Que vaut 7 // 2 en Python ?', hint: '// effectue une division entière.', translation: 'ما نتيجة 7 // 2 في بايثون؟', hintAr: '// ينفذ قسمة صحيحة.', choices: ['3', '3.5', '1'], answer: 0, explanation: '// garde uniquement la partie entière du quotient : 3.' },
  { id: 'conditions', title: 'Conditions', icon: '🔀', level: 'Intermédiaire', objective: 'Faire un choix avec if et else.', task: 'Quelle condition vérifie que âge est au moins 18 ?', hint: '« Au moins » inclut aussi 18.', translation: 'أي شرط يتحقق من أن العمر 18 على الأقل؟', hintAr: '«على الأقل» تشمل العدد 18 أيضاً.', choices: ['âge > 18', 'âge >= 18', 'âge = 18'], answer: 1, explanation: '>= signifie « supérieur ou égal à ».' },
  { id: 'boucles', title: 'Boucles', icon: '🔁', level: 'Intermédiaire', objective: 'Répéter une instruction avec for.', task: 'Combien de fois cette boucle affiche-t-elle « Salut » ?', hint: 'range(3) produit 0, 1 et 2.', translation: 'كم مرة تعرض هذه الحلقة كلمة Salut؟', hintAr: 'تعطي range(3) القيم 0 و1 و2.', code: 'for i in range(3):\n    print("Salut")', choices: ['2 fois', '3 fois', '4 fois'], answer: 1, explanation: 'range(3) fournit trois valeurs : la boucle s’exécute trois fois.' },
  { id: 'listes', title: 'Listes', icon: '🧺', level: 'Intermédiaire', objective: 'Créer et parcourir une liste.', task: 'Quel élément se trouve à l’indice 0 ?', hint: 'En Python, le premier indice est 0.', translation: 'ما العنصر الموجود في الفهرس 0؟', hintAr: 'في بايثون يبدأ الفهرس الأول بالعدد 0.', code: 'fruits = ["pomme", "datte", "orange"]', choices: ['pomme', 'datte', 'orange'], answer: 0, explanation: 'Les indices commencent à 0 : fruits[0] vaut « pomme ».' },
  { id: 'fonctions', title: 'Fonctions', icon: '⚙️', level: 'Avancé', objective: 'Créer une fonction réutilisable.', task: 'Quel mot-clé définit une fonction Python ?', hint: 'Il commence par « d » et signifie « définir ».', translation: 'ما الكلمة المفتاحية لتعريف دالة في بايثون؟', hintAr: 'تبدأ بحرف d وتعني «تعريف».', choices: ['function', 'def', 'func'], answer: 1, explanation: 'Le mot-clé def introduit une définition de fonction.' },
  { id: 'projet', title: 'Mini-projet : quiz', icon: '🏆', level: 'Projet final', objective: 'Combiner variables, conditions et affichage.', task: 'Quel message sera affiché si score vaut 10 ?', hint: 'La condition est vraie quand score vaut 10.', translation: 'ما الرسالة التي ستظهر إذا كانت قيمة score تساوي 10؟', hintAr: 'الشرط صحيح عندما تكون قيمة score تساوي 10.', code: 'score = 10\nif score == 10:\n    print("Bravo !")\nelse:\n    print("Encore un effort")', choices: ['Bravo !', 'Encore un effort', 'Une erreur'], answer: 0, explanation: 'score == 10 est vrai : le premier bloc s’exécute.' },
];

const readProgress = () => { try { return JSON.parse(localStorage.getItem('infoplay-python-v1')) || []; } catch { return []; } };

// Interpréteur volontairement limité au mini-projet bancaire (aucun eval ni code arbitraire).
function runWithdrawal(source, request) {
  const lines = source.replace(/\r/g, '').split('\n');
  const balanceLine = lines.find((line) => /^solde\s*=\s*\d+$/.test(line));
  const amountLine = lines.find((line) => /^montant\s*=\s*\d+$/.test(line));
  const balance = balanceLine ? Number(balanceLine.split('=')[1]) : NaN;
  const amount = amountLine ? Number(amountLine.split('=')[1]) : NaN;
  const conditionIndex = lines.findIndex((line) => /^if montant (<=|<|==|>=|>) solde:$/.test(line));
  const condition = conditionIndex >= 0 ? lines[conditionIndex].match(/^if montant (<=|<|==|>=|>) solde:$/)[1] : '';
  const elseIndex = lines.indexOf('else:');
  const acceptIndex = lines.findIndex((line, index) => index > conditionIndex && index < elseIndex && /^ {4}print\(["']Retrait accepté["']\)$/.test(line));
  const rejectIndex = lines.findIndex((line, index) => index > elseIndex && /^ {4}print\(["']Solde insuffisant["']\)$/.test(line));
  const subtractIndex = lines.findIndex((line, index) => index > conditionIndex && index < elseIndex && /^ {4}solde = solde - montant$/.test(line));
  if (!Number.isFinite(balance) || !Number.isFinite(amount) || conditionIndex < 0 || elseIndex <= conditionIndex || acceptIndex < 0 || rejectIndex < 0 || subtractIndex < 0) return { valid: false };
  const accepted = condition === '<=' ? request <= balance : condition === '<' ? request < balance : condition === '==' ? request === balance : condition === '>=' ? request >= balance : request > balance;
  return { valid: true, accepted, balance: accepted ? balance - request : balance };
}

export function pythonScreen() {
  const done = new Set(readProgress());
  const unlocked = (i) => i === 0 || done.has(LESSONS[i - 1].id);
  const percent = Math.round(done.size / LESSONS.length * 100);
  const view = h('main', { class: 'python-page', id: 'main' });
  const header = h('section', { class: 'py-hero' },
    h('p', { class: 'py-eyebrow' }, 'NOUVEAU PARCOURS · 100 % EN FRANÇAIS'),
    h('h1', { tabindex: '-1' }, '🐍 Python, pas à pas'),
    h('p', null, 'Des premières variables à ton mini-projet : apprends en jouant, une mission à la fois.'),
    h('div', { class: 'py-progress' }, h('div', null, h('b', null, `${done.size}/${LESSONS.length} missions`), h('span', null, `${percent} % terminé`)), h('div', { class: 'bar', role: 'progressbar', 'aria-valuenow': percent, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Progression Python' }, h('i', { style: `width:${percent}%` })))
  );
  const path = h('section', { class: 'py-path', 'aria-label': 'Parcours Python' });
  const panel = h('section', { class: 'py-challenge', 'aria-live': 'polite' }, h('div', { class: 'py-empty' }, h('span', null, '✨'), h('h2', null, 'Choisis ta première mission'), h('p', null, 'Les étapes se débloquent dans l’ordre pour t’aider à construire de bonnes bases.')));
  const update = () => {
    path.replaceChildren(...LESSONS.map((lesson, i) => h('button', { type: 'button', class: `py-node${done.has(lesson.id) ? ' is-done' : ''}${unlocked(i) ? '' : ' is-locked'}`, disabled: !unlocked(i), 'aria-label': `${lesson.title}${unlocked(i) ? '' : ', verrouillée'}`, onclick: () => showLesson(i) }, h('span', { class: 'py-node-icon' }, done.has(lesson.id) ? '✓' : lesson.icon), h('span', { class: 'py-node-copy' }, h('b', null, lesson.title), h('small', null, done.has(lesson.id) ? 'Mission terminée' : lesson.level)))));
    const p = view.querySelector('.py-progress');
    p.querySelector('b').textContent = `${done.size}/${LESSONS.length} missions`;
    p.querySelector('span').textContent = `${Math.round(done.size / LESSONS.length * 100)} % terminé`;
    p.querySelector('i').style.width = `${Math.round(done.size / LESSONS.length * 100)}%`;
    p.querySelector('[role=progressbar]').setAttribute('aria-valuenow', String(Math.round(done.size / LESSONS.length * 100)));
  };
  function showLesson(i) {
    const lesson = LESSONS[i]; let arabic = false; let hintShown = false; let answered = false;
    if (lesson.id === 'variables') { showBankMission(i); return; }
    const title = h('h2', null, lesson.icon, ' Mission ', i + 1, ' · ', lesson.title);
    const task = h('p', { class: 'py-task' }, lesson.task);
    const code = lesson.code ? h('pre', { class: 'code py-code' }, lesson.code) : null;
    const choices = h('div', { class: 'py-choices', role: 'group', 'aria-label': 'Choisis une réponse' });
    const feedback = h('div', { class: 'py-feedback', role: 'status', 'aria-live': 'polite' });
    const hint = h('p', { class: 'py-hint', hidden: true });
    const speak = () => { if ('speechSynthesis' in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(`${lesson.title}. ${lesson.task}`); u.lang = 'fr-FR'; speechSynthesis.speak(u); } };
    const check = h('button', { type: 'button', class: 'btn primary', onclick: () => {
      if (answered) return;
      const selected = choices.querySelector('[aria-pressed="true"]');
      if (!selected) { feedback.className = 'py-feedback py-warning'; feedback.textContent = 'Choisis une réponse avant de vérifier.'; return; }
      const ok = Number(selected.dataset.answer) === lesson.answer; answered = true;
      feedback.className = `py-feedback ${ok ? 'py-correct' : 'py-wrong'}`;
      feedback.replaceChildren(h('b', null, ok ? '🎉 Bravo, c’est correct !' : '💡 Pas encore, regarde la réponse.'), h('span', null, lesson.explanation));
      if (ok) { done.add(lesson.id); localStorage.setItem('infoplay-python-v1', JSON.stringify([...done])); update(); }
      const next = path.querySelectorAll('.py-node')[Math.min(i + 1, LESSONS.length - 1)];
      const continueButton = h('button', { type: 'button', class: 'btn py-next', disabled: !unlocked(i + 1), onclick: () => { if (unlocked(i + 1)) showLesson(i + 1); } }, i === LESSONS.length - 1 ? 'Revoir le parcours ↻' : 'Mission suivante →');
      if (i === LESSONS.length - 1 && ok) continueButton.onclick = () => showLesson(0);
      feedback.append(continueButton);
      if (next && ok) next.classList.add('py-unlocked');
    } }, 'Vérifier ma réponse');
    lesson.choices.forEach((choice, n) => choices.append(h('button', { type: 'button', class: 'py-choice', 'aria-pressed': 'false', 'data-answer': n, onclick: (e) => { if (answered) return; choices.querySelectorAll('.py-choice').forEach((b) => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); } }, h('span', null, String.fromCharCode(65 + n)), h('code', null, choice))));
    const hintButton = h('button', { type: 'button', class: 'btn ghost py-tool', onclick: () => { hintShown = !hintShown; hint.hidden = !hintShown; hint.textContent = hintShown ? `Indice : ${arabic ? lesson.hintAr : lesson.hint}` : ''; } }, '💡 Voir un indice');
    const translate = h('button', { type: 'button', class: 'btn ghost py-tool', 'aria-pressed': 'false', onclick: (e) => { arabic = !arabic; e.currentTarget.setAttribute('aria-pressed', String(arabic)); e.currentTarget.textContent = arabic ? '🌐 Afficher en français' : '🌐 Traduire la consigne'; task.textContent = arabic ? lesson.translation : lesson.task; if (hintShown) hint.textContent = `Indice : ${arabic ? lesson.hintAr : lesson.hint}`; } }, '🌐 Traduire la consigne');
    panel.replaceChildren(h('div', { class: 'py-challenge-head' }, h('span', { class: 'py-tag' }, lesson.level), h('button', { type: 'button', class: 'py-speak', 'aria-label': 'Écouter la consigne en français', onclick: speak }, '🔊')),
      title, h('p', { class: 'py-objective' }, '🎯 Objectif : ', lesson.objective), task, code, choices,
      h('div', { class: 'py-tools' }, hintButton, translate), hint, h('div', { class: 'py-submit' }, check), feedback);
  }
  function showBankMission(i) {
    const lesson = LESSONS[i];
    const steps = [
      { title: 'La mission : aider le distributeur', text: 'Un client demande 100 DH. Le compte contient 500 DH. Programme le distributeur pour décider si le retrait peut être accepté.', kind: 'intro' },
      { title: 'Repère les données', text: 'Quelles informations le programme doit-il mémoriser ?', kind: 'select', options: ['Le solde du compte : 500 DH', 'Le montant demandé : 100 DH', 'La couleur du distributeur'], answer: [0, 1], explain: 'Le solde et le montant sont les deux valeurs utiles. Ils deviendront des variables.' },
      { title: 'Remets l’algorithme en ordre', text: 'Déplace les cartes (ou utilise les flèches) pour construire la décision.', kind: 'sort', answer: ['Lire le montant demandé', 'Comparer le montant au solde', 'Accepter ou refuser le retrait', 'Mettre à jour le solde'], options: ['Mettre à jour le solde', 'Lire le montant demandé', 'Accepter ou refuser le retrait', 'Comparer le montant au solde'], explain: 'On saisit la demande, on vérifie la condition, on répond, puis on met à jour le solde si le retrait est accepté.' },
      { title: 'Complète la condition Python', text: 'Le retrait est possible lorsque le montant demandé ne dépasse pas le solde.', kind: 'fill', code: 'if montant ______ solde:', answer: '<=', explain: 'L’opérateur <= signifie « inférieur ou égal à ».' },
      { title: 'Corrige le programme', text: 'Une erreur empêche le programme de refuser un retrait trop élevé. Choisis la correction.', kind: 'correct', code: 'if montant <= solde\n    print("Retrait accepté")\nelse:\n    print("Solde insuffisant")', options: ['Ajouter : après la condition if.', 'Remplacer <= par =.', 'Supprimer else.'], answer: 0, explain: 'En Python, une condition if se termine par deux-points : et le bloc est indenté.' },
      { title: 'Écris et lance ta solution', text: 'Complète les lignes manquantes pour tester le retrait. Puis lance les deux essais.', kind: 'code', answer: ['solde = 500', 'montant = 100', 'if montant <= solde:', '    print("Retrait accepté")', '    solde = solde - montant', 'else:', '    print("Solde insuffisant")'], explain: 'Avec 100 DH, le retrait est accepté et le nouveau solde est 400 DH. Avec 600 DH, le retrait est refusé et le solde reste 500 DH.' },
    ];
    let step = 0; let arabic = false; let hintShown = false;
    const renderStep = () => {
      const s = steps[step]; const title = h('h2', null, step === 0 ? '🏧 Mission · Retrait bancaire' : `${s.title}`);
      const instruction = h('p', { class: 'py-task' }, s.text);
      const stage = h('div', { class: 'py-stage' }); const feedback = h('div', { class: 'py-feedback', role: 'status', 'aria-live': 'polite' });
      const help = h('p', { class: 'py-hint', hidden: true });
      let passed = s.kind === 'intro';
      const updateActions = () => {
        const actions = h('div', { class: 'py-step-actions' });
        if (step > 0) actions.append(h('button', { type: 'button', class: 'btn ghost', onclick: () => { step--; renderStep(); } }, '← Étape précédente'));
        const next = h('button', { type: 'button', class: 'btn primary', disabled: !passed, onclick: () => {
          if (step < steps.length - 1) { step++; renderStep(); }
          else { done.add(lesson.id); localStorage.setItem('infoplay-python-v1', JSON.stringify([...done])); update(); panel.replaceChildren(h('div', { class: 'py-finish' }, h('span', null, '🏆'), h('h2', null, 'Mission accomplie !'), h('p', null, 'Tu as programmé puis testé une décision bancaire en Python. Les variables et la condition ont maintenant un rôle concret.'), h('pre', { class: 'code py-code' }, s.answer.join('\n')), h('button', { type: 'button', class: 'btn primary', onclick: () => showLesson(1) }, 'Continuer vers les types de données →'))); }
        } }, step === steps.length - 1 ? 'Terminer la mission 🏆' : 'Continuer →');
        actions.append(next); panel.querySelector('.py-step-actions')?.replaceWith(actions);
      };
      const accept = (message = '✅ Exact ! Tu peux passer à la suite.') => { passed = true; feedback.className = 'py-feedback py-correct'; if (!feedback.textContent.trim()) feedback.textContent = message; updateActions(); };
      const verify = (ok, message) => { if (ok) accept(message); else { feedback.className = 'py-feedback py-wrong'; feedback.textContent = `🔎 Pas encore. ${message}`; } };
      if (s.kind === 'intro') {
        stage.append(h('div', { class: 'py-bank-scene', 'aria-hidden': 'true' }, h('span', null, '👤'), h('span', { class: 'py-bank-arrow' }, '→'), h('span', null, '🏧'), h('span', { class: 'py-bank-arrow' }, '→'), h('span', null, '💵')), h('div', { class: 'py-bank-balances' }, h('span', null, 'Solde disponible ', h('b', null, '500 DH')), h('span', null, 'Retrait demandé ', h('b', null, '100 DH'))), h('p', { class: 'py-objective' }, '💬 « Comment le distributeur décide-t-il d’accepter le retrait ? »'));
      } else if (s.kind === 'select') {
        const selected = new Set(); const verifyButton = h('button', { type: 'button', class: 'btn primary', onclick: () => verify(selected.size === 2 && s.answer.every((n) => selected.has(n)), s.explain) }, 'Vérifier');
        s.options.forEach((opt, n) => stage.append(h('button', { type: 'button', class: 'py-choice', 'aria-pressed': 'false', onclick: (e) => { if (selected.has(n)) selected.delete(n); else selected.add(n); e.currentTarget.setAttribute('aria-pressed', String(selected.has(n))); } }, h('span', null, '＋'), h('code', null, opt)))); stage.append(verifyButton);
      } else if (s.kind === 'sort') {
        const current = [...s.options]; const list = h('ol', { class: 'py-sort-list', 'aria-label': 'Étapes à remettre en ordre' });
        const draw = () => { list.replaceChildren(...current.map((item, n) => h('li', { draggable: 'true', 'data-order': n, ondragstart: (e) => { e.dataTransfer.setData('text/plain', String(n)); e.dataTransfer.effectAllowed = 'move'; }, ondragover: (e) => e.preventDefault(), ondrop: (e) => { e.preventDefault(); const from = Number(e.dataTransfer.getData('text/plain')); const [moved] = current.splice(from, 1); current.splice(n, 0, moved); draw(); } }, h('span', { class: 'py-drag-grip', 'aria-hidden': 'true' }, '⠿'), h('code', null, item), h('button', { type: 'button', class: 'py-move', 'aria-label': `Monter ${item}`, disabled: n === 0, onclick: () => { [current[n - 1], current[n]] = [current[n], current[n - 1]]; draw(); } }, '↑'), h('button', { type: 'button', class: 'py-move', 'aria-label': `Descendre ${item}`, disabled: n === current.length - 1, onclick: () => { [current[n + 1], current[n]] = [current[n], current[n + 1]]; draw(); } }, '↓')))); };
        draw(); stage.append(list, h('button', { type: 'button', class: 'btn primary', onclick: () => verify(current.every((v, n) => v === s.answer[n]), s.explain) }, 'Vérifier l’ordre'));
      } else if (s.kind === 'fill') {
        const input = h('input', { type: 'text', class: 'py-blank', 'aria-label': 'Opérateur de comparaison', maxlength: 3, placeholder: '…' });
        stage.append(h('pre', { class: 'code py-code' }, 'if montant '), input, h('pre', { class: 'code py-code', style: 'display:inline-block' }, ' solde:\n    print("Retrait accepté")'), h('button', { type: 'button', class: 'btn primary', onclick: () => verify(input.value.trim() === s.answer, s.explain) }, 'Vérifier le code'));
      } else if (s.kind === 'correct') {
        stage.append(h('pre', { class: 'code py-code' }, s.code));
        s.options.forEach((opt, n) => stage.append(h('button', { type: 'button', class: 'py-choice', onclick: () => verify(n === s.answer, s.explain) }, h('span', null, String.fromCharCode(65 + n)), h('code', null, opt))));
      } else if (s.kind === 'code') {
        const editor = h('textarea', { class: 'py-editor', rows: 7, 'aria-label': 'Écris le code Python du retrait', spellcheck: 'false', placeholder: 'solde = …\nmontant = …\nif …' });
        const run = h('button', { type: 'button', class: 'btn primary', onclick: () => {
          const normalized = editor.value.trim().replace(/\r/g, '').split('\n').map((line) => line.trimEnd());
          const expected = s.answer;
          const acceptedRun = runWithdrawal(normalized.join('\n'), 100);
          const refusedRun = runWithdrawal(normalized.join('\n'), 600);
          if (!(acceptedRun.valid && refusedRun.valid && acceptedRun.accepted && acceptedRun.balance === 400 && !refusedRun.accepted && refusedRun.balance === 500)) { feedback.className = 'py-feedback py-wrong'; feedback.textContent = '🛠️ Les essais ne donnent pas les bons résultats. Vérifie la condition, les deux branches et la mise à jour du solde, puis relance.'; return; }
          feedback.className = 'py-feedback py-correct'; feedback.replaceChildren(h('b', null, '✅ Tests réussis'), h('span', null, `Demande : 100 DH → retrait accepté, nouveau solde : ${acceptedRun.balance} DH.`), h('span', null, `Demande : 600 DH → solde insuffisant, le solde reste à ${refusedRun.balance} DH.`), h('details', null, h('summary', null, 'Voir la solution complète'), h('pre', { class: 'code py-code' }, expected.join('\n'))));
          accept('🎉 Ton programme passe les deux cas de test.');
        } }, '▶ Tester ma solution');
        stage.append(h('p', { class: 'py-objective' }, 'Tu peux écrire la solution toi-même ou partir du squelette à compléter.'), editor, h('button', { type: 'button', class: 'btn ghost', onclick: () => { editor.value = 'solde = 500\nmontant = 100\nif montant <= solde:\n    print("Retrait accepté")\n    solde = solde - montant\nelse:\n    print("Solde insuffisant")'; } }, 'Insérer le squelette'), run);
      }
      const hintButton = h('button', { type: 'button', class: 'btn ghost py-tool', onclick: () => { hintShown = !hintShown; help.hidden = !hintShown; help.textContent = hintShown ? (arabic ? 'تذكّر: يخزن المتغير قيمة، وتقارن if مبلغ السحب بالرصيد قبل تغييره.' : 'Indice : une variable mémorise une valeur ; if compare le montant demandé au solde avant de modifier le compte.') : ''; } }, '💡 Indice');
      const translate = h('button', { type: 'button', class: 'btn ghost py-tool', 'aria-pressed': 'false', onclick: (e) => { arabic = !arabic; e.currentTarget.setAttribute('aria-pressed', String(arabic)); e.currentTarget.textContent = arabic ? '🌐 Afficher en français' : '🌐 Traduire la consigne et l’indice'; instruction.textContent = arabic ? 'برمج الموزع الآلي ليتحقق من أن مبلغ السحب لا يتجاوز الرصيد، ثم يقبل العملية أو يرفضها.' : s.text; if (hintShown) help.textContent = arabic ? 'تذكّر: يخزن المتغير قيمة، وتقارن if مبلغ السحب بالرصيد قبل تغييره.' : 'Indice : une variable mémorise une valeur ; if compare le montant demandé au solde avant de modifier le compte.'; } }, '🌐 Traduire la consigne et l’indice');
      const speak = h('button', { type: 'button', class: 'py-speak', 'aria-label': 'Écouter la consigne', onclick: () => { if ('speechSynthesis' in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s.text); u.lang = 'fr-FR'; speechSynthesis.speak(u); } } }, '🔊');
      const track = h('div', { class: 'py-step-track', 'aria-label': `Étape ${step + 1} sur ${steps.length}` }, h('b', null, `Étape ${step + 1} / ${steps.length}`), h('div', { class: 'bar' }, h('i', { style: `width:${Math.round((step + 1) / steps.length * 100)}%` })));
      const toolRow = h('div', { class: 'py-tools' }, hintButton, translate);
      panel.replaceChildren(track, h('div', { class: 'py-challenge-head' }, h('span', { class: 'py-tag' }, 'Mission guidée · Conditions et variables'), speak), title, instruction, stage, toolRow, help, feedback, h('div', { class: 'py-step-actions' }));
      updateActions();
    };
    renderStep();
  }
  view.append(h('a', { class: 'py-back', href: '#parcours' }, '← Accueil InfoPlay'), header, h('div', { class: 'py-layout' }, path, panel));
  update();
  return view;
}
