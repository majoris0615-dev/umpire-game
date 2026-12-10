// 실제 흐름: 스트라이크를 볼로 판정 → 카드, 카메라 당김, 존 숨김 → 다음 공. 전체 화면(3D+덧그림) 시간별
(async()=>{const errs=[];addEventListener('error',e=>errs.push(e.message));
 const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];
let O; try{for(let i=0;i<150&&(!PX.ok||st!=='live');i++)await sl(200);
 const cv=renderer.domElement,g2=g.canvas,CW=160,CH=Math.round(CW*cv.height/cv.width),O0=document.createElement('canvas');O=O0;O.width=CW*5;O.height=CH*2;const o=O.getContext('2d');let n=0;
 const shot=lab=>{const x=(n%5)*CW,y=Math.floor(n/5)*CH;o.drawImage(cv,x,y,CW,CH);o.drawImage(g2,x,y,CW,CH);o.fillStyle='#ff0';o.font='bold 12px sans-serif';o.fillText(lab,x+4,y+14);n++};
 for(const d of ['normal','real']){diff=d;start();let T=0;const step=async s=>{T+=s;window.__T=T*1000;await fr()};t0=0;window.__T=0;await fr();
  for(let q=0;q<800;q++){const p=genPitch();if(p.truth==='S'&&p.side===(d==='normal'?'R':'L')){Object.assign(cur,p);cur.cs=null;break}}
  for(let j=0;j<60&&!enabled;j++)await step(.1);judge('B');
  for(let j=0;j<40&&st!=='card';j++)await step(.05);const base=T;if(PX.cur)PX.cur.t0=base*1000;
  for(const t of (d==='normal'?[.4,.8,1.6,2.3,2.6,3.0,3.6,5.4]:[2.3,3.0])){window.__T=(base+t)*1000;await fr();await fr();shot(d+' '+t+'s');}
  out.push(`${d} st ${st} px ${!!PX.cur} f ${PX.f.toFixed(2)} 다음공버튼 ${!$('bN').hidden&&!$('bN').disabled}`);
  next();await fr();out.push(`${d} 다음 공 뒤 st ${st} px ${!!PX.cur} fov ${cam3.fov.toFixed(1)}`)}
 }catch(e){out.push('E '+e.stack)}
 out.push('오류 '+errs.length+' '+errs.slice(0,3).join(' || '));window.L(out.join('\n'));await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.85)});window.__done=1})();
