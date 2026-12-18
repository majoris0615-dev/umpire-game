// 판독 영상 카메라로 주자 발이 베이스에 닿는 앞뒤(0.04초마다)와, 내야수 포구부터 송구까지(0.08초마다)
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);role='first';await fbLoad();start();await fr();
 const cv=renderer.domElement,CW=180,CH=Math.round(CW*cv.height/cv.width),shots=[];
 const shot=lab=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const o=c.getContext('2d');o.drawImage(cv,0,0,CW,CH);o.fillStyle='#ff0';o.font='bold 12px sans-serif';o.fillText(lab,4,14);shots.push(c)};
 let c;for(let i=0;i<40;i++){c=fbGen(null);if(c.ss&&c.kind==='normal')break}cur=c;st='live';t0=0;
 const at=async t=>{window.__T=(t-c.t00)*1000;await fr();await fr()};
 const C=new T3.PerspectiveCamera(30,cv.width/cv.height,.05,500);C.position.copy(V(FBASE.x+2.2,.35,FBASE.z-2.2));C.lookAt(V(FBASE.x,.1,FBASE.z));
 const L=[];for(let t=c.tF-.16;t<=c.tF+.17;t+=.04){await at(t);window.__cam=C;await fr();const f=n=>FB.R.B[n].getWorldPosition(new T3.Vector3()).y.toFixed(2);L.push(`${(t-c.tF).toFixed(2)} 몸 올림 ${FB.R.o.position.y.toFixed(3)} 발목 L${f('LeftFoot')} R${f('RightFoot')} 1루수 올림 ${FB.B.o.position.y.toFixed(3)}`);shot('발 '+(t-c.tF).toFixed(2))}
 const Z=new T3.PerspectiveCamera(40,cv.width/cv.height,.05,500);
 for(let t=c.tC-.05;t<=c.tR+.2;t+=.08){await at(t);const hp=FB.F.B.Hips.getWorldPosition(new T3.Vector3());Z.position.set(hp.x+3.5,1.3,hp.z-2.5);Z.lookAt(hp.x,.8,hp.z);window.__cam=Z;await fr();shot('송구 '+t.toFixed(2))}
 window.__cam=null;window.L(`포구 ${c.tC.toFixed(2)} 놓음 ${c.tR.toFixed(2)}\n`+L.join('\n'));
 const O=document.createElement('canvas');O.width=CW*5;O.height=CH*Math.ceil(shots.length/5);const o=O.getContext('2d');shots.forEach((s,i)=>o.drawImage(s,(i%5)*CW,Math.floor(i/5)*CH));
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.82)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
