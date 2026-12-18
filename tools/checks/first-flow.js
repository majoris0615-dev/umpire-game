// 1루심 모드 한 판 흐름: 메뉴에서 1루심 고르기, 10플레이 판정, 카드, 판독 영상 넘기기, 결과와 기록, 처음 화면, 다시 주심으로 한 공
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[];
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);
 const snap=async lab=>{await fr();await fr();const cv=renderer.domElement,c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const o=c.getContext('2d');o.drawImage(cv,0,0);o.drawImage(g.canvas,0,0);return c};
 // 처음 화면으로 돌아가 1루심 고르기
 $('home').click();await sl(100);$('qYes').click();await fr();
 $('roles').querySelector('[data-r="first"]').click();await sl(50);
 out.push(`메뉴: 난이도 숨김 ${$('diffs').hidden}, 안내 "${$('dHint').textContent}", 최고 ${$('best').textContent||'-'}`);
 for(let i=0;i<100&&!FB.ok;i++)await sl(100);
 $('start').click();for(let i=0;i<50&&st!=='live';i++)await sl(100);
 out.push(`시작: 상태 ${st}, 특이 ${JSON.stringify(FB.spec)}, 버튼 ${$('bB').firstChild.nodeValue}/${$('bS').firstChild.nodeValue}`);
 let errs=0;
 for(let k=1;k<=10;k++){const c=cur;window.__T=(c.tEnd-c.t00+.15)*1000;await fr();await fr();await fr();
   const en=!$('bB').disabled;const call=R()<.5?'B':'S';$(call==='B'?'bB':'bS').click();await sl(520);await fr();
   const ok=st==='card'&&$('card').classList.contains('on')&&!$('bN').hidden;if(!ok)errs++;
   out.push(`${k} ${c.kind} 정답 ${c.truth} 차 ${c.d} 버튼켜짐 ${en} → ${rec.call} ${rec.ok?'정답':'오심'}, 카드 ${ok}`);
   if(k===2){window.__T=0;await fr();$('bR').click();window.__T=500;await fr();t0-=1000;$('wrap').dispatchEvent(new PointerEvent('pointerdown'));await fr();out.push(`  판독 넘기기 → ${st}`)}
   window.__T=0;$('bN').click();await sl(30)}
 out.push(`결과: ${$('res').classList.contains('on')} ${$('resBox').innerText.replace(/\n/g,' | ').slice(0,260)}`);
 out.push('기록 키 ump1_best='+localStorage.getItem('ump1_best'));
 const resC=document.createElement('canvas');
 $('toMenu').click();await fr();out.push(`처음 화면: ${$('menu').classList.contains('on')} 최고 "${$('best').textContent}"`);
 const m1=await snap('menu');
 $('roles').querySelector('[data-r="plate"]').click();$('start').click();await sl(100);window.__T=(WIND+cur.tEnd+.2)*1000;await fr();await fr();
 out.push(`주심으로: 상태 ${st} 공 ${!!cur.pos} 1루 선수 숨김 ${!FB.R.o.visible&&!FB.B.o.visible} 버튼 ${$('bB').firstChild.nodeValue}/${$('bS').firstChild.nodeValue} 켜짐 ${!$('bB').disabled}`);
 window.L(out.join('\n')+`\n카드 실패 ${errs}`);
}catch(e){window.L('E '+e.stack)}window.__done=1})();
