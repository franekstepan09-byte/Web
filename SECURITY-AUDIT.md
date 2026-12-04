# Bezpečnostní audit – JK Stolárna

Stav k 5. 12. 2026. Obranná kontrola vlastního lokálního/testovacího projektu. Nejde o nezávislý penetrační test, bezpečnostní certifikaci ani garanci bezpečnosti.

## Rozsah a výsledek

Zkontrolovány: `server.mjs`, `admin.mjs`, `smtp.mjs`, `pages.mjs`, `public/web.js`, `public/admin.js`, CSS, konfigurace, úložiště v testovacím adresáři, git historie a testovací HTTP endpointy. Aplikace běží na Node.js a používá vestavěné moduly; `package.json` neuvádí produkční npm závislosti.

**Nalezená chyba a oprava:** Předautentizační token pro přihlašovací formulář byl uložen ve stejné mapě jako session a mohl být mylně přijat jako přihlášení. Kontrola session nyní vyžaduje username a platnou roli. Test ověřuje, že s cookie obsahující preauth token není dostupný náhled ani neveřejné funkce.

Další opravy: výchozí upload directory je `data/uploads` mimo veřejný adresář; server vynucuje privátní allowlist distribuce souborů; nahrané soubory mají náhodné názvy, kontrolu MIME i binárního podpisu, limit 8 MB a přístup k návrhům přes přihlášení; validace obsahu je přísnější; upload/restore/admin změny mají limity; CSP a kontrast ovládacích prvků byly zpřesněny.

## Ověřené kontroly

- Hesla: scrypt, náhodná sůl, timing-safe porovnání, minimum 12 znaků pro nově vytvořené účty.
- Session: náhodný token, serverová expirace 8 hodin, HttpOnly, SameSite=Strict, Secure v produkci. Odhlášení zneplatní token.
- Oprávnění: server rozlišuje správce, editora a čtenáře. Editor může uložit návrh, nemůže publikovat ani měnit uživatele. Správce může publikovat a spravovat role.
- CSRF: formuláře vyžadují session token a CSRF hodnotu; test odmítá změnu bez tokenu.
- XSS/injection: text je escapován do HTML; CMS obsah neinterpretuje jako HTML; JSON-LD escapuje `<`; test ověřuje escapování škodlivého textu.
- Cesty: veřejné routy jsou allowlist; neveřejné soubory nejsou routovány; media handler vyžaduje publikovaný obsah nebo auth.
- Uploady: jen JPEG/PNG/WebP, kontrola podpisu souboru, limit 8 MB, náhodné jméno; nedůvěryhodný soubor/URL je odmítnut. Návrhový asset není veřejně čitelný.
- Záloha/obnova: jen správce; potvrzení, CSRF, limit velikosti, validace struktury a binárních dat; integrační test exportuje a obnoví obsah.
- SMTP: testovací režim je výchozí; aplikace nepotvrzuje odeslání, pokud není SMTP nakonfigurováno a server nepřijme zprávu. TLS ověřuje certifikát (`rejectUnauthorized: true`).
- HTTP: CSP, HSTS v produkci za HTTPS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy a COOP. CORS není otevřeno.
- Rate limit: login/form 8 za 15 minut/IP; upload 20 za 15 minut/session; restore 5; ostatní zápisy 120; mapy mají limity růstu/expiraci.
- Produkční chyby: návštěvník dostane obecnou odpověď; log může obsahovat technické detaily, proto hosting musí omezit přístup a retenci.

## Testy

Skript `npm run lint` je v projektu definován, ale v tomto prostředí příkaz `npm` není dostupný. Jeho ekvivalentní syntaktická kontrola proběhla přímo přes `node --check` pro všech 7 serverových/klientských modulů. Integrační testy byly spuštěny přes `node --test`: **8 prošlo, 0 selhalo**. Testy zahrnují 5 stránek, metadat/odkazů, 404/indexaci, gzip/mobilní breakpoint, kontrast, formulář/test SMTP, autentizaci, role, CSRF, návrh/publikaci, XSS, odmítnuté URL, privátní média, zálohu/obnovu a limit uploadů.

## Otevřené bezpečnostní podmínky

1. Rate limit je paměťový a určený pro jediný proces. Více instancí potřebuje sdílený limiter a správné trusted-proxy nastavení.
2. `data/` a uploady musí být mimo veřejný webroot; ověřit ACL a zálohování na konkrétním tarifu Webglobe. `mode: 0o600` nemusí na každém hostingu znamenat stejné Windows ACL.
3. Testovací web nesmí být veřejně přístupný; `noindex` není řízení přístupu. Použít autentizaci/IP ochranu hostingu.
4. Nastavit TLS, tajemství, pravidelné aktualizace Node, log rotation/retenci, zálohy a monitoring podle Webglobe.
5. Ověřit e-mailový a obrazový vendor, smluvní podmínky, soukromí, cookies a přenos dat.
6. Úložiště JSON je vhodné jen pro jednu instanci a nízkou souběžnost. Před nasazením ověřit atomic rename a souběhy; databázi zvolit až po potvrzení tarifu.
7. Neproběhlo fuzzování multipart parseru, externí penetrační test, test skutečného mobilního zařízení ani sken produkčního hostingu.

## Bezpečné použití

Podrobnosti zranitelností neposílejte veřejně. Postup nahlášení je v [SECURITY.md](SECURITY.md). Tajemství zadávejte pouze jako chráněné proměnné prostředí a používejte unikátní heslo správce.
