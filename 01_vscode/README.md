# 💻 VS Code

> 개발을 위한 에디터 환경 설정 — 확장 · 단축키 · AI 개발 흐름
> 출처: [VS Code — 학습 허브](https://261207-260126-bucheon.vercel.app/vscode.html)

## 📑 목차

| STEP | 주제 | 핵심 |
|:---:|---|---|
| 01 | [VS Code란?](#01-vs-code란) | 스마트 에디터 · 디버그 |
| 02 | [추천 확장 프로그램](#02-추천-확장-프로그램-python) | Python · Error Lens |
| 03 | [주요 단축키](#03-주요-단축키-windows) | 자주 쓰는 8개 |
| 04 | [소프트웨어 개발의 4세대 진화](#04-소프트웨어-개발의-4세대-진화) | 수동 코딩 → AI 네이티브 |
| 05 | [Blobby](#05-blobby-vs-code-공식-펫) | VS Code 공식 펫 |

---

## 01. VS Code란?

코드를 위한 스마트 에디터.

- 자동 완성 · 오류 표시 · 디버그 기능 제공
- Extensions(확장)으로 Python 등 모든 언어 지원
- Microsoft의 무료 오픈소스 (Windows / macOS / Linux)

📚 출처: [VS Code 공식 사이트](https://code.visualstudio.com)

### 용어

- **디버그** — 버그(오류)를 한 줄씩 따라가며 잡는 과정

```
중단점 설정 → F5 실행 → 그 줄에서 정지 → 변수 값 확인
```

---

## 02. 추천 확장 프로그램 (Python)

| 확장 | 기능 |
|---|---|
| **Python** (Microsoft) | 실행 · 인터프리터 선택 + Pylance(자동 완성 · 오류 밑줄) · Debugger 자동 포함 |
| **Error Lens** (선택) | 에러 문구를 코드 줄 끝에 바로 표시 |

---

## 03. 주요 단축키 (Windows)

손에 익히면 마우스 없이 빨라지는 단축키 8개.

| 단축키 | 기능 |
|---|---|
| `Ctrl` + `P` | 파일 빠른 열기 |
| `Ctrl` + `Shift` + `P` | 명령 팔레트 |
| `` Ctrl + ` `` | 터미널 열기 |
| `F5` | 디버그 실행 |
| `Ctrl` + `/` | 주석 토글 |
| `Alt` + `↑` `↓` | 줄 이동 |
| `Ctrl` + `D` | 다중 선택 |
| `Shift` + `F12` | 참조 찾기 |

---

## 04. 소프트웨어 개발의 4세대 진화

수동 코딩에서 AI 네이티브까지, 개발 방식의 4단계 변화.

| 세대 | 이름 | 설명 |
|---|---| --- |
| 1세대 | 수동 코딩 | 모든 코드를 수작업으로 작성 |
| 2세대 | IDE 자동완성 | 키워드 기반 제안으로 생산성 향상 |
| 3세대 | AI 코드 생성 | 문맥 기반으로 코드 제안 제공 |
| 4세대 | AI 네이티브 | 설계부터 검증까지 AI와 협업 |

📚 출처: [bkit Best Practice (Gamma)](https://gamma.app/docs/bkit-Best-Practice-2x8xfo8hhj5uhcz?mode=doc)

---

## 05. Blobby (VS Code 공식 펫)

채팅 입력창 위에 앉아 AI 에이전트와 일하는 동안 반응하고, 점프 미니게임도 있는 VS Code 공식 펫.

> ⚠️ 실험 기능 — 바뀌거나 없어질 수 있음

### 준비

- VS Code `1.141` 이상 (점프 게임은 `1.145`, 2026-11-04)
- 버전 확인: **도움말 → 정보**

### 사용 방법

1. 채팅 창 열기: `Ctrl` + `Alt` + `I` (Mac: `Ctrl` + `Cmd` + `I`) 또는 제목줄 **Chat → Open Chat**
2. 맨 아래 입력칸에 `/vscode-pet` 입력 후 `Enter`
3. 입력칸 위에 Blobby 등장 (마우스로 잡아 던지거나 `←` `→`로 깡충)
4. 점프 게임: Agents 창 새 세션 화면에서 Blobby **우클릭 → Play Jump Game**
   - `Space` 길게 눌러 충전, 방향키로 다음 발판 조준
   - 최고 점수는 이 PC에 저장

### Blobby 반응

| 내 행동 | Blobby 반응 |
|---|---|
| 마우스 움직이기 | 눈동자가 따라옴 |
| 프롬프트 입력 | 작은 터미널에서 일함 |
| 에이전트가 내 답을 기다림 | 박수 |
| 응답 완료 | 버튼 누르며 축하 |
| 20초 가만히 | 잠듦 |
| `Shift` + `←` / `→` | 벽으로 던져짐 |

### 우클릭 메뉴

| 메뉴 | 기능 |
|---|---|
| Go on the Run / Come Back | 숨기기 / 다시 부르기 |
| Grow · Shrink · Reset Size | 크기 조절 |
| Change Color | 색 바꾸기 (채팅에 `/blobby`도 가능) |
| Achievements | 업적 목록 (달성 시 금별이 10초 표시) |

### 공식 문서

- [VS Code pet 문서](https://code.visualstudio.com/docs/agents/reference/chat-pet)
- [1.145 릴리스 노트](https://code.visualstudio.com/updates/v1_145)
