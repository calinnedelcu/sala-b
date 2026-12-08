/* Sala B — pagina de start: indicator de direcție + cât de pregătit ești */
(function (PB) {
  'use strict';
  const S = PB.S;

  PB.chIcon = function (ch, cls) {
    if (/^[A-Z][0-9]/.test(ch.ico)) return PB.signImg(ch.ico, cls || '');
    return PB.icon(ch.ico);
  };

  /* ce procent din întrebările unui capitol ai „prins” (cutia ≥ 3) */
  PB.chStats = function (chId) {
    const qs = PB.D.q.filter(q => !chId || q.ch === chId);
    let known = 0, seen = 0, bad = 0;
    qs.forEach(q => { const r = S.q[q.id]; if (r) { seen++; if (r.b >= 3) known++; if (r.b <= 1 && r.bad) bad++; } });
    return { n: qs.length, known, seen, bad };
  };
  PB.wrongIds = () => PB.D.q.filter(q => { const r = S.q[q.id]; return r && r.bad > 0 && r.b <= 2; }).map(q => q.id);

  PB.readiness = function () {
    const chs = PB.D.chapters;
    const read = chs.filter(c => S.read[c.id]).length / chs.length;
    const st = PB.chStats();
    const qk = st.n ? st.known / st.n : 0;
    const sg = PB.D.signs.filter(x => x.quiz);
    const sk = sg.length ? sg.filter(x => PB.srs.known('sg', x.c)).length / sg.length : 0;
    const ex = S.exams.slice(-5);
    const exs = ex.length ? ex.reduce((a, e) => a + Math.min(1, e.ok / 22), 0) / Math.max(3, ex.length) : 0;
    const total = Math.round(100 * (0.15 * read + 0.45 * qk + 0.1 * sk + 0.3 * exs));
    return { total, read, qk, sk, exs, nEx: S.exams.length, passed: S.exams.filter(e => e.pass).length };
  };

  function gauge(p) {
    const r = 46, c = 2 * Math.PI * r, col = p >= 80 ? '#14804a' : p >= 45 ? '#f4c20d' : '#cf1f2e';
    return `<svg class="gauge" viewBox="0 0 108 108"><circle cx="54" cy="54" r="${r}" fill="#fff" stroke="#e2e5e9" stroke-width="10"/>
      <circle cx="54" cy="54" r="${r}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c * p / 100} ${c}" transform="rotate(-90 54 54)"/>
      <circle cx="54" cy="54" r="33" fill="#fff" stroke="#cf1f2e" stroke-width="0"/>
      <text x="54" y="61" text-anchor="middle" font-family="Overpass,Arial" font-weight="900" font-size="25" fill="#1a1e22">${p}%</text></svg>`;
  }
  const bar = (label, v, cls) => `<div class="mod"><span>${label}</span><div class="prog ${cls || ''}"><i style="width:${Math.round(v * 100)}%"></i></div><b>${Math.round(v * 100)}%</b></div>`;

  PB.route(/^\/$/, function (el) {
    const R = PB.readiness();
    const wrong = PB.wrongIds().length;
    const nq = PB.D.q.length;
    let verdict;
    if (R.total >= 85) verdict = 'Ești gata de sală. Mai fă câte o simulare pe zi ca să rămână proaspăt.';
    else if (R.total >= 55) verdict = 'Ești pe drum bun. Mergi pe greșeli și pe simulări până treci constant de 22.';
    else if (R.total > 0) verdict = 'Ai început. Citește capitolele în ordine și fă întrebările de la fiecare.';
    else verdict = 'Începe cu capitolul 1. Fiecare are la final întrebări doar din ce ai citit.';
    const next = PB.D.chapters.find(c => !S.read[c.id]);

    el.innerHTML = `
      <div class="hero">
        <div class="dirsign">
          <h1>Sala B</h1>
          <div class="sub">Examenul teoretic: 26 de întrebări, 30 de minute, treci cu 22.</div>
          <div class="dir-rows">
            <a class="dir-row" href="#/teorie${next ? '/' + next.id : ''}"><span class="arr">${PB.icon('arrowUp')}</span>${next ? 'Teorie: ' + PB.esc(next.t) : 'Teorie: recitește capitolele'}<span class="km">${PB.D.chapters.filter(c => S.read[c.id]).length}/12</span></a>
            <a class="dir-row" href="#/chestionare/examen"><span class="arr">${PB.icon('arrowTR')}</span>Simulare de examen<span class="km">26 î.</span></a>
            <a class="dir-row" href="#/chestionare/greseli"><span class="arr">${PB.icon('arrowTL')}</span>Greșelile mele<span class="km">${wrong}</span></a>
            <a class="dir-row" href="#/jocuri"><span class="arr">${PB.icon('arrowR')}</span>Jocuri: prioritate, indicatoare, cifre<span class="km">4</span></a>
          </div>
        </div>
        <div class="card pad ready">
          <div class="ready-top">${gauge(R.total)}<div><h2>Cât de pregătit ești</h2><p>${verdict}</p></div></div>
          <div class="mods">
            ${bar('Teorie citită', R.read)}
            ${bar('Întrebări știute', R.qk, 'ok')}
            ${bar('Indicatoare știute', R.sk)}
            ${bar('Nivel la simulări', R.exs, 'dash')}
          </div>
          <div class="note">${R.nEx ? `Simulări făcute: <b>${R.nEx}</b>, trecute: <b>${R.passed}</b>.` : 'Nicio simulare încă.'} Întrebări în bancă: <b>${nq}</b>. O întrebare e „știută” după 3 răspunsuri corecte la rând, la distanță.</div>
        </div>
      </div>

      <div class="sec-t">Capitolele, în ordinea programei</div>
      <div class="grid g3">
        ${PB.D.chapters.map(c => {
          const st = PB.chStats(c.id);
          return `<a class="card chap" href="#/teorie/${c.id}">
            <div class="ico">${PB.chIcon(c)}</div>
            <div style="flex:1;min-width:0">
              <div class="nr">CAPITOLUL ${c.n}${S.read[c.id] ? ' · CITIT' : ''}</div>
              <h3>${PB.esc(c.t)}</h3>
              <p>${PB.esc(c.d)}</p>
              <div class="meta"><div class="prog ok"><i style="width:${PB.pct(st.known, st.n)}%"></i></div>${st.known}/${st.n}</div>
            </div></a>`;
        }).join('')}
      </div>

      <div class="sec-t">Jocuri scurte</div>
      <div class="grid g4">
        ${PB.GAMES.map(g => `<a class="card tile" href="#/jocuri/${g.id}"><div class="ti">${g.ico()}</div><h3>${g.t}</h3><p>${g.d}</p></a>`).join('')}
      </div>
      <div class="foot">Conținut scris după OUG 195/2002 (forma din 6.11.2026), Regulamentul aprobat prin HG 1391/2006 și programa oficială. Nu e site oficial. <a href="#/surse">Surse și licențe</a> · <a href="#" id="reset">Șterge progresul</a></div>`;

    PB.$('#reset', el).addEventListener('click', e => {
      e.preventDefault();
      PB.modal(`<h3>Ștergi tot progresul?</h3><p>Se pierd capitolele citite, istoricul întrebărilor și simulările. Nu se poate anula.</p>
        <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-x>Renunț</button><button class="btn red" data-y>Șterge</button></div>`,
        m => { PB.$('[data-x]', m).onclick = PB.closeModal; PB.$('[data-y]', m).onclick = PB.resetAll; });
    });
  });
})(window.PB);
