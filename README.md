# WonderSpeak IELTS Writing 연습실

| 파일 | 역할 |
|---|---|
| `index.html` | 학생용 사이트 (실전 모드 · 연습 모드 · PDF 저장) |
| `teacher.html` | 선생님 검토실 (AI 초안 수정 · 목표 점수별 문장 비교 · 성적표 이미지 · 카톡 발송 체크) |
| `bank-task1.js` / `bank-task2.js` | 문제 은행 (문제 · 차트 데이터 · 밴드 8 샘플 · 한국어 · 힌트) |
| `charts.js` | 차트 그리기 (두 페이지 공용) |
| `Code.gs` | Google Apps Script 서버 (제출 저장 · Claude 채점) |
| `tools/validate.js` | 문제 은행 검사 (`node tools/validate.js`) |

## 1단계: 서버 만들기 (오픽 모의고사와 같은 방식)
1. Google Drive에서 새 스프레드시트를 만들어요. 이름은 `IELTS Writing 제출목록`으로 하면 돼요.
2. **확장 프로그램 → Apps Script**를 눌러요. `Code.gs` 내용을 전부 지우고 이 저장소의 `Code.gs`를 붙여 넣은 뒤 저장해요.
3. 왼쪽 **⚙ 프로젝트 설정 → 스크립트 속성**에 아래 값을 추가해요.
   - `ANTHROPIC_API_KEY`: 오픽 모의고사에 쓰던 키를 그대로 넣어도 돼요
   - `TEACHER_CODE`: 검토실 비밀번호
   - `ACCESS_CODE` (선택): 수강생 코드
4. 편집기에서 함수 `testAI`를 골라 **실행**해요. 권한 허용 후 실행 로그에 JSON 채점 결과가 나오면 연결 성공이에요.
5. **배포 → 새 배포 → 유형: 웹 앱**, 실행 사용자 **나**, 액세스 **모든 사용자**로 배포하고 웹 앱 URL을 복사해요.

## 2단계: 사이트와 서버 연결
- `index.html`: `SCRIPT_URL: "",`에 웹 앱 URL을 넣어요. `ACCESS_CODE`를 설정했다면 `ASK_CODE: true`로 바꿔요.
- `teacher.html`: `SCRIPT_URL: "",`에 같은 URL을 넣어요.

> 서버를 연결하지 않아도 연습 모드, 실전 모드 쓰기, PDF 저장은 모두 동작해요. 제출과 AI 예상 밴드만 빠져요.

## 3단계: GitHub Pages에 올리기
`josollin/ielts-writing` 저장소에 파일을 모두 올리고 **Settings → Pages → Branch: main / root**로 켜면
학생용 주소는 `https://josollin.github.io/ielts-writing/`, 검토실은 `.../teacher.html`이 돼요.

## 운영 메모
- **Code.gs를 고쳤을 때:** 배포 → 배포 관리 → ✏️ → 버전: 새 버전 → 배포 (URL 유지)
- **채점이 느리거나 실패할 때:** 스크립트 속성 `MODEL` = `claude-haiku-5-5`
- **문제 추가:** `bank-task1.js` / `bank-task2.js` 맨 아래에 같은 형식으로 추가하고 `node tools/validate.js`로 확인해요.
  Task 2 주제는 education · technology · environment · health · work · government · crime · society · culture · media · transport · sport 중에서 쓸 수 있어요. 새 주제는 문제가 생기는 순간 사이트에 자동으로 나타나요.
- **연습 모드 정답 판정:** 대소문자·문장부호·영국식/미국식 철자·`%`/`per cent`·숫자 쉼표 차이는 같은 답으로 봐요. 단어가 하나라도 다르면 다음 문장으로 넘어가지 않아요.
