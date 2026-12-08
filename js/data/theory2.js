/* Sala B — teoria, capitolele 7–12. Legislația e verificată în OUG 195/2002 și în Regulamentul HG 1391/2006 (forma din 2024–2026).
   Capitolele 10–12 (conducere preventivă, prim ajutor, mașina) urmează programa oficială și răspunsurile de la simulările oficiale. */
(function (PB) {
  'use strict';
  const T = PB.T;
  const row = (PB.DRAW && PB.DRAW.row) || (l => T.figs(l));

  /* semnul pentru începători: disc galben cu „!” negru (Regulament art. 149) */
  const INC = `<svg class="sg" viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><circle cx="45" cy="45" r="40" fill="#ffd400" stroke="#1f2327" stroke-width="1.5"/><rect x="40.5" y="19" width="9" height="34" rx="4" fill="#111"/><circle cx="45" cy="64" r="5" fill="#111"/></svg>`;
  /* triunghiul reflectorizant */
  const TRI = `<svg class="sg" viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><path d="M45 8 84 78H6Z" fill="#fff" stroke="#cf1f2e" stroke-width="9" stroke-linejoin="round"/></svg>`;

  /* ===================== 7. OBLIGAȚIILE ȘOFERULUI ===================== */
  PB.D.theory.obligatii = {
    lead: 'Ce trebuie să ai la tine și în mașină, cum transporți copiii, ce faci cu luminile, cu pana, cu remorcarea și după un accident. Multe întrebări de aici au două sau trei răspunsuri corecte.',
    sec: [
      { t: 'Actele și dotările mașinii', h: `
        <p>La volan ai la tine (Regulament art. 147): <b>actul de identitate</b>, <b>permisul de conducere</b>, <b>certificatul de înmatriculare</b> și celelalte documente cerute de lege.</p>
        <p>Mașina trebuie să aibă, omologate (OUG art. 8): <b>trusa medicală</b>, <b>două triunghiuri reflectorizante</b> și <b>un stingător</b>.</p>
        ${row([[TRI, 'Două triunghiuri', 'Le pui în caz de pană pe carosabil.'], ['<svg class="sg" viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><rect x="14" y="22" width="62" height="50" rx="6" fill="#fff" stroke="#0d7a3e" stroke-width="4"/><path d="M39 33h12v10h10v12H51v10H39V55H29V43h10z" fill="#cf1f2e"/><rect x="36" y="14" width="18" height="10" rx="3" fill="none" stroke="#0d7a3e" stroke-width="4"/></svg>', 'Trusa medicală', 'Pentru primul ajutor.'], ['<svg class="sg" viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><rect x="32" y="26" width="26" height="56" rx="10" fill="#cf1f2e"/><rect x="38" y="14" width="14" height="14" rx="3" fill="#333"/><path d="M52 18h16l6 6" stroke="#333" stroke-width="4" fill="none"/><rect x="36" y="44" width="18" height="14" rx="2" fill="#fff"/></svg>', 'Stingătorul', 'Pentru incendiul mic, la început.']])}
        <p>Mai ești obligat să verifici luminile și semnalizarea și să ții curate parbrizul, luneta, geamurile și plăcuțele cu numărul.</p>
        <p><b>Nu ai voie</b> (art. 148), printre altele:</p>
        ${T.ul([
          'să transporți mai mulți oameni decât locurile din certificatul de înmatriculare;',
          'să deschizi ușile în mers sau să pornești cu ușile deschise;',
          'să lași volanul liber, să oprești motorul sau să <b>decuplezi transmisia în mers</b> (să mergi „la liber”);',
          'să ai pe geamuri afișe, folii sau tratamente neomologate care reduc vizibilitatea;',
          'să folosești abuziv claxonul;',
          'să circuli cu mașina avariată mai mult de ==30 de zile== de la accident;',
          'să ai preocupări care îți distrag atenția sau muzica atât de tare încât nu mai auzi traficul.',
        ])}
      ` },
      { t: 'Centura, copiii și telefonul', h: `
        <p><b>Centura</b> o poartă toți cei din mașină, dacă locul are centură (OUG art. 36). Șoferul trebuie să le spună pasagerilor că sunt obligați și să se asigure că <b>minorii</b> poartă centura sau stau în scaun pentru copii.</p>
        ${T.tbl(['Copilul', 'Cum îl transporți (Regulament art. 97)'], [
          ['Până la ==135 cm== înălțime', 'Doar în <b>dispozitiv (scaun) pentru copii</b> omologat, potrivit pentru el.'],
          ['Peste ==135 cm==', 'Cu centura pentru adulți, reglată să nu treacă peste gât sau față, sau în scaun pentru copii.'],
          ['Scaunul pentru copii', 'Se montează <b>pe locurile din spate</b>. Pe locul din față, doar dacă producătorul scaunului permite și numai cu <b>airbagul frontal al locului dezactivat</b> (sau dacă locul nu are airbag).'],
          ['Până la ==3 ani==, într-o mașină fără centuri', '<b>Interzis</b> (cu excepția transportului public și a taxiului, pe alt loc decât în față).'],
          ['Peste 3 ani și până la ==150 cm==, într-o mașină fără centuri', 'Doar pe alt loc decât cel din față.'],
        ])}
        ${T.trap('<p>În <b>taxi</b>, copilul care nu stă în față poate fi transportat fără scaun pentru copii. Dacă are până la 3 ani, îl supraveghează altcineva decât șoferul.</p>')}
        <p><b>Telefonul</b> în mână e interzis în timpul mersului. Ai voie doar cu sistem <b>„mâini libere”</b> (OUG art. 36 alin. 3).</p>
      ` },
      { t: 'Alcoolul și drogurile', h: `
        ${T.tbl(['Ce s-a găsit', 'Ce e'], [
          ['Orice urmă de alcool la volan, până la ==0,40 mg/l== în aerul expirat', '<b>Contravenție</b>: amendă din clasa a IV-a și <b>permisul suspendat ==90 de zile==</b> (OUG art. 102).'],
          ['Peste ==0,40 mg/l== în aerul expirat', 'Ești dus la recoltarea de sânge. Peste ==0,80 g/l== în sânge e <b>infracțiune</b> (Codul penal art. 336): dosar penal.'],
          ['Droguri (substanțe psihoactive)', '<b>Infracțiune</b>, indiferent de cantitate.'],
        ])}
        <p>Dacă aparatul arată între ==0,11 și 0,40 mg/l==, poți cere să ți se recolteze sânge. Dacă arată cel mult ==0,10 mg/l==, poți cere o a doua testare după ==15–20 de minute==; contează rezultatul mai mic (OUG art. 88).</p>
        ${T.trap('<p>După un accident <b>nu ai voie să bei alcool</b> până te testează poliția. Dacă bei totuși, după un accident doar cu pagube materiale rezultatul testului se consideră starea ta din momentul accidentului (OUG art. 78).</p><p>Refuzul de a da mostre biologice e și el infracțiune (Codul penal art. 337).</p>')}
        ${T.mem('<p><b>Zero alcool la volan.</b> Orice valoare peste zero te lasă fără permis; peste ==0,40== (aer) / ==0,80== (sânge) ajungi la dosar penal. Aerul e jumătate din sânge.</p>')}
      ` },
      { t: 'Luminile', h: `
        <p><b>Ziua</b>, pe toate drumurile, mergi cu <b>faza scurtă</b> (luminile de întâlnire) sau cu luminile de zi aprinse (OUG art. 44).</p>
        ${T.tbl(['Situația', 'Ce lumini (Regulament art. 114)'], [
          ['Noapte, drum iluminat sau neiluminat', 'Faza scurtă sau faza lungă, după cât e de luminat drumul.'],
          ['Te întâlnești noaptea cu cineva din față', 'Treci pe faza scurtă de la cel puțin ==200 m== și reduci viteza.'],
          ['Mergi noaptea în spatele cuiva', 'Faza scurtă de la cel puțin ==100 m==.'],
          ['**Ceață densă**', 'Faza scurtă <b>și</b> lumini de ceață.'],
          ['**Ploaie torențială, ninsoare abundentă**', 'Faza scurtă.'],
          ['**Tunel**', 'Faza scurtă.'],
          ['Mașina stă pe carosabil <b>în afara localității</b>, noaptea sau pe vizibilitate redusă', 'Luminile de poziție (de staționare).'],
          ['Intersecție nedirijată, noaptea', 'Alternezi faza scurtă cu faza lungă, dacă nu orbești pe cineva.'],
          ['Mergi înapoi', 'Lumina de mers înapoi.'],
          ['Pornești de pe loc, virezi, schimbi banda', 'Semnalizarea (lumina de direcție).'],
        ])}
        <p><b>Luminile de avarie</b> le pornești când: rămâi în pană pe carosabil; mergi foarte încet sau ești tu un pericol; ești remorcat. Le pornești și când se blochează coloana pe sensul tău, în ordinea opririi.</p>
        <p><b>Fără nicio lumină</b> poți opri sau staționa (unde e voie) doar dacă: drumul e iluminat și mașina se vede de la ==50 m==; stai pe acostament consolidat, în afara carosabilului (art. 115).</p>
        ${T.trap('<p>Dacă noaptea ți se strică luminile, mergi (sau ești remorcat) doar cu cel puțin <b>o lumină de întâlnire în față, în stânga</b>, și <b>o lumină de poziție în spate</b>.</p><p><b>Luminile de ceață</b> le aprinzi doar pe ceață. Folosite altfel, te costă ==3 puncte== (OUG art. 108).</p>')}
      ` },
      { t: 'Pana și remorcarea', h: `
        <p><b>Rămâi în pană</b>: scoți mașina de pe carosabil. Dacă nu se poate, o duci lângă bordură sau acostament, paralel cu axa drumului (Regulament art. 155). Dacă rămâne pe carosabil, pornești <b>luminile de avarie</b> și pui <b>triunghiurile</b> (art. 156):</p>
        ${T.ul([
          'unul <b>în față</b> și unul <b>în spate</b>, pe aceeași bandă, la cel puțin ==30 m== de mașină;',
          'în localitate, cu trafic intens, pot fi mai aproape sau chiar pe mașină;',
          'fără avarii funcționale, noaptea folosești o lampă portativă cu lumină galbenă intermitentă, pusă în spate.',
        ])}
        <p>Nu ai voie să simulezi o pană (cu avarii sau triunghiuri) ca să stai unde e interzis.</p>
        <p><b>Remorcarea unei mașini</b> (art. 157):</p>
        ${T.tbl(['Regula', 'Detaliu'], [
          ['Cu ce', '<b>Bară metalică</b> de cel mult ==4 m==. Cu <b>legătură flexibilă</b> (cablu) de ==3–5 m== doar dacă mașina remorcată are <b>direcția și frânele bune</b>.'],
          ['Cine conduce', 'Ambii șoferi au permis valabil pentru mașina lor.'],
          ['Masa', 'Cea care trage nu remorchează una mai grea decât ea (cu excepția mașinilor de depanare).'],
          ['Semnalizarea', 'Cel remorcat semnalizează la fel ca cel care îl trage și merge cu avariile.'],
          ['Fără lumini', 'Interzis noaptea și pe vizibilitate redusă. Ziua, doar cu inscripția „Fără semnalizare” și indicatorul „Alte pericole” în spate.'],
        ])}
        ${T.trap('<p><b>Interzis să remorchezi</b>: pe <b>polei, gheață sau zăpadă</b>; o motocicletă; o mașină cu <b>direcția defectă</b> (decât suspendată cu macaraua sau pe platformă); o mașină neînmatriculată; două mașini deodată.</p><p>Mașina ridicată cu macaraua sau pe platformă nu are voie să aibă pe nimeni în ea.</p>')}
        <p>Un autoturism poate trage <b>o singură remorcă</b> (art. 153).</p>
      ` },
      { t: 'După un accident', h: `
        ${T.tbl(['Accidentul', 'Ce faci'], [
          ['Cu <b>morți sau răniți</b> (OUG art. 77)', 'Anunți <b>imediat poliția</b> și suni la <b>112</b>. <b>Nu modifici</b> și nu ștergi urmele. <b>Nu pleci</b> de la locul faptei. Nu muți mașina fără acordul poliției.'],
          ['Doar <b>pagube materiale</b> (OUG art. 79)', 'Scoți imediat mașinile de pe carosabil (sau le duci lângă bordură și le semnalizezi). Mergi la poliție în cel mult ==24 de ore==.'],
        ])}
        <p>Nu mai mergi la poliție, la un accident doar cu pagube, dacă: completați o <b>constatare amiabilă</b>; sau ai <b>CASCO</b> și s-a avariat doar mașina ta.</p>
        ${T.trap('<p>Oricine vede un accident cu victime sau cu un vehicul cu mărfuri periculoase e obligat să anunțe poliția și să sune la 112, nu doar cei implicați.</p><p>Plecarea de la locul accidentului cu victime e infracțiune.</p>')}
        <p>Ce faci cu victimele afli în capitolul 11.</p>
      ` },
      { t: 'Începătorul', h: `
        ${row([[INC, 'Semnul pentru începători', 'Disc galben de ==100 mm== cu „!” negru. Pe parbriz, jos în dreapta, și pe lunetă, jos în stânga.']])}
        <p>Îl pui obligatoriu în <b>primul an</b> de la luarea permisului (Regulament art. 147 și 149). În acest an <b>nu ai voie</b> să conduci:</p>
        ${T.ul(['mașini cu mărfuri sau produse periculoase;', 'vehicule de test sau pentru probe;', 'vehicule de transport public de persoane, <b>inclusiv taxi</b>.'])}
        <p>Și ai viteza maximă cu ==20 km/h== mai mică <b>în afara localității</b> (capitolul 3).</p>
      ` },
    ],
    sum: [
      'Acte: buletin, permis, certificat de înmatriculare. Dotări: trusă, 2 triunghiuri, stingător.',
      'Copii sub ==135 cm==: scaun pentru copii, montat în spate. În față doar cu airbagul locului oprit.',
      'Alcool: orice urmă = ==90 de zile== fără permis. Peste ==0,40 mg/l== (aer) / ==0,80 g/l== (sânge) = infracțiune.',
      'Ziua: faza scurtă sau luminile de zi. Faza scurtă la ==200 m== de cel din față și la ==100 m== de cel din spate.',
      'Pana: avarii + triunghiuri la ==30 m==, față și spate. Remorcare: bară ==4 m== sau cablu ==3–5 m==; nu pe polei.',
      'Accident cu victime: 112, nu pleci, nu muți nimic. Doar pagube: poliția în ==24 h== (sau amiabilă).',
      'Începător: semnul galben cu „!” un an, fără taxi și mărfuri periculoase.',
    ],
  };
  /* ===================== 8. PIETONI, BICICLIȘTI, ALȚII ===================== */
  PB.D.theory.participanti = {
    lead: 'Ce au voie și ce nu au voie ceilalți de pe drum: pietonii, bicicliștii, căruțașii, cei cu animale, coloanele. La examen se întreabă și regulile lor, nu doar ale tale.',
    sec: [
      { t: 'Pietonii', h: `
        <p><b>Unde merg</b> (OUG art. 72): pe trotuar. Fără trotuar, pe <b>acostamentul din stânga</b>, cu fața spre mașini. Fără acostament, cât mai aproape de marginea din stânga a drumului.</p>
        <p><b>Au prioritate</b> doar când sunt <b>angajați în traversare</b> pe trecerea marcată și semnalizată sau la verdele lor. Traversează <b>perpendicular</b> pe drum, pe la trecere. Unde nu e trecere, în localitate, pe la colțul străzii, după ce se asigură.</p>
        <p>Noaptea, pe drumul fără trotuar și fără acostament, pietonul trebuie să poarte elemente reflectorizante sau o lumină (Regulament art. 166).</p>
        <p><b>Pietonul nu are voie</b> (art. 167):</p>
        ${T.ul([
          'să înceapă traversarea când vine un vehicul cu girofar și sirenă;',
          'să traverseze prin fața sau prin spatele autobuzului oprit în stație (decât pe trecere);',
          'să se oprească, să întârzie sau să se întoarcă pe trecerea fără semafor;',
          'să traverseze pe la calea ferată când barierele sunt coborâte sau sună semnalul;',
          'să meargă pe pista de biciclete.',
        ])}
        <p><b>Sunt considerați pietoni</b>: cei în scaun rulant, cei care împing un vehicul cu mâna, cei pe patine sau role, cei pe vehicule electrice care nu pot merge cu peste ==6 km/h==.</p>
        ${T.trap('<p>Pietonul accidentat când traversează prin loc nepermis sau pe roșu poartă <b>întreaga răspundere</b>, dacă șoferul a respectat regulile.</p>')}
        <p><b>Ce le datorezi tu</b>: le cedezi pe trecere (pe sensul tău), mergi cu cel mult ==30 km/h== în localitate lângă trecerea fără semafor când vor să traverseze, oprești pentru cei care urcă și coboară din tramvaiul oprit fără refugiu, oprești când un <b>nevăzător ridică bastonul alb</b> sau când îți face semn <b>patrula școlară</b>.</p>
      ` },
      { t: 'Bicicliștii și trotinetele electrice', h: `
        ${T.tbl(['Regula', 'Detaliu'], [
          ['Vârsta minimă', 'Bicicletă și trotinetă: ==14 ani==. Moped: ==16 ani== (OUG art. 70).'],
          ['Casca', 'Obligatorie pentru bicicliștii și cei pe trotinetă <b>sub ==16 ani==</b>, pe carosabil.'],
          ['Unde merg', 'Pe <b>pista de biciclete</b>, dacă există. Altfel pe acostament, iar dacă nu e practicabil, pe banda de lângă bordură. Trotineta, fără pistă, doar pe drumurile cu limita de ==50 km/h==.'],
          ['Cum merg', 'Pe un singur rând, nu în paralel. Cel puțin o mână pe ghidon (trotineta: ambele).'],
          ['Noaptea', 'Lumini și elemente reflectorizante. În afara localității și unde nu e iluminat public, haine reflectorizante.'],
          ['Pasageri', 'Pe bicicletă doar un copil de cel mult ==7 ani==, într-un scaun special. Pe trotinetă, <b>niciun pasager</b>.'],
        ])}
        <p><b>Nu au voie</b> (Regulament art. 161): pe trotuar (decât pe pista amenajată acolo); să traverseze <b>pe trecerea de pietoni pedalând</b>; să circule pe polei, gheață sau zăpadă; să se țină de alt vehicul; să meargă sub influența alcoolului.</p>
        <p>Semnalizează cu brațul: stângul întins = stânga sau depășire; dreptul întins = dreapta; dreptul balansat = oprire.</p>
        <p><b>Ce le datorezi tu</b>: la depășire, treci peste marcaj cu cel puțin jumătate din lățimea mașinii (peste ==50 km/h==); când virezi și tai o pistă de biciclete, le cedezi lor; nu oprești și nu circuli pe pista lor.</p>
        ${T.figs([['D08', 'Pistă obligatorie pentru biciclete', 'Mașinile nu au voie pe ea.'], ['A24', 'Bicicliști', 'Avertizare: bicicliștii intră sau traversează drumul.'], ['C05', 'Accesul interzis bicicletelor', '']])}
      ` },
      { t: 'Căruțele și animalele', h: `
        <p>Căruțele, utilajele agricole și animalele <b>nu au voie</b> pe drumurile naționale, în municipii și unde un indicator le interzice (OUG art. 71).</p>
        <p><b>Căruța</b> (Regulament art. 164–165): merge pe acostament sau cât mai la dreapta. Nu oprește și nu staționează pe carosabil. Noaptea, căruțașul poartă haine reflectorizante, iar căruța are în stânga <b>lumină albă sau galbenă în față</b> și <b>roșie în spate</b>. Încărcătura care iese din căruță se semnalizează ziua cu un steguleț roșu.</p>
        <p><b>Turma</b>: are un conducător în față și unul în spate. Noaptea, cel din față are o lumină albă, cel din spate una roșie. Animalele nu ocupă mai mult de jumătate din sensul de mers, iar la intersecții turma <b>cedează vehiculelor</b>.</p>
        ${T.figs([['A25', 'Animale domestice', ''], ['A26', 'Animale sălbatice', ''], ['C11', 'Accesul interzis vehiculelor cu tracțiune animală', '']])}
        <p><b>Ce le datorezi tu</b>: treci pe lângă animalele mânate pe drum cu cel mult ==30 km/h== în localitate și ==50 km/h== în afara ei.</p>
      ` },
      { t: 'Coloanele și grupurile', h: `
        <p>Grupurile organizate, coloanele militare și cortegiile merg pe dreapta, în cel mult <b>==3== șiruri</b>, ocupând cel mult o bandă. Noaptea au lumină albă în față și roșie în spate, pe partea dinspre axa drumului (art. 168). Coloana militară nu merge în cadență pe pod.</p>
        <p><b>Ce le datorezi tu</b>: cel mult ==30 / 50 km/h== când treci pe lângă ele, pe un drum cu o bandă pe sens.</p>
        <p><b>Coloana oficială</b> (escortată de poliție): nu te intercalezi și nu te atașezi de ea, nu o depășești decât la semnul polițistului.</p>
      ` },
      { t: 'Vehiculele cu regim prioritar', h: `
        <p>Au regim prioritar doar autovehiculele poliției, pompierilor, ambulanța și celelalte prevăzute de lege, <b>în misiune urgentă</b>, cu <b>luminile și sirena pornite</b> (OUG art. 61).</p>
        ${T.ul([
          'Pot încălca limita de viteză și alte reguli, <b>dar nu și pe cele de la calea ferată</b>.',
          'Trebuie să asculte de polițistul care dirijează.',
          'La roșu sau unde trebuie să cedeze, reduc viteza și merg cu atenție (răspund dacă produc un accident).',
          'Când două vin spre aceeași intersecție din direcții diferite, are prioritate <b>cel din dreapta</b> (OUG art. 62).',
        ])}
        ${T.trap('<p>Ambulanța doar cu girofarul, fără sirenă, <b>nu are prioritate</b>. Și invers: nu au voie să meargă doar cu sirena, fără lumini (Regulament art. 91).</p>')}
        <p>Ce faci tu la lumina roșie, albastră sau galbenă ai văzut în capitolul 1.</p>
      ` },
    ],
    sum: [
      'Pietonul fără trotuar merge pe stânga, cu fața spre mașini. Are prioritate doar angajat pe trecere sau la verdele lui.',
      'Bicicletă / trotinetă de la ==14 ani==, moped de la ==16==. Cască sub ==16 ani==. Pe trecere nu pedalează.',
      'Căruțele: nu pe drumuri naționale și în municipii. Noaptea lumină albă/galbenă în față, roșie în spate.',
      'Coloane: cel mult ==3== șiruri. Tu: cel mult ==30 / 50 km/h== pe lângă ele, pe drum cu o bandă pe sens.',
      'Prioritar = în misiune, cu lumini și sirenă. Între două prioritare: cel din dreapta. Calea ferată se respectă și de ele.',
    ],
  };
  /* ===================== 9. SANCȚIUNI ===================== */
  PB.D.theory.sanctiuni = {
    lead: 'Amenzile pe clase, punctele de penalizare și cazurile în care rămâi fără permis. Nu trebuie să știi suma în lei, ci clasa, numărul de puncte și câte zile de suspendare.',
    sec: [
      { t: 'Amenzile: puncte-amendă și clase', h: `
        <p>Amenda se dă în <b>puncte-amendă</b>. Un punct-amendă = ==5%== din salariul minim brut pe țară (OUG art. 98).</p>
        ${T.tbl(['Clasa', 'Puncte-amendă'], [
          ['I', '==2 – 3=='],
          ['a II-a', '==4 – 5=='],
          ['a III-a', '==6 – 8=='],
          ['a IV-a', '==9 – 20=='],
          ['a V-a', '==21 – 100== (doar pentru firme, persoane juridice)'],
        ])}
        <p>Dacă plătești în ==15 zile== de la primirea procesului-verbal, plătești <b>jumătate din minimul</b> amenzii.</p>
        ${T.trap('<p>Clasa a V-a nu se aplică șoferului persoană fizică, doar firmelor.</p>')}
      ` },
      { t: 'Punctele de penalizare', h: `
        <p>Pe lângă amendă, unele fapte aduc puncte (OUG art. 108). La ==15 puncte== ți se suspendă permisul (art. 103):</p>
        ${T.tbl(['Când', 'Suspendarea'], [
          ['Prima dată când ajungi la 15 puncte', '==30 de zile=='],
          ['Din nou 15 puncte, în ==12 luni== de la sfârșitul suspendării', '==60 de zile=='],
        ])}
        <p>Punctele <b>se anulează după ==6 luni==</b> de la data constatării faptei (OUG art. 103 alin. 4).</p>
        ${T.tbl(['Puncte', 'Exemple de fapte'], [
          ['==2==', 'Viteză cu ==10–20 km/h== peste limită; fără centură; fără faza scurtă ziua; faza lungă la întâlnire; oprire neregulamentară; greșeli la întoarcere, mers înapoi, schimbarea benzii; intrarea unde accesul e interzis.'],
          ['==3==', 'Viteză cu ==21–30 km/h== peste; <b>staționare neregulamentară</b>; luminile de ceață fără ceață; copilul fără centură sau scaun; nu tragi frâna de mână când pleci de lângă mașină; intri în intersecția blocată; oprire pe banda de urgență sau pe carosabilul drumului expres / E.'],
          ['==4==', 'Viteză cu ==31–40 km/h== peste; <b>telefonul în mână</b>; noaptea sau pe ceață fără lumini; nu respecți obligațiile la pană (triunghiuri, avarii); refuzi să dai actele polițistului.'],
          ['==6==', 'Viteză cu ==41–50 km/h== peste; nu respecți <b>„Oprire” sau crucea Sf. Andrei puse la calea ferată</b>; nu asculți de agentul de cale ferată; virezi la stânga peste linia continuă; intri în intersecția cu semafor și o blochezi; staționezi pe autostradă.'],
        ])}
        ${T.mem('<p><b>Viteza urcă din 10 în 10</b>: 10–20 → 2 puncte, 21–30 → 3, 31–40 → 4, 41–50 → 6. Peste 50 nu mai sunt puncte: e direct suspendare (secțiunea următoare).</p>')}
      ` },
      { t: 'Suspendarea directă a permisului', h: `
        <p>Unele fapte te lasă fără permis direct, fără să strângi puncte:</p>
        ${T.tbl(['Zile', 'Faptele (exemple)'], [
          ['==30==', '<b>Trecerea pe roșu</b>; nu asculți de polițist; depășești coloana oprită la semafor sau la calea ferată; nu te prezinți la poliție în 24 h după un accident doar cu pagube; telefonul în mână <b>și</b> încă o regulă încălcată; comportament agresiv (OUG art. 100).'],
          ['==60==', '<b>Nu cedezi pietonului</b> pe trecere; nu cedezi trecerea cui are prioritate; <b>depășire neregulamentară</b>; circulație pe sensul opus; te intercalezi în coloana oficială; treci pe roșu și produci un accident cu pagube (art. 101).'],
          ['==90==', '<b>Alcool</b> la volan (sub limita infracțiunii); viteză cu <b>peste ==50 km/h==</b> peste limită; frâne sau direcție cu defecte periculoase; circulație nejustificată pe banda de urgență; nu cedezi sau depășești greșit și produci un accident cu pagube (art. 102).'],
          ['==120==', 'Viteză cu <b>peste ==70 km/h==</b> peste limită; nu oprești la <b>calea ferată cu barierele coborâte</b> sau cu lumini roșii / sunet; <b>întoarcere, mers înapoi sau mers pe contrasens pe autostradă</b> ori trecerea prin zona mediană.'],
        ])}
        ${T.mem('<p>Gândește-te la gravitate: <b>30</b> pentru roșu și polițist, <b>60</b> pentru prioritate și depășire, <b>90</b> pentru alcool și +50, <b>120</b> pentru +70, calea ferată și autostrada pe contrasens.</p>')}
      ` },
      { t: 'Infracțiunile', h: `
        <p>Faptele cele mai grave nu mai sunt contravenții, ci <b>infracțiuni</b> (Codul penal):</p>
        ${T.ul([
          'conducerea unei mașini <b>neînmatriculate</b> (art. 334);',
          'conducerea <b>fără permis</b>, cu permisul suspendat sau anulat ori cu o categorie pe care nu o ai (art. 335);',
          'conducerea cu peste ==0,80 g/l== alcool în sânge sau sub influența drogurilor (art. 336);',
          '<b>refuzul</b> de a da mostre biologice (art. 337);',
          '<b>părăsirea locului accidentului</b> cu victime sau ștergerea urmelor (art. 338).',
        ])}
        ${T.info('<p>Pentru infracțiuni se face dosar penal. Permisul se reține și, la condamnare, poate fi anulat: iei examenul de la capăt.</p>')}
      ` },
    ],
    sum: [
      'Punct-amendă = ==5%== din salariul minim. Clasele: I 2–3, II 4–5, III 6–8, IV 9–20, V 21–100 (doar firme).',
      'Plătești jumătate din minim în ==15 zile==.',
      '==15 puncte== → ==30 de zile==; din nou în 12 luni → ==60==. Punctele dispar după ==6 luni==.',
      'Viteză: +10–20 → 2p, +21–30 → 3p, +31–40 → 4p, +41–50 → 6p, +50 → 90 zile, +70 → 120 zile.',
      'Roșu / polițist: 30 zile. Pieton / prioritate / depășire: 60. Alcool: 90. Calea ferată cu bariere / contrasens pe autostradă: 120.',
    ],
  };
  /* ===================== 10. CONDUCERE PREVENTIVĂ ȘI ECOLOGICĂ ===================== */
  PB.D.theory.preventiv = {
    lead: 'Întrebările de aici nu au articole de lege: verifică dacă știi cum să eviți un accident și cum să consumi mai puțin. Răspunsul corect e aproape mereu cel mai prudent: încetinești, păstrezi distanța, nu faci mișcări bruște.',
    sec: [
      { t: 'Ce înseamnă conducerea preventivă', h: `
        <p>Conduci astfel încât să eviți accidentul <b>chiar dacă ceilalți greșesc</b> și chiar dacă vremea e rea. Pe scurt:</p>
        ${T.ul([
          '<b>Privești departe</b> în față și verifici des oglinzile, ca să vezi pericolul din timp.',
          '<b>Păstrezi spațiu</b> în jurul mașinii: în față, în spate și în lateral.',
          '<b>Anticipezi</b>: te gândești ce ar putea face greșit ceilalți (copilul de lângă drum, mașina care iese din curte).',
          '<b>Te faci văzut</b>: lumini aprinse, semnalizare din timp.',
          'Ai mereu o <b>cale de scăpare</b>: un loc în care să te poți feri.',
        ])}
        <p>Cele mai multe accidente vin din <b>viteză neadaptată</b>, <b>neatenție</b> (telefonul), <b>neacordarea priorității</b>, <b>depășiri greșite</b>, <b>distanță prea mică</b>, oboseală și alcool.</p>
      ` },
      { t: 'Distanța de oprire', h: `
        <p>Din momentul în care vezi pericolul până te oprești, mașina parcurge două distanțe:</p>
        ${T.tbl(['Distanța', 'Ce e', 'Ce o mărește'], [
          ['**De reacție**', 'Cât mergi până apuci să apeși frâna (cam o secundă).', 'Oboseala, alcoolul, telefonul, neatenția, viteza.'],
          ['**De frânare**', 'Cât mai mergi după ce ai apăsat frâna.', 'Viteza (crește mult mai repede decât ea), drumul ud sau înghețat, anvelopele și frânele uzate, încărcătura.'],
        ])}
        ${T.mem('<p><b>Viteză dublă → distanță de frânare de patru ori mai mare.</b> Pe drum ud distanța de frânare e cam dublă, pe gheață de mai multe ori mai mare.</p>')}
        <p>De aceea, distanța față de cel din față o mărești pe ploaie, pe zăpadă, noaptea și când ești obosit.</p>
      ` },
      { t: 'Ploaia, ceața, iarna, noaptea', h: `
        ${T.tbl(['Situația', 'Ce faci'], [
          ['**Acvaplanare** (mașina „plutește” pe apă, volanul devine ușor)', 'Iei piciorul de pe accelerație, ții volanul drept, <b>nu frânezi brusc</b>, până când roțile prind din nou drumul. O previi cu viteză mică și anvelope bune.'],
          ['**Ceață**', 'Reduci viteza, faza scurtă și luminile de ceață. <b>Nu faza lungă</b>: lumina se reflectă în ceață și te orbește. Mărești distanța.'],
          ['**Polei, zăpadă**', 'Viteză mică, mișcări line la volan, accelerație și frână. Pornești lin (eventual în treapta a doua). Mărești mult distanța.'],
          ['**Frânare pe polei, fără ABS**', 'Frânezi în trepte (apeși și eliberezi repetat), ca roțile să nu se blocheze.'],
          ['**Frânare cu ABS**', 'Apeși frâna ferm și o ții apăsată. Poți vira în timp ce frânezi.'],
          ['**Coborâre lungă**', 'Folosești frâna de motor (o treaptă inferioară). Nu cobori „la liber”.'],
          ['**Noaptea, ești orbit** de farurile din față', 'Nu te uiți în faruri: privești spre marginea din dreapta a drumului și reduci viteza.'],
          ['**Vânt lateral** (poduri, ieșirea din pădure)', 'Ții ferm volanul și reduci viteza.'],
        ])}
      ` },
      { t: 'Derapajul și pana bruscă', h: `
        ${T.tbl(['Ce se întâmplă', 'Ce faci'], [
          ['**Derapează spatele** (supravirare)', 'Rotești volanul <b>în direcția în care alunecă spatele</b> și iei ușor piciorul de pe accelerație. Fără frânare bruscă.'],
          ['**Fața nu ascultă de volan**, mașina merge drept în viraj (subvirare)', 'Iei piciorul de pe accelerație și reduci puțin unghiul volanului, ca roțile să prindă din nou.'],
          ['**Explodează o anvelopă** în mers', 'Ții <b>ferm volanul</b> cu ambele mâini (mașina trage spre roata spartă), nu frânezi brusc, reduci treptat viteza și oprești în afara carosabilului.'],
          ['**Cedează frâna**', 'Pompezi pedala, treci în trepte inferioare, tragi treptat frâna de mână.'],
        ])}
        ${T.trap('<p>În toate situațiile de pierdere a controlului, răspunsul „frânez brusc” e greșit.</p>')}
      ` },
      { t: 'Oboseala și starea ta', h: `
        ${T.ul([
          'Pe drum lung faci <b>pauză cam la 2 ore</b>. La primele semne de somn (căscat, pleoape grele, nu-ți amintești ultimii kilometri) oprești și te odihnești. Geamul deschis și muzica nu ajută.',
          '<b>Medicamentele</b> care dau somnolență (scrie pe prospect) te fac la fel de periculos ca alcoolul.',
          'Supărarea, graba și nervii te fac să riști. Nu răspunzi provocărilor din trafic.',
        ])}
      ` },
      { t: 'Ceilalți de pe drum', h: `
        ${T.tbl(['Vezi', 'Gândește-te că'], [
          ['O <b>minge</b> care sare în drum', 'În spatele ei vine un copil. Frânezi.'],
          ['<b>Copii</b> sau <b>vârstnici</b> lângă drum', 'Pot traversa brusc sau încet. Reduci viteza.'],
          ['<b>Autobuz</b> oprit în stație', 'Cineva poate ieși prin fața lui.'],
          ['<b>Biciclist</b>', 'Se poate clătina sau feri de o groapă. Îi lași spațiu.'],
          ['<b>Camion</b> care virează', 'Are nevoie de mult loc și are <b>unghiuri moarte</b> mari. Dacă nu-i vezi oglinzile, nici el nu te vede.'],
          ['Mașină cu semnalizarea pornită de mult', 'Poate a uitat-o. Nu te baza pe ea.'],
        ])}
      ` },
      { t: 'Conducerea ecologică', h: `
        <p>Consumi mai puțin și poluezi mai puțin dacă:</p>
        ${T.ul([
          'pornești lin și <b>treci devreme într-o treaptă superioară</b>;',
          'mergi cu <b>viteză constantă</b> și anticipezi, ca să nu frânezi și să accelerezi degeaba;',
          'folosești <b>frâna de motor</b> când te apropii de o oprire;',
          'oprești motorul la o așteptare mai lungă;',
          'ai <b>presiunea corectă</b> în anvelope (dezumflate = consum mai mare);',
          'nu cari greutăți inutile și scoți <b>portbagajul de pe plafon</b> când nu îl folosești;',
          'folosești cu măsură aerul condiționat și nu mergi repede cu geamurile deschise;',
          'faci reviziile la timp (filtre, ulei).',
        ])}
        ${T.trap('<p>Nu încălzești motorul pe loc, cu mașina oprită: pornești și conduci lin primii kilometri.</p>')}
      ` },
    ],
    sum: [
      'Conducere preventivă: privești departe, păstrezi spațiu, anticipezi greșelile altora.',
      'Distanța de oprire = reacție + frânare. Viteză dublă = frânare de 4 ori mai lungă.',
      'Acvaplanare: fără accelerație, volan drept, fără frână bruscă. Ceață: faza scurtă + ceață, nu faza lungă.',
      'Derapaj spate: volanul spre direcția în care alunecă spatele. Anvelopă spartă: ții ferm volanul.',
      'Eco: treapta mare devreme, viteză constantă, anvelope umflate corect, fără portbagaj pe plafon.',
    ],
  };

  /* ===================== 11. PRIM AJUTOR ===================== */
  PB.D.theory.prim = {
    lead: 'Puține întrebări la examen, dar ușor de luat dacă știi ordinea pașilor. Regula de bază: nu te pui în pericol, anunți 112 și nu faci nimic care poate agrava starea victimei.',
    sec: [
      { t: 'Pașii, în ordine', h: `
        ${T.tbl(['#', 'Pasul', 'Cum'], [
          ['1', '**Asiguri locul**', 'Oprești în siguranță, pornești avariile, pui triunghiurile. Oprești motoarele mașinilor implicate, nu fumezi.'],
          ['2', '**Suni la 112**', 'Spui unde e accidentul, câte victime sunt și cum arată, dacă sunt oameni blocați, foc sau scurgeri.'],
          ['3', '**Verifici victimele**', 'Îi vorbești, o atingi ușor pe umăr: e conștientă? Respiră? (privești pieptul, asculți, simți aerul, cam ==10 secunde==).'],
          ['4', '**Acorzi primul ajutor**', 'După ce ai văzut ce are: respirația, sângerarea, apoi restul.'],
          ['5', '**Rămâi cu ea**', 'O ții la căldură, o liniștești și o supraveghezi până vine ambulanța.'],
        ])}
        ${T.trap('<p><b>Nu miști victima</b> decât dacă e în pericol imediat (foc, explozie, mașina poate fi lovită). Poate avea coloana lezată.</p><p>Nu îi dai de băut, de mâncat sau medicamente.</p>')}
      ` },
      { t: 'Victima inconștientă', h: `
        ${T.tbl(['Victima', 'Ce faci'], [
          ['<b>Respiră</b>', 'O pui în <b>poziția laterală de siguranță</b> (pe o parte, capul ușor pe spate), ca să nu se înece cu vomă sau cu limba.'],
          ['<b>Nu respiră</b>', 'Suni la 112 și începi <b>resuscitarea</b>: ==30 de compresii== pe mijlocul pieptului, adânci de ==5–6 cm==, cam ==100–120 pe minut==, apoi ==2 respirații==. Continui până vine ajutorul.'],
        ])}
        ${T.trap('<p><b>Motociclistului nu îi scoți casca</b>. O scoate doar cine știe, și doar dacă e absolut necesar (nu respiră).</p>')}
      ` },
      { t: 'Sângerarea, fracturile, arsurile, șocul', h: `
        ${T.tbl(['Problema', 'Ce faci', 'Ce nu faci'], [
          ['**Sângerare**', 'Apeși direct pe rană cu un pansament din trusă și faci un bandaj compresiv. Ridici mâna sau piciorul rănit, dacă nu e rupt.', 'Nu scoți obiectele înfipte în rană: le fixezi pe loc.'],
          ['**Sângerare foarte puternică** la mână sau picior', 'Dacă presiunea nu o oprește: <b>garou</b> deasupra rănii și <b>notezi ora</b> la care l-ai pus.', 'Nu pui garou pe gât sau pe trunchi.'],
          ['**Fractură**', 'Imobilizezi zona în poziția în care e găsită.', 'Nu încerci să pui osul la loc.'],
          ['**Arsură**', 'Răcești cu apă rece cam ==10–20 de minute== și acoperi curat.', 'Nu dezlipești hainele lipite, nu spargi bășicile, nu pui ulei sau creme.'],
          ['**Șoc** (palid, transpirat, puls rapid, amețit)', 'Îl culci, îl învelești, ridici picioarele (dacă nu are fracturi la picioare sau bazin).', 'Nu îi dai de băut.'],
        ])}
      ` },
    ],
    sum: [
      'Ordinea: asiguri locul → 112 → verifici conștiența și respirația → ajutor → supraveghezi.',
      'Inconștient care respiră: poziția laterală de siguranță. Nu respiră: ==30 compresii : 2 respirații==.',
      'Nu miști victima, nu scoți casca motociclistului, nu dai apă.',
      'Sângerare: apeși pe rană. Garou doar la mâini și picioare, cu ora notată.',
    ],
  };

  /* ===================== 12. MAȘINA ===================== */
  PB.D.theory.masina = {
    lead: 'Câteva întrebări despre semnele că mașina are o problemă. Trebuie să recunoști simptomul și să știi dacă poți continua drumul sau trebuie să oprești.',
    sec: [
      { t: 'Martorii de bord', h: `
        ${T.tbl(['Culoarea', 'Înseamnă', 'Exemple'], [
          ['<b style="color:#cf1f2e">Roșu</b>', '<b>Oprești</b> cât mai repede, în siguranță.', 'Presiunea uleiului, temperatura motorului, sistemul de frânare, încărcarea bateriei.'],
          ['<b style="color:#c88a00">Galben / portocaliu</b>', 'Ceva nu merge bine: mergi la service cât de curând.', 'Motorul (check engine), ABS, ESP, presiunea în anvelope.'],
          ['<b style="color:#0d7a3e">Verde</b> / <b style="color:#0b4f9c">albastru</b>', 'Doar te informează.', 'Semnalizarea, luminile de poziție (verde); faza lungă (albastru).'],
        ])}
        ${T.trap('<p>Se aprinde martorul de <b>presiune a uleiului</b> în mers: oprești imediat motorul. Mergând mai departe, îl distrugi.</p><p>Martorul <b>bateriei</b> aprins în mers: alternatorul nu încarcă (de multe ori cureaua). Mașina merge până se descarcă bateria.</p>')}
      ` },
      { t: 'Frânele și direcția', h: `
        ${T.tbl(['Simptomul', 'Cauza probabilă'], [
          ['Pedala de frână e <b>moale</b>, coboară mult', 'Aer în sistem sau lichid de frână puțin / pierderi. Nu mai conduci.'],
          ['Mașina <b>trage într-o parte la frânare</b>', 'Frânele lucrează inegal pe roțile din stânga și din dreapta.'],
          ['<b>Scârțâit</b> la frânare', 'Plăcuțe uzate.'],
          ['<b>Vibrații</b> în pedală sau volan la frânare', 'Discuri deformate (cu ABS, vibrația la frânarea bruscă e normală).'],
          ['Volanul are <b>joc mare</b>', 'Uzuri în mecanismul de direcție. Periculos.'],
          ['Mașina <b>trage într-o parte în mers</b>', 'Presiune diferită în anvelope sau geometria roților.'],
          ['<b>Vibrații în volan</b> la anumite viteze', 'Roți neechilibrate.'],
          ['Volanul devine <b>greu</b>', 'Anvelope dezumflate sau defect la servodirecție.'],
        ])}
        <p><b>ABS-ul</b> împiedică blocarea roților la frânare, ca să poți vira în timp ce frânezi. Nu scurtează neapărat distanța de frânare.</p>
        <p>Defectele periculoase la frâne sau direcție costă ==90 de zile== de suspendare (capitolul 9).</p>
      ` },
      { t: 'Anvelopele', h: `
        ${T.ul([
          'Adâncimea minimă a profilului: ==1,6 mm==. Sub ea, mai ales pe ud, aderența scade foarte mult.',
          'Presiunea o verifici <b>la rece</b>, după valorile producătorului (pe ușă, pe capacul rezervorului sau în manual).',
          '<b>Dezumflată</b>: se uzează pe margini, se încălzește, crește consumul, mașina e greu de condus. <b>Prea umflată</b>: se uzează la mijloc, aderență mai mică.',
          'Pe aceeași axă: anvelope de același fel și aceeași mărime.',
          'Pe drumul acoperit cu <b>zăpadă, gheață sau polei</b>, anvelopele de iarnă sunt obligatorii.',
          'Tăieturile sau umflăturile pe flanc: anvelopa se schimbă.',
        ])}
      ` },
      { t: 'Motorul și fumul', h: `
        ${T.tbl(['Ce vezi', 'Ce înseamnă'], [
          ['Fum <b>albastru</b>', 'Motorul arde ulei.'],
          ['Fum <b>negru</b>', 'Ardere incompletă: prea mult combustibil (des la diesel).'],
          ['Fum <b>alb, gros</b>, și la cald', 'Arde lichid de răcire (de exemplu, garnitura de chiulasă).'],
          ['Acul temperaturii urcă în roșu', 'Supraîncălzire: oprești. <b>Nu deschizi bușonul</b> vasului de expansiune cu motorul fierbinte.'],
          ['Turația crește, dar mașina nu accelerează', 'Ambreiajul patinează.'],
          ['Mașina se leagănă mult după o denivelare', 'Amortizoare uzate (și frânarea devine mai lungă).'],
        ])}
        <p><b>Uleiul</b> îl verifici cu motorul oprit, pe teren plan: nivelul trebuie să fie între MIN și MAX pe joja de ulei.</p>
      ` },
      { t: 'Verificările tale', h: `
        ${T.ul([
          'Funcționarea <b>luminilor și a semnalizării</b> (e și obligație legală).',
          'Parbrizul, luneta, oglinzile și plăcuțele cu numărul curate.',
          'Ștergătoarele și lichidul de parbriz.',
          'Nivelurile: ulei, lichid de răcire, lichid de frână.',
          'Presiunea și starea anvelopelor.',
          'Trusa, triunghiurile, stingătorul, în termen.',
        ])}
      ` },
    ],
    sum: [
      'Martor roșu = oprești. Galben = service curând. Verde / albastru = informare.',
      'Pedala moale = nu mai conduci. Trage la frânare = frâne inegale. Vibrații în volan = roți neechilibrate.',
      'Profil minim ==1,6 mm==. Presiunea la rece. Iarnă: anvelope de iarnă pe zăpadă, gheață, polei.',
      'Fum albastru = ulei, negru = combustibil prea mult, alb gros = lichid de răcire.',
    ],
  };
})(window.PB);
