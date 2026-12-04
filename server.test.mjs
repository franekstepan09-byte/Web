import {after, before, test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import {mkdtemp, rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createServer as createNetServer} from 'node:net';
import {readFile} from 'node:fs/promises';

let server, testDir, stderrText='';
let base;
before(async () => {
  testDir=await mkdtemp(join(process.cwd(),'.test-data-'));
  const probe=createNetServer();await new Promise(resolve=>probe.listen(0,'127.0.0.1',resolve));const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));base='http://127.0.0.1:'+port;
  server = spawn(process.execPath,['server.mjs'],{env:{...process.env,NODE_ENV:'production',PORT:String(port),HOST:'127.0.0.1',INDEX_SITE:'0',SMTP_MODE:'test',ADMIN_USERNAME:'admin-test',ADMIN_PASSWORD:'test-only-password-123',CONTENT_FILE:join(testDir,'content.json'),ADMIN_USERS_FILE:join(testDir,'admin-users.json'),UPLOAD_DIR:join(testDir,'uploads')},stdio:['ignore','ignore','pipe']});
  server.stderr.on('data', chunk => { stderrText += chunk; });
  for (let attempt = 0; attempt < 30; attempt++) {
    if (server.exitCode !== null) throw new Error(stderrText);
    try { if ((await fetch(base)).ok) return; } catch {}
    await delay(50);
  }
  throw new Error('Zkušební server se nepodařilo spustit. '+stderrText);
});
after(async () => { server?.kill();await rm(testDir,{recursive:true,force:true}); });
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
  const gallery=await (await fetch(base+'/realizace')).text();assert.match(gallery,/alt="Kompaktní pracovní deska s dřezem osazeným zespodu"/);
});
test('Česká 404 a nastavení indexace pro náhled',async () => {
  const missing = await fetch(base+'/chybi');
  assert.equal(missing.status,404);
  assert.match(await missing.text(),/Tady jsme stránku nenašli/);
  assert.match(await (await fetch(base+'/robots.txt')).text(),/Disallow: \//);
  assert.equal((await (await fetch(base+'/sitemap.xml')).text()).match(/<loc>/g).length,5);
  for(const path of ['/.env','/.git/config','/data/content.json','/data/admin-users.json','/server.mjs','/CMS-PLAN.md'])assert.equal((await fetch(base+path)).status,404,path);
});
test('Textové odpovědi podporují gzip; mobilní breakpointy a menu jsou připravené',async()=>{
  const compressed=await fetch(base+'/',{headers:{'Accept-Encoding':'gzip'}});assert.equal(compressed.headers.get('content-encoding'),'gzip');assert.match(await compressed.text(),/Nábytek na míru/);
  const css=await readFile(new URL('./public/styl.css',import.meta.url),'utf8');const js=await readFile(new URL('./public/web.js',import.meta.url),'utf8');
  assert.match(css,/@media\(max-width:900px\)/);assert.match(css,/@media\(max-width:620px\)/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(js,/aria-expanded/);
});
test('Základní kontrast textu, tlačítek a focusu vyhovuje WCAG AA',async()=>{
  const css=await readFile(new URL('./public/styl.css',import.meta.url),'utf8');const value=name=>css.match(new RegExp(name+':(#[0-9a-f]{6})','i'))?.[1];
  const luminance=color=>{const [r,g,b]=color.slice(1).match(/.{2}/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b;};
  const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const ink=value('--ink'),paper=value('--paper'),rust=value('--rust'),strong=value('--rust-strong');
  assert.ok(ratio(ink,paper)>=4.5);assert.ok(ratio(rust,paper)>=4.5);assert.ok(ratio('#ffffff',strong)>=4.5);assert.ok(ratio(value('--rule-control'),paper)>=3);assert.ok(ratio('#aa6b39',paper)>=3);assert.match(css,/background:var\(--rust-strong\)/);
});
test('Formulář ověřuje pole, zaznamená spam a bez konfigurace nepotvrdí odeslání',async () => {
  const data = {name:'Testovací návštěvník',email:'test@example.com',phone:'777 123 456',service:'kuchyne',message:'Zkušební text poptávky.'};
  const submit = patch => fetch(base+'/api/poptavka',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({...data,...patch})});
  assert.equal((await submit({email:'špatný-email'})).status,422);
  assert.equal((await submit({website:'spam'})).status,400);
  assert.equal((await submit({phone:"neplatný telefon"})).status,422);
  const inactive = await submit({phone:""});
  assert.equal(inactive.status,503);
  assert.match((await inactive.json()).message,/Testovací režim/);
  for (let attempt = 0; attempt < 4; attempt++) assert.equal((await submit({})).status,503);
  assert.equal((await submit({})).status,429);
});

let cookie='', csrf='';
async function adminPage(path='/admin') {const res=await fetch(base+path,{headers:{Cookie:cookie},redirect:'manual'});const html=await res.text();csrf=html.match(/name="csrf" value="([^"]+)"/)?.[1]||csrf;return {res,html};}
async function login(username='admin-test',password='test-only-password-123') {cookie='';const {res:getRes,html}=await adminPage();const token=html.match(/name="preauth" value="([^"]+)"/)?.[1];const tokenCsrf=html.match(/name="csrf" value="([^"]+)"/)?.[1];const res=await fetch(base+'/admin/login',{method:'POST',redirect:'manual',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({username,password,csrf:tokenCsrf,preauth:token})});if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0];if(res.status!==303)throw new Error('Admin login returned '+res.status+': '+await res.text()+'; GET '+getRes.status+'; stderr '+stderrText);return res;}
test('Admin login, CSRF, save draft, preview, publish and public integration',async()=>{
  const unauth=await fetch(base+'/admin/services',{redirect:'manual'});assert.equal(unauth.status,303);
  cookie='';const loginPage=await adminPage();const preauth=loginPage.html.match(/name="preauth" value="([^"]+)"/)?.[1];const loginCsrf=loginPage.html.match(/name="csrf" value="([^"]+)"/)?.[1];
  assert.match(loginPage.res.headers.get('content-security-policy'),/frame-ancestors 'none'/);assert.equal(loginPage.res.headers.get('x-frame-options'),'DENY');assert.equal(loginPage.res.headers.get('x-content-type-options'),'nosniff');
  const preauthAsSession=await fetch(base+'/admin/preview/?page=%2Fkontakt',{headers:{Cookie:'jk_admin='+preauth},redirect:'manual'});assert.equal(preauthAsSession.status,303);assert.doesNotMatch(await preauthAsSession.text(),/Nezávazná poptávka/);
  let bad=await fetch(base+'/admin/login',{method:'POST',redirect:'manual',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({username:'admin-test',password:'wrong-password',csrf:loginCsrf,preauth})});assert.equal(bad.status,401);assert.equal(bad.headers.get('set-cookie'),null);
  bad=await fetch(base+'/admin/login',{method:'POST',redirect:'manual',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({username:'admin-test',password:'test-only-password-123'})});assert.equal(bad.status,403);
  const loggedIn=await login();assert.equal(loggedIn.status,303);assert.match(loggedIn.headers.get('set-cookie'),/HttpOnly; SameSite=Strict; Path=\/admin; Max-Age=28800; Secure/);assert.match(loggedIn.headers.get('strict-transport-security'),/max-age=31536000/);
  assert.doesNotMatch(await readFile(join(testDir,'admin-users.json'),'utf8'),/test-only-password-123/);
  assert.equal((await adminPage()).res.status,200);
  const dashboard=await adminPage();const token=dashboard.html.match(/action="\/admin\/publish"><input type="hidden" name="csrf" value="([^"]+)"/)?.[1];assert.ok(token);
  let res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'services',id:'kuchyne',name:'Kuchyně',description:'Popis služby',photos:'https://tracker.example/pixel.png'})});assert.equal(res.status,422);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'pages',id:'/o-nas',label:'O nás',title:'</h1><script>alert(1)</script>',seoTitle:'O nás | JK',description:'Test bezpečného vykreslení',intro:'Úvod',body:''})});assert.equal(res.status,200);const escapedPreview=await (await fetch(base+'/admin/preview/?page=%2Fo-nas',{headers:{Cookie:cookie}})).text();assert.doesNotMatch(escapedPreview,/<script>alert\(1\)<\/script>/);assert.match(escapedPreview,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'references',id:'reference-zakaznik',name:'Spokojený zákazník',person:'Jan N.',description:'Výborně odvedená práce'})});assert.equal(res.status,303);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'contacts',id:'kancelar',place:'Kancelář',person:'Irena Kutějová',role:'Návrhy',address:'Nová adresa 12, Zlín',phone:'+420 777 111 222',email:'kancelar@example.cz'})});assert.equal(res.status,303);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'seo',siteName:'JK Stolárna test',canonicalOrigin:'https://preview.example'})});assert.equal(res.status,303);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'pages',id:'/o-nas',label:'O firmě test',title:'O nás – test',intro:'Úvodní text z redakce',seoTitle:'O nás test | JK',description:'Popis upravený administrací',body:'Text návrhu'})});
  assert.equal(res.status,200);assert.match(await res.text(),/Návrh uložen/);
  assert.doesNotMatch(await (await fetch(base+'/o-nas')).text(),/Text návrhu/);
  const preview=await fetch(base+'/admin/preview/?page=%2Fo-nas',{headers:{Cookie:cookie}});assert.equal(preview.status,200);assert.match(preview.headers.get('x-robots-tag'),/noindex/);assert.match(await preview.text(),/Text návrhu/);
  const previewContact=await (await fetch(base+'/admin/preview/?page=%2Fkontakt',{headers:{Cookie:cookie}})).text();assert.match(previewContact,/kancelar@example.cz/);
  const panel=await adminPage();const publishCsrf=panel.html.match(/action="\/admin\/publish"><input type="hidden" name="csrf" value="([^"]+)"/)?.[1];
  res=await fetch(base+'/admin/publish',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf:publishCsrf})});assert.equal(res.status,303);
  const publicPage=await (await fetch(base+'/o-nas')).text();assert.match(publicPage,/Text návrhu/);assert.match(publicPage,/Úvodní text z redakce/);assert.match(publicPage,/<h1>O nás – test<\/h1>/);assert.match(publicPage,/O firmě test/);assert.match(publicPage,/preview.example\/o-nas/);
  assert.match(await (await fetch(base+'/')).text(),/Výborně odvedená práce/);
  const contactsPage=await (await fetch(base+'/kontakt')).text();assert.match(contactsPage,/Nová adresa 12, Zlín/);assert.match(contactsPage,/\+420 777 111 222/);
  res=await fetch(base+'/admin/publish',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf:publishCsrf})});assert.equal(res.status,400);
});
test('Nahrání média zůstává návrhem, publikuje se, záloha obnoví obsah a odmítne CSRF',async()=>{
  const loginRes=await login();assert.equal(loginRes.status,303);let panel=await adminPage('/admin/media');assert.equal(panel.res.status,200);
  let res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'services',id:'testovaci-skrin',name:'Testovací skříň',displayName:'Skříň na míru',description:'Nová služba'})});assert.equal(res.status,303);
  panel=await adminPage('/admin/media');const form=new FormData();form.set('csrf',csrf);const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXx8AAAAASUVORK5CYII=','base64');form.set('photo',new Blob([png],{type:'image/png'}),'test.png');
  const invalid=new FormData();invalid.set('csrf',csrf);invalid.set('photo',new Blob(['not an image'],{type:'text/plain'}),'invalid.txt');assert.equal((await fetch(base+'/admin/upload',{method:'POST',headers:{Cookie:cookie},body:invalid})).status,422);
  res=await fetch(base+'/admin/upload',{method:'POST',redirect:'manual',headers:{Cookie:cookie},body:form});assert.equal(res.status,303);
  panel=await adminPage('/admin/media');const draftUrl=panel.html.match(/src="(\/admin\/media-file\/[a-f0-9]{40}\.png)"/)?.[1];assert.ok(draftUrl);assert.equal((await fetch(base+draftUrl,{headers:{Cookie:cookie}})).status,200);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'services',id:'testovaci-skrin',name:'Testovací skříň',displayName:'Skříň na míru',description:'Nová služba',photos:draftUrl.replace('/admin/media-file/','/uploads/'),photoAlts:'Detail testovací skříňky'})});assert.equal(res.status,303);
  const preview=await fetch(base+'/admin/preview/?page=%2Fsluzby',{headers:{Cookie:cookie}});assert.match(await preview.text(),/admin\/media-file/);assert.equal((await fetch(base+draftUrl.replace('/admin/media-file/','/uploads/'))).status,404);
  res=await fetch(base+'/admin/publish',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf})});assert.equal(res.status,303);assert.equal((await fetch(base+draftUrl.replace('/admin/media-file/','/uploads/'))).status,200);
  const servicePage=await (await fetch(base+'/sluzby')).text();assert.match(servicePage,/Skříň na míru/);assert.match(servicePage,/alt="Detail testovací skříňky"/);
  const backup=await fetch(base+'/admin/backup/download',{headers:{Cookie:cookie}});assert.equal(backup.status,200);const backupText=await backup.text();assert.match(backupText,/jk-stolarna-backup-v1/);assert.match(backupText,/testovaci-skrin/);
  const noCsrf=await fetch(base+'/admin/save',{method:'POST',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({kind:'pages'})});assert.equal(noCsrf.status,403);
  const formRestore=new FormData();formRestore.set('csrf',csrf);formRestore.set('confirm','ano');formRestore.set('backup',new Blob([backupText],{type:'application/json'}),'backup.json');
  res=await fetch(base+'/admin/backup/restore',{method:'POST',redirect:'manual',headers:{Cookie:cookie},body:formRestore});assert.equal(res.status,303);
  assert.equal((await fetch(base+draftUrl)).status,200);
  assert.match(await (await fetch(base+'/admin',{headers:{Cookie:cookie}})).text(),/Přehled administrace|Přehled/);
  for(let i=0;i<18;i++){const limited=await fetch(base+'/admin/upload',{method:'POST',headers:{Cookie:cookie}});assert.equal(limited.status,415);}
  assert.equal((await fetch(base+'/admin/upload',{method:'POST',headers:{Cookie:cookie}})).status,429);
});
test('Správce nastaví role; editor může ukládat návrhy, ale nepublikuje ani nespravuje účty',async()=>{
  assert.equal((await login()).status,303);let panel=await adminPage('/admin/users');assert.equal(panel.res.status,200);
  let res=await fetch(base+'/admin/users/add',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,username:'editor-test',password:'test-editor-password-123',role:'editor'})});assert.equal(res.status,303);
  await login('editor-test','test-editor-password-123');panel=await adminPage();assert.match(panel.html,/role: editor/);assert.doesNotMatch(panel.html,/Uživatelé a oprávnění/);
  res=await fetch(base+'/admin/users',{headers:{Cookie:cookie},redirect:'manual'});assert.equal(res.status,403);
  res=await fetch(base+'/admin/publish',{method:'POST',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf})});assert.equal(res.status,403);
  res=await fetch(base+'/admin/save',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'pages',id:'/kontakt',title:'Kontakt',intro:'Úprava editora',seoTitle:'Kontakt | JK',description:'Popis stránky kontaktu',body:'Text upravený editorem'})});assert.equal(res.status,200);
  await login();panel=await adminPage('/admin/users');
  res=await fetch(base+'/admin/users/role',{method:'POST',redirect:'manual',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,username:'editor-test',role:'reader'})});assert.equal(res.status,303);
  await login('editor-test','test-editor-password-123');res=await fetch(base+'/admin/save',{method:'POST',headers:{Cookie:cookie,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf,kind:'pages',id:'/kontakt'})});assert.equal(res.status,403);
});
