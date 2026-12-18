// 체크스윙 확인: 표, 동작 이음새, 주심 화면에서 멈춘 정도별 모습, 판독 영상
(async()=>{try{
 const fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 for(let i=0;i<150&&(!CS.tab||st!=='live');i++)await new Promise(r=>setTimeout(r,200));
 diff='real';const out=[];
 out.push('표 '+CS.tab.filter((x,i)=>i%6===0).map(([c,v])=>c.toFixed(2)+':'+v.toFixed(0)).join(' '));
 // 이음새: 타격 준비 동작 1.2초와 스윙 원본 1.2초 비교
 const B=BM.B,qa=new T3.Quaternion(),qb=new T3.Quaternion();
 [BM.ac,...Object.values(RX.A)].forEach(a=>a.setEffectiveWeight(0));CS.a.setEffectiveWeight(0);BM.sw.setEffectiveWeight(1);BM.sw.time=1.2;BM.mx.update(0);qa.copy(B.RightForeArm.quaternion);const ha=B.Hips.position.clone();
 BM.sw.setEffectiveWeight(0);CS.a.setEffectiveWeight(1);CS.a.time=.2;BM.mx.update(0);qb.copy(B.RightForeArm.quaternion);const hb=B.Hips.position.clone();
 out.push(`이음새 아래팔 각도차 ${(qa.angleTo(qb)*57.3).toFixed(1)}도, 엉덩이 차 ${ha.distanceTo(hb).toFixed(1)}cm`);CS.a.setEffectiveWeight(0);
 const mk=(side,m)=>{let p;for(let i=0;i<500;i++){p=genPitch();if(p.side===side&&p.truth==='B')break}
  const t=CS.tab;let ts=t[t.length-1][0];for(let i=1;i<t.length;i++)if(t[i][0]>1.25&&t[i][1]>=m){const [c0,v0]=t[i-1],[c1,v1]=t[i];ts=c0+(c1-c0)*clamp((m-v0)/((v1-v0)||1),0,1);break}
  const es=WIND+p.tC-.2,td=2*(ts-CS.C0);p.cs={m,ts,es,td,e1:es+td+.12+.55};p.truth=m>0?'S':'B';return p};
 const cv=renderer.domElement,g2=g.canvas,CW=195,CH=Math.round(CW*cv.height/cv.width),O=document.createElement('canvas');O.width=CW*4;O.height=CH*2;const o=O.getContext('2d');let n=0;
 const shot=lab=>{renderer.render(scene,cam3);const x=(n%4)*CW,y=Math.floor(n/4)*CH;o.drawImage(cv,x,y,CW,CH);o.drawImage(g2,x,y,CW,CH);o.fillStyle='#ff0';o.font='bold 12px sans-serif';o.fillText(lab,x+4,y+14);n++};
 for(const [side,m] of [['R',-25],['R',-6],['R',6],['R',25],['L',6]]){cur=mk(side,m);setCam();maskPos();rec=null;caught=false;st='live';t0=0;
  for(let e=cur.cs.es-.4;e<cur.cs.es+cur.cs.td;e+=1/30){window.__T=e*1000;await fr()}window.__T=(cur.cs.es+cur.cs.td)*1000;await fr();await fr();shot(`${side} m${m} 멈춘 순간`);
  out.push(`${side} m${m} ts${cur.cs.ts.toFixed(3)} 정답 ${cur.truth}`)}
 // 판독 영상
 cur=mk('R',6);setCam();maskPos();caught=true;rec={ty:cur.ty.name,kmh:cur.kmh,truth:cur.truth,call:'B',ok:false,cat:cur.cat,cs:true,rt:.5,mx:0,my:0,bh:1};st='after';showCard();
 out.push('버튼 '+$('bR').textContent+' / 카드 '+$('cRows').innerText.replace(/\n/g,' | '));
 window.__T=0;await fr();review();
 window.__T=100;await fr();for(const tt of [.6,CS.tA-.2,CS.tA+.8]){window.__T=tt*1000;await fr();await fr();await fr();shot('판독 '+tt.toFixed(1)+'s '+st);}
 window.__T=(CS.tA+1.1)*1000;await fr();await fr();out.push(`판독 길이 ${(CS.tA+1).toFixed(2)}초, 끝난 뒤 상태 ${st}`);
 // 누르면 넘어가기: 판독 영상과 느리게 보기. 확인 도구에선 performance.now()가 0으로 고정이라 t0를 당겨 0.3초 지난 걸로 만듦
 window.__T=0;await fr();review();window.__T=500;await fr();t0-=1000;wrap.dispatchEvent(new PointerEvent('pointerdown'));await fr();out.push('판독 중 누름 → '+st+' 카드 '+$('card').classList.contains('on'));
 window.__T=0;await fr();replay();window.__T=500;await fr();t0-=1000;wrap.dispatchEvent(new PointerEvent('pointerdown'));await fr();out.push('느리게 보기 중 누름 → '+st+' 다음공 활성 '+!$('bN').disabled);
 window.L(out.join('\n'));await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.85)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
