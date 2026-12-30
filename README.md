# AION 위원회 목업

행정위원회 안건 작성부터 회의, 회의록 배포, 구매·입찰까지의 흐름을 보여 주는 시연용 화면입니다.

- 화면 보기: https://pje9121-eng.github.io/aion-committee-mockup/
- 기능 순서 1페이지: [docs/feature-flow.pdf](docs/feature-flow.pdf)

위쪽에서 사업 담당자, 위원회 관리자, 위원을 바꾸면 오른쪽 패널이 다음에 누를 곳을 안내합니다.

## 고치는 방법

`index.html`은 만들어진 결과물입니다. `src/`를 고친 뒤 다시 합칩니다. Node.js 18 이상이면 되고 설치할 패키지는 없습니다.

```
node build.mjs
```

`index.html`을 브라우저로 열어 확인하고 커밋하면 GitHub Pages에 반영됩니다.

## 폴더

| 위치 | 내용 |
|---|---|
| `src/index.template.html` | HTML 틀 |
| `src/styles.css` | 디자인 |
| `src/js/` | 화면과 동작. 파일 번호 순서대로 합쳐짐 |
| `src/data/archive.json` | 회의록 보관함 예시 자료 |
| `src/assets/` | 글꼴, 로고 |
| `build.mjs` | `src/`를 `index.html` 한 파일로 합침 |
| `tests/` | 화면 점검 |

## 코드 구조

라이브러리 없이 만든 한 화면 앱입니다.

- 상태는 전역 객체 `S`에 있고 처음 값은 `initState()`가 만듭니다(`02-state.js`).
- `render()`가 `S`를 보고 화면을 다시 그립니다(`21-render-events.js`).
- 단추의 `data-a`는 실행할 동작 이름, `data-v`는 넘길 값입니다. 동작은 객체 `A`에 모여 있습니다.
- 예시 사업과 위원 명단은 `01-data-projects.js`에 있습니다.
- 재원과 금액으로 위원회, 구매요청, 입찰요청을 가르는 규칙도 `02-state.js`에 있습니다.

## 점검

`python -m http.server 8000`으로 연 뒤 브라우저 콘솔에서 실행합니다. `FAIL`이 없고 `errs []`이면 정상입니다.

```js
for (const f of ['flow', 'archive', 'overflow', 'agenda-editor', 'features'])
  (0, eval)(await (await fetch('tests/' + f + '.js')).text());
for (const t of [T11, T12, T13, T14, T16]) console.log(await t());
```

## 알아둘 점

- 메일, 그룹웨어, Zoom, 모두싸인, AI는 연결되어 있지 않습니다. 화면과 예시 문장만 있습니다.
- 사람 이름은 가명이고 회의록 보관함 목록은 예시입니다.
