# Gon_yeon의 포트폴리오

HTML, CSS, JavaScript로 만든 반응형 자기소개 페이지입니다. 첫 화면에서 모니터를 눌러 표정을 그려 보세요. ‘화면에 적용’을 누르면 직접 그린 얼굴로 바뀝니다.

### 실행하기

**GitHub Pages** · https://diafao7394-stack.github.io/Codyssey_portfolio_page/

1. VS Code에서 portfolio.code-workspace를 열고 추천 확장인 Live Server를 설치합니다.
2. index.html을 우클릭해 **Open with Live Server**를 선택합니다. 127.0.0.1:5500에서 열리고, 파일을 저장할 때마다 화면이 갱신됩니다.

### 보너스 과제 수행 여부

| 과제 | 4개 중 3개 구현 |
| --- | --- |
| 1. 프로젝트 필터링 | 구현 |
| 2. 타이핑 효과 | 구현 |
| 3. 폼 실제 전송 | 미구현 · 입력값만 검사 |
| 4. 시스템 다크 모드 감지 | 구현 |

### 4. 기능 요구 사항

#### 1. 프로젝트 기본 구성

index.html에서 css/style.css와 아래 세 파일을 불러옵니다. 로고와 컴퓨터, 프로필 그림은 images/에 모았습니다.

- **js/main.js** — 메뉴, 스크롤, 테마, 타이핑, 문의 폼
- **js/projects.js** — GitHub 저장소 조회, 카드 표시, 언어 필터
- **js/pixels.js** — 픽셀 그림판과 모니터에 표정 그리기

#### 2. HTML 구조와 시맨틱 태그

header의 nav에서 main 안의 다섯 section으로 이동합니다. 메뉴 링크와 각 section의 id를 맞췄습니다.

- **홈**은 인사말과 ‘프로젝트 보기’ 버튼, **소개**는 프로필 이미지와 자기소개로 구성했습니다.
- **기술**에는 HTML, CSS, JavaScript, Git을 목록으로 넣었습니다. **프로젝트**에서는 저장소마다 article로 카드 한 장을 만듭니다.
- **연락하기**에는 문의 폼을, footer에는 저작권과 GitHub 링크를 넣었습니다.

세 이미지에 각각 alt 설명을 달았습니다. 폼에서는 label의 for와 입력란의 id를 맞춰 ‘이메일’ 글자를 눌러도 해당 칸에 커서가 놓입니다.

#### 3. CSS 스타일링과 반응형 배치

css/style.css는 모바일 퍼스트로 작성했습니다. :root에 색상, 글꼴, 간격을 정의하고 [data-theme="dark"]에서 색상을 바꿉니다.

- **모바일**에서는 메뉴를 접고 인사말 아래에 모니터를 놓았습니다.
- **768px부터** Flexbox로 왼쪽에 로고, 오른쪽에 메뉴를 놓습니다. 인사말과 모니터도 나란히 보입니다.
- **1024px부터** 이름과 이메일을 한 줄에 놓고 메시지 칸은 두 열에 걸쳐 둡니다.

카드는 Grid의 auto-fit과 minmax로 열 수를 조절하고 box-shadow로 그림자를 줬습니다. 버튼과 카드의 hover 효과에는 0.18초의 transition을 적용했습니다.

<details>
<summary>모바일 메뉴와 태블릿 화면 보기</summary>

| 모바일 | 메뉴를 열었을 때 | 태블릿 |
| --- | --- | --- |
| ![인사말 아래에 모니터가 있는 모바일 화면](screenshots/mobile.png) | ![햄버거 버튼으로 펼친 다섯 개 메뉴](screenshots/mobile-menu.png) | ![가로 메뉴와 두 열로 바뀐 첫 화면](screenshots/tablet.png) |

</details>

#### 4. JavaScript와 DOM 이벤트

세 스크립트 모두 defer로 연결하고 변수는 const와 let만 썼습니다.

- js/main.js에서 querySelector와 querySelectorAll로 요소를 찾아 addEventListener로 click, scroll, input, submit 이벤트를 연결합니다.
- classList의 toggle과 remove로 메뉴를 열고 닫습니다. 화면에 들어온 요소에는 add로 visible 클래스를 붙입니다.
- js/projects.js에서 innerHTML로 카드를 교체하고 textContent로 개수를 바꿉니다.

#### 5. 인터랙션

| 동작 | 화면 변화 |
| --- | --- |
| 햄버거 버튼 클릭 | classList.toggle('active')로 메뉴를 열고 닫습니다. Esc로도 닫힙니다. |
| 메뉴에서 항목 선택 | 해당 제목까지 부드럽게 이동합니다. |
| 300px 이상 스크롤 | 오른쪽 아래에 ↑ 버튼이 나타납니다. 누르면 맨 위로 이동합니다. |
| 60px 이상 스크롤 | 상단 메뉴의 배경색이 바뀝니다. |
| 해·달 버튼 클릭 | 테마가 바뀌고 localStorage에 저장돼 새로고침해도 유지됩니다. |
| 요소가 20% 이상 보일 때 | 아래에서 위로 살짝 올라옵니다. IntersectionObserver의 threshold는 0.2입니다. |

#### 6. 문의 폼과 입력 검사

이름, 이메일, 메시지는 모두 필수입니다. 이메일에 hello&#64;만 쓰면 칸 아래에 형식 안내가 뜨고, hello&#64;example.com으로 고치면 바로 사라집니다.

‘입력 확인하기’를 누르면 event.preventDefault()로 전송을 막고 세 칸을 검사합니다. 잘못 입력한 첫 칸으로 커서가 이동하고, 모두 맞으면 ‘입력 확인 완료! 실제로 전송된 내용은 없어요.’가 뜹니다.

<details>
<summary>이메일을 고치기 전과 입력 확인을 마친 화면 비교</summary>

| 이메일 형식 오류 | 수정 후 입력 확인 |
| --- | --- |
| ![이메일 칸에 hello@만 입력해 형식 안내가 뜬 모습](screenshots/form-error.png) | ![주소를 완성한 뒤 입력 확인 완료 문구가 나온 모습](screenshots/form-success.png) |

</details>

#### 7. ES6+ 문법과 배열 메서드

js/projects.js에서 저장소 하나가 카드로 바뀌는 과정입니다.

1. 구조분해 할당으로 이름, 설명, 언어를 꺼냅니다. 언어별 버튼은 forEach로 만듭니다.
2. filter에 화살표 함수를 넘겨 선택한 언어의 저장소만 남깁니다.
3. map으로 저장소마다 createCard()를 호출합니다. 템플릿 리터럴로 만든 카드 HTML을 이어 붙여 목록에 넣습니다.

#### 8. GitHub API 연동

js/projects.js의 fetchProjects()에서 fetch와 async/await로 공개 저장소를 불러옵니다. HTTP 상태는 response.ok로 확인하고 연결 실패와 응답 형식 오류는 try/catch로 처리합니다.

요청 주소 · https&#58;//api.github.com/users/diafao7394-stack/repos

- **로딩** · 스피너와 ‘프로젝트를 불러오는 중입니다…’
- **성공** · 언어 버튼, 카드 목록과 개수
- **오류** · ‘프로젝트를 불러올 수 없습니다.’와 실패 원인, ‘다시 시도’ 버튼
- **빈 목록** · ‘표시할 프로젝트가 없습니다.’

#### 9. 상태 관리

| 사용자 동작 | 바뀌는 값 | 화면 변화 |
| --- | --- | --- |
| 달 버튼 클릭 | chosenTheme에 dark 저장 | 어두운 배경과 해 아이콘 |
| 다시 시도 클릭 | projectState.status가 loading으로 변경 | 결과가 올 때까지 스피너 표시 |
| 이메일을 올바르게 수정 | errors.email이 빈 문자열로 변경 | 입력란 아래 오류 문구 삭제 |
| Python 선택 | projectState.language에 Python 저장 | 선택 표시, 카드와 개수 갱신 |

#### 10. GitHub Pages 배포

main 브랜치의 최상위 폴더를 배포했습니다. 실제 배포 주소에서 화면 너비를 320px부터 1440px까지 바꿔 가며 배치와 메뉴를 확인했습니다. 스크롤, 새로고침 후 테마 유지, 저장소 조회와 폼 검사도 테스트했습니다.

![프로젝트 보기 버튼과 픽셀 모니터가 나란히 있는 데스크톱 첫 화면](screenshots/desktop.png)

### 5. 보너스 과제 구현

#### 1. 프로젝트 필터링

js/projects.js에서 처음 받은 목록은 projectState.repos에 두고, 버튼을 누르면 language만 바꿉니다. renderProjects()가 해당 언어의 카드와 개수를 다시 표시합니다. ‘전체’로 돌아갈 때도 추가 요청이 없습니다.

<details>
<summary>전체 4개와 Python 2개 비교</summary>

| 전체 | Python |
| --- | --- |
| ![공개 저장소 네 개](screenshots/projects.png) | ![Python으로 만든 저장소 두 개](screenshots/filtered.png) |

</details>

#### 2. 타이핑 효과

js/main.js의 typeName()에서 Gon_yeon이 들어갈 자리를 먼저 잡고 80ms마다 한 글자씩 보여 줍니다. 덕분에 뒤의 ‘입니다’가 옆으로 밀리지 않습니다. 동작 줄이기를 켰거나 창 높이가 390px 이하면 이름 전체가 한 번에 보입니다.

#### 4. 시스템 다크 모드 감지

js/main.js에서 matchMedia로 prefers-color-scheme을 읽습니다. 처음에는 기기의 테마를 따라가다가 해·달 버튼을 누른 뒤부터는 직접 고른 값을 우선합니다. 새로고침할 때도 gon-portfolio-theme에 저장된 값을 먼저 확인합니다.

---

[구현 노트에서 설계 이유와 동작 확인 방법 보기](IMPLEMENTATION.md)
