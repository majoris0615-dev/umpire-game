// 규칙 창이 스크롤 없이 한 화면에 들어오는지(넘치면 몇 px). shot.mjs info-fit 출력.png
(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<150&&!MD.ok;i++)await sl(200);for(let i=0;i<60&&st!=='live';i++)await sl(100);
 $('home').click();await sl(100);$('qYes').click();await sl(100);$('openRule').click();await sl(300);const b=$('info').querySelector('.box');window.L(`화면 ${innerWidth}x${innerHeight} 창 ${b.clientHeight} 내용 ${b.scrollHeight} 넘침 ${b.scrollHeight-b.clientHeight}`);window.__done=1})();
