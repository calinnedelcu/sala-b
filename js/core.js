/* Sala B — nucleu: stare salvată, rute, utilitare, iconițe */
window.PB = window.PB || {};
(function (PB) {
  'use strict';

  /* ---------- utilitare ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  PB.esc = esc;
  PB.$ = (sel, el) => (el || document).querySelector(sel);
  PB.$$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  PB.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PB.pick = a => a[Math.floor(Math.random() * a.length)];
  PB.sample = (a, n) => PB.shuffle(a).slice(0, n);
  PB.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  PB.pct = (a, b) => b ? Math.round(100 * a / b) : 0;

  /* text cu marcaje simple:
     **gros**   ==cifră==   [[lim:50]] limită de viteză   [[pan:50 m]] panou   {{C01}} indicator mic */
  PB.fmt = function (s) {
    if (s == null) return '';
    let t = esc(s);
    t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    t = t.replace(/==(.+?)==/g, '<span class="num">$1</span>');
    t = t.replace(/\[\[lim:(.+?)\]\]/g, '<span class="lim">$1</span>');
    t = t.replace(/\[\[pan:(.+?)\]\]/g, '<span class="pan">$1</span>');
    t = t.replace(/\{\{([A-Z][0-9A-Za-z_-]*)\}\}/g, (m, c) => PB.signImg ? PB.signImg(c, 'inl') : m);
    t = t.replace(/__(.+?)__/g, '<i>$1</i>');
    return t;
  };

  /* ---------- stare (localStorage) ---------- */
  const KEY = 'pb_state_v1';
  const blank = () => ({ read: {}, q: {}, sg: {}, nm: {}, pr: {}, si: {}, exams: [], tick: 0, last: null, opts: {} });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
  let saveT = null;
  PB.S = S;
  PB.save = function () { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 120); };
  PB.resetAll = function () { localStorage.removeItem(KEY); location.hash = '#/'; location.reload(); };

  /* repetare spațiată (Leitner): cutia 0–5, „tick” = câte întrebări ai văzut în total.
     Greșit → cutia 1, revine după 3 întrebări. Corect → cutia urcă, pauza crește. */
  const GAP = [0, 3, 9, 25, 60, 140];
  PB.srs = {
    get(bank, id) { return S[bank][id] || null; },
    mark(bank, id, ok) {
      S.tick++;
      const r = S[bank][id] || (S[bank][id] = { b: 0, ok: 0, bad: 0, t: 0 });
      /* cutia 1 = tocmai greșit; un răspuns corect sare cel puțin în cutia 2, ca să nu revină la fel de repede ca o greșeală */
      if (ok) { r.ok++; r.b = Math.min(5, Math.max(2, (r.b || 0) + 1)); } else { r.bad++; r.b = 1; }
      r.t = S.tick; r.due = S.tick + GAP[r.b];
      PB.save();
      return r;
    },
    /* alege următorul element dintr-o listă de id-uri: întâi greșelile scadente, apoi cele noi, apoi restul scadente */
    next(bank, ids, avoid) {
      const now = S.tick;
      const due = [], fresh = [], later = [];
      ids.forEach(id => {
        if (avoid && avoid.includes(id)) return;
        const r = S[bank][id];
        if (!r) fresh.push(id);
        else if ((r.due || 0) <= now) due.push(id);
        else later.push(id);
      });
      due.sort((a, b) => (S[bank][a].b - S[bank][b].b) || (S[bank][a].due - S[bank][b].due));
      const wrongDue = due.filter(id => S[bank][id].b <= 1);
      if (wrongDue.length) return wrongDue[0];
      if (fresh.length) return PB.pick(fresh);
      if (due.length) return due[0];
      later.sort((a, b) => S[bank][a].due - S[bank][b].due);
      return later[0] || ids[0];
    },
    known(bank, id) { const r = S[bank][id]; return !!(r && r.b >= 3); },
  };

  /* ---------- rute ---------- */
  const routes = [];
  PB.route = (re, fn) => routes.push([re, fn]);
  PB.cleanup = [];
  PB.go = h => { if (location.hash === h) PB.render(); else location.hash = h; };
  PB.render = function () {
    PB.cleanup.forEach(f => { try { f(); } catch (e) {} });
    PB.cleanup = [];
    const h = (location.hash || '#/').slice(1) || '/';
    const app = PB.$('#app');
    for (const [re, fn] of routes) {
      const m = h.match(re);
      if (m) {
        app.innerHTML = '';
        const div = document.createElement('div');
        div.className = 'page-in';
        app.appendChild(div);
        try { fn(div, ...m.slice(1).map(decodeURIComponent)); }
        catch (e) { console.error(e); div.innerHTML = '<div class="card empty">A apărut o eroare: ' + esc(e.message) + '</div>'; }
        PB.navMark(h);
        if (!PB._keepScroll) window.scrollTo(0, 0);
        PB._keepScroll = false;
        return;
      }
    }
    app.innerHTML = '<div class="card empty">Pagina nu există. <a href="#/">Înapoi acasă</a></div>';
  };

  /* ---------- meniu ---------- */
  const NAV = [
    ['#/', 'Acasă', 'home', /^\/$/],
    ['#/teorie', 'Teorie', 'book', /^\/teorie/],
    ['#/jocuri', 'Jocuri', 'game', /^\/jocuri/],
    ['#/chestionare', 'Chestionare', 'quiz', /^\/chestionare/],
    ['#/fisa', 'Fișa', 'num', /^\/fisa/],
  ];
  PB.buildNav = function () {
    PB.$('#nav').innerHTML = NAV.map(n => `<a href="${n[0]}" data-r="${n[3].source}">${n[1]}</a>`).join('');
    PB.$('#tabbar').innerHTML = NAV.map(n => `<a href="${n[0]}" data-r="${n[3].source}">${PB.icon(n[2])}<span>${n[1]}</span></a>`).join('');
  };
  PB.navMark = function (h) {
    PB.$$('#nav a, #tabbar a').forEach(a => a.classList.toggle('on', new RegExp(a.dataset.r).test(h)));
  };

  /* ---------- iconițe (desenate, fără emoji) ---------- */
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H20z"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 14.5V21M9.6 11.2 3.4 9.6M14.4 11.2l6.2-1.6"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9.5h3M14 15.5h3"/></svg>',
    num: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.2" stroke-width="1.2"/><text x="12" y="15.2" font-size="8" font-weight="900" text-anchor="middle" fill="currentColor" stroke="none" font-family="Arial">50</text></svg>',
    arrowR: '<svg viewBox="0 0 30 30"><path d="M4 15h17M15 7l8 8-8 8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUp: '<svg viewBox="0 0 30 30"><path d="M15 26V8M7 15l8-8 8 8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowTR: '<svg viewBox="0 0 30 30"><path d="M8 26V16a6 6 0 0 1 6-6h9M17 4l6 6-6 6" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowTL: '<svg viewBox="0 0 30 30"><path d="M22 26V16a6 6 0 0 0-6-6H7M13 4l-6 6 6 6" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4.5h4.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    later: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
    /* iconițe de capitol, în stil de indicator */
    semafor: '<svg viewBox="0 0 64 64"><rect x="20" y="3" width="24" height="58" rx="7" fill="#1f2327"/><circle cx="32" cy="15" r="7" fill="#e53935"/><circle cx="32" cy="32" r="7" fill="#f4c20d" opacity=".35"/><circle cx="32" cy="49" r="7" fill="#26a65b" opacity=".35"/></svg>',
    trusa: '<svg viewBox="0 0 64 64"><rect x="6" y="16" width="52" height="40" rx="6" fill="#fff" stroke="#cf1f2e" stroke-width="4"/><path d="M24 16v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" fill="none" stroke="#cf1f2e" stroke-width="4"/><path d="M28 26h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#cf1f2e"/></svg>',
    motor: '<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="9" fill="#0b4f9c"/><g fill="none" stroke="#fff" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M14 28h6l3-5h12v5h5l4 4h5v12h-5l-4 4H23l-4-5h-5z"/><path d="M8 30v12M27 23v-4h6"/></g></svg>',
    ochi: '<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="9" fill="#0d7a3e"/><path d="M8 32s9-14 24-14 24 14 24 14-9 14-24 14S8 32 8 32z" fill="#fff"/><circle cx="32" cy="32" r="8" fill="#0d7a3e"/><circle cx="32" cy="32" r="3.4" fill="#fff"/></svg>',
    lege: '<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="9" fill="#1f2327"/><g fill="none" stroke="#f4c20d" stroke-width="3.4" stroke-linecap="round"><path d="M32 12v40M18 52h28M14 20h36"/><path d="M14 20 8 34a6 6 0 0 0 12 0zM50 20l-6 14a6 6 0 0 0 12 0z"/></g></svg>',
    poz: '<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="9" fill="#3a4248"/><path d="M32 8v8M32 24v8M32 40v8M32 56v2" stroke="#fff" stroke-width="3.4"/><rect x="38" y="30" width="14" height="22" rx="4" fill="#f4c20d"/><rect x="40.5" y="34" width="9" height="5" rx="1.5" fill="#3a4248"/></svg>',
  };
  PB.icon = k => I[k] || '';

  /* ---------- fereastră ---------- */
  PB.modal = function (html, onBind) {
    const root = PB.$('#modal-root');
    root.innerHTML = `<div class="modal"><div class="card">${html}</div></div>`;
    const m = root.firstChild;
    m.addEventListener('click', e => { if (e.target === m) PB.closeModal(); });
    if (onBind) onBind(m);
  };
  PB.closeModal = () => { PB.$('#modal-root').innerHTML = ''; };

  /* HTML scris de mine în fișierele de teorie: aceleași marcaje ca PB.fmt, fără escape */
  PB.rich = function (h) {
    if (!h) return '';
    return String(h)
      .replace(/==(.+?)==/g, '<span class="num">$1</span>')
      .replace(/\[\[lim:(.+?)\]\]/g, '<span class="lim">$1</span>')
      .replace(/\[\[pan:(.+?)\]\]/g, '<span class="pan">$1</span>')
      .replace(/\{\{([A-Z][0-9A-Za-z_()-]*)\}\}/g, (m, c) => PB.signImg ? PB.signImg(c, 'inl') : m)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  };

  /* ajutoare pentru scrierea teoriei */
  PB.T = {
    box: (k, t, b) => `<div class="box ${k}"><b class="bt">${t}</b>${b}</div>`,
    trap: (b, t) => PB.T.box('trap', t || 'Capcană la examen', b),
    info: (b, t) => PB.T.box('info', t || 'Bine de știut', b),
    ex: (b, t) => PB.T.box('ex', t || 'Exemplu', b),
    mem: (b, t) => PB.T.box('mem', t || 'Truc de memorare', b),
    figs: list => `<div class="figs">${list.map(f => `<div class="fig">${PB.signImg(f[0])}<span>${f[1]}</span>${f[2] ? `<small>${f[2]}</small>` : ''}</div>`).join('')}</div>`,
    tbl: (head, rows) => `<div class="tbl-wrap"><table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i && /^[\d=\[]/.test(String(c)) ? ' class="c"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    scene: (cfg, cap) => `<div class="scene">${PB.scene(cfg)}${cap ? `<div class="cap">${cap}</div>` : ''}</div>`,
    road: (cfg, cap) => `<div class="scene">${PB.road(cfg)}${cap ? `<div class="cap">${cap}</div>` : ''}</div>`,
    ul: items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`,
  };

  /* ---------- încărcare date: fiecare fișier de date se înregistrează aici ---------- */
  PB.D = { signs: [], chapters: [], theory: {}, q: [], nums: [], prio: [], sit: [] };
})(window.PB);
