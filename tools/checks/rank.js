// 순위: 실제 서버에는 읽기와 거절되는 올리기(맞힌 비율 101)만 보내 기록을 남기지 않음. 화면은 가짜 응답으로 확인
(async()=>{try{const sl=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>r())),out=[];
 for(let i=0;i<150&&!MD.ok;i++)await sl(200);
 out.push('실제 순위 계산(보통 90%, 0.8초): '+JSON.stringify(await rkRank('normal',90,.8)));
 out.push('실제 순위 계산(판정 시간 없음): '+JSON.stringify(await rkRank('first',50,null)));
 // 한 판 끝내고 결과 화면
 recs=Array.from({length:10},(_,i)=>({ok:i<7,rt:.8,cat:i<4?'edge':'mid',ty:'직구',kmh:140,truth:'S',call:'S'}));results();await fr();
 out.push('결과 화면 '+$('res').classList.contains('on')+' 입력칸 '+!!$('nick'));
 $('nick').value='';$('upBtn').click();out.push('빈 닉네임: '+$('upMsg').textContent);
 $('nick').value='씨발놈';$('upBtn').click();out.push('금지어: '+$('upMsg').textContent);
 $('nick').value='시험';rkUpload({board:'normal',acc:101,ok:10,rt:1});await sl(2500);out.push('실제 서버 거절: '+$('upMsg').textContent+' 버튼 다시 켜짐 '+!$('upBtn').disabled);
 // 가짜 응답
 const real=window.fetch;window.fetch=(u,o)=>{const s=String(u);if(!s.startsWith(RK.u))return real(u,o);
   const H=(b,cr)=>new Response(JSON.stringify(b),{status:200,headers:{'content-type':'application/json','content-range':cr||'0-0/0'}});
   if(o&&o.method==='POST')return Promise.resolve(H([{id:999}]));
   if(s.includes('count')||(o&&o.headers&&o.headers.Prefer==='count=exact'))return Promise.resolve(H([],s.includes('or=')?'0-0/33':'0-0/87'));
   return Promise.resolve(H(Array.from({length:20},(_,i)=>({id:i+1,name:['김심판','<b>해킹</b>','아주아주긴닉네임열자','홈런왕'][i%4],acc:100-i*3,rt:i%5?0.5+i*.07:null}))))};
 $('nick').value='테스트';$('upBtn').disabled=false;$('upBtn').click();await sl(300);out.push('가짜 올리기: '+$('upMsg').textContent+' 버튼 '+$('upBtn').textContent+' 저장된 닉네임 '+localStorage.getItem('ump_name')+' 내 기록 '+localStorage.getItem('ump_rk_normal'));
 window.__shot1=1;await sl(200);
 $('toMenu').click();await fr();$('openRank').click();await sl(400);
 out.push('순위 창 '+$('rank').classList.contains('on')+' 탭 '+$('rkTabs').querySelector('.on').dataset.b+' 줄 '+$('rkList').children.length+' 마지막 "'+$('rkList').lastElementChild.innerText.replace(/\n/g,' ')+'" 해킹 글자 그대로 '+$('rkList').innerHTML.includes('&#60;b&#62;'));
 window.L(out.join('\n'));
}catch(e){window.L('E '+e.stack)}window.__done=1})();
