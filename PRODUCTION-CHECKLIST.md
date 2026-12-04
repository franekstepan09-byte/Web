# Checklist před produkčním spuštěním

## Zákazník musí potvrdit

- [ ] Finální design, texty a všechna marketingová tvrzení.
- [ ] Právní název, právní formu, sídlo, IČO a kontaktní osobu.
- [ ] Práva k fotografiím, logu, fontům, referencím a případným osobám na fotografiích.
- [ ] Zásady ochrany osobních údajů: účel, právní základ, příjemci, retence a kontakty.
- [ ] SMTP schránku/adresáty, režim doručování a proces odpovědi na poptávku.
- [ ] Přesný Webglobe tarif, Node.js verzi, možnosti procesu, HTTPS/proxy, perzistentní filesystem, ACL, zálohování, limity a logy.
- [ ] Zda zůstává web pouze nezávaznou poptávkou, či má vzniknout objednávka/smlouva online.

## Hostování a konfigurace

- [ ] Webglobe tarif musí podporovat Node.js **22 nebo novější** (projekt testován v Node 24.22.3), trvalý proces a spuštění `npm start`/`node server.mjs`.
- [ ] Zajistit HTTPS terminaci a forward jen důvěryhodných proxy hlaviček. Nastavit `SITE_URL` na finální HTTPS origin.
- [ ] Nastavit `HOST` a port podle Webglobe. `HOST=127.0.0.1` je výchozí lokální hodnota; u hostingu podle jeho runtime požadavků změnit.
- [ ] Uložit `CONTENT_FILE`, `ADMIN_USERS_FILE`, `UPLOAD_DIR` do persistentního umístění mimo veřejný webroot; ověřit ACL a atomic rename.
- [ ] Vytvořit správce s unikátním heslem nejméně 12 znaků přes chráněné proměnné/konfiguraci; heslo nedávat do GitHubu, tiketů ani dokumentace.
- [ ] Zajistit pravidelné zálohy JSON + médií, šifrování při uložení/přenosu, oddělené oprávnění a pravidelný restore drill.
- [ ] Vložit SMTP hodnoty pouze jako secrets; `SMTP_MODE=smtp` až po odeslání a ověření skutečné testovací zprávy. Ověřit `INQUIRY_FROM`, `INQUIRY_TO` a doménovou autentizaci SPF/DKIM/DMARC.
- [ ] Omezit přístup a retenci logů; určit kdo řeší incidenty a aktualizuje Node.
- [ ] Pokud Webglobe nepodporuje stabilní Node proces, vyhodnotit PHP/MySQL až podle skutečného tarifu; bez potvrzení tarifu nemigrovat.

## Bezpečnost a soukromí

- [ ] Odstranit testovací účty, obsah a média; nasadit pouze čistou produkční konfiguraci.
- [ ] Nastavit `NODE_ENV=production`; ověřit Secure cookie, HSTS, CSP a reverse proxy.
- [ ] Zajistit testovací doménu pod heslem/IP omezením. `INDEX_SITE=0`/`noindex` nebrání přístupu.
- [ ] Dokončit a zveřejnit schválené zásady ochrany osobních údajů. Zapnout SMTP pouze po vyplnění polí v `PRIVACY-CHECKLIST.md`.
- [ ] Zjistit cookies a zpracování u CDN/hostingu; pokud jsou nepovinné cookies, nasadit consent před jejich načtením.
- [ ] Vynutit, aby zálohy a `data/` nebyly obslouženy webserverem. Zkusit veřejný GET na citlivé cesty.

## Před spuštěním a po něm

- [ ] `npm run lint` a `npm test` na stejné verzi Node jako hosting.
- [ ] Ověřit 5 stránek, menu, formulář, e-mail, galerii, admin role, náhled, publish, upload/delete, backup/restore.
- [ ] Projít mobilní rozměry a klávesnicí; doplnit manuální assistive-tech kontrolu.
- [ ] Ověřit CSP/hlavičky/TLS, kanonické URL, sitemap a indexaci; zapnout `INDEX_SITE=1` až po schválení a zveřejnění.
- [ ] Ověřit všechny kontakty, mapové odkazy, obrázky, alt texty, titulky a strukturovaná data.
- [ ] Zkontrolovat `robots.txt`, Google Search Console a vlastní doménu až při produkčním schválení.
- [ ] Zaznamenat termín nasazení, odpovědnou osobu, rollback a první kontrolu logů.

## Zatím ověřeno v repozitáři

Node 24.22.3, syntaktická kontrola a lokální integrační testy. Neověřen: Webglobe tarif, TLS/proxy, filesystem ACL, e-mail doručení, finální SEO indexace, CDN podmínky, skutečné mobilní zařízení a restore na hostingu.
