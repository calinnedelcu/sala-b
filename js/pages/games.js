/* Sala B — jocuri: Cine trece primul?, Indicatoarele, Cifrele, Ce faci aici? + atlasul indicatoarelor */
(function (PB) {
  'use strict';
  const S = PB.S;

  PB.GAMES = [
    { id: 'prioritate', t: 'Cine trece primul?', d: 'Atingi mașinile în ordinea în care trec prin intersecție.', ico: () => PB.signImg('A34') },
    { id: 'indicatoare', t: 'Indicatoarele', d: 'Vezi indicatorul, alegi ce înseamnă. Sau invers.', ico: () => PB.signImg('C27') },
    { id: 'cifre', t: 'Cifrele', d: 'Viteze, distanțe, amenzi, puncte: cifrele care pică la sală.', ico: () => PB.signImg('C29_(50)') },
    { id: 'situatii', t: 'Ce faci aici?', d: 'O schiță de drum și o decizie. Ca întrebările cu poză de la sală.', ico: () => PB.signImg('A22') },
  ];

  function shell(el, g, extraTop) {
    el.innerHTML = `<div class="gm"><div class="gm-top"><a class="btn ghost sm" href="#/jocuri">${PB.icon('back')}Jocuri</a><b style="font-size:18px">${g.t}</b>
      <div class="sc"><span class="pill ok" id="pok">✓ 0</span><span class="pill bad" id="pbad">✗ 0</span></div></div>${extraTop || ''}<div id="g"></div></div>`;
    return PB.$('#g', el);
  }
  function score(el, ok, bad) { PB.$('#pok', el).textContent = '✓ ' + ok; PB.$('#pbad', el).textContent = '✗ ' + bad; }

  /* ---------- hub ---------- */
  PB.route(/^\/jocuri$/, function (el) {
    const sg = PB.D.signs.filter(s => s.quiz);
    el.innerHTML = `<div class="ph"><div><h1>Jocuri</h1><p>Runde scurte pentru lucrurile care se învață doar repetând: ordinea la intersecție, indicatoarele, cifrele, deciziile rapide.</p></div></div>
      <div class="grid g2">${PB.GAMES.map(g => `<a class="card tile" href="#/jocuri/${g.id}"><div class="ti">${g.ico()}</div><h3>${g.t}</h3><p>${g.d}</p></a>`).join('')}</div>
      <div class="sec-t">Atlasul indicatoarelor</div>
      <a class="card tile" href="#/jocuri/atlas" style="min-height:0"><h3>Toate indicatoarele, pe grupe</h3><p>${sg.length} indicatoare care contează la examen, cu ce înseamnă și capcana fiecăruia. Știi deja ${sg.filter(s => PB.srs.known('sg', s.c)).length}.</p></a>`;
  });

  /* ---------- Indicatoarele ---------- */
  const GR = [['', 'Toate'], ['A', 'Avertizare'], ['B', 'Prioritate'], ['C', 'Interzicere'], ['D', 'Obligare'], ['G', 'Informare']];
  PB.route(/^\/jocuri\/indicatoare$/, function (el) {
    const g = PB.GAMES[1];
    const opt = S.opts.sg || (S.opts.sg = { mode: 'name', gr: '' });
    const box = shell(el, g, `<div class="row" style="margin-bottom:12px;justify-content:space-between">
      <div class="seg" id="mode"><button data-m="name">Ce înseamnă?</button><button data-m="find">Găsește-l</button></div>
      <div class="chips" id="grs">${GR.map(x => `<button class="chip" data-g="${x[0]}">${x[1]}</button>`).join('')}</div></div>`);
    let ok = 0, bad = 0, streak = 0, last = [];
    const paint = () => {
      PB.$$('#mode button', el).forEach(b => b.classList.toggle('on', b.dataset.m === opt.mode));
      PB.$$('#grs .chip', el).forEach(b => b.classList.toggle('on', b.dataset.g === opt.gr));
    };
    PB.$$('#mode button', el).forEach(b => b.onclick = () => { opt.mode = b.dataset.m; PB.save(); paint(); round(); });
    PB.$$('#grs .chip', el).forEach(b => b.onclick = () => { opt.gr = b.dataset.g; PB.save(); paint(); round(); });
    paint();

    function round() {
      const pool = PB.D.signs.filter(s => s.quiz && (!opt.gr || s.c[0] === opt.gr || (opt.gr === 'G' && s.c[0] === 'F')));
      if (pool.length < 4) { box.innerHTML = '<div class="card empty">Prea puține indicatoare în grupa asta.</div>'; return; }
      const code = PB.srs.next('sg', pool.map(s => s.c), last.slice(-4));
      const s = pool.find(x => x.c === code);
      last.push(code);
      /* variante greșite: întâi din aceeași familie (cele ușor de confundat), apoi din aceeași grupă */
      const fam = PB.shuffle(pool.filter(x => x.c !== code && x.fam && x.fam === s.fam && x.n !== s.n));
      const grp = PB.shuffle(pool.filter(x => x.c !== code && x.c[0] === s.c[0] && !fam.includes(x) && x.n !== s.n));
      const any = PB.shuffle(pool.filter(x => x.c !== code && !fam.includes(x) && !grp.includes(x) && x.n !== s.n));
      const wrong = [];
      [fam, grp, any].forEach(list => list.forEach(x => { if (wrong.length < 3 && !wrong.some(w => w.n === x.n)) wrong.push(x); }));
      const opts = PB.shuffle([s, ...wrong]);
      if (opt.mode === 'name') {
        box.innerHTML = `<div class="card sign-q">${PB.signImg(s.c)}<div class="qq">Ce înseamnă indicatorul?</div></div>
          <div class="opts" style="margin-top:12px">${opts.map(x => `<button class="opt" data-c="${x.c}">${PB.esc(x.n)}</button>`).join('')}</div><div id="fb"></div>`;
      } else {
        box.innerHTML = `<div class="card sign-q" style="padding:18px"><div class="qq">${PB.esc(s.n)}</div><div class="note">Alege indicatorul potrivit</div></div>
          <div class="opts imgs" style="margin-top:12px">${opts.map(x => `<button class="opt im" data-c="${x.c}" aria-label="variantă">${PB.signImg(x.c)}</button>`).join('')}</div><div id="fb"></div>`;
      }
      PB.$$('.opt', box).forEach(b => b.onclick = () => {
        const right = b.dataset.c === code;
        PB.srs.mark('sg', code, right);
        if (right) { ok++; streak++; } else { bad++; streak = 0; }
        score(el, ok, bad);
        PB.$$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.c === code) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        PB.$('#fb', box).innerHTML = `<div class="fb ${right ? 'good' : 'bad'}"><h4>${right ? 'Corect' : 'Nu. Corect: ' + PB.esc(s.n)}</h4>${s.m ? `<p>${PB.fmt(s.m)}</p>` : ''}
          ${!right && opt.mode === 'name' ? `<p class="note">Tu ai ales: ${PB.esc((PB.D.signs.find(x => x.c === b.dataset.c) || {}).n || '')}</p>` : ''}
          <div class="row" style="margin-top:8px"><button class="btn sm" id="nx">Următorul ${PB.icon('next')}</button><span class="streak">${Array.from({ length: 10 }, (_, i) => `<i class="${i < streak ? 'on' : ''}"></i>`).join('')}</span></div></div>`;
        PB.$('#nx', box).onclick = round;
        PB.$('#nx', box).focus({ preventScroll: true });
      });
    }
    round();
  });

  /* ---------- Atlasul ---------- */
  PB.route(/^\/jocuri\/atlas$/, function (el) {
    const groups = [['A', 'Avertizare', 'Triunghi cu chenar roșu: te anunță un pericol în față.'], ['B', 'Prioritate', 'Îți spun cine trece primul.'], ['C', 'Interzicere și restricție', 'Cerc cu chenar roșu: ce nu ai voie.'], ['D', 'Obligare', 'Cerc albastru: ce trebuie să faci.'], ['G', 'Informare', 'Dreptunghi albastru: te informează (trecere de pietoni, sens unic, autostradă).'], ['F', 'Orientare și benzi', 'Panouri pentru benzi și direcții.']];
    el.innerHTML = `<div class="crumbs"><a href="#/jocuri">Jocuri</a> › <span>Atlas</span></div>
      <div class="ph"><div><h1>Atlasul indicatoarelor</h1><p>Cele care contează la examen. Apasă pe un indicator ca să vezi capcana lui. Bifa verde = îl știi din joc.</p></div><a class="btn" href="#/jocuri/indicatoare">${PB.icon('play')}Joacă</a></div>
      ${groups.map(g => {
        const list = PB.D.signs.filter(s => s.c[0] === g[0] && s.atlas !== false);
        if (!list.length) return '';
        return `<div class="sec-t">${g[1]}</div><p class="note" style="margin:-4px 0 8px">${g[2]}</p>
          <div class="figs">${list.map(s => `<button class="fig" data-c="${s.c}" style="cursor:pointer;font:inherit;position:relative">${PB.signImg(s.c)}<span>${PB.esc(s.n)}</span>${PB.srs.known('sg', s.c) ? '<i style="position:absolute;top:6px;right:6px;width:10px;height:10px;border-radius:50%;background:var(--ok)"></i>' : ''}</button>`).join('')}</div>`;
      }).join('')}`;
    PB.$$('.fig[data-c]', el).forEach(b => b.onclick = () => {
      const s = PB.D.signs.find(x => x.c === b.dataset.c);
      PB.modal(`<div style="display:flex;gap:16px;align-items:center">${PB.signImg(s.c, 'big')}<div><div class="nr" style="font-family:var(--mono);font-size:12px;color:var(--muted2)">${PB.esc(s.c.replace(/_\((\d+)\)/, ' ($1)'))}</div><h3>${PB.esc(s.n)}</h3></div></div>
        ${s.m ? `<p>${PB.fmt(s.m)}</p>` : '<p class="note">Fără capcane speciale.</p>'}<div class="row" style="justify-content:flex-end"><button class="btn" data-x>Închide</button></div>`, m => { PB.$('[data-x]', m).onclick = PB.closeModal; });
    });
  });

  /* ---------- Cifrele ---------- */
  PB.route(/^\/jocuri\/cifre$/, function (el) {
    const g = PB.GAMES[2];
    const box = shell(el, g);
    let ok = 0, bad = 0, streak = 0, n = 0, last = [];
    const ids = PB.D.nums.map(x => x.id);
    function round() {
      if (n >= 15) {
        box.innerHTML = `<div class="card result"><div class="big">${ok}<span style="color:var(--muted2);font-size:26px">/15</span></div><h2>${ok >= 13 ? 'Cifrele le ai' : ok >= 9 ? 'Aproape' : 'Mai repetă o rundă'}</h2>
          <p class="note">Cifrele greșite revin mai repede în runda următoare.</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="re">${PB.icon('redo')}Încă o rundă</button><a class="btn ghost" href="#/fisa">Fișa cu toate cifrele</a></div></div>`;
        PB.$('#re', box).onclick = () => { ok = bad = streak = n = 0; score(el, 0, 0); round(); };
        return;
      }
      n++;
      const id = PB.srs.next('nm', ids, last.slice(-8));
      last.push(id);
      const q = PB.D.nums.find(x => x.id === id);
      const opts = PB.shuffle([q.a, ...q.o]);
      box.innerHTML = `<div class="card"><div class="note" style="text-align:center;padding-top:14px;font-family:var(--mono)">${n}/15</div><div class="num-q">${PB.fmt(q.q)}</div>
        ${q.img ? `<div class="qimg signs">${PB.signImg(q.img)}</div>` : ''}<div style="padding:0 16px 16px"><div class="num-opts">${opts.map(o => `<button class="opt" data-v="${PB.esc(o)}">${PB.esc(o)}</button>`).join('')}</div></div></div>
        <div id="fb"></div><div class="streak">${Array.from({ length: 10 }, (_, i) => `<i class="${i < streak ? 'on' : ''}"></i>`).join('')}</div>`;
      PB.$$('.opt', box).forEach(b => b.onclick = () => {
        const right = b.dataset.v === q.a;
        PB.srs.mark('nm', id, right);
        if (right) { ok++; streak++; } else { bad++; streak = 0; }
        score(el, ok, bad);
        PB.$$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.v === q.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        PB.$('#fb', box).innerHTML = `<div class="fb ${right ? 'good' : 'bad'}"><h4>${right ? 'Corect' : 'Nu. Corect: ' + PB.esc(q.a)}</h4>${q.e ? `<p>${PB.fmt(q.e)}</p>` : ''}<div class="row" style="margin-top:8px"><button class="btn sm" id="nx">Următoarea ${PB.icon('next')}</button></div></div>`;
        PB.$('#nx', box).onclick = round;
        PB.$('#nx', box).focus({ preventScroll: true });
      });
    }
    round();
  });

  /* ---------- Cine trece primul? ---------- */
  PB.route(/^\/jocuri\/prioritate$/, function (el) {
    const g = PB.GAMES[0];
    const box = shell(el, g);
    let ok = 0, bad = 0, last = [];
    const ids = PB.D.prio.map(x => x.id);
    function round() {
      const id = PB.srs.next('pr', ids, last.slice(-Math.min(5, ids.length - 1)));
      last.push(id);
      const P = PB.D.prio.find(x => x.id === id);
      const all = P.ord.flat();
      const tapped = [];
      function draw(done) {
        const sc = Object.assign({}, P.sc, { veh: P.sc.veh.map(v => Object.assign({}, v, { done: tapped.includes(v.id) })) });
        box.innerHTML = `<div class="gm-split"><div class="card prio-board">${PB.scene(sc)}</div><div>
          <div class="card pad" style="padding-bottom:10px"><div style="font-weight:800;font-size:17px">${PB.fmt(P.t)}</div>
          <div class="note">Atinge vehiculele în ordinea în care trec. ${all.length} vehicule.</div></div>
          <div class="order" id="ord">${tapped.map((t, i) => `${i ? '<span class="arrow">›</span>' : ''}<span class="slot"><i style="background:${colorOf(P, t)}"></i>${t === 'me' || isMe(P, t) ? 'Tu' : t}</span>`).join('') || '<span class="note">Ordinea ta apare aici.</span>'}</div>
          <div id="fb"></div>
          <div class="row" id="ctl">${tapped.length && !done ? `<button class="btn ghost sm" id="undo">${PB.icon('redo')}Ia de la capăt</button>` : ''}</div></div></div>`;
        if (!done) {
          PB.$$('.veh, .veh-l', box).forEach(v => v.addEventListener('click', () => {
            const vid = v.dataset.id;
            if (tapped.includes(vid)) return;
            tapped.push(vid);
            if (tapped.length === all.length) check(); else draw();
          }));
          const u = PB.$('#undo', box); if (u) u.onclick = () => { tapped.length = 0; draw(); };
        }
      }
      function check() {
        /* ordinea e corectă dacă fiecare grup e epuizat înaintea următorului */
        let k = 0, right = true;
        for (const grp of P.ord) {
          const part = tapped.slice(k, k + grp.length);
          if (!sameSet(part, grp)) { right = false; break; }
          k += grp.length;
        }
        PB.srs.mark('pr', P.id, right);
        if (right) ok++; else bad++;
        score(el, ok, bad);
        draw(true);
        const corr = P.ord.map(grp => grp.map(x => isMe(P, x) ? 'Tu' : x).join(' și ')).join(' › ');
        PB.$('#fb', box).innerHTML = `<div class="fb ${right ? 'good' : 'bad'}"><h4>${right ? 'Corect: ' + corr : 'Ordinea corectă: ' + corr}</h4><p>${PB.fmt(P.e)}</p>
          <div class="row" style="margin-top:8px"><button class="btn sm" id="nx">Următoarea intersecție ${PB.icon('next')}</button>${!right ? '<button class="btn ghost sm" id="re">Încearcă din nou</button>' : ''}</div></div>`;
        PB.$('#nx', box).onclick = round;
        const re = PB.$('#re', box); if (re) re.onclick = () => { tapped.length = 0; draw(); };
      }
      draw();
    }
    const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
    const isMe = (P, id) => (P.sc.veh.find(v => v.id === id) || {}).me;
    const colorOf = (P, id) => { const v = P.sc.veh.find(x => x.id === id) || {}; return v.me ? '#0b4f9c' : ({ A: '#0b4f9c', B: '#cf1f2e', C: '#e08a00', D: '#0d7a3e', E: '#6b3fa0' })[id] || '#555'; };
    if (!ids.length) { box.innerHTML = '<div class="card empty">În curând.</div>'; return; }
    round();
  });

  /* ---------- Ce faci aici? ---------- */
  PB.route(/^\/jocuri\/situatii$/, function (el) {
    const g = PB.GAMES[3];
    const box = shell(el, g);
    let ok = 0, bad = 0, last = [];
    const ids = PB.D.sit.map(x => x.id);
    function round() {
      const id = PB.srs.next('si', ids, last.slice(-Math.min(5, ids.length - 1)));
      last.push(id);
      const q = PB.D.sit.find(x => x.id === id);
      const order = PB.shuffle(q.a.map((a, i) => i));
      box.innerHTML = `<div class="gm-split"><div class="card prio-board">${q.sc ? PB.scene(q.sc) : PB.road(q.road)}</div>
        <div class="card pad"><div style="font-weight:800;font-size:18px;margin-bottom:10px">${PB.fmt(q.t)}</div>
        <div class="opts" style="grid-template-columns:1fr">${order.map(i => `<button class="opt" data-i="${i}">${PB.fmt(q.a[i])}</button>`).join('')}</div><div id="fb"></div></div></div>`;
      PB.$$('.opt', box).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, right = i === q.c;
        PB.srs.mark('si', id, right);
        if (right) ok++; else bad++;
        score(el, ok, bad);
        PB.$$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.i === q.c) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        PB.$('#fb', box).innerHTML = `<div class="fb ${right ? 'good' : 'bad'}"><h4>${right ? 'Corect' : 'Nu chiar'}</h4><p>${PB.fmt(q.e)}</p><div class="row" style="margin-top:8px"><button class="btn sm" id="nx">Următoarea ${PB.icon('next')}</button></div></div>`;
        PB.$('#nx', box).onclick = round;
      });
    }
    if (!ids.length) { box.innerHTML = '<div class="card empty">În curând.</div>'; return; }
    round();
  });
})(window.PB);
