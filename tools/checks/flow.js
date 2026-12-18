// 실제 흐름: 난이도별로 공 몇 개를 던지고 판정, 카드와 다음 공으로 넘어가는지, 오류 수집
(async()=>{const errs=[];addEventListener('error',e=>errs.push(e.message+' @'+(e.error&&e.error.stack||'').split('\n').slice(0,3).join(' | ')));
 const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];
 try{for(let i=0;i<150&&(!PX.ok||st!=='live');i++)await sl(200);out.push('PX.ok '+PX.ok+' RX.ok '+RX.ok);
 for(const d of ['normal','real']){diff=d;start();
  for(let k=0;k<4;k++){let T=0;const step=async s=>{T+=s;window.__T=T*1000;await fr()};t0=0;window.__T=0;await fr();
   for(let j=0;j<60&&!enabled;j++)await step(.1);
   if(k===0){for(let q=0;q<800;q++){const p=genPitch();if(p.truth==='S'&&p.cat==='in'){cur.truth=p.truth;Object.assign(cur,p);break}}}const call=k===0?'B':k%2?'S':'B';judge(call);
   let bc=false;for(let j=0;j<40&&st!=='card';j++){if(st==='brawl'){bc=true;bcEnd()}await step(.1)}   // 벤치클리어링은 화면을 누른 것처럼 건너뜀(장면 자체는 brawl.js로 확인)
   out.push(`sev ${missSev().toFixed(3)} ${d} ${k} truth ${cur.truth} call ${call} st ${st} card ${$('card').classList.contains('on')} 다음공버튼보임 ${!$('bN').hidden} 판정버튼숨김 ${$('bB').hidden} 체크스윙 ${!!cur.cs} 벤치 ${bc} px ${!!PX.cur} rx ${!!RX.cur}`);
   for(let j=0;j<30;j++)await step(.1);
   next();await step(.05)}}
 }catch(e){out.push('E '+e.stack)}
 out.push('오류 '+errs.length+' '+errs.slice(0,3).join(' || '));window.L(out.join('\n'));window.__done=1})();
