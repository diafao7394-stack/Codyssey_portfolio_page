// 0은 꺼진 픽셀, 나머지 숫자는 팔레트의 색상입니다.
const originalFace = [
  '00000000000000',
  '00000000000000',
  '00010000001000',
  '00010000001000',
  '00010000001000',
  '00000000000000',
  '02200000000220',
  '00010000001000',
  '00001000010000',
  '00000111100000',
  '00000000000000',
  '00000000000000'
].join('').split('').map(Number);

const face = document.querySelector('#face');
const brush = face.getContext('2d');
const editor = document.querySelector('#pixel-editor');
const grid = editor.querySelector('.pixel-grid');
const swatches = editor.querySelectorAll('.palette button');
const colors = ['transparent', '#fff5db', '#ff926b', '#ffd04f', '#76d7ff'];
const pixelResult = document.querySelector('#pixel-result');

let picture = [...originalFace];
let draft = [];
let selectedColor = 1;
let stroke = null;

const renderFace = () => {
  brush.clearRect(0, 0, face.width, face.height);
  picture.forEach((color, index) => {
    const x = index % face.width;
    const y = Math.floor(index / face.width);
    brush.fillStyle = colors[color];
    brush.fillRect(x, y, 1, 1);
  });
};
renderFace();

const paint = (index, color) => {
  draft[index] = color;
  const cell = grid.children[index];
  cell.dataset.color = color;
  const row = Math.floor(index / face.width) + 1;
  const column = index % face.width + 1;
  const name = color ? swatches[color - 1].getAttribute('aria-label') : '빈칸';
  cell.setAttribute('aria-label', `${row}행 ${column}열, ${name}`);
};

const loadDraft = (values) => values.forEach((color, index) => paint(index, color));

const openEditor = () => {
  // 최초 한 번만 버튼을 만들고, 매번 적용된 그림을 복사해 편집합니다.
  if (!grid.children.length) {
    picture.forEach((_, index) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.dataset.index = index;
      cell.tabIndex = index === 0 ? 0 : -1;
      grid.append(cell);
    });
  }
  pixelResult.textContent = '';
  loadDraft(picture);
  editor.showModal();
};

document.querySelectorAll('[aria-controls="pixel-editor"]').forEach((button) => {
  button.addEventListener('click', openEditor);
});

swatches.forEach((button) => {
  button.addEventListener('click', () => {
    selectedColor = Number(button.dataset.color);
    swatches.forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch === button)));
  });
});

const nextColor = (index) => draft[index] === selectedColor ? 0 : selectedColor;

// 포인터가 빠르게 움직여 두 이벤트 사이에 건너뛴 칸도 함께 칠합니다.
const paintLine = (from, to, color) => {
  const x = from % face.width;
  const y = Math.floor(from / face.width);
  const dx = to % face.width - x;
  const dy = Math.floor(to / face.width) - y;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  for (let i = 1; i <= steps; i++) {
    const column = Math.round(x + dx * i / steps);
    const row = Math.round(y + dy * i / steps);
    paint(row * face.width + column, color);
  }
};

// 누른 순간 칠할지 지울지 정하면, 지나간 칸을 다시 지나도 색이 뒤집히지 않습니다.
grid.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || !event.isPrimary || !event.target.matches('button')) return;
  const index = Number(event.target.dataset.index);
  stroke = { last: index, color: nextColor(index) };
  grid.setPointerCapture(event.pointerId);
  paint(index, stroke.color);
});
grid.addEventListener('pointermove', (event) => {
  if (stroke === null || !grid.hasPointerCapture(event.pointerId)) return;
  const cell = document.elementFromPoint(event.clientX, event.clientY);
  if (cell === grid) return; // 1px 간격에서 선이 끊기지 않게 합니다.
  if (cell?.parentElement !== grid) {
    stroke.last = null;
    return;
  }
  const index = Number(cell.dataset.index);
  if (stroke.last === null) paint(index, stroke.color);
  else if (stroke.last !== index) paintLine(stroke.last, index, stroke.color);
  stroke.last = index;
});
grid.addEventListener('lostpointercapture', () => { stroke = null; });

// 마우스와 방향키 중 어느 쪽을 써도 Tab으로 돌아오면 마지막 칸에 도착합니다.
grid.addEventListener('focusin', (event) => {
  grid.querySelector('[tabindex="0"]').tabIndex = -1;
  event.target.tabIndex = 0;
});
grid.addEventListener('click', (event) => {
  if (event.detail !== 0 || !event.target.matches('button')) return;
  const index = Number(event.target.dataset.index);
  paint(index, nextColor(index));
});
grid.addEventListener('keydown', (event) => {
  const index = Number(event.target.dataset.index);
  const dx = index % face.width;
  const offsets = {
    ArrowLeft: dx > 0 ? -1 : 0,
    ArrowRight: dx < face.width - 1 ? 1 : 0,
    ArrowUp: -face.width,
    ArrowDown: face.width
  };
  if (!Object.hasOwn(offsets, event.key)) return;
  event.preventDefault();
  grid.children[index + offsets[event.key]]?.focus();
});

editor.querySelector('.restore-face').addEventListener('click', () => loadDraft(originalFace));
editor.querySelector('.clear-face').addEventListener('click', () => loadDraft(picture.map(() => 0)));
editor.querySelector('.close-editor').addEventListener('click', () => editor.close());
editor.querySelector('.apply-face').addEventListener('click', () => {
  picture = [...draft];
  renderFace();
  editor.close();
  pixelResult.textContent = '모니터에 그림을 적용했습니다.';
});
