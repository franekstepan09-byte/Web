# Bezpečnost projektu

## Hlášení problému

Bezpečnostní problém hlaste soukromě majiteli repozitáře nebo správci projektu. Nezveřejňujte funkční exploit, osobní údaje, hesla, tokeny ani obsah záloh ve veřejném issue. Do oznámení uveďte dotčenou verzi, dopad a bezpečný postup reprodukce bez skutečných údajů zákazníků.

Tento soubor zatím neurčuje garantovanou dobu reakce ani veřejný bezpečnostní kontakt; provozovatel je musí doplnit před produkčním předáním.

## Správa tajemství

- Nikdy necommitujte `.env`, hesla, SMTP přístupové údaje ani session tokeny.
- Používejte unikátní heslo správce a secrets prostředí hostingu. Pokud se tajemství dostane do historie nebo logu, nejprve jej zneplatněte/otočte a potom odstraňte kopie.
- Udržujte `data/`, účty, zálohy a `uploads` mimo veřejný webroot; kontrolujte přístupová práva.
- Testujte pouze lokální nebo výslovně autorizované prostředí; nepoužívejte reálné zákaznické osobní údaje v testech.

## Aktualizace a provoz

Projekt vyžaduje Node.js 22+. Sledujte bezpečnostní aktualizace Node.js a Webglobe; po aktualizaci spusťte `npm run lint` a `npm test`. Před každou změnou produkce vytvořte a ověřte zálohu. Produkční nasazení, incidentní postup a kontakty musí schválit provozovatel.
