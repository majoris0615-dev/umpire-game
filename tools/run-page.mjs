// 사용: node tools/run-page.mjs react.html   (serve-anim.js 가 떠 있어야 함)
// tools/pages 의 분석, 내보내기 페이지를 헤드리스 Edge로 열고 window.__done=1 이 되면 닫음
import {spawn} from 'child_process';
const port=9300+Math.floor(Math.random()*500);
const E='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',PROF=(await import('os')).tmpdir()+'/umpire-edge-'+port;   // 프로필 폴더 이름에 umpire-edge 가 들어가니, 남은 Edge는 그 이름으로 찾아 끄면 됨
const p=spawn(E,['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${PROF}`,`http://localhost:8765/${process.argv[2]||'react.html'}`],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));const kill=()=>{try{process.kill(p.pid)}catch{}};setTimeout(()=>{console.log('timeout');kill();process.exit(1)},280000);
let pg;for(let i=0;i<60&&!pg;i++){await sl(500);try{pg=(await (await fetch(`http://localhost:${port}/json`)).json()).find(t=>t.type==='page')}catch{}}
const ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const pend={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(pend[m.id]){pend[m.id](m.result);delete pend[m.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
for(let i=0;i<540;i++){const r=await send('Runtime.evaluate',{expression:'!!window.__done',returnByValue:true});if(r.result.value)break;await sl(500)}
await send('Browser.close').catch(()=>{});await sl(500);kill();console.log('done');process.exit(0);
