// 공개 저장소 목록만 읽습니다. 키, 로그인 쿠키, 폼 입력값은 보내지 않습니다.
const GITHUB_USER = 'diafao7394-stack';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=updated&per_page=100`;
const projectList = document.querySelector('.project-list');
const projectCount = document.querySelector('#project-count');
const filters = document.querySelector('.filters');
const projectHeading = document.querySelector('#projects-heading');

// GitHub에 설명이 없는 저장소만 아래 소개를 사용합니다.
const summaries = new Map([
  ['CodysseyCalculator', '두 필터로 3×3 패턴을 비교하는 미니 NPU 시뮬레이터입니다. 직접 패턴을 입력하거나 파일로 한꺼번에 시험할 수 있어요.'],
  ['CodysseyQuiz', '다섯 개의 역사 문제를 풀어 보는 4지선다 콘솔 퀴즈입니다. 직접 만든 문제도 추가할 수 있어요.'],
  ['Codyssey', '터미널 명령과 파일 권한을 연습하고 Docker 컨테이너와 볼륨을 다뤄 본 과정을 기록했어요.'],
  ['Codyssey_portfolio_page', '픽셀 그림판과 테마 전환, GitHub 저장소 목록을 담은 반응형 포트폴리오입니다.']
]);

// API 문자열을 HTML의 텍스트 자리에 넣기 전에 특수 문자를 변환합니다.
const escapeText = (value) => {
  const span = document.createElement('span');
  span.textContent = value;
  return span.innerHTML;
};

const isPublicRepo = (repo) =>
  repo && !repo.private && typeof repo.name === 'string' &&
  /^[a-zA-Z0-9_.-]{1,100}$/.test(repo.name) && !['.', '..'].includes(repo.name);

const normalizeRepo = ({ name, description, language, stargazers_count, updated_at }) => {
  const edited = new Date(updated_at);
  return {
    name,
    description: (typeof description === 'string' && description.trim()) || summaries.get(name) || '',
    language: (typeof language === 'string' && language.trim()) || '기타',
    stars: Number.isSafeInteger(stargazers_count) ? stargazers_count : 0,
    date: Number.isNaN(edited.getTime()) ? '' : edited.toISOString().slice(0, 10)
  };
};

const createCard = ({ name, description, language, stars, date }) => `
  <article class="project-card">
    <div class="card-top">
      <svg class="folder" viewBox="0 0 52 44" aria-hidden="true">
        <path d="M3 35V9q0-5 5-5h12l6 6h17q5 0 5 5v21q0 4-5 4H8q-5 0-5-5Z"/>
        <path class="paper" d="M9 28V12h32v16Z"/>
        <path d="M3 20q0-4 4-4h38q5 0 4 5l-3 15q-1 4-5 4H9q-5 0-5-5Z"/>
        <path class="crease" d="M10 22h11"/>
      </svg>
      <svg class="jump" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
    </div>
    <h3><a href="https://github.com/${GITHUB_USER}/${encodeURIComponent(name)}" target="_blank" rel="noopener noreferrer">${escapeText(name).replaceAll('_', '_<wbr>')}<span class="sr-only"> GitHub에서 보기 (새 창)</span></a></h3>
    ${description ? `<p>${escapeText(description)}</p>` : ''}
    <div class="meta">
      <span class="language${language === '기타' ? ' unclassified' : ''}">${escapeText(language)}</span>
      <span class="stars"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.2 6.4 7.1 1-5.2 5.1 1.2 7.1-6.3-3.4-6.3 3.4 1.2-7.1-5.2-5.1 7.1-1Z"/></svg><span class="sr-only">스타 </span>${stars}</span>
      ${date ? `<time class="date" datetime="${date}"><span class="sr-only">마지막 갱신 </span>${date.replaceAll('-', '.')}</time>` : ''}
    </div>
  </article>`;

// 필터를 바꿔도 원본 목록은 그대로 둡니다. 카드와 개수는 같은 목록에서 계산합니다.
let projectState = { status: 'loading', repos: [], language: '전체', error: '' };

const renderFilters = (repos) => {
  const languages = new Set(['전체', ...repos.map((repo) => repo.language)]);
  filters.replaceChildren();
  languages.forEach((language) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.language = language;
    button.textContent = language;
    filters.append(button);
  });
};

const renderProjects = (previousRepos) => {
  const { status, repos, language, error } = projectState;
  filters.hidden = status !== 'success';
  projectList.setAttribute('aria-busy', String(status === 'loading'));
  // 목록 전체를 다시 읽지 않도록 상태와 결과 개수만 알립니다.
  projectCount.classList.toggle('sr-only', status !== 'success');

  if (status === 'loading') {
    projectList.innerHTML = '<div class="status"><span class="spinner"></span>프로젝트를 불러오는 중입니다…</div>';
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <strong>프로젝트를 불러올 수 없습니다.</strong>
        <p>${escapeText(error)}</p>
        <button class="button secondary retry" type="button">다시 시도</button>
      </div>`;
  } else if (status === 'empty') {
    projectList.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  } else {
    // 언어만 바꿀 때는 버튼을 그대로 둬야 키보드 초점도 유지됩니다.
    if (repos !== previousRepos) {
      projectList.dataset.total = repos.length;
      renderFilters(repos);
    }
    filters.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    const visible = repos.filter((repo) => language === '전체' || repo.language === language);
    projectList.innerHTML = visible.map(createCard).join('');
    projectCount.textContent = `${language} 프로젝트 ${visible.length}개`;
    return;
  }
  projectCount.textContent = projectList.querySelector('.status').textContent.trim();
};

const setProjectState = (changes) => {
  const previousRepos = projectState.repos;
  projectState = { ...projectState, ...changes };
  renderProjects(previousRepos);
};

const fetchProjects = async () => {
  setProjectState({ status: 'loading', repos: [], language: '전체', error: '' });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(REPOS_URL, {
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error'
    });
    // fetch는 404나 500 응답도 반환하므로 본문을 읽기 전에 상태 코드를 확인합니다.
    if (!response.ok) {
      const limited = response.status === 403 || response.status === 429;
      const error = limited
        ? 'GitHub에서 요청을 제한했어요. 잠시 후 다시 시도해 주세요.'
        : `GitHub에서 오류가 발생했어요 (HTTP ${response.status}). 잠시 후 다시 시도해 주세요.`;
      setProjectState({ status: 'error', error });
      return;
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new SyntaxError('저장소 목록 형식 오류');
    const repos = data.filter(isPublicRepo).map(normalizeRepo);
    if (data.length && !repos.length && !data.some((repo) => repo?.private)) {
      throw new SyntaxError('저장소 항목 형식 오류');
    }
    setProjectState({ status: repos.length ? 'success' : 'empty', repos });
  } catch (error) {
    let message = '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
    if (error.name === 'AbortError') message = '응답이 늦어지고 있어요. 잠시 후 다시 시도해 주세요.';
    if (error instanceof SyntaxError) message = 'GitHub에서 받은 데이터를 읽을 수 없어요.';
    setProjectState({ status: 'error', error: message });
  } finally {
    clearTimeout(timeout);
  }
};

// 버튼이 생기기 전부터 존재하는 부모에 한 번만 등록합니다.
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && button.dataset.language !== projectState.language) {
    setProjectState({ language: button.dataset.language });
  }
});
projectList.addEventListener('click', (event) => {
  if (!event.target.closest('.retry')) return;
  // 다시 시도 버튼이 사라져도 다음 Tab으로 프로젝트 영역을 탐색할 수 있게 합니다.
  projectHeading.focus({ preventScroll: true });
  fetchProjects();
});
fetchProjects();
