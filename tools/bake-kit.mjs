// tools/out/log3.txt의 'KIT 이름 data:...' 줄을 models/kit_이름.webp로 저장 (bake-kit 확인 스크립트를 돌린 뒤 실행)
import fs from 'fs';
for(const l of fs.readFileSync('tools/out/log3.txt','utf8').split('\n')){const m=l.match(/^KIT (\w+) data:image\/webp;base64,(.+)$/);if(!m)continue;
  const b=Buffer.from(m[2].trim(),'base64');fs.writeFileSync(`models/kit_${m[1]}.webp`,b);console.log(`models/kit_${m[1]}.webp ${(b.length/1024|0)}KB`)}
