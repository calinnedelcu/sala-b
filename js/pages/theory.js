/* Sala B — teoria pe capitole */
(function (PB) {
  'use strict';
  const S = PB.S;

  PB.route(/^\/teorie$/, function (el) {
    el.innerHTML = `
      <div class="ph"><div><h1>Teorie</h1><p>Doar ce cere programa oficială pentru categoria B, cu cifrele verificate în lege. Citește în ordine: fiecare capitol are la final întrebări doar din el.</p></div></div>
      <div class="grid g2">
        ${PB.D.chapters.map(c => {
          const th = PB.D.theory[c.id];
          const st = PB.chStats(c.id);
          return `<a class="card chap" href="#/teorie/${c.id}">
            <div class="ico">${PB.chIcon(c)}</div>
            <div style="flex:1;min-width:0">
              <div class="nr">CAPITOLUL ${c.n} · <span class="tag ${c.cat}" style="padding:1px 6px;font-size:10.5px">${PB.CAT[c.cat]}</span>${S.read[c.id] ? ' · CITIT' : ''}</div>
              <h3>${PB.esc(c.t)}</h3>
              <p>${PB.esc(c.d)}</p>
              <div class="meta">${th ? th.sec.length + ' secțiuni' : 'în lucru'} · ${st.n} întrebări<div class="prog ok"><i style="width:${PB.pct(st.known, st.n)}%"></i></div></div>
            </div></a>`;
        }).join('')}
      </div>`;
  });

  PB.route(/^\/teorie\/([\w-]+)$/, function (el, id) {
    const chs = PB.D.chapters;
    const i = chs.findIndex(c => c.id === id);
    if (i < 0) { el.innerHTML = '<div class="card empty">Capitolul nu există.</div>'; return; }
    const c = chs[i], th = PB.D.theory[id], prev = chs[i - 1], next = chs[i + 1];
    const st = PB.chStats(id);
    if (!th) { el.innerHTML = `<div class="card empty">Capitolul „${PB.esc(c.t)}” e încă în lucru.</div>`; return; }

    el.innerHTML = `
      <div class="crumbs"><a href="#/teorie">Teorie</a> › <span>Capitolul ${c.n}</span></div>
      <div class="th-head"><div class="ico">${PB.chIcon(c)}</div><div><div class="nr" style="font-family:var(--mono);font-size:13px;color:var(--muted);font-weight:700">CAPITOLUL ${c.n} · ${PB.CAT[c.cat].toUpperCase()}</div><h1>${PB.esc(c.t)}</h1></div></div>
      <p class="lead">${PB.rich(th.lead)}</p>
      <div class="th-wrap">
        <nav class="toc" id="toc">${th.sec.map((s, k) => `<a href="#/teorie/${id}" data-s="s${k}">${c.n}.${k + 1} ${PB.esc(s.t)}</a>`).join('')}<a href="#/teorie/${id}" data-s="sfinal">De reținut</a></nav>
        <article class="th-body">
          ${th.sec.map((s, k) => `<h2 id="s${k}"><span class="h2n">${c.n}.${k + 1}</span>${PB.esc(s.t)}</h2>${PB.rich(s.h)}`).join('')}
          <div class="sum" id="sfinal"><h4>De reținut din capitolul ${c.n}</h4><ul>${th.sum.map(x => `<li>${PB.rich(x)}</li>`).join('')}</ul></div>
          <div class="card th-end">
            <div><b style="font-size:17px">Acum verifică-te</b><div class="note">${st.n} întrebări din capitolul ăsta, în stilul examenului. Le repeți până le știi.</div></div>
            <div class="row">
              <a class="btn" href="#/chestionare/capitol/${id}">${PB.icon('quiz')}Întrebări din capitol</a>
              <button class="btn ${S.read[id] ? 'ghost' : 'ok'}" id="mark">${S.read[id] ? 'Marcat ca citit ✓' : 'Am citit capitolul'}</button>
            </div>
          </div>
          <div class="th-nav">
            ${prev ? `<a class="btn ghost" href="#/teorie/${prev.id}">${PB.icon('back')}${prev.n}. ${PB.esc(prev.t)}</a>` : '<span></span>'}
            ${next ? `<a class="btn ghost" href="#/teorie/${next.id}">${next.n}. ${PB.esc(next.t)}${PB.icon('next')}</a>` : ''}
          </div>
        </article>
      </div>`;

    PB.$('#mark', el).addEventListener('click', e => {
      S.read[id] = !S.read[id]; PB.save();
      e.currentTarget.className = 'btn ' + (S.read[id] ? 'ghost' : 'ok');
      e.currentTarget.textContent = S.read[id] ? 'Marcat ca citit ✓' : 'Am citit capitolul';
    });
    PB.$$('#toc a', el).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.getElementById(a.dataset.s);
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }));
    /* cuprinsul urmărește secțiunea curentă */
    const heads = PB.$$('.th-body h2, #sfinal', el);
    const onScroll = () => {
      let cur = heads[0] && heads[0].id;
      heads.forEach(h => { if (h.getBoundingClientRect().top < 140) cur = h.id; });
      PB.$$('#toc a', el).forEach(a => a.classList.toggle('on', a.dataset.s === cur));
      if (!S.read[id] && (window.innerHeight + window.scrollY) >= document.body.scrollHeight - 40) {
        /* a ajuns la final: îl marcăm citit */
        S.read[id] = true; PB.save();
        const b = PB.$('#mark', el); if (b) { b.className = 'btn ghost'; b.textContent = 'Marcat ca citit ✓'; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    PB.cleanup.push(() => window.removeEventListener('scroll', onScroll));
    onScroll();
  });
})(window.PB);
