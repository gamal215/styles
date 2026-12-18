import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
/* one command -> horizontal + vertical cover from one game frame.
   node cover2.mjs --src raw-x.png --ar "نزال" --en DUEL --accent '#ffcf5c' \
     [--hair 'rgba(...)'] [--vig 0.58] [--lift 0.42] \
     [--zoom 1.10 --cx 640 --cy 360] [--pz 2.0 --pcx 620 --pcy 470] [--out /downloads/cover-x]
   writes <out>.png (1280x720) and <out>-v.png (630x1120) */
const a={}; for(let i=2;i<process.argv.length;i+=2){ a[process.argv[i].replace(/^--/,'')]=process.argv[i+1]; }
if(!a.src||!a.ar||!a.en){ console.error('need --src --ar --en'); process.exit(1); }
const out=a.out||('/downloads/cover-'+path.basename(a.src).replace(/^raw-|\.png$/g,''));
const page='file:///tmp/covers/coverone.html';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

function qs(size){
  const p=new URLSearchParams({size,src:a.src,ar:a.ar,en:a.en,
    accent:a.accent||'#e0a34a', hair:a.hair||'rgba(240,220,180,0.30)', vig:a.vig||'0.55'});
  ['zoom','cx','cy','pz','pcx','pcy','lift'].forEach(k=>{ if(a[k]!==undefined) p.set(k,a[k]); });
  return page+'?'+p.toString();
}

async function shot(url,W,H,file){
  const PORT=12000+Math.floor(Math.random()*400);
  const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars',
    '--force-device-scale-factor=1',`--window-size=${W},${H}`,`--remote-debugging-port=${PORT}`,
    `--user-data-dir=/tmp/c2-${Date.now()}-${Math.floor(Math.random()*999)}`,url],{stdio:'ignore'});
  const wsu=async()=>{for(let i=0;i<80;i++){try{const r=await fetch(`http://127.0.0.1:${PORT}/json`);const l=await r.json();const p=l.find(t=>t.type==='page'&&t.webSocketDebuggerUrl);if(p)return p.webSocketDebuggerUrl;}catch{}await sleep(250);}throw new Error('no devtools');};
  const s=new WebSocket(await wsu()); await new Promise(r=>s.addEventListener('open',r));
  let id=0; const pend=new Map(); const errs=[];
  s.addEventListener('message',e=>{const m=JSON.parse(e.data);
    if(m.method==='Runtime.exceptionThrown')errs.push((m.params.exceptionDetails.text||'').slice(0,90));
    if(m.id&&pend.has(m.id)){pend.get(m.id)(m);pend.delete(m.id)}});
  const send=(m,p={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,x=>x.error?rej(new Error(JSON.stringify(x.error))):res(x.result));s.send(JSON.stringify({id:i,method:m,params:p}))});
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false});
  await sleep(2200);
  const ev=async e=>(await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result.value;
  for(let i=0;i<40;i++){ if(await ev('window.__ready===true')) break; await sleep(200); }
  const r=await send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:W,height:H,scale:1}});
  fs.writeFileSync(file,Buffer.from(r.data,'base64'));
  try{chrome.kill('SIGKILL')}catch{}
  await sleep(400);
  return errs;
}
const e1=await shot(qs('h'),1280,720,out+'.png');
const e2=await shot(qs('v'),630,1120,out+'-v.png');
console.log('wrote',out+'.png',out+'-v.png','errors',e1.length+e2.length,(e1[0]||e2[0]||''));
process.exit(0);
