// 1루심 한 판 결과 이미지 (shot.mjs first-res 출력.png)
(async()=>{try{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 $('home').click();await sl(100);$('qYes').click();await fr();$('roles').querySelector('[data-r="first"]').click();for(let i=0;i<100&&!FB.ok;i++)await sl(100);
 $('start').click();for(let i=0;i<50&&st!=='live';i++)await sl(100);
 for(let k=1;k<=10;k++){window.__T=(cur.tEnd-cur.t00+.15)*1000;await fr();await fr();await fr();$(R()<.7?(cur.truth==='S'?'bB':'bS'):(cur.truth==='S'?'bS':'bB')).click();await sl(520);window.__T=0;$('bN').click();await sl(30)}
 $("saveImg").click();await sl(500);}catch(e){window.L("E "+e.stack)}window.__done=1})();
