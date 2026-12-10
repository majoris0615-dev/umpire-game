// 사용: node tools/decode-img.js [로그파일] [출력.jpg]
// 확인 스크립트가 fetch('/log',{body:'IMG '+canvas.toDataURL(...)})로 보낸 그림을 로그에서 꺼내 파일로 저장 (기본: tools/out/log3.txt → tools/out/shot.jpg)
const fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'out');
const src=process.argv[2]||path.join(OUT,'log3.txt'),dst=process.argv[3]||path.join(OUT,'shot.jpg');
const lines=fs.readFileSync(src,'utf8').split('\n').filter(l=>l.startsWith('IMG '));
if(!lines.length){console.log('그림 없음');process.exit(1)}
fs.writeFileSync(dst,Buffer.from(lines[lines.length-1].split(',')[1],'base64'));console.log('저장',dst);
