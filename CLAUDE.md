# 주심 시점 야구 게임

포수 뒤 주심 자리에서 공을 보고 스트라이크와 볼을 판정하는 모바일 웹게임. 한 판 10구.
게임 전체가 `index.html` 하나(Three.js r149 모듈, CDN)이고, 모델과 동작은 `models/`에 있음.

## 작업 방식 (사용자와 정한 것)

- 답변은 항상 한국어.
- 큰 변경은 바로 만들지 말고 방법과 권고안부터 상의. 화면 문구, 퍼즐 같은 공개 콘텐츠도 초안부터.
- **배포(푸시) 전에 매번 물어볼 것.** 한 번 허락은 그 작업에만 해당.
- 사용자는 거의 휴대폰 화면(폭 390px 안팎)으로만 봄. 화면 확인도 휴대폰 크기 기준.
- 확인용으로 브라우저 창(Claude 브라우저 패널)을 열지 말 것. 헤드리스 Edge로만 확인.
- 헤드리스 Edge는 여러 개 띄우지 말고 하나씩. 컴퓨터가 느려진다는 지적이 있었음.
- 끌 때는 도구가 띄운 Edge만(`umpire-edge` 프로필). 사용자가 쓰는 Edge는 건드리지 말 것.
- 화면 문구: 가운뎃점(·) 쓰지 않기, AI 말투 쓰지 않기. 정보는 "항목: 값" 줄로.
- 남이 만든 에셋은 라이선스 지키기. 크레딧은 메뉴 맨 아래 `.credit`에 둠.
- 실제 게임을 베끼지 말 것(이름, 캐릭터, 로고 등). 타자 유니폼도 "~풍" 색만 쓰고 로고와 글자는 넣지 않음.

## 배포

- GitHub `majoris0615-dev/umpire-game`, 브랜치 `main`. 푸시하면 Render 정적 사이트가 자동 배포함.
- 주소: https://umpire-game.onrender.com (흡연장: `/smoke/`)
- 반영 확인은 `curl`로 새 코드 문자열이 올라왔는지 봄(보통 1분 안).
- 커밋 메시지는 한국어로, 마지막 줄에 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## 코드 규칙 (index.html)

- 한 줄에 문장 여러 개를 붙여 쓰는 압축된 스타일. 새 코드도 주변 스타일에 맞출 것.
- 주석은 한국어로, 사람이 읽는 설명만. 날짜는 붙이지 않음.
- **줄 중간에 `//` 주석을 넣지 말 것.** 뒤 코드가 통째로 주석이 됨. 구문 검사로도 안 잡힘. 실제로 판정 뒤 진행이 막힌 적이 있음.
  - 문자열 치환으로 고친 뒤에는 이 패턴으로 확인: `\S\s{2,}// .*;`
  - 미트 경첩 줄(`mHalf.push`가 있는 줄)의 `mHalf.push`는 예전부터 주석에 묻혀 있음. 기본 미트(글러브 모델이 없을 때만 씀)라 그대로 둠.
- 게임 좌표 → three 좌표: `V(x,y,z)=(x,y,-z)`. 홈플레이트가 원점, 투수 쪽이 게임 z+.
- 선수는 Mixamo Lewis(Ch12) 하나를 복제해서 씀. `models/lewis.glb`, 뼈 이름은 접두어를 뗀 `B.Hips` 등, 단위는 cm, 루트 크기 .01×키 비율.
  - 좌타자, 왼손 투수는 x 크기를 -1로 뒤집음. 그래서 어깨선 외적으로 잰 몸 방향도 좌우가 바뀜.
- 동작을 섞을 때: `action.time`을 정하고 `setEffectiveWeight`로 비중을 준 뒤 `mx.update(0)`. 보통 동작은 비중 합이 1이어야 함.
- 반응 동작의 시간은 프레임 함수의 `now`를 쓸 것. `performance.now()`를 쓰면 확인 도구(시간 고정)에서 안 움직임.

## 주요 기능

- **난이도**: 보통, 어려움, 현실.
  - 현실: 헬 모드를 이름만 바꾼 것. 마스크 시야, 흔들림, 경계구 75%, 체크스윙.
  - 최고 기록 키: `ump_best_<난이도>`.
- **체크스윙**(현실만, `CS`, `addCS`)
  - 존 밖 공에만, 한 판 최대 3번.
  - 배트 끝이 홈플레이트 쪽 기준선을 넘으면 스윙(스트라이크). 넘은 각도 m은 ±4~30도.
  - 이 공은 버튼이 노스윙/스윙으로 바뀌고, "판독 영상"(옆 위 카메라, 0.25배속)을 볼 수 있음.
- **타자 반응**(`RX`, `rxStart`): 볼을 스트라이크로 잡았을 때.
  - 4cm 미만: 돌아보며 고개 젓기(weak)
  - 4cm 이상: 돌아서서 항의(strong)
  - 10cm 이상: 한 판에 한 번 배트를 땅에 내려침(slam)
- **투수 반응**(`PX`, `pxStart`): 스트라이크를 볼로 잡았거나, 체크스윙에서 돈 걸 노스윙으로 잡았을 때마다.
  - 투수가 옆으로 돌아 로진백을 주워 땅에 던짐.
  - 그동안 카메라가 투수 쪽으로 당겨지고(타자 반대쪽으로 비켜 봄) 존 표시는 숨김.
- **벤치클리어링**(`BC`, `bcStart`): 한 판에 한 번, 오심 하나가 10cm 이상이거나 4cm 이상 오심이 3번 쌓이면.
  - 당한 팀만 더그아웃(타자 팀 1루 쪽, 수비 팀 3루 쪽)에서 다섯 명이 달려와 주심을 때림. 주심 시점, 만화 글자와 별, 현실 모드는 마스크에 금.
  - 끝나면(또는 화면을 누르면) 판정 카드. 그 공은 타자, 투수 반응 없음. 결과 화면에 "맞은 횟수".
  - 동작은 `models/brawl.json`(`tools/pages/brawl.html`로 만듦). 첫 로딩에 넣지 않고 경기 시작 때 따로 받음. 새 기능 동작도 이렇게 따로 둘 것.
- **1루심 모드**(`role`, `FB`, `fbGen`, `fbFrame`): 처음 화면 위 탭(주심, 1루심)으로 고름. 내야 땅볼 10플레이, 세이프/아웃 판정. 난이도 없음, 기록 키 `ump1_best`.
  - 플레이마다 공 도착(tB), 발 도착(tF), 아웃 완성(tO)을 먼저 정하고 장면을 맞춤. 특이 상황(점프 포구, 발 떨어짐)은 한 판에 1~2번.
  - 동작은 `models/first.json`(`tools/pages/first.html`로 만듦). 1루심을 처음 고를 때 받음. 자세한 건 `docs/1루심_설계.md` 11장.
- **효과음 파일**: `models/catch.wav`(포구, 미트), `models/batdrop.wav`(배트 떨어짐), `models/hit.wav`(1루심 모드 타격). Freesound CC0 녹음을 잘라 줄인 것이고 원본은 git에 넣지 않음. 1루심 콜 `models/call_safe.wav`, `call_out.wav`는 윈도 한국어 음성(Heami)으로 "세입!", "아웃!"을 읽혀 남자 목소리로 낮춘 것(만든 스크립트와 다른 후보는 `tools/out/voice`). 파일을 못 받으면 잡음으로 만든 소리로 대신함.
- **순위**(`RK`, `rkUpload`, `rkShow`): Supabase 프로젝트 `umpire-game`(서울, ID `njcdiemdzkvscpbkxwfp`)의 `scores` 표. 표 만드는 SQL은 `docs/ranking.sql`.
  - 결과 화면에서 닉네임을 넣고 "기록 올리기". 판(`normal`, `hard`, `real`, `first`)마다 순위, 맞힌 비율 높은 순, 같으면 평균 판정 시간 짧은 순.
  - 처음 화면 아래 "순위" 창: 상위 20명, 내 기록이 밖이면 "내 순위" 줄. 내 최고 기록 id는 `localStorage` `ump_rk_<판>`, 닉네임은 `ump_name`.
  - 게임에 들어간 키는 공개용(publishable)뿐. 읽기와 올리기만 되고 고치기, 지우기는 막힘. 지우려면 대시보드 SQL Editor.
  - 무료 프로젝트는 일주일 동안 요청이 없으면 일시 정지됨. 그러면 순위만 "불러오지 못했습니다"가 뜨고 게임은 그대로. 대시보드에서 Restore.
  - 확인: `rank.js`는 실제 서버에 읽기와 거절되는 올리기만 보내고 나머지는 가짜 응답으로. 실제 기록을 남기는 시험은 하지 말 것.
- **이용 통계**(`plLog`): 경기 시작과 끝마다 Supabase `plays` 표에 한 줄(기기 번호는 휴대폰에 저장한 임의 번호 `ump_dev`). localhost에서는 안 보냄(확인 도구가 기록을 남기지 않게).
  - 숨은 페이지 `/stats/`(게임에 링크 없음)가 `play_stats()` 합계 함수만 불러 보여 줌. 원래 기록은 밖에서 못 읽음. SQL은 `docs/stats.sql`.
- **처음 화면(전광판)**: 상자 없이 경기장 위에 제목과 최고 기록, 아래에 난이도 세 칸과 "플레이볼". 규칙과 크레딧(라이선스 표시)은 한 창(`#info`, 하단 "규칙" 버튼). 크레딧은 그 창 맨 아래. 메뉴가 떠 있는 동안 상단 바와 판정 버튼은 숨김.
- **판정 카드**: 휴대폰에서는 타자 반대쪽 옆에 뜸(`#card.cR/.cL`).
- **흡연장** `smoke/index.html`: 친구가 만든 디지털 흡연장.
  - 원본에서 바꾼 건 왼쪽 위 "← 게임" 링크뿐. 메뉴 오른쪽 아래 "흡연하러 가기"(`.smokeGo`)로 들어감.
  - 같이 쓰기 서버(server.py)가 없어 혼자 모드로만 열림.

## models/react.json (반응, 체크스윙 동작)

Mixamo에서 Lewis(With Skin, FBX)로 받은 동작을 `tools/pages/react.html`이 잘라 하나로 묶은 파일.

| 이름 | 원본 FBX | 쓰는 곳 |
|---|---|---|
| look | Looking Behind | 타자 약한 반응 |
| shake | Annoyed Head Shake | 목, 머리만 덧씌움 |
| turn | Right Turn 90 | 타자 강한 반응 |
| argue | Standing Arguing | 타자 강한 반응 |
| slash | Sword And Shield Slash | 배트 내려치기 |
| cs | Baseball Hit 1.0~1.75초 | 체크스윙 |
| toss | Throw Object | 로진백, 키는 하나 걸러 하나 |

- FBX는 용량 때문에 git에 없음(`.gitignore`). 사용자 컴퓨터의 `G:\주심시점\models\`에만 있음. 다른 곳에서 다시 만들려면 Mixamo에서 같은 이름으로 다시 받아야 함.
- 다시 만드는 법:
  1. `node tools/serve-anim.js`를 백그라운드로 띄움.
  2. `node tools/run-page.mjs react.html`을 실행. 결과가 `tools/out/react.json`에 나옴.
  3. 확인한 뒤 `models/react.json`으로 복사.

## 확인 도구 (tools/)

| 파일 | 하는 일 |
|---|---|
| `serve-game.js` | 포트 8768. `/x/이름.html`이 index.html에 `tools/checks/이름.js`를 끼워 보냄. 시간 고정(`window.__T` ms). 로그는 `tools/out/log3.txt` |
| `run-check.mjs 이름` | 휴대폰 크기 헤드리스 Edge로 위 페이지를 열고 `window.__done`까지 기다림. 느리면 `DPR=1` |
| `shot.mjs 이름 출력.png` | 같은 방식으로 열고(`VH=640`이면 주소창 있는 휴대폰 높이, `URL=주소`면 게임 대신 그 페이지), 확인 스크립트가 `window.__done`을 켤 때까지(최대 90초) 기다렸다 화면 전체를 찍음 |
| `serve-anim.js`, `run-page.mjs` | 포트 8765. `tools/pages/`의 동작 분석, 내보내기 페이지용 |
| `decode-img.js` | 확인 스크립트가 로그로 보낸 그림(`IMG data:...`)을 jpg로 꺼냄 |
| `stop-edge.ps1` | 남은 도구용 Edge 끄기. `powershell -ExecutionPolicy Bypass -File tools/stop-edge.ps1` |

확인 스크립트 예 (`tools/checks/`):
- `flow.js`: 판정, 카드, 다음 공까지 실제 흐름. **배포 전에 꼭 돌릴 것.**
- `rosin.js`: 로진백 장면을 시간별 전체 화면으로 찍음
- `checkswing.js`: 체크스윙 멈춘 정도별 주심 화면과 판독 영상
- `menu-a.js`: 처음 화면을 휴대폰 크기로 찍기용(`shot.mjs menu-a 출력.png`)
- `brawl.js`: 벤치클리어링 장면을 시간별로 찍고 끝난 뒤 카드가 나오는지 (타자 팀, 수비 팀)
- `first-flow.js`: 1루심 한 판 흐름(메뉴 탭, 10플레이, 카드, 판독 넘기기, 결과, 기록, 주심으로 돌아가기). `first-shot.js`, `first-close.js`, `first-top.js`: 1루심 장면 찍기. `first-menu.js`, `first-res.js`: `shot.mjs`로 처음 화면, 결과 이미지
- `rank.js`, `rank-res.js`: 순위 창과 결과 화면 기록 올리기 (`shot.mjs`로 찍음)
- `bake-kit.js`: 유니폼 그림 만들기. 유니폼 색이나 번호(`KIT`)를 바꾸면 이걸 돌린 뒤 `node tools/bake-kit.mjs`로 `models/kit_*.webp`를 다시 만들 것. 게임은 이 그림을 그대로 씀(접속마다 칠하면 몇 초 걸려서)

확인 스크립트 작성 요령:
- 모듈 안 변수(`cur`, `st`, `PX`, `RX`, `CS`, `genPitch`, `judge`, `next`…)를 바로 쓸 수 있음.
- 결과는 `window.L(글)`로 남기고, 끝나면 `window.__done=1`.
- 반응 동작은 `performance.now()=0` 기준으로 시작함. 그래서 시각을 정해 찍으려면 `PX.cur.t0`, `RX.cur.t0`를 그 시각(ms)으로 맞출 것.

## 남은 계획, 보류

- **1루심 모드 남은 것:** 오심 반응(1루수 항의, 주자 헬멧 던지기), 발 떨어짐을 진짜 동작으로 바꾸기.

- 투수 약한/강한 반응: Mixamo에서 Disappointed, Angry Gesture 같은 동작을 받으면 로진백과 섞기.
- 흡연장 같이 쓰기 서버: Render 정적 사이트에서는 못 돌림. 사용자 결정 대기.
  - A안(권장): 같은 저장소에 Node 서버를 넣고 흡연장만 Render 웹 서비스로 따로 띄움.
  - B안: 게임까지 웹 서비스로 옮김. 무료는 잠들어서 첫 접속이 30~50초 걸림.
  - 서버 API는 `smoke/index.html`의 `/api/sync`, `/api/sigh`, `/api/call`, `/api/bye` 호출을 보고 맞춤.
- 보류: 파울팁이 주심 마스크에 맞기, 몸에 맞는 공.
