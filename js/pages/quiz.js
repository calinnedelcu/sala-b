/* Sala B — chestionare: simularea de examen (ca pe simulatorul oficial) și exersarea cu explicații */
(function (PB) {
  'use strict';
  const S = PB.S;
  const L = ['A', 'B', 'C', 'D'];
  const byId = id => PB.D.q.find(q => q.id === id);

  /* imaginea întrebării: indicator(e) sau schiță */
  PB.qImg = function (q) {
    if (!q.img) return '';
    if (typeof q.img === 'string') return `<div class="qimg signs">${PB.signImg(q.img)}</div>`;
    if (Array.isArray(q.img)) return `<div class="qimg signs">${q.img.map(c => PB.signImg(c)).join('')}</div>`;
    if (q.img.scene) return `<div class="qimg"><div class="scene">${PB.scene(q.img.scene)}</div></div>`;
    if (q.img.road) return `<div class="qimg"><div class="scene">${PB.road(q.img.road)}</div></div>`;
    return '';
  };
  const chOf = q => PB.D.chapters.find(c => c.id === q.ch) || {};
  const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));

  /* alege 26 de întrebări cu ponderea capitolelor; jumătate din locuri merg spre ce ai greșit sau n-ai văzut */
  PB.pickExam = function (n) {
    n = n || 26;
    const chs = PB.D.chapters;
    const tot = chs.reduce((a, c) => a + c.w, 0);
    let quota = chs.map(c => ({ c, x: c.w * n / tot }));
    quota.forEach(o => { o.k = Math.floor(o.x); o.r = o.x - o.k; });
    let left = n - quota.reduce((a, o) => a + o.k, 0);
    quota.slice().sort((a, b) => b.r - a.r).forEach(o => { if (left > 0) { o.k++; left--; } });
    const out = [];
    quota.forEach(o => {
      const pool = PB.D.q.filter(q => q.ch === o.c.id && !q.noExam);
      const weak = PB.shuffle(pool.filter(q => { const r = S.q[q.id]; return !r || r.b <= 2; }));
      const rest = PB.shuffle(pool.filter(q => !weak.includes(q)));
      const pickN = Math.min(o.k, pool.length);
      const a = [];
      for (let i = 0; a.length < pickN; i++) {
        const src = (Math.random() < 0.6 && weak.length) ? weak : (rest.length ? rest : weak);
        const q = src.shift(); if (!q) break; a.push(q.id);
      }
      out.push(...a);
    });
    /* completează dacă un capitol nu avea destule */
    const restAll = PB.shuffle(PB.D.q.filter(q => !out.includes(q.id) && !q.noExam));
    while (out.length < n && restAll.length) out.push(restAll.shift().id);
    return PB.shuffle(out);
  };

  /* ---------- motorul unui chestionar ----------
     o = {mode:'exam'|'practice', title, ids (ordinea fixă la examen) | pool (exersare la nesfârșit), back} */
  PB.runQuiz = function (el, o) {
    const exam = o.mode === 'exam';
    const st = { queue: exam ? o.ids.slice() : [], done: [], ok: 0, bad: 0, sel: [], cur: null, t0: Date.now(), answered: false, over: false, recent: [] };
    const LIMIT = 30 * 60 * 1000;
    let timer = null;

    function nextQ() {
      if (exam) return st.queue[0];
      const id = PB.srs.next('q', o.pool, st.recent.slice(-Math.min(6, Math.floor(o.pool.length / 2))));
      return id;
    }

    function head() {
      if (exam) {
        const left = Math.max(0, LIMIT - (Date.now() - st.t0));
        const mm = Math.floor(left / 60000), ss = Math.floor(left / 1000) % 60;
        return `<div class="ex-top">
          <div><b>26</b><small>Întrebări inițiale</small></div>
          <div><b>${st.queue.length}</b><small>Întrebări rămase</small></div>
          <div class="okc"><b>${st.ok}</b><small>Răspunsuri corecte</small></div>
          <div class="badc"><b>${st.bad}</b><small>Răspunsuri greșite</small></div>
          <div class="tm${left < 5 * 60000 ? ' low' : ''}" id="tm"><b>${mm}:${String(ss).padStart(2, '0')}</b><small>Timp rămas</small></div></div>`;
      }
      return `<div class="gm-top"><a class="btn ghost sm" href="${o.back || '#/chestionare'}">${PB.icon('back')}Înapoi</a><b>${PB.esc(o.title)}</b>
        <div class="sc"><span class="pill ok">✓ ${st.ok}</span><span class="pill bad">✗ ${st.bad}</span></div></div>`;
    }

    function draw() {
      const q = byId(st.cur);
      const ch = chOf(q);
      const multi = q.c.length > 1;
      el.innerHTML = `<div class="ex-wrap">${head()}
        <div class="card qcard">
          <div class="qmeta"><span class="tag ${ch.cat || ''}">${PB.esc(ch.t || '')}</span>${q.src === 'ofi' ? '<span class="tag ofi">Apărută la simularea oficială</span>' : ''}${!exam ? `<span class="hint-multi">${multi ? 'Mai multe răspunsuri corecte' : ''}</span>` : ''}</div>
          <div class="qtext">${PB.fmt(q.t)}</div>
          ${PB.qImg(q)}
          <div class="ans">${q.a.map((a, i) => `<button class="an" data-i="${i}"><span class="L">${L[i]}</span><span class="T">${PB.fmt(a)}</span></button>`).join('')}</div>
          <div id="fb"></div>
          <div class="ex-bar" id="bar">
            ${exam ? `<button class="btn ghost" id="later">${PB.icon('later')}Răspunde mai târziu</button>` : `<button class="btn ghost" id="stop">Încheie</button>`}
            <button class="btn ghost" id="clear">Modifică răspunsul</button>
            <button class="btn send" id="send" disabled>Trimite răspunsul</button>
          </div>
        </div>
        ${exam ? '<div class="note" style="margin-top:10px;text-align:center">Ca la sală: alegi una sau mai multe litere, apoi „Trimite răspunsul”. Tastatura merge: A, B, C și Enter.</div>' : ''}
      </div>`;
      PB.$$('.an', el).forEach(b => b.addEventListener('click', () => toggle(+b.dataset.i)));
      PB.$('#clear', el).addEventListener('click', () => { if (st.answered) return; st.sel = []; paintSel(); });
      PB.$('#send', el).addEventListener('click', () => st.answered ? go() : submit());
      if (exam) PB.$('#later', el).addEventListener('click', later);
      else PB.$('#stop', el).addEventListener('click', finishPractice);
      paintSel();
    }

    function paintSel() {
      PB.$$('.an', el).forEach(b => b.classList.toggle('sel', st.sel.includes(+b.dataset.i)));
      const s = PB.$('#send', el); if (s && !st.answered) s.disabled = !st.sel.length;
    }
    function toggle(i) {
      if (st.answered || st.over) return;
      const k = st.sel.indexOf(i);
      if (k >= 0) st.sel.splice(k, 1); else st.sel.push(i);
      paintSel();
    }
    function later() {
      if (st.queue.length < 2) return;
      st.queue.push(st.queue.shift());
      start();
    }
    function submit() {
      if (!st.sel.length) return;
      const q = byId(st.cur);
      const ok = sameSet(st.sel, q.c);
      PB.srs.mark('q', q.id, ok);
      if (ok) st.ok++; else st.bad++;
      st.done.push({ id: q.id, sel: st.sel.slice(), ok });
      st.recent.push(q.id);
      if (exam) {
        st.queue.shift();
        if (st.bad >= 5 || !st.queue.length) return finishExam();
        return start();
      }
      st.answered = true;
      PB.$$('.an', el).forEach(b => {
        const i = +b.dataset.i; b.classList.remove('sel'); b.disabled = true;
        if (q.c.includes(i)) b.classList.add(st.sel.includes(i) ? 'right' : 'miss');
        else if (st.sel.includes(i)) b.classList.add('wrong');
      });
      PB.$('#fb', el).innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><h4>${ok ? 'Corect' : 'Greșit. Corect: ' + q.c.map(i => L[i]).join(', ')}</h4><p>${PB.fmt(q.e)}</p></div>`;
      const s = PB.$('#send', el); s.disabled = false; s.textContent = 'Următoarea întrebare';
      PB.$('#clear', el).disabled = true;
      PB.$('.sc', el).innerHTML = `<span class="pill ok">✓ ${st.ok}</span><span class="pill bad">✗ ${st.bad}</span>`;
    }
    function go() { start(); }
    function start() {
      st.sel = []; st.answered = false;
      st.cur = nextQ();
      if (!st.cur) { el.innerHTML = '<div class="card empty">Nu sunt întrebări aici încă.</div>'; return; }
      draw();
      if (!exam) window.scrollTo(0, 0);
    }

    function finishExam(timeUp) {
      st.over = true; clearInterval(timer);
      const pass = st.ok >= 22 && st.bad < 5 && !timeUp;
      const secs = Math.round((Date.now() - st.t0) / 1000);
      S.exams.push({ d: Date.now(), ok: st.ok, bad: st.bad, n: st.done.length, pass, s: secs });
      PB.save();
      const why = timeUp ? 'A expirat timpul de 30 de minute.' : st.bad >= 5 ? 'La a 5-a greșeală examenul se oprește, ca la sală.' : pass ? `Ai ${st.ok} corecte din 26. Minimul e 22.` : `Ai ${st.ok} corecte. Minimul e 22.`;
      const list = st.done.slice().sort((a, b) => a.ok - b.ok);
      el.innerHTML = `<div class="ex-wrap">
        <div class="card result">
          <div class="stamp ${pass ? 'ok' : 'bad'}">${pass ? 'ADMIS' : 'RESPINS'}</div>
          <div class="big">${st.ok}<span style="color:var(--muted2);font-size:26px">/26</span></div>
          <h2>${pass ? 'Ai trecut simularea' : 'Nu de data asta'}</h2>
          <p class="note">${why} Timp: ${Math.floor(secs / 60)} min ${secs % 60} s. Greșeli: ${st.bad}.</p>
          <div class="row" style="justify-content:center;margin-top:12px">
            <a class="btn" href="#/chestionare/examen" id="again">${PB.icon('redo')}Altă simulare</a>
            ${st.bad ? `<a class="btn ghost" href="#/chestionare/greseli">Exersează greșelile</a>` : ''}
          </div>
        </div>
        <div class="sec-t">Răspunsurile tale${st.bad ? ', întâi greșelile' : ''}</div>
        <div class="rev">${list.map(d => review(d)).join('')}</div></div>`;
      PB.$('#again', el).addEventListener('click', e => { e.preventDefault(); PB.render(); });
      window.scrollTo(0, 0);
    }
    function review(d) {
      const q = byId(d.id);
      return `<div class="card ri"><div class="qmeta"><span class="tag ${d.ok ? 'prev' : 'prim'}">${d.ok ? 'Corect' : 'Greșit'}</span><span class="tag ${chOf(q).cat}">${PB.esc(chOf(q).t)}</span></div>
        <h4>${PB.fmt(q.t)}</h4>${PB.qImg(q)}
        <ul>${q.a.map((a, i) => `<li class="${q.c.includes(i) ? 'c' : ''} ${d.sel.includes(i) ? 'p' + (q.c.includes(i) ? '' : ' x') : ''}">${L[i]}. ${PB.fmt(a)}${d.sel.includes(i) ? ' <span class="note">(ales de tine)</span>' : ''}</li>`).join('')}</ul>
        <div class="ex">${PB.fmt(q.e)}</div></div>`;
    }
    function finishPractice() {
      el.innerHTML = `<div class="ex-wrap"><div class="card result">
        <div class="big">${st.ok}<span style="color:var(--muted2);font-size:26px">/${st.ok + st.bad}</span></div>
        <h2>${PB.esc(o.title)}: gata pe azi</h2>
        <p class="note">Întrebările greșite revin mai des, cele știute tot mai rar.</p>
        <div class="row" style="justify-content:center;margin-top:12px"><a class="btn" href="${o.back || '#/chestionare'}">Înapoi</a></div></div>
        ${st.done.filter(d => !d.ok).length ? `<div class="sec-t">Ce ai greșit acum</div><div class="rev">${st.done.filter(d => !d.ok).map(review).join('')}</div>` : ''}</div>`;
    }

    /* tastatura: A/B/C, Enter */
    const onKey = e => {
      if (st.over || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const i = L.indexOf(k);
      if (i >= 0 && i < 3 && PB.$('.an', el)) { toggle(i); e.preventDefault(); }
      else if (k === 'ENTER') { const s = PB.$('#send', el); if (s && !s.disabled) { s.click(); e.preventDefault(); } }
    };
    document.addEventListener('keydown', onKey);
    PB.cleanup.push(() => { document.removeEventListener('keydown', onKey); clearInterval(timer); });

    if (exam) {
      timer = setInterval(() => {
        if (st.over) return;
        if (Date.now() - st.t0 >= LIMIT) return finishExam(true);
        const t = PB.$('#tm', el);
        if (t) {
          const left = LIMIT - (Date.now() - st.t0);
          t.querySelector('b').textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0');
          t.classList.toggle('low', left < 5 * 60000);
        }
      }, 1000);
    }
    start();
  };

  /* ---------- pagini ---------- */
  PB.route(/^\/chestionare$/, function (el) {
    const wrong = PB.wrongIds().length;
    const ofi = PB.D.q.filter(q => q.src === 'ofi').length;
    const last = S.exams.slice(-8).reverse();
    el.innerHTML = `
      <div class="ph"><div><h1>Chestionare</h1><p>Simularea arată exact ca la sală. Exersarea îți spune imediat de ce e corect și îți repetă greșelile până le știi.</p></div></div>
      <div class="grid g3">
        <a class="card tile" href="#/chestionare/examen"><div class="ti">${PB.signImg('B02')}</div><h3>Simulare de examen</h3><p>26 de întrebări, 30 de minute, se oprește la a 5-a greșeală. Treci cu 22.</p></a>
        <a class="card tile" href="#/chestionare/greseli"><div class="ti">${PB.signImg('A32')}</div><h3>Greșelile mele <span class="pill bad" style="font-size:12px">${wrong}</span></h3><p>Doar întrebările greșite, până ajung știute.</p></a>
        <a class="card tile" href="#/chestionare/tot"><div class="ti">${PB.signImg('C35')}</div><h3>Toate amestecate</h3><p>Din toată banca, cu explicații. Cele greșite revin mai des.</p></a>
      </div>
      ${ofi ? `<div class="sec-t">De la simularea oficială</div><a class="card tile" href="#/chestionare/oficiale" style="min-height:0"><h3>Întrebările apărute la simulatorul DGPCI (${ofi})</h3><p>Le-am trecut prin simularea oficială și le-am scris aici cu explicații. Când greșești una acolo, o adăugăm.</p></a>` : ''}
      <div class="sec-t">Pe capitole</div>
      <div class="list-q">
        ${PB.D.chapters.map(c => { const s = PB.chStats(c.id); return `<a class="card lq" href="#/chestionare/capitol/${c.id}"><span class="nr" style="font-family:var(--mono);color:var(--muted2);font-weight:700;width:22px">${c.n}</span><span style="flex:1;font-weight:700;color:var(--text)">${PB.esc(c.t)}</span><span class="note">${s.known}/${s.n} știute</span><div class="prog ok" style="width:80px"><i style="width:${PB.pct(s.known, s.n)}%"></i></div></a>`; }).join('')}
      </div>
      ${last.length ? `<div class="sec-t">Ultimele simulări</div><div class="list-q">${last.map(e => `<div class="card lq"><span class="tag ${e.pass ? 'prev' : 'prim'}">${e.pass ? 'Admis' : 'Respins'}</span><b style="font-family:var(--mono)">${e.ok}/26</b><span class="note">${e.bad} greșeli · ${Math.round(e.s / 60)} min</span><span class="note" style="margin-left:auto">${new Date(e.d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>`).join('')}</div>` : ''}`;
  });

  PB.route(/^\/chestionare\/examen$/, function (el) {
    PB.runQuiz(el, { mode: 'exam', ids: PB.pickExam(26), title: 'Simulare' });
  });
  PB.route(/^\/chestionare\/capitol\/([\w-]+)$/, function (el, id) {
    const c = PB.D.chapters.find(x => x.id === id);
    const pool = PB.D.q.filter(q => q.ch === id).map(q => q.id);
    if (!c || !pool.length) { el.innerHTML = '<div class="card empty">Nu sunt încă întrebări aici.</div>'; return; }
    PB.runQuiz(el, { mode: 'practice', pool, title: `Cap. ${c.n}: ${c.t}`, back: '#/teorie/' + id });
  });
  PB.route(/^\/chestionare\/greseli$/, function (el) {
    const pool = PB.wrongIds();
    if (!pool.length) {
      el.innerHTML = `<div class="ex-wrap"><div class="card result"><div class="ti" style="width:70px;margin:0 auto">${PB.signImg('B03')}</div><h2>Nicio greșeală de recapitulat</h2><p class="note">Ce greșești la simulări sau la exersare apare aici și revine până răspunzi corect de 2 ori, la distanță.</p><div class="row" style="justify-content:center;margin-top:12px"><a class="btn" href="#/chestionare/examen">Fă o simulare</a></div></div></div>`;
      return;
    }
    PB.runQuiz(el, { mode: 'practice', pool, title: 'Greșelile mele' });
  });
  PB.route(/^\/chestionare\/tot$/, function (el) {
    PB.runQuiz(el, { mode: 'practice', pool: PB.D.q.map(q => q.id), title: 'Toate amestecate' });
  });
  PB.route(/^\/chestionare\/oficiale$/, function (el) {
    PB.runQuiz(el, { mode: 'practice', pool: PB.D.q.filter(q => q.src === 'ofi').map(q => q.id), title: 'De la simularea oficială' });
  });
})(window.PB);
