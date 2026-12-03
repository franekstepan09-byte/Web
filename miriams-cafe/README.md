# Miriam’s Café

Český prototyp webu kavárny a palačinkárny v Uherském Brodě. Návrh pro provozovatelku připravilo VANTA Studio.

Web má čtyři samostatné stránky. Úvod je v `index.html`, přehled nabídky v `nabidka.html`, fotogalerie v `galerie.html` a pokyny k návštěvě v `navsteva.html`.

## Místní náhled

Otevřete `miriams-cafe/index.html` v prohlížeči. Pro náhled přes HTTP spusťte z kořene repozitáře:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Pak otevřete [http://127.0.0.1:8080/miriams-cafe/](http://127.0.0.1:8080/miriams-cafe/). Pro zobrazení hotového HTML stačí prohlížeč. Mapa a další externí odkazy potřebují internet. Relativní cesty fungují i pod podsložkou GitHub Pages. Prototyp je označený `noindex`.

## Úpravy obsahu

- V objektu `cafe` na začátku `build.mjs` upravte adresu, telefon, hodiny, Facebook a nabídku. Ze stejné adresy se odvozuje mapa i navigace. Po ověření přesného bodu upravte také proměnné `directions` a `mapFrame`.
- Dodané fotky patří do `assets/galerie/`. V `build.mjs` upravte názvy souborů, popisky, alternativní texty a skutečné rozměry ve voláních `supplied` nebo v seznamu `archive`. Pořadí a výběr snímků galerie určuje `galleryPhotos`.
- Po změnách spusťte `node miriams-cafe/build.mjs` a uložte do Gitu všechny upravené vygenerované stránky. Node.js je potřeba jen pro regeneraci HTML. Obsah a kontakty jsou v hotovém HTML dostupné i bez JavaScriptu.

## Podklady ověřované 3. prosince 2026

- [Gastro Zlín](https://www.gastrozlin.cz/miriam-s-cafe/) a [turistický portál města](https://www.cojevbrode.cz/kavarny/miriam-s-cafe) uvádějí stejný telefon a běžné hodiny. Gastro Zlín zmiňuje také zmrzlinu. Její dostupnost může být sezónní.
- Gastro Zlín a [městský podklad, str. 35](https://www.historickasidla.cz/filemanager/files/361783.pdf#page=35) uvádějí Masarykovo náměstí 162. Městský podklad uvádí Naardenskou 161 u podniku U Rochů. Turistický portál a podle dodaných podkladů také [Průvodce Gastrem](https://www.pruvodce-gastrem.cz/cs/uhersky-brod/podniky/kavarny/miriam-s-cafe/informace) uvádějí u kavárny Naardenskou 161. Starší [tržní řád města, str. 8](https://sbirkapp.gov.cz/detail/SPPQ3K5S65FLH3RQ/text#page=8) zmiňuje u Masarykova náměstí 162 vchod z Naardenské ulice.
- Mapa i samostatný odkaz na trasu používají pracovní adresu Masarykovo náměstí 162, 688 01 Uherský Brod. [Adresní místo eviduje ČÚZK](https://vdprefa.cuzk.gov.cz/vdp/ruian/adresnimista?cisDom=&kodCo=412643&kodOb=592731&mediaType=pdf&nespravny=&ohradaId=&pscAp=&search=&sort=&typSo=#page=5). Umístění zákaznického vstupu a špendlík kavárny musí potvrdit provozovatelka před zveřejněním.
- Aktuální lístek přímo od kavárny se nepodařilo získat. Přehled nabízí palačinky, kávu, zákusky a dotaz na dostupnost zmrzliny. Příklady servírování a vitrína vycházejí ze starších snímků města. Obsah [Facebookového profilu](https://www.facebook.com/p/Miriams-Cafe-61572758517928/) se při ověřování nepodařilo načíst.

## Fotografie

Galerie zobrazuje třináct fotografií ve čtyřech kategoriích. Pět dodaných fotografií se načítá místně. Osm archivních snímků z městského portálu a Gastro Zlín potřebuje internet. Web sjednocuje ořez a jemně upravuje jas a barvy pomocí CSS. Tři malé snímky sladkostí zobrazuje celé v rámečku s omezenou velikostí.

| Fotografie | Zdroj | Použití |
| --- | --- | --- |
| Palačinka s ovocem, dvojice palačinek, vitrína s pralinkami a interiér | [Turistický portál města](https://www.cojevbrode.cz/kavarny/miriam-s-cafe) | Úvod, nabídka, galerie a návštěva. Dvě dodané kopie interiéru a vitríny nahrazují ostřejší verze z portálu. |
| Káva s mléčnou pěnou, nápoj s ovocem, palačinka s lesním ovocem a venkovní posezení | [Gastro Zlín](https://www.gastrozlin.cz/miriam-s-cafe/) | Ostřejší archivní snímky pro nabídku, galerii a návštěvu. |
| `assets/galerie/` | Fotografie dodané k prototypu | Dorty ve vitríně, vrstvený řez, čokoládové sladkosti, čokoládový dort a pult. |

Před zveřejněním potvrďte původ dodaných fotek a práva k použití všech snímků. Fotky dokládají vzhled zachycených produktů, aktuální dostupnost ověřte u obsluhy. Písma Fraunces a DM Sans jsou přiložena s licencemi SIL OFL.

## Před zveřejněním potvrdit s provozovatelkou

- Přesnou adresu, vstup z ulice a špendlík pro navigaci.
- Aktuální lístek, ceny, alergeny, sezónní nabídku a případnou možnost objednávek.
- Platnost Facebookového profilu a sváteční hodiny. Vlastní e-mail přidat po ověření, pokud ho chce provozovatelka zveřejnit.
- Autentické fotografie palačinky, kávy nebo zákusku a prostoru či vstupu. Vyžádat práva k použití, aktuální originály a případně schválené logo. Finální metadata doplnit po potvrzení adresy.

## Kontrola náhledu

V Chromu ověřeny šířky 360, 768 a 1440 px, fotografie, viditelný fokus, mobilní menu, spodní lišta, kontaktní údaje bez JavaScriptu a parametry odkazů na telefon, Facebook, mapu a trasu. Obsah Facebooku a přesný vstup čekají na potvrzení. Prošly také tři původní testy repozitáře a jeho kontroly syntaxe.

## SEO a schválené spuštění

Výchozí příkaz `node miriams-cafe/build.mjs` zachová na všech stránkách `noindex`. Procházení v `robots.txt` zůstává povolené, aby robot mohl značku přečíst. Výchozí `sitemap.xml` neobsahuje žádné URL k indexaci a neposílá se do Search Console. [Dokumentace Google k noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

Po potvrzení adresy a schválení zveřejnění nastavte v prostředí `MIRIAMS_SITE_URL` na skutečnou HTTPS adresu složky webu a spusťte `node miriams-cafe/build.mjs --public`. Příkaz zapíše čtyři absolutní kanonické URL do HTML, Open Graph i sitemapy a odebere `noindex`. Pokud chcete zkontrolovat metadata v náhledu, lze zadat stejnou adresu i bez přepínače `--public`. Na hostingu v podsložce patří pravidla do `robots.txt` v kořeni hostitele. Řádek `Sitemap:` přidejte do jeho existujícího souboru, pokud ho spravujete. [Kanonické URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Sitemapy](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

V Google Search Console ověřte vlastnictví domény přes DNS. Při použití metaznačky pro službu s předponou URL zadejte hodnotu `content` od Googlu do `MIRIAMS_GOOGLE_VERIFICATION` před sestavením. Po schváleném nasazení zkontrolujte skutečné adresy nástrojem Kontrola adresy URL, ověřte JSON-LD v Rich Results Testu a odešlete veřejnou sitemapu. [Ověření vlastnictví](https://support.google.com/webmasters/answer/9008080) · [Lokální strukturovaná data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
