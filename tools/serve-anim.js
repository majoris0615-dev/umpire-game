// 동작 분석, 내보내기용 로컬 서버 (포트 8765)
// /이름.html → tools/pages/이름.html, /models/파일 → models/파일(FBX 포함)
// 페이지가 POST /log 로 보낸 글은 tools/out/log.txt 에 덧붙이고, 그 밖의 POST(/react.json 등)는 tools/out/ 에 파일로 저장
const http=require('http'),fs=require('fs'),path=require('path');
const MODELS=path.join(__dirname,'..','models'),PAGES=path.join(__dirname,'pages'),OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
http.createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0]);
  if(q.method==='POST'){const b=[];q.on('data',c=>b.push(c));q.on('end',()=>{const buf=Buffer.concat(b);
    if(u==='/log')fs.appendFileSync(path.join(OUT,'log.txt'),buf.toString()+'\n');else fs.writeFileSync(path.join(OUT,path.basename(u)),buf);
    r.writeHead(200,{'Access-Control-Allow-Origin':'*'});r.end('ok')});return}
  const f=u.startsWith('/models/')?path.join(MODELS,path.basename(u)):path.join(PAGES,path.basename(u)||'react.html');
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(d)});
}).listen(8765,()=>console.log('listening 8765'));
