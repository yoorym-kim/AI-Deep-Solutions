# 🐛 dataset-audit (데이터셋 검수 스킬 + 에이전트)

> 학습 버튼을 누르기 전에 데이터셋을 한 단계씩 같이 훑어 주는 책벌레 "먹물"
> 구성: [`/dataset-audit` 스킬](../.claude/skills/dataset-audit/SKILL.md) + [`dataset-auditor` 에이전트](../.claude/agents/dataset-auditor.md) · [확장 도구 목차](README.md)

## 왜 둘로 나눴나

서브에이전트는 한 번 실행되면 사용자에게 중간에 질문하지 못하고 최종 보고서만 돌려준다. 그래서 역할을 나눴다.

| 구성 | 역할 | 대화 |
|---|---|---|
| `/dataset-audit` 스킬 | 질문 · 기준 설명 · 선택지 · 승인 받기 | 메인 대화에서 직접 한다 |
| `dataset-auditor` 에이전트 | 해시, 이미지 열기 같은 무거운 측정과 승인된 수정 | 하지 않는다 (측정만) |

## 사용법

```
/dataset-audit 05_yolo/01_basic/make_cls_yolo_model/expression_cls/dataset
```

경로를 생략하면 근처에서 후보를 찾아 고르게 한다.

## 진행 단계

| 단계 | 하는 일 | 내가 하는 것 |
|:---:|---|---|
| 1 | 먹물 인사 (ASCII) | - |
| 2 | 목적 확인. 폴더 · `README`에서 읽은 것은 묻지 않고 확인만 한다 | 빈 칸만 선택지로 답 |
| 3 | 7개 영역의 검수 기준과 이유 설명 | 점검할 영역 고르기 |
| 4 | 2~3개 영역씩 측정. 문제가 나오면 멈추고 결과를 풀어 준다 | 계속 · 자세히 · 멈추기 |
| 5 | 종합 보고서 (P0 치명 · P1 중요 · P2 참고) | - |
| 6 | 수정 후보에 번호를 붙여 보여 주고 승인받는다 | 번호 고르기 → 한 번 더 확인 |

질문은 한 번에 하나, 선택지는 2~4개, 추천 답이 맨 위에 있다.

## 검수 영역

| # | 영역 | 점검 내용 |
|---|---|---|
| 1 | 구조 | `train/val/test/<클래스>` 규칙, split 간 폴더명 일치 |
| 2 | 무결성 | 0바이트, 열리지 않는 이미지, 확장자 불일치 |
| 3 | 균형 | 클래스별 · split별 수량 |
| 4 | 중복 · 누수 | 해시 기준 완전 중복, train↔val↔test 교차 중복 |
| 5 | 라벨 | (검출) 이미지-라벨 짝, 클래스 id, 좌표 범위 |
| 6 | 통계 | 해상도 · 종횡비 분포 |
| 7 | 윤리 · 법 | 얼굴 등 개인정보, 출처 기록 |

> 누수(leakage)는 검증용 데이터가 학습 데이터에 섞여 점수가 부풀려지는 일이다. 점수는 높은데 실제로는 못 맞히는 모델이 여기서 나온다.

## 안전장치

- 승인 번호가 없으면 파일을 하나도 바꾸지 않는다.
- 삭제하지 않는다. `_quarantine/` 폴더로 **이동**하고, 원래 위치를 `manifest.txt`에 적는다. 되돌릴 수 있다.
- 에이전트는 호출 사이에 기억을 유지하지 못한다. 그래서 스킬이 번호별 **대상 경로와 동작**을 매번 함께 넘기고, 정의가 없으면 에이전트는 적용하지 않는다.
- 에이전트를 단독으로 불러도 된다. `영역:` 이나 `승인:` 없이 부르면 7개 영역 전체를 읽기 전용으로 검수하고 보고서만 낸다.

## 설치

원격 저장소(`AI-Deep-Solutions`)에서 **파일 두 개**를 복사한다.

| 파일 | 전역 설치 위치 | 프로젝트 설치 위치 |
|---|---|---|
| `.claude/agents/dataset-auditor.md` | `~/.claude/agents/` | `<프로젝트>/.claude/agents/` |
| `.claude/skills/dataset-audit/SKILL.md` | `~/.claude/skills/dataset-audit/` | `<프로젝트>/.claude/skills/dataset-audit/` |

```powershell
# Windows PowerShell — 전역 설치
Copy-Item .claude\agents\dataset-auditor.md $HOME\.claude\agents\
New-Item -ItemType Directory -Force $HOME\.claude\skills\dataset-audit | Out-Null
Copy-Item .claude\skills\dataset-audit\SKILL.md $HOME\.claude\skills\dataset-audit\
```

```bash
# macOS / Linux / Git Bash
cp .claude/agents/dataset-auditor.md ~/.claude/agents/
mkdir -p ~/.claude/skills/dataset-audit
cp .claude/skills/dataset-audit/SKILL.md ~/.claude/skills/dataset-audit/
```

복사한 뒤 새 세션을 열고 `/dataset-audit`이 목록에 보이는지, `/agents`에 `dataset-auditor`가 보이는지 확인한다.

## 한계

- 해시로 잡는 것은 **완전히 같은 파일**뿐이다. 크기만 바꾼 비슷한 이미지(near-duplicate)는 못 잡는다.
- 이미지 안의 내용(오분류, 얼굴 여부)은 파일명 · 폴더명 · 통계로 의심만 한다. 확정은 사람이 눈으로 봐야 한다.
- 점검하지 못한 항목은 보고서에 "미점검"으로 표시한다.
