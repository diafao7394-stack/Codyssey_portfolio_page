# Gon_yeon의 포트폴리오

HTML, CSS, JavaScript로 만든 한 페이지짜리 자기소개 사이트입니다. 첫 화면의 모니터를 누르면 작은 그림판이 열립니다. 눈을 하트 모양으로 바꾸다가 마음에 들지 않으면 그냥 창을 닫으세요. **화면에 적용**을 누르기 전까지는 원래 표정이 남습니다.

![포트폴리오 첫 화면. 인사말 옆에 픽셀 표정을 그릴 수 있는 컴퓨터가 있습니다.](screenshots/desktop.png)

## 보너스 과제 4개 중 3개 구현

| 항목 | 구현 여부 | 화면에서 확인하는 법 | 코드 |
| --- | --- | --- | --- |
| 프로젝트 필터링 | 구현 | **프로젝트**에서 Python을 누르면 해당 카드와 개수만 보입니다. 전체를 누르면 원래 목록으로 돌아옵니다. | [버튼 클릭](js/projects.js#L152-L158) · [카드 선별과 출력](js/projects.js#L93-L104) |
| 타이핑 효과 | 구현 | 첫 화면을 새로고침하면 이름이 `G`부터 `Gon_yeon`까지 한 글자씩 나타납니다. | [이름 위치](index.html#L56) · [typeName](js/main.js#L39-L56) |
| 시스템 다크 모드 감지 | 구현 | 새 시크릿 창에서 테마 버튼을 누르기 전에 기기의 화면 모드를 바꿔 보세요. 페이지 색과 오른쪽 위 해·달 아이콘이 함께 바뀝니다. | [시스템 감지와 저장](js/main.js#L1-L37) · [테마 색상](css/style.css#L9-L56) |
| 폼 실제 전송 | **미구현** | **연락하기**의 ‘입력 확인하기’는 필수 항목과 이메일 형식만 검사합니다. 메일 발송이나 입력 내용 저장은 하지 않습니다. | [입력란](index.html#L167-L189) · [검사와 제출 처리](js/main.js#L167-L202) |

타이핑은 글자마다 자리를 먼저 잡고 80ms 간격으로 보여 줍니다. 그래서 이름 뒤의 ‘입니다’는 움직이지 않습니다. 기기에서 동작 줄이기를 켰거나 화면 높이가 390px 이하면 처음부터 이름 전체가 보입니다.

테마를 직접 고른 적이 있다면 시스템 설정을 바꿔도 화면이 그대로입니다. **저장**은 해·달 버튼을 눌렀을 때만 합니다. **복원**은 페이지를 열 때 `localStorage`의 `gon-portfolio-theme` 값을 읽어서 합니다. 저장값이 없거나 유효하지 않으면 `prefers-color-scheme`을 따릅니다.

## 실행하기

VS Code에서 [portfolio.code-workspace](portfolio.code-workspace)를 열고 Live Server로 `index.html`을 실행합니다. Python 3가 설치돼 있다면 저장소 폴더에서 아래 명령으로도 열 수 있습니다.

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

[로컬 화면 열기](http://127.0.0.1:5500/) · [GitHub 저장소](https://github.com/diafao7394-stack/Codyssey_portfolio_page)

GitHub Pages에서 `main`의 `/ (root)`를 배포하면 주소는 `https://diafao7394-stack.github.io/Codyssey_portfolio_page/`입니다.

<details>
<summary>수정할 파일 찾기</summary>

- [index.html](index.html)에 본문과 메뉴, 문의 폼, 그림판 창이 있습니다. 세 스크립트에는 `defer`를 붙여 브라우저가 HTML을 다 읽은 뒤 실행하게 했습니다.
- [css/style.css](css/style.css)에서 글꼴과 테마 색, 화면 폭에 따른 배치를 바꿉니다.
- [js/main.js](js/main.js)는 테마, 타이핑, 메뉴, 스크롤과 폼 검사를 담당합니다.
- [js/projects.js](js/projects.js)는 GitHub에 저장소를 요청하고 필터와 카드를 그립니다.
- [js/pixels.js](js/pixels.js)에서 그림판의 색과 편집 동작, 모니터 출력을 관리합니다.
- [images](images)에는 로고와 컴퓨터 그림, [fonts](fonts)에는 글꼴과 라이선스, [screenshots](screenshots)에는 아래 화면 캡처를 두었습니다.

</details>

## Python을 누르면 카드가 두 장만 남는 과정

캡처할 때는 [전체 저장소가 4개](screenshots/projects.png)였고 그중 2개의 주 언어가 Python이었습니다. 실제 목록과 버튼은 GitHub 응답에 따라 달라집니다.

![Python 버튼을 선택하면 CodysseyCalculator와 CodysseyQuiz만 남고 오른쪽에는 Python 프로젝트 2개가 표시됩니다.](screenshots/filtered.png)

필터를 만들 때 가장 신경 쓴 건 ‘전체’로 돌아가는 동작입니다. Python 카드 두 장으로 원본 배열을 덮어쓰면 나머지 두 장을 복구하려고 GitHub에 다시 요청해야 합니다. 그래서 [projectState](js/projects.js#L59-L60)에는 전체 목록 `repos`, 선택한 `language`, 요청 상태 `status`, 오류 문구 `error`만 둡니다. 이렇게 상태를 한곳에 모으면 카드가 두 장인데 개수는 네 개로 남는 실수를 피할 수 있습니다.

1. `querySelector('.filters')`로 버튼을 담을 영역을 찾고, 여기에 `addEventListener`로 클릭을 한 번 연결합니다. 버튼은 API 응답이 온 뒤에 생깁니다. 부모에서 클릭을 받으면 나중에 만든 버튼도 동작합니다. HTML에 `onclick`을 하나씩 넣는 방식보다 클릭 동작을 수정할 곳이 한 군데로 줄어듭니다.
2. 클릭한 버튼의 `data-language`를 읽어 [setProjectState](js/projects.js#L109-L113)에 넘깁니다. 기존 값에서 언어만 바꾸고 `renderProjects()`를 호출합니다. 여기서 다시 그려야 선택 표시, 카드, 숫자가 함께 바뀝니다.
3. `renderProjects()`는 구조분해 할당으로 상태에서 필요한 값을 꺼냅니다. `filter()`에 넘긴 화살표 함수가 선택한 언어와 일치하는 저장소를 고릅니다. `visible.map(createCard).join('')`으로 카드 HTML을 이어 붙여 `.project-list`에 넣고, 같은 `visible.length`로 `#project-count`를 갱신합니다.

언어 버튼 자체는 새 목록을 받았을 때만 만듭니다. 필터를 누를 때마다 버튼까지 교체하면 키보드로 선택한 위치를 잃기 때문에, 기존 버튼은 `aria-pressed`만 바꿉니다.

### GitHub 응답을 기다리는 동안

[js/projects.js의 fetchProjects](js/projects.js#L115-L150)가 [공개 저장소 API](https://api.github.com/users/diafao7394-stack/repos?type=owner&sort=updated&per_page=100)에서 최근에 갱신한 저장소를 최대 100개 가져옵니다. 소개가 비어 있으면 [미리 적어 둔 설명](js/projects.js#L9-L15)을 사용하고, 주 언어가 없으면 ‘기타’로 묶습니다.

- `loading`으로 시작해 스피너를 띄웁니다. `await fetch()`로 응답을 기다리는 중에도 메뉴와 그림판은 쓸 수 있습니다.
- `response.ok`를 확인한 뒤 `await response.json()`으로 본문을 읽습니다. 보여 줄 저장소가 있으면 `success`에서 필터와 카드를 만들고, 목록이 비었으면 `empty`에서 ‘표시할 프로젝트가 없습니다’라고 안내합니다.
- HTTP 오류도 응답으로 돌아오므로 상태 코드를 직접 검사합니다. 403·429는 요청 제한 안내를, 그 밖의 HTTP 오류는 응답 코드를 보여 줍니다. 연결 실패, 10초 초과, 데이터 형식 오류는 `catch`에서 구분합니다. `error` 화면의 **다시 시도**를 누르면 처음부터 다시 요청합니다.

Chrome 개발자 도구의 Network 탭에서 `repos`를 검색해 두면 필터를 여러 번 바꿔도 요청이 늘지 않는 걸 확인할 수 있습니다.

## 화면을 나눈 기준

[index.html](index.html)에서 상단 로고와 메뉴는 페이지 어디서나 쓰는 `header`에 넣었습니다. 그중 이동 링크를 `nav`로 묶고, 아래쪽 `nav`와는 ‘주 메뉴’, ‘하단 링크’라는 이름으로 구분했습니다. 키보드로 첫 번째 ‘본문으로 건너뛰기’ 링크를 선택하면 곧바로 `main`에 도착합니다.

`main` 안에서는 메뉴로 바로 찾아갈 주제마다 `section`을 하나씩 뒀습니다. 첫 인사는 `h1`, 소개·기술·프로젝트·연락하기는 `h2`로 제목을 붙였습니다. 기술 이름은 한 목록의 항목이어서 `ul`과 `li`를 썼습니다. 반면 [저장소 카드](js/projects.js#L39-L57)는 제목과 설명, 링크를 따로 떼어 읽어도 한 프로젝트가 되므로 각각 `article`로 만들었습니다. 저작권과 돌아가기 링크는 본문이 끝나는 `footer`에 뒀습니다.

### 좁은 화면에서 먼저 정한 것

[css/style.css](css/style.css)는 모바일 퍼스트로 작성했습니다. 작은 화면에서는 인사말 다음에 컴퓨터가 오고, 폼은 위에서 아래로 한 칸씩 채웁니다. 이 순서를 기본으로 두면 화면이 넓어질 때 열과 여백만 추가하면 됩니다. 창 크기를 바꿀 때도 브라우저가 CSS만 다시 적용하면 돼서, 본문을 지웠다가 다시 그리는 작업을 피할 수 있습니다.

- **768px부터** 로고 옆에 메뉴 다섯 개와 테마 버튼이 들어가므로 햄버거 버튼을 숨기고 가로 메뉴를 펼칩니다. 인사말과 컴퓨터도 옆으로 놓고, 섹션 위아래 여백을 64px에서 82px로 늘려 주제 사이를 구분했습니다.
- **1024px부터** 연락하기 설명 옆에도 입력란 두 개를 놓을 폭이 나옵니다. 이름과 이메일을 한 줄에 두고 긴 메시지에는 두 칸을 다 씁니다. 섹션 여백은 100px, 카드 사이는 24px로 넓혔습니다.

메뉴와 언어 버튼은 글자 길이가 제각각입니다. 한 방향으로 나열하고 자리가 모자란 필터만 다음 줄로 넘기기에 **Flexbox**가 맞았습니다. 프로젝트는 두 번째 줄의 카드도 첫 줄과 시작점이 같아야 해서 **Grid**를 썼습니다. `auto-fit`과 `minmax()`로 들어갈 열 수를 정하고, 필터 결과가 한두 장이면 `auto-fill`로 빈 열을 남겨 카드가 갑자기 넓어지지 않게 했습니다.

여러 곳에서 반복되는 색, 글꼴, 간격은 `:root`에 모았습니다. 예를 들어 `--blue`와 `--button`은 밝은 화면에서는 같은 파랑입니다. 어두운 화면에서는 링크 글씨는 밝게, 흰 글씨가 올라가는 버튼 배경은 진하게 유지하려고 변수 두 개로 나눴습니다. `--header-size`는 헤더 높이와 앵커 이동 여백에 같이 써서 제목이 가려지지 않게 했습니다.

모바일에서 처음 내려받는 파일 중 가장 컸던 건 글꼴이었습니다. [Pretendard Variable 1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9)에서 한글 2,350자와 페이지에 필요한 글자 등을 추려 `Gon UI`로 이름을 바꿨습니다. WOFF2 파일은 2,057,688바이트에서 471,796바이트로 줄었습니다. 여기에 없는 글자는 기기 글꼴로 표시합니다. [글꼴 라이선스](fonts/OFL.txt)

## 메뉴, 연락하기, 그림판

[**메뉴와 스크롤**](js/main.js#L58-L154) · 햄버거를 누르면 메뉴가 열리고 첫 링크로 초점이 갑니다. 다시 누르거나, 링크를 고르거나, 바깥을 클릭하거나, 헤더 밖으로 초점을 옮기면 닫힙니다. Esc로 닫으면 햄버거로 돌아갑니다. 768px 경계를 넘을 때도 열린 상태를 초기화합니다.

아래로 **60px** 스크롤하면 헤더 배경이 바뀌고 **300px**부터 맨 위로 버튼이 나타납니다. `IntersectionObserver`의 `threshold`는 `0.2`입니다. 관찰한 요소가 20% 이상 보이면 한 번만 나타나도록 했습니다.

[**연락하기**](js/main.js#L156-L202) · 이메일 칸에 `me@`를 입력한 뒤 `me@example.com`으로 고쳐 보세요. `input` 이벤트마다 해당 칸을 검사하고 오류가 달라지면 `aria-invalid`와 바로 아래 문구를 바꿉니다. 제출할 때는 `preventDefault()`로 전송을 막고 세 칸을 모두 검사합니다. 잘못된 첫 칸으로 이동하거나 입력 확인 문구를 표시합니다.

[**픽셀 그림판**](js/pixels.js) · 모니터에 적용한 그림은 `picture`, 편집 중인 그림은 `draft`입니다. 창을 열 때 14×12칸을 복사하고 적용할 때만 캔버스를 다시 그립니다. 마우스나 손가락으로 선을 긋거나 방향키와 스페이스바로 한 칸씩 칠할 수 있습니다. 새로고침하면 처음 표정으로 돌아갑니다.

<details>
<summary>모바일 메뉴, 태블릿, 다크 모드와 그림판 화면 보기</summary>

| 모바일 | 메뉴를 열었을 때 | 태블릿 |
| --- | --- | --- |
| ![모바일 첫 화면](screenshots/mobile.png) | ![모바일에서 펼친 주 메뉴](screenshots/mobile-menu.png) | ![태블릿 가로 메뉴와 첫 화면](screenshots/tablet.png) |

![어두운 테마의 첫 화면](screenshots/dark.png)

![눈을 하트 모양으로 바꾼 그림판](screenshots/pixel-editor.png)

</details>
