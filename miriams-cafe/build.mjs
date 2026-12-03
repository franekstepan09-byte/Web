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
const navigation = `<a href="#nabidka">Nabídka</a><a href="#galerie">Galerie</a><a href="#kontakt">Kde nás najdete</a>`;

writeFileSync(new URL('./index.html', import.meta.url), `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="Palačinky, káva a zákusky v centru Uherského Brodu. Nabídka, kontakt a otevírací doba Miriam’s Café.">
  <meta name="theme-color" content="#faf3e9">
  <title>${cafe.name} | Palačinky, káva a zákusky · ${cafe.city}</title>
  <link rel="stylesheet" href="./styl.css">
  <script src="./web.js" defer></script>
</head>
<body id="uvod">
  <a class="skip" href="#obsah">Přeskočit na obsah</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="wordmark" href="#uvod">${cafe.name}<span>${cafe.city}</span></a>
      <nav class="desktop-nav" aria-label="Hlavní navigace">${navigation}</nav>
      <a class="button outline header-contact" href="${tel}">Zavolat</a>
      <details class="mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobilní navigace">${navigation}<a href="${tel}">Zavolat</a><a href="${directions}">Trasa</a></nav>
      </details>
    </div>
  </header>
  <main id="obsah">
    <section class="wrap hero" aria-labelledby="titulek">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> Kavárna a palačinkárna</p>
        <h1 id="titulek">Na palačinku<br> <em>do Brodu</em></h1>
        <p class="lead">Palačinky, káva a zákusky v centru Uherského Brodu.</p>
        <div class="actions">
          <a class="button primary" href="#nabidka">Prohlédnout nabídku</a>
          <a class="button outline" href="${directions}">Naplánovat cestu</a>
        </div>
      </div>
      <figure class="hero-photo">
        ${photo(cafe.offer[0], true)}
        <figcaption>Ilustrační fotografie</figcaption>
      </figure>
    </section>
    <div class="wrap quick" aria-label="Kontakt a běžná otevírací doba">
      <div><p class="eyebrow">Adresa</p><a href="#kontakt">${cafe.street}<br>${cafe.postalCode} ${cafe.city}</a></div>
      <div><p class="eyebrow">Telefon</p>${phone}</div>
      <div><p class="eyebrow">Otevírací doba</p>${hours}</div>
    </div>
    <section class="wrap section" id="nabidka" aria-labelledby="nabidka-titulek">
      <p class="eyebrow"><span></span> Nabídka</p>
      <h2 id="nabidka-titulek">Na co máte chuť?</h2>
      <div class="offer-grid">
        ${cafe.offer.map(({title, text}) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('')}
      </div>
      <div class="offer-contact">
        <div><strong>Na aktuální nabídku se nás zeptejte</strong><br>${phone}</div>
        <a href="${cafe.facebook}">Sledovat novinky na Facebooku</a>
      </div>
    </section>
    <section class="gallery section" id="galerie" aria-labelledby="galerie-titulek">
      <div class="wrap">
        <div class="section-heading"><h2 id="galerie-titulek">Galerie</h2><p>Ilustrační fotografie</p></div>
        <div class="gallery-grid">
          ${cafe.offer.map(item => `<figure>${photo(item)}<figcaption>${item.title}</figcaption></figure>`).join('')}
        </div>
      </div>
    </section>
    <section class="wrap section visit" id="kontakt" aria-labelledby="kontakt-titulek">
      <div>
        <p class="eyebrow"><span></span> Návštěva</p>
        <h2 id="kontakt-titulek">Kde nás najdete</h2>
        <address>${cafe.street}<br>${cafe.postalCode} ${cafe.city}<br>${phone}</address>
        <h3>Otevírací doba</h3>
        ${hours}
        <p class="note">O svátcích se otevírací doba může lišit.</p>
        <div class="actions"><a class="button primary" href="${directions}">Spustit navigaci</a><a class="button outline" href="${cafe.facebook}">Facebook</a></div>
      </div>
      <div class="map" data-map-src="${mapFrame}">
        <div class="map-intro">
          <p class="eyebrow">${cafe.city}</p>
          <p class="map-address">${cafe.street}</p>
          <a class="button outline" href="${mapLink}" id="zobrazit-mapu">Zobrazit mapu</a>
        </div>
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap footer-inner">
      <a class="wordmark" href="#uvod">${cafe.name}<span>${cafe.city}</span></a>
      ${phone}
      <small>Návrh webu · VANTA Studio</small>
    </div>
  </footer>
  <nav class="mobile-actions" aria-label="Rychlé akce">
    <a class="button outline" href="${tel}">Zavolat</a>
    <a class="button primary" href="${directions}">Trasa</a>
  </nav>
</body>
</html>
`);
