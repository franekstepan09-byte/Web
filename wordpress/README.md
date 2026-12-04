# WordPress varianta JK Stolárny

Přenosná šablona a doplněk pro bezpečnou zkušební instalaci WordPressu. Není to hotová záloha webu ani nasazení na `stolarnazlin.cz`.

## Co balíček obsahuje

- Responzivní šablonu v teplých neutrálních odstínech s původním rozvržením a decentními animacemi.
- Editovatelné stránky WordPressu, texty úvodní obrazovky, hlavní obrázek, navigaci a logo.
- Samostatnou správu služeb a realizací, náhledové fotografie, popisky a kategorie realizací.
- Filtr kategorií v portfoliu a jednoduché zvětšení náhledové fotografie.
- Poptávkový formulář přes shortcode `[jk_poptavka]`, kontrolu polí, CSRF nonce, skryté pole proti botům a omezení četnosti odeslání.
- Zprávu přes `wp_mail()` do adresy nastavené v **Nastavení → Obecné**. Funkční doručování je podmíněno nastaveným e-mailem nebo SMTP službou na hostingu.
- Editovatelné kontakty a text o soukromí v **Vzhled → Přizpůsobit → JK Stolárna – kontakty a soukromí**.
- Titulek stránky, popis, Open Graph metadata a základní firemní JSON-LD. Před instalací SEO pluginu je třeba zvolit jen jeden nástroj pro metadata, aby se značky neduplikovaly.

## Instalace na testovací kopii

1. Zjistit u Webglobe přesný tarif, dostupnost databáze, aktuální PHP a možnost stagingu nebo testovací subdomény. Oficiální požadavky a nabídka WordPress hostingu jsou uvedené v [CMS-PLAN.md](../CMS-PLAN.md).
2. Na hostingu vytvořit oddělenou testovací instalaci WordPressu a omezit ji heslem nebo přístupem přes hosting. Samotné vypnutí indexace z ní nedělá soukromou stránku. Zálohovat současný web a databázi. Cílová složka nesmí být složkou se současnou produkční stránkou.
3. Nahrát složku `wp-content/themes/jk-stolarna` do WordPressu a aktivovat šablonu **JK Stolárna**.
4. Nahrát `wp-content/plugins/jk-stolarna-content/jk-stolarna-content.php` jako složku pluginu `jk-stolarna-content` a aktivovat **JK Stolárna – obsah a poptávky**.
5. Ve WordPressu nastavit **Nastavení → Trvalé odkazy → Název příspěvku** a uložit.
6. V **Nastavení → Obecné** nastavit správnou adresu webu a schránku, do které mají chodit poptávky.
7. Při prvním zapnutí doplněk vytvoří chybějící stránky `uvod`, `sluzby`, `realizace`, `o-nas`, `kontakt`, pět služeb a tři skupiny realizací. Existující položky se nepřepisují. Pokud WordPress už má jiný obsah, ručně zkontrolujte **Nastavení → Čtení** a nastavte Úvod jako domovskou.
8. Stránce `sluzby` se automaticky přiřadí šablona služeb, stránce `realizace` portfolio a stránce `kontakt` kontakty s formulářem. Shortcode formuláře je `[jk_poptavka]`.
9. Před nasazením potvrďte texty, fotografie a právo k jejich užití. První verze galerie odkazuje na původní CDN firmy; nahrajte schválené originály do **Média** a nahraďte obrázky ve službách a realizacích. Jako náhledový obrázek úvodní stránky nastavte schválenou fotografii skutečné realizace. Stejným způsobem nahraďte logo v **Vzhled → Přizpůsobit → Identita webu**. Hlavní nadpis a úvodní text upravte v bloku **Texty úvodní fotografie** u stránky Úvod.
10. Doplňte úplné informace o osobních údajích včetně skutečného poskytovatele e-mailu, právního základu a doby uchování.
11. V **Vzhled → Menu** vytvořit hlavní menu a přiřadit mu lokace Hlavní navigace a Navigace v patičce.
12. Ověřit e-mail SMTP nastavením a kontrolní poptávkou. Doručení ověřit v cílové schránce včetně složky Spam. Bez této zkoušky nepovažovat formulář za připravený.
13. Otestovat všech pět stránek na počítači i mobilu, navigaci, filtry, fotky, formulář, 404, HTTPS, metadata, sitemapu a zálohu obnovením.

## Co ještě není dodané

- První naplnění WordPressu hotovými stránkami, službami a realizacemi. Kód aplikace se při aktivaci webu automaticky nepřenese do databáze.
- Funkce pro správu referencí a partnerů jako samostatné záznamy. V dostupných podkladech nejsou potvrzené materiály.
- Pokročilá víc fotografií v jednom lightboxu. Galerie z Gutenberg editoru se zatím zobrazí jako běžná galerie; zvětšení má jen hlavní obrázek realizace.
- Místní optimalizované kopie všech fotek a dodání oprávnění k užití.
- Nastavené SMTP, cílová e-mailová schránka, test skutečného doručení, úplné právní znění a klientské schválení obsahu.
- Automatická přesměrování ze starých URL. Je třeba nejdřív vytvořit seznam skutečných adres současného webu.

## Bezpečnost a aktualizace

Použít samostatné administrátorské účty s unikátními hesly a dvoufázovým ověřením, účet pro běžnou správu obsahu ponechat s rolí Editor. Neinstalovat zbytečné pluginy. Zapnout pravidelné zálohy před aktualizacemi a ověřit, že se dají obnovit. Poptávka nepřijímá přílohy; zákazníci mohou podklady poslat na uvedený firemní e-mail.

Dokumentaci poskytovatele je nutné ověřit pro konkrétní tarif. Tento balíček nikam nepublikuje, nemění DNS, nevytváří administrátorský účet a neobsahuje skutečné přístupové údaje.
