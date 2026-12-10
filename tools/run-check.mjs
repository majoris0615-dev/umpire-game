// 사용: node tools/run-check.mjs 이름   (serve-game.js 가 떠 있어야 함)
// 휴대폰 크기(390x844)로 /x/이름.html 을 헤드리스 Edge로 열고, 확인 스크립트가 window.__done=1 할 때까지 기다린 뒤 닫음. 환경변수 DPR(기본 2, 느리면 1)
import {spawn} from 'child_process';
const name=process.argv[2],port=9300+Math.floor(Math.random()*500);
const E='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',PROF=(await import('os')).tmpdir()+'/umpire-edge-'+port;   // 프로필 폴더 이름에 umpire-edge 가 들어가니, 남은 Edge는 그 이름으로 찾아 끄면 됨
const p=spawn(E,['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${PROF}`,'--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars','--window-size=390,844','--force-device-scale-factor='+(process.env.DPR||2),`http://localhost:8768/x/${name}.html#0`],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));const kill=()=>{try{process.kill(p.pid)}catch{}};setTimeout(()=>{console.log('timeout');kill();process.exit(1)},150000);
let pg;for(let i=0;i<60&&!pg;i++){await sl(500);try{pg=(await (await fetch(`http://localhost:${port}/json`)).json()).find(t=>t.type==='page')}catch{}}
const ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const pend={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(pend[m.id]){pend[m.id](m.result);delete pend[m.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
for(let i=0;i<280;i++){const r=await send('Runtime.evaluate',{expression:'!!window.__done',returnByValue:true});if(r&&r.result&&r.result.value)break;await sl(500)}
await sl(800);await send('Browser.close').catch(()=>{});await sl(500);kill();console.log('done');process.exit(0);
