// 1루심을 고른 처음 화면 (shot.mjs first-menu 출력.png)
(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 $('home').click();await sl(100);$('qYes').click();await fr();$('roles').querySelector('[data-r="first"]').click();for(let i=0;i<100&&!FB.ok;i++)await sl(100);
 window.__T=1000;await fr();await fr();await sl(300);window.__done=1})();
