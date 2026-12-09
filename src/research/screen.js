import { h, downloadText } from '../utils/dom.js';
import { diagnostic } from './diagnostic.js';
import { researchPrompt } from './prompt.js';
import { pythonResearch } from './python.js';

const storageKey = 'infoplay.research.diagnostic.v1';
let unlocked = false;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      return saved.slice(0, diagnostic.length).filter((item) =>
        typeof item?.answer === 'string' && item.answer.trim() && [0, 1, 2].includes(item.score));
    }
  } catch { /* Le parcours reste accessible sans stockage. */ }
  return [];
}

export function researchScreen() {
  if (unlocked) return researchContent();
  const input = h('input', { id: 'research-pin', type: 'password', inputmode: 'numeric', maxlength: 4, required: true });
  const status = h('p', { role: 'status' });
  const screen = h('main', { id: 'main', class: 'research-page' },
    h('a', { href: '#/accueil' }, '← Accueil InfoPlay'),
    h('h1', { tabindex: '-1' }, 'Research'),
    h('form', { class: 'research-panel', onsubmit: (event) => {
      event.preventDefault();
      if (input.value !== '9090') {
        status.textContent = 'Code incorrect.';
        input.select();
        return;
      }
      unlocked = true;
      const content = researchContent();
      screen.replaceWith(content);
      content.querySelector('h1').focus();
    } },
    h('label', { for: input.id }, 'Code d’accès'),
    h('div', { class: 'research-actions' }, input, h('button', { class: 'btn primary', type: 'submit' }, 'Ouvrir')),
    status)
  );
  return screen;
}

function researchContent() {
  const progress = loadProgress();
  const stage = h('section', { class: 'research-panel', lang: 'ar', dir: 'rtl', 'aria-label': 'التشخيص والدرس الأول' });
  const status = h('p', { role: 'status' });
  const handoff = h('textarea', { id: 'research-handoff', rows: 8, readonly: true, dir: 'auto' });
  const parts = researchPrompt.split(/^## /m).slice(1);

  function updateHandoff() {
    const record = progress.map(({ score }, index) => `${index + 1}. ${diagnostic[index][0]} — ${score}/2`);
    const resume = progress.length === diagnostic.length
      ? 'Diagnostic local terminé. Utilise cette autoévaluation pour adapter le programme et commence le cours 1. Demande de préciser les réponses si nécessaire.'
      : `Diagnostic local : ${progress.length}/10. Reprends à la question ${progress.length + 1}, une question à la fois.`;
    handoff.value = [researchPrompt, '## Continuer — progression locale', resume, ...record].join('\n\n');
  }

  function showStage(focus = false) {
    const step = progress.length;
    if (step === diagnostic.length) {
      const total = progress.reduce((sum, item) => sum + item.score, 0);
      const topics = (mastered) => diagnostic.filter((_, i) => (progress[i].score === 2) === mastered).map(([topic]) => topic).join('، ') || '—';
      stage.replaceChildren(
        h('h2', { tabindex: '-1' }, 'نتيجة التشخيص'),
        h('p', null, `التقييم الذاتي: ${total} / 20`),
        h('p', null, 'نقاط القوة: ', topics(true)),
        h('p', null, 'أولويات التعلّم: ', topics(false)),
        h('h3', null, 'الدرس 1 · Introduction à la recherche scientifique en informatique et intelligence artificielle'),
        h('p', null, 'الهدف: التمييز بين المشكل العملي (Problème pratique)، والإشكالية العلمية (Research Problem)، والمساهمة العلمية (Scientific Contribution).'),
        h('p', null, 'في الدكتوراه تحتاج إلى تبرير المعرفة الجديدة التي تضيفها. مثلاً، بناء لعبة جادة لتعليم الخوارزميات عمل هندسي. دراسة أثر التلميحات التكيفية على نقل التعلم، عبر مقارنة موثقة، يمكن أن تقدم مساهمة علمية.'),
        h('details', null, h('summary', null, 'تمرين تطبيقي'), h('p', null, 'اكتب فقرة عن مشروعك تحدد المشكلة التي يواجهها المتعلم، وما الذي تجهله الأدبيات عنها، وما الدليل الذي يمكن جمعه. تابع في المحادثة للحصول على تقييم للفقرة قبل المفهوم التالي.')),
        h('p', null, h('a', { href: 'https://www.prisma-statement.org/prisma-2020', target: '_blank', rel: 'noopener noreferrer' }, 'PRISMA 2020 — مرجع للإبلاغ عن المراجعات المنهجية'))
      );
    } else {
      const [topic, question, model] = diagnostic[step];
      const answer = h('textarea', { id: 'research-answer', rows: 4, maxlength: 4000, dir: 'auto' });
      const feedback = h('div', { hidden: true });
      const check = h('button', { type: 'button', class: 'btn primary', onclick: () => {
        if (!answer.value.trim()) {
          status.textContent = 'اكتب إجابتك أولاً.';
          answer.focus();
          return;
        }
        status.textContent = '';
        answer.readOnly = true;
        check.hidden = true;
        feedback.hidden = false;
        feedback.querySelector('h3').focus();
      } }, 'عرض التصحيح');
      feedback.append(
        h('h3', { tabindex: '-1' }, 'إجابة نموذجية · ', topic),
        h('p', null, model),
        h('p', null, 'قارن إجابتك بالنموذج وقيّم عناصرها الأساسية.'),
        h('div', { class: 'research-actions', role: 'group', 'aria-label': 'التقييم الذاتي' },
          ...['0 · أحتاج إلى مراجعة', '1 · فهم جزئي', '2 · فهمت المفهوم'].map((label, score) =>
            h('button', { type: 'button', class: 'btn', onclick: () => {
              progress.push({ answer: answer.value.trim(), score });
              try {
                localStorage.setItem(storageKey, JSON.stringify(progress));
              } catch {
                status.textContent = 'تعذر حفظ التقدم في هذا المتصفح. يمكنك تنزيل البرومبت مع ملخص التقدم.';
              }
              updateHandoff();
              showStage(true);
            } }, label)))
      );
      stage.replaceChildren(
        h('h2', { tabindex: '-1' }, `التشخيص · السؤال ${step + 1} من ${diagnostic.length}`),
        h('label', { for: answer.id }, question), answer, check, feedback
      );
    }
    if (focus) stage.querySelector('h2').focus();
  }

  updateHandoff();
  showStage();
  return h('main', { id: 'main', class: 'container research-page' },
    h('a', { href: '#/accueil' }, '← Accueil InfoPlay'),
    h('h1', { tabindex: '-1' }, 'Research'),
    h('p', null, 'Doctorat en informatique et IA · Méthodologie, analyse d’articles et revue systématique'),
    h('button', { class: 'btn', type: 'button', onclick: (event) => {
      unlocked = false;
      const gate = researchScreen();
      event.currentTarget.closest('main').replaceWith(gate);
      gate.querySelector('#research-pin').focus();
    } }, 'Verrouiller Research'),
    stage, status,
    pythonResearch(),
    h('section', { class: 'research-panel', 'aria-labelledby': 'research-program' },
      h('h2', { id: 'research-program' }, 'Programme et méthodes'),
      ...parts.map((part) => {
        const [title, ...body] = part.trim().split('\n');
        return h('details', null, h('summary', null, title),
          h('div', { class: 'research-outline' }, ...body.filter((line) => line.trim()).map((line) =>
            h('p', { dir: 'auto' }, line.replaceAll('**', '')))));
      })
    ),
    h('section', { class: 'research-panel', 'aria-labelledby': 'research-continue' },
      h('h2', { id: 'research-continue' }, 'Continuer dans une conversation IA'),
      h('p', null, 'Collez le prompt avec le bilan local dans votre assistant IA pour obtenir des corrections personnalisées, analyser un PDF ou un DOI et avancer étape par étape dans votre SLR. Le bilan inclut les thèmes et les scores, et les réponses restent dans ce navigateur.'),
      h('label', { for: handoff.id }, 'Prompt complet et progression'),
      handoff,
      h('div', { class: 'research-actions' },
        h('button', { type: 'button', class: 'btn primary', onclick: async () => {
          try {
            await navigator.clipboard.writeText(handoff.value);
            status.textContent = 'Prompt copié.';
          } catch {
            handoff.focus();
            handoff.select();
            status.textContent = 'Le texte est sélectionné. Copiez-le avec Ctrl+C ou via le menu de votre appareil.';
          }
        } }, 'Copier le prompt'),
        h('button', { type: 'button', class: 'btn', onclick: () =>
          downloadText('assistant-recherche.md', handoff.value, 'text/markdown') }, 'Télécharger le prompt')
      )
    )
  );
}
