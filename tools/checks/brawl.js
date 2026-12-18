// 벤치클리어링: 큰 오심을 만들어 장면을 시간별 전체 화면(3D+덧그림)으로 찍고, 끝나면 판정 카드와 다음 공 버튼이 나오는지 (타자 팀, 수비 팀 한 번씩)
(async()=>{const errs=[];addEventListener('error',e=>errs.push(e.message));
 const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];let O;
 try{for(let i=0;i<150&&(!BC.ok||st!=='live');i++)await sl(200);out.push('BC.ok '+BC.ok);
 const cv=renderer.domElement,g2=g.canvas,CW=150,CH=Math.round(CW*cv.height/cv.width);O=document.createElement('canvas');O.width=CW*6;O.height=CH*4;const o=O.getContext('2d');let n=0;
 const shot=lab=>{const x=(n%6)*CW,y=Math.floor(n/6)*CH;o.drawImage(cv,x,y,CW,CH);o.drawImage(g2,x,y,CW,CH);o.fillStyle='#0f0';o.font='bold 12px sans-serif';o.fillText(lab,x+4,y+14);n++};
 for(const [team,truth,call] of [['O','B','S'],['D','S','B']]){let T=0;const step=async s=>{T+=s;window.__T=T*1000;await fr()};t0=0;window.__T=0;await fr();
  for(let q=0;q<800;q++){const p=genPitch();if(p.truth===truth&&p.side==='R'){Object.assign(cur,p);cur.cs=null;break}}
  for(let j=0;j<60&&!enabled;j++)await step(.1);BC.used=false;BC.big=3;judge(call);
  for(let j=0;j<40&&st!=='brawl'&&st!=='card';j++)await step(.05);out.push(`${team} st ${st} sev ${missSev().toFixed(3)}`);if(st!=='brawl')continue;
  const c=BC.cur,base=T;c.t0=base*1000;out.push(`${team} 도착 ${c.R.map(r=>r.ta.toFixed(2)).join(',')} 쓰러짐 ${c.tK.toFixed(2)} 맞는 수 ${c.H.length} 시각 ${c.H.map(h=>h.t.toFixed(2)+(h.big?'*':'')).join(' ')}`);
  const ts=[.5,1.0,1.8,2.5,c.H[0].t+.03,3.3,3.9,4.5,5.2,c.tK+.03,c.tK+.6,c.tK+2.0];
  for(const t of ts){window.__T=(base+t)*1000;await fr();await fr();shot(team+' '+t.toFixed(2))}
  window.__T=(base+c.end+.1)*1000;await fr();await fr();
  out.push(`${team} 끝난 뒤 st ${st} 카드 ${$('card').classList.contains('on')} 다음공버튼 ${!$('bN').hidden&&!$('bN').disabled} 맞은수 ${BC.hits} 선수보임 ${BC.P.some(P=>P.o.visible)} fov ${cam3.fov.toFixed(1)}`);
  next();await fr()}
 }catch(e){out.push('E '+e.stack)}
 out.push('오류 '+errs.length+' '+errs.slice(0,3).join(' || '));window.L(out.join('\n'));if(O)await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.85)});window.__done=1})();
