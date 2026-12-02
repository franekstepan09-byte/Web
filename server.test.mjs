import {after, before, test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';

let server;
const base = 'http://127.0.0.1:38447';
before(async () => {
  server = spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:'38447',HOST:'127.0.0.1',INDEX_SITE:'0',RESEND_API_KEY:''},stdio:['ignore','ignore','pipe']});
  let stderr = '';
  server.stderr.on('data', chunk => { stderr += chunk; });
  for (let attempt = 0; attempt < 30; attempt++) {
    if (server.exitCode !== null) throw new Error(stderr);
    try { if ((await fetch(base)).ok) return; } catch {}
    await delay(50);
  }
  throw new Error('Zkušební server se nepodařilo spustit.');
});
after(() => server?.kill());
test('Pět českých stránek má vlastní titulek, jediný H1 a funkční interní odkazy',async () => {
  const titles = new Set();
  for (const route of ['/','/sluzby','/realizace','/o-nas','/kontakt']) {
    const response = await fetch(base+route);
    assert.equal(response.status,200);
    assert.equal(response.headers.get('x-robots-tag'),'noindex, nofollow');
    const page = await response.text();
    assert.match(page,/<html lang="cs">/);
    assert.equal([...page.matchAll(/<h1>/g)].length,1);
    titles.add(page.match(/<title>(.*?)<\/title>/)[1]);
    for (const [match, url] of page.matchAll(/href="(\/(?!\/)[^"]*)"/g)) {
      const result = await fetch(base+url);
      assert.equal(result.status,200,match);
      const hash = new URL(url,base).hash.slice(1);
      const body = await result.text();
      if (hash) assert.ok(body.includes('id="'+hash+'"'),match);
    }
  }
  assert.equal(titles.size,5);
});
test('Česká 404 a nastavení indexace pro náhled',async () => {
  const missing = await fetch(base+'/chybi');
  assert.equal(missing.status,404);
  assert.match(await missing.text(),/Tady jsme stránku nenašli/);
  assert.match(await (await fetch(base+'/robots.txt')).text(),/Disallow: \//);
  assert.equal((await (await fetch(base+'/sitemap.xml')).text()).match(/<loc>/g).length,5);
});
test('Formulář ověřuje pole, zaznamená spam a bez konfigurace nepotvrdí odeslání',async () => {
  const data = {name:'Testovací návštěvník',email:'test@example.com',phone:'777 123 456',service:'kuchyne',message:'Zkušební text poptávky.'};
  const submit = patch => fetch(base+'/api/poptavka',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({...data,...patch})});
  assert.equal((await submit({email:'špatný-email'})).status,422);
  assert.equal((await submit({website:'spam'})).status,400);
  assert.equal((await submit({phone:"neplatný telefon"})).status,422);
  const inactive = await submit({phone:""});
  assert.equal(inactive.status,503);
  assert.match((await inactive.json()).message,/zatím není aktivní/);
  for (let attempt = 0; attempt < 4; attempt++) assert.equal((await submit({})).status,503);
  assert.equal((await submit({})).status,429);
});
