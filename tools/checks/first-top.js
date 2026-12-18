// 1루심 모드 위에서 보기: 내야수가 1루 쪽으로 던지는지, 주자와 1루수 자리
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);role='first';await fbLoad();start();await fr();
 const cv=renderer.domElement,CW=180,CH=Math.round(CW*cv.height/cv.width),shots=[];const C=new T3.PerspectiveCamera(30,cv.width/cv.height,.05,500);
 const shot=lab=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const o=c.getContext('2d');o.drawImage(cv,0,0,CW,CH);o.fillStyle='#ff0';o.font='bold 11px sans-serif';o.fillText(lab,4,13);shots.push(c)};
 const at=async t=>{window.__T=(t-(cur.t00||0))*1000;await fr();await fr()};
 for(const ss of [true,false]){let c;for(let i=0;i<40;i++){c=fbGen(null);if(c.ss===ss&&c.kind==='normal')break}cur=c;st='live';rec=null;t0=0;
  for(const t of [c.tP0,c.tR-.1,c.tR+.05]){await at(t);const p=FB.F.o.position;C.position.set(p.x,9,p.z+.01);C.up.set(0,0,-1);C.lookAt(p.x,0,p.z);window.__cam=C;await fr();shot((ss?'유격수':'2루수')+' 위 '+t.toFixed(2))}
  await at(c.tF);const b=V(FBASE.x,0,FBASE.z);C.position.set(b.x,6,b.z+.01);C.lookAt(b.x,0,b.z);window.__cam=C;await fr();shot('베이스 위 발 도착');
  window.__cam=null;for(const t of [.3,c.tR+.3,c.tB]){await at(t);shot('1루심 '+t.toFixed(2))}}
 window.__cam=null;
 const O=document.createElement('canvas');O.width=CW*5;O.height=CH*Math.ceil(shots.length/5);const o=O.getContext('2d');shots.forEach((c,i)=>o.drawImage(c,(i%5)*CW,Math.floor(i/5)*CH));
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.82)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
