// index.html 방명록 기능
const KEY = 'portfolio-guestbook';
const COLORS = ['#B4472A', '#3E6B4F', '#2F6E8F', '#9A5B2E', '#8A4F7D'];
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
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function render() {
  const entries = load();
  total.textContent = `${entries.length}개`;
  list.innerHTML = '';
  if (!entries.length) {
    list.innerHTML = '<li class="empty">아직 방명록이 없어요.<br>첫 번째 이야기를 남겨 주세요! 🌼</li>';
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
    const name = document.createElement('b');
    name.textContent = e.name;
    const time = document.createElement('time');
    time.textContent = formatDate(e.at);
    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.textContent = '삭제';
    del.onclick = () => {
      if (!confirm(`${e.name}님의 글을 삭제할까요?`)) return;
      save(load().filter(x => x.id !== e.id));
      render();
    };
    top.append(dot, name, time, del);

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
