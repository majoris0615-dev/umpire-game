// 유니폼 그림 만들기: 그 자리에서 칠한 유니폼(KIT 설정)을 webp로 로그에 남김. 받는 쪽은 tools/bake-kit.mjs
(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<300&&!MD.ok;i++)await sl(200);
  for(const [n,P] of [['bat',BM],['pit',PM],['cat',CM]]){paintKit(P,KIT[n]);window.L('KIT '+n+' '+P.texR.image.toDataURL('image/webp',.9))}
  window.__done=1})();
