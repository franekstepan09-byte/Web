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
    { title: 'Palačinky', text: 'Zastavte se v centru Brodu na palačinku.' },
    { title: 'Káva', text: 'Na krátkou pauzu i k něčemu sladkému.' },
    { title: 'Zákusky', text: 'Něco sladkého ke kávě.' },
  ],
};

const address = `${cafe.street}, ${cafe.postalCode} ${cafe.city}`;
const query = encodeURIComponent(address);
const directions = `https://www.google.com/maps/dir/?api=1&amp;destination=${query}`;
const mapFrame = `https://maps.google.com/maps?q=${query}&amp;output=embed`;
const tel = `tel:${cafe.phone.replaceAll(' ', '')}`;
const phone = `<a href="${tel}">${cafe.phone}</a>`;
const hours = `<dl class="hours">${cafe.hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}</dl>`;
const photo = ({ src, alt, width, height }, hero = false) =>
  `<img src="${src}" alt="${alt}" width="${width}" height="${height}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const pages = [
  { file: 'index.html', title: 'Úvod', description: 'Palačinky, káva a zákusky v centru Uherského Brodu.' },
  { file: 'nabidka.html', title: 'Nabídka', description: 'Palačinky, káva, zákusky a informace o dostupnosti zmrzliny.' },
  { file: 'galerie.html', title: 'Galerie', description: 'Fotky palačinek, dortů, kávy a posezení Miriam’s Café.' },
  { file: 'navsteva.html', title: 'Kde nás najdete', description: 'Adresa, telefon, otevírací doba, mapa a navigace do Miriam’s Café.' },
];

const cityGallery = 'https://www.cojevbrode.cz/kavarny/miriam-s-cafe';
const gastroGallery = 'https://www.gastrozlin.cz/miriam-s-cafe/';
const archive = [
  { title: 'Palačinka s ovocem', alt: 'Palačinka se šlehačkou, jahodami a kiwi na bílém talíři', file: '12046763-904916536240850-8497616433471788486-n.jpg', width: 960, height: 720 },
  { title: 'Dvě palačinky', alt: 'Dva talíře s palačinkami, ovocem a čokoládovou nebo ovocnou polevou', file: '12109180-919792764753227-5882005764561754100-n.jpg', width: 960, height: 720 },
  { title: 'Cukrářská vitrína', alt: 'Řady čokoládových pralinek v prosklené vitríně', file: '15109633-1164617946937373-8158579195861424643-n.jpg', width: 960, height: 757 },
  { title: 'Posezení uvnitř', alt: 'Stolky, bílé židle a lavice s malinovými polštáři', file: '10982162-822713817794456-7762001877677991619-o.jpg', width: 1000, height: 559 },
];
const archiveUrl = item => `https://www.cojevbrode.cz/files/contentGallery/view/${item.file}`;
const [fruitCrepe, twoCrepes, pralines, interior] = archive.map((item, index) => ({
  ...item, src: archiveUrl(item), category: ['palacinky', 'palacinky', 'sladke', 'posezeni'][index],
}));
const supplied = (file, title, alt, width, height, category) =>
  ({ src: `./assets/galerie/${file}.jpg`, title, alt, width, height, category });
const gastroPhoto = (suffix, title, alt, width, height, category) => ({
  src: `https://www.gastrozlin.cz/image/images/companies/companies/miriams_caf%C3%A9_pala%C4%8Dink%C3%A1rna_kav%C3%A1rna_uhersk%C3%BD_brod${suffix}.jpg/`,
  title, alt, width, height, category,
});
const display = supplied('vitrina-dorty', 'Dorty ve vitríně', 'Cukrářská vitrína s ovocnými dorty a řezy', 554, 554, 'sladke');
const berryCrepe = gastroPhoto('_pala%C4%8Dinka', 'Palačinka s lesním ovocem', 'Palačinka s lesním ovocem a šlehačkou na bílém talíři', 540, 960, 'palacinky');
const layerCake = supplied('vrstveny-rez', 'Vrstvený řez', 'Kousek vrstveného zákusku na bílém talíři', 183, 275, 'sladke');
const fruitDrink = gastroPhoto('_limon%C3%A1da', 'Nápoj s ovocem', 'Džbánek s ovocem vedle skleničky na podnose', 960, 540, 'napoje');
const sweets = supplied('cokoladove-sladkosti', 'Čokoládové sladkosti', 'Sladkosti v čokoládě s jahodami a kokosem', 201, 251, 'sladke');
const coffee = gastroPhoto('', 'Káva s mléčnou pěnou', 'Káva ve vysoké sklenici vedle sklenky vody a jídelního lístku', 1321, 1980, 'napoje');
const chocolateCake = supplied('cokoladovy-dort', 'Čokoládový dort', 'Kousek čokoládového dortu s čokoládovými hoblinami', 259, 194, 'sladke');
const counter = supplied('pult-kavarny', 'U pultu', 'Pult kavárny s prosklenou vitrínou a palačinkou v krabičce', 399, 501, 'posezeni');
const terrace = gastroPhoto('_vchod', 'Posezení před kavárnou', 'Stolky pod slunečníky před vstupem do kavárny', 1980, 1278, 'posezeni');
const galleryPhotos = [fruitCrepe, display, coffee, interior, berryCrepe, fruitDrink, twoCrepes, terrace, pralines, counter, layerCake, chocolateCake, sweets];
const categories = [['vse', 'Vše'], ['palacinky', 'Palačinky'], ['sladke', 'Sladké'], ['napoje', 'Nápoje'], ['posezeni', 'Posezení']];
const figure = (item, attributes = '') =>
  `<figure${attributes ? ` ${attributes}` : ''}>${item.width < 300 ? `<div class="photo-mat">${photo(item)}</div>` : photo(item)}<figcaption>${item.title}</figcaption></figure>`;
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
    <figure class="hero-photo">${photo(fruitCrepe, true)}<figcaption>Miriam’s Café · archivní fotografie</figcaption></figure>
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
      <div><h2>Od palačinek po posezení</h2><p class="lead">Nahlédněte do vitríny a podívejte se, jak to u nás vypadá.</p>${button('Prohlédnout galerii', './galerie.html', 'outline')}</div>
      <div class="home-preview">${[display, interior].map(item => figure(item)).join('')}</div>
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
        return `<article class="menu-card" id="${ids[index]}">${figure([twoCrepes, coffee, display][index])}<div><h2>${item.title}</h2><p>${details[index]}</p></div></article>`;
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
    ${heading('Galerie Miriam’s Café', 'Od palačinek a dortů přes šálek kávy až po posezení v centru Brodu.')}
    <div class="gallery-filters" role="group" aria-label="Kategorie fotek" hidden>
      ${categories.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'vse'}">${label}</button>`).join('')}
    </div>
    <div class="archive-grid">
      ${galleryPhotos.map(item => figure(item, `data-category="${item.category}"`)).join('')}
    </div>
    <section class="section">
      <div class="contact-panel"><h2>Další fotografie</h2><div class="actions">${button('Galerie města', cityGallery, 'outline')}${button('Galerie Gastro Zlín', gastroGallery, 'outline')}</div></div>
      <p class="note">Fotky zachycují různé návštěvy. <a href="./nabidka.html">Podívejte se na přehled nabídky.</a></p>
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
      <iframe class="map" src="${mapFrame}" title="Mapa adresy Miriam’s Café" referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>
    <section class="section">
      <div class="visit-photos">${[terrace, interior].map(item => figure(item)).join('')}</div>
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
