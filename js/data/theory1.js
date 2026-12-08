/* Sala B — teoria, capitolele 1–6. Fiecare cifră e verificată în OUG 195/2002 și în Regulamentul HG 1391/2006 (forma din 2024–2026). */
(function (PB) {
  'use strict';
  const T = PB.T;

  /* ---------- desene mici pentru teorie ---------- */
  /* semafor: r, ry, y, yb (galben intermitent), g, gs (roșu + săgeată verde la dreapta) */
  const SEM = function (st) {
    const on = c => st === c || (st === 'ry' && (c === 'r' || c === 'y')) || (st === 'gs' && c === 'r');
    const blink = st === 'yb' ? '<circle cx="22" cy="44" r="13" fill="none" stroke="#ffcc00" stroke-width="2.5" opacity=".75"/><circle cx="22" cy="44" r="17" fill="none" stroke="#ffcc00" stroke-width="1.5" opacity=".35"/>' : '';
    const arrow = st === 'gs' ? `<g transform="translate(52,72)"><rect x="-14" y="-12" width="28" height="24" rx="5" fill="#1f2327" stroke="#fff" stroke-width="1.5"/><circle r="9" fill="#34c759"/><path d="M-5 0h8M0-4l4 4-4 4" stroke="#0b2a14" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : '';
    return `<svg class="sg" viewBox="0 0 70 90" width="70" height="90" aria-hidden="true">
      <rect x="10" y="4" width="24" height="80" rx="7" fill="#1f2327"/>
      <circle cx="22" cy="20" r="8.5" fill="${on('r') ? '#ff3b30' : '#4a2626'}"/>
      <circle cx="22" cy="44" r="8.5" fill="${on('y') || st === 'yb' ? '#ffcc00' : '#4a4426'}"/>
      <circle cx="22" cy="68" r="8.5" fill="${on('g') ? '#34c759' : '#24402c'}"/>${blink}${arrow}</svg>`;
  };
  /* polițistul văzut din față: up, h (brațe orizontal), side (văzut din profil, cu brațele jos), lent, rot, noapte */
  const POL = function (p) {
    const body = `<circle cx="45" cy="20" r="9" fill="#f1c9a5" stroke="#1f2327" stroke-width="1.5"/>
      <rect x="35" y="8" width="20" height="6" rx="2" fill="#1f3b70"/><rect x="33" y="12" width="24" height="3" fill="#1f3b70"/>
      <rect x="35" y="30" width="20" height="30" rx="4" fill="#1f3b70"/><rect x="35" y="36" width="20" height="5" fill="#d6ff3a"/>
      <rect x="37" y="60" width="7" height="24" rx="2" fill="#1f2327"/><rect x="46" y="60" width="7" height="24" rx="2" fill="#1f2327"/>`;
    const arm = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f3b70" stroke-width="6" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="3.5" fill="#fff" stroke="#1f2327"/>`;
    let a = '';
    if (p === 'up') a = arm(55, 33, 60, 2) + arm(35, 33, 31, 58);
    else if (p === 'h') a = arm(35, 34, 6, 34) + arm(55, 34, 84, 34);
    else if (p === 'side') a = arm(36, 33, 33, 58) + arm(54, 33, 57, 58);
    else if (p === 'lent') a = arm(55, 34, 84, 38) + arm(35, 33, 31, 58) + '<path d="M84 22v8M84 46v8M81 25l3-3 3 3M81 51l3 3 3-3" stroke="#cf1f2e" stroke-width="2" fill="none"/>';
    else if (p === 'rot') a = arm(55, 33, 72, 14) + arm(35, 33, 31, 58) + '<path d="M78 4a14 14 0 1 1-18 4" stroke="#cf1f2e" stroke-width="2" fill="none"/><path d="M58 3l2 6 6-2" stroke="#cf1f2e" stroke-width="2" fill="none"/>';
    else if (p === 'noapte') a = arm(55, 34, 74, 40) + arm(35, 33, 31, 58) + '<rect x="72" y="22" width="5" height="22" rx="2" fill="#ff3b30"/><path d="M84 18v34M81 21l3-3 3 3M81 49l3 3 3-3" stroke="#cf1f2e" stroke-width="1.6" fill="none"/>';
    return `<svg class="sg" viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><rect width="90" height="90" fill="#eef1f4" rx="8"/>${a}${body}</svg>`;
  };
  /* marcaje văzute de sus, sensul tău = de jos în sus, pe banda din dreapta */
  const MK = function (k) {
    const road = '<rect width="120" height="90" fill="#5b636b"/>';
    const car0 = y => `<g transform="translate(84,${y})"><rect x="-8" y="-13" width="16" height="26" rx="4" fill="#0b4f9c" stroke="#fff" stroke-width="1.2"/><rect x="-6" y="-8" width="12" height="6" rx="1.5" fill="#cfe0f5"/></g>`;
    const car = car0(k === 'stop' || k === 'cedeaza' ? 74 : 58);
    const dash = x => `<line x1="${x}" y1="0" x2="${x}" y2="90" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>`;
    const full = (x, c) => `<line x1="${x}" y1="0" x2="${x}" y2="90" stroke="${c || '#fff'}" stroke-width="3"/>`;
    let m = '';
    if (k === 'cont') m = full(60);
    else if (k === 'disc') m = dash(60);
    else if (k === 'dublu') m = full(57) + full(63);
    else if (k === 'mixt-d') m = dash(57) + full(63);   /* lângă tine discontinuă: ai voie */
    else if (k === 'mixt-c') m = full(57) + dash(63);   /* lângă tine continuă: nu ai voie */
    else if (k === 'stop') m = dash(60) + '<rect x="62" y="28" width="56" height="5" fill="#fff"/><text x="90" y="52" font-size="12" font-weight="800" fill="#fff" text-anchor="middle" font-family="Overpass,Arial">STOP</text>';
    else if (k === 'cedeaza') m = dash(60) + '<line x1="62" y1="30" x2="118" y2="30" stroke="#fff" stroke-width="5" stroke-dasharray="7 5"/><path d="M78 38h24l-12 18z" fill="none" stroke="#fff" stroke-width="3"/>';
    else if (k === 'zigzag') m = dash(60) + '<polyline points="116,0 108,10 116,20 108,30 116,40 108,50 116,60 108,70 116,80 108,90" fill="none" stroke="#ffcc00" stroke-width="3"/>';
    else if (k === 'galben') m = full(60, '#ffcc00') + '<line x1="40" y1="0" x2="40" y2="90" stroke="#fff" stroke-width="3" opacity=".35"/>';
    else if (k === 'hasura') m = full(48) + full(72) + [8, 26, 44, 62, 80].map(y => `<line x1="48" y1="${y + 10}" x2="72" y2="${y - 4}" stroke="#fff" stroke-width="3"/>`).join('');
    else if (k === 'bordura') m = dash(60) + '<rect x="114" y="0" width="6" height="90" fill="#ffcc00"/>';
    else if (k === 'sageti') m = full(60) + '<path d="M84 80V40M76 50l8-12 8 12" stroke="#fff" stroke-width="4" fill="none"/><path d="M84 52h12M92 46l6 6-6 6" stroke="#fff" stroke-width="3.5" fill="none"/>';
    return `<svg class="sg" viewBox="0 0 120 90" width="120" height="90" aria-hidden="true">${road}${m}${k === 'hasura' || k === 'sageti' ? '' : car}</svg>`;
  };
  /* rând de desene cu explicații (aceeași formă ca T.figs) */
  const row = list => `<div class="figs draw">${list.map(f => `<div class="fig">${f[0]}<span>${f[1]}</span>${f[2] ? `<small>${f[2]}</small>` : ''}</div>`).join('')}</div>`;
  PB.DRAW = { SEM, POL, MK, row };

  /* ===================== 1. SEMNALIZAREA RUTIERĂ ===================== */
  PB.D.theory.semnalizare = {
    lead: 'Capitolul din care vin cele mai multe întrebări. Pe drum primești ordine din mai multe locuri deodată: un polițist, un semafor, un indicator, o linie pe asfalt. Trebuie să știi **pe cine asculți când se contrazic** și ce înseamnă fiecare semnal.',
    sec: [
      { t: 'Pe cine asculți primul', h: `
        <p>Când semnalele se bat cap în cap, legea spune exact ordinea (OUG art. 31). Cel de sus câștigă mereu:</p>
        ${T.tbl(['Ordinea', 'Cine îți dă semnalul', 'Exemplu'], [
          ['==1==', '**Polițistul** rutier (semnale, indicații, dispoziții)', 'Polițistul îți face semn să treci, deși ai roșu: treci.'],
          ['==2==', '**Girofarul + sirena** vehiculelor cu regim prioritar', 'Ai verde, dar vine ambulanța cu sirenă: îi faci loc.'],
          ['==3==', '**Semnalizarea temporară** (indicatoare galbene, panouri electronice)', 'Indicatorul galben de lucrări arată 30, cel alb permanent 50: mergi cu 30.'],
          ['==4==', '**Semafoarele** (semnale luminoase sau sonore)', 'Semaforul e verde, dar la intrare ai „Cedează trecerea”: te iei după semafor.'],
          ['==5==', '**Indicatoarele**', 'Marcajul arată o bandă, indicatorul alta: asculți de indicator.'],
          ['==6==', '**Marcajele**', 'Marcajul galben de lucrări bate marcajul alb obișnuit.'],
          ['==7==', '**Regulile de circulație**', 'Prioritatea de dreapta contează doar dacă nu e nimic din cele de mai sus.'],
        ])}
        ${T.mem('<p><b>„De la om spre asfalt”</b>: omul (polițistul) → mașina cu sirenă → ce s-a pus azi (temporar, galben) → ce se aprinde (semaforul) → ce stă pe stâlp (indicatorul) → ce e vopsit pe jos (marcajul) → ce ai în cap (regulile).</p>')}
        ${T.trap('<p>Semaforul funcționează normal, iar la intrarea în intersecție e și un indicator „Oprire” sau „Cedează trecerea”. Nu oprești la verde: <b>semaforul e mai sus decât indicatorul</b>. Indicatorul contează doar când semaforul e stins sau are galben intermitent.</p><p>Dar indicatoarele <b>din interiorul</b> intersecției (de exemplu „Interzis la stânga”) le respecți și când intri pe verde (Regulament art. 57).</p>')}
      ` },
      { t: 'Semnalele polițistului', h: `
        <p>Polițistul e pe primul loc. Gesturile lui (Regulament art. 88) se întreabă aproape la fiecare test:</p>
        ${row([
          [POL('up'), 'Brațul ridicat vertical', '„Atenție, oprire” pentru toți cei care se apropie. Nu pentru cei care nu mai pot opri în siguranță și nici pentru cei deja intrați în intersecție.'],
          [POL('h'), 'Brațele întinse orizontal', '„Oprire” pentru cei din direcțiile tăiate de brațe: din fața și din spatele lui. Cei din stânga și din dreapta lui pot trece.'],
          [POL('side'), 'Brațele coborâte, după semnalul orizontal', 'Tot „oprire” pentru cei din față sau din spate.'],
          [POL('lent'), 'Brațul balansat în sus și în jos, palma spre sol', 'Reduci viteza.'],
          [POL('rot'), 'Rotirea vioaie a brațului', 'Mărești viteza (pietonii grăbesc traversarea).'],
          [POL('noapte'), 'Noaptea, lumină roșie sau baston balansat vertical', '„Oprire” pentru cei spre care e îndreptat.'],
        ])}
        ${T.mem('<p><b>Pieptul sau spatele polițistului = zid.</b> Când are brațele orizontal sau coborâte: dacă îi vezi pieptul sau spatele, oprești; dacă îl vezi din profil (brațul îți arată drumul), treci. Brațul ridicat vertical oprește pe toată lumea care se apropie.</p>')}
        <p><b>Polițistul din mașină</b> (Regulament art. 92): brațul scos pe partea <b>dreaptă</b> a mașinii poliției înseamnă oprire pentru cei din spatele ei. Pe partea <b>stângă</b>: oprire pentru cei de pe banda din stânga, din același sens sau din sens opus.</p>
        <p><b>Mai trebuie să oprești</b> la semnalele (art. 89): polițiștilor de frontieră, îndrumătorilor de circulație ai armatei, <b>agenților de cale ferată</b> la trecerile la nivel, personalului din zona lucrărilor, <b>patrulelor școlare</b> la trecerile de lângă școli și <b>nevăzătorului care ridică bastonul alb</b> când traversează.</p>
        ${T.trap('<p>Ești deja în mijlocul intersecției când polițistul ridică brațul vertical. Nu frânezi în mijloc: <b>îți continui drumul</b> și eliberezi intersecția.</p>')}
      ` },
      { t: 'Semaforul', h: `
        <p>Semaforul pentru vehicule are trei culori, de sus în jos: <b>roșu, galben, verde</b> (art. 47).</p>
        ${row([
          [SEM('r'), 'Roșu', 'Trecerea interzisă. Oprești înaintea liniei de oprire sau a trecerii de pietoni; dacă nu există, în dreptul semaforului.'],
          [SEM('ry'), 'Roșu + galben', 'Urmează verdele. Încă nu ai voie să pleci.'],
          [SEM('g'), 'Verde', 'Poți trece, dar respecți și indicatoarele din intersecție și prioritățile (cine virează cedează).'],
          [SEM('y'), 'Galben după verde', 'Nu mai treci de linie. Excepție: ești atât de aproape încât nu mai poți opri în siguranță.'],
          [SEM('yb'), 'Galben intermitent', 'Poți trece, cu viteză redusă, respectând indicatoarele și regulile de acolo (ca și cum semaforul n-ar exista).'],
          [SEM('gs'), 'Săgeată verde intermitentă spre dreapta', 'Poți merge spre dreapta oricare ar fi culoarea semaforului, dar cedezi celor care au verde.'],
        ])}
        <p><b>Săgețile negre</b> desenate pe lampa roșie sau verde limitează semnalul doar la direcția arătată (art. 49). Săgeata pentru înainte are vârful în sus.</p>
        <p>Când semaforul e montat <b>deasupra unei benzi</b>, el se adresează doar acelei benzi (art. 48).</p>
        <p><b>Benzi reversibile</b> (art. 56): deasupra benzii, <b>X roșu</b> = nu ai voie pe bandă, <b>săgeată verde în jos</b> = ai voie. Săgeata galbenă sau albă oblică în jos îți spune să treci pe banda arătată de ea, pentru că a ta urmează să se închidă.</p>
        <p><b>Tramvaiul</b> are semafor cu lumini <b>albe</b>: trei sus și una jos (art. 50). Cele trei de sus aprinse împreună înseamnă oprire pentru tramvai.</p>
        <p>La ieșirea din intersecție poate fi un <b>semafor cu galben intermitent</b>, uneori cu un pieton desenat (art. 62): atenție, urmează o trecere de pietoni.</p>
        <p><b>Pentru pietoni</b> (art. 58–60): verde și roșu. Verdele care începe să clipească = timpul se termină. Pietonul care e deja pe trecere grăbește pasul, iar cel care n-a pornit nu mai are voie să pornească.</p>
        ${T.trap('<p>Semaforul are galben intermitent, iar lângă el e indicatorul „Cedează trecerea”. Cedezi! Galbenul intermitent nu îți dă prioritate, doar îți spune „uită-te la indicatoare și reguli”.</p><p>Săgeata verde suplimentară <b>nu</b> îți dă prioritate față de cei care au verde, inclusiv față de pietoni.</p>')}
      ` },
      { t: 'Girofarul și sirena', h: `
        <p>Vehiculele cu regim de circulație prioritară au lumini care clipesc (OUG art. 32 și 37):</p>
        ${T.tbl(['Lumina', 'Cine o are', 'Ce faci'], [
          ['**Roșie** + sirenă', 'Poliția și pompierii (de exemplu coloanele oficiale)', '**Oprești imediat** pe acostament sau cât mai aproape de marginea drumului.'],
          ['**Albastră** + sirenă', 'Poliția, ambulanța, pompierii, jandarmeria și alții, în misiune urgentă', '**Reduci viteza**, mergi cât mai aproape de margine și le **acorzi prioritate**.'],
          ['**Galbenă**', 'Vehicule agabaritice, de deszăpezire, de lucrări, de tractare', 'Circuli **cu atenție**. Nu au prioritate.'],
        ])}
        ${T.mem('<p><b>Roșu = stop, ca la semafor.</b> Albastru = lasă-l să treacă. Galben = atenție.</p>')}
        ${T.trap('<p>Doar girofarul albastru <b>fără sirenă</b> nu înseamnă regim prioritar (Regulament art. 91): mașina nu are prioritate față de tine.</p><p>Pe lângă o <b>coloană oficială</b> nu ai voie să te intercalezi sau să te atașezi de ea. O depășești doar dacă polițistul îți face semn (art. 93).</p>')}
        <p>Cât timp trec aceste vehicule, nici pietonii nu au voie să traverseze.</p>
      ` },
      { t: 'Indicatoarele: familii și forme', h: `
        <p>Indicatoarele sunt de patru feluri (Regulament art. 64). Le recunoști după formă și culoare înainte să citești ce scrie pe ele:</p>
        ${T.figs([
          ['A33', 'De avertizare', 'Triunghi cu chenar roșu: urmează un pericol.'],
          ['B01', 'De prioritate', 'Forme unice: triunghi întors, octogon, romb.'],
          ['C27', 'De interzicere / restricție', 'Rotund, cu chenar roșu.'],
          ['D01', 'De obligare', 'Rotund, albastru.'],
          ['G06', 'De orientare și informare', 'Dreptunghiuri, de obicei albastre sau verzi.'],
        ])}
        <p><b>Unde se pun</b> (art. 65): de regulă pe partea <b>dreaptă</b>. Unde nu se văd din timp, pot fi repetate pe stânga, deasupra drumului, pe refugiu sau dincolo de intersecție.</p>
        <p><b>Indicatorul deasupra unei benzi</b> e doar pentru banda aceea (art. 66 alin. 2). Altfel, e pentru toată lățimea drumului pe sensul tău.</p>
        <p><b>Panoul adițional</b> de sub indicator precizează, completează sau limitează sensul indicatorului (de exemplu orele, distanța, categoria de vehicule).</p>
        <p><b>Indicatoarele temporare</b> (de lucrări) au <b>fond galben</b> în loc de alb (art. 67) și sunt mai sus în ordinea de prioritate decât cele permanente.</p>
      ` },
      { t: 'De unde și până unde e valabil un indicator', h: `
        ${T.tbl(['Tipul', 'De unde', 'Până unde'], [
          ['**Avertizare**', 'Din locul unde e pus, înaintea pericolului', 'Până treci de pericol. La sectoarele lungi, cât arată panoul adițional'],
          ['**Interzicere / restricție**', '**Din dreptul** indicatorului', 'Până la **cea mai apropiată intersecție**, dacă nu e alt indicator de sfârșit sau un panou cu lungimea'],
          ['**Interzicere / restricție** pus lângă „Intrare în localitate”', 'Din dreptul indicatorului', 'Până la „Ieșire din localitate”'],
        ])}
        <p><b>Cât de departe se pun indicatoarele de avertizare</b> față de pericol (art. 66 alin. 4):</p>
        ${T.tbl(['Unde', 'Distanța'], [
          ['În localitate', 'cel mult ==50 m=='],
          ['În afara localității', 'între ==100 și 250 m=='],
          ['Pe autostradă și drum expres', 'între ==500 și 1.000 m==, mereu cu panou adițional cu distanța'],
        ])}
        ${T.mem('<p><b>50 · 100–250 · 500–1.000</b>: cu cât mergi mai repede, cu atât afli mai devreme.</p>')}
        ${T.ex('<p>Treci pe lângă {{C27}} „Depășirea interzisă”. După 300 m ajungi într-o intersecție și treci de ea. Dacă nu e alt indicator după intersecție, <b>poți depăși din nou</b> (respectând celelalte reguli).</p>')}
        ${T.trap('<p>{{C29_(50)}} pus <b>pe același stâlp cu indicatorul de intrare în localitate</b> nu se termină la prima intersecție: e valabil pe drumul respectiv până ieși din localitate.</p>')}
      ` },
      { t: 'Calea ferată: când e interzis', h: `
        <p>La trecerile la nivel cu calea ferată (art. 69–71) circulația e interzisă chiar dacă apare <b>doar una</b> dintre aceste semnalizări:</p>
        ${T.ul([
          'se aprinde <b>o singură</b> lumină roșie intermitentă;',
          'merge semnalul sonor;',
          '<b>o singură semibarieră</b> e coborâtă orizontal;',
          'barierele sunt <b>în curs de coborâre sau de ridicare</b>.',
        ])}
        <p>Lumina <b>albă intermitentă</b> de la calea ferată arată că instalația funcționează și că nu vine trenul. Când se stinge și se aprind luminile roșii, oprești.</p>
        <p>Trecerea <b>fără bariere</b> are indicatorul cu crucea (simplă sau dublă) și indicatorul „Oprire”. Oprești de fiecare dată.</p>
        ${T.figs([
          ['A41', 'Urmează o trecere cu bariere', ''],
          ['A42', 'Urmează o trecere fără bariere', ''],
          ['A49', 'Trecere cu o cale ferată simplă, fără bariere', 'Chiar la linie.'],
          ['A50', 'Trecere cu o cale ferată dublă, fără bariere', ''],
          ['A44', 'Panouri suplimentare', 'Trei bare, două, apoi una: te apropii tot mai mult de calea ferată.'],
        ])}
        ${T.trap('<p>Bariera se ridică, dar nu e încă sus. Nu treci: <b>barierele în mișcare</b> înseamnă tot interzis.</p>')}
      ` },
      { t: 'Marcajele de pe asfalt', h: `
        <p>Marcajele de pe carosabil sunt de regulă <b>albe</b>. <b>Galbene</b> sunt cele temporare din zona lucrărilor, care au prioritate față de cele albe, și liniile care interzic staționarea (art. 80 și 83).</p>
        ${row([
          [MK('cont'), 'Linie continuă', 'Nu ai voie să o calci sau să treci peste ea (art. 77).'],
          [MK('dublu'), 'Linie continuă dublă', 'La fel, nu o treci. Se folosește mai ales la drumurile cu două benzi pe sens.'],
          [MK('disc'), 'Linie discontinuă', 'Poți trece peste ea dacă manevra o cere (art. 78).'],
          [MK('mixt-d'), 'Continuă + discontinuă, discontinua spre tine', 'Respecți linia <b>cea mai apropiată</b> de tine: aici poți trece.'],
          [MK('mixt-c'), 'Continuă + discontinuă, continua spre tine', 'Linia de lângă tine e continuă: nu treci.'],
          [MK('stop'), 'Linie transversală continuă', 'Linia de oprire: la „Oprire”, la semafor, la calea ferată.'],
          [MK('cedeaza'), 'Linie transversală discontinuă + triunghi', 'Linia până la care avansezi când trebuie să cedezi trecerea.'],
          [MK('zigzag'), 'Zig-zag pe margine', 'Staționarea interzisă. Cu „Bus”, „Taxi” sau „Tram”: stație.'],
          [MK('bordura'), 'Linie continuă pe bordură (de obicei galbenă)', 'Staționarea interzisă pe partea aceea de drum (art. 77 alin. 3).'],
          [MK('hasura'), 'Linii paralele (hașuri) cu contur', 'Spațiu interzis circulației. Nu intri pe el.'],
          [MK('sageti'), 'Săgeți pe bandă', 'Între linii continue, săgeata te <b>obligă</b> la direcția arătată.'],
          [MK('galben'), 'Marcaj galben', 'Temporar, pentru lucrări. Are prioritate față de cel alb.'],
        ])}
        <p><b>Linia discontinuă dublă</b> marchează benzile reversibile (art. 79), împreună cu semafoarele cu X roșu și săgeată verde de deasupra lor.</p>
        <p>Pe un drum cu o bandă pe sens, între cele două indicatoare „Copii”, linia dintre sensuri e <b>continuă</b>.</p>
        <p><b>Săgeata oblică de repliere</b> (doar în afara localității, pe drumurile cu o bandă pe sens) te obligă să treci pe banda arătată de ea: de obicei urmează linia continuă.</p>
        ${T.trap('<p>Marcajul alb arată o bandă, iar marcajul galben de lucrări arată alt traseu. Mergi după <b>cel galben</b>.</p><p>Linia continuă de pe bordură sau de la marginea carosabilului interzice <b>staționarea</b>, nu și oprirea.</p>')}
      ` },
    ],
    sum: [
      'Ordinea: **polițist → girofar și sirenă → temporare (galbene) → semafor → indicatoare → marcaje → reguli**.',
      'Pieptul sau spatele polițistului = oprești. Profilul = treci.',
      'Galben intermitent = te iei după indicatoare și reguli. Săgeata verde suplimentară = treci, dar cedezi celor cu verde.',
      'Roșu + sirenă = oprești. Albastru + sirenă = reduci viteza și le faci loc. Albastru fără sirenă = fără prioritate.',
      'Interdicțiile țin de la indicator până la prima intersecție (sau până ieși din localitate, dacă sunt la intrare).',
      'Avertizarea: ==50 m== în localitate, ==100–250 m== în afara ei, ==500–1.000 m== pe autostradă.',
      'Calea ferată: o singură lumină roșie, sunetul sau o singură semibarieră = interzis.',
      'Respecți linia cea mai apropiată de tine. Galbenul de lucrări bate albul.',
    ],
  };
  /* ===================== 2. POZIȚIA PE DRUM ȘI DISTANȚA ===================== */
  PB.D.theory.pozitie = {
    lead: 'Pe ce bandă ai voie să mergi, cum treci de pe una pe alta, unde te așezi înainte de intersecție și cât stai în spatele altuia. Puține cifre, dar câteva reguli care par pe dos.',
    sec: [
      { t: 'Pe ce bandă mergi', h: `
        <p>Mergi pe partea <b>dreaptă</b> a drumului, cât mai aproape de marginea carosabilului (OUG art. 41). Benzile se numără <b>de la dreapta spre stânga</b>: banda 1 e cea de lângă bordură. Pe autostradă, banda de urgență nu se numără.</p>
        <p>Pe un drum cu mai multe benzi pe sens folosești benzile după trafic și viteză, dar <b>revii pe banda din dreapta</b> ori de câte ori poți (OUG art. 42, Regulament art. 101). Excepție: banda din dreapta e rezervată vehiculelor lente sau transportului public.</p>
        ${T.tbl(['Cine', 'Pe ce bandă'], [
          ['Vehiculele grele, lente, agabaritice', 'Doar pe banda din dreapta, dacă nu au o bandă a lor (art. 102)'],
          ['Autobuzele, troleibuzele', 'Pe banda rezervată, dacă există (art. 104). Pe ea pot merge și vehiculele cu regim prioritar în misiune'],
          ['Motocicletele și mopedele', 'Pe banda rezervată transportului în comun doar dacă administratorul drumului permite (OUG art. 43)'],
          ['Toată lumea, pe drumul cu linie de tramvai lângă axă', 'Poți folosi banda cu șine (dacă drumul are cel mult două benzi pe sens plus ea), dar o eliberezi când vine tramvaiul (art. 103)'],
        ])}
        ${T.figs([['F14', 'Bandă rezervată autobuzelor', 'Autoturismul nu circulă pe ea.']])}
        <p>Când te întâlnești cu cineva din sens opus, păstrezi o <b>distanță laterală suficientă</b> și mergi cât mai aproape de marginea din dreapta a benzii tale (OUG art. 47).</p>
        <p>Obstacolele și amenajările din mijlocul drumului (insule, stâlpi) le ocolești <b>prin dreapta</b> (art. 110 alin. 3).</p>
      ` },
      { t: 'Semnalizarea manevrelor', h: `
        <p>Semnalizezi <b>din timp</b>, te asiguri și ții semnalizarea <b>pe toată durata manevrei</b> (OUG art. 54). Cu semnalizarea pornești înainte de (Regulament art. 116):</p>
        ${T.ul([
          'orice schimbare a direcției, viraj la dreapta sau la stânga, întoarcere;',
          'trecerea pe altă bandă;',
          'ieșirea dintr-un rând de mașini parcate sau intrarea în el;',
          '<b>punerea în mișcare</b> de pe loc și <b>oprirea</b>;',
          'depășirea.',
        ])}
        ${T.tbl(['Unde', 'Pornești semnalizarea cu cel puțin'], [
          ['În localitate', '==50 m== înainte de manevră'],
          ['În afara localității', '==100 m== înainte de manevră'],
        ])}
        <p>Frânarea se vede din spate prin <b>lumina roșie de frână</b>. Fără motiv întemeiat nu ai voie să frânezi brusc sau să oprești neașteptat (art. 122).</p>
        ${T.trap('<p>Semnalizarea <b>nu îți dă niciun drept</b>. Doar îi anunță pe ceilalți. Treci pe altă bandă numai după ce te-ai asigurat că nu încurci pe nimeni.</p>')}
      ` },
      { t: 'Când doi vor pe aceeași bandă', h: `
        <p>Două situații care se întreabă des, cu răspunsul „pe dos” față de prioritatea de dreapta:</p>
        ${T.tbl(['Situația', 'Cine cedează'], [
          ['Drum cu ==3== sau mai multe benzi pe sens. Tu ești pe banda 1, altul pe banda 3. Amândoi vreți pe banda 2 dintre voi.', '<b>Tu, cel din dreapta</b>, îl lași pe cel din stânga (Regulament art. 106 alin. 1).'],
          ['Banda ta se termină (drumul se îngustează) și treci pe banda din stânga.', '<b>Tu</b> îi lași pe cei care merg deja pe banda din stânga (art. 106 alin. 2).'],
        ])}
        ${T.mem('<p><b>Banda din mijloc e a celui din stânga.</b> Iar banda care continuă e a celui care e deja pe ea.</p>')}
      ` },
      { t: 'Încadrarea înainte de intersecție', h: `
        <p>Te așezi pe banda potrivită direcției tale cu <b>cel puțin ==50 m== înainte de intersecție</b> (Regulament art. 107). Săgețile de pe banda delimitată de linii continue te <b>obligă</b> să mergi unde arată (art. 109).</p>
        <p>Unde <b>nu sunt marcaje</b> pentru benzi:</p>
        ${T.tbl(['Vrei să', 'Te așezi'], [
          ['Virezi la **dreapta**', 'Pe rândul de lângă bordură sau acostament'],
          ['Virezi la **stânga**', 'Pe rândul de lângă axa drumului (de lângă marcajul dintre sensuri)'],
          ['Virezi la **stânga pe un drum cu sens unic**', 'Pe rândul de lângă <b>bordura din stânga</b>'],
          ['Mergi **înainte**', 'Pe oricare rând'],
        ])}
        ${T.scene({ veh: [{ id: 'A', me: true, from: 'S', go: 'L' }, { id: 'B', from: 'N', go: 'L' }], note: 'Amândoi virați la stânga' }, 'Tu și B veniți din sensuri opuse și virați amândoi la stânga: fiecare virează prin stânga centrului intersecției (înainte de el), prin fața celuilalt, fără să vă tăiați drumurile (art. 110).')}
        <p><b>Cu tramvai în intersecție</b>: dacă între șina din dreapta și trotuar nu e loc de două rânduri, toți merg pe un singur rând și lasă liberă calea tramvaiului.</p>
        <p><b>Tramvaiul oprit în stație fără refugiu</b>: oprești în spatele lui, în ordinea sosirii, și pornești doar după ce i s-au închis ușile și nu pui în pericol pietonii (art. 107 alin. 4).</p>
        ${T.trap('<p>Ai verde, dar în intersecție e aglomerat și știi că ai rămâne blocat în mijlocul ei. <b>Nu intri</b>, chiar dacă semaforul sau indicatorul îți permite (art. 105).</p>')}
        ${T.info('<p>În <b>sensul giratoriu</b> respecți regulile de circulație pe benzi, semnalizezi din timp ieșirea și te asiguri că nu încurci pe nimeni (art. 107 alin. 1¹). Mai multe despre giratoriu în capitolul 4.</p>')}
      ` },
      { t: 'Distanța față de cel din față', h: `
        <p>Legea nu dă o cifră: îți cere o <b>distanță suficientă</b> ca să nu te lovești de cel din față dacă frânează (OUG art. 51). Unde e pus indicatorul de mai jos, intervalul minim e cel scris pe el.</p>
        ${T.figs([['C23', 'Interzicerea circulației fără păstrarea intervalului minim', 'Respecți cel puțin distanța scrisă.']])}
        ${T.mem('<p><b>Regula celor 2 secunde</b> (sfat de conducere preventivă, nu cifră din lege): alegi un reper pe marginea drumului. Când mașina din față trece de el, numeri „o mie unu, o mie doi”. Dacă ajungi la reper înainte să termini, ești prea aproape. Pe ploaie sau polei, dublezi.</p>')}
      ` },
      { t: 'Claxonul și semnalele cu brațul', h: `
        <p><b>Claxonul</b> îl folosești de la cel puțin ==25 m== de cel căruia îi semnalizezi, cât să audă, dar fără să-l sperii (Regulament art. 113). Nu claxonezi unde e {{C31}} „Claxonarea interzisă”, cu două excepții: vehiculele cu regim prioritar în misiune și cine trebuie să evite un <b>pericol imediat</b>.</p>
        <p><b>Bicicliștii, motocicliștii, căruțele</b> semnalizează cu brațul, cu cel puțin ==25 m== înainte de manevră (art. 117):</p>
        ${T.tbl(['Semnalul', 'Înseamnă'], [
          ['Brațul <b>stâng</b> întins orizontal', 'Virează la stânga sau depășește'],
          ['Brațul <b>drept</b> întins orizontal', 'Virează la dreapta'],
          ['Brațul <b>drept</b> întins și balansat în sus și în jos', 'Oprește'],
        ])}
        <p><b>Noaptea</b>, când te apropii de o intersecție fără semafor și fără polițist, semnalizezi schimbând <b>alternativ</b> faza scurtă cu faza lungă, dacă nu orbești pe cineva din față (art. 114 alin. 3).</p>
      ` },
    ],
    sum: [
      'Mergi pe dreapta și revii pe banda din dreapta când poți. Benzile se numără de la dreapta.',
      'Semnalizare: ==50 m== în localitate, ==100 m== în afara ei, ținută pe toată manevra. Și la pornire, și la oprire.',
      'Banda din mijloc (la 3+ benzi) e a celui din stânga. Când banda ta se termină, cedezi.',
      'Încadrarea: cu ==50 m== înainte. Fără marcaje: dreapta la bordură, stânga la axă, pe sens unic stânga la bordura din stânga.',
      'Nu intri în intersecție dacă rămâi blocat în ea, nici pe verde.',
      'Claxon de la ==25 m==. Semnalele cu brațul la ==25 m== înainte.',
    ],
  };
  /* ===================== 3. VITEZE ===================== */
  PB.D.theory.viteze = {
    lead: 'Aici sunt cifrele care se întreabă sigur. Le înveți o dată, pe tabel, apoi le exersezi în jocul „Cifrele”. Atenție la cuvintele mici din întrebări: „în localitate”, „începător”, „cu remorcă”, „nedirijată”.',
    sec: [
      { t: 'Limitele de bază', h: `
        <p><b>În localitate</b>: ==50 km/h== (OUG art. 49). Administratorul drumului poate ridica limita pe unele sectoare, pentru categoriile A și B, până la cel mult ==80 km/h==, sau o poate coborî, dar nu sub ==30 km/h== pentru autovehicule (==10 km/h== pentru tramvaie).</p>
        <p><b>În afara localității</b>, pentru categoria B:</p>
        ${T.tbl(['Drumul', 'Viteza maximă'], [
          [`${PB.signImg('G06', 'inl')} Autostradă`, '==130 km/h=='],
          [`${PB.signImg('G17', 'inl')} Drum expres`, '==120 km/h=='],
          ['Drum național european (E)', '==100 km/h=='],
          ['Celelalte drumuri', '==90 km/h=='],
        ])}
        ${T.mem('<p><b>13 · 12 · 10 · 9</b>: autostradă, expres, european, restul. Fiecare drum „mai mic” scade o treaptă.</p>')}
        <p>Limita începe la indicatorul {{LOC1}} „Intrare în localitate” și se termină la {{LOC2}} „Ieșire din localitate”. Între ele contează și indicatoarele de limitare.</p>
        <p>Oricât de mare e limita, viteza trebuie <b>adaptată</b> condițiilor de drum, ca să poți face orice manevră în siguranță (OUG art. 48). Când te apropii de o intersecție, mergi cu o viteză la care poți opri, dacă trebuie să cedezi (art. 56).</p>
      ` },
      { t: 'Cine merge mai încet', h: `
        <p>Reducerile se aplică <b>doar în afara localității</b> (OUG art. 50). În localitate, toată lumea are tot ==50 km/h==.</p>
        ${T.tbl(['Cine', 'Autostradă', 'Expres', 'E', 'Altele'], [
          ['Categoria B, normal', '==130==', '==120==', '==100==', '==90=='],
          ['**Începător** (permis de mai puțin de ==1 an==) sau elev la școala de șoferi: ==−20 km/h==', '==110==', '==100==', '==80==', '==70=='],
          ['Cu **remorcă**: ==−10 km/h==', '==120==', '==110==', '==90==', '==80=='],
        ])}
        <p>Vehiculele cu mase sau gabarite depășite și cele cu mărfuri periculoase: ==40 km/h== în localitate, ==70 km/h== în afara ei.</p>
        <p>Începătorul e obligat să aibă pe mașină semnul distinctiv pentru începători în primul an (îl vezi în capitolul 7).</p>
        ${T.trap('<p>„Ce viteză maximă are în localitate un începător?” Tot ==50 km/h==. Reducerea de 20 km/h e doar în afara localității.</p>')}
      ` },
      { t: 'Cele 10 cazuri cu 30 / 50 km/h', h: `
        <p>În aceste situații nu ai voie să depășești ==30 km/h în localitate== și ==50 km/h în afara localității== (Regulament art. 123), oricât ar arăta indicatorul:</p>
        ${T.tbl(['#', 'Situația', 'Detaliul care contează'], [
          ['1', 'Intersecții **nedirijate**', 'Fără semafor, fără polițist și <b>fără indicatoare de prioritate</b>. Cele cu indicatoare sunt „dirijate prin indicatoare”.'],
          ['2', '**Curbe** deosebit de periculoase', 'Semnalizate ca atare sau cu vizibilitate <b>sub ==50 m==</b>.'],
          ['3', 'Pe lângă **grupuri organizate, coloane militare, cortegii**', 'Doar pe drumurile cu o singură bandă pe sens, fie că merg, fie că stau.'],
          ['4', 'Pe lângă **animale** mânate pe drum sau pe acostament', ''],
          ['5', '**Polei, gheață, zăpadă bătătorită, mâzgă, piatră cubică umedă**', 'Atenție: zăpada <b>bătătorită</b>, piatra cubică <b>umedă</b>.'],
          ['6', 'Drumuri cu **denivelări**, semnalizate', '{{A17}}'],
          ['7', 'Zona indicatorului **„Copii”** {{A23}}', 'Doar între orele ==7 și 22==.'],
          ['7', 'Zona indicatorului **„Accident”** {{A33}}', 'Oricând.'],
          ['8', '**Treceri pentru pietoni fără semafor**', 'Doar dacă drumul are cel mult ==o bandă pe sens== și pietonii de pe trotuar vor să traverseze.'],
          ['9', '**Viraje** (schimbarea direcției)', ''],
          ['10', '**Ceață, ploi torențiale, ninsori abundente**', 'Doar dacă vizibilitatea e <b>sub ==100 m==</b>.'],
        ])}
        ${T.mem('<p><b>„Intersecția, curba, coloana, vaca, gheața, gropile, copiii, pietonul, virajul, ceața.”</b> Imaginează-ți un drum de țară: intri într-o intersecție fără semne, urmează o curbă, treci de o coloană, de o turmă, pe gheață, peste gropi, pe lângă o școală, pe lângă un pieton, virezi și intri în ceață.</p>')}
        ${T.trap('<p>Cifrele de vizibilitate sunt diferite: <b>curba</b> sub ==50 m==, <b>ceața</b> sub ==100 m==.</p><p>„Copii” la ora 23:00? Nu mai e obligatoriu 30 (deși prudența rămâne). „Accident”, la orice oră.</p><p>Intersecția cu „Cedează trecerea” nu e nedirijată: limita de 30 nu vine din regula aceasta.</p>')}
      ` },
      { t: 'Indicatoarele de viteză', h: `
        ${T.figs([
          ['C29_(50)', 'Limitare de viteză', 'Viteza maximă. Ține până la prima intersecție, dacă nu e pus la intrarea în localitate.'],
          ['C36_(50)', 'Sfârșitul limitării de viteză', ''],
          ['C44', 'Zonă cu limitare de viteză', 'Valabilă în toată zona, până la indicatorul de sfârșit.'],
          ['C45', 'Sfârșitul zonei cu limitare', ''],
          ['D13(40)', 'Viteză minimă obligatorie', 'Nu ai voie să mergi mai încet de atât.'],
          ['D14(40)', 'Sfârșitul vitezei minime', ''],
          ['G66', 'Viteză recomandată', 'Sfat, nu obligație.'],
          ['G64', 'Control radar', 'Te anunță că viteza e măsurată.'],
        ])}
        <p><b>Zona rezidențială</b> {{G38}}: cel mult ==20 km/h==. <b>Zona pietonală</b> {{G71}}: intri doar dacă locuiești acolo sau faci servicii „din poartă în poartă”, cu cel mult ==5 km/h== (Regulament art. 158–159).</p>
        ${T.ex('<p>Pe un drum european, în afara localității, vezi {{C29_(50)}}. După 400 m treci printr-o intersecție și nu mai e niciun indicator. Ai din nou ==100 km/h== (sau ==80== dacă ești începător).</p>')}
      ` },
      { t: 'Frâna și viteza: ce trebuie să știi', h: `
        <p>Nu ai voie să <b>reduci brusc viteza</b> sau să oprești neașteptat fără motiv întemeiat (Regulament art. 122): cel din spate te-ar putea lovi.</p>
        <p>Pe drumurile cu mai multe benzi, cine merge mai repede folosește banda din stânga, dar revine pe dreapta când poate (capitolul 2).</p>
        ${T.info('<p>Amenzile și punctele pentru viteză (de la 10 km/h peste limită în sus) le găsești în capitolul 9 și în Fișă.</p>')}
      ` },
    ],
    sum: [
      'Localitate ==50== (sectoare semnalizate până la ==80==, niciodată sub ==30==). Afară: ==130 / 120 / 100 / 90==.',
      'Începător sau elev: ==−20== doar în afara localității. Remorcă: ==−10== doar în afara localității.',
      '30 în localitate / 50 afară: intersecții nedirijate, curbe (<50 m), coloane, animale, gheață, denivelări, „Copii” 7–22 și „Accident”, pietoni fără semafor, viraje, ceață (<100 m).',
      'Zonă rezidențială ==20 km/h==, zonă pietonală ==5 km/h==.',
      'Interdicția de viteză ține până la prima intersecție, cu excepția celei puse la intrarea în localitate.',
    ],
  };
  /* ===================== 4. PRIORITATE ȘI INTERSECȚII ===================== */
  PB.D.theory.prioritate = {
    lead: 'Cine trece primul. Întâi afli ce fel de intersecție e, apoi aplici regula potrivită. După teorie, exersează în jocul „Cine trece primul?”.',
    sec: [
      { t: 'Întâi: ce fel de intersecție e?', h: `
        <p>Legea împarte intersecțiile în două (OUG art. 55):</p>
        ${T.tbl(['Tipul', 'Cum o recunoști', 'Ce regulă aplici'], [
          ['**Dirijată**', 'Are <b>semafor</b>, <b>polițist</b> sau <b>indicatoare de prioritate</b>. Sensul giratoriu semnalizat e tot dirijat.', 'Asculți de polițist, semafor sau indicatoare (OUG art. 57 alin. 2).'],
          ['**Nedirijată**', 'Nimic din cele de mai sus. Poate fi anunțată cu {{A34}} „Intersecție de drumuri”.', '<b>Prioritatea de dreapta</b>, tramvaiul are prioritate, plus categoria drumului.'],
        ])}
        ${T.mem('<p>Întrebarea de început e mereu: <b>„Am ceva care îmi spune ce să fac?”</b> Dacă da, ascult de el. Dacă nu, mă uit în dreapta.</p>')}
        <p>Nu intri într-o intersecție dacă ai rămâne blocat în ea (OUG art. 57 alin. 3), oricare ar fi semnalul.</p>
      ` },
      { t: 'Prioritatea de dreapta', h: `
        <p>În intersecția nedirijată cedezi trecerea celui care vine <b>din dreapta ta</b> (OUG art. 57 alin. 1).</p>
        ${T.scene({ veh: [{ id: 'A', me: true, from: 'S', go: 'S' }, { id: 'B', from: 'E', go: 'S' }, { id: 'C', from: 'N', go: 'S' }] }, 'Ordinea: <b>C, B, tu</b>. C nu are pe nimeni în dreapta, deci pleacă primul. B îl avea în dreapta pe C. Tu îl aveai în dreapta pe B.')}
        ${T.mem('<p>Când sunt mai multe mașini, caută-l pe cel care <b>nu are pe nimeni în dreapta</b>. El trece primul. Apoi repeți cu cei rămași.</p>')}
        <p><b>Categoria drumului</b> bate prioritatea de dreapta în intersecția nedirijată (Regulament art. 135): cedezi când intri pe un drum <b>național</b> venind de pe unul județean, comunal sau local, pe un drum <b>județean</b> venind de pe unul comunal sau local și pe un drum <b>comunal</b> venind de pe unul local.</p>
        <p>Între un drum închis circulației publice (curte, parcare privată, drum de exploatare) și un drum public, are prioritate cel de pe drumul public (OUG art. 58).</p>
      ` },
      { t: 'Virajul la stânga', h: `
        <p>Cine virează la stânga cedează vehiculelor cu care se intersectează și care vin din dreapta lui (OUG art. 59 alin. 2). Practic: <b>cedezi celor care vin din față</b> și merg înainte sau virează la dreapta.</p>
        ${T.scene({ veh: [{ id: 'A', me: true, from: 'S', go: 'L' }, { id: 'B', from: 'N', go: 'S' }] }, 'Tu virezi la stânga, B vine din față și merge înainte: <b>B trece primul</b>.')}
        <p>Regula e aceeași <b>și pe verde</b>: intri în intersecție, aștepți înainte de centrul ei și virezi după ce trec cei din față.</p>
        ${T.trap('<p>Pe drumul cu prioritate, tu și cel din față sunteți amândoi pe drumul principal. Tu virezi la stânga, el merge înainte: tot <b>el</b> trece primul. Prioritatea drumului nu te scapă de regula virajului la stânga.</p>')}
      ` },
      { t: 'Indicatoarele de prioritate', h: `
        ${T.figs([
          ['B01', 'Cedează trecerea', 'Cedezi tuturor de pe drumul în care intri. Oprești doar dacă trebuie.'],
          ['B02', 'Oprire (STOP)', 'Oprești <b>obligatoriu</b> la linia de oprire, chiar dacă nu vine nimeni, apoi cedezi.'],
          ['B03', 'Drum cu prioritate', 'Ai prioritate în toate intersecțiile, până la indicatorul de sfârșit.'],
          ['B04', 'Sfârșitul drumului cu prioritate', 'De aici nu mai ai prioritate.'],
          ['B05', 'Prioritate pentru circulația din sens invers', 'Pe sectorul îngust, cedezi celor din față.'],
          ['B06', 'Prioritate față de circulația din sens invers', 'Pe sectorul îngust, cei din față îți cedează ție.'],
          ['A35', 'Intersecție cu un drum fără prioritate', 'Tu ai prioritate la intersecția care urmează.'],
          ['A36', 'Intersecție cu un drum fără prioritate din dreapta', ''],
          ['A37', 'Intersecție cu un drum fără prioritate din stânga', ''],
          ['A34', 'Intersecție de drumuri', 'Urmează o intersecție nedirijată: prioritatea de dreapta.'],
        ])}
        <p>Ai prioritate dacă pe drumul tău e „Drum cu prioritate”, „Intersecție cu un drum fără prioritate” sau „Prioritate față de circulația din sens invers” (Regulament art. 129).</p>
        <p><b>Doi cu același indicator</b> (amândoi cu „Cedează trecerea” sau amândoi pe drumul cu prioritate): între ei se aplică <b>prioritatea de dreapta</b> (OUG art. 59 alin. 3, Regulament art. 129 alin. 2).</p>
        ${T.scene({ signs: { W: 'B03', N: 'B03', E: 'B01', S: 'B01' }, note: 'Drumul cu prioritate: vest ↔ nord', veh: [{ id: 'B', from: 'W', go: 'L' }, { id: 'C', from: 'E', go: 'S' }, { id: 'A', me: true, from: 'S', go: 'S' }] }, 'Drumul cu prioritate cotește. B îl urmează și trece primul. Tu și C aveți „Cedează trecerea”: C e în dreapta ta, deci <b>B, C, apoi tu</b>.')}
        ${T.trap('<p>„Oprire” cere oprire <b>de fiecare dată</b>, chiar dacă drumul e liber. „Cedează trecerea” nu cere oprire dacă nu vine nimeni.</p>')}
      ` },
      { t: 'Tramvaiul', h: `
        <p>În intersecția <b>nedirijată</b>, tramvaiul (vehiculele pe șine) are prioritate, chiar dacă vine din stânga (OUG art. 59 alin. 1). Își <b>pierde</b> prioritatea:</p>
        ${T.ul(['când <b>virează la stânga</b>;', 'când semnalizarea de acolo stabilește altă regulă (semafor, indicatoare).'])}
        ${T.scene({ veh: [{ id: 'A', me: true, from: 'S', go: 'S' }, { id: 'B', from: 'W', go: 'S', kind: 'tram', color: '#f2b705' }] }, 'Intersecție nedirijată: tramvaiul vine din stânga ta, dar <b>trece primul</b>.')}
        ${T.trap('<p>Tramvaiul are „Cedează trecerea” pe strada lui și tu ești pe drumul cu prioritate: <b>tu treci primul</b>. Prioritatea tramvaiului e doar în intersecțiile nedirijate.</p>')}
      ` },
      { t: 'Sensul giratoriu', h: `
        ${T.figs([
          ['A40', 'Urmează un sens giratoriu', ''],
          ['D07', 'Sens giratoriu', 'Circuli în jurul insulei centrale, în sens invers acelor de ceasornic.'],
        ])}
        <p>În sensul giratoriu semnalizat, <b>cei dinăuntru au prioritate</b> față de cei care vor să intre (OUG art. 57 alin. 4, Regulament art. 135 lit. d).</p>
        <p>Înăuntru respecți regulile de circulație pe benzi, semnalizezi <b>din timp ieșirea</b> (spre dreapta) și te asiguri că nu încurci pe nimeni (art. 107 alin. 1¹).</p>
        ${T.trap('<p>În giratoriu nu se aplică prioritatea de dreapta pentru cei care intră: chiar dacă cel dinăuntru vine din stânga ta, el are prioritate.</p>')}
      ` },
      { t: 'Alte cazuri în care cedezi', h: `
        ${T.tbl(['Situația', 'Cine are prioritate'], [
          ['Vehicul cu regim prioritar, cu lumini și sirenă, la intrarea în intersecție', 'El (Regulament art. 130).'],
          ['Pietonul pe trecere sau la verdele lui, <b>pe sensul tău de mers</b>', 'Pietonul (art. 135 lit. h).'],
          ['Virezi și tai o pistă de biciclete semnalizată', 'Bicicliștii și trotinetele de pe pistă (art. 135 lit. g).'],
          ['Pleci de pe loc sau ieși dintr-o curte, parcare, benzinărie', 'Cei care circulă pe drum, din orice direcție (art. 135 lit. f).'],
          ['Ieși dintr-o zonă rezidențială sau pietonală', '<b>Toți</b> cei cu care te intersectezi (art. 134).'],
          ['Ai un obstacol pe banda ta și trebuie să treci pe sensul opus', 'Cei din sens opus. Reduci viteza și, la nevoie, oprești (art. 132).'],
          ['Pe o pantă, obstacolul e pe banda celui care <b>urcă</b>', 'Cel care urcă: cel care coboară îi cedează (art. 135 lit. e).'],
          ['Autobuzul semnalizează că iese din stația cu alveolă, iar tu ești pe banda de lângă bordură', 'Autobuzul: reduci viteza și, la nevoie, oprești (art. 131).'],
          ['Tramvaiul e oprit în stație fără refugiu', 'Pietonii care urcă sau coboară (art. 131).'],
          ['Ai săgeată verde la dreapta, dar ceilalți au verde', 'Cei care au verde, inclusiv pietonii (OUG art. 59 alin. 4).'],
        ])}
        ${T.mem('<p><b>Pe pantă se urcă greu</b>: cine coboară îl lasă pe cel care urcă, dacă obstacolul e pe partea celui care urcă. Altfel, cine are obstacolul pe banda lui cedează.</p>')}
      ` },
    ],
    sum: [
      'Întâi vezi dacă intersecția e dirijată (semafor, polițist, indicatoare, giratoriu). Dacă nu, prioritatea de dreapta.',
      'Mai multe mașini: pleacă cea care nu are pe nimeni în dreapta.',
      'Virajul la stânga cedează celor din față, și pe verde, și pe drumul cu prioritate.',
      'Același indicator la amândoi = prioritatea de dreapta între ei.',
      'Tramvaiul: prioritate doar în nedirijată și doar dacă nu virează la stânga.',
      'În giratoriu au prioritate cei dinăuntru.',
      'Ieșirea din curte sau din zona rezidențială: cedezi tuturor.',
    ],
  };
  /* ===================== 5. MANEVRE: OPRIRE, STAȚIONARE, DEPĂȘIRE ===================== */
  PB.D.theory.manevre = {
    lead: 'Capitolul cu cele mai multe liste. Vestea bună: listele se suprapun. Unde nu ai voie să oprești, nu ai voie nici să staționezi și nici să întorci. Ține minte cifrele 25 și 50 și majoritatea întrebărilor se rezolvă.',
    sec: [
      { t: 'Oprire, staționare, parcare', h: `
        ${T.tbl(['Cuvântul', 'Ce înseamnă (OUG art. 63)'], [
          ['**Oprire**', 'Mașina stă pe loc, voit, cel mult ==5 minute==.'],
          ['**Staționare**', 'Mașina stă pe loc mai mult de ==5 minute==.'],
          ['**Parcare**', 'Staționare într-un loc special amenajat și semnalizat.'],
        ])}
        ${T.trap('<p><b>Urcarea sau coborârea pasagerilor nu se consideră oprire</b>, cât timp nu încurci circulația. La fel, descărcarea mărfurilor alimentare la magazine cu mașini de până la ==3,5 t==.</p>')}
        <p>Mașina oprită sau staționată pe carosabil stă <b>lângă marginea lui și paralel cu ea, pe un singur rând</b>. Motocicletele fără ataș, mopedele și bicicletele pot sta câte două, una lângă alta.</p>
        <p>Dacă <b>orice roată</b> e pe carosabil, se consideră că stai pe carosabil (Regulament art. 141).</p>
        <p><b>În afara localității</b> oprești sau staționezi în afara carosabilului. Dacă nu se poate, cât mai aproape de marginea din dreapta, paralel cu axa drumului. <b>În localitate, pe un drum cu sens unic</b>, poți opri și pe stânga, dacă rămâne liberă cel puțin o bandă.</p>
        <p><b>Când pleci de lângă mașină</b>: tragi frâna de mână, oprești motorul și bagi într-o treaptă inferioară (sau P la automată). Dacă ai rămas în pană în pantă sau în rampă, bracezi și roțile (art. 141). Ușile le deschizi doar după ce te asiguri (art. 145).</p>
        <p><b>Noaptea</b>, pe carosabil nu au voie să staționeze tractoarele, remorcile, mopedele, bicicletele, trotinetele, căruțele.</p>
      ` },
      { t: 'Unde nu ai voie să oprești', h: `
        <p>Oprirea e interzisă (Regulament art. 142):</p>
        ${T.tbl(['Locul', 'Cât de departe'], [
          ['La **calea ferată** (trecere la nivel)', 'Pe ea și la mai puțin de ==50 m== <b>înainte și după</b>'],
          ['La **trecerea de pietoni**', 'Pe ea și la mai puțin de ==25 m== înainte și după'],
          ['În **stațiile** de autobuz, troleibuz, tramvai', 'În stație și la mai puțin de ==25 m== înainte și după'],
          ['În **intersecții** (și în giratoriu)', 'În intersecție, pe zona de preselecție cu linie continuă, iar fără ea la mai puțin de ==25 m== de colț'],
          ['Pe **linia de tramvai** sau de cale ferată industrială', 'Pe ea sau la mai puțin de ==50 m==, dacă încurci vehiculele pe șine'],
          ['În **curbe** și locuri cu vizibilitate redusă', 'Sub ==50 m== vizibilitate'],
          ['Pe **poduri**, pe și sub **pasaje denivelate**, pe **viaducte**', ''],
          ['Pe carosabilul **autostrăzii**, **drumului expres** și al **drumului E**', ''],
          ['Unde e **interzisă depășirea**', ''],
          ['Pe sectoarele cu „Drum îngustat” {{A09}}, {{B05}}, {{B06}}', ''],
          ['În dreptul altui vehicul oprit, dacă nu mai încap două mașini din sensuri opuse; lângă linia continuă, dacă cei din spate ar trebui să o calce', ''],
          ['Unde acoperi un indicator sau un semafor', ''],
          ['Pe **trotuar** (dacă nu e amenajat pentru asta), pe **piste de biciclete**, pe benzile rezervate', ''],
          ['În zona indicatorului {{C39}} „Oprirea interzisă”', ''],
        ])}
        ${T.mem('<p><b>„Trenul cere 50, restul 25.”</b> Calea ferată și tramvaiul: ==50 m==. Pietonii, stațiile, colțul intersecției: ==25 m==. Vizibilitatea în curbă: sub ==50 m==.</p>')}
        ${T.trap('<p>Distanța e <b>înainte și după</b> trecere, stație, calea ferată, nu doar înainte.</p><p>În tunel nu ai voie nici să oprești, nici să staționezi. În caz de urgență, doar în locurile amenajate, iar dacă rămâi blocat mult, oprești motorul (art. 141).</p>')}
      ` },
      { t: 'Unde nu ai voie să staționezi', h: `
        <p>Staționarea e interzisă (Regulament art. 143):</p>
        ${T.ul([
          '<b>peste tot unde e interzisă oprirea</b>;',
          'în zona indicatorului „Staționarea interzisă” și unde marcajul o interzice (linia de pe bordură, zig-zagul);',
          'pe drumurile mai înguste de ==6 m==;',
          'în dreptul intrărilor în curți, garaje, proprietăți;',
          'în <b>pante și în rampe</b>;',
          'în altă zi decât cea permisă (staționare alternantă) sau peste timpul permis (zonă cu durată limitată).',
        ])}
        ${T.figs([
          ['C38', 'Staționarea interzisă', 'Poți opri (cel mult 5 minute), nu poți staționa.'],
          ['C39', 'Oprirea interzisă', 'Nu ai voie nici să oprești, nici să staționezi.'],
          ['C40', 'Staționarea interzisă în zilele impare', ''],
          ['C41', 'Staționarea interzisă în zilele pare', ''],
          ['C42', 'Zonă de staționare interzisă', 'În toată zona, până la indicatorul de sfârșit.'],
          ['C43', 'Sfârșitul zonei de staționare interzisă', ''],
        ])}
        ${T.mem('<p>Un singur <b>X</b> pe indicator = îți ia mai mult: oprirea. O singură bară = îți ia doar staționarea.</p>')}
      ` },
      { t: 'Depășirea: cum se face', h: `
        <p><b>Depășirea</b> = treci înaintea altui vehicul sau pe lângă un obstacol de pe sensul tău, ieșind de pe banda ta sau din șirul în care erai (OUG art. 45).</p>
        <p>Se face <b>prin stânga</b>. Prin <b>dreapta</b> depășești doar:</p>
        ${T.ul(['<b>tramvaiul</b>;', 'vehiculul care a semnalizat la stânga și s-a încadrat pentru virajul la stânga.'])}
        <p>Tramvaiul aflat în mers îl poți depăși și prin stânga, dacă drumul e cu sens unic sau dacă în dreapta lui nu e loc.</p>
        <p><b>Nu e depășire</b>: când pe benzile tale merge mai repede o bandă decât alta, sau când motocicleta ori mopedul trece pe lângă alt vehicul fără să calce marcajul benzii.</p>
        <p><b>Cel care depășește</b> (Regulament art. 118): se asigură că nici cel din față, nici cel din spate n-a început aceeași manevră și că nu încurcă pe nimeni din sens opus; semnalizează; păstrează distanță laterală; revine pe banda lui după ce a semnalizat și s-a asigurat.</p>
        <p><b>Bicicleta sau trotineta</b> o depășești trecând peste marcajul dintre sensuri sau dintre benzi: cu cel puțin <b>jumătate din lățimea mașinii</b> peste ==50 km/h==, sau măcar călcând marcajul la ==50 km/h== sau mai puțin.</p>
        <p><b>Cel depășit</b> (art. 119): <b>nu mărește viteza</b> și merge cât mai aproape de marginea din dreapta.</p>
      ` },
      { t: 'Unde e interzisă depășirea', h: `
        ${T.tbl(['Locul', 'Detaliu'], [
          ['Intersecțiile **nedirijate**', 'În cele cu semafor sau indicatoare se poate, dacă nu e alt motiv.'],
          ['Aproape de **vârful rampei**, în **curbe** și oriunde vizibilitatea e sub ==50 m==', ''],
          ['Pe **pasaje denivelate**, pe și sub **poduri**, în **tuneluri**', 'Excepție: căruțe, motociclete fără ataș, mopede, biciclete, trotinete, dacă vezi drumul pe mai mult de ==20 m== și drumul are cel puțin ==7 m== lățime.'],
          ['Pe **trecerile de pietoni** semnalizate', ''],
          ['Pe **calea ferată** și cu mai puțin de ==50 m== înainte de ea', ''],
          ['Lângă **tramvaiul oprit în stație fără refugiu**', ''],
          ['În zona indicatorului {{C27}} „Depășirea interzisă”', 'Până la prima intersecție sau la {{C37}}.'],
          ['Când **calci linia continuă** dintre sensuri și mergi, chiar și parțial, pe sensul opus, sau intri pe spațiul hașurat', ''],
          ['Când cel din sens opus ar trebui să se ferească', ''],
          ['Pe lângă o **coloană de mașini care așteaptă**, dacă intri pe sensul opus', ''],
          ['**Coloana oficială**', 'Interzis, cu excepția cazului în care polițistul îți semnalizează că poți (art. 93).'],
        ])}
        ${T.figs([
          ['C27', 'Depășirea autovehiculelor interzisă', 'Numele oficial: „cu excepția motocicletelor fără ataș”. Motocicleta fără ataș, mopedul, bicicleta, căruța se pot depăși (așa e și la simularea oficială).'],
          ['C28', 'Depășirea interzisă camioanelor', 'Pentru camioanele de peste 3,5 t. Tu, cu autoturismul, poți depăși.'],
          ['C37', 'Sfârșitul interzicerii depășirii', ''],
        ])}
        ${T.trap('<p>Coloana care așteaptă la semafor sau la barieră nu o depășești pe sensul opus. Dacă drumul are două benzi pe sensul tău și treci pe lângă ea pe banda ta, e voie.</p>')}
      ` },
      { t: 'Întoarcerea și mersul înapoi', h: `
        <p>Înainte de întoarcere semnalizezi și te asiguri că nu vine nimeni din față, din spate sau din lateral (art. 125).</p>
        <p><b>Întoarcerea e interzisă</b> (art. 126):</p>
        ${T.ul([
          'unde e interzisă oprirea, <b>cu excepția intersecțiilor</b>;',
          'în intersecțiile unde e interzis virajul la stânga sau unde ar trebui să manevrezi înainte și înapoi;',
          'unde drumul nu e destul de solid;',
          'pe drumurile cu <b>sens unic</b>;',
          'pe trecerea de pietoni;',
          'unde e indicatorul {{C26}} „Întoarcerea interzisă”.',
        ])}
        <p><b>Mersul înapoi e interzis</b> (art. 128): în toate locurile de mai sus, <b>cu excepția drumurilor cu sens unic</b>; pe mai mult de ==50 m==; la ieșirea dintr-o curte sau proprietate în drum. Dacă nu vezi în spate, mergi înapoi doar dirijat de cineva din afara mașinii.</p>
        ${T.trap('<p>În intersecție <b>ai voie să întorci</b> (deși acolo nu ai voie să oprești), dacă virajul la stânga nu e interzis și o faci dintr-o singură mișcare.</p><p>Pe drumul cu sens unic nu ai voie să întorci, dar <b>ai voie să mergi înapoi</b> (cel mult ==50 m==).</p>')}
        <p><b>Drum îngust sau în pantă</b>, unde nu încap două mașini: cine dă înapoi (art. 127)?</p>
        ${T.tbl(['Se întâlnesc', 'Dă înapoi'], [
          ['Un ansamblu (mașină cu remorcă) și un vehicul simplu', 'Vehiculul simplu'],
          ['Un vehicul greu și unul ușor', 'Cel ușor'],
          ['Un autobuz și un camion', 'Camionul'],
          ['Două vehicule de același fel', 'Cel care <b>urcă</b>, dacă celui care coboară nu-i e mai ușor (de exemplu, e aproape de un refugiu)'],
        ])}
      ` },
    ],
    sum: [
      'Oprire ≤ ==5 min==, staționare > 5 min. Urcarea și coborârea pasagerilor nu e oprire.',
      'Oprirea interzisă: calea ferată ==50 m==, pietoni / stații / colț de intersecție ==25 m== (înainte și după), curbe sub ==50 m==, poduri, autostradă, unde e interzisă depășirea.',
      'Staționarea interzisă: tot ce e mai sus, plus drum sub ==6 m==, pante, în dreptul porților.',
      'Depășirea prin stânga. Prin dreapta: tramvaiul și cel încadrat la stânga.',
      'Depășirea interzisă: nedirijate, vizibilitate sub ==50 m==, poduri / tuneluri, treceri, calea ferată + ==50 m==, linie continuă, coloană.',
      'Întoarcere: voie în intersecție, nu pe sens unic. Mers înapoi: voie pe sens unic, maxim ==50 m==.',
    ],
  };
  /* ===================== 6. LOCURI SPECIALE ===================== */
  PB.D.theory.locuri = {
    lead: 'Locurile unde regulile obișnuite se schimbă: calea ferată, autostrada, tunelul, trecerea de pietoni, stația, zona rezidențială. Multe interdicții de aici le-ai văzut deja în capitolul 5; aici afli ce faci concret când ajungi acolo.',
    sec: [
      { t: 'Trecerea la nivel cu calea ferată', h: `
        <p>Te apropii cu <b>viteză redusă</b> și te asiguri în stânga și în dreapta (Regulament art. 136).</p>
        ${T.tbl(['Vezi', 'Faci'], [
          ['Bariere ridicate, luminile roșii și sunetul oprite, <b>lumina albă intermitentă</b> (cadență lentă) aprinsă', '<b>Treci</b> (art. 137).'],
          ['Bariere coborâte, <b>în curs de coborâre sau de ridicare</b>', '<b>Oprești</b>.'],
          ['Lumina roșie <b>sau</b> sunetul în funcțiune', '<b>Oprești</b>.'],
          ['Calea ferată fără bariere ({{A49}} / {{A50}}) sau „Oprire” {{B02}}', '<b>Oprești obligatoriu</b>, de fiecare dată.'],
          ['Agent de cale ferată care dirijează', 'Faci ce îți arată el.'],
        ])}
        <p><b>Unde oprești</b> (art. 138): în ordinea sosirii, în locul de unde vezi cel mai bine calea ferată, dar <b>fără să treci</b> de indicator, de linia de oprire sau de bariere.</p>
        ${T.trap('<p><b>Rămâi blocat pe șine</b>: <b>scoți imediat pasagerii</b> și eliberezi calea ferată. Dacă nu poți, semnalizezi mașina cu orice mijloc. Cei din jur sunt obligați să te ajute (art. 139).</p><p>Nici vehiculele cu girofar și sirenă nu au voie să încalce regulile de la calea ferată (OUG art. 61).</p>')}
        <p>Mai ții minte din capitolele anterioare: oprirea interzisă pe ea și ==50 m== înainte și după; depășirea interzisă pe ea și ==50 m== înainte; o singură lumină roșie sau o singură semibarieră coborâtă înseamnă oprire.</p>
      ` },
      { t: 'Autostrada și drumul expres', h: `
        ${T.figs([
          ['G06', 'Autostradă', 'Începe autostrada: ==130 km/h==.'],
          ['G07', 'Sfârșitul autostrăzii', ''],
          ['G17', 'Drum expres', '==120 km/h==.'],
          ['G18', 'Sfârșitul drumului expres', ''],
        ])}
        <p><b>Nu au voie</b> pe autostradă și pe drumul expres (OUG art. 74): pietonii, bicicletele, trotinetele, <b>mopedele</b>, căruțele, animalele, tractoarele, vehiculele care nu pot merge cu peste ==50 km/h==, agabariticele fără autorizație. Sunt interzise și <b>învățarea conducerii</b>, cortegiile, competițiile.</p>
        <p><b>Intrarea</b>: pe banda de accelerare, <b>cedezi</b> celor de pe prima bandă a autostrăzii și nu îi încurci (Regulament art. 169). <b>Ieșirea</b>: semnalizezi din timp și treci pe banda de decelerare.</p>
        <p><b>Banda de urgență</b>: nu ai voie să circuli, să oprești sau să staționezi pe ea, decât în cazuri justificate (pană, urgență). Vehiculele cu regim prioritar o pot folosi.</p>
        <p>Autobuzele și camioanele merg pe banda din dreapta, cu excepția depășirii (art. 170).</p>
        ${T.trap('<p>Pe autostradă e interzisă oprirea pe carosabil, deci e interzisă și <b>întoarcerea</b> și <b>mersul înapoi</b> (chiar dacă ai ratat ieșirea).</p><p>Elevul de la școala de șoferi nu are voie pe autostradă: învățarea conducerii e interzisă acolo.</p>')}
      ` },
      { t: 'Tunelul', h: `
        ${T.figs([['A14', 'Tunel (avertizare)', 'Urmează un tunel.'], ['G42', 'Tunel (informare)', 'Începutul tunelului, cu lungimea lui.']])}
        ${T.ul([
          'Mergi <b>cu faza scurtă aprinsă</b> (luminile de întâlnire), și ziua (Regulament art. 114 alin. 7).',
          '<b>Oprirea și staționarea</b> sunt interzise. În caz de urgență, doar în locurile special amenajate (art. 141).',
          'Dacă rămâi imobilizat, <b>oprești motorul</b>.',
          '<b>Depășirea</b> e interzisă (cu excepția bicicletelor, mopedelor, motocicletelor fără ataș, căruțelor, dacă vezi drumul pe mai mult de ==20 m== și drumul are cel puțin ==7 m== lățime).',
        ])}
      ` },
      { t: 'Trecerea pentru pietoni', h: `
        ${T.figs([['A22', 'Trecere pentru pietoni (urmează)', 'Avertizare: triunghi.'], ['G01', 'Trecere pentru pietoni', 'Pus chiar la trecere: pătrat albastru.']])}
        <p>Pietonul are prioritate când e <b>angajat în traversare</b> pe trecerea marcată și semnalizată sau la verdele lui (OUG art. 72). Tu îi cedezi când e <b>pe sensul tău de mers</b> (Regulament art. 135 lit. h).</p>
        <p>La trecerea <b>fără semafor</b>, pe un drum cu cel mult o bandă pe sens, dacă pietonii de pe trotuar vor să traverseze: maximum ==30 km/h== în localitate (==50== în afara ei).</p>
        <p>Pe trecere și cu ==25 m== înainte și după nu oprești. Pe trecere nu depășești și nu întorci.</p>
        ${T.trap('<p>Pietonul care traversează <b>prin loc nepermis</b> sau pe roșu și e accidentat poartă întreaga răspundere, dacă șoferul a respectat regulile (OUG art. 72 alin. 4). Asta nu înseamnă că ai voie să-l lovești: frânezi oricum.</p><p>Nerespectarea priorității pietonului pe trecere costă <b>suspendarea permisului pentru ==60 de zile==</b> (capitolul 9).</p>')}
        <p>Sunt considerați pietoni și cei în <b>scaun rulant</b>, cei care împing un vehicul cu mâna, cei pe <b>patine sau role</b>.</p>
      ` },
      { t: 'Stațiile de autobuz și tramvai', h: `
        ${T.figs([['G14', 'Stație de autobuz', ''], ['G15', 'Stație de tramvai', '']])}
        ${T.ul([
          'Autobuzul semnalizează că iese din <b>stația cu alveolă</b>: dacă ești pe banda de lângă bordură, reduci viteza și, la nevoie, oprești ca să-l lași (art. 131).',
          '<b>Tramvaiul oprit în stație fără refugiu</b>: oprești în spatele lui și îi lași pe pietonii care urcă sau coboară. Pornești după ce s-au închis ușile. Nu îl depășești.',
          'Oprirea e interzisă în stație și cu ==25 m== înainte și după.',
          'Zig-zagul cu „Bus”, „Taxi” sau „Tram” pe marginea drumului marchează stația.',
        ])}
      ` },
      { t: 'Zona rezidențială și zona pietonală', h: `
        ${T.figs([
          ['G38', 'Zonă rezidențială', 'Cel mult ==20 km/h==, copiii se pot juca pe drum.'],
          ['G39', 'Sfârșitul zonei rezidențiale', ''],
          ['G71', 'Zonă pietonală', 'Intri doar dacă locuiești acolo sau faci servicii „din poartă în poartă”. Cel mult ==5 km/h==.'],
          ['G72', 'Sfârșitul zonei pietonale', ''],
        ])}
        <p><b>În zona rezidențială</b> (Regulament art. 158): pietonii pot folosi toată lățimea drumului, iar jocul copiilor e permis. Mergi cu cel mult ==20 km/h==, parchezi doar în locurile amenajate și oprești dacă trebuie ca să nu-i încurci pe pietoni.</p>
        <p><b>În zona pietonală</b> (art. 159): intri doar dacă locuiești acolo sau prestezi servicii publice „din poartă în poartă” și nu ai alt acces. Cel mult ==5 km/h==.</p>
        ${T.trap('<p>La <b>ieșirea</b> din zona rezidențială sau pietonală cedezi trecerea <b>tuturor</b> vehiculelor, chiar și celor din stânga (art. 134).</p>')}
      ` },
    ],
    sum: [
      'Calea ferată: albă intermitentă = treci; roșie, sunet sau bariere în mișcare = oprești. Blocat pe șine: scoți întâi oamenii.',
      'Autostrada: fără pietoni, biciclete, mopede, tractoare, elevi. Intrarea: cedezi celor de pe prima bandă. Fără întoarcere și mers înapoi.',
      'Tunel: faza scurtă, nu oprești, nu depășești.',
      'Pietonul pe trecere, pe sensul tău: îi cedezi. Neacordarea priorității: ==60 de zile== fără permis.',
      'Zona rezidențială ==20 km/h==, pietonală ==5 km/h==. La ieșire cedezi tuturor.',
    ],
  };
})(window.PB);
