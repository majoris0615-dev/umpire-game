// 1루심 모드 가까이 보기: 내야수 포구와 송구, 1루수 받는 자세(보통, 높은 송구, 점프), 주자 베이스 밟는 순간을 옆 카메라로
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);role='first';await fbLoad();start();await fr();
 const cv=renderer.domElement,CW=180,CH=Math.round(CW*cv.height/cv.width),shots=[];const C=new T3.PerspectiveCamera(30,cv.width/cv.height,.05,500);
 const shot=lab=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const o=c.getContext('2d');o.drawImage(cv,0,0,CW,CH);o.fillStyle='#ff0';o.font='bold 11px sans-serif';o.fillText(lab,4,13);shots.push(c)};
 const at=async t=>{window.__T=(t-(cur.t00||0))*1000;await fr();await fr()};
 const pick=k=>{let c;for(let i=0;i<40;i++){c=fbGen(k==='jump'||k==='off'?k:null);if(c.kind===k&&c.ss)break}return c};
 for(const k of ['normal','high','jump']){cur=pick(k);const c=cur;st='live';rec=null;t0=0;
  // 내야수: 옆에서
  if(k==='normal')for(const t of [.1,c.tC,.75,1.05,c.tR-.12,c.tR,c.tR+.15]){await at(t);const p=FB.F.o.position;C.position.set(p.x+5,1.4,p.z+5);C.lookAt(p.x,.9,p.z);window.__cam=C;await fr();shot('내야수 '+t.toFixed(2))}
  // 1루수: 홈 쪽 앞에서
  for(const t of [c.tB-.4,c.tB-.1,c.tB,c.tB+.25]){await at(t);const b=V(FBASE.x,0,FBASE.z);C.position.set(b.x-3.5,1.3,b.z+1.5);C.lookAt(b.x+.3,1,b.z-.3);window.__cam=C;await fr();shot(k+' 1루수 '+(t-c.tB).toFixed(2))}
  if(k==='normal')for(const t of [c.tF-.1,c.tF]){await at(t);const b=V(FBASE.x,0,FBASE.z);C.position.set(b.x+3,.6,b.z+3);C.lookAt(b.x,.3,b.z);window.__cam=C;await fr();shot('주자 발 '+(t-c.tF).toFixed(2))}}
 window.__cam=null;
 const O=document.createElement('canvas');O.width=CW*5;O.height=CH*Math.ceil(shots.length/5);const o=O.getContext('2d');shots.forEach((c,i)=>o.drawImage(c,(i%5)*CW,Math.floor(i/5)*CH));
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.82)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
