// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)의 firebaseConfig 값을 붙여 넣으세요.
// 비워 두면(null) 로그인 없이 체험 모드로만 동작합니다.
window.FB_CONFIG = null;
/* 예)
window.FB_CONFIG = {
  apiKey: "AIza...",
  authDomain: "my-school-grad.firebaseapp.com",
  projectId: "my-school-grad",
  appId: "1:123:web:abc"
};
*/
// 아이디 뒤에 붙는 가상 도메인. 아이디 'kim' → kim@school.local 로 로그인합니다.
window.FB_ID_DOMAIN = "school.local";
