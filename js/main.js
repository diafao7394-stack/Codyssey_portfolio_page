// 복원할 때 저장값이 없으면 null을 유지해 운영체제의 테마 변경을 따라갑니다.
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const THEME_KEY = 'gon-portfolio-theme';

const readTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return ['light', 'dark'].includes(saved) ? saved : null;
  } catch {
    return null; // 저장소 접근을 차단한 브라우저에서도 전환할 수 있습니다.
  }
};

let chosenTheme = readTheme();
const renderTheme = () => {
  const theme = chosenTheme ?? (systemDark.matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  const label = theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
};

themeButton.addEventListener('click', () => {
  chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  // 시스템 설정을 읽은 직후에는 저장하지 않고 직접 고른 값만 남깁니다.
  try {
    localStorage.setItem(THEME_KEY, chosenTheme);
  } catch {
    // 저장 권한이 없으면 현재 탭에만 적용합니다.
  }
});
systemDark.addEventListener('change', renderTheme);
renderTheme();

// 이름의 폭을 미리 확보해 한 글자씩 나타나도 뒤의 ‘입니다’가 움직이지 않게 합니다.
const typeName = () => {
  if (reducedMotion.matches || window.matchMedia('(max-height: 390px)').matches) return;
  const signature = document.querySelector('.signature');
  const letters = Array.from(signature.textContent, (char) => {
    const span = document.createElement('span');
    span.textContent = char;
    return span;
  });
  signature.replaceChildren(...letters);
  letters.forEach((letter, index) => {
    letter.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: (index + 1) * 80,
      easing: 'step-end'
    });
  });
};
typeName();

// 모바일 메뉴
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const wideScreen = window.matchMedia('(min-width: 768px)');

const updateMenuButton = (open) => {
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  if (!navMenu.classList.contains('active')) return;
  navMenu.classList.remove('active');
  updateMenuButton(false);
};

hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('active');
  updateMenuButton(open);
  if (open) navLinks[0].focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('active')) {
    closeMenu();
    hamburger.focus();
  }
});
// 링크의 기본 동작을 유지해야 주소의 #섹션과 뒤로 가기가 함께 동작합니다.
document.addEventListener('click', (event) => {
  if (hamburger.contains(event.target)) return;
  if (!navMenu.contains(event.target) || event.target.closest('a')) closeMenu();
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});
wideScreen.addEventListener('change', ({ matches }) => {
  // 화면 폭을 바꿀 때 방금 사용하던 메뉴가 사라지면 보이는 버튼으로 이동합니다.
  if (!matches && navMenu.contains(document.activeElement)) hamburger.focus();
  if (matches && document.activeElement === hamburger) navLinks[0].focus();
  closeMenu();
});

const NAV_CHANGE_POINT = 60;
const SCROLL_TOP_POINT = 300;
const topButton = document.querySelector('.scroll-top');
const sections = document.querySelectorAll('main > section');
let activeSection = '';

const updateScroll = () => {
  const y = window.scrollY;
  // 위치를 먼저 모두 읽은 뒤 화면을 바꿔 스크롤 도중 레이아웃 재계산을 줄입니다.
  const marker = header.offsetHeight + window.innerHeight * 0.24;
  let currentId = 'hero';
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) currentId = section.id;
  });
  if (y + window.innerHeight >= root.scrollHeight - 2) currentId = 'contact';
  header.classList.toggle('scrolled', y >= NAV_CHANGE_POINT);
  const hideTopButton = y < SCROLL_TOP_POINT;
  if (topButton.hidden !== hideTopButton) topButton.hidden = hideTopButton;
  if (currentId === activeSection) return;

  activeSection = currentId;
  navLinks.forEach((link) => {
    if (link.hash === '#' + activeSection) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
window.addEventListener('load', updateScroll);
updateScroll();

topButton.addEventListener('click', () => {
  document.querySelector('.brand').focus({ preventScroll: true });
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
});

// 긴 구역은 화면 높이와 무관하게 내용이 보이도록 작은 단위로 관찰합니다.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio < 0.2) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('waiting');
    observer.observe(element);
  });
}

// submit은 성공과 실패 모두 이 페이지 안에서만 처리합니다.
const form = document.querySelector('.contact-form');
const formResult = form.querySelector('.form-result');
const fields = [...form.querySelectorAll('input, textarea')];
const errors = {};
const requiredMessages = {
  name: '이름 또는 닉네임을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.'
};

const validate = (field) => {
  const value = field.value.trim();
  if (!value) return requiredMessages[field.name];
  if (field.name === 'email') {
    const emailPattern = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/;
    if (field.validity.typeMismatch || !emailPattern.test(value)) {
      return 'hello@example.com과 같은 이메일 형식으로 입력해 주세요.';
    }
  }
  return '';
};

const checkField = (field) => {
  const message = validate(field);
  // 입력할 때마다 검사하되 같은 오류를 화면 낭독기에 반복해서 알리지 않습니다.
  if (message === errors[field.name]) return;
  errors[field.name] = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(field.id + '-error').textContent = message;
};

form.addEventListener('input', (event) => {
  formResult.textContent = '';
  checkField(event.target);
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  fields.forEach(checkField);
  const firstError = fields.find((field) => errors[field.name]);
  if (firstError) {
    formResult.textContent = '';
    firstError.focus();
    return;
  }
  formResult.textContent = '입력 확인 완료! 실제로 전송된 내용은 없어요.';
});

document.querySelector('#year').textContent = new Date().getFullYear();
