# Správa obsahu a nasazení

## Stav současného prototypu

- Server je vlastní aplikace Node.js bez externích balíčků. `package.json` vyžaduje Node.js 22 nebo novější.
- Texty, fotografie, služby, kontakty a otázky jsou v `content.mjs` a `pages.mjs`.
- Projekt nemá přihlašování, administrační rozhraní ani databázi. Editace přes GitHub není vhodná pro běžnou správu obsahu.
- Připravena je samostatná WordPress varianta: šablona v `wordpress/wp-content/themes/jk-stolarna` a doplněk v `wordpress/wp-content/plugins/jk-stolarna-content`. Šablona spravuje veřejné stránky; doplněk přidává editovatelné služby, realizace s kategoriemi a poptávkový formulář.
- WordPress balíček nebyl spuštěn v lokálním ani Webglobe WordPress prostředí: toto zařízení nemá PHP ani nakonfigurovanou WordPress databázi. Nutný je test v oddělené kopii hostingu před jakoukoliv migrací.
- Poptávkový formulář je připravený, ale e-mail se odešle až po nastavení `RESEND_API_KEY`, `INQUIRY_FROM` a `INQUIRY_TO`.
- Náhled nepovoluje indexaci. Produkční indexaci je třeba povolit až po obsahové kontrole.

## Porovnání možností

| Varianta | Výhody | Rizika a náklady | Hodnocení pro tento projekt |
| --- | --- | --- | --- |
| WordPress | Česká administrace, úprava stránek a médií, lze přidat správu realizací a služeb; Webglobe popisuje instalaci přes CMS instalátor. | Vyžaduje vhodný hosting s PHP, databází a HTTPS; nutné aktualizovat WordPress, téma a pluginy. Design je třeba převést do WordPress šablony. | Doporučená varianta, pokud ji umožní konkrétní hostingový tarif. |
| Vlastní administrace v Node.js | Nejlépe zachová současný návrh a umožní přesně přizpůsobené formuláře. | Je nutné postavit a dlouhodobě zabezpečovat přihlášení, role, editor, správu médií, ukládání dat, zálohy i aktualizace. Kompatibilita Node.js s tarifem není potvrzená. | Nedoporučuji bez potvrzení podpory Node.js a rozpočtu na údržbu. |
| Webglobe WebEditor / jiný editor | Snadná správa pro netechnického uživatele, správa může být v jednom účtu. | Současné rozvržení by se pravděpodobně muselo znovu sestavit v editoru; přesnou přenositelnost šablony a funkčnosti je nutné ověřit. | Záložní varianta, pokud klient upřednostní editor hostingu před WordPressem. |

## Doporučení

Použít WordPress na současném Webglobe hostingu, pokud konkrétní tarif splňuje požadavky WordPressu a hosting dovolí instalaci do bezpečného testovacího umístění. Připravený doplněk zpřístupňuje služby, realizace a kategorie realizací a při aktivaci na prázdné testovací instalaci založí počáteční obsah. Stránky a fotografie se spravují přes editor WordPressu; kontakty a text o soukromí přes nastavení šablony. Správa referencí v připravené šabloně zatím není; reference se nesmějí doplňovat bez ověřených podkladů.

Oficiální požadavky WordPressu zahrnují PHP, MySQL nebo MariaDB a HTTPS: <https://developer.wordpress.org/advanced-administration/before-install/>. Webglobe popisuje instalaci CMS a upozorňuje, že cílový adresář musí být před instalací prázdný: <https://www.webglobe.cz/poradna/jak-nainstalovat-redakcni-system-cms>.

## Co je třeba ověřit před migrací

1. Přesný název tarifu Webglobe, verzi PHP, dostupnost databáze a možnost testovací subdomény.
2. Jaké části chce klientka upravovat: stránky, služby, realizace, reference, kontakty a SEO.
3. E-mail, na který se mají doručovat poptávky, a bezpečně dodané údaje poskytovatele e-mailů.
4. Potvrzení finálních textů, fotografií, oprávnění k jejich použití a údajů pro informace o soukromí.
5. Seznam URL současného webu, aby se zachovaly nebo přesměrovaly při přechodu.

## Bezpečný postup nasazení

- Nemazat ani nepřepisovat současný web na produkční doméně.
- Před instalací vytvořit obnovitelnou zálohu souborů i databáze.
- Připravit WordPress na subdoméně nebo odděleném testovacím adresáři.
- Převést design a obsah, nastavit administrátorské účty a přístup podle rolí.
- Nastavit formulář, e-mailovou službu, HTTPS, aktualizace a zálohování.
- Ověřit všech pět stránek, mobilní zobrazení, odkazy, formulář, galerii, administraci a SEO.
- Před přepnutím domény schválit náhled s klientem, připravit přesměrování starých adres a plán obnovy.
- Indexaci povolit až po schválení obsahu a produkční domény.
