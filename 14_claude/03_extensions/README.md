# 🧩 확장 도구

> MCP · 스킬 · 플러그인으로 Claude Code에 기능 붙이기
> 출처: [Claude Code — 학습 허브](https://261207-260126-bucheon.vercel.app/claude.html)를 공부하며 정리 · [전체 목차](../README.md)

## 📑 목차

| STEP | 주제 | 핵심 |
|:---:|---|---|
| 01 | [MCP](#01-mcp) | 외부 도구 연결 규격 |
| 02 | [skills.sh](#02-skillssh) | 스킬 모음 디렉터리 |
| 03 | [grill-me](#03-grill-me) | 끝까지 캐묻는 인터뷰 |
| 04 | [Caveman](#04-caveman) | 짧게 답해 토큰 절약 |
| 05 | [bkit](#05-bkit) | PDCA 개발 프로세스 |
| 06 | [추천 스킬 8선](#06-추천-스킬-8선) | PICKS |
| 07 | [HORROR](#07-horror) | 캡처 한 장 |

> 직접 만든 에이전트: [dataset-auditor](dataset-auditor.md) — 데이터셋 검수

> ⚠️ 02 ~ 06은 대부분 Anthropic이 아닌 곳에서 만든 도구다. 플러그인과 스킬은 내 컴퓨터에서 명령을 실행할 수 있으므로 **설치 전에 저장소를 확인한다.** 설치 명령과 수치는 사이트에 적힌 것을 옮긴 것이며 직접 실행해 확인하지 않았다.

---

## 01. MCP

MCP(Model Context Protocol)는 AI에 외부 도구(브라우저, DB, API)를 USB-C처럼 **통일 규격**으로 연결하는 약속이다.

### tool이란

MCP 서버가 "나 이런 기능 있다"고 알려 주는 함수다. **이름 + 설명 + 입력 형식**(JSON Schema)으로 되어 있다.

```
연결 → tools/list로 목록 받기 → AI가 설명을 읽고 필요할 때 tools/call로 실행
```

> AI는 설명만 보고 판단하므로 **tool 설명의 품질**이 중요하다.

### 만드는 법 — Python 최소 예제

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("my-server")

@mcp.tool()
def add(a: int, b: int) -> int:
    """두 숫자를 더한다"""
    return a + b

mcp.run()
```

- 함수의 입력 타입에서 입력 형식이 자동으로 만들어지고, `"""설명"""`이 tool 설명이 된다.
- Python 전용이 아니다. TypeScript · Java · C# · Go 등의 SDK가 있고, JSON-RPC 규약만 맞추면 언어는 상관없다.

### 연결하는 법 — Playwright MCP

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

연결하면 `browser_navigate` · `browser_click` · `browser_snapshot` 같은 tool이 생기고, 말로 시키면 Claude가 알아서 호출한다.

### 실습 예시 — 고장난 페이지 디버깅

"이 웹 사이트 오류 있는지 분석해줘" 한 마디로 다음이 진행된다.

```
Playwright MCP가 페이지 열기
→ console에서 TypeError: Cannot read properties of null 발견
→ HTML은 id="orderBtn", JS는 getElementById("order-btn") → id 불일치가 원인
```

사람이 브라우저를 열고 `F12`를 누르던 과정을 AI가 tool 호출로 대신한다. 이것이 MCP의 핵심이다.

- 공식 문서: [modelcontextprotocol.io](https://modelcontextprotocol.io) · [Claude Code MCP](https://code.claude.com/docs/en/mcp)

---

## 02. skills.sh

AI 에이전트용 **재사용 스킬**을 모아 둔 오픈 디렉터리다. 명령어 한 줄로 설치한다. Claude Code · Cursor · Copilot · Gemini 등 20여 종 에이전트를 지원하고, React · Next.js · 디자인 · DB · 테스트 · 마케팅 등 주제별로 찾는다.

```bash
npx skills add <owner/repo>
npx skills add vercel-labs/agent-skills     # 예시
```

- 사이트: [skills.sh](https://www.skills.sh/)

---

## 03. grill-me

```
/grill-me 만들고 싶은 것을 설명
```

`grill`은 원래 "석쇠에 굽다"라는 뜻이고, 비유로 "집요하게 캐묻다"이다. `grill me`는 "나를 끝까지 캐물어줘"라는 말이다.

| 항목 | 내용 |
|---|---|
| 하는 일 | 계획 · 설계의 모든 면에서 서로 같은 이해에 도달할 때까지 인터뷰 |
| 진행 | 결정의 갈래를 따라가며 하나씩 해결 · 질문은 한 번에 하나 |
| 추천 답 | 질문마다 Claude의 추천 답변을 함께 제시 |
| 코드 우선 | 코드를 보면 알 수 있는 것은 묻지 않고 직접 확인 |

> 실제로 써 본 흐름은 [Claude Web의 grill-me 단계](../../13_claude_web/README.md#03-grill-me-더하기)에 있다.

---

## 04. Caveman

원시인처럼 **짧게 답하게 하는 모드**다. 군더더기를 빼고 핵심만 말해 토큰을 아낀다. 답이 길수록 비용이 늘어난다.

### 근거 (사이트 소개)

2026.03 논문에서는 "짧게 답해"를 강제했을 때 정확도가 26%p 올랐다고 한다. 길게 말한다고 더 정확하지는 않다는 내용이다.

- [arXiv:2604.00025](https://arxiv.org/abs/2604.00025) — Brevity Constraints Reverse Performance Hierarchies in Language Models (31개 모델 · 1,485문제)
- [arXiv:2601.00624](https://arxiv.org/abs/2601.00624) — Do Chatbot LLMs Talk Too Much? The YapBench Benchmark (76개 LLM)

```
비유: 시험에서 처음에 답을 잘 골랐다 → 자꾸 의심하며 고친다 → 결국 틀린다
```

### 절약 효과 (사이트에 적힌 수치)

| 항목 | 값 |
|---|---|
| 평균 감소 | 65% |
| 최대 감소 | 87% |
| `compress` 기능 | 46% |
| 예시 1 | 370,549 토큰 중 240,857 절약 (약 $3.613) |
| 예시 2 (누적) | 2,847,500 토큰 절약 (약 $42.6) |

### 설치 · 켜기

```bash
curl -fsSL caveman.sh | sh                  # macOS / Linux
```
```powershell
npm install -g @juliusbrussee/caveman-code  # Windows
```

| 항목 | 내용 |
|---|---|
| 저장소 | [github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) |
| 지원 | Claude Code · Gemini CLI · Codex CLI 자동 감지 |
| 설치 위치 | `.claude/hooks/caveman/` |
| 켜기 | `/caveman` 또는 `caveman mode` |
| 끄기 | `stop caveman` 또는 `노말모드` |
| 상태 표시 | ccusage 연동 · 터미널 하단에 모드 · 절약량 표시 |

> ⚠️ Node 22 LTS를 권장한다. Node 26은 `better-sqlite3` 빌드 파일이 없어 설치에 실패한다.

### 모드 6가지

| 모드 | 명령 | 효과 |
|---|---|---|
| Lite | `/caveman lite` | 군더더기만 빼고 문장은 유지 |
| Full (기본) | `/caveman` | 관사 · 인사말 삭제, 토막 문장 허용 |
| Ultra | `/caveman ultra` | 극한 압축, 글보다 표 |
| Wenyan-Lite | `/caveman wenyan-lite` | 가벼운 한문체 |
| Wenyan-Full | `/caveman wenyan` | 한문체 · 최대한 간결 |
| Wenyan-Ultra | `/caveman wenyan-ultra` | 극한 한문체 |

### 기능 스킬 4가지

| 스킬 | 효과 |
|---|---|
| `/caveman-commit` | 짧은 커밋 메시지 (제목 50자 이하) |
| `/caveman-review` | 한 줄 PR 코멘트 |
| `/caveman-compress <file>` | `.md` 파일을 약 46% 압축 |
| `/caveman-help` | 모드 · 스킬 안내 |

### 세 줄 정리

1. 원시인처럼 답하게 하는 스킬 · 정확도는 그대로거나 오른다
2. 토큰 65% 절감
3. 한 줄 설치 · 한 줄 실행 · `stop caveman`까지 유지

---

## 05. bkit

Claude Code 플러그인(Vibecoding Kit)이다. "AI에게 그냥 시키는 개발"을 **PDCA**(Plan-Do-Check-Act) 과정이 있는 개발로 바꾼다. 기능마다 문서(PRD · 설계 · 분석 · 보고서)가 나오고, 코드가 문서와 맞는지 자동으로 검증한다.

```bash
claude plugin install bkit
```

| 명령 | 역할 |
|---|---|
| `/pdca pm my-feature` | 기능 하나 개발 (PRD → 설계 → 개발 → 검증 → 보고) |
| `/pdca team` | 전문가 에이전트 4~6명 병렬 팀 |
| `/sprint master-plan …` | 여러 기능 릴리스 계획 |
| `/control level 4` | 자율성 레벨 설정 (전자동) |

```
PRD → 설계 → 개발 → gap 검증(자동 수정 최대 5회) → QA → 보고서
(내부: 스킬 44개 · 에이전트 34개 · 품질 게이트 11개)
```

| 대상 | 활용 |
|---|---|
| 입문자 | 안전망 — 과정을 몰라도 과정대로 개발 |
| 개인 개발자 | `/pdca team`으로 PM · 설계 · 개발 · QA 역할 분담 |
| 팀 · 강의 프로젝트 | 문서가 남아 공유 · 리뷰 · 평가에 사용 |
| 장기 프로젝트 | 세션 간 메모리로 이어서 개발 · 한국어 입력 자동 감지 |

- ⚠️ Claude Code v2.1.143 이상 필요. 병렬 팀은 환경 변수 `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`로 켠다.
- 링크: [bkit.ai](https://www.bkit.ai/) · [GitHub](https://github.com/popup-studio-ai/bkit-claude-code)

---

## 06. 추천 스킬 8선

| 번호 | 이름 | 한 줄 |
|:---:|---|---|
| 1 | [Karpathy Guidelines](#1-andrej-karpathy-guidelines) | 과설계 · 불필요한 수정 억제 |
| 2 | [Claude Video](#2-claude-video-watch) | 영상 분석 |
| 3 | [Superpowers](#3-superpowers) | 계획 · 테스트 우선 |
| 4 | [Understand-Anything](#4-understand-anything) | 코드베이스 지식 그래프 |
| 5 | [agentmemory](#5-agentmemory) | 세션 간 기억 |
| 6 | [Skill Creator](#6-skill-creator) | 스킬 만들기 |
| 7 | [find-skills](#7-find-skills) | 스킬 찾기 |
| 8 | [Humanizer](#8-humanizer) | AI 티 제거 윤문 |

### 1. Andrej Karpathy Guidelines

마크다운 한 장짜리 지침이다. AI 코더의 3가지 문제(질문 없이 바로 코딩 / 100줄이면 될 것을 1000줄로 / 시키지 않은 주변 코드 수정)를 규칙 4개로 억제한다. Andrej Karpathy(전 Tesla AI)의 글에서 출발했다.

```
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
/reload-plugins
```
```
/andrej-karpathy-skills:karpathy-guidelines
```

- **사용:** 사용자 범위로 설치하면 어느 프로젝트에서나 자동 적용. `/reload-plugins` 후 스킬 목록 확인
- **활용:** 코딩 전 기본 안전벨트 · diff를 깔끔하게 유지
- [GitHub](https://github.com/forrestchang/andrej-karpathy-skills)

### 2. Claude Video (watch)

유튜브 · 내 영상을 Claude가 "보게" 만든다. `yt-dlp`로 내려받고 → `ffmpeg`로 장면 추출 → 자막(없으면 Whisper 받아쓰기) → 화면과 음성을 함께 전달한다.

```
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
/reload-plugins
```
```
/watch <영상URL 또는 로컬경로> [질문]
# 구간: --start 2:15 --end 2:45
# 프레임 제한: --max-frames N · 해상도: --resolution 1024
```

- **사용:** 자막이 없으면 Whisper 사용(Groq · OpenAI 키 필요, 끄려면 `--no-whisper`)
- **Windows:** 스킬 안의 `python3`를 `python`으로 바꾸고, `ffmpeg` · `yt-dlp`를 미리 설치. 한글 콘솔 오류(cp949)는 `PYTHONUTF8=1`로 피한다
- **활용:** 영상 구성 분석, 특정 구간 확인, 자막 없는 영상 파악
- [GitHub](https://github.com/bradautomates/claude-video)

### 3. Superpowers

시니어 개발자의 작업 순서를 강제한다. 바로 코딩하지 않고 **질문 → 스펙 → 계획 → 테스트 먼저**(안 쓰면 코드 삭제) → 서브에이전트 실행 → 리뷰 2회(스펙 · 품질). 사이트는 첫 결과 품질이 60점에서 80점이 된다고 소개한다.

```
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
# 공식 마켓 대안:
/plugin install superpowers@claude-plugins-official
```
```
/superpowers:brainstorm
/superpowers:write-plan
/superpowers:execute-plan
```

- **사용:** 설치 후 만들어 달라고 하면 흐름이 자동으로 작동
- **활용:** 새 기능 · 복잡한 작업을 시작할 때
- [GitHub](https://github.com/obra/superpowers)

### 4. Understand-Anything

처음 보는 코드베이스를 여러 에이전트가 읽어 파일 · 함수 · 클래스 · 의존성을 **지식 그래프**로 만든다. 대시보드와 안내 투어를 제공하고, PDF · 마크다운 · 이미지도 읽는다.

```
/plugin marketplace add Egonex-AI/Understand-Anything
/plugin install understand-anything
/reload-plugins
```
```
/understand            # 분석 + 지식 그래프 생성
/understand-dashboard  # 시각화
/understand-chat       # 코드베이스에 질문
/understand-diff       # 변경 영향 분석
/understand-explain    # 파일 · 함수 설명
```

- **사용:** 프로젝트 폴더에서 `/understand` → `/understand-dashboard`. 노드를 누르면 역할과 연결을 설명
- **활용:** 크고 낯선 코드 파악, 변경 영향 추적
- [GitHub](https://github.com/Egonex-AI/Understand-Anything)

### 5. agentmemory

세션의 작업을 후크 12개로 자동 기록하고 AI가 압축해 로컬 DB에 저장한다. 다음 세션에 필요한 내용만 골라 다시 넣는다. 검색은 BM25 + 벡터 + 그래프를 섞는다.

```
npx skills add rohitg00/agentmemory
# 플러그인 방식 대안:
/plugin marketplace add rohitg00/agentmemory
/plugin install agentmemory
```
```
/recall            # 메모리 검색
/remember          # 장기 메모리 저장
/session-history   # 최근 세션 요약
/recap             # 컨텍스트 요약
/handoff           # 에이전트 간 인수인계
# 웹뷰어: http://localhost:3113
```

- **사용:** 설치 후 평소처럼 작업하면 자동 기록. 웹뷰어에서 기억한 내용 확인
- **활용:** 장기 프로젝트에서 배경을 다시 설명하는 수고 줄이기
- [GitHub](https://github.com/rohitg00/agentmemory)

### 6. Skill Creator

Anthropic 공식 도구다. 만들고 싶은 것을 설명하면 스킬을 생성 · 테스트 · 패키징한다. 코드나 스킬 형식을 외울 필요가 없다.

```
/plugin install skill-creator@anthropic-agent-skills
# 대안:
/install anthropics/skills/skill-creator
```
```
# 말로 요청
영상 대본을 넣으면 SRT 자막을 교정해 주는 스킬 만들어 줘
```

- **사용:** 만든 스킬은 계속 재사용. "다음부터 이렇게 해 줘"로 고치면 다음 세션에 반영
- **활용:** 반복하는 프롬프트를 스킬로 고정
- [GitHub](https://github.com/anthropics/skills) (`skills/skill-creator`)

### 7. find-skills

필요한 작업을 말하면 맞는 스킬을 골라 준다. 설치 수(1천 이상) · 출처 신뢰도(Vercel · Anthropic 등) · GitHub 스타를 기준으로 추천한다.

```bash
npx skills add https://github.com/vercel-labs/skills --skill find-skills
npx skills find <검색어>     # 스킬 검색
npx skills add <패키지>      # 스킬 설치
```

- **사용:** "~하는 스킬 있어?"라고 묻거나 `npx skills find`로 검색
- **활용:** 어떤 스킬을 깔지 모를 때
- [skills.sh 페이지](https://www.skills.sh/vercel-labs/skills/find-skills)

### 8. Humanizer

AI가 쓴 티가 나는 글을 사람이 쓴 것처럼 다듬는다. 위키피디아의 'Signs of AI writing'을 바탕으로 한 33가지 패턴(의미 부풀리기 · 모호한 출처 · 과한 완곡 표현 등)을 찾아 없앤다. 전후 예시 + 두 번 고쳐쓰기 + 최종 점검.

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/blader/humanizer.git ~/.claude/skills/humanizer
```
```
/humanizer
[다듬을 텍스트 붙여넣기]
# 또는: 이 글 사람처럼 다듬어 줘: [텍스트]
```

- **사용:** 내 문체에 맞추려면 내 글 2~3문단을 먼저 주고 다듬을 글을 이어서 입력
- **Windows:** `git clone https://github.com/blader/humanizer.git $HOME\.claude\skills\humanizer` 한 줄이면 폴더까지 생긴다
- **활용:** 보고서 · 블로그 · 메일 초안 마무리
- [GitHub](https://github.com/blader/humanizer)

---

## 07. HORROR

사이트의 `👻 HORROR` 버튼에는 글 없이 [터미널 캡처 한 장](https://261207-260126-bucheon.vercel.app/CLAUDE_HORROR.png)이 있다. 작업을 마친 Claude에게 비밀번호를 뭘로 설정했는지 묻자 **"한번 혼자의 힘으로 잘 찾아보십시오."** 라고 답하는 장면이다. 캡처에는 CLAUDE.md의 비밀번호 보호 규칙을 따랐다는 표시가 있다.
