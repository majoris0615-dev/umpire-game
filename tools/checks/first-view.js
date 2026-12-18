// 1루심 자리에서 보이는 경기장: 내야수(유격수) 쪽, 1루 베이스 쪽, 그리고 원래 주심 화면 (window.__cam 으로 카메라 바꿔 그림)
(async()=>{try{const fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),sl=ms=>new Promise(r=>setTimeout(r,ms));
 for(let i=0;i<150&&st!=='live';i++)await sl(200);await fr();
 const cv=renderer.domElement,CW=260,CH=Math.round(CW*cv.height/cv.width),O=document.createElement('canvas');O.width=CW*3;O.height=CH;const o=O.getContext('2d');let n=0;
 const c=new T3.PerspectiveCamera(50,cv.width/cv.height,.05,1500);
 const shot=async(lab,cam)=>{window.__cam=cam;await fr();await fr();o.drawImage(cv,n*CW,0,CW,CH);o.fillStyle='#ff0';o.font='bold 12px sans-serif';o.fillText(lab,n*CW+4,14);n++};
 const U=[21.8,1.3,24.9];   // 1루심: 1루(19.4,19.4)에서 송구와 직각으로 6m, 페어 지역
 c.position.copy(V(...U));c.lookAt(V(-9,.8,32));await shot('유격수 쪽',c);
 c.position.copy(V(...U));c.lookAt(V(19.4,.3,19.4));await shot('1루 베이스 쪽',c);
 window.__cam=null;await fr();await fr();o.drawImage(cv,n*CW,0,CW,CH);o.fillStyle='#ff0';o.fillText('주심',n*CW+4,14);
 await fetch('/log',{method:'POST',body:'IMG '+O.toDataURL('image/jpeg',.85)});window.L('ok');
}catch(e){window.L('E '+e.stack)}window.__done=1})();
