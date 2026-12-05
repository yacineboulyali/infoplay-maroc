// Module « Examen professionnel » : banque de QCM, leçons, feedbacks et progression ludique.
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, levelsOf, annalesStart, isAnnales, conceptFor, hintFor, correctFeedback, wrongFeedback, createExamStore, blancSet, shuffled, XP, HEARTS, predStart, isPred, forecastOf, generatedExam, GEN_SIZE } from '../src/examen/engine.js';
import { PARTS, GROUPS } from '../src/examen/data/parts.js';

const memory = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

test('examen : banque complète, options valides et une bonne réponse par question', () => {
  assert.ok(QUESTIONS.length >= 650);
  for (const q of QUESTIONS) {
    const n = { qcm: [5, 5], vf: [2, 2], fill: [3, 4] }[q.type];
    assert.ok(n, 'type connu : ' + q.id);
    assert.ok(q.options.length >= n[0] && q.options.length <= n[1], q.id);
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
    assert.ok(q.q.length > 5 && q.options.every((o) => o.length > 0), q.id);
    assert.equal(new Set(q.options).size, q.options.length, 'options distinctes : ' + q.id);
    if (q.type === 'fill') assert.equal(q.q.split('____').length, 2, 'un seul trou : ' + q.id);
  }
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
});

test('examen : annales 2021-2025 rangées par partie, sourcées et dans une piste ouverte', () => {
  const ann = QUESTIONS.filter(isAnnales);
  assert.ok(ann.length >= 100);
  for (const y of ['2021', '2022', '2023', '2024', '2025']) assert.ok(ann.some((q) => q.exam.startsWith(y)), 'session ' + y);
  for (const t of ['qcm', 'vf', 'fill']) assert.ok(ann.some((q) => q.type === t), 'type ' + t);
  for (const q of ann) {
    assert.ok(PARTS.some((p) => p.id === q.part), q.id);
    assert.ok(q.just, 'justification : ' + q.id);
    assert.equal(q.lang, PARTS.find((p) => p.id === q.part).lang, q.id);
  }
  // Les 46 QCM retenus de 2025 (Q21-Q70 sauf Q50, Q55, Q57, Q61), chacun une seule fois.
  const q25 = ann.filter((q) => !q.contest && /^2025 · Q\d+$/.test(q.exam)).map((q) => +q.exam.split('Q')[1]);
  assert.equal(new Set(q25).size, q25.length);
  assert.equal(q25.filter((n) => n >= 21).length, 46);
  // Tronc commun de sciences de l'éducation de l'examen d'aptitude 2025 : Q1-Q20, toutes présentes.
  assert.deepEqual(q25.filter((n) => n <= 20).sort((a, b) => a - b), Array.from({ length: 20 }, (_, i) => i + 1));
  const st = createExamStore(memory(), 'ann');
  for (const p of PARTS) {
    const a0 = annalesStart(p.id); const lv = levelsOf(p.id);
    if (a0 < 0) continue;
    // Banque d'entraînement, puis annales, puis le parcours prédictif en bas de la partie.
    const end = predStart(p.id) >= 0 ? predStart(p.id) : lv.length;
    assert.ok(lv.slice(0, a0).flat().every((q) => !isAnnales(q)) && lv.slice(a0, end).flat().every(isAnnales) && lv.slice(end).flat().every(isPred), p.id);
    assert.equal(st.isLevelOpen(p.id, a0), true, p.id);
  }
  // L'examen blanc garde le format de l'épreuve : QCM uniquement.
  assert.ok(blancSet().every((q) => q.type === 'qcm'));
});

test('examen : concours 2024-2025 (sciences de l’éducation) et niveaux d’annales séparés par année', () => {
  const con = QUESTIONS.filter((q) => q.contest);
  assert.equal(con.length, 254);
  // Les questions du concours d'accès aux CRMEF 2026 ont été retirées de la plateforme.
  assert.equal(QUESTIONS.filter((q) => q.year === 2026).length, 0);
  assert.equal(con.filter((q) => q.year === 2025).length, 95);
  assert.equal(con.filter((q) => q.year === 2024).length, 159);
  // Sujets 2024 : octobre (secondaire et primaire), février et avril ; aucun numéro en double dans une même session.
  const n24 = con.filter((q) => q.year === 2024 && / · Q\d+/.test(q.exam)).map((q) => q.exam);
  assert.equal(new Set(n24).size, n24.length);
  // Concours 2025, secondaire : Q61-Q120 au complet (60 questions).
  assert.equal(new Set(con.filter((q) => /^2025 · Q\d+$/.test(q.exam)).map((q) => q.exam)).size, 60);
  for (const q of con) {
    assert.ok(isAnnales(q) && q.type === 'qcm' && q.lang === PARTS.find((p) => p.id === q.part).lang && q.part[0] === 'A' && q.lang === 'ar', q.id);
    assert.ok(/^\d{4}( · Q\d+( · (ابتدائي|فبراير|أبريل))?)?$/.test(q.exam) && (!q.video || /^[\w-]{11}$/.test(q.video)), q.id);
    assert.ok(q.coach.h.length === 2 && q.coach.k, q.id);
    assert.ok(!(q.answer in q.coach.w), 'feedback d’erreur sur la bonne réponse : ' + q.id);
    if (q.fixed) assert.ok(q.just.includes('تصحيح'), 'correction expliquée : ' + q.id);
  }
  // Q61-Q120 du concours 2025 : chaque numéro une seule fois.
  const n25 = con.filter((q) => / · Q\d+/.test(q.exam) && q.year === 2025).map((q) => q.exam);
  assert.equal(new Set(n25).size, n25.length);
  const st = createExamStore(memory(), 'years');
  for (const p of PARTS) {
    const lv = levelsOf(p.id); const a0 = annalesStart(p.id);
    if (a0 < 0) continue;
    const years = lv.slice(a0).map((l) => l[0].year);
    lv.slice(a0).forEach((l) => assert.equal(new Set(l.map((q) => q.year)).size, 1, `${p.id} : niveau qui mélange deux années`));
    assert.deepEqual(years, [...years].sort((a, b) => b - a), p.id + ' : années de la plus récente à la plus ancienne');
    lv.forEach((_, k) => { if (k >= a0 && (k === a0 || years[k - a0 - 1] !== years[k - a0])) assert.ok(st.isLevelNext(p.id, k), `${p.id} : début d’année ${k} conseillé`); });
  }
});

test('examen : 20 parties, chacune avec leçon, mini-défis valides et niveaux', () => {
  assert.equal(PARTS.length, 20);
  assert.deepEqual(GROUPS.map((g) => g.id), ['D', 'M', 'A', 'S']);
  for (const p of PARTS) {
    assert.ok(p.lesson.length >= 2, p.id);
    for (const c of p.lesson) {
      assert.ok(c.t && c.p && c.v?.type && c.fact?.src, p.id + ' ' + c.t);
      assert.ok(c.check.a >= 0 && c.check.a < c.check.o.length, p.id + ' ' + c.t);
    }
    const lv = levelsOf(p.id);
    assert.ok(lv.length >= 1, p.id);
    assert.equal(lv.flat().length, QUESTIONS.filter((q) => q.part === p.id).length);
  }
});

test('examen : chaque question a une notion, un indice et des feedbacks sourcés', () => {
  for (const q of QUESTIONS) {
    const c = conceptFor(q);
    assert.ok(c.hint && c.why && c.src, q.id);
    assert.ok(hintFor(q).text, q.id);
    const ok = correctFeedback(q);
    assert.ok(ok.ok && ok.body.length && ok.src, q.id);
    const wrongIndex = (q.answer + 1) % q.options.length;
    const first = wrongFeedback(q, wrongIndex, 1);
    assert.equal(first.reveal, false);
    assert.ok(!first.body.join(' ').includes(q.options[q.answer]) || q.options[q.answer].length < 4, 'le 1er essai ne révèle pas la réponse : ' + q.id);
    assert.ok(wrongFeedback(q, wrongIndex, 2).body[0].includes(q.options[q.answer]), q.id);
  }
});

test('examen : XP, combo, révision, niveaux et badges', () => {
  const st = createExamStore(memory(), 't');
  const q = QUESTIONS[0];
  assert.equal(st.answer(q, { ok: true, attempt: 1, combo: 1 }), XP.first);
  assert.equal(st.answer(q, { ok: true, attempt: 1, combo: 3 }), XP.first + 2 * XP.comboStep);
  assert.equal(st.answer(q, { ok: true, attempt: 2, combo: 1, hinted: true }), XP.second - XP.hint);
  st.answer(QUESTIONS[1], { ok: false, attempt: 1, combo: 0 });
  assert.deepEqual(st.state.review, [QUESTIONS[1].id]);
  st.answer(QUESTIONS[1], { ok: true, attempt: 1, combo: 1, review: true });
  assert.deepEqual(st.state.review, []);
  assert.equal(st.isLevelOpen('D1', 1), true); // tous les niveaux sont accessibles
  assert.equal(st.isLevelNext('D1', 1), false);
  assert.equal(st.levelDone('D1', 0, { firstTry: 8, total: 8, hints: 0, mistakes: 0 }), 3);
  assert.equal(st.isLevelNext('D1', 1), true);
  assert.equal(st.isLevelNext('D1', 0), false);
  assert.ok(st.state.badges['first-level'] && st.state.badges.perfect);
  assert.ok(st.state.notifs.length > 0);
  assert.equal(HEARTS, 5);
});

test('examen : l’examen blanc respecte la répartition 12 D / 4 M / 4 A', () => {
  const set = blancSet();
  assert.equal(set.length, 20);
  const n = (g) => set.filter((q) => q.part[0] === g).length;
  assert.deepEqual([n('D'), n('M'), n('A')], [12, 4, 4]);
});

test('positionnement : 30 questions pondérées, notions variées, série examen privilégiée', async () => {
  const { positionSet, POSITION_PLAN, conceptFor: cf } = await import('../src/examen/engine.js');
  const set = positionSet();
  assert.equal(set.length, 30);
  for (const [part, n] of Object.entries(POSITION_PLAN)) assert.equal(set.filter((q) => q.part === part).length, n, part);
  // Série « niveau examen 2025 » (D, M) et banque par axes d'examen (A).
  assert.ok(set.filter((q) => q.set === 1 || q.set === 4).length >= 20, 'majorité de questions de niveau examen');
  for (const part of Object.keys(POSITION_PLAN)) {
    const qs = set.filter((q) => q.part === part); const ids = qs.map((q) => cf(q).id);
    assert.ok(new Set(ids).size >= Math.min(qs.length, 2) || qs.length === 1, 'notions distinctes : ' + part);
  }
});

test('positionnement : bilan, bandes de maîtrise, parcours et lacunes', async () => {
  const { positionSet, analyzePosition, createExamStore: ces } = await import('../src/examen/engine.js');
  const set = positionSet();
  // Tout juste sauf la didactique D4 (prioritaire) et une question de M2 « je ne sais pas ».
  const answers = set.map((q) => (q.part === 'D4' ? (q.answer + 1) % 5 : q.answer));
  const iM2 = set.findIndex((q) => q.part === 'M2'); answers[iM2] = null;
  const r = analyzePosition(set, answers);
  assert.equal(r.total, 30);
  assert.equal(r.ok, 26);
  assert.equal(r.unknown, 1);
  assert.equal(r.parts.D4.band, 'low');
  assert.equal(r.parts.M2.band, 'mid');
  assert.equal(r.parts.D1.band, 'ok');
  assert.deepEqual(r.priorities, ['D4']);
  assert.equal(r.path[0], 'D4');
  assert.ok(r.path.includes('M2') && !r.path.includes('D1'));
  assert.ok(r.gaps.length >= 2 && r.gaps.every((g) => g.why && g.src));
  const st = ces(memory(), 'pos');
  st.positionDone(r, r.missed);
  assert.equal(st.lastPosition.score, r.score);
  assert.equal(st.state.review.length, r.missed.length);
  assert.ok(st.state.badges.positioned);
});

test('exemples : chaque notion et chaque carte de leçon a son exemple concret', async () => {
  const { CONCEPTS_FR } = await import('../src/examen/data/concepts-fr.js');
  const { CONCEPTS_AR } = await import('../src/examen/data/concepts-ar.js');
  const { EXAMPLES_FR } = await import('../src/examen/data/examples-fr.js');
  const { EXAMPLES_AR } = await import('../src/examen/data/examples-ar.js');
  const { LESSON_EXAMPLES } = await import('../src/examen/data/lesson-examples.js');
  const { exampleFor } = await import('../src/examen/engine.js');
  for (const c of CONCEPTS_FR) assert.ok(EXAMPLES_FR[c.id]?.length > 30, 'exemple FR : ' + c.id);
  for (const c of CONCEPTS_AR) assert.ok(EXAMPLES_AR[c.id]?.length > 30, 'exemple AR : ' + c.id);
  for (const p of PARTS) assert.equal(LESSON_EXAMPLES[p.id]?.length, p.lesson.length, 'exemples de leçon : ' + p.id);
  // Situations professionnelles (groupe S) : la justification propre à chaque question remplace l'exemple générique.
  // Il en va de même pour la banque par axes d'examen (série 4), dont chaque question a sa justification et son axe.
  for (const q of QUESTIONS) assert.ok(PARTS.find((p) => p.id === q.part).group === 'S' || q.set === 4 || q.set === 5 ? !exampleFor(q) : exampleFor(q), q.id);
  const q = QUESTIONS[0];
  assert.ok(correctFeedback(q).ex && wrongFeedback(q, (q.answer + 1) % 5, 2).ex);
  assert.equal(wrongFeedback(q, (q.answer + 1) % 5, 1).ex, undefined, 'pas d’exemple au 1er essai faux (il pourrait orienter la réponse)');
});

test('traduction arabe : chaque texte français du module a sa traduction', async () => {
  const { trAr } = await import('../src/examen/i18n.js');
  const { CONCEPTS_FR } = await import('../src/examen/data/concepts-fr.js');
  const { EXAMPLES_FR } = await import('../src/examen/data/examples-fr.js');
  const fr = QUESTIONS.filter((q) => q.lang === 'fr');
  // Même règle que scripts/tr-ar-extract.mjs : un texte sans lettres (« 1001 », « $B$1 ») n'a pas à être traduit.
  const hasWords = (s) => /[a-zA-Zéèà]{2}/.test(s);
  assert.ok(fr.length > 400);
  for (const q of fr) {
    assert.ok(trAr(q.q), 'énoncé : ' + q.id);
    // Les options sans mots (« 22 h », « a == b », « 199, 200 ») n'ont pas besoin de traduction.
    q.options.forEach((o, i) => assert.ok(!/[a-zA-Zéèà]{2}/.test(o) || trAr(o), `option ${i} : ${q.id}`));
  }
  for (const p of PARTS.filter((x) => x.lang === 'fr')) for (const c of p.lesson) {
    for (const s of [c.t, c.p, c.fact.t, c.check.q, c.check.why, ...c.check.o]) assert.ok(!/[a-zA-Zéèà]{2}/.test(s) || trAr(s), `leçon ${p.id} : ${s.slice(0, 40)}`);
  }
  for (const c of CONCEPTS_FR) assert.ok(trAr(c.hint) && trAr(c.why), 'notion : ' + c.id);
  for (const [k, v] of Object.entries(EXAMPLES_FR)) assert.ok(trAr(v), 'exemple : ' + k);
  // Le feedback et l'indice d'une question française portent leur version arabe.
  const q = fr[0];
  const ok = correctFeedback(q); assert.ok(ok.titleAr && ok.bodyAr.length && ok.exAr);
  const ko = wrongFeedback(q, (q.answer + 1) % 5, 2); assert.ok(ko.bodyAr[0].startsWith('الجواب الصحيح'));
  assert.ok(hintFor(q).textAr);
  assert.equal(correctFeedback(QUESTIONS.find((x) => x.lang === 'ar')).bodyAr, undefined, 'pas de traduction pour une question déjà en arabe');
});

test('traduction arabe de l’interface : rangs, badges, niveaux et textes avec nombres', async () => {
  globalThis.document ??= undefined;
  const { uiAr } = await import('../src/examen/tr-ui.js');
  const { RANKS, BADGES, LEVELS_POS, MASTERY_BANDS } = await import('../src/examen/engine.js');
  for (const r of RANKS) assert.ok(uiAr(r.fr), 'rang : ' + r.fr);
  for (const b of BADGES.filter((x) => !/[؀-ۿ]/.test(x.t))) assert.ok(uiAr(b.t) && uiAr(b.d), 'badge : ' + b.id);
  for (const l of LEVELS_POS) assert.ok(uiAr(l.fr) && uiAr(l.text), 'niveau : ' + l.fr);
  for (const m of MASTERY_BANDS) assert.ok(uiAr(m.fr), 'bande : ' + m.fr);
  for (const s of ['Vérifier', 'Continuer', '💡 Indice', '100 XP avant « Stagiaire »', '📖 · 0/11 niveaux · ⭐ 0/33', 'Leçon · Planifier',
    '4.7/20 · Débutant', '10 partie(s) prioritaire(s) · voir le bilan', 'Niveau 3', '8 questions', '6 cartes animées · +50 XP', 'Annales 2',
    '−3 XP sur cette question', 'Correction des 30 questions', 'Revoir les 23 questions ratées', 'Commencer le parcours : Planifier']) {
    assert.ok(uiAr(s), 'interface : ' + s);
  }
  assert.equal(uiAr('Texte inconnu du dictionnaire'), '');
  assert.equal(uiAr('12/20'), '', 'pas de traduction pour un texte sans mots');
});

test('ordre aléatoire : propositions mélangées, bonne réponse conservée, « aucune » en dernier', async () => {
  const { shuffled, shuffleArr } = await import('../src/examen/engine.js');
  let seed = 7; const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let moved = 0;
  for (const q of QUESTIONS) {
    const s = shuffled(q, rng);
    assert.equal(s.id, q.id);
    assert.equal(s.options[s.answer], q.options[q.answer], 'bonne réponse : ' + q.id);
    assert.deepEqual([...s.options].sort(), [...q.options].sort(), 'mêmes propositions : ' + q.id);
    const none = q.options.findIndex((o) => /^aucune de ces|^لا شيء مما سبق/i.test(o));
    if (none >= 0) assert.match(s.options[s.options.length - 1], /^aucune de ces|^لا شيء مما سبق/i, '« aucune » en dernier : ' + q.id);
    if (q.type === 'vf') assert.deepEqual(s.options, q.options, 'vrai/faux inchangé');
    if (s.options.join() !== q.options.join()) moved++;
    // Le feedback et l'indice s'appuient sur la version mélangée : la lettre annoncée est la bonne.
    const fb = wrongFeedback(s, (s.answer + 1) % s.options.length, 2);
    assert.ok(fb.body[0].includes(s.options[s.answer]));
  }
  assert.ok(moved > QUESTIONS.length * 0.8, 'la plupart des questions changent d’ordre');
  const a = [1, 2, 3, 4, 5, 6, 7, 8];
  assert.deepEqual(shuffleArr(a, rng).sort(), a);
});

test('doublons : aucune question n’est reprise avec le même énoncé et la même bonne réponse', async () => {
  const { normFr, normAr } = await import('../src/examen/engine.js');
  const n = (q, s) => (q.lang === 'ar' ? normAr(s) : normFr(s)).replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const seen = new Map();
  for (const q of QUESTIONS) {
    const key = q.lang + '|' + n(q, q.q) + '|' + n(q, q.options[q.answer]);
    assert.ok(!seen.has(key) || /aucune de ces|لا شيء مما سبق/i.test(q.options[q.answer]), `doublon : ${q.id} = ${seen.get(key)}`);
    seen.set(key, q.id);
  }
  // Chaque question appartient à un seul niveau.
  const where = new Map();
  for (const p of PARTS) levelsOf(p.id).forEach((lv, k) => lv.forEach((q) => { assert.ok(!where.has(q.id), 'niveau en double : ' + q.id); where.set(q.id, k); }));
});

test('niveaux : ordre aléatoire dans le niveau, les questions pas encore vues passent d’abord', () => {
  const st = createExamStore(memory(), 'ordre');
  const part = PARTS[0].id; const qs = levelsOf(part)[0];
  const first = st.levelOrder(part, 0, qs);
  assert.deepEqual([...first.map((q) => q.id)].sort(), qs.map((q) => q.id).sort(), 'mêmes questions, celles du niveau');
  // On quitte après trois questions : au retour, les autres passent en premier.
  first.slice(0, 3).forEach((q) => st.markShown(part, 0, q.id, qs.length));
  const again = st.levelOrder(part, 0, qs);
  const seen = new Set(first.slice(0, 3).map((q) => q.id));
  assert.ok(again.slice(0, qs.length - 3).every((q) => !seen.has(q.id)), 'les questions manquantes d’abord');
  assert.ok(again.slice(qs.length - 3).every((q) => seen.has(q.id)));
  // Dès que tout a été affiché, un nouveau cycle commence : les questions vues ensuite y comptent déjà.
  again.forEach((q) => st.markShown(part, 0, q.id, qs.length));
  assert.deepEqual(st.levelShown(part, 0).sort(), again.slice(qs.length - 3).map((q) => q.id).sort());
  // L'ordre change d'une fois à l'autre.
  const orders = new Set(Array.from({ length: 12 }, () => st.levelOrder(part, 0, qs).map((q) => q.id).join()));
  assert.ok(orders.size > 1, 'ordre aléatoire');
});

test('progression : dans chaque partie, la difficulté croît du niveau 1 au dernier', async () => {
  const { difficultyOf } = await import('../src/examen/engine.js');
  const mean = (qs) => qs.reduce((a, q) => a + difficultyOf(q), 0) / qs.length;
  for (const p of PARTS) {
    const lv = levelsOf(p.id);
    // Banque d’entraînement, puis annales année par année.
    const years = [...new Set(lv.filter((qs) => isAnnales(qs[0])).map((qs) => qs[0].year))];
    for (const track of [lv.filter((qs) => !isAnnales(qs[0]) && !qs[0].pred), lv.filter((qs) => qs[0].pred), ...years.map((y) => lv.filter((qs) => isAnnales(qs[0]) && qs[0].year === y))]) {
      for (let k = 1; k < track.length; k++) assert.ok(mean(track[k]) >= mean(track[k - 1]), `${p.id} : niveau ${k + 1} plus facile que le niveau ${k}`);
    }
  }
});

test('propositions : dans la banque d’entraînement, la bonne réponse ne se devine pas à sa longueur', () => {
  const none = /^aucune de ces|^لا شيء مما سبق|^جميع الاختيارات المقترحة/i;
  for (const q of QUESTIONS.filter((x) => x.type === 'qcm' && !isAnnales(x))) {
    const good = q.options[q.answer]; if (none.test(good)) continue;
    const others = q.options.filter((o, i) => i !== q.answer && !none.test(o));
    const avg = others.reduce((a, o) => a + o.length, 0) / others.length;
    assert.ok(!(good.length >= 2 * avg && good.length > Math.max(...others.map((o) => o.length)) * 1.4), 'propositions trop faciles : ' + q.id);
  }
});

test('Didactique D1-D4 : chaque question renvoie à une fiche de notion traduite et à une carte de la leçon ciblée', async () => {
  const { questionsOf, hintFor } = await import('../src/examen/engine.js');
  const { trAr } = await import('../src/examen/i18n.js');
  const { NOTIONS_FR } = await import('../src/examen/data/notions-fr.js');
  for (const q of ['D1', 'D2', 'D3', 'D4'].flatMap((p) => questionsOf(p))) {
    const n = hintFor(q).notion;
    assert.ok(n, 'fiche de notion : ' + q.id);
    assert.ok(n.def && n.traits.length >= 3, 'définition et caractéristiques : ' + q.id);
    assert.ok(n.card, 'carte de leçon : ' + q.id);
  }
  for (const [id, n] of Object.entries(NOTIONS_FR)) for (const s of [n.def, ...n.traits]) assert.ok(trAr(s), `traduction notion ${id} : ${s.slice(0, 40)}`);
});

test('examen : chaque question a un feedback rédigé pour la bonne réponse et pour chaque option fausse', async () => {
  const { coachWrong } = await import('../src/examen/engine.js');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[«»"’'.:,;!?()]/g, '').replace(/\s+/g, ' ').trim();
  for (const q of QUESTIONS) {
    const ok = correctFeedback(q);
    assert.ok(ok.body.length || ok.key, 'bonne réponse sans feedback : ' + q.id);
    if (q.set !== 2) assert.equal(q.fbw?.length, q.options.length, 'un message par option : ' + q.id);
    for (let i = 0; i < q.options.length; i++) {
      if (i === q.answer) continue;
      const m = coachWrong(q, i);
      assert.ok(m, `option fausse sans message : ${q.id} #${i}`);
      // Le message du premier essai ne doit pas révéler la bonne réponse mot pour mot.
      const right = norm(q.options[q.answer]);
      if (right.length > 14 && !/^aucune|^لا شيء/.test(right)) assert.ok(!norm(m).includes(right), `message qui révèle la réponse : ${q.id} #${i}`);
    }
  }
});

test('دراسة وضعيات مهنية : annales 2022-2025 du qualifiant, chacune avec son année, ses indices et ses feedbacks', () => {
  const sit = QUESTIONS.filter((q) => / · تأهيلي$/.test(q.exam || ''));
  assert.equal(sit.length, 86);
  for (const y of [2022, 2023, 2024, 2025]) assert.ok(sit.some((q) => q.year === y), 'session ' + y);
  // Les 60 QCM du livret 2025, chacun une seule fois.
  const n25 = sit.filter((q) => q.year === 2025).map((q) => +q.exam.match(/Q(\d+)/)[1]);
  assert.deepEqual([...n25].sort((a, b) => a - b), Array.from({ length: 60 }, (_, i) => i + 1));
  for (const q of sit) {
    assert.ok(!q.contest && isAnnales(q) && q.lang === 'ar' && q.type === 'qcm' && q.options.length === 5, q.id);
    assert.ok(/^20(22|23|24|25) · (Q\d+ · وضعيات|notion de Q\d) · تأهيلي$/.test(q.exam), q.id + ' ' + q.exam);
    assert.ok(q.coach.h.length === 2 && q.coach.k && q.just, q.id);
    q.options.forEach((_, i) => { if (i !== q.answer) assert.ok(q.coach.w[i], `feedback manquant : ${q.id} #${i}`); });
    // Comme dans le sujet, « جميع الاختيارات المقترحة أعلاه خاطئة » reste la 5e option après mélange.
    assert.equal(shuffled(q).options[4], q.options[4], 'E en dernier : ' + q.id);
  }
  // Groupe S : cinq parties en arabe, chacune avec des annales.
  const S = PARTS.filter((p) => p.group === 'S');
  assert.deepEqual(S.map((p) => p.id), ['S1', 'S2', 'S3', 'S4', 'S5']);
  for (const p of S) { assert.equal(p.lang, 'ar'); assert.ok(annalesStart(p.id) >= 0, p.id); }
  // Les parties existantes nourries par les sujets portent la mention dans leur titre.
  for (const id of ['A3', 'A4', 'A6']) assert.ok(PARTS.find((p) => p.id === id).title.endsWith('· وضعيات مهنية'), id);
});

// ---------- Examen blanc au format officiel 2026 (note 115x26) et situations du test 1 ----------
import { EXAM_2026, isEliminated, T1_SIZE, t1Weight, test1QcmSet, test2Set, scoreQcm, scoreSituation } from '../src/examen/engine.js';
import { SITUATIONS_INFO, situationPoints } from '../src/examen/data/situations-info.js';

test('examen 2026 : deux tests de 3 h, note éliminatoire sous 5/20', () => {
  assert.equal(EXAM_2026.date, '2026-12-19');
  assert.deepEqual([EXAM_2026.tests.t1.minutes, EXAM_2026.tests.t2.minutes], [180, 180]);
  assert.equal(isEliminated(4.75), true);
  assert.equal(isEliminated(5), false);
});

test('examen 2026 : test 1 en 60 QCM de situations, barème 1 / 1,25 / 1,5 (80 points)', () => {
  const set = test1QcmSet();
  assert.equal(set.length, T1_SIZE);
  assert.ok(set.every((q) => q.part[0] === 'S' && q.type === 'qcm' && q.options.length === 5));
  assert.equal(new Set(set.map((q) => q.id)).size, T1_SIZE);
  assert.equal(set.reduce((t, _, i) => t + t1Weight(i), 0), 80);
  assert.equal(scoreQcm(set, set.map((q) => q.answer), t1Weight), 20);
  // Seules les dix premières (1 point) justes : 10/80 → 2,5/20.
  assert.equal(scoreQcm(set, set.map((q, i) => (i < 10 ? q.answer : -1)), t1Weight), 2.5);
});

test('examen 2026 : test 2 conforme à la spécification (20 % sciences de l’éducation, 80 % didactique)', () => {
  const set = test2Set();
  assert.equal(set.length, 70);
  assert.equal(new Set(set.map((q) => q.id)).size, 70);
  assert.ok(set.slice(0, 14).every((q) => q.part[0] === 'A'));
  const n = (f) => set.filter(f).length;
  assert.deepEqual([n((q) => q.part === 'A1'), n((q) => q.part === 'A2'), n((q) => q.part === 'A7')], [6, 5, 3]);
  // Axes de didactique à 25 % chacun : D1 (avec le curriculum, M) = D2 = D3 = D4 = 14.
  assert.deepEqual([n((q) => q.part === 'D1' || q.part[0] === 'M'), n((q) => q.part === 'D2'), n((q) => q.part === 'D3'), n((q) => q.part === 'D4')], [14, 14, 14, 14]);
});

test('situations du test 1 : cadre complet, 20 points, grilles cohérentes', () => {
  assert.ok(SITUATIONS_INFO.length >= 4);
  for (const s of SITUATIONS_INFO) {
    assert.deepEqual(s.blocks.map((b) => b.k), ['class', 'equip', 'learners', 'problem'], s.id);
    assert.equal(situationPoints(s), 20, s.id);
    assert.ok(s.questions.some((q) => q.type === 'open') && s.questions.some((q) => q.type === 'qcm'), s.id);
    for (const q of s.questions) {
      if (q.type === 'qcm') { assert.equal(q.o.length, 5, s.id); assert.ok(q.a >= 0 && q.a < 4 && q.why, s.id); }
      else { assert.ok(q.model.length >= 2, s.id); assert.ok(Math.abs(q.grid.reduce((t, [, p]) => t + p, 0) - q.pts) < 1e-9, `${s.id} : ${q.q}`); }
    }
    const full = s.questions.map((q) => (q.type === 'qcm' ? { choice: q.a } : { checked: q.grid.map((_, k) => k) }));
    assert.equal(scoreSituation(s, full), 20, s.id);
    assert.equal(scoreSituation(s, s.questions.map(() => ({}))), 0, s.id);
  }
});

test('situations : note, meilleure note et brouillon enregistrés', () => {
  const mem = new Map(); const ls = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const st = createExamStore(ls, 'sit-test');
  st.situationDraft('sit-tp', { answers: [{ text: 'brouillon' }] });
  assert.equal(st.getSituationDraft('sit-tp').answers[0].text, 'brouillon');
  st.situationDone('sit-tp', 12); st.situationDone('sit-tp', 9);
  assert.deepEqual([st.state.sit['sit-tp'].score, st.state.sit['sit-tp'].best], [9, 12]);
  st.situationDraft('sit-tp', null);
  assert.equal(st.getSituationDraft('sit-tp'), null);
  st.blancDone(4.5, 't1r');
  assert.equal(st.state.blanc[0].kind, 't1r');
});

// ---------- Sous-plateforme « Spécification 2026 » ----------
import { SPEC, SPEC_SUBS, SPEC_SIZE, specIndex, specExamSet, specOf, ficheOf, subById } from '../src/examen/spec.js';
import { SPEC_EXTRA_Q } from '../src/examen/data/spec-2026.js';

test('spécification 2026 : 2 composantes 20/80, 7 domaines, 26 sous-domaines', () => {
  assert.deepEqual(SPEC.map((c) => c.weight), [20, 80]);
  assert.deepEqual(SPEC[0].domains.map((d) => d.weight), [40, 40, 20]);
  assert.deepEqual(SPEC[1].domains.map((d) => d.weight), [25, 25, 25, 25]);
  assert.equal(SPEC_SUBS.length, 26);
  assert.deepEqual(SPEC[1].domains.map((d) => d.subs.length), [4, 5, 4, 3]);
});

test('spécification 2026 : chaque sous-domaine a une fiche et au moins 12 questions', () => {
  const idx = specIndex();
  for (const s of SPEC_SUBS) {
    assert.ok(ficheOf(s.id).length >= 1, 'fiche : ' + s.id);
    assert.ok(idx[s.id].length >= 12, `${s.id} : ${idx[s.id].length} questions`);
    assert.ok(idx[s.id].every((q) => q.lang === s.lang), 'langue : ' + s.id);
  }
});

test('spécification 2026 : questions rédigées complètes (5 options, feedback, indices, source)', () => {
  assert.equal(new Set(SPEC_EXTRA_Q.map((q) => q.id)).size, SPEC_EXTRA_Q.length);
  for (const q of SPEC_EXTRA_Q) {
    assert.ok(subById(q.spec), q.id);
    assert.equal(q.options.length, 5, q.id);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.answer >= 0 && q.answer < 5, q.id);
    assert.ok(q.just && q.src && q.coach.h.length >= 2 && q.coach.k, q.id);
    q.options.forEach((_, i) => { if (i !== q.answer) assert.ok(q.coach.w[i], `${q.id} feedback option ${i}`); });
    assert.ok(wrongFeedback(q, (q.answer + 1) % 5, 2).reveal, q.id);
  }
});

test('spécification 2026 : examen blanc de 70 QCM aux poids officiels, tous les sous-domaines', () => {
  const set = specExamSet();
  assert.equal(set.length, SPEC_SIZE);
  assert.equal(new Set(set.map((q) => q.id)).size, set.length);
  const dom = {}; set.forEach((q) => { const d = subById(specOf(q)).domain; dom[d] = (dom[d] || 0) + 1; });
  assert.deepEqual(dom, { PSY: 6, SOC: 5, EVA: 3, AX1: 14, AX2: 14, AX3: 14, AX4: 14 });
  assert.equal(new Set(set.map(specOf)).size, 26);
});

test('spécification 2026 : progression par question au premier essai', () => {
  const st = createExamStore(memory(), 'spec');
  st.specMark('SPEC-E2-1', false); st.specMark('SPEC-E2-1', true); st.specMark('SPEC-E2-2', true);
  assert.deepEqual(st.state.spec, { 'SPEC-E2-1': 1, 'SPEC-E2-2': 1 });
  st.specExamDone(12.5, { PSY: [4, 6] });
  assert.equal(st.state.specExam[0].score, 12.5);
});

import { conceptsOf } from '../src/examen/spec.js';
test('spécification 2026 : concepts des auteurs dans chaque sous-domaine (définition + exemple)', () => {
  for (const s of SPEC_SUBS) {
    const list = conceptsOf(s.id);
    assert.ok(list.length >= 3, 'auteurs : ' + s.id);
    for (const a of list) for (const it of a.items) assert.ok(a.who && it.c && it.d.length > 20 && it.ex.length > 15, `${s.id} · ${it.c}`);
  }
  const bandura = conceptsOf('P1').find((a) => a.who.includes('باندورا'));
  assert.ok(bandura.items.some((it) => it.c.includes('الفاعلية الذاتية')));
});

// ---------- Parcours prédictif et examens générés (bas de chaque partie) ----------
test('parcours prédictif : en bas de chaque partie, axes probables tirés des annales et examen généré', async () => {
  const { NOTES_GLOBAL } = await import('../src/examen/notes.js');
  assert.deepEqual(Object.keys(NOTES_GLOBAL), ['REF']);
  for (const p of PARTS) {
    const lv = levelsOf(p.id); const p0 = predStart(p.id);
    assert.ok(p0 > 0 && lv.slice(p0).flat().every(isPred) && lv.slice(0, p0).flat().every((q) => !isPred(q)), p.id);
    const fc = forecastOf(p.id);
    assert.ok(fc.length >= 3 && fc.every((f) => f.title && f.years.length && f.years.every((y) => y >= 2021 && y <= 2025)), p.id);
    assert.ok(fc.every((f, i) => i === 0 || fc[i - 1].score >= f.score), 'axes rangés par probabilité : ' + p.id);
    const g = generatedExam(p.id);
    assert.equal(g.length, GEN_SIZE, p.id);
    assert.equal(new Set(g.map((q) => q.id)).size, GEN_SIZE, p.id);
    assert.ok(g.every((q) => q.part === p.id) && g.some(isPred), p.id);
  }
  const draws = new Set(Array.from({ length: 6 }, () => generatedExam('D1').map((q) => q.id).sort().join()));
  assert.ok(draws.size > 1, 'un nouvel examen à chaque fois');
});

test('عجلة الرواد : 7 domaines, chaque pionnier complet (افهم، احفظ، مثال, schéma) et cité dans la plateforme', async () => {
  const { DOMAINS, PIONEERS } = await import('../src/examen/data/rouad.js');
  const { mentionsOf } = await import('../src/examen/roue.js');
  assert.equal(DOMAINS.length, 7);
  assert.ok(PIONEERS.length >= 50);
  assert.equal(new Set(PIONEERS.map((p) => p.id)).size, PIONEERS.length);
  for (const d of DOMAINS) assert.ok(d.short && d.icon && PIONEERS.some((p) => p.dom === d.id), d.id);
  for (const p of PIONEERS) {
    assert.ok(DOMAINS.some((d) => d.id === p.dom) && p.u && p.ex && p.key && p.m.length >= 2 && p.al.length, p.id);
    assert.ok(['seq', 'set'].includes(p.st.t) && p.st.items.length >= 2, p.id);
  }
  assert.ok(PIONEERS.filter((p) => mentionsOf(p).length).length >= 45);
});
