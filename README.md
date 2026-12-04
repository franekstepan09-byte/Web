# JK Stolárna

Český firemní web pro zakázkovou výrobu kuchyní a nábytku. Původní naprogramovaná varianta zůstává aktivní; adresář `wordpress/` je samostatná záložní varianta a web ji nepoužívá.

## Požadavky a spuštění

Vyžaduje Node.js 22 nebo novější. Instalace balíčků není potřeba.

```sh
cp .env.example .env
node --env-file-if-exists=.env server.mjs
```

Veřejný web otevřete na `http://127.0.0.1:3000/`, administrační rozhraní na `/admin`. Bez nastavení `ADMIN_USERNAME` a `ADMIN_PASSWORD` administrace přihlášení nepovolí. Pro lokální použití si zvolte vlastní dlouhé heslo; nepřidávejte soubor `.env` do Gitu. Přístup k `/admin` v produkci vždy provozujte přes HTTPS.

## Správa obsahu

Administrace je v češtině a umožňuje upravovat obsah pěti stránek, služby, realizace, reference, kontakty a SEO. Správce může zakládat účty s rolí správce, editora nebo čtenáře a měnit jejich oprávnění. Editoři ukládají návrhy, správci publikují a spravují účty, čtenáři mohou pouze zobrazovat obsah. Fotografie lze nahrát jako JPG, PNG nebo WebP do 8 MB a použít jejich cestu v položkách. Uložené změny zůstávají jako návrh, lze si je prohlédnout přes náhled, a na veřejný web se přenesou až tlačítkem **Publikovat uložené změny**. Odstranění položek i fotografií se také projeví až po publikování.

Data se ukládají do `data/content.json`, uživatelské účty do `data/admin-users.json` a fotografie do neveřejné složky `data/uploads/`, mimo webový kořen. Cesty jsou konfigurovatelné přes `CONTENT_FILE`, `ADMIN_USERS_FILE` a `UPLOAD_DIR`; data jsou v `.gitignore`. Nasměrujte `UPLOAD_DIR` vždy mimo složku, kterou Webglobe nebo proxy servíruje jako veřejné soubory. Aplikace zobrazuje soubory přes `/uploads/` až po publikaci; nepublikované snímky vyžadují přihlášenou relaci. Stáhnutá JSON záloha obsahuje texty i zakódované nahrané fotografie a lze ji obnovit v administraci. JSON a účty se ukládají atomickým přejmenováním; hosting musí podporovat zápis do trvalého úložiště.

Přihlašovací heslo se při startu odvodí pomocí scrypt a náhodné soli v paměti. Relace jsou náhodné, osmihodinové a uložené pouze v paměti procesu; restart serveru všechny relace ukončí. Administrace používá HttpOnly/SameSite cookie, CSRF tokeny, omezení pokusů o přihlášení, escaping textu a kontrolu typu a velikosti nahraných obrázků.

## Poptávkový formulář a SMTP

Výchozí `SMTP_MODE=test` znamená, že se poptávka **neodešle** a návštěvník nedostane falešné potvrzení o doručení. Po potvrzení firemní schránky nastavte v prostředí hostingu `SMTP_MODE=smtp`, `SMTP_HOST`, `SMTP_PORT=465`, `SMTP_USER`, `SMTP_PASSWORD`, `INQUIRY_FROM` a `INQUIRY_TO`. Přihlašovací údaje k SMTP ukládejte pouze do tajných proměnných hostingu. Server používá implicitní TLS na portu 465 a potvrzení zobrazí teprve poté, co SMTP server zprávu přijme. Je potřeba ověřit doménu odesílatele i dostupnost odchozího TLS spojení z hostingu.

Formulář ověřuje jméno, e-mail, telefon, typ zakázky a text, omezuje velikost i počet pokusů a má honeypot proti spamu. Před produkčním zveřejněním je nutné doplnit skutečné informace o zpracovateli e-mailu a dobu uchování údajů v zásadách ochrany osobních údajů.

## SEO, výkon a testy

Veřejné stránky mají vlastní titulek a popis, canonical URL, sitemapu, robots.txt, Open Graph metadata, JSON-LD strukturovaná data, sémantické nadpisy a alternativní popisy fotografií. Ve výchozím stavu web zakazuje indexaci; po obsahové kontrole nastavte `INDEX_SITE=1`. Před spuštěním potvrďte kanonickou doménu v `SITE_URL`.

Obrázky mají rozměry, lazy loading mimo úvodní fotografii a animace respektují `prefers-reduced-motion`. Responzivní styly jsou v `public/styl.css`.

```sh
node --check server.mjs
node --check admin.mjs
node --check pages.mjs
node --check smtp.mjs
node --test
```

## Hosting a produkční spuštění

Současná Node varianta vyžaduje hosting, který dovolí spustit trvalý proces Node.js 22+, poskytne HTTPS, bezpečné proměnné prostředí a trvalé zapisovatelné úložiště pro JSON a fotografie. V produkci nastavte `NODE_ENV=production`, aby se zapnuly zabezpečené cookies a HSTS. SMTP port 465 musí být dostupný pro odchozí spojení. Pokud zvolený tarif Webglobe podporuje pouze PHP/MySQL nebo neumožňuje trvalé úložiště, tento projekt na něm bez úpravy architektury nepoběží. Před nasazením je třeba od Webglobe potvrdit přesný tarif, Node runtime, persistentní disk, limity uploadů, HTTPS a odchozí SMTP. Pokud aplikace poběží za reverzní proxy nebo na více procesech, nastavte omezení formuláře také na proxy a použijte sdílené úložiště relací a obsahu. Nasazení, DNS ani živý web se tímto repozitářem nemění.
