# JK Stolárna

Český firemní web pro zakázkovou výrobu kuchyní a nábytku. Pět veřejných stránek, serverový poptávkový formulář a portfolio.

## Spuštění

Vyžaduje Node.js 22 nebo novější. Instalace balíčků není potřeba.

```sh
cp .env.example .env
node --env-file-if-exists=.env server.mjs
```

Otevřete http://127.0.0.1:3000/. Kontroly spustíte příkazy `npm run lint` a `npm test` nebo přímo příkazem `node --test`. Aplikace se spouští ze zdrojů bez kompilace.

## Správa obsahu

V souboru `content.mjs` upravíte služby, adresy, kontakty, popisky projektů a odkazy na obrázky. Rozvržení, texty jednotlivých stránek a údaje pro vyhledávače jsou v `pages.mjs`. Úpravy může majitel provádět v českých textových polích přímo v tomto repozitáři s přihlášením k účtu GitHub a s oprávněním k zápisu. Vlastní administrační rozhraní web nemá.

Porovnání možností redakčního systému, doporučená varianta a bezpečný plán přechodu jsou v [CMS-PLAN.md](CMS-PLAN.md). Současný projekt je prototyp bez administračního rozhraní; samotný kód proto zatím nesplňuje požadavek na snadnou správu obsahu zákazníkem.

Přenosná WordPress šablona a doplněk pro služby, realizace a poptávkový formulář jsou připravené v adresáři [wordpress](wordpress/). Jde o samostatnou variantu pro testovací instalaci; na živý web se nic nenahrálo. Postup instalace a seznam zbývajících ověření jsou v [wordpress/README.md](wordpress/README.md).

Podklady pocházejí z původního webu stolarnazlin.cz. Obrazové ukázky zatím používají jeho CDN. Před nasazením potvrďte, které snímky zachycují hotové zakázky, a dodejte originály pro místní WebP nebo AVIF. Doplňte také snímky interiérových prvků a zádveří, pokud jsou k dispozici. Otevírací doba na původním webu nebyla uvedena.

## Formulář

V Resend ověřte doménu odesílatele. V prostředí serveru nastavte `RESEND_API_KEY`, `INQUIRY_FROM` (ověřená adresa odesílatele) a `INQUIRY_TO` (schránka příjemce). Tajné hodnoty uchovávejte mimo Git. Server potvrzuje odeslání až po přijetí požadavku poskytovatelem. Doručení do cílové schránky ověřte kontrolní poptávkou po nastavení služby.

Formulář omezuje velikost požadavku a počet pokusů a má skryté pole pro omezení spamu. Při nasazení více instancí nebo provozu za reverzní proxy nastavte omezení požadavků i na proxy podle skutečné klientské IP. Před zveřejněním doplňte informace o poskytovateli e-mailů a skutečné době uchování osobních údajů.

## Nasazení

Nasaďte na hosting s procesem Node.js. Nastavte `HOST=0.0.0.0`, požadovaný `PORT` a skutečnou veřejnou adresu v `SITE_URL`. HTTPS zajistí hosting nebo reverzní proxy. Náhled má ve výchozím stavu zakázanou indexaci. Pro veřejný web po obsahové kontrole nastavte `INDEX_SITE=1`. Zákaz indexace neomezuje přístup k náhledu. Pro soukromý náhled zapněte ověření přístupu u hostingu.
