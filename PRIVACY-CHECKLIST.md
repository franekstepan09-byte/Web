# Soukromí – checklist a návrh oznámení

**Návrh, nikoli schválené právní zásady.** Následující text úmyslně obsahuje hranaté závorky. Nezveřejňovat s nevyplněnými položkami; údaje musí potvrdit správce a poskytovatelé. GDPR vyžaduje informace podle čl. 13 v okamžiku získání osobních údajů.

## Inventář současné aplikace

- Formulář: jméno, e-mail, nepovinně telefon a termín, typ zakázky a text poptávky. Doporučit neposílat citlivé údaje.
- Testovací SMTP režim je výchozí. V testovacím režimu web odmítne tvrdit, že zprávu doručil; produkční režim předá údaje adresátovi přes SMTP.
- Aplikace sama nemá veřejnou analytiku ani známé nepovinné cookies/localStorage. Admin používá nezbytnou HttpOnly cookie po přihlášení.
- Mapa je obyčejný odkaz; Google se kontaktuje až po kliknutí. Galerie používá obrázky z `impro.usercontent.one`; načtení sdílí IP/technické údaje prohlížeče s tímto hostitelem.
- Server zaznamenává IP v dočasné mapě pro omezení spamových pokusů. Hosting může nezávisle vést přístupové logy. Délku uchování je nutné zjistit.
- Lokální admin data, test účty a zálohy jsou mimo veřejné soubory; produkční oprávnění a retence ještě nejsou potvrzeny.

## Návrh oznámení pro návštěvníky – doplnit před spuštěním

### Kdo údaje zpracovává

> Správcem je **[PŘESNÝ NÁZEV / PRÁVNÍ FORMA]**, IČO **[OVĚŘIT]**, se sídlem **[OVĚŘENÁ ADRESA SÍDLA]**. Kontakt pro ochranu osobních údajů: **[E-MAIL/ADRESA]**.

### Proč a na jakém základě

> Údaje z formuláře používáme k odpovědi na Vaši nezávaznou poptávku a případnému jednání o smlouvě. Navrženým právním základem je provedení kroků před uzavřením smlouvy na Vaši žádost (čl. 6 odst. 1 písm. b GDPR); správce musí potvrdit, že odpovídá jeho konkrétnímu procesu.

### Jaké údaje, kdo je obdrží a jak dlouho

> Formulář žádá jméno, e-mail, zvolenou službu a popis; telefon a termín jsou nepovinné. Zprávu zpracuje **[OVĚŘIT POSKYTOVATELE SMTP/E-MAILU]** a hostingový poskytovatel **[OVĚŘIT NÁZEV A ROLE]**. Uchováváme ji **[LHŮTA A KRITÉRIUM – POTVRDIT]**; technické logy **[DÉLKA A ÚČEL – POTVRDIT]**.

### Vaše práva a stížnost

> Můžete požádat o přístup, opravu, výmaz nebo omezení zpracování, vznést námitku tam, kde se uplatní, a podat stížnost u Úřadu pro ochranu osobních údajů. Kontakt správce: **[DOPLNIT]**. Pokud je zpracování založeno na souhlasu, můžete jej odvolat; web nyní marketingový souhlas nevyžaduje.

## Předprodukční ověření

- [ ] Doplnit a ověřit správce a kontaktní adresu.
- [ ] Potvrdit právní základ s ohledem na to, zda poptávka sama představuje kroky před smlouvou.
- [ ] Zjistit a uvést SMTP, hosting, obrázkový CDN a případné další zpracovatele; uzavřít potřebné smlouvy.
- [ ] Nastavit a schválit retenční lhůty poptávek, serverových logů, záloh a administrátorských záznamů; zavést jejich mazání.
- [ ] Ověřit cookies CDN/hostingu. Pokud jsou nepovinné, nenačítat před souhlasem a umožnit odmítnutí i odvolání.
- [ ] Potvrdit zabezpečení schránky, přístup jen oprávněným lidem a bezpečné smazání exportovaných záloh.
- [ ] Posoudit, zda je potřeba smlouva zpracovatele, posouzení mezinárodního předání, nebo doplňující informace.
- [ ] Schválit konečný text odborně; ověřit živý web po skutečném zapnutí SMTP.
