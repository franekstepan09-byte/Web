import { writeFileSync } from 'node:fs';

const cafe = {
  name: 'Miriam’s Café',
  city: 'Uherský Brod',
  street: 'Masarykovo náměstí 162',
  postalCode: '688 01',
  phone: '+420 736 407 700',
  hours: [['Po–Pá', '8:00–18:00'], ['So', 'Zavřeno'], ['Ne', '11:00–18:00']],
  facebook: 'https://www.facebook.com/p/Miriams-Cafe-61572758517928/',
  offer: [
    { title: 'Palačinky', text: 'Zastavte se v centru Brodu na palačinku.', image: 'palacinky.jpg', alt: 'Přeložené palačinky s jahodami na modrém talíři', width: 1440, height: 917 },
    { title: 'Káva', text: 'Na krátkou pauzu i k něčemu sladkému.', image: 'kava.jpg', alt: 'Káva s mléčnou pěnou ve sklenici na podšálku', width: 800, height: 1200 },
    { title: 'Zákusky', text: 'Něco sladkého ke kávě.', image: 'zakusek.jpg', alt: 'Kousek piškotového zákusku na talíři vedle šálku', width: 800, height: 533 },
  ],
};

const address = `${cafe.street}, ${cafe.postalCode} ${cafe.city}`;
const query = encodeURIComponent(address);
const directions = `https://www.google.com/maps/dir/?api=1&amp;destination=${query}`;
const mapLink = `https://www.google.com/maps/search/?api=1&amp;query=${query}`;
const mapFrame = `https://maps.google.com/maps?q=${query}&amp;output=embed`;
const tel = `tel:${cafe.phone.replaceAll(' ', '')}`;
const phone = `<a href="${tel}">${cafe.phone}</a>`;
const hours = `<dl class="hours">${cafe.hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}</dl>`;
const photo = ({ image, alt, width, height }, hero = false) =>
  `<img src="./assets/${image}" alt="${alt}" width="${width}" height="${height}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const pages = [
  { file: 'index.html', title: 'Úvod', description: 'Palačinky, káva a zákusky v centru Uherského Brodu.' },
  { file: 'nabidka.html', title: 'Nabídka', description: 'Palačinky, káva, zákusky a informace o dostupnosti zmrzliny.' },
  { file: 'galerie.html', title: 'Galerie', description: 'Fotky palačinek, vitríny a prostoru Miriam’s Café v původních galeriích.' },
  { file: 'navsteva.html', title: 'Kde nás najdete', description: 'Adresa, telefon, otevírací doba, mapa a navigace do Miriam’s Café.' },
];

const cityGallery = 'https://www.cojevbrode.cz/kavarny/miriam-s-cafe';
const gastroGallery = 'https://www.gastrozlin.cz/miriam-s-cafe/';
const archive = [
  { title: 'Palačinka s ovocem', text: 'Palačinka se šlehačkou a ovocem na talíři.', file: '12046763-904916536240850-8497616433471788486-n.jpg' },
  { title: 'Dvě palačinky', text: 'Dvě různá servírování s ovocem a polevou.', file: '12109180-919792764753227-5882005764561754100-n.jpg' },
  { title: 'Cukrářská vitrína', text: 'Pralinky a další drobné sladkosti ve vitríně na starším snímku.', file: '15109633-1164617946937373-8158579195861424643-n.jpg' },
  { title: 'Posezení uvnitř', text: 'Stolky a lavice v prostoru kavárny.', file: '10982162-822713817794456-7762001877677991619-o.jpg' },
];
const archiveUrl = item => `https://www.cojevbrode.cz/files/contentGallery/view/${item.file}`;
const wordmark = `<a class="wordmark" href="./index.html">${cafe.name}<span>${cafe.city}</span></a>`;
const nav = current => pages.map(({ file, title }) =>
  `<a href="./${file}"${file === current ? ' aria-current="page"' : ''}>${title}</a>`).join('');
const button = (label, href, kind = 'primary') => `<a class="button ${kind}" href="${href}">${label}</a>`;
const heading = (title, text) => `<header class="subhero"><h1>${title}</h1><p class="lead">${text}</p></header>`;
const faq = (question, answer) => `<details class="faq"><summary>${question}</summary><p>${answer}</p></details>`;

const home = `
  <section class="wrap hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Kavárna a palačinkárna</p>
      <h1>Na palačinku<br> <em>do Brodu</em></h1>
      <p class="lead">${pages[0].description}</p>
      <div class="actions">${button('Prohlédnout nabídku', './nabidka.html')}${button('Naplánovat cestu', directions, 'outline')}</div>
    </div>
    <figure class="hero-photo">${photo(cafe.offer[0], true)}<figcaption>Ilustrační fotografie</figcaption></figure>
  </section>
  <div class="wrap quick" aria-label="Kontakt a běžná otevírací doba">
    <div><p class="eyebrow">Adresa</p><a href="./navsteva.html">${cafe.street}<br>${cafe.postalCode} ${cafe.city}</a></div>
    <div><p class="eyebrow">Telefon</p>${phone}</div>
    <div><p class="eyebrow">Otevírací doba</p>${hours}</div>
  </div>
  <section class="wrap section" id="nabidka">
    <h2>Na co máte chuť?</h2>
    <div class="offer-grid">
      ${cafe.offer.map(({title, text}, index) => `<article><h3><a href="./nabidka.html#${['palacinky','kava','zakusky'][index]}">${title}</a></h3><p>${text}</p></article>`).join('')}
    </div>
  </section>
  <section class="gallery section" id="galerie">
    <div class="wrap split-feature">
      <div><h2>Jak to u nás vypadá</h2><p class="lead">Prohlédněte si skutečné snímky palačinek, cukrářské vitríny a posezení z městské fotogalerie.</p>${button('Otevřít galerii', './galerie.html', 'outline')}</div>
      <div id="kontakt"><h2>Stavte se v Brodě</h2><p class="lead">Otevírací doba, telefon a trasa na jedno místo.</p>${button('Naplánovat návštěvu', './navsteva.html')}</div>
    </div>
  </section>`;

const menu = `
  <div class="wrap">
    ${heading('Nabídka kavárny', 'Palačinky, káva a zákusky. Dnešní výběr a ceny vám rádi upřesníme po telefonu.')}
    <nav class="section-links" aria-label="Kategorie nabídky">
      <a href="#palacinky">Palačinky</a><a href="#kava">Káva</a><a href="#zakusky">Zákusky</a><a href="#zmrzlina">Zmrzlina</a>
    </nav>
    <div class="menu-grid">
      ${cafe.offer.map((item, index) => {
        const ids = ['palacinky', 'kava', 'zakusky'];
        const details = [
          `Pro představu se podívejte na <a href="${archiveUrl(archive[0])}">palačinku s ovocem a šlehačkou</a> nebo <a href="${archiveUrl(archive[1])}">dvojici palačinek s ovocem a polevou</a> z dřívější galerie kavárny. Na dnešní náplně se zeptejte obsluhy.`,
          'Na samostatnou kávu nebo ke sladkému. Na konkrétní druhy kávy a další nápoje se zeptejte obsluhy.',
          `Výběr zákusků zjistíte po telefonu nebo při návštěvě. Ve starší galerii najdete také <a href="${archiveUrl(archive[2])}">fotku vitríny s pralinkami</a>.`,
        ];
        return `<article class="menu-card" id="${ids[index]}"><figure>${photo(item, !index)}<figcaption>Ilustrační fotografie</figcaption></figure><div><h2>${item.title}</h2><p>${details[index]}</p></div></article>`;
      }).join('')}
      <article class="menu-card seasonal" id="zmrzlina"><div><h2>Zmrzlina</h2><p>Zmrzlinu uvádí <a href="${gastroGallery}">Gastro Zlín</a>. Na dnešní dostupnost a příchutě se zeptejte telefonicky.</p></div></article>
    </div>
    <section class="section">
      <div class="contact-panel"><div><h2>Na aktuální nabídku se nás zeptejte</h2><p>Zeptejte se na dnešní výběr, ceny a alergeny.</p></div>${button(cafe.phone, tel)}</div>
      ${faq('Můžu se zeptat na alergeny před návštěvou?', `Ano, zavolejte na ${phone} a zeptejte se na konkrétní položku.`)}
      ${faq('Kde najdu novinky?', `Podívejte se na <a href="${cafe.facebook}">Facebook Miriam’s Café</a>.`)}
    </section>
  </div>`;

const gallery = `
  <div class="wrap">
    ${heading('Galerie Miriam’s Café', 'Palačinky, sladkosti i posezení na skutečných snímcích z fotogalerie města Uherský Brod.')}
    <p class="gallery-note">Fotografie zachycují dřívější podobu nabídky a prostoru. Odkazy vedou přímo na původní snímky.</p>
    <div class="archive-grid">
      ${archive.map(item => `<article><h2>${item.title}</h2><p>${item.text}</p><a class="button outline" href="${archiveUrl(item)}" aria-label="Otevřít fotku: ${item.title}">Otevřít fotku</a></article>`).join('')}
    </div>
    <section class="section">
      <div class="contact-panel"><h2>Další fotografie</h2><div class="actions">${button('Galerie města', cityGallery, 'outline')}${button('Galerie Gastro Zlín', gastroGallery, 'outline')}</div></div>
      <p class="note">Chcete zjistit, co je právě v nabídce? <a href="./nabidka.html">Prohlédněte si nabídku kavárny.</a></p>
    </section>
  </div>`;

const visit = `
  <div class="wrap">
    ${heading('Kde nás najdete', 'Zastavte se na Masarykově náměstí v centru Uherského Brodu.')}
    <div class="visit">
      <div class="visit-details">
        <h2>Adresa a telefon</h2>
        <address>${cafe.street}<br>${cafe.postalCode} ${cafe.city}<br>${phone}</address>
        <h3>Otevírací doba</h3>${hours}
        <p class="note">O svátcích se otevírací doba může lišit.</p>
        <div class="actions">${button('Spustit navigaci', directions)}${button('Facebook', cafe.facebook, 'outline')}</div>
      </div>
      <div class="map" data-map-src="${mapFrame}">
        <div class="map-intro"><p class="eyebrow">${cafe.city}</p><p class="map-address">${cafe.street}</p>
        <a class="button outline" href="${mapLink}" id="zobrazit-mapu">Zobrazit mapu</a></div>
      </div>
    </div>
    <section class="section">
      <h2>Před návštěvou</h2>
      ${faq('Je otevřeno i o víkendu?', cafe.hours.slice(1).map(([day, time]) => `${day} ${time}`).join(' · '))}
      ${faq('Kudy se vchází?', `Mapa ukazuje adresu budovy. Pokud si nejste jistí vstupem, zavolejte na ${phone}.`)}
      ${faq('Můžu si ověřit dnešní nabídku?', `Ano, zavolejte na ${phone} nebo si prohlédněte <a href="./nabidka.html">přehled nabídky</a>.`)}
    </section>
  </div>`;

function render(page, content) {
  const links = nav(page.file);
  return `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${page.description}">
  <meta name="theme-color" content="#faf3e9">
  <title>${page.title} | ${cafe.name} · ${cafe.city}</title>
  <link rel="stylesheet" href="./styl.css">
  <script src="./web.js" defer></script>
</head>
<body>
  <a class="skip" href="#obsah">Přeskočit na obsah</a>
  <header class="site-header"><div class="wrap header-inner">
    ${wordmark}
    <nav class="desktop-nav" aria-label="Hlavní navigace">${links}</nav>
    <a class="button outline header-contact" href="${tel}">Zavolat</a>
    <details class="mobile-menu"><summary>Menu</summary>
      <nav aria-label="Mobilní navigace">${links}<a href="${tel}">Zavolat</a><a href="${directions}">Trasa</a></nav>
    </details>
  </div></header>
  <main id="obsah">${content}</main>
  <footer><div class="wrap footer-inner">
    ${wordmark}${phone}<small>Návrh webu · VANTA Studio</small>
  </div></footer>
  <nav class="mobile-actions" aria-label="Rychlé akce">${button('Zavolat', tel, 'outline')}${button('Trasa', directions)}</nav>
</body>
</html>
`;
}

const contents = [home, menu, gallery, visit];
pages.forEach((page, index) => writeFileSync(new URL(page.file, import.meta.url), render(page, contents[index])));
