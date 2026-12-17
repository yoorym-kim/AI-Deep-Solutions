# 📦 GitHub × Claude Code 입문

> 내 코드를 인터넷에 보관하고, Claude · 친구들과 같이 고치기
> 출처: [Claude Code — 학습 허브](https://261207-260126-bucheon.vercel.app/claude.html)를 공부하며 정리 · [전체 목차](../README.md)

## 📑 목차

| STEP | 주제 | 핵심 |
|:---:|---|---|
| 01 | [이 가이드로 하는 일](#01-이-가이드로-하는-일) | 약 90분 |
| 02 | [GitHub란](#02-github란) | Git ≠ GitHub |
| 03 | [준비물](#03-준비물) | Mac · Windows |
| 04 | [계정 만들기](#04-계정-만들기) | 2단계 인증 |
| 05 | [Git 설치](#05-git-설치) | `git config` |
| 06 | [토큰으로 연결](#06-토큰으로-연결) | PAT |
| 07 | [Claude Code 설치](#07-claude-code-설치) | 첫 실행 |
| 08 | [첫 저장소](#08-첫-저장소) | `git clone` |
| 09 | [Claude로 GitHub 쓰기](#09-claude로-github-쓰기) | commit · push |
| 10 | [Pull Request](#10-pull-request) | branch · merge |
| 11 | [Issue와 협업](#11-issue와-협업) | `Fixes #12` |
| 12 | [`@claude` 자동응답](#12-claude-자동응답) | GitHub Action |
| 13 | [자주 막히는 문제](#13-자주-막히는-문제) | 오류 해결 |
| 14 | [용어와 다음 단계](#14-용어와-다음-단계) | 용어 사전 |

### 🧩 흐름 한눈에

```
clone(내려받기) → 수정 → commit(기록) → push(올리기) → PR(검토 요청) → merge(합치기)
```

---

## 01. 이 가이드로 하는 일

1. 내 프로젝트 저장소(repo) 만들기
2. 내 컴퓨터에 코드를 내려받아(clone) 수정하기
3. Claude Code에게 "이거 고쳐줘" 부탁하기
4. 수정한 내용을 올리고(push) 검토 요청(PR)
5. 댓글에 `@claude`만 적어도 AI가 자동으로 코드 수정

| 구간 | 예상 시간 |
|---|---|
| 가입 · 설치 | 약 50분 |
| 첫 저장소 · PR | 약 30분 |
| Claude Action | 약 15분 |

> 한 번에 안 해도 된다. 단계 끝의 ✅ 체크포인트에서 쉬어 가면 된다.

---

## 02. GitHub란

| GitHub가 해주는 일 | 비유 |
|---|---|
| 파일을 인터넷에 보관 | 구글 드라이브 |
| 예전 버전으로 되돌리기 | 타임머신 |
| 여럿이 같이 작업 | 협업 노트 |

| | 정체 | 비유 |
|---|---|---|
| Git | 내 컴퓨터에서 변경 내용을 저장하는 기록 프로그램 | 일기장 |
| GitHub | 그 기록을 인터넷에 올려 두는 서비스 | 일기장을 보관하는 도서관 |

Claude Code를 GitHub와 연결해 두면 "방금 만든 코드를 GitHub에 올려줘"까지 한 번에 된다.

✅ GitHub가 무엇인지 한 문장으로 설명할 수 있다.

---

## 03. 준비물

| 구분 | 필요한 것 |
|---|---|
| 공통 | 이메일 주소 · 인터넷 · 디스크 5GB 이상 · 비밀번호와 토큰을 적어 둘 메모 앱 |
| 🍎 macOS | 11(Big Sur) 이상 권장 · 관리자 비밀번호 · 터미널 앱 |
| 🪟 Windows | 10(1909 이상) 또는 11 · 관리자 계정 · PowerShell 또는 Windows Terminal |

> 💡 학교 · 회사 컴퓨터에서 설치가 막히면 IT 담당자에게 "Git, Claude Code 설치를 허용해 달라"고 요청한다.

---

## 04. 계정 만들기

[github.com/signup](https://github.com/signup)에서 시작한다.

```
① 이메일 입력 → ② 비밀번호(15자 이상 권장) → ③ 사용자 이름(영어) → ④ 로봇 확인 + 메일 인증 8자리
```

> ⚠️ 사용자 이름은 인터넷에 그대로 보인다. 영문 · 숫자(`hong-gildong`)로, 8~15자를 권장한다. 바꾸기 어렵고 욕설 · 민감한 단어는 쓰지 않는다.

### 2단계 인증(2FA)

`Settings → Password and authentication → Two-factor authentication → Enable` 후 Google Authenticator 앱으로 QR을 찍는다. **백업 코드 16개는 안전한 곳에 저장한다.** 휴대폰을 잃어버리면 이것으로만 들어갈 수 있다.

| 요금 | 용도 |
|---|---|
| Free (0원) | 개인용으로 충분 |
| Pro (월 약 5,000원) | 나중에 팀 단위로 쓸 때 |

✅ github.com에 로그인되고 오른쪽 위에 내 프로필 사진이 보인다.

---

## 05. Git 설치

| OS | 방법 |
|---|---|
| 🍎 macOS | `xcode-select --install` → 창에서 설치 (약 5분) · Homebrew가 있으면 `brew install git` |
| 🪟 Windows | [git-scm.com](https://git-scm.com/download/win)에서 64-bit 설치 파일 → 대부분 Next · 기본 브랜치는 `main` 권장 |

```bash
git --version                                      # 버전이 나오면 성공
git config --global user.name "홍길동"
git config --global user.email "hong@example.com"  # GitHub 가입 이메일과 같게
```

✅ `git --version`에 오류가 없다.

---

## 06. 토큰으로 연결

컴퓨터가 GitHub에 접속하려면 열쇠가 필요하다. 초보자는 **HTTPS + 개인 액세스 토큰(PAT)** 방식을 권장한다.

### ① 토큰 발급

[github.com/settings/tokens](https://github.com/settings/tokens) → `Generate new token (classic)` → Note(이름) · Expiration `90 days` · scope는 `repo`만 → `Generate token`

> ⚠️ 토큰은 비밀번호와 같다. **화면을 닫으면 다시 볼 수 없으니** 바로 복사한다. 메신저로 보내거나 사진으로 저장하지 말고 비밀번호 관리 앱에 둔다.

### ② 연결 확인

```bash
git clone https://github.com/octocat/Hello-World.git
```

`Username`에는 GitHub 이름, `Password`에는 **비밀번호가 아니라 토큰**을 넣는다. Mac은 키체인, Windows는 Credential Manager가 기억한다.

✅ 남의 저장소를 내려받을 수 있다.

---

## 07. Claude Code 설치

| OS | 사이트의 방법 |
|---|---|
| 🍎 macOS | `brew install --cask claude-code` 또는 [claude.com/claude-code](https://claude.com/claude-code)에서 `.dmg` |
| 🪟 Windows | 위 사이트에서 `.exe` 설치 파일 → 더블클릭 → Next |

> 💡 공식 설치 문서의 Windows 권장 방법은 PowerShell에서 `irm https://claude.ai/install.ps1 | iex`다. `winget install Anthropic.ClaudeCode`도 된다.

```
새 폴더로 이동 → claude 입력 → 브라우저 로그인 → "Allow Claude Code" → /help로 확인
```

✅ `claude` 명령으로 AI와 대화할 수 있다.

---

## 08. 첫 저장소

### ① GitHub에서 만들기

[github.com/new](https://github.com/new) → `Repository name: my-first-repo` · `Add a README` 체크 · `License: MIT` → `Create repository`

| 공개 범위 | 볼 수 있는 사람 | 쓰는 곳 |
|---|---|---|
| 🔓 Public | 인터넷의 모든 사람 | 포트폴리오 · 오픈소스 |
| 🔒 Private | 나와 초대한 사람 | 회사 일 · 일기 |

> ⚠️ 비밀번호나 개인정보가 들어가면 무조건 Private. (토큰 · API 키는 Private이어도 올리지 않는 것이 안전하다)

### ② 내 컴퓨터로 가져오기

초록색 `Code` 버튼 → HTTPS 주소 복사 후:

```bash
cd ~/Desktop
git clone https://github.com/<내사용자이름>/my-first-repo.git
cd my-first-repo
```

여기서 `claude`를 실행하면 이 폴더가 작업 공간이 된다.

✅ 폴더에 `README.md`가 있고 Claude Code가 실행 중이다.

---

## 09. Claude로 GitHub 쓰기

말로 부탁하면 된다.

```
README.md 맨 위에 "안녕하세요! 제 첫 레포입니다." 인사말 추가해주세요.
```

Claude가 diff(바뀌는 내용)를 보여주고 물으면 `Yes`를 누른다.

| 용어 | 비유 |
|---|---|
| commit | 도시락에 반찬을 담아 뚜껑 덮기 — 덮으면 기록이 남는다 |
| push | 만든 도시락을 GitHub 도서관에 가져다 두기 |

```bash
git add README.md
git commit -m "feat: 인사말 추가"
git push
```

| 자주 쓰는 부탁 | 하는 일 |
|---|---|
| "README에 사용법 섹션 추가해줘" | 파일 편집 |
| "오타 고쳐줘" | 자동 수정 |
| "지금까지 변경한 거 commit 해줘" | `git add` + `commit` |
| "GitHub에 올려줘" | `git push` |

✅ 내가 쓴 글이 GitHub 웹에 보인다.

---

## 10. Pull Request

branch는 **낙서 종이**다. 메인 노트(`main`)가 더러워지지 않게 따로 작업하고, 다 되면 옮긴다(merge).

```
① git checkout -b feature/hello          # 새 브랜치
② Claude에게 수정 + commit 부탁
③ git push -u origin feature/hello       # -u origin은 처음 한 번만
④ PR 열기 → 리뷰 → Merge
```

| PR 여는 방법 | |
|---|---|
| 웹 | 저장소의 노란 띠 `Compare & pull request` → 제목 · 설명 → Create |
| gh CLI | `gh pr create --title "docs: 오늘 날짜 추가" --body "README 하단에 날짜 추가"` |

```bash
git checkout main              # 머지 후 정리 (선택)
git pull
git branch -d feature/hello
```

✅ 첫 PR이 머지되었다.

---

## 11. Issue와 협업

Issue는 **냉장고 앞 메모지**처럼 "고쳐야 할 것"을 붙여 두는 곳이다. 저장소의 `Issues` 탭 → `New issue`.

```
제목: 로그인 버튼이 안 눌립니다

무엇이 문제인가요?
 모바일 사파리에서 로그인 버튼이 반응 없음

어떻게 재현하나요?
 1. iPhone Safari 접속  2. 로그인 탭  3. 아무 일도 안 일어남

예상 동작: 로그인 모달이 떠야 함
```

| 라벨 | 뜻 |
|---|---|
| `bug` | 버그 |
| `enhancement` | 새 기능 |
| `documentation` | 문서 |
| `good first issue` | 초보 환영 |

> PR 본문에 `Fixes #12`라고 쓰면, 머지될 때 12번 Issue가 자동으로 닫힌다.

✅ Issue 1개와 그것을 닫는 PR 1개를 만들었다.

---

## 12. `@claude` 자동응답

PR 댓글에 `@claude 이거 고쳐줘`라고 적으면 Claude가 코드를 고쳐 PR을 올린다.

**사전 준비:** Anthropic API 키 또는 Claude Max · Team 구독, 저장소 관리자 권한. API 키는 [console.anthropic.com](https://console.anthropic.com/settings/keys)에서 발급한다(`sk-ant-...`).

### 방법 A — 공식 앱 설치

1. [github.com/apps/claude](https://github.com/apps/claude)에서 `Install`
2. 저장소 `Settings → Secrets and variables → Actions → New repository secret`
3. Name `ANTHROPIC_API_KEY` · Secret에 키 붙여넣기
4. `.github/workflows/claude.yml` 만들기 (Claude에게 부탁해도 된다)

```yaml
name: Claude Code

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]
  issues:
    types: [opened, assigned]
  pull_request_review:
    types: [submitted]

jobs:
  claude:
    if: |
      (github.event_name == 'issue_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review' && contains(github.event.review.body, '@claude')) ||
      (github.event_name == 'issues' && (contains(github.event.issue.body, '@claude') || contains(github.event.issue.title, '@claude')))
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
      id-token: write
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 1
      - name: Run Claude Code
        uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
```

### 방법 B — Claude Code가 설치

```
/install-github-app
```

대화형 안내를 따라간다.

### 동작 확인

제목이 `@claude 안녕`인 Issue 작성 → 1~2분 뒤 `Actions` 탭에서 실행 → Issue에 Claude가 답글.

> ⚠️ API 키는 호출마다 과금된다(사이트 기준 보통 회당 수십~수백 원). Max · Team 구독은 한도 안에서 추가 비용이 없다. 처음에는 [월 한도](https://console.anthropic.com/settings/limits)를 작게 건다.

✅ `@claude` 한 번으로 AI가 답한다.

---

## 13. 자주 막히는 문제

| 증상 | 원인 · 해결 |
|---|---|
| `Authentication failed` | 비밀번호 자리에 일반 비밀번호를 넣음 → PAT 토큰 넣기 |
| `Permission denied (publickey)` | SSH 키 인증 실패 → [06번](#06-토큰으로-연결)의 HTTPS + PAT 방식으로 |
| `non-fast-forward` (push 거부) | GitHub에 모르는 새 커밋 있음 → `git pull --rebase` 후 `git push` |
| Merge conflict | 같은 줄을 다르게 고침 → Claude에게 해결 방법 물어보기 |
| 토큰 분실 | 다시 볼 수 없음 → 옛 토큰 Delete 후 새로 발급 |
| Claude Action이 안 돔 | Secrets의 키 · `claude.yml`이 `main`에 머지됐는지 · Actions 활성화 · API 한도 확인 |
| 한글 깨짐 (Windows) | `chcp 65001`로 UTF-8 전환 |

---

## 14. 용어와 다음 단계

| 용어 | 뜻 |
|---|---|
| repo | 프로젝트 폴더(저장소) |
| commit | 변경 한 묶음 저장 |
| push | 내 commit을 GitHub로 보내기 |
| pull | GitHub의 새 변경을 받기 |
| branch | 본문과 분리된 작업 공간 |
| merge | 두 branch 합치기 |
| PR | "내 작업 받아주세요" 요청 |
| clone | 저장소를 내 컴퓨터로 내려받기 |
| fork | 남의 저장소를 내 GitHub로 복사 |
| issue | 할 일 메모 · 버그 신고 |

### 다음 단계

- [gh CLI](https://cli.github.com) 깊이 쓰기
- [GitHub Actions](https://docs.github.com/actions) — 테스트 · 빌드 · 배포 자동화
- 명령줄이 어렵다면 GitHub Desktop · Sourcetree
