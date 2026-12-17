# ⌨️ 명령어 · 단축키

> 단축키 · 프롬프트 팁과 알아두면 좋은 슬래시 명령어
> 출처: [Claude Code — 학습 허브](https://261207-260126-bucheon.vercel.app/claude.html)를 공부하며 정리 · [전체 목차](../README.md)

## 📑 목차

| STEP | 주제 | 핵심 |
|:---:|---|---|
| 01 | [단축키와 TIPS](#01-단축키와-tips) | `Esc` · `Shift+Tab` · `! @ /` |
| 02 | [`/init`](#02-init--claudemd-만들기) | CLAUDE.md 만들기 |
| 03 | [`/statusline`](#03-statusline--하단-상태줄) | 상태줄 설정 |
| 04 | [`/insights`](#04-insights--사용-패턴-리포트) | 내 사용 패턴 |
| 05 | [`/powerup`](#05-powerup--인터랙티브-학습) | 기능 레슨 |
| 06 | [`/team-onboarding`](#06-team-onboarding--팀-온보딩-가이드) | ONBOARDING.md |
| 07 | [`/advisor`](#07-advisor--조언자-모델) | 강한 모델에게 묻기 |
| 08 | [`/radio`](#08-radio--작업-bgm) | 작업 BGM |

---

## 01. 단축키와 TIPS

단축키는 키를 함께 눌러 빠르게 명령하는 지름길이다. `Ctrl` · `Alt`(Windows) / `Cmd` · `Option`(Mac)을 다른 키와 함께 누른다.

### 1) 일반 제어 — 멈추고 화면 정리

| 키 | 동작 |
|---|---|
| `Ctrl+C` | 하던 일 즉시 멈춤 (비상정지) |
| `Ctrl+L` | 화면 지우기 (대화 기억은 유지) |
| `Ctrl+R` | 예전에 친 명령 거꾸로 찾기 |
| `Ctrl+O` | 자세한 과정 보기 · 숨기기 |
| `Ctrl+T` | 할 일 목록 켜고 끄기 |
| `Ctrl+D` | Claude Code 완전히 끄기 |
| `Ctrl+V` | 그림 붙여넣기 |
| `Ctrl+F` | 3초 안에 두 번 → 뒤에서 돌던 일 전부 멈춤 |

### 2) 글자 편집

| 키 | 동작 |
|---|---|
| `Ctrl+K` | 커서부터 줄 끝까지 잘라내기 |
| `Ctrl+U` | 줄 전체 지우기 |
| `Ctrl+Y` | 방금 잘라낸 글자 붙이기 |
| `Alt+B` / `Alt+F` | 단어 단위로 뒤 · 앞 이동 |

### 3) 모드 전환

| 키 | 동작 |
|---|---|
| `Shift+Tab` | 권한 모드 바꾸기 (보통 → 자동수락 → 계획) |
| `Option+P` / `Alt+P` | 쓰던 글은 두고 모델만 바꾸기 |
| `Option+T` / `Alt+T` | 깊이 생각 모드 켜고 끄기 |
| `Esc` | 한 번: 입력 취소 · 두 번: 되돌리기 메뉴(`/rewind`) |

### 4) 여러 줄 입력

엔터는 바로 전송이다. 줄바꿈만 하려면 아래 키를 쓴다.

| 키 | 되는 곳 |
|---|---|
| `\` + `Enter` | 모든 터미널 |
| `Option+Enter` | Mac 기본 |
| `Shift+Enter` | iTerm2 · WezTerm · Ghostty · Kitty (다른 터미널은 `/terminal-setup` 먼저) |

### 5) 빠른 입력 접두사

| 줄 맨 앞 | 기능 | 예시 |
|:---:|---|---|
| `/` | 슬래시 명령 · 스킬 | `/help` |
| `!` | 셸 명령을 바로 실행하고 결과를 대화에 붙임 | `! git status` |
| `@` | 파일 경로 자동완성 | `@src/main.ts` |

### 6) 깊이 생각 모드 (Extended Thinking)

어려운 문제는 단계를 밟아 천천히 추론한 뒤 답한다.

- `Ctrl+O` — 생각 과정 보기 (회색 글씨)
- `/effort low|medium|high|max|auto` — 생각 깊이 조절 ([Effort 레벨](../01_roadmap/README.md#15-effort-레벨))
- `ultrathink` — 프롬프트에 넣으면 그 질문만 깊게. 복잡한 설계 · 버그 분석에 유용하고 쉬운 일에는 불필요

### 7) 단축키 바꾸기

`/keybindings`로 설정 파일(`~/.claude/keybindings.json`)을 연다. 키에 기능을 연결하거나 `null`로 해제하면 재시작 없이 적용된다. `Ctrl+C` · `Ctrl+D`는 바꿀 수 없다.

### 8) 세션 관리 — 저장 · 되돌리기

| 명령 | 언제 |
|---|---|
| `/clear` | 다른 주제로 넘어갈 때 대화 초기화 |
| `/compact` | 중요한 내용만 남기고 줄이기 |
| `Esc` `Esc` · `/rewind` | 이전 상태로 되돌리기 |
| `/rename` | 세션에 이름 붙이기 |
| `claude --continue` | 최근 세션 이어가기 |
| `claude --resume` | 골라서 이어가기 |

### 9) 좋은 프롬프트

구체적으로 적을수록 결과가 좋다. 파일은 `@파일명`으로 가리키고, 본보기 코드와 제약조건을 함께 준다.

| 나쁜 예 | 좋은 예 |
|---|---|
| "로그인 버그 고쳐줘" | "세션 만료 후 로그인 실패, `src/auth/` 토큰 갱신 확인하고 재현 테스트부터 작성" |

### 10) 권한 모드

파일을 고치거나 명령을 실행하기 전에 허락을 구하는 것이 기본이다. `Shift+Tab`으로 순환한다.

| 모드 | 동작 |
|---|---|
| `default` | 매번 물어봄 (입문자용) |
| `acceptEdits` | 파일 수정은 자동, 명령 실행은 확인 |
| `plan` | 보기 · 계획만, 실제 변경 없음 |
| `dontAsk` | 미리 허락한 것만 실행 |
| `bypassPermissions` | 전부 건너뜀 (도커 · VM 같은 격리 환경 전용) |

> 💡 사이트의 TIPS는 5가지를 적었지만 공식 문서에는 `auto`까지 **6가지**다. `Shift+Tab` 순환은 `default → acceptEdits → plan → auto`이고 `dontAsk`는 순환에 나오지 않는다. `bypassPermissions`는 따로 켜야 순환에 들어온다.

---

## 02. `/init` — CLAUDE.md 만들기

코드베이스를 분석해 CLAUDE.md를 만든다. 새 저장소에서 제일 먼저 쓰는 명령어다. 빌드 명령, 테스트 방법, 코드에서 발견한 규칙이 자동으로 정리된다.

```
/init
```

- 이미 CLAUDE.md가 있으면 덮어쓰지 않고 개선안을 제안한다.
- 만든 뒤에는 `/memory`로 다듬는다. 왜 그렇게 하는지, 팀이 합의한 것처럼 **Claude가 스스로 알 수 없는 규칙**을 직접 넣는 것이 핵심이다.
- 공식 문서: [memory](https://code.claude.com/docs/en/memory)

---

## 03. `/statusline` — 하단 상태줄

컨텍스트 사용률 · 세션 비용 · git 브랜치 · 모델명을 항상 보고 싶을 때 쓴다. 원하는 것을 말로 하면 스크립트를 만들고 `settings.json`까지 고쳐준다.

```
/statusline
/statusline show model name and context percentage with a progress bar
/statusline delete
```

- 인자 없이 실행하면 지금 쓰는 셸 프롬프트를 보고 알아서 구성한다.
- 중간에 파일 편집 권한을 물으면 승인해야 적용된다.
- ⚠️ 셸 명령을 실행하므로 훅처럼 워크스페이스 신뢰(trust) 승인이 필요하다.
- 공식 문서: [statusline](https://code.claude.com/docs/en/statusline)

---

## 04. `/insights` — 사용 패턴 리포트

Claude Code를 어디에 얼마나 쓰는지, 어디서 막히는지 돌아보는 리포트다. 로컬 세션 기록을 읽어 프로젝트 영역 · 상호작용 패턴 · 마찰 지점(friction)을 분석한다.

```
/insights
```

- 결과는 내 컴퓨터의 HTML 파일로 나오고 `file://` 경로로 연다.
- 워크스페이스 안에서 실행해야 하고, 몇 주 써본 뒤에 돌려야 의미가 있다.
- 공식 문서: [commands](https://code.claude.com/docs/en/commands)

---

## 05. `/powerup` — 인터랙티브 학습

Claude Code 기능을 짧은 레슨으로 익힌다. 전체 30분 내외.

```
/powerup
```

| 레슨 주제 10개 |
|---|
| `@` 파일 첨부 · 모드 전환 · 되돌리기(`/rewind`) · 백그라운드 작업 · CLAUDE.md 메모리 · MCP · 스킬과 훅 · 서브에이전트 · 원격 작업 · 모델 선택 |

> ⚠️ 대화형 화면 명령이라 스크립트로 돌리는 용도에는 맞지 않는다.

---

## 06. `/team-onboarding` — 팀 온보딩 가이드

최근 30일 사용 이력으로 `ONBOARDING.md`를 만든다. 세션 · 사용한 명령어 · MCP 서버 설정을 정리한다. 팀원이 첫 메시지에 붙여넣으면 Claude가 도우미가 되어 체크리스트를 따라간다.

```
/team-onboarding
```

- 워크스페이스 안에서, 오래 작업한 프로젝트에서 실행해야 의미 있는 결과가 나온다.
- ⚠️ 통계는 **실행한 사람 개인의** 사용 데이터다. 팀 표준 작업 방식으로 확대 해석하지 않는다.

---

## 07. `/advisor` — 조언자 모델

더 강한 모델을 조언자로 붙여 중요한 순간에 한 번 더 묻게 하는 기능이다. 접근법을 정하기 전, 같은 에러가 반복될 때, "다 됐다"고 하기 전처럼 호출 시점은 Claude가 판단한다. 빠른 메인 모델 + 강한 조언자 조합이 강한 모델만 계속 쓰는 것보다 대개 저렴하다.

```
/advisor            # 선택 화면 열기
/advisor opus       # 조언자 지정 (설정에 저장, 세션이 바뀌어도 유지)
/advisor off        # 해제
```

- 설정 이름은 `advisorModel`이다. 한 세션만 적용하려면 `claude --advisor opus`로 실행한다.
- ⚠️ 실험적 기능이고 Anthropic API 전용이다. 조언자 토큰은 따로 과금된다.
- 공식 문서: [advisor](https://code.claude.com/docs/en/advisor)

---

## 08. `/radio` — 작업 BGM

코딩 중 손을 떼지 않고 배경음악을 켠다.

```
/radio 입력 → 브라우저에서 유튜브 열림 → 자동 재생
```

멈추려면 브라우저 탭을 닫는다. 긴 작업을 시작할 때 한 번 켜 두면 좋다.
