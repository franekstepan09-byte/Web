# Administrace, databáze a nasazení

## Aktuální implementace

Aktivní web zůstává vlastní aplikace Node.js 22+ bez externích balíčků. WordPress adresář je pouze samostatná záložní varianta; aktuální server ho nepoužívá. Vlastní administrace na `/admin` pracuje s JSON soubory a nahranými fotografiemi. Obsah se edituje jako návrh, má náhled a zveřejní se až po akci správce.

## Úložiště a hosting

| Varianta | Výhody | Požadavky / omezení | Hodnocení |
| --- | --- | --- | --- |
| Node.js + současné JSON úložiště | Zachová stávající vzhled i implementaci; nevyžaduje externí službu; má českou administraci, média, uživatelské role, zálohu a formulář. | Hosting musí spustit trvalý proces Node.js 22+, poskytovat HTTPS, bezpečné proměnné prostředí a trvalý zapisovatelný disk. JSON ukládání je vhodné pro menší web s jedním procesem; nehodí se pro horizontálně škálovaný provoz nebo rozsáhlý katalog. | Preferovaná testovací varianta do potvrzení tarifu Webglobe. |
| Node.js + MySQL/MariaDB | Transakce, souběžné úpravy, lepší dotazování a možnost pozdějšího růstu. | Je potřeba ověřit, že tarif zpřístupňuje databázi z Node procesu; následně navrhnout migrace a převod JSON dat. | Možné zvolit až po potvrzení databáze a potřeb. |
| PHP + MySQL | Běžný model sdíleného hostingu; Webglobe může poskytovat PHP a databázi podle konkrétního tarifu. | Aktuální kód je Node.js; přepis nebo WordPress migrace by měnily architekturu a vyžadovaly novou akceptaci. | Zatím neprovádět. |

Od Webglobe je třeba zjistit přesný tarif, dostupnost Node runtime a jeho verzi, způsob spuštění, persistentní disk, limit a umístění uploadů, HTTPS, proměnné prostředí, odchozí TLS/SMTP port 465 a případně dostupnost MySQL. Do té doby se nemění DNS ani živý web a nepřevádí se databáze.

## Co stále vyžaduje potvrzení zákazníka

- Přesný hostingový tarif a možnost bezpečné testovací subdomény.
- Konečné texty, fotky a oprávnění k jejich použití.
- Které části obsahu chce zákazník spravovat a zda mu navržené role vyhovují.
- Cílová e-mailová schránka, SMTP host, uživatelské jméno/heslo a povolené odesílání na portu 465. Přihlašovací údaje poskytnout pouze bezpečně a vložit jako tajné proměnné hostingu, nikdy do Gitu ani e-mailu.
- Poskytovatel e-mailu a doba uchování údajů pro dokončení informací o soukromí.
- Potvrzení finálního vzhledu a termínu spuštění.

## Bezpečný postup

1. Připravit oddělené testovací prostředí na potvrzeném hostingu a obnovitelnou zálohu.
2. Nastavit HTTPS, náhodné přihlašovací heslo správce a tajné SMTP proměnné mimo repozitář.
3. Ověřit přihlášení, role, publikaci, média, formulář, zálohu, mobilní zobrazení a SEO.
4. Zkontrolovat finální obsah, zásady soukromí, sitemapu a `SITE_URL`.
5. Získat schválení zákazníka a teprve poté plánovat nasazení a případné přesměrování URL.

Žádný z těchto kroků nemění main, DNS ani zákazníkův produkční web.
