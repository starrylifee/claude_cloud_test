# 졸업식 메시지 상영관

선생님이 학생들의 익명 문구를 넣고 승인한 뒤, 10가지 등장 스타일과 시간을 골라 16:9 전체화면으로 상영하는 웹 화면입니다.

- 로그인하지 않으면 **체험 모드**: 예시 문구 300개, 이 브라우저에만 저장
- 선생님 계정으로 로그인하면 **학교 저장소(Firebase)** 에 저장: 어느 컴퓨터에서든 같은 목록

## 처음 한 번 설정 (관리자)

1. [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트를 만듭니다.
2. **Authentication > 로그인 방법**에서 `이메일/비밀번호`를 사용 설정합니다.
3. **Firestore Database**를 만듭니다(프로덕션 모드).
4. **프로젝트 설정 > 내 앱 > 웹 앱 추가** 후 나오는 `firebaseConfig` 값을 `firebase-config.js`에 붙여 넣습니다.
5. 배포합니다.
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add        # 만든 프로젝트 선택
   firebase deploy           # 화면(Hosting) + 보안 규칙(Firestore) 함께 배포
   ```
   배포가 끝나면 `https://프로젝트ID.web.app` 주소가 나옵니다.

## 선생님 계정 추가

아이디/비밀번호 로그인은 아이디 뒤에 `@school.local`을 붙인 이메일 계정으로 동작합니다. (`firebase-config.js`의 `FB_ID_DOMAIN`으로 바꿀 수 있습니다.)

1. **Authentication > 사용자 > 사용자 추가**: 이메일 `kim@school.local`, 비밀번호 입력
2. **Firestore > 데이터**에서 `teachers` 컬렉션을 만들고 문서 ID를 `kim@school.local`로 추가 (필드는 아무거나, 예: `name: 김선생`)

`teachers`에 등록된 계정만 문구를 읽고 쓸 수 있습니다. 누가 몰래 가입해도 명단에 없으면 아무것도 못 봅니다.

선생님은 화면 오른쪽 위 **선생님 로그인**에서 아이디 `kim`과 비밀번호로 들어가면 됩니다.

## 참고

- 여러 선생님이 동시에 고치면 마지막에 저장한 내용이 남습니다. 문구 승인은 한 분이 마무리하는 걸 권합니다.
- 문구는 학교 전체에서 하나의 목록(`shows/main`)으로 관리됩니다. 문구 수천 개까지 문제없습니다.
- 엑셀(.xlsx) 읽기는 인터넷에서 SheetJS를 받아 오므로 인터넷 연결이 필요합니다.
