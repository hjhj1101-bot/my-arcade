# 🎄 나의 작품집 — My Arcade

코드를 몰라도 AI(Claude)와 대화하며 하나씩 만들어 본 웹 게임과 3D 작품을 모은 포트폴리오입니다.
설치할 것이 없습니다. HTML 파일을 브라우저로 열면 바로 실행됩니다.

## 시작하기

1. 이 저장소를 내려받습니다. (`Code` → `Download ZIP` 또는 `git clone`)
2. **`index.html`** 을 브라우저로 엽니다.
3. 작품 카드를 누르면 각 작품이 새 탭에서 열립니다.

> 3D 작품은 인터넷에서 Three.js를 불러오므로 인터넷 연결이 필요합니다.

## 작품

| 작품 | 파일 | 설명 |
|---|---|---|
| 🧱 벽돌깨기 | [`my-arcade/game.html`](my-arcade/game.html) | 눈 내리는 밤하늘 테마의 2D 벽돌깨기. 1인 · 2인 협동, 아이템, 멀티볼 · 불꽃 공 |
| 🏠 우리 집 3D 투어 | [`my-arcade/home-3d.html`](my-arcade/home-3d.html) | 집을 3D로 옮겨 놓은 공간. 왼쪽 패널에서 방을 누르면 카메라가 이동 |
| 🌲 어린이들의 술래잡기 | [`3d실습/world.html`](3d실습/world.html) | 나무 · 연못 · 꽃밭이 있는 숲속 공터에서 아이들이 잡기 놀이를 하는 3D 월드 |

그 밖의 페이지:

- 🙋 [`first-test/intro.html`](first-test/intro.html): 자기소개 페이지
- 📅 [`겨울방학 계획표/vacation.html`](겨울방학%20계획표/vacation.html): 겨울방학 계획표
- 🎅 [`크리스마스카드/christmas.html`](크리스마스카드/christmas.html): 크리스마스 카드

## 폴더 구조

```
├── index.html        # 포트폴리오 메인 (소개 · 작품 · 방명록)
├── style.css         # index.html 전용 스타일
├── script.js         # 방명록 기능 (브라우저 localStorage에 저장)
├── site.css          # 모든 페이지가 함께 쓰는 상단 메뉴와 색
├── my-arcade/        # 벽돌깨기, 우리 집 3D 투어 (+ NOTES.md 게임 설명)
├── 3d실습/            # 숲속 3D 월드 (+ PLAN.md 기획 메모)
├── first-test/       # 첫 실습 페이지와 자기소개
├── 겨울방학 계획표/
└── 크리스마스카드/
```

## 만든 도구

- HTML · CSS · JavaScript
- [Three.js](https://threejs.org/) (3D 작품)
- [Claude Code](https://claude.com/claude-code) 와 함께 만들었습니다
