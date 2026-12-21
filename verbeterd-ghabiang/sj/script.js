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

  // DIENSTEN
  const svcs = [
    ['plane', 'Vliegtickets', 'Vliegtickets naar onder andere Suriname en de Antillen. Wij helpen u graag bij het vinden van een passende vlucht.', 'reizen'],
    ['pack', 'Pakketreizen', 'Een complete reis met vervoer, accommodatie en eventueel excursies. Wij denken graag met u mee.', 'reizen'],
    ['bed', 'Hotels en vakantiehuizen', 'Ontdek ons aanbod aan hotels, appartementen en vakantiehuizen.', 'reizen'],
    ['boat', 'Tours binnenland', 'Ontdek de natuur, cultuur en bijzondere plekken van Suriname met onze tours.', 'tours'],
    ['group', 'Groepsreizen', 'Samen op reis? Informeer naar de mogelijkheden voor een groepsreis op maat.', 'reizen'],
    ['car', 'Autoverhuur', 'Een auto huren in Suriname? Neem contact met ons op voor de mogelijkheden.', 'diensten'],
    ['shield', 'Reisverzekeringen', 'Ga goed voorbereid op reis. Wij informeren u graag over reis- en annuleringsverzekeringen.', 'diensten'],
    ['doc', 'Visum en Entry Fee', 'Heeft u vragen over uw reisdocumenten of de Entry Fee? Wij helpen u graag op weg.', 'suriname']
  ];

  $('#svcGrid').innerHTML = svcs.map(([i, t, d, h]) =>
    `<a class="card svc" href="#${h}">
      <div class="ico">
        <svg viewBox="0 0 24 24" aria-hidden="true">${ic[i]}</svg>
      </div>
      <h4>${t}</h4>
      <p>${d}</p>
    </a>`
  ).join('');


  // REISAANBOD
  // ACTUELE AANBIEDINGEN
const deals = [
  {
    label: 'ACTIE',
    title: 'Vliegtickets naar Suriname',
    description: 'Amsterdam – Paramaribo met KLM en SLM.',
    price: 'Prijs op aanvraag',
    image: 'assets/ghabiang-travel-plane.png'
  },
  {
    label: 'LASTMINUTES',
    title: 'Lastminute reizen',
    description: 'Bekijk de mogelijkheden voor vertrek op korte termijn.',
    price: 'Prijs op aanvraag',
    image: 'assets/lastminute-suriname.png'
  },
  {
    label: 'VAKANTIES',
    title: 'December in Suriname',
    description: 'Plan uw reis naar Suriname tijdens de feestdagen.',
    price: 'Prijs op aanvraag',
    image: 'assets/december-suriname.png'
  }
];

$('#deals').innerHTML = deals.map(deal => `
  <article class="deal">
    <div class="deal-image">
      <img src="${deal.image}" alt="Vliegtuig boven het Surinaamse regenwoud en Paramaribo">
      <span class="deal-label">${deal.label}</span>
    </div>

    <div class="deal-content">
      <h3>${deal.title}</h3>
      <p>${deal.description}</p>

      <div class="deal-bottom">
        <span class="deal-price">${deal.price}</span>

        <a class="btn r" href="#contact">
          Neem contact op
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </article>
`).join('');

$('#deals').innerHTML = deals.map(deal => `
  <article class="deal">
    <div class="deal-image">
      <img src="${deal.image}" alt="Vliegtuig boven het Surinaamse regenwoud en Paramaribo">
      <span class="deal-label">${deal.label}</span>
    </div>

    <div class="deal-content">
      <h3>${deal.title}</h3>
      <p>${deal.description}</p>

      <div class="deal-bottom">
        <span class="deal-price">${deal.price}</span>

        <a class="btn r" href="#contact">
          Neem contact op
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </article>
`).join('');


  // TOURS IN SURINAME
  const tours = [
    ['Paramaribo Stadstour', 'Paramaribo', 'Halve dag', 'Ontdek de historische binnenstad en leer meer over de geschiedenis en cultuur van Paramaribo.'],

    ['Brownsberg', 'Brokopondo', 'Duur in overleg', 'Geniet van de natuur, wandel door het tropisch regenwoud en ontdek de omgeving van het Brokopondostuwmeer.'],

    ['Paratour & Vlindertuin', 'Para', 'Duur in overleg', 'Bezoek de Vlindertuin en ontdek verschillende bezienswaardigheden in het district Para. Ook te combineren met recreatieoord Colakreek.'],

    ['Commewijne boottocht', 'Commewijne', '1 dag', 'Vaar langs historische plantages en ontdek de bijzondere geschiedenis van het district Commewijne.'],

    ['Commewijne Peperpot fietstour', 'Peperpot, Commewijne', '4–5 uur', 'Een fietstocht van ongeveer 20 kilometer door de omgeving van Peperpot, waarbij natuur en geschiedenis samenkomen.'],

    ['Jodensavanne & Blaka Watra', 'Jodensavanne en Blaka Watra', '1 dag', 'Ontdek de historische overblijfselen van Jodensavanne en geniet daarna van de natuur bij Blaka Watra. Ook te combineren met een overnachting bij Overbridge.'],

    ['Santigron', 'Aan de Saramaccarivier', '1 dag', 'Maak kennis met de cultuur en tradities van de Marrongemeenschap tijdens een bezoek aan het dorp Santigron.'],

    ['Sunset & Dolphins', 'Surinamerivier', '3 uur', 'Ga mee het water op en geniet van een boottocht waarbij u op zoek gaat naar dolfijnen en de zonsondergang bewondert.'],

    ['Warappakreek', 'Commewijne', '1 dag', 'Ontdek de natuur en geschiedenis van Commewijne tijdens een tocht door de bijzondere Warappakreek.'],

    ['Anaula Nature Resort', 'Boven-Surinamerivier', 'Duur in overleg', 'Verblijf midden in de natuur en maak kennis met de cultuur en leefwijze van de lokale gemeenschappen langs de Boven-Surinamerivier.'],

    ['Awarradam', 'Gran Rio', '4 of 5 dagen', 'Ontdek de natuur en cultuur van het binnenland. Bezoek lokale dorpen, geniet van de rivier en ervaar de bijzondere omgeving van Awarradam.'],

    ['Danpaati', 'Boven-Surinamerivier', '3, 4 of 5 dagen', 'Verblijf op een eiland in de Boven-Surinamerivier en ontdek de natuur en cultuur van de omgeving.'],

    ['Fredericksdorp boottocht', 'Commewijne', '2 dagen (1 nacht)', 'Ontdek de historische plantages van Commewijne tijdens een boottocht met overnachting bij Fredericksdorp.'],

    ['Fredericksdorp fietstour', 'Commewijne', '2 dagen (1 nacht) of dagtour', 'Verken de historische omgeving van Fredericksdorp per fiets. Deze tour is ook als dagtocht mogelijk.'],

    ['Stone Island & Overbridge', 'Brokopondo en omgeving', '4 dagen (3 nachten)', 'Ontdek verschillende bijzondere plekken in Suriname, waaronder Brownsberg, Stone Island, Jodensavanne, Blaka Watra en Overbridge.'],

    ['Palumeu', 'Boven-Tapanahonyrivier', '4 of 5 dagen', 'Maak kennis met de natuur en cultuur van het Surinaamse binnenland tijdens een meerdaags verblijf in Palumeu.'],

    ['Galibi', 'Monding van de Marowijnerivier', '2 of 3 dagen', 'Ontdek het kustgebied van Galibi en maak kennis met de bijzondere natuur en omgeving. Het programma is afhankelijk van de reisduur.'],

    ['Jaw Jaw', 'Boven-Surinamerivier', '3 dagen', 'Ontdek de omgeving van Brownsberg en Jaw Jaw en maak kennis met de natuur en cultuur van het binnenland.'],

    ['Kabalebo Nature Resort', 'West-Suriname', '3, 4, 7 of 8 dagen', 'Geniet van een verblijf midden in de natuur van West-Suriname. Er zijn accommodaties met en zonder airconditioning.'],

    ['Kasikasima', 'Kasikasimagebergte', '8 dagen (7 nachten)', 'Ontdek het bijzondere Kasikasimagebergte tijdens een avontuurlijke meerdaagse reis door het Surinaamse binnenland.'],

    ['Kumalu', 'Boven-Surinamerivier', '5 dagen (4 nachten)', 'Ontdek verschillende bijzondere locaties in het binnenland, waaronder Jaw Jaw, Kumalu en Asindonopo.'],

    ['Nickerie Bigipang', 'Nickerie en Bigipan', '2 dagen (1 nacht)', 'Ontdek het westen van Suriname en de bijzondere natuur van het Bigipan-gebied.']
  ];

  $('#tourRows').innerHTML = tours.map(
    r => `<tr>
      <td><b>${r[0]}</b></td>
      <td>${r[1]}</td>
      <td>${r[2] || '–'}</td>
      <td>${r[3]}</td>
    </tr>`
  ).join('');


  // UITGELICHTE TOURS
  $('#tourTeaser').innerHTML = tours
    .filter((_, i) => [1, 10, 11, 19].includes(i))
    .map(r => `
      <a class="card svc" href="#tours" style="padding:22px">
        <h4>${r[0]}</h4>
        <p>${r[2]} · ${r[1]}</p>
      </a>
    `)
    .join('');


  // AUTOVERHUUR
const cars = [
  ['Klein', 'Toyota Starlet', '€ 20', '€ 18', '€ 17'],
  ['Middenklasse', 'Toyota Corona, Carina', '€ 30', '€ 27', '€ 25'],
  ['Groot', 'Toyota Crown', '€ 40', '–', '–'],
  ['Jeep 4WD', 'Toyota RAV4, Suzuki Vitara', '€ 50', '€ 40', '€ 35'],
  ['Pick-up', 'Enkele of dubbele cabine', '€ 50', '–', '–'],
  ['Personenbus', '8 personen', '€ 60', '–', '–']
];

$('#carRows').innerHTML = cars.map(
  r => `<tr>
    <td><b>${r[0]}</b></td>
    <td>${r[1]}</td>
    <td class="n">${r[2]}</td>
    <td class="n">${r[3]}</td>
    <td class="n">${r[4]}</td>
    <td class="n">€ 100</td>
  </tr>`
).join('');


  // VEELGESTELDE VRAGEN
  const faq = [
    [
      'Kan ik bij Ghabiang Travel vliegtickets boeken?',
      'Ja, wij helpen u graag bij het zoeken en boeken van vliegtickets. Neem contact met ons op voor de actuele mogelijkheden en prijzen.'
    ],
    [
      'Kan ik ook een complete reis laten samenstellen?',
      'Ja, wij kunnen u helpen met het samenstellen van een reis met vliegtickets, accommodatie, vervoer en eventueel excursies.'
    ],
    [
      'Kan ik een tour in Suriname boeken?',
      'Ja, wij bieden verschillende tours aan in Suriname. Bekijk ons tourprogramma en neem contact met ons op voor beschikbaarheid en prijzen.'
    ],
    [
      'Kan ik ook een vakantiehuis of appartement boeken?',
      'Ja, wij bemiddelen in hotels, appartementen en vakantiehuizen. Neem contact met ons op om de mogelijkheden te bespreken.'
    ],
    [
      'Kan ik een auto huren in Suriname?',
      'Ja, wij kunnen u informeren over de mogelijkheden voor autoverhuur in Suriname. Neem contact met ons op voor actuele tarieven en voorwaarden.'
    ],
    [
      'Kan ik ook persoonlijk langskomen?',
      'Natuurlijk! U bent van harte welkom op ons kantoor aan het Annie Romeinplein 50 in Amsterdam Zuidoost.'
    ],
    [
      'Hoe kan ik een reis aanvragen?',
      'U kunt ons bellen, een WhatsApp-bericht sturen of een e-mail sturen. Wij helpen u graag verder met uw reisaanvraag.'
    ]
  ];

  $('#faq').innerHTML = faq.map(
    ([q, a]) => `
      <details>
        <summary>${q}</summary>
        <p>${a}</p>
      </details>
    `
  ).join('');


    // PAGINANAVIGATIE
  const pages = [
    'home',
    'reizen',
    'tours',
    'suriname',
    'diensten',
    'contact'
  ];

  function show() {
    const hash = (location.hash || '#home').slice(1);
    const target = document.getElementById(hash);
    const targetPage = target?.closest('.page');
    const page = targetPage
      ? targetPage.id
      : pages.includes(hash)
        ? hash
        : 'home';

    document.querySelectorAll('.page').forEach(section => {
      section.classList.toggle('on', section.id === page);
    });

    document.querySelectorAll('nav.main a').forEach(link => {
      link.classList.toggle('on', link.getAttribute('href') === '#' + page);
    });

    $('#nav').classList.remove('open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');

    requestAnimationFrame(() => {
      if (target && target.id !== 'p-' + page) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  window.addEventListener('hashchange', show);
  show();


  // MOBIEL MENU
  $('#menuBtn').addEventListener('click', () => {
    const o = $('#nav').classList.toggle('open');
    $('#menuBtn').setAttribute('aria-expanded', String(o));
  });

    const offerteForm = document.querySelector('#offerteForm');

  offerteForm?.addEventListener('submit', event => {
    event.preventDefault();

    const gegevens = new FormData(offerteForm);
    const onderwerp = encodeURIComponent('Offerteaanvraag via de website');
    const bericht = encodeURIComponent(
      `Onderwerp: ${gegevens.get('reis')}\n` +
      `Naam: ${gegevens.get('naam')}\n` +
      `E-mailadres: ${gegevens.get('email')}\n` +
      `Telefoon: ${gegevens.get('telefoon') || 'Niet opgegeven'}\n\n` +
      `Reisplannen:\n${gegevens.get('wensen')}`
    );

    window.location.href =
      `mailto:info@ghabiangtravel.nl?subject=${onderwerp}&body=${bericht}`;
  });
}