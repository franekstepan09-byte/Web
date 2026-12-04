import {connect} from 'node:tls';
import {createInterface} from 'node:readline';

const b64=value=>Buffer.from(value,'utf8').toString('base64');
const header=value=>'=?UTF-8?B?'+b64(value)+'?=';
const safeAddress=value=>/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(value||'')&&value.length<=254;

export async function sendSmtp({host,port=465,user,password,from,to,replyTo,subject,text}){
  if(!host||Number(port)!==465||!user||!password||!safeAddress(from)||!safeAddress(to)||!safeAddress(replyTo))throw new Error('SMTP configuration is incomplete.');
  if(/[\s\r\n/\\]/.test(host))throw new Error('Invalid SMTP hostname.');
  const socket=connect({host,port:465,servername:host,rejectUnauthorized:true,timeout:10000});socket.on('timeout',()=>socket.destroy(new Error('SMTP connection timed out.')));
  const lines=createInterface({input:socket,crlfDelay:Infinity});const queue=[];let wake;
  lines.on('line',line=>{queue.push(line);wake?.();});
  const response=async()=>{const parts=[];while(true){if(!queue.length)await new Promise((resolve,reject)=>{wake=resolve;socket.once('error',reject);socket.once('close',()=>reject(new Error('SMTP connection closed')));});wake=null;const line=queue.shift();if(!line)continue;parts.push(line);if(/^\d{3} /.test(line))return {code:Number(line.slice(0,3)),text:parts.join('\n')};}};
  const expect=async code=>{const r=await response();if(r.code!==code)throw new Error('SMTP server rejected a mail operation ('+r.code+').');};
  const command=async(value,code)=>{socket.write(value+'\r\n');await expect(code);};
  try{
    await expect(220);await command('EHLO jk-stolarna.local',250);await command('AUTH LOGIN',334);await command(b64(user),334);await command(b64(password),235);await command('MAIL FROM:<'+from+'>',250);await command('RCPT TO:<'+to+'>',250);await command('DATA',354);
    const body=[`From: <${from}>`,`To: <${to}>`,`Reply-To: <${replyTo}>`,`Subject: ${header(subject)}`,'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','','X-Mailer: JK Stolárna', '',b64(text).replace(/.{1,76}/g,'$&\r\n'),''];
    socket.write(body.join('\r\n').replace(/\r?\n\./g,'\r\n..')+'\r\n.\r\n');await expect(250);socket.write('QUIT\r\n');return true;
  }finally{lines.close();socket.end();}
}
