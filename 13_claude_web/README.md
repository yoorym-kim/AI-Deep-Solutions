# 🕸️ Claude Web

> 같은 요청, 다섯 단계 — auto · plan · grill-me · frontend-design · design.md
> 출처: [Claude Web — 학습 허브](https://261207-260126-bucheon.vercel.app/claude-make-web.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 실습 결과 |
|:---:|---|---|---|
| 01 | [auto mode로 바로 만들기](#01-auto-mode로-바로-만들기) | 한 줄 요청 | [01](01/index.html) · 기본 계산기 |
| 02 | [Plan Mode](#02-plan-mode) | 계획 먼저 | [02](02/index.html) · 기록 · 테마 |
| 03 | [grill-me 더하기](#03-grill-me-더하기) | 질문으로 구체화 | [03](03/index.html) · 공학 · 금융 |
| 04 | [frontend-design 더하기](#04-frontend-design-더하기) | 디자인부터 구상 | [04](04/index.html) · 연봉 실수령액 |
| 05 | [design.md 더하기](#05-designmd-더하기) | 디자인 설계도 | [05](05/index.html) · 생활 계산기 |

### 🧩 다섯 단계 한눈에

| 단계 | 모드 | 더하는 것 | 작업 폴더 (사이트) |
|:---:|---|---|---|
| 01 | auto mode | 없음 (한 줄 요청) | `web_01` |
| 02 | Plan Mode | 계획 먼저 | `web_02` |
| 03 | Plan Mode | + grill-me | `web_03` |
| 04 | Plan Mode | + grill-me + frontend-design | `web_04` |
| 05 | Plan Mode | + grill-me + frontend-design + design.md | `web_05` |

```
새 폴더 만들기 → 그 폴더에서 claude 실행 → Shift+Tab으로 모드 선택 → 프롬프트 입력 → 결과 비교
```

> 💡 사이트는 다섯 번 모두 같은 요청(`CCTV 영상을 분석해주는 웹 사이트 만들어줘`)으로 비교한다. 이 폴더의 실습은 **계산기**를 주제로 했다.

---

## 01. auto mode로 바로 만들기

계획 없이 한 줄만 던지는 방식이다. auto mode는 파일 생성 · 명령 실행을 일일이 묻지 않고 이어서 진행한다.

```
CCTV 영상을 분석해주는 웹 사이트 만들어줘
```

> 💡 `Shift+Tab` 목록에 auto mode가 없으면 기본 모드에서 그대로 요청한다.

### 실습 결과

버튼과 키보드로 입력하는 기본 계산기다.

| 파일 | 역할 |
|---|---|
| [index.html](01/index.html) · [style.css](01/style.css) | 화면 |
| [calculator.js](01/calculator.js) | 계산 로직 |
| [app.js](01/app.js) | 화면 표시 · 버튼 · 키보드 입력 |

---

## 02. Plan Mode

바로 코딩하지 않고 **계획부터 받는** 방식이다. 계획을 읽고 승인해야 코드를 만들기 시작한다. 큰 작업일수록 효과가 있다.

```
CCTV 영상을 분석해주는 웹 사이트 만들어줘
```

> 요청 문장은 01과 같고, `Shift+Tab`으로 Plan Mode를 고르는 것만 다르다.

### 실습 결과

01의 계산기에 핑크 배경, 계산 기록, 라이트 · 다크 테마 전환이 들어갔다.

| 파일 | 역할 |
|---|---|
| [history.js](02/history.js) | 계산 기록을 `localStorage`에 저장 |
| [theme.js](02/theme.js) | 테마 전환 · 선택한 테마 저장 |

---

## 03. grill-me 더하기

`grill-me`는 계획을 세우기 전에 Claude가 **질문을 계속 던져** 요구사항을 구체화하는 스킬이다. 질문마다 권장 답이 함께 나온다.

```
/grill-me CCTV 영상을 분석해주는 웹 사이트 만들어줘
```

```
프롬프트 입력 → 질문에 답하기 → 플랜 승인 → 구현
```

### 실습 결과

탭이 `공학` · `금융` 두 개인 레트로 계산기다.

| 파일 | 역할 |
|---|---|
| [calculator.js](03/calculator.js) | 공학 계산 (괄호 · 거듭제곱 등) |
| [finance.js](03/finance.js) · [finance-ui.js](03/finance-ui.js) | 복리 투자 계산 · 연도별 표와 그래프 |
| [tests.html](03/tests.html) | 자동 검사 |

---

## 04. frontend-design 더하기

`frontend-design`은 Claude의 공식 UI 디자인 스킬이다. 코드를 짜기 전에 디자인부터 구상하고, 스스로 비평한 뒤 코드를 작성한다.

```
/grill-me frontend-design 스킬을 사용해서 CCTV 영상을 분석해주는 웹 사이트 만들어줘
```

### 코드 전에 먼저 정하는 4가지

| 항목 | 내용 |
|---|---|
| 색 | 이름을 붙인 색 코드(hex) 4~6개 |
| 타이포 | 제목(디스플레이) · 본문 · 보조(유틸) 서체 |
| 레이아웃 | 글자로 그린 화면 배치도 (ASCII 와이어프레임) |
| 시그니처 | 이 페이지만의 기억에 남을 요소 하나 |

```
4가지 구상 → "어디서나 나올 법한 기본값"인지 비평 → 확정한 계획대로 코드 작성
```

### 실습 결과

연봉을 넣으면 **급여명세서 모양**으로 실수령액을 보여준다. 다른 연봉과 비교하는 기능도 있다.

| 파일 | 역할 |
|---|---|
| [salary.js](04/salary.js) | 실수령액 계산 |
| [tax-table.js](04/tax-table.js) | 근로소득 간이세액표 |
| [tests.html](04/tests.html) | 자동 검사 |

> ⚠️ 계산 결과는 예상 금액이라 실제 급여명세서와 다를 수 있다.

---

## 05. design.md 더하기

`design.md`는 한 브랜드의 색 · 글씨 · 간격 · 부품을 정리한 **디자인 설계도**다. 설계도를 건네면 Claude가 같은 분위기로 사이트를 만든다.

| 갤러리 | 내용 |
|---|---|
| [getdesign.md](https://getdesign.md/) | design.md 형식의 디자인 명세 모음 |
| [getdesign.kr](https://getdesign.kr/) | 한국 서비스(토스 · 배민 · 클래스101 등 14개) 디자인 시스템 모음 |

```
갤러리에서 하나 고르기 → 작업 폴더에 design.md로 저장 → claude 실행 → Plan Mode
```

```
/grill-me @design.md frontend-design 스킬을 사용해서 CCTV 영상을 분석해주는 웹 사이트 만들어줘
```

> 💡 `@파일명`은 그 파일을 읽고 작업하라고 직접 가리키는 표시다.

### 실습 결과

채널톡의 **Bezier** 디자인 시스템([design.md.md](05/design.md.md))을 적용한 생활 계산기다.

| 화면 | 로직 |
|---|---|
| 기본 계산기 · 계산 기록 | [calculator.js](05/calculator.js) · [history.js](05/history.js) |
| 디데이 · 나이 | [date.js](05/date.js) |
| BMI | [bmi.js](05/bmi.js) |
| 더치페이 · 할인 | [money.js](05/money.js) |
| 단위 변환 | [units.js](05/units.js) |

- **로직과 화면 분리:** 계산은 위 파일들이, 화면 처리는 `05/ui` 폴더가 맡는다.
- **색은 한 곳에서:** 색을 직접 적는 파일은 [tokens.css](05/tokens.css) 하나다. design.md의 값을 옮겨 적어 두었다.

> ⚠️ 저장한 파일 이름이 `design.md.md`다. Windows가 확장자를 숨기고 있으면 `.md`가 두 번 붙기 쉽다. 프롬프트의 `@파일명`은 실제 이름과 같아야 한다.

---

## ✅ 직접 실행한 결과

`index.html`을 브라우저에서 열면 바로 실행된다. 03 ~ 05는 `tests.html`을 열면 계산 로직을 자동으로 검사한다.

| 폴더 | 검사 결과 |
|:---:|---|
| 03 | 52개 모두 통과 |
| 04 | 29개 모두 통과 |
| 05 | 38개 모두 통과 |

---

## 📖 용어

| 용어 | 뜻 |
|---|---|
| auto mode | 확인을 묻지 않고 이어서 작업하는 모드 |
| Plan Mode | 파일을 바꾸기 전에 계획을 먼저 세우고 승인받는 모드 |
| 스킬 | 특정 작업 방법을 적어 둔 지침 묶음 · `/이름`으로 부름 |
| 타이포그래피 | 글꼴 · 크기 · 굵기 등 글자 디자인 |
| 와이어프레임 | 화면 배치를 간단히 그린 밑그림 |
| 디자인 토큰 | 색 · 간격 같은 디자인 값에 이름을 붙여 둔 것 |
| `localStorage` | 브라우저에 값을 저장하는 공간 · 새로고침해도 남음 |
