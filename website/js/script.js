    {
      const $ = s => document.querySelector(s);
      const ic = {
        plane: '<path d="M2 16l20-8-4 10-5-3-3 4v-5z"/>',
        pack: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3"/>',
        bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
        boat: '<path d="M3 16l2 4h14l2-4zM12 4v10M12 4l6 8h-6"/>',
        group: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5"/>',
        car: '<path d="M3 17h18M5 17l2-6h10l2 6"/><circle cx="8" cy="18" r="1.5"/><circle cx="16" cy="18" r="1.5"/>',
        shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
        doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'
      };
      const svcs = [
        ['plane', 'Vliegtickets', 'KLM en SLM naar Paramaribo, ook vanuit Suriname. Altijd all-in.', 'reizen'],
        ['pack', 'Pakketreizen', 'Vlucht, verblijf en tours in één boeking.', 'reizen'],
        ['bed', 'Hotels en vakantiehuizen', 'Hotels van minimaal 3 sterren, appartementen en huizen.', 'reizen'],
        ['boat', 'Tours binnenland', 'Regenwoud, rivieren en marrondorpen met gids.', 'tours'],
        ['group', 'Groepsreizen', 'Op data die u kiest, of een themareis op maat.', 'reizen'],
        ['car', 'Autoverhuur', 'Automaat met airco, gratis ophalen op Zanderij.', 'diensten'],
        ['shield', 'Reisverzekeringen', 'Reis- en annuleringsverzekering via Europeesche.', 'diensten'],
        ['doc', 'Visum en Entree Fee', 'Begeleiding bij de aanvraag, zodat niets misgaat.', 'suriname']];
      $('#svcGrid').innerHTML = svcs.map(([i, t, d, h]) => `<a class="card svc" href="#${h}"><div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[i]}</svg></div><h4>${t}</h4><p>${d}</p></a>`).join('');
      const deals = [
        ['t-r', 'Actie', 'Amsterdam – Paramaribo retour', 'SLM · 7 dagen t/m 3 maanden · 2 × 25 kg', '#2B7058'],
        ['t-g', 'Lastminute', 'Vertrek binnen 2 weken', 'Nog enkele plekken · KLM of SLM', '#3E8A63'],
        ['t-j', 'Feestdagen', 'December in Suriname', 'Boek vroeg: goedkope plaatsen gaan snel', '#256650']];
      $('#deals').innerHTML = deals.map(([c, l, t, m, bg]) => `<article class="deal"><div class="ph" style="background:repeating-linear-gradient(135deg,${bg} 0 16px,#1F5C45 16px 32px)"><span class="tag ${c}">${l}</span></div><div class="bd"><h4>${t}</h4><div class="meta">${m}</div><div class="row"><span class="price" style="font-size:18px">Prijs op aanvraag</span><a class="btn r" href="#offerte" style="min-height:46px;padding:0 18px">Reserveren</a></div></div></article>`).join('');
      const tours = [
        ['Anaula Nature Resort', 'Boven-Suriname', '3 of 4 dagen', 'Vervoer per bus of vliegtuig'],
        ['Awarradam', 'Gran Rio', '4 of 5 dagen', 'Te combineren met Palumeu of Kasikasima'],
        ['Palumeu', 'Zuid-Suriname, Trio- en Wajanadorpen', '4 of 5 dagen', 'Te combineren met Awarradam'],
        ['Danpaati', 'Boven-Suriname', '3, 4 of 5 dagen', 'Dorpswandeling, eilandtour en traditionele massage'],
        ['Kabalebo Nature Resort', 'West-Suriname', '3, 4, 7 of 8 dagen', 'Kamers met airco mogelijk'],
        ['Kasikasima', 'Zuid-Suriname, bij Palumeu', '8 dagen', 'Voor groepen van 4'],
        ['Stone Island en Overbridge', 'Brokopondo, Brownsberg', '4 dagen', 'Fruit en snacks inbegrepen'],
        ['Jaw Jaw', 'Boven-Suriname, marrondorp', '3 dagen', 'Te combineren met Kumalu'],
        ['Kumalu', 'Boven-Suriname', '5 dagen', 'Verblijf in Jaw Jaw en Kumalu'],
        ['Brownsberg', 'Brokopondo', 'Dagtocht of met overnachting', 'Dagtocht inclusief lunch'],
        ['Santigron', 'Marrondorp aan de Saramacca', 'Dagtocht of 2 dagen', 'Volpension']];
      $('#tourRows').innerHTML = tours.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('');
      $('#tourTeaser').innerHTML = tours.filter((_, i) => [1, 4, 9, 10].includes(i)).map(r => `<a class="card svc" href="#tours" style="padding:22px"><h4>${r[0]}</h4><p>${r[2]} · ${r[1]}</p></a>`).join('');
      const cars = [['Klein', 'Toyota Starlet', '€ 20', '€ 18', '€ 17'], ['Middenklasse', 'Toyota Corona, Carina', '€ 30', '€ 27', '€ 25'], ['Groot', 'Toyota Crown', '€ 40', '–', '–'], ['Jeep 4WD', 'Toyota RAV4, Suzuki Vitara', '€ 50', '€ 40', '€ 35'], ['Pick-up', 'Enkele of dubbele cabine', '€ 50', '–', '–'], ['Personenbus', '8 personen', '€ 60', '–', '–']];
      $('#carRows').innerHTML = cars.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td class="n">${r[4]}</td></tr>`).join('');
      const faq = [
        ['Waarom zie ik geen tickets van € 400 of € 500?', 'Wij tonen alleen all-in prijzen, zodat u achteraf niet voor verrassingen komt te staan. Prijzen kunnen wel veranderen als de luchtvaartmaatschappij haar tarieven aanpast.'],
        ['Wat kost een ticket in de zomer of met kerst?', 'Dat hangt af van de beschikbaarheid op het moment van boeken. Goedkope plaatsen zijn in vakantieperiodes snel op. Is een vlucht vol, dan kan een wachtlijst nog een plek opleveren.'],
        ['Wanneer moet ik boeken voor december?', 'Zo vroeg mogelijk. Hoe eerder u boekt, hoe groter de kans op een goedkoper ticket.'],
        ['Zijn er nog seizoenen bij SLM?', 'In principe niet meer. Wel zijn de goedkopere tickets in vakantieperiodes beperkt of niet beschikbaar.'],
        ['Kan ik ook gewoon langskomen?', 'Ja, graag. Ons kantoor aan het Annie Romeinplein 50 in Amsterdam Zuidoost is open op werkdagen en zaterdag.']];
      $('#faq').innerHTML = faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
      const kinds = ['Vliegticket', 'Pakketreis', 'Hotel of vakantiehuis', 'Tour binnenland', 'Groepsreis', 'Autohuur', 'Reisverzekering', 'Hulp bij visum'];
      $('#chips').innerHTML = kinds.map((k, i) => `<label><input type="checkbox" value="${k}" ${i === 0 ? 'checked' : ''}> ${k}</label>`).join('');

      const pages = ['home', 'reizen', 'tours', 'suriname', 'diensten', 'offerte', 'contact'];
      function show() {
        const h = (location.hash || '#home').slice(1);
        const p = pages.includes(h) ? h : 'home';
        document.querySelectorAll('.page').forEach(s => s.classList.toggle('on', s.id === 'p-' + p));
        document.querySelectorAll('nav.main a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + p));
        $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
        window.scrollTo(0, 0);
      }
      window.addEventListener('hashchange', show); show();
      $('#menuBtn').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', String(o)); });

      $('#quick').addEventListener('submit', e => { e.preventDefault(); $('#fFrom').value = $('#qFrom').value; $('#fTo').value = $('#qTo').value; $('#fDep').value = $('#qDate').value; $('#fPax').value = $('#qPax').value || 1; location.hash = 'offerte'; });

      const fields = [['lName', 'fName', v => v.trim().length > 1], ['lTel', 'fTel', v => v.replace(/\D/g, '').length >= 9], ['lMail', 'fMail', v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)]];
      $('#offForm').addEventListener('submit', e => {
        e.preventDefault(); let ok = true;
        for (const [l, f, t] of fields) { const good = t($('#' + f).value); $('#' + l).classList.toggle('bad', !good); if (!good && ok) { $('#' + f).focus(); ok = false; } }
        if (!ok) return;
        const kies = [...document.querySelectorAll('#chips input:checked')].map(i => i.value).join(', ') || '–';
        const txt = `Offerteaanvraag Ghabiang Travel\n\nBoeken: ${kies}\nVan: ${$('#fFrom').value}\nNaar: ${$('#fTo').value}\nVertrek: ${$('#fDep').value || 'flexibel'}\nTerug: ${$('#fRet').value || 'flexibel'}\nPersonen: ${$('#fPax').value}\n\nNaam: ${$('#fName').value}\nTelefoon: ${$('#fTel').value}\nE-mail: ${$('#fMail').value}\nTerugbellen: ${$('#fCall').checked ? 'ja' : 'nee'}\n\nWensen: ${$('#fMsg').value || '–'}`;
        $('#out').textContent = txt; $('#offForm').style.display = 'none'; $('#done').classList.add('on'); $('#done').scrollIntoView({ block: 'start' });
      });
      $('#editBtn').addEventListener('click', () => { $('#done').classList.remove('on'); $('#offForm').style.display = ''; });
      $('#copyBtn').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#out').textContent); $('#copyMsg').textContent = 'Gekopieerd.'; } catch (err) { $('#copyMsg').textContent = 'Kopiëren lukt hier niet. Selecteer de tekst en kopieer hem handmatig.'; } });
    }