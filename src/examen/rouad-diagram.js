// Diagramme d’un pionnier (étapes en flèches ou composantes en étoile), en HTML. Utilisé par la roue des pionniers et par output/rouad.
export function diagram(p, color) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const st = p.st;
  if (st.t === 'seq') {
    const boxes = st.items.map(([tag, label], i) =>
      (i ? '<span class="dg-arrow" style="color:' + color + '">←</span>' : '') +
      '<div class="dg-box" style="border-color:' + color + '">' + (tag ? '<small style="background:' + color + '">' + esc(tag) + '</small>' : '') + '<b>' + esc(label) + '</b></div>').join('');
    return '<div class="dg"><div class="dg-h" style="color:' + color + '">' + esc(st.h) + '</div><div class="dg-seq">' + boxes + '</div></div>';
  }
  const n = st.items.length, W = 640, H = n > 6 ? 330 : 270, cx = W / 2, cy = H / 2, rx = 235, ry = H / 2 - 38;
  let lines = '', nodes = '';
  st.items.forEach(([tag, label], i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + color + '" stroke-width="2" stroke-opacity=".45"/>';
    nodes += '<div class="dg-node" style="left:' + (x - 78).toFixed(1) + 'px;top:' + (y - 22).toFixed(1) + 'px;border-color:' + color + '">' + (tag ? '<small style="color:' + color + '">' + esc(tag) + '</small>' : '') + esc(label) + '</div>';
  });
  return '<div class="dg"><div class="dg-h" style="color:' + color + '">' + esc(st.h) + '</div><div class="dg-set" style="width:' + W + 'px;height:' + H + 'px">' +
    '<svg width="' + W + '" height="' + H + '">' + lines + '</svg>' + nodes +
    '<div class="dg-center" style="left:' + (cx - 70) + 'px;top:' + (cy - 24) + 'px;background:' + color + '">' + esc(p.al[0]) + '</div></div></div>';
}

export const DIAGRAM_CSS = `
.dg{margin:6px 0 10px}
.dg-h{font-weight:800;font-size:14px;margin-bottom:8px}
.dg-seq{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px}
.dg-box{border:2px solid;border-radius:12px;padding:6px 10px;background:#fff;text-align:center;min-width:70px;max-width:150px}
.dg-box small{display:inline-block;color:#fff;border-radius:8px;padding:0 7px;font-size:11px;margin-bottom:3px;direction:ltr}
.dg-box b{display:block;font-size:13px;line-height:1.35}
.dg-arrow{font-size:20px;font-weight:900}
.dg-set{position:relative;margin:0 auto;max-width:100%}
.dg-set svg{position:absolute;inset:0}
.dg-node{position:absolute;width:156px;min-height:44px;box-sizing:border-box;border:2px solid;border-radius:12px;background:#fff;font-size:12.5px;font-weight:700;line-height:1.3;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:4px 6px}
.dg-node small{font-size:10.5px;font-weight:800;direction:ltr}
.dg-center{position:absolute;width:140px;height:48px;border-radius:24px;color:#fff;font-weight:900;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px #0002}
`;
