import { h } from '../utils/dom.js';
import { EXAMEN_ICONS } from './data/examen-icons.js';

export const examCardId = (part, index) => `card-${part}-${String(index + 1).padStart(2, '0')}`;
/** Illustration d'une carte de leçon : sa clé `img` si elle en a une ('' = pas d'image), sinon sa position.
 *  La clé fixe garde chaque image sur sa carte quand on insère ou réordonne des cartes. */
export const examCardImg = (part, index) => {
  const card = part.lesson[index];
  return card && 'img' in card ? card.img : examCardId(part.id, index);
};

export function examIcon(id, emoji, { size = 48, alt = '', scene = false } = {}) {
  const src = id ? EXAMEN_ICONS[id] : null;
  if (!src) return emoji;
  return h('img', {
    class: scene ? 'ex-illustration ex-illustration-scene' : 'ex-illustration',
    src, loading: 'lazy', decoding: 'async', width: size, height: size, alt,
  });
}
