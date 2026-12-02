const media = 'https://impro.usercontent.one/appid/webglobe-czWsb/domain/stolarnazlin.cz/media/stolarnazlin.cz/onewebmedia/';
export const image = (name, width = 1100) => media + encodeURIComponent(name + '.png') + '?withoutEnlargement&resize=' + width + '&quality=85';
export const logo = image('JK_STOLARNA_logo_pruhledne_200x100___serialized1', 200);
export const services = [
  {id:'kuchyne', name:'Kuchyně', title:'Kuchyň pro mladou rodinu', description:'Kompaktní pracovní desku doplňuje dřez se spodní montáží a profilové úchyty. Béžové a šedé tóny propojují pracovní plochu s obkladem.', files:['KUCHYŇ 1 s kompaktní deskou a spodní montáž dřezu','KUCHYŇ 2 detail rohové vykrývky','KUCHYŇ 3 kompaktní deska a detail rohu u vestavěné trouby','KUCHYŇ 4 designové vyřešení rohu','KUCHYŇ 5 LED osvětlení']},
  {id:'koupelny', name:'Koupelnový nábytek', title:'Koupelna v dubovém dekoru', description:'Umyvadlová skříňka kombinuje odolný laminát v dekoru dřeva s bezúchytkovým otevíráním. Stejná povrchová úprava na korpusové liště sjednocuje vzhled celku.', files:['Moderní dubová koupelnová skříňka se světlým umyvadlem','Minimalist béžová koupelna s dubovou skříňkou']},
  {id:'pokoje', name:'Dětské pokoje', title:'Domečková postel s úložným prostorem', description:'Vyvýšená lůžka uvolňují místo pro hraní a čtení. Ve schůdcích je integrovaná knihovnička, pod postelí zůstává prostor na hračky a školní potřeby.', files:['útulná safari bunkrová ložnice','Minimalistický růžový knižní koutek']},
  {id:'interiery', name:'Interiérové prvky', title:'Kovolaminát v ložnici', description:'Kovolaminát na MDF deskách v kombinaci s tmavým dřevodekorem dodává zakázkovému nábytku výrazný kontrast.', files:[]},
  {id:'predsine', name:'Vstupní prostory', title:'Úložný prostor v malém zádveří', description:'Úzké skříně na míru využívají omezenou hloubku předsíně. Bezúchytková čela doplňuje místo k odložení drobností.', files:[]}
];
export const contacts = [
  {place:'Kancelář ve Zlíně', person:'Irena Kutějová', role:'Návrhy a vizualizace', address:'Benešovo nábřeží 2805, Zlín', phone:'+420 777 059 582', email:'irena@stolarnazlin.cz'},
  {place:'Dílna v Uherském Brodě', person:'Jan Kutěj', role:'Výroba', address:'Stolařská 1079, Uherský Brod', phone:'+420 777 259 582', email:'jan@stolarnazlin.cz'}
];
export const steps = [
  ['Poptávka a konzultace','Popište nám záměr, místo realizace a termín. Domluvíme si nezávaznou konzultaci.'],
  ['Zaměření a kalkulace','Probereme dispozici, materiály a rozpočet. Podle podkladů připravíme kalkulaci.'],
  ['Návrh a výroba','Detaily společně doladíme, podle potřeby ve 3D. Po odsouhlasení návrhu se pustíme do výroby.'],
  ['Montáž a předání','Nábytek smontujeme na místě a hotovou zakázku s vámi projdeme.']
];

export const cover = 'Moderní kuchyně s námořnickým ostrůvkem asi FINAL';
export const photoLabels = [
  'Kuchyň s modrým ostrůvkem', 'Kompaktní pracovní deska s dřezem osazeným zespodu',
  'Detail výplně v rohu kuchyňské linky', 'Pracovní deska u vestavěné trouby',
  'Provedení rohu kuchyňské linky', 'Podsvícení kuchyňské linky',
  'Skříňka v dubovém dekoru pod světlým umyvadlem', 'Béžová koupelna se skříňkou v dubovém dekoru',
  'Vyvýšená lůžka v dětském pokoji', 'Knižní koutek v dětském pokoji'
];
export const questions = [
  ['Co uvést v poptávce?', 'Napište, co chcete vyrobit, kde bude montáž a kdy nábytek potřebujete. Pokud máte přibližné rozměry, fotografie, půdorys nebo inspiraci, pošlete je do zlínské kanceláře e-mailem.'],
  ['Co ovlivňuje cenu?', 'Především rozměry, materiál, kování a náročnost výroby i montáže. U kuchyně záleží také na typu pracovní desky a vnitřním vybavení skříněk. Kalkulaci připravíme po upřesnění rozsahu.'],
  ['Uvidím nábytek před výrobou?', 'Podle potřeby připravíme 3D vizualizaci. Společně na ní projdeme rozložení nábytku, materiály a detaily, které chcete před výrobou doladit.'],
  ['Kdy se plánuje termín montáže?', 'Požadovaný termín napište už do poptávky. Pokud na montáž navazují další stavební práce, společně probereme jejich pořadí a domluvíme termín podle rozsahu zakázky.'],
  ['Co připravit před zaměřením?', 'U kuchyně pomohou podklady k vodě, odpadu, zásuvkám a spotřebičům. Před montáží si upřesníme, které stavební práce mají být hotové a kudy se nábytek dostane dovnitř.']
];
