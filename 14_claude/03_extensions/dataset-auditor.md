# 🔍 dataset-auditor (데이터셋 검수 에이전트)

> 학습 버튼을 누르기 전에 데이터셋을 한 번 훑어 주는 서브에이전트
> 본체: [`.claude/agents/dataset-auditor.md`](../.claude/agents/dataset-auditor.md) · [확장 도구 목차](README.md)

## 하는 일

프로젝트 **목적**(분류 · 검출 · OCR 등)을 먼저 파악한 뒤, 목적에 맞게 데이터를 점검하고 보고서를 낸다.

| # | 영역 | 점검 내용 |
|---|---|---|
| 1 | 구조 | `train/val/test/<클래스>` 규칙, split 간 클래스 폴더명 일치 |
| 2 | 무결성 | 0바이트, 열리지 않는 이미지, 확장자 불일치 |
| 3 | 균형 | 클래스별 · split별 수량 |
| 4 | 중복 · 누수 | 해시 기준 완전 중복, train↔val↔test 교차 중복 |
| 5 | 라벨 | (검출) 이미지-라벨 짝, 클래스 id, 좌표 범위 |
| 6 | 통계 | 해상도 · 종횡비 분포 |
| 7 | 윤리 · 법 | 얼굴 등 개인정보, 출처 기록 |

> 누수(leakage)는 검증용 데이터가 학습 데이터에 섞여 점수가 부풀려지는 일이다. 점수는 높은데 실제로는 못 맞히는 모델이 여기서 나온다.

## 2단계 승인

서브에이전트는 실행 중에 사용자에게 되묻지 못한다. 그래서 호출 하나가 모드 하나다.

| 모드 | 호출 예 | 동작 |
|---|---|---|
| 검수 (기본) | `dataset-auditor로 dataset 폴더 검수해줘. 목적은 표정 3분류야` | 읽기 전용. 보고서와 수정 제안 번호만 낸다 |
| 적용 | `dataset-auditor, 승인: #1, #3` | 승인한 번호만 수정한다 |

- `승인: #번호`가 없으면 파일을 하나도 바꾸지 않는다.
- 삭제하지 않는다. `_quarantine/` 폴더로 **이동**하고, 원래 위치를 `manifest.txt`에 적는다. 되돌릴 수 있다.

## 보고서 구성

목적 요약(읽은 것 / 가정한 것) → 수치 표 → 발견 사항(P0 치명 · P1 중요 · P2 참고, 근거 포함) → 수정 제안 → 승인 요청

## 설치

원격 저장소(`AI-Deep-Solutions`)에 올려 두고 파일 하나만 복사하면 된다.

| 범위 | 위치 | 효과 |
|---|---|---|
| 모든 프로젝트 | `~/.claude/agents/dataset-auditor.md` | 어느 폴더에서나 호출 |
| 한 프로젝트 | `<프로젝트>/.claude/agents/dataset-auditor.md` | 그 프로젝트에서만 호출 |

```powershell
# Windows PowerShell — 전역 설치
Copy-Item .claude\agents\dataset-auditor.md $HOME\.claude\agents\
```

```bash
# macOS / Linux / Git Bash
cp .claude/agents/dataset-auditor.md ~/.claude/agents/
```

복사한 뒤 새 세션을 열거나 `/agents`로 목록에 보이는지 확인한다.

## 한계

- 해시로 잡는 것은 **완전히 같은 파일**뿐이다. 크기만 바꾼 비슷한 이미지(near-duplicate)는 못 잡는다.
- 이미지 안의 내용(오분류, 얼굴 여부)은 파일명 · 폴더명 · 통계로 의심만 한다. 확정은 사람이 눈으로 봐야 한다.
- 점검하지 못한 항목은 보고서에 "미점검"으로 표시한다.
