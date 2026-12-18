// 결과 창 한 화면 확인, 1루심 (res-fit.js와 같고 1루심만)
(async()=>{try{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);for(let i=0;i<60&&st!=='live';i++)await sl(100);await sl(300);
 const fb=true;const tys=['직구','슬라이더','커브','체인지업'];
 if(fb){role='first';recs=Array.from({length:10},(_,i)=>({fb:true,ok:i<6,rt:.7,d:i<5?.03:.08,kind:i<3?'jump':'normal',truth:'O',call:'O'}))}
 else{diff='real';BC.hits=5;recs=Array.from({length:10},(_,i)=>({ok:i<7,rt:.8,cat:i<4?'edge':'mid',ty:tys[i%4],kmh:140+i,truth:'S',call:'S',cs:i<2}))}
 results();await fr();await sl(200);const b=$('resBox');window.L(`${fb?'1루심':'주심'} 화면 ${innerWidth}x${innerHeight} 창 ${b.clientHeight} 내용 ${b.scrollHeight} 넘침 ${b.scrollHeight-b.clientHeight}`);
}catch(e){window.L('E '+e.stack)}window.__done=1})();
