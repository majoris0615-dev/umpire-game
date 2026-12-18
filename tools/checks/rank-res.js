// 결과 화면의 기록 올리기 칸(가짜 응답으로 올린 뒤 모습). shot.mjs rank-res 출력.png
(async()=>{try{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);
 for(let i=0;i<60&&st!=='live';i++)await sl(100);await sl(300);
 recs=Array.from({length:10},(_,i)=>({ok:i<7,rt:.8,cat:i<4?'edge':'mid',ty:'직구',kmh:140,truth:'S',call:'S'}));results();await fr();
 const real=window.fetch;window.fetch=(u,o)=>{if(!String(u).startsWith(RK.u))return real(u,o);return Promise.resolve(new Response(JSON.stringify(o&&o.method==='POST'?[{id:1}]:[]),{status:200,headers:{'content-range':String(u).includes('or=')?'0-0/11':'0-0/87'}}))};
 $('nick').value='김심판';$('upBtn').click();await sl(400);
}catch(e){window.L('E '+e.stack)}window.__done=1})();
