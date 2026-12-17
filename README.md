# Gon_yeon의 포트폴리오

첫 화면의 컴퓨터를 누르면 작은 그림판이 열립니다. 웃는 얼굴을 고친 뒤 **화면에 적용**을 눌러 보세요. 창을 그냥 닫으면 원래 얼굴이 남습니다. 편집 중인 그림과 확정한 그림을 따로 두어 두 동작을 구분했습니다.

HTML, CSS, JavaScript만으로 만든 한 페이지 포트폴리오입니다. 자기소개와 기술 목록에 이어 GitHub 공개 저장소를 보여 주고, 마지막에는 입력 오류를 직접 확인할 수 있는 문의 폼을 두었습니다.

![컴퓨터 그림과 인사말이 나란히 배치된 데스크톱 첫 화면](screenshots/desktop.png)

## 실행하기

1. VS Code에서 `portfolio.code-workspace`를 엽니다. 권장 확장인 **Live Server**를 설치합니다.
2. `index.html`을 마우스 오른쪽 버튼으로 누르고 **Open with Live Server**를 선택합니다.
3. 브라우저에서 `http://127.0.0.1:5500/`을 엽니다. GitHub 목록을 불러오려면 인터넷에 연결되어 있어야 합니다.

별도 빌드나 패키지 설치는 필요하지 않습니다. Python 3가 있다면 프로젝트 폴더에서 `python -m http.server 5500 --bind 127.0.0.1`로도 실행할 수 있습니다.

## 저장소와 GitHub Pages

- [Codyssey_portfolio_page 저장소](https://github.com/diafao7394-stack/Codyssey_portfolio_page)
- GitHub Pages를 활성화하면 사용할 주소는 `https://diafao7394-stack.github.io/Codyssey_portfolio_page/`입니다.

저장소의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/ (root)`를 선택하고 저장합니다. 배포가 끝나면 같은 화면에서 사이트 주소를 확인할 수 있습니다. 이미지, 스타일시트, 스크립트는 모두 상대 경로로 연결했습니다.

## 파일과 기술

| 파일 | 담당하는 일 |
| --- | --- |
| `index.html` | 시맨틱 태그로 구성한 첫 화면, 소개, 기술, 프로젝트, 연락하기, 바닥글과 그림판 대화상자 |
| `css/style.css` | CSS 변수, 모바일 우선 미디어 쿼리, Flexbox 메뉴, Grid 카드, 다크 모드와 전환 효과 |
| `js/main.js` | 메뉴, 현재 위치, 테마, 스크롤 애니메이션, 문의 폼 유효성 검사 |
| `js/projects.js` | GitHub REST API 요청, 응답 상태별 화면, 저장소 카드와 언어 필터 |
| `js/pixels.js` | 14열 12행의 픽셀 배열, 마우스·터치·키보드 편집, Canvas 출력 |
| `images/` | 컴퓨터와 프로필 캐릭터, 로고를 그린 SVG |
| `fonts/` | [Pretendard Variable 1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9) 원본과 [SIL OFL 1.1 라이선스](fonts/OFL.txt) |
| `screenshots/` | 데스크톱, 모바일, 다크 모드 등 실제 브라우저 화면 |

## 화면이 바뀌는 과정

| 사용자가 한 일 | 바뀌는 값 | 화면에서 보이는 결과 |
| --- | --- | --- |
| 달 또는 해 버튼 클릭 | `chosenTheme` | `renderTheme()`가 루트의 `data-theme`와 버튼 이름을 변경 |
| 저장소 목록 요청 | `projectState.status` | 로딩 표시, 카드, 오류와 재시도, 빈 목록 중 한 가지 표시 |
| 언어 버튼 클릭 | `projectState.language` | 받은 배열에서 `filter()`로 대상을 고르고 `map()`으로 카드 생성 |
| 폼 입력 또는 확인 | `errors` | 해당 칸의 메시지와 `aria-invalid` 갱신, 제출 시 첫 오류로 이동 |
| 그림판에서 적용 | `draft`를 `picture`로 복사 | `renderFace()`가 모니터를 다시 그림 |

### 화면 크기와 스크롤 기준

- 기본은 모바일 한 열입니다. 768px부터 가로 메뉴와 두 영역으로 된 첫 화면, 1024px부터 넓은 간격과 두 칸짜리 이름·이메일 배치를 사용합니다.
- 프로젝트는 `repeat(auto-fit, minmax(..., 1fr))`로 카드가 들어갈 만큼 열을 만듭니다.
- 세로 스크롤 **60px 이상**에서 헤더 배경이 바뀌고 **300px 이상**에서 맨 위로 버튼이 나타납니다.
- `IntersectionObserver`의 `threshold`는 **0.2**입니다. 관찰 대상이 20% 이상 보이면 한 번만 나타납니다.
- 동작 줄이기를 켜면 타이핑과 등장 효과, 부드러운 스크롤을 생략합니다. 메뉴와 그림판은 Esc로 닫을 수 있습니다.

### GitHub 데이터와 문의 폼

- `GET https://api.github.com/users/diafao7394-stack/repos?type=owner&sort=updated&per_page=100`으로 최근 갱신한 공개 저장소를 최대 100개까지 읽습니다. 필터를 바꿀 때는 추가 요청을 보내지 않습니다.
- 설명이 있으면 GitHub 값을 우선합니다. 소개가 비어 있으면 이 포트폴리오와 기존 저장소 세 곳에 한해 미리 작성한 요약을 표시합니다. 주 언어가 없으면 ‘기타’에 포함합니다. 날짜는 UTC 기준입니다.
- 요청 중에는 로딩 표시가 나옵니다. 성공하고 목록이 비어 있으면 빈 상태를 표시합니다. HTTP 오류와 네트워크 오류, 10초 시간 초과에는 다시 시도할 수 있습니다. 비인증 요청은 일반적으로 IP당 시간당 60회로 제한됩니다. 403 또는 429가 계속되면 잠시 뒤 다시 확인합니다.
- 문의 폼은 필수 항목과 이메일 형식만 검사합니다. **메일을 보내거나 입력 내용을 저장하지 않습니다.** 입력이 올바르면 확인 문구를 띄우고 작성 내용은 그대로 둡니다.
- 최초 테마는 시스템 설정을 따릅니다. 직접 선택한 테마만 `localStorage`의 `gon-portfolio-theme` 키에 저장하며 그림은 새로고침하면 초기화됩니다.
- 공개 저장소 데이터는 텍스트로 처리합니다. 외부 링크는 프로필과 저장소로 연결되며 사이트에 API 토큰을 넣지 않습니다.

## 화면 미리 보기

| 모바일 | 모바일 메뉴 | 태블릿 |
| --- | --- | --- |
| ![한 열로 배치된 모바일 화면](screenshots/mobile.png) | ![햄버거 메뉴를 연 모습](screenshots/mobile-menu.png) | ![태블릿 첫 화면과 소개](screenshots/tablet.png) |

![남색 배경을 적용한 다크 모드](screenshots/dark.png)

![그림판에서 픽셀을 편집하는 모습](screenshots/pixel-editor.png)

![GitHub 공개 저장소와 언어 필터](screenshots/projects.png)
