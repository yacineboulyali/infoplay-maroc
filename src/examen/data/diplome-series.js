import { QUESTIONS } from '../engine.js';
import { DIPLOME_EXERCISES } from './exercices-diplome.js';
import { corrections } from './diplome-corrections.js';

const original = new Map(QUESTIONS.map(q => [q.id, q]));

// Les brouillons du lecteur sont indexés par position. Garder le découpage et
// l'ordre de cette édition fixes, même si la banque historique est réordonnée.
function question([sourceId, answer, prompt, explanation], pts) {
  const base = original.get(sourceId);
  const adapted = answer != null;
  const binary = base.lang === 'ar' ? ['صحيح', 'خطأ'] : ['Vrai', 'Faux'];
  const o = adapted ? binary : base.options;
  const a = adapted ? answer : base.answer;
  const why = explanation ?? base.just;
  return {
    sourceId, type: 'qcm', pts, q: prompt ?? base.q, o, a,
    why: (base.lang === 'ar' ? 'الجواب المقترح: ' : 'Réponse proposée • ') + o[a] + ' — ' + why,
  };
}

function series(module) {
  const key = module.id.slice('sit-diplome-'.length);
  const entries = corrections[key];
  const ar = module.lang === 'ar';
  const count = Math.ceil(entries.length / 20);
  return Array.from({length: count}, (_, i) => {
    const start = Math.floor(i * entries.length / count);
    const rows = entries.slice(start, Math.floor((i + 1) * entries.length / count));
    // 80 quarts de point par série. Chaque poids diffère au plus de 0,25 point.
    const unit = Math.floor(80 / rows.length);
    const extra = 80 % rows.length;
    const weights = rows.map((_, j) => (unit + Number(j < extra)) / 4);
    const label = ar ? 'سلسلة ' : 'Série ';
    return {
      ...module,
      id: 'sit-q792-' + key + '-' + (i + 1),
      title: module.title + ' · ' + label + (i + 1) + '/' + count,
      blocks: [
        { k: 'class', t: module.title, p: module.level + ' · ' + label + (i + 1) + '/' + count },
        { k: 'problem', t: ar ? 'التعليمات' : 'Consigne',
          p: ar ? 'اختر جوابا واحدا لكل سؤال ثم تحقق من التعليل. هذه تمارين تدريبية وليست تصحيحا رسميا.'
            : 'Choisissez une réponse par question puis vérifiez le raisonnement. Les corrigés sont proposés par InfoPlay à titre d’entraînement.' },
        { k: 'learners', t: ar ? 'التنقيط' : 'Barème',
          p: [...new Set(weights)].map(w => weights.filter(v => v === w).length + ' × ' + w).join(' + ') + ' = 20' },
      ],
      questions: rows.map((row, j) => question(row, weights[j])),
    };
  });
}

export const DIPLOME_SERIES = DIPLOME_EXERCISES.flatMap(series);
