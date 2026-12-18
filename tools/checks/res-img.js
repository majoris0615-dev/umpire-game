// 결과 창에서 결과 이미지 저장을 누르면 이미지 창이 위로 뜨는지
(async()=>{try{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);for(let i=0;i<60&&st!=='live';i++)await sl(100);await sl(300);
 recs=Array.from({length:10},(_,i)=>({ok:i<7,rt:.8,cat:'edge',ty:'직구',kmh:140,truth:'S',call:'S'}));results();await fr();$('saveImg').click();await sl(800);
 const top=document.elementFromPoint(innerWidth/2,innerHeight/2);window.L('가운데 맨 위 요소가 이미지 창 안: '+!!top.closest('#imgOv'));
}catch(e){window.L('E '+e.stack)}window.__done=1})();
