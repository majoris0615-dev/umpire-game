// 1루심 모드: 플레이 종류별(보통, 높은 송구, 점프 포구, 발 떨어짐) 시간별 1루심 화면, 카드, 판독 영상을 찍음
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);
 const kinds=['normal','high','jump','off'];
 role='first';$('roles').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.r==='first'));showBest();await fbLoad();
 const cv=renderer.domElement,g2=g.canvas,CW=180,CH=Math.round(CW*cv.height/cv.width),COLS=5,O=document.createElement('canvas');let n=0;const shots=[];
 const shot=lab=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const o=c.getContext('2d');o.drawImage(cv,0,0,CW,CH);o.drawImage(g2,0,0,CW,CH);o.fillStyle='#ff0';o.font='bold 11px sans-serif';o.fillText(lab,4,13);shots.push(c)};
 const at=async t=>{window.__T=(t-(cur.t00||0))*1000;await fr();await fr()};
 start();await fr();
 for(const k of kinds){cur=fbGen(k==='normal'||k==='high'?null:k);if(k==='high')cur=(()=>{let c;for(let i=0;i<30;i++){c=fbGen(null);if(c.kind==='high')break}return c})();
  if(k==='normal'){for(let i=0;i<30&&cur.kind!=='normal';i++)cur=fbGen(null)}
  const c=cur;st='live';rec=null;enabled=false;t0=0;
  window.L(`${k}: 타격${c.tH.toFixed(2)} 주자${c.ts.toFixed(2)} 속도${c.rv.toFixed(1)} 합계${(c.tF-c.tH).toFixed(2)} ${c.ss?'유격수':'2루수'} 포구${c.tC.toFixed(2)} 놓음${c.tR.toFixed(2)} 공${c.tB.toFixed(2)} 발${c.tF.toFixed(2)} 완성${c.tO.toFixed(2)} 정답${c.truth} 차${c.d} 구속${c.kmh} 1루심(${c.U.x.toFixed(1)},${c.U.z.toFixed(1)})`);
  for(const [lab,t] of [['타격',c.tH+.1],['굴러옴',c.tH*.4],['대시',-.3],['포구',c.tC],['던짐',c.tR],['날아옴',(c.tR+c.tB)/2+.1],['공 도착',c.tB],['발 도착',c.tF],['끝',c.tEnd+.4]]){await at(t);shot(`${k} ${lab} ${t.toFixed(2)}`)}
  window.L(` 버튼 ${!$('bB').disabled} ${$('bB').firstChild.nodeValue}/${$('bS').firstChild.nodeValue}`);
 }
 // 판정, 카드, 판독 영상
 judge('B');await sl(600);await at(99);shot('카드 '+st);window.L('카드: '+$('cRows').innerText.replace(/\n/g,' | ')+' 상태 '+st);
 window.__T=0;await fr();$('bR').click();window.L('판독 시작 '+st);
 for(const r of [.5,1.6,2.6,3.6]){window.__T=r*1000;await fr();await fr();shot('판독 '+r+'s '+st)}
 await at(30);window.L('판독 끝 '+st+' 카드 '+$('card').classList.contains('on'));
 O.width=CW*COLS;O.height=CH*Math.ceil(shots.length/COLS);const o=O.getContext('2d');shots.forEach((c,i)=>o.drawImage(c,(i%COLS)*CW,Math.floor(i/COLS)*CH));
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.8)});
}catch(e){window.L('E '+e.stack)}window.__done=1})();
