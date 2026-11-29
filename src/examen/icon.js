import { h } from '../utils/dom.js';
import { EXAMEN_ICONS } from './data/examen-icons.js';

export const examCardId = (part, index) => `card-${part}-${String(index + 1).padStart(2, '0')}`;

export function examIcon(id, emoji, { size = 48, alt = '', scene = false } = {}) {
  const src = EXAMEN_ICONS[id];
  if (!src) return emoji;
  return h('img', {
    class: scene ? 'ex-illustration ex-illustration-scene' : 'ex-illustration',
    src, loading: 'lazy', decoding: 'async', width: size, height: size, alt,
  });
}
