# Gon_yeon의 포트폴리오

HTML, CSS, JavaScript로 만든 한 페이지짜리 자기소개 사이트입니다. 프로젝트 목록은 페이지를 열 때 GitHub에서 읽어 옵니다.

첫 화면에서 모니터를 눌러 [눈을 하트로](screenshots/pixel-editor.png) 바꿔 보세요. 창 뒤의 얼굴은 **화면에 적용**을 눌러야 바뀝니다. 실수로 ‘모두 지우기’를 눌렀다면 Esc로 닫고 다시 열면 됩니다.

![인사말 옆에 픽셀 표정을 그릴 수 있는 컴퓨터가 놓인 첫 화면](screenshots/desktop.png)

[실행하기](#실행하기) · [보너스 과제](#보너스-과제) · [GitHub 응답](#빈-목록과-요청-실패) · [연락하기](#연락하기) · [화면 구성](#화면을-나눈-기준) · [파일별 역할](#파일별-역할)

## 실행하기

VS Code에서 [portfolio.code-workspace](portfolio.code-workspace)를 열고 Live Server로 `index.html`을 실행합니다. Python 3가 있다면 저장소 폴더에서 아래 명령을 실행한 뒤 [로컬 페이지](http://127.0.0.1:5500/)를 열어도 됩니다.

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

[저장소](https://github.com/diafao7394-stack/Codyssey_portfolio_page)의 `main` 브랜치 최상위 폴더를 GitHub Pages로 배포할 경우 주소는 `https://diafao7394-stack.github.io/Codyssey_portfolio_page/`입니다.

## 보너스 과제

| 기능 | 구현 여부 | 화면에서 확인하는 법 |
| --- | --- | --- |
| [프로젝트 필터링](js/projects.js#L93-L104) | 구현 | 프로젝트에서 언어를 고르면 카드와 개수가 함께 바뀝니다. |
| [타이핑 효과](js/main.js#L39-L56) | 구현 | 첫 화면을 새로고침하면 `Gon_yeon`이 한 글자씩 80ms 간격으로 나타납니다. |
| [시스템 다크 모드 감지](js/main.js#L1-L37) | 구현 | 테마를 직접 고르기 전에 기기 설정을 바꾸면 페이지 색과 해·달 아이콘이 바뀝니다. |
| [폼 실제 전송](js/main.js#L188-L202) | 미구현 | ‘입력 확인하기’는 필수 항목과 이메일 형식만 검사합니다. 내용을 저장하거나 메일로 보내지 않습니다. |

## 프로젝트 필터를 바꾸면 GitHub에 다시 요청할까?

Chrome 개발자 도구의 **Network** 탭에서 `repos`를 검색한 뒤 새로고침해 보세요. 목록이 뜨면 Python을 골랐다가 전체로 돌아옵니다. 카드 수는 바뀌지만 요청은 처음 한 건뿐입니다. 아래는 공개 저장소가 네 개였을 때 찍은 화면입니다.

| [전체 4개](screenshots/projects.png) | [Python 2개](screenshots/filtered.png) |
| --- | --- |
| ![전체 저장소 네 개가 두 줄로 배치된 화면](screenshots/projects.png) | ![CodysseyCalculator와 CodysseyQuiz 두 개만 남은 화면](screenshots/filtered.png) |

‘전체’로 돌아갈 때 쓸 원본은 [projectState](js/projects.js#L59-L60)의 `repos`에 남겨 둡니다. 다른 언어를 선택하면 `language`만 바꿉니다. 요청 진행 상황은 `status`, 실패 사유는 `error`에 담습니다.

[setProjectState()](js/projects.js#L109-L113)가 바뀐 값을 합쳐 `renderProjects()`를 호출합니다. 이때 구조분해 할당으로 네 값을 꺼내고, 요청이 성공한 상태라면 [아래 세 줄](js/projects.js#L101-L103)로 목록과 개수를 갱신합니다.

```js
const visible = repos.filter((repo) => language === '전체' || repo.language === language);
projectList.innerHTML = visible.map(createCard).join('');
projectCount.textContent = `${language} 프로젝트 ${visible.length}개`;
```

`filter()`로 언어를 고르고, `map(createCard)`로 각 저장소를 카드로 바꾼 뒤, `join('')`으로 이어 붙여 목록에 넣습니다. 화살표 함수에서 ‘전체’는 모든 저장소를 통과시킵니다. 결과 개수도 같은 배열의 `visible.length`로 표시합니다. 개수를 따로 기억해 두면 카드는 두 장인데 숫자는 4로 남을 수 있기 때문입니다.

### 테마 버튼과 언어 버튼의 차이

테마 버튼은 처음부터 HTML에 있어서 `querySelector`로 찾아 [직접 `addEventListener`를 붙였습니다](js/main.js#L26-L35). 언어 버튼은 GitHub에서 목록을 받아야 만들 수 있습니다.

그래서 버튼이 생기기 전에 [부모 요소인 `.filters`](index.html#L150-L154)에 리스너를 한 번만 붙였습니다. 클릭이 부모까지 올라오면 [closest('button')](js/projects.js#L152-L158)으로 누른 버튼을 찾습니다. 이렇게 이벤트를 위임하면 새 버튼에도 같은 코드가 적용됩니다. 각 버튼의 HTML에 `onclick`을 적어 두면 버튼을 만들 때마다 이벤트 연결도 챙겨야 합니다. 지금은 부모의 리스너 한 곳만 고치면 됩니다.

이미 선택한 언어를 다시 누르면 렌더링을 건너뜁니다. 다른 언어를 골라도 버튼은 교체하지 않고 `aria-pressed`만 바꿉니다. 키보드로 누른 버튼에 초점을 남겨 두기 위해서입니다.

### 빈 목록과 요청 실패

[GitHub API](https://api.github.com/users/diafao7394-stack/repos?type=owner&sort=updated&per_page=100)에서 최근 갱신한 공개 저장소를 최대 100개 가져옵니다. 버튼은 실제 목록의 주 언어로 만들고, 언어가 없으면 ‘기타’로 묶습니다. 소개가 비어 있을 때 쓸 [짧은 설명](js/projects.js#L9-L15)은 저장소 네 개에만 적어 뒀습니다.

| 상태 | 조건 | [화면에 보이는 내용](js/projects.js#L74-L107) |
| --- | --- | --- |
| `loading` | 첫 요청 또는 재시도 직후 | 스피너와 ‘프로젝트를 불러오는 중입니다…’ |
| `success` | 표시할 저장소가 한 개 이상 | 언어 버튼, 카드, 결과 개수 |
| `empty` | 응답은 정상이고 표시할 저장소가 없음 | ‘표시할 프로젝트가 없습니다.’ |
| `error` | HTTP 오류, 연결 실패, 시간 초과, 데이터 형식 오류 | 실패 사유와 ‘다시 시도’ 버튼 |

[fetchProjects()](js/projects.js#L115-L150)에서 HTTP 500과 잘못된 JSON은 처리 경로가 다릅니다.

1. `try` 안에서 `await fetch()`로 응답을 기다립니다. HTTP 500도 응답은 오므로 `response.ok`를 검사해 오류 코드를 표시합니다. 403·429에는 요청 제한 안내를 띄웁니다.
2. 정상 응답이면 `await response.json()`으로 본문을 읽습니다. 빈 배열 `[]`은 `empty`로, 유효한 저장소 목록은 `success`로 넘어갑니다.
3. JSON이 깨졌거나 목록 대신 객체가 오면 `catch`에서 형식 오류를 안내합니다. 연결 실패와 10초 초과로 중단된 요청도 여기서 구분합니다. `finally`에서 타이머를 해제합니다.

<details>
<summary>Chrome에서 빈 화면과 재시도 확인하기</summary>

로컬 페이지에서 목록이 뜬 뒤 개발자 도구를 엽니다.

- **빈 화면**은 Console에서 `setProjectState({ status: 'empty', repos: [] })`를 실행해 확인합니다. 현재 탭의 화면 상태만 바뀝니다. 새로고침하면 실제 목록을 다시 읽습니다.
- **연결 실패**는 Network 탭에서 Offline을 선택한 뒤 새로고침 없이 Console에서 `fetchProjects()`를 실행합니다. 연결을 복구하고 ‘다시 시도’를 누르면 [초점이 프로젝트 제목으로 이동](js/projects.js#L159-L164)하고 ‘전체’부터 다시 불러옵니다.

</details>

## 테마와 메뉴

### 새로고침하면 어떤 테마가 남을까?

1. [처음 열 때](js/main.js#L8-L24) `localStorage`의 `gon-portfolio-theme` 값이 `light`나 `dark`면 그 값을 먼저 씁니다. 유효한 값이 없으면 `prefers-color-scheme`을 따릅니다.
2. [해·달 버튼을 누를 때](js/main.js#L26-L37)만 선택값을 저장합니다. 그전까지는 기기의 테마를 바꿀 때마다 페이지도 따라갑니다.
3. 달을 눌러 [다크 모드](screenshots/dark.png)로 바꾼 뒤 새로고침하면 기기가 밝은 모드여도 어두운 화면이 유지됩니다. 저장이 차단된 경우에는 현재 페이지에서만 선택이 유지됩니다.

### 메뉴를 열고 페이지를 내려 보면

- [햄버거 버튼](js/main.js#L58-L101)을 누르면 [메뉴](screenshots/mobile-menu.png)가 열리고 첫 링크로 초점이 갑니다. 버튼을 다시 누르거나 링크를 고르면 닫힙니다. 메뉴 밖을 클릭하거나 초점이 헤더를 벗어날 때, 창 너비가 768px 경계를 넘을 때도 닫힙니다. Esc로 닫으면 초점이 버튼으로 돌아옵니다.
- [스크롤 위치](js/main.js#L103-L138)가 **60px** 이상이면 헤더 배경이 바뀌고 **300px**부터 맨 위로 버튼이 보입니다. 누르면 상단 로고로 초점이 옮겨가고 페이지 맨 위로 이동합니다.
- [등장 효과](js/main.js#L140-L154)는 요소가 보이는 비율로 결정합니다. `IntersectionObserver`의 `threshold`는 `0.2`입니다. 대상이 20% 이상 보이면 한 번만 실행합니다.

동작 줄이기를 켰거나 창 **높이**가 390px 이하라면 [타이핑](js/main.js#L39-L42)과 [등장 효과](css/style.css#L588-L592)를 생략합니다.

## 연락하기

이메일 칸에 `me@`를 쓴 뒤 `me@example.com`으로 고쳐 보세요. ‘입력 확인하기’를 누르기 전에도 오류가 사라집니다. [세 입력란](index.html#L167-L189) 모두 앞뒤 공백을 빼고 검사합니다.

| 입력란 | 입력 예시 | 칸 아래에 뜨는 문구 |
| --- | --- | --- |
| 이름 | 빈칸 또는 공백만 입력 | 이름 또는 닉네임을 입력해 주세요. |
| 이메일 | 빈칸 | 이메일을 입력해 주세요. |
| 이메일 | `me@`, `me@host` 등 잘못된 형식 | `hello@example.com과 같은 이메일 형식으로 입력해 주세요.` |
| 메시지 | 빈칸 또는 공백만 입력 | 메시지를 입력해 주세요. |

[`input` 이벤트](js/main.js#L167-L191)가 발생하면 수정한 칸만 검사합니다. 같은 오류가 이어지면 화면 낭독기가 같은 말을 반복하지 않도록 문구를 그대로 둡니다. [제출 시](js/main.js#L192-L202)에는 `preventDefault()`로 전송을 막고 세 칸을 모두 검사합니다. 잘못된 첫 칸으로 이동하거나 ‘입력 확인 완료! 실제로 전송된 내용은 없어요.’를 표시합니다.

## 이벤트가 상태와 화면을 바꾸는 순서

```text
Python 선택   → projectState.language 변경 → 선택 표시, 카드, 개수 갱신
달 버튼 클릭  → chosenTheme = 'dark'       → data-theme 변경, 해 아이콘 표시
이메일 수정   → errors.email 변경          → aria-invalid와 #email-error 갱신
화면에 적용   → draft를 picture에 복사     → renderFace()가 모니터를 다시 그림
```

그림판에서 칸을 칠하면 편집본 `draft`만 바뀝니다. [적용 버튼](js/pixels.js#L143-L151)을 눌러야 모니터에 그릴 `picture`에 복사됩니다. 창을 닫았다 [다시 열면](js/pixels.js#L53-L67) 마지막으로 적용한 그림이, 페이지를 새로고침하면 처음 웃는 얼굴이 나오는 이유입니다.

## 화면을 나눈 기준

### 모바일에서 먼저 정한 것

[작은 화면](screenshots/mobile.png)에서는 인사말 아래에 모니터를 놓고 입력란을 한 칸씩 쌓았습니다. [768px부터](css/style.css#L514-L555) 로고 옆에 링크 다섯 개가 들어가서 [가로 메뉴](screenshots/tablet.png)를 펼치고 인사말과 모니터를 나란히 둡니다. [1024px부터](css/style.css#L558-L586)는 이름과 이메일을 한 줄에 놓고 긴 메시지에는 두 칸을 다 씁니다. 섹션 위아래 여백도 64px에서 82px, 100px로 넓혔습니다.

모바일 퍼스트로 작성하면서 좁은 화면에서 읽고 입력할 순서를 HTML에 먼저 정했습니다. 넓은 화면에서는 같은 요소를 CSS로 나란히 놓습니다. 창 크기가 바뀌어도 폼을 새로 만들지 않습니다. 이메일을 적은 채로 창 너비를 1024px에서 1023px로 줄여 보면, 입력한 주소를 그대로 둔 채 이메일 칸이 이름 아래로 내려갑니다.

첫 화면에서는 [그림판의 168개 버튼](js/pixels.js#L53-L67)을 만들지 않습니다. 모니터를 처음 눌렀을 때 한 번만 만들어 두고 다시 씁니다. [소개 사진](index.html#L86-L90)에는 지연 로딩을 지정했습니다.

글꼴은 [Pretendard Variable 1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9)에서 한글 2,350자와 이 페이지에 필요한 글자 등을 추려 `Gon UI`로 이름을 바꿨습니다. WOFF2 파일 크기는 2,057,688바이트에서 471,796바이트로 줄었습니다. [글꼴 라이선스](fonts/OFL.txt)

### 필터는 Flexbox, 카드는 Grid

[메뉴](css/style.css#L514-L532)와 [언어 버튼](css/style.css#L336-L352)은 글자 수만큼 자리를 잡고 한 방향으로 늘어서면 됩니다. Flexbox로 간격을 맞추고, 필터는 자리가 모자라면 다음 줄로 넘깁니다.

[프로젝트 카드](css/style.css#L353-L362)는 아래 줄도 위쪽 카드와 같은 위치에서 시작해야 해서 Grid를 썼습니다. `auto-fit`과 `minmax()`로 열 수를 정하되, [데스크톱에서 전체가 네 개일 때](css/style.css#L580-L582)는 두 장씩 두 줄로 놓습니다. 필터 결과가 한두 장이면 `auto-fill`로 빈 열을 남겨 카드가 화면 끝까지 늘어나지 않게 했습니다.

### 파란색을 두 번 정의한 이유

[CSS 변수](css/style.css#L9-L56) 중 `--blue`와 `--button`은 밝은 테마에서 같은 파랑입니다. 어두운 배경에서는 링크 글씨를 밝게 해야 읽히지만, 흰 글씨가 올라가는 버튼은 바탕이 진해야 읽힙니다. 그래서 다크 모드에서는 두 색을 따로 바꿉니다.

여러 곳에서 같은 용도로 쓰는 값은 `:root`에 모았습니다. 섹션 위아래 여백에는 `--space-lg`, 본문에는 `--font`, 섹션 번호와 영문 소제목에는 고정폭 글꼴 `--mono`를 씁니다. `--header-size`는 [헤더 높이](css/style.css#L151-L152)와 [앵커 이동 여백](css/style.css#L60)에 같이 써서 이동한 제목이 헤더에 가려지지 않게 했습니다.

### 시맨틱 태그

- [`header`와 `nav`](index.html#L21-L48) — 상단 로고와 조작 버튼은 페이지 어디서든 씁니다. 이동 링크를 담은 `nav`는 ‘주 메뉴’라고 이름 붙여 하단 링크와 구분했습니다.
- [`main`](index.html#L20-L51) — 첫 인사부터 연락하기까지가 본문입니다. 키보드로 ‘본문으로 건너뛰기’를 고르면 여기에 도착합니다.
- `section` — 메뉴에서 바로 찾아갈 수 있도록 홈, 소개, 기술, 프로젝트, 연락하기에 각각 제목과 `id`를 뒀습니다.
- [`ul`과 `li`](index.html#L100-L136) — 네 가지 기술은 ‘사용한 기술’이라는 한 목록에 속합니다.
- [`article`](js/projects.js#L39-L57) — 저장소 카드는 하나만 떼어 읽어도 제목과 링크로 어떤 작업인지 알 수 있습니다.
- [`footer`](index.html#L194-L205) — 본문을 다 읽은 뒤 찾을 저작권 정보, GitHub 링크와 돌아가기 링크를 모았습니다.

## 파일별 역할

- [index.html](index.html#L12-L17) — 본문과 입력 폼, 그림판 창, 외부 CSS와 세 개의 `defer` 스크립트 연결
- [css/style.css](css/style.css) — 테마 색, 글꼴, 화면 폭별 배치와 애니메이션
- [js/main.js](js/main.js) — 테마 복원, 타이핑, 메뉴, 스크롤, 문의 폼 검사
- [js/projects.js](js/projects.js) — GitHub 요청과 응답 처리, 언어 필터와 카드 출력
- [js/pixels.js](js/pixels.js) — 마우스·터치·키보드 입력과 캔버스 그리기
- [portfolio.code-workspace](portfolio.code-workspace) — VS Code의 Live Server 주소와 포트 설정
- [images](images) — 컴퓨터, 캐릭터, 로고 SVG
- [fonts](fonts) — 글꼴과 라이선스
- [screenshots](screenshots) — 데스크톱, 태블릿, 모바일과 기능별 화면 캡처
