// Rattachement aux parties du parcours existant. Les identifiants de la banque
// historique restent réservés aux questions d'origine et à leurs révisions.
export const moduleOf = {
  plan: 'D1', gestion: 'D2', eval: 'D3', rem: 'D4',
  os: 'M1', ia: 'M1', office: 'M2', sql: 'M2',
  algo: 'M3', c: 'M3', objet: 'M3', ip: 'M4', web: 'M4',
  growth: 'A1', group: 'A2',
};

const hints = {
  D1: 'Compare la tâche demandée, le résultat attendu et les conditions de réussite.',
  D2: 'Repère ce que chaque élève fait réellement et les contraintes de la séance.',
  D3: 'Quelle preuve observable permet de juger la compétence visée ?',
  D4: 'Distingue le symptôme, sa cause possible et le moyen de vérifier le progrès.',
  M1: 'Distingue les données, le traitement effectué et le rôle de chaque composant.',
  M2: 'Essaie sur un petit tableau et observe les références et le résultat obtenu.',
  M3: 'Déroule les opérations sur un exemple puis cherche un cas limite.',
  M4: 'Distingue le réseau, le service demandé et le rôle de chaque équipement.',
  A1: 'حدّد ما تغير في تفكير المتعلم وما أنجزه بمفرده أو بمساعدة.',
  A2: 'ميّز بين سلوك الفرد والعلاقات داخل الجماعة وتأثير المؤسسة.',
};

export function moduleQuestion(topic, row, base) {
  const [sourceId, answer, prompt, explanation] = row;
  const part = moduleOf[topic];
  const adapted = answer != null;
  return {
    id: 'q792:' + sourceId, sourceId, part, num: base.num, lang: base.lang,
    type: adapted ? 'vf' : base.type,
    q: prompt ?? base.q,
    options: adapted ? (base.lang === 'ar' ? ['صحيح', 'خطأ'] : ['Vrai', 'Faux']) : base.options,
    answer: answer ?? base.answer,
    just: explanation ?? base.just,
    src: base.lang === 'ar' ? 'تمرين مقترح · InfoPlay' : 'Entraînement · InfoPlay',
    coach: { h: !adapted && !prompt && base.coach?.h?.length ? base.coach.h : [hints[part]] },
  };
}
