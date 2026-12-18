// 게임 확인용 로컬 서버 (포트 8768)
// /x/이름.html → 게임 index.html 에 tools/checks/이름.js 를 끼워 보냄(모델을 다 불러온 직후 실행)
// 시간은 고정: performance.now()는 늘 0, requestAnimationFrame 은 window.__T(ms)를 넘김. 확인 스크립트가 __T 를 바꿔 가며 프레임을 진행
// 페이지가 POST /log 로 보낸 글은 tools/out/log3.txt 에 덧붙임. window.__cam 이 있으면 그 카메라로 그림
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),OUT=path.join(__dirname,'out'),LOG=path.join(OUT,'log3.txt');fs.mkdirSync(OUT,{recursive:true});
const BASE=`<script>window.onerror=(m,s,l,c,e)=>{fetch('/log',{method:'POST',body:'ERR '+m+' @'+l+':'+c+' '+(e&&e.stack||'')})};addEventListener('unhandledrejection',e=>fetch('/log',{method:'POST',body:'REJ '+(e.reason&&e.reason.stack||e.reason)}));
window.L=s=>fetch('/log',{method:'POST',body:String(s)});const _w=console.warn;console.warn=(...a)=>{L('WARN '+a.map(x=>x&&x.stack||x).join(' '));_w(...a)};
window.__T=+location.hash.slice(1)||0;performance.now=()=>0;const _r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>_r(()=>f(window.__T));
const _go=()=>{const b=document.getElementById('start');if(b&&!b.disabled){b.click();window.__started=1}else setTimeout(_go,200)};addEventListener('load',()=>setTimeout(_go,300));</script>`;
http.createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0].split('#')[0]);
  if(q.method==='POST'){const b=[];q.on('data',c=>b.push(c));q.on('end',()=>{fs.appendFileSync(LOG,Buffer.concat(b).toString()+'\n');r.end('ok')});return}
  const m=u.match(/^\/x\/([\w-]+)\.html$/);
  if(m){const inj=fs.readFileSync(path.join(__dirname,'checks',m[1]+'.js'),'utf8');
    const h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').replace('<script type="importmap">',BASE+'<script type="importmap">')
      .replace('MD.ok=true;','MD.ok=true;L("mdok");window.__dbg={cam3};setTimeout(()=>{'+inj+'},50);')
      .split('renderer.render(scene,cam3)').join('renderer.render(scene,window.__cam||cam3)');
    r.writeHead(200,{'Content-Type':'text/html'});r.end(h);return}
  const f=path.join(ROOT,u.replace(/^\/x\//,'/'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':f.endsWith('.glb')?'model/gltf-binary':f.endsWith('.html')?'text/html':f.endsWith('.json')?'application/json':'application/octet-stream'});r.end(d)});
}).listen(8768,()=>console.log('listening 8768'));
