// 1루심 모드 유격수 동작을 0.1초마다: 왼쪽은 옆 8m 카메라, 오른쪽은 1루심 화면을 유격수 쪽만 확대
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);role='first';await fbLoad();start();await fr();
 const cv=renderer.domElement,CW=150,CH=Math.round(CW*cv.height/cv.width),shots=[];const C=new T3.PerspectiveCamera(45,cv.width/cv.height,.05,500),Z=new T3.PerspectiveCamera(20,cv.width/cv.height,.05,500);
 const shot=lab=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const o=c.getContext('2d');o.drawImage(cv,0,0,CW,CH);o.fillStyle='#ff0';o.font='bold 11px sans-serif';o.fillText(lab,4,13);shots.push(c)};
 const at=async t=>{window.__T=(t-(cur.tH||0))*1000;await fr();await fr()};
 let c;for(let i=0;i<40;i++){c=fbGen(null);if(c.ss&&c.kind==='normal')break}cur=c;st='live';t0=0;
 const f0=V(c.fp.x,0,c.fp.z);window.L(`주자출발 ${c.ts.toFixed(2)} 속도 ${c.rv.toFixed(1)} 발 ${c.tF.toFixed(2)} 공도착 ${c.tB.toFixed(2)} 타격 ${c.tH.toFixed(2)} 포구 ${c.tC.toFixed(2)} 송구 시작 ${c.tP0.toFixed(2)} 놓음 ${c.tR.toFixed(2)}`);
 for(let t=c.tH;t<=c.tR+.35;t+=(t<-1?.4:.1)){await at(t);const p=FB.F.o.position;
   const hp=FB.F.B.Hips.getWorldPosition(new T3.Vector3());const bp=FB.ball.position,tg=t<0?bp:hp;C.position.set(hp.x+4.5,1.5,hp.z-3.5);C.lookAt(tg.x,.6,tg.z);window.L(`${t.toFixed(1)} 엉덩이 ${hp.x.toFixed(2)},${(-hp.z).toFixed(2)} 높이 ${hp.y.toFixed(2)} 공 ${FB.ball.position.x.toFixed(2)},${FB.ball.position.y.toFixed(2)},${(-FB.ball.position.z).toFixed(2)}`);window.__cam=C;await fr();shot('옆 '+t.toFixed(1));
   Z.position.copy(V(c.U.x,1.3,c.U.z));Z.fov=t<0?45:20;Z.updateProjectionMatrix();Z.lookAt(tg.x,.6,tg.z);window.__cam=Z;await fr();shot('1루심 '+t.toFixed(1))}
 window.__cam=null;
 const O=document.createElement('canvas');O.width=CW*6;O.height=CH*Math.ceil(shots.length/6);const o=O.getContext('2d');shots.forEach((c,i)=>o.drawImage(c,(i%6)*CW,Math.floor(i/6)*CH));
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.82)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
