/* Sala B — fișa cu cifre (de citit în ziua examenului) + surse și licențe */
(function (PB) {
  'use strict';

  /* fiecare rând: [ce, valoare]; valorile verificate în OUG 195/2002 (6.11.2026) și Regulament (19.07.2024) */
  PB.FISA = [
    { t: 'Viteze maxime, categoria B', ico: 'C29_(50)', r: [
      ['În localitate', '50 km/h'],
      ['În localitate, pe sectoare semnalizate', 'max. 80 km/h'],
      ['Autostradă', '130 km/h'],
      ['Drum expres', '120 km/h'],
      ['Drum național european (E)', '100 km/h'],
      ['Celelalte drumuri, în afara localității', '90 km/h'],
      ['Cu remorcă', '−10 km/h'],
      ['Începător (< 1 an), în afara localității', '−20 km/h'],
    ] },
    { t: '30 în localitate / 50 în afara ei', ico: 'A19', r: [
      ['Intersecție nedirijată (fără semafor, polițist, indicatoare)', '30 / 50'],
      ['Curbe și sectoare cu vizibilitate', 'sub 50 m'],
      ['Vizibilitate redusă (ceață, ploaie, ninsoare)', 'sub 100 m'],
      ['Polei, gheață, zăpadă bătătorită, mâzgă, piatră cubică umedă', '30 / 50'],
      ['Indicatorul „Copii”', '07:00–22:00'],
      ['Când schimbi direcția (viraj)', '30 / 50'],
      ['Trecere de pietoni fără semafor, cu vizibilitate redusă', '30 / 50'],
    ] },
    { t: 'Distanțe de reținut', ico: 'C39', r: [
      ['Semnalizezi schimbarea direcției, în localitate', 'cu 50 m'],
      ['Semnalizezi schimbarea direcției, în afara localității', 'cu 100 m'],
      ['Ocupi banda pentru viraj (fără marcaje)', 'cu 50 m'],
      ['Oprirea interzisă: de colțul intersecției', 'sub 25 m'],
      ['Oprirea interzisă: înainte și după calea ferată', 'sub 50 m'],
      ['Oprirea interzisă: înainte și după trecerea de pietoni', 'sub 25 m'],
      ['Oprirea interzisă: înainte și după stația de autobuz, tramvai', 'sub 25 m'],
      ['Staționarea interzisă pe drumuri mai înguste de', '6 m'],
      ['Oprirea interzisă: curbe, vizibilitate', 'sub 50 m'],
      ['Depășirea interzisă: înainte de calea ferată', 'sub 50 m'],
      ['Avertizare sonoră față de pietoni', 'de la 25 m'],
      ['Triunghiul reflectorizant, în spatele mașinii', 'min. 30 m'],
      ['Mers înapoi: distanța maximă', '50 m'],
      ['Distanța față de mașina din față (sfat de conducere preventivă)', 'min. 2 secunde'],
      ['Indicatorul de avertizare stă înaintea pericolului: în localitate', 'max. 50 m'],
      ['… în afara localității', '100–250 m'],
      ['… pe autostradă și drum expres', '500–1.000 m'],
    ] },
    { t: 'Alcool', ico: 'lege', r: [
      ['Alcool în aer expirat: contravenție', 'până la 0,40 mg/l'],
      ['Alcoolemie: infracțiune', 'peste 0,80 g/l'],
      ['Refuzul testării sau al recoltării', 'infracțiune'],
    ] },
    { t: 'Puncte de penalizare', ico: 'C35', r: [
      ['Permis suspendat la', '15 puncte'],
      ['Durata suspendării, prima dată', '30 de zile'],
      ['Punctele se șterg după', '6 luni'],
      ['Viteză +10…20 km/h, centură, faza lungă greșit', '2 puncte'],
      ['Viteză +21…30 km/h, staționare neregulamentară', '3 puncte'],
      ['Viteză +31…40 km/h, telefonul fără „mâini libere”', '4 puncte'],
      ['Viteză +41…50 km/h', '6 puncte'],
    ] },
    { t: 'Amenzi: clasele', ico: 'lege', r: [
      ['Clasa I', '2–3 p.-a.'],
      ['Clasa a II-a', '4–5 p.-a.'],
      ['Clasa a III-a', '6–8 p.-a.'],
      ['Clasa a IV-a', '9–20 p.-a.'],
      ['Clasa a V-a (doar persoane juridice)', '21–100 p.-a.'],
      ['Plătești jumătate din minim dacă plătești în', '15 zile'],
      ['Un punct-amendă = 5% din salariul minim brut', '5%'],
    ] },
  ];

  PB.route(/^\/fisa$/, function (el) {
    const ic = k => /^[A-Z][0-9]/.test(k) ? PB.signImg(k) : PB.icon(k);
    el.innerHTML = `<div class="ph"><div><h1>Fișa cu cifre</h1><p>Toate cifrele pe o pagină. Citește-o în ziua examenului, apoi joacă o rundă de „Cifrele”.</p></div><a class="btn" href="#/jocuri/cifre">${PB.icon('play')}Joacă „Cifrele”</a></div>
      <div class="fisa-grid">${PB.FISA.map(b => `<div class="card fisa"><h3>${ic(b.ico)}${PB.esc(b.t)}</h3><ul>${b.r.map(r => `<li><span>${PB.fmt(r[0])}</span><span class="v">${PB.esc(r[1])}</span></li>`).join('')}</ul></div>`).join('')}</div>
      <p class="note" style="margin-top:14px">p.-a. = puncte-amendă. Valorile sunt luate din textul legii în forma actuală; detaliile și excepțiile sunt în capitolele de teorie.</p>`;
  });

  PB.route(/^\/surse$/, function (el) {
    el.innerHTML = `<div class="ph"><div><h1>Surse și licențe</h1></div></div>
      <div class="card pad th-body" style="max-width:820px">
        <h3 style="margin-top:0">Legislație</h3>
        <ul>
          <li>OUG 195/2002 privind circulația pe drumurile publice, forma consolidată la 6.11.2026 (legislatie.just.ro).</li>
          <li>Regulamentul de aplicare a OUG 195/2002, aprobat prin HG 1391/2006, forma consolidată la 19.07.2024 (legislatie.just.ro).</li>
          <li>Programa de pregătire pentru categoria B: OMT 733/2013, anexa 4.</li>
          <li>Formatul examenului: simulatorul DGPCI (dgpci.mai.gov.ro/dlexam).</li>
        </ul>
        <p class="note">Site-ul nu e oficial. Întrebările sunt scrise de la zero după textul legii; cele marcate „Apărută la simularea oficială” au apărut la simulatorul public DGPCI și sunt reformulate, fără imaginile originale.</p>
        <h3>Imaginile indicatoarelor</h3>
        <p>Indicatoarele rutiere vin de pe <b>Wikimedia Commons</b> (fișierele „RO road sign …”). Majoritatea sunt sub licența <b>CC BY-SA 4.0</b> sau <b>CC BY-SA 3.0</b>, câteva în domeniul public sau CC0. Am păstrat desenele neschimbate, doar le-am redenumit după cod (de exemplu A01).</p>
        <p class="note">Autorii fiecărui fișier sunt trecuți pe pagina lui de pe Commons: commons.wikimedia.org/wiki/File:RO_road_sign_&lt;cod&gt;.svg. Licențe: creativecommons.org/licenses/by-sa/4.0 și /by-sa/3.0.</p>
        <h3>Schițele</h3>
        <p>Intersecțiile și drumurile sunt desenate de la zero, în cod.</p>
      </div>`;
  });
})(window.PB);
