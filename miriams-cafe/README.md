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
- Fotky patří do `assets/`. U položek `offer` upravte název souboru, alternativní text a skutečné rozměry. První snímek se použije v úvodu i v galerii. Při výměně fotek aktualizujte také popisky o jejich původu a tabulku níže.
- Po změnách spusťte `node miriams-cafe/build.mjs` a uložte do Gitu všechny upravené vygenerované stránky. Node.js je potřeba jen pro regeneraci HTML. Obsah a kontakty jsou v hotovém HTML dostupné i bez JavaScriptu.

## Podklady ověřované 3. prosince 2026

- [Gastro Zlín](https://www.gastrozlin.cz/miriam-s-cafe/) a [turistický portál města](https://www.cojevbrode.cz/kavarny/miriam-s-cafe) uvádějí stejný telefon a běžné hodiny. Gastro Zlín zmiňuje také zmrzlinu. Její dostupnost může být sezónní.
- Gastro Zlín a [městský podklad, str. 35](https://www.historickasidla.cz/filemanager/files/361783.pdf#page=35) uvádějí Masarykovo náměstí 162. Městský podklad uvádí Naardenskou 161 u podniku U Rochů. Turistický portál a podle dodaných podkladů také [Průvodce Gastrem](https://www.pruvodce-gastrem.cz/cs/uhersky-brod/podniky/kavarny/miriam-s-cafe/informace) uvádějí u kavárny Naardenskou 161. Starší [tržní řád města, str. 8](https://sbirkapp.gov.cz/detail/SPPQ3K5S65FLH3RQ/text#page=8) zmiňuje u Masarykova náměstí 162 vchod z Naardenské ulice.
- Mapa i samostatný odkaz na trasu používají pracovní adresu Masarykovo náměstí 162, 688 01 Uherský Brod. [Adresní místo eviduje ČÚZK](https://vdprefa.cuzk.gov.cz/vdp/ruian/adresnimista?cisDom=&kodCo=412643&kodOb=592731&mediaType=pdf&nespravny=&ohradaId=&pscAp=&search=&sort=&typSo=#page=5). Umístění zákaznického vstupu a špendlík kavárny musí potvrdit provozovatelka před zveřejněním.
- Aktuální lístek přímo od kavárny se nepodařilo získat. Přehled nabízí palačinky, kávu, zákusky a dotaz na dostupnost zmrzliny. Příklady servírování a vitrína vycházejí ze starších snímků města. Obsah [Facebookového profilu](https://www.facebook.com/p/Miriams-Cafe-61572758517928/) se při ověřování nepodařilo načíst.

## Fotografie

Stránka galerie zobrazuje čtyři archivní snímky z městského turistického portálu přímo z jeho serveru. Pro tento náhled potřebují připojení k internetu. Názvy souborů, popisky a rozměry jsou v seznamu `archive` v `build.mjs`. Práva k použití archivních snímků na ostrém webu čekají na potvrzení.

| Soubor | Zdroj | Stav |
| --- | --- | --- |
| `assets/palacinky.jpg` | [Cristian Mihaila, Pexels](https://www.pexels.com/photo/crepes-with-strawberries-11653564/) | Ilustrační. Úvod a galerie. |
| `assets/kava.jpg` | [Inna Rabotyagina, Pexels](https://www.pexels.com/photo/cup-of-coffee-with-latte-art-on-table-9180208/) | Ilustrační. Galerie. |
| `assets/zakusek.jpg` | [Matt Connolly, Pexels](https://www.pexels.com/photo/delicious-sponge-cake-slice-with-coffee-in-cafe-37743305/) | Ilustrační. Galerie. |

Snímky jsou zmenšené a uložené místně podle [licence Pexels](https://www.pexels.com/license/). Podklady pro výběr skutečných snímků jsou v galeriích města a Gastro Zlín. K prezentaci po schválení se hodí [palačinka s ovocem](https://www.cojevbrode.cz/files/contentGallery/view/12046763-904916536240850-8497616433471788486-n.jpg), [cukrářská vitrína](https://www.cojevbrode.cz/files/contentGallery/view/15109633-1164617946937373-8158579195861424643-n.jpg) a [pohled do kavárny](https://www.cojevbrode.cz/files/contentGallery/view/10982162-822713817794456-7762001877677991619-o.jpg). U těchto referencí čekáme na potvrzení stáří snímků a práv k použití. Písma Fraunces a DM Sans jsou přiložena s licencemi SIL OFL.

## Před zveřejněním potvrdit s provozovatelkou

- Přesnou adresu, vstup z ulice a špendlík pro navigaci.
- Aktuální lístek, ceny, alergeny, sezónní nabídku a případnou možnost objednávek.
- Platnost Facebookového profilu a sváteční hodiny. Vlastní e-mail přidat po ověření, pokud ho chce provozovatelka zveřejnit.
- Autentické fotografie palačinky, kávy nebo zákusku a prostoru či vstupu. Vyžádat práva k použití, aktuální originály a případně schválené logo. Finální metadata doplnit po potvrzení adresy.

## Kontrola náhledu

V Chromu ověřeny šířky 360, 768 a 1440 px, fotografie, viditelný fokus, mobilní menu, spodní lišta, kontaktní údaje bez JavaScriptu a parametry odkazů na telefon, Facebook, mapu a trasu. Obsah Facebooku a přesný vstup čekají na potvrzení. Prošly také tři původní testy repozitáře a jeho kontroly syntaxe.
