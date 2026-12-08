/* Sala B — scene de drum desenate în SVG (intersecții, vehicule, semafoare, indicatoare).
   Totul e desenat pentru o mașină care vine de JOS (brațul S, merge spre N) și apoi rotit:
   W = 90°, N = 180°, E = 270° în jurul centrului (200,200). Se circulă pe dreapta. */
(function (PB) {
  'use strict';
  const ROT = { S: 0, W: 90, N: 180, E: 270 };
  const COL = { me: '#0b4f9c', A: '#0b4f9c', B: '#cf1f2e', C: '#e08a00', D: '#0d7a3e', E: '#6b3fa0' };
  const W = 400, C = 200, RW = 40; /* lățimea unei benzi */

  /* traiectorii pentru vehiculul de pe brațul S */
  const PATH = {
    S: 'M220,262 L220,6',
    R: 'M220,262 L220,252 Q220,220 252,220 L394,220',
    L: 'M220,262 L220,246 Q220,222 198,214 L172,190 Q164,181 148,180 L6,180', /* virajul la stânga prin stânga centrului (Regulament art. 110) */
    U: 'M220,262 L220,200 Q220,170 200,170 Q180,170 180,200 L180,300',
  };

  function rot(arm, inner) { return `<g transform="rotate(${ROT[arm]} ${C} ${C})">${inner}</g>`; }
  /* element care rămâne drept, pus într-un punct al brațului S rotit */
  function upright(arm, x, y, inner) { return rot(arm, `<g transform="translate(${x},${y}) rotate(${-ROT[arm]})">${inner}</g>`); }

  function car(color, kind) {
    /* vehicul văzut de sus, cu fața în sus, centrat în (0,0) */
    if (kind === 'tram') {
      return `<rect x="-14" y="-46" width="28" height="92" rx="7" fill="#f2b705" stroke="#5a4500" stroke-width="2"/>
        <rect x="-10" y="-40" width="20" height="9" rx="2" fill="#2a3540"/><rect x="-10" y="-14" width="20" height="3" fill="#5a4500"/><rect x="-10" y="12" width="20" height="3" fill="#5a4500"/>`;
    }
    if (kind === 'bike') {
      return `<rect x="-2" y="-16" width="4" height="32" rx="2" fill="#333"/><circle cx="0" cy="-2" r="7" fill="${color}"/><rect x="-8" y="-12" width="16" height="3" rx="1.5" fill="#333"/>`;
    }
    const big = kind === 'bus' || kind === 'truck';
    const h = big ? 70 : 46, w = big ? 28 : 25, y = -h / 2;
    let s = `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="${big ? 5 : 7}" fill="${color}" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
      <rect x="${-w / 2 + 3}" y="${y + (big ? 5 : 9)}" width="${w - 6}" height="${big ? 9 : 10}" rx="2.5" fill="#cfe3f5" opacity=".95"/>
      <rect x="${-w / 2 + 3}" y="${y + h - (big ? 10 : 11)}" width="${w - 6}" height="${big ? 6 : 7}" rx="2" fill="#cfe3f5" opacity=".75"/>`;
    if (kind === 'amb' || kind === 'pol') {
      s += `<rect x="-8" y="-4" width="7" height="6" rx="1.5" fill="#1d6fe0"/><rect x="1" y="-4" width="7" height="6" rx="1.5" fill="${kind === 'amb' ? '#1d6fe0' : '#e53935'}"/>`;
      if (kind === 'amb') s += `<path d="M-3 8h6v4h4v6h-4v4h-6v-4h-4v-6h4z" fill="#e53935"/>`;
      else s += `<text x="0" y="17" font-size="7" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">POLIȚIA</text>`;
    }
    return s;
  }

  function signImgSvg(code, size) {
    const src = PB.signSrc ? PB.signSrc(code) : '';
    if (!src) return '';
    return `<image href="${src}" x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}"/>`;
  }

  function lightSvg(state) {
    const on = c => state === c;
    return `<rect x="-9" y="-25" width="18" height="50" rx="5" fill="#1f2327" stroke="#fff" stroke-width="1.5"/>
      <circle cx="0" cy="-14" r="6" fill="${on('r') ? '#ff3b30' : '#4a2626'}"/>
      <circle cx="0" cy="0" r="6" fill="${on('y') || on('yb') ? '#ffcc00' : '#4a4426'}"/>
      <circle cx="0" cy="14" r="6" fill="${on('g') ? '#34c759' : '#24402c'}"/>
      ${state === 'yb' ? '<circle cx="0" cy="0" r="9" fill="none" stroke="#ffcc00" stroke-width="2" opacity=".7"/>' : ''}`;
  }

  /* cfg: {arms:['N','E','S','W'], signs:{S:'B01'}, lights:{S:'g'}, cross:{S:1}, veh:[{id,from,go,kind,me}], ped:[{arm,side}], round:false, note} */
  PB.scene = function (cfg) {
    cfg = cfg || {};
    const arms = cfg.arms || ['N', 'E', 'S', 'W'];
    const has = a => arms.includes(a);
    let s = `<svg viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${PB.esc(cfg.alt || 'Schiță de intersecție')}">`;
    s += `<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;
    /* iarbă / trotuar */
    s += `<rect width="${W}" height="${W}" fill="#cfd8c4"/>`;
    /* trotuare */
    const sw = 14;
    if (has('N') || has('S')) s += `<rect x="${C - RW - sw}" y="${has('N') ? 0 : C - RW - sw}" width="${2 * RW + 2 * sw}" height="${has('N') && has('S') ? W : W - (C - RW - sw)}" fill="#e3e1da"/>`;
    if (has('W') || has('E')) s += `<rect y="${C - RW - sw}" x="${has('W') ? 0 : C - RW - sw}" height="${2 * RW + 2 * sw}" width="${has('W') && has('E') ? W : W - (C - RW - sw)}" fill="#e3e1da"/>`;
    /* asfalt */
    const ys = has('N') ? 0 : C - RW, ye = has('S') ? W : C + RW;
    const xs = has('W') ? 0 : C - RW, xe = has('E') ? W : C + RW;
    s += `<rect x="${C - RW}" y="${ys}" width="${2 * RW}" height="${ye - ys}" fill="#596068"/>`;
    s += `<rect y="${C - RW}" x="${xs}" height="${2 * RW}" width="${xe - xs}" fill="#596068"/>`;
    if (cfg.round) {
      s += `<circle cx="${C}" cy="${C}" r="${RW + 34}" fill="#596068"/><circle cx="${C}" cy="${C}" r="30" fill="#a9c28f" stroke="#e3e1da" stroke-width="6"/>`;
    }
    /* marcaje: axă discontinuă pe fiecare braț, linie de oprire / de cedare */
    arms.forEach(a => {
      let m = `<path d="M200,${C + RW + 4} L200,${W}" stroke="#f4f4f4" stroke-width="2.5" stroke-dasharray="14 10"/>`;
      if (cfg.round) m = `<path d="M200,${C + RW + 38} L200,${W}" stroke="#f4f4f4" stroke-width="2.5" stroke-dasharray="14 10"/>`;
      const sg = cfg.signs && cfg.signs[a];
      const stopY = cfg.round ? C + RW + 38 : C + RW + 4;
      if (sg === 'B02' || (cfg.lights && cfg.lights[a]) || (cfg.stop && cfg.stop[a])) m += `<rect x="200" y="${stopY}" width="${RW}" height="4" fill="#f4f4f4"/>`;
      else if (sg === 'B01' || cfg.round) m += `<path d="M201,${stopY + 2} L240,${stopY + 2}" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="6 5"/>`;
      if (cfg.cross && cfg.cross[a]) {
        const y0 = (cfg.round ? C + RW + 44 : C + RW + 10);
        let z = '';
        for (let x = C - RW + 3; x < C + RW - 2; x += 10) z += `<rect x="${x}" y="${y0}" width="6" height="22" fill="#f4f4f4"/>`;
        m += z;
      }
      s += rot(a, m);
    });
    /* indicatoare și semafoare (pe partea dreaptă a brațului) */
    arms.forEach(a => {
      const sg = cfg.signs && cfg.signs[a];
      const li = cfg.lights && cfg.lights[a];
      if (li) s += upright(a, C + RW + 24, C + RW + 42, lightSvg(li));
      if (sg) {
        const list = Array.isArray(sg) ? sg : [sg];
        list.forEach((code, i) => {
          s += upright(a, C + RW + 26 + (li ? 0 : 0), C + RW + (li ? 92 : 40) + i * 46, `<circle r="21" fill="#fff" opacity=".0"/>${signImgSvg(code, 40)}`);
        });
      }
    });
    /* pietoni */
    (cfg.ped || []).forEach(p => {
      const y0 = (cfg.round ? C + RW + 55 : C + RW + 21);
      const x = p.side === 'L' ? C - RW + 12 : p.side === 'M' ? C - 4 : C + RW - 14;
      s += upright(p.arm, x, y0, `<circle r="8" fill="#ffd166" stroke="#5a3d00" stroke-width="2"/><circle cy="-1" r="3.5" fill="#5a3d00"/>`);
    });
    /* polițist */
    if (cfg.police) {
      s += `<g transform="translate(${C},${C})"><circle r="15" fill="#fff" stroke="#1f2327" stroke-width="2"/><circle r="9" fill="#1f3b70"/><rect x="-3" y="-22" width="6" height="12" rx="2" fill="#fff" stroke="#1f2327" stroke-width="1.5"/></g>`;
    }
    /* vehicule și traiectorii */
    const veh = cfg.veh || [];
    veh.forEach(v => {
      const color = v.me ? COL.me : (v.color || COL[v.id] || '#555');
      const kind = v.kind || 'car';
      const big = kind === 'bus' || kind === 'truck' || kind === 'tram';
      const yc = cfg.round ? C + RW + 70 : C + RW + (big ? 66 : 50) + (v.back ? 56 : 0);
      if (v.go && !v.noPath) {
        let d = PATH[v.go];
        if (cfg.round) {
          /* traiectorie în sensul giratoriu (sens trigonometric pe hartă = invers acelor de ceasornic) */
          const ex = { R: 'M220,250 Q228,216 260,214 L394,214', S: 'M220,250 Q232,214 238,200 Q242,160 220,140 L220,6', L: 'M220,250 Q236,210 240,190 Q236,150 200,148 Q170,152 164,176 L6,182', }[v.go];
          d = ex || d;
        }
        s += rot(v.from, `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="${v.me ? '0' : '9 6'}" stroke-linecap="round" marker-end="url(#ah)" opacity="${v.done ? .25 : .85}"/>`);
      }
      const lane = v.lane === 'L' ? 180 : 220;
      s += rot(v.from, `<g class="veh${v.done ? ' done' : ''}" data-id="${v.id}" transform="translate(${lane},${yc})">${car(color, kind)}
        ${v.go === 'L' && v.blink !== false ? '<circle cx="-12" cy="-21" r="3.2" fill="#ffb300"/>' : ''}${v.go === 'R' && v.blink !== false ? '<circle cx="12" cy="-21" r="3.2" fill="#ffb300"/>' : ''}
        <rect x="-26" y="-34" width="52" height="${big ? 84 : 68}" fill="transparent"/></g>`);
      if (v.id) {
        const lx = lane + (v.lane === 'L' ? -32 : 32), ly = yc + 2;
        s += upright(v.from, lx, ly, `<g class="veh-l${v.done ? ' done' : ''}" data-id="${v.id}"><circle r="14" fill="#fff" stroke="${color}" stroke-width="3"/><text y="5.5" text-anchor="middle" font-family="Overpass,Arial" font-weight="900" font-size="16" fill="${color}">${v.me ? 'Tu' : v.id}</text></g>`);
      }
    });
    if (cfg.note) s += `<g><rect x="8" y="8" rx="6" width="${Math.min(384, 14 + cfg.note.length * 6.6)}" height="26" fill="rgba(255,255,255,.92)"/><text x="15" y="26" font-family="Overpass,Arial" font-size="13" font-weight="700" fill="#1f2327">${PB.esc(cfg.note)}</text></g>`;
    s += '</svg>';
    return s;
  };

  /* scenă cu un drum drept (pentru depășiri, opriri, treceri) — vedere de sus */
  PB.road = function (cfg) {
    cfg = cfg || {};
    let s = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${PB.esc(cfg.alt || 'Schiță de drum')}">`;
    s += `<defs><marker id="ah2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;
    s += `<rect width="400" height="220" fill="#cfd8c4"/><rect y="56" width="400" height="16" fill="#e3e1da"/><rect y="148" width="400" height="16" fill="#e3e1da"/><rect y="72" width="400" height="76" fill="#596068"/>`;
    s += cfg.solid ? `<rect y="108.5" width="400" height="3" fill="#f4f4f4"/>` : `<path d="M0 110H400" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 12"/>`;
    if (cfg.zigzag) s += `<path d="M120 146 ${Array.from({ length: 10 }, (_, i) => `L${132 + i * 12} ${i % 2 ? 146 : 136}`).join(' ')}" stroke="#f4c20d" stroke-width="3" fill="none"/>`;
    if (cfg.cross) { for (let y = 76; y < 146; y += 10) s += `<rect x="${cfg.cross}" y="${y}" width="22" height="6" fill="#f4f4f4"/>`; }
    if (cfg.rail) s += `<rect x="${cfg.rail - 3}" y="60" width="6" height="100" fill="#7a6a58"/><rect x="${cfg.rail + 17}" y="60" width="6" height="100" fill="#7a6a58"/>`;
    (cfg.veh || []).forEach(v => {
      const y = v.lane === 'opp' ? 91 : 129, dir = v.lane === 'opp' ? 180 : 0;
      const color = v.me ? COL.me : (v.color || COL[v.id] || '#555');
      s += `<g transform="translate(${v.x},${y}) rotate(${90 + dir})">${car(color, v.kind || 'car')}</g>`;
      if (v.id) s += `<g transform="translate(${v.x},${y + (v.lane === 'opp' ? -32 : 32)})"><circle r="13" fill="#fff" stroke="${color}" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Overpass,Arial" font-weight="900" font-size="14" fill="${color}">${v.me ? 'Tu' : v.id}</text></g>`;
      if (v.to) s += `<path d="${v.to}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="9 6" marker-end="url(#ah2)" opacity=".85"/>`;
    });
    (cfg.signs || []).forEach(g => { s += `<g transform="translate(${g.x},${g.y || 34})">${signImgSvg(g.c, 38)}</g>`; });
    (cfg.ped || []).forEach(p => { s += `<g transform="translate(${p.x},${p.y})"><circle r="8" fill="#ffd166" stroke="#5a3d00" stroke-width="2"/><circle cy="-1" r="3.5" fill="#5a3d00"/></g>`; });
    if (cfg.note) s += `<rect x="8" y="8" rx="6" width="${Math.min(384, 14 + cfg.note.length * 6.6)}" height="26" fill="rgba(255,255,255,.92)"/><text x="15" y="26" font-family="Overpass,Arial" font-size="13" font-weight="700" fill="#1f2327">${PB.esc(cfg.note)}</text>`;
    s += '</svg>';
    return s;
  };
})(window.PB);
