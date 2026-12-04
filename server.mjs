import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {escape, nav, render} from './pages.mjs';
import {createAdmin} from './admin.mjs';
import {sendSmtp} from './smtp.mjs';

const origin = new URL(process.env.SITE_URL || 'https://stolarnazlin.cz').origin;
const indexable = process.env.INDEX_SITE === '1';
const publicFiles = {
  '/styl.css': ['text/css', await readFile(new URL('./public/styl.css',import.meta.url))],
  '/web.js': ['text/javascript', await readFile(new URL('./public/web.js',import.meta.url))],
  '/admin.js': ['text/javascript', await readFile(new URL('./public/admin.js',import.meta.url))]
};
const admin = await createAdmin();
const attempts = new Map();
const period = 15 * 60 * 1000;
const cleanup = setInterval(() => {
  for (const [ip, record] of attempts) if (record.until <= Date.now()) attempts.delete(ip);
}, period);
cleanup.unref();

function send(res, status, type, body, headers = {}) {
  const security = {
    'X-Content-Type-Options':'nosniff',
    'X-Frame-Options':'DENY',
    'Referrer-Policy':'strict-origin-when-cross-origin',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy':'same-origin',
    'Content-Security-Policy':"default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' https://impro.usercontent.one; script-src 'self'; style-src 'self'; connect-src 'self'"
  };
  if (process.env.NODE_ENV === 'production' && origin.startsWith('https://')) security['Strict-Transport-Security'] = 'max-age=31536000';
  const compressible=/^(text\/|application\/(json|javascript|xml))/.test(type);
  const outputHeaders={'Content-Type':type+'; charset=utf-8',...security,...headers};
  let output=body;
  if(compressible){outputHeaders.Vary=outputHeaders.Vary?outputHeaders.Vary+', Accept-Encoding':'Accept-Encoding';const acceptsGzip=String(res.req?.headers?.['accept-encoding']||'').split(',').some(value=>value.trim().split(';')[0]==='gzip');const bytes=Buffer.isBuffer(body)?body:Buffer.from(String(body));if(acceptsGzip&&bytes.length>=512){output=gzipSync(bytes);outputHeaders['Content-Encoding']='gzip';}}
  res.writeHead(status,outputHeaders);
  res.end(output);
}
function report(req, res, status, message) {
  const headers = {'Cache-Control':'no-store'};
  if (req.headers.accept?.includes('application/json')) {
    return send(res,status,'application/json',JSON.stringify({message}),headers);
  }
  return send(res,status,'text/html',`<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Poptávka | JK Stolárna</title><link rel="stylesheet" href="/styl.css"><main class="wrap section"><h1>Poptávka</h1><p>${escape(message)}</p><a href="/kontakt#poptavka">Zpět na kontakt</a></main></html>`,headers);
}
async function submit(req, res) {
  if (!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return report(req,res,415,'Formulář má neplatný formát.');
  const ip = req.socket.remoteAddress;
  let record = attempts.get(ip);
  if (!record || record.until <= Date.now()) {
    if (attempts.size >= 5000 && !attempts.has(ip)) return report(req,res,503,'Formulář je dočasně přetížený. Zkuste to později.');
    record = {count:0,until:Date.now()+period};
    attempts.set(ip,record);
  }
  if (++record.count > 8) return report(req,res,429,'Odeslali jste příliš mnoho pokusů. Zkuste to za chvíli.');
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({destroyOnReturn:false})) {
    size += chunk.length;
    if (size > 16000) return report(req,res,413,'Poptávka je příliš dlouhá.');
    chunks.push(chunk);
  }
  const fields = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  const read = key => (fields.get(key) || '').trim();
  const name = read('name');
  const email = read('email');
  const phone = read('phone');
  const content=admin.getContent();
  const service = new Map(content.services.map(item=>[item.id,item.displayName||item.name])).set('jine','Jiná zakázka').get(read('service'));
  const term = read('term');
  const message = read('message');
  if (read('website')) return report(req,res,400,'Poptávku se nepodařilo přijmout.');
  if (name.length < 2 || name.length > 100) return report(req,res,422,'Zadejte jméno a příjmení.');
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return report(req,res,422,'Zadejte platnou e-mailovou adresu.');
  if (phone && (phone.length > 30 || !/^\+?[\d\s().-]+$/.test(phone) || !/^\d{9,15}$/.test(phone.replace(/\D/g,'')))) return report(req,res,422,'Zadejte platné telefonní číslo.');
  if (!service) return report(req,res,422,'Vyberte typ zakázky.');
  if (message.length < 10 || message.length > 3000 || term.length > 80) return report(req,res,422,'Popis zakázky musí mít 10 až 3 000 znaků. Termín může mít nejvýše 80 znaků.');
  const {SMTP_MODE,SMTP_HOST,SMTP_PORT,SMTP_USER,SMTP_PASSWORD,INQUIRY_FROM,INQUIRY_TO}=process.env;
  if(SMTP_MODE!=='smtp')return report(req,res,503,'Testovací režim: poptávka se neodeslala. Zavolejte nám nebo napište e-mail.');
  if(!SMTP_HOST||!SMTP_USER||!SMTP_PASSWORD||!INQUIRY_FROM||!INQUIRY_TO)return report(req,res,503,'Odesílání poptávek není nakonfigurováno. Zavolejte nám nebo napište e-mail.');
  try {
    await sendSmtp({host:SMTP_HOST,port:SMTP_PORT,user:SMTP_USER,password:SMTP_PASSWORD,from:INQUIRY_FROM,to:INQUIRY_TO,replyTo:email,subject:'Nová poptávka · '+service,text:[name,email,phone||'Telefon neuveden',service,term||'Termín neuveden',message].join('\n')});
    return report(req,res,200,'Děkujeme. Poptávku předal e-mailový server.');
  } catch {
    // The provider may be unavailable. A failed request never reports success.
  }
  return report(req,res,502,'Poptávku se nepodařilo odeslat. Napište nám přímo e-mailem nebo zavolejte.');
}
const server = createServer(async (req,res) => {
  try {
    const url = new URL(req.url,origin);
    const path = url.pathname;
    if (path === '/admin' || path.startsWith('/admin/')) return await admin.handle(req,res,url,send);
    if (path.startsWith('/uploads/')) return await admin.serveUpload(req,res,path,send);
    if (req.method === 'POST' && path === '/api/poptavka') return await submit(req,res);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res,405,'text/plain','Tato metoda není povolena.');
    if (Object.hasOwn(publicFiles,path)) return send(res,200,...publicFiles[path],{'Cache-Control':'public, max-age=86400'});
    if (path === '/robots.txt') return send(res,200,'text/plain', indexable ? 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n');
    if (path === '/sitemap.xml') return send(res,200,'application/xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(nav).map(key=>'<url><loc>'+escape((admin.getContent().seo.canonicalOrigin||origin)+key)+'</loc></url>').join('')+'</urlset>');
    return send(res,Object.hasOwn(nav,path)?200:404,'text/html',render(url,origin,indexable,admin.getContent()),indexable?{}:{'X-Robots-Tag':'noindex, nofollow'});
  } catch (error) {
    console.error('Request failed:', error);
    if (!res.headersSent) send(res,500,'text/plain','Stránku se nepodařilo načíst. Zkuste to znovu.');
  }
});
server.listen(Number(process.env.PORT || 3000),process.env.HOST || '127.0.0.1');
