// 사용: node tools/shot.mjs 이름 출력.png   (serve-game.js 가 떠 있어야 함)
// 휴대폰 화면 흉내(390x844, 터치)로 /x/이름.html 을 열고, 경기가 시작된 뒤 화면 전체를 찍어 저장하고 닫음. 환경변수 HASH 로 고정 시각(ms) 지정
import {spawn} from 'child_process';
const [name,out]=process.argv.slice(2),port=9300+Math.floor(Math.random()*500);
const E='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',PROF=(await import('os')).tmpdir()+'/umpire-edge-'+port;   // 프로필 폴더 이름에 umpire-edge 가 들어가니, 남은 Edge는 그 이름으로 찾아 끄면 됨
const p=spawn(E,['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${PROF}`,'--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars','--window-size=390,844','--force-device-scale-factor=2',process.env.URL||`http://localhost:8768/x/${name}.html#${process.env.HASH||3000}`],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));let ws,id=0;const pend={};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const kill=()=>{try{process.kill(p.pid)}catch{}};setTimeout(()=>{console.log('timeout');kill();process.exit(1)},90000);
let pg;for(let i=0;i<60&&!pg;i++){await sl(500);try{pg=(await (await fetch(`http://localhost:${port}/json`)).json()).find(t=>t.type==='page')}catch{}}
ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend[m.id]){pend[m.id](m.result);delete pend[m.id]}};
await send('Emulation.setDeviceMetricsOverride',{width:390,height:+(process.env.VH||844),deviceScaleFactor:2,mobile:true});await send('Page.reload',{});await sl(1500);
const ev=async x=>(await send('Runtime.evaluate',{expression:x,returnByValue:true})).result.value;
if(!process.env.URL)for(let i=0;i<120;i++){if(await ev('!!(window.__dbg&&window.__started)'))break;await sl(500)}   // URL을 주면 게임이 아닌 그 페이지를 찍음(예: 통계 페이지)
await sl(2500);if(!process.env.URL)for(let i=0;i<180;i++){if(await ev('!!window.__done'))break;await sl(500)}await sl(300);   // 확인 스크립트가 끝날 때까지(최대 90초) 기다렸다 찍음
if(process.argv[4]==='ptr'){const tp=(type,y)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:450,y}]});
  const drag=async d=>{await ev('window.__mark=1');await tp('touchStart',250);for(let k=1;k<=6;k++){await tp('touchMove',250+d*k/6);await sl(30)}await tp('touchEnd',0);await sl(2500);return (await ev('typeof window.__mark'))==='undefined'?'새로고침됨':'그대로'};
  console.log('40px:',await drag(40));console.log('140px:',await drag(140));}
const r=await send('Page.captureScreenshot',{format:'png'});(await import('fs')).writeFileSync(out,Buffer.from(r.data,'base64'));
console.log('saved',out);await send('Browser.close').catch(()=>{});await sl(500);kill();process.exit(0);
