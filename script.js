// index.html 방명록 기능 + 현재 섹션 메뉴 표시
const KEY = 'portfolio-guestbook';
const COLORS = ['#FF3DA6', '#22E4FF', '#B6FF3B', '#A78BFA'];
const TRASH_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
const form = document.getElementById('gb-form');
const nick = document.getElementById('nick');
const msg = document.getElementById('msg');
const list = document.getElementById('entries');
const total = document.getElementById('entry-total');
const msgCount = document.getElementById('msg-count');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); }

function colorFor(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}
function formatDate(ts) {
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function render() {
  const entries = load();
  total.textContent = `${entries.length}개`;
  list.innerHTML = '';
  if (!entries.length) {
    list.innerHTML = '<li class="empty">아직 방명록이 없어요.<br>첫 번째 이야기를 남겨 주세요! 🎁</li>';
    return;
  }
  entries.forEach(e => {
    const li = document.createElement('li');
    li.className = 'entry';

    const top = document.createElement('div');
    top.className = 'entry-top';
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = colorFor(e.name);
    dot.textContent = [...e.name][0];
    const who = document.createElement('div');
    who.className = 'who';
    const name = document.createElement('b');
    name.textContent = e.name;
    const time = document.createElement('time');
    time.dateTime = new Date(e.at).toISOString();
    time.textContent = formatDate(e.at);
    who.append(name, time);
    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.setAttribute('aria-label', `${e.name}님의 글 삭제`);
    del.title = '삭제';
    del.innerHTML = TRASH_SVG;
    del.onclick = () => {
      if (!confirm(`${e.name}님의 글을 삭제할까요?`)) return;
      save(load().filter(x => x.id !== e.id));
      render();
    };
    top.append(dot, who, del);

    const p = document.createElement('p');
    p.textContent = e.text;

    li.append(top, p);
    list.append(li);
  });
}

msg.addEventListener('input', () => { msgCount.textContent = msg.value.length; });

form.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = nick.value.trim();
  const text = msg.value.trim();
  if (!name || !text) return;
  const entries = load();
  entries.unshift({ id: Date.now() + Math.random(), name, text, at: Date.now() });
  save(entries);
  msg.value = '';
  msgCount.textContent = '0';
  render();
});

render();

// 화면에 보이는 섹션의 메뉴를 강조 (cyan pill)
const navLinks = [...document.querySelectorAll('.site-header ul a[href^="#"]')];
function setCurrent(id) {
  navLinks.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    a.classList.toggle('is-current', on);
    if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
}
// 화면 위쪽 1/3 지점을 지난 마지막 섹션을 현재 섹션으로 본다.
// 페이지 맨 아래에 닿으면 마지막 섹션(방명록)을 켠다.
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function updateCurrent() {
  const line = window.innerHeight / 3;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current = sections[0];
  for (const sec of sections) {
    if (sec.getBoundingClientRect().top <= line) current = sec;
  }
  if (atBottom) current = sections[sections.length - 1];
  if (window.scrollY < 10) current = sections[0]; // 맨 위에서는 항상 '소개'
  setCurrent(current.id);
}
window.addEventListener('scroll', updateCurrent, { passive: true });
window.addEventListener('resize', updateCurrent);
updateCurrent();
