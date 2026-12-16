# 🐍 Anaconda

> 프로젝트마다 독립된 파이썬 환경 만들기 — 설치 · 가상환경 · 공유
> 출처: [Anaconda — 학습 허브](https://261207-260126-bucheon.vercel.app/anaconda.html)

## 📑 목차

| STEP | 주제 | 핵심 |
|:---:|---|---|
| 01 | [Anaconda란?](#01-anaconda란) | 가상환경 = 프로젝트별 방 |
| 02 | [설치하기](#02-설치하기) | Add to PATH · `conda --version` |
| 03 | [가상환경 관리](#03-가상환경-관리) | `create` · `activate` · `remove` |
| 04 | [pip 라이브러리 설치](#04-pip-라이브러리-설치) | `pip install` |
| 05 | [환경 내보내기 & 공유](#05-환경-내보내기--공유) | `environment.yml` · `requirements.txt` |
| 06 | [트러블슈팅](#06-트러블슈팅-powershell에-base가-안-보일-때) | PowerShell에 `(base)`가 안 보일 때 |

---

## 01. Anaconda란?

프로젝트별로 독립된 "방(가상환경)"을 만들어 주는 관리자. 방끼리는 서로 간섭하지 않는다.

| 집 비유 | 코딩 |
|---|---|
| 집 | 내 컴퓨터 |
| 방 (주방 · 거실 · 안방) | **가상환경** (프로젝트마다 하나) |
| 방마다 다른 도구 | 환경마다 다른 라이브러리 · 버전 |
| 집 관리자 | **Anaconda** |

📚 출처: [Anaconda 공식 사이트](https://www.anaconda.com) · [Anaconda 아카이브](https://repo.anaconda.com/archive/)

### 용어

- **가상환경** — 프로젝트 전용으로 분리된 Python + 라이브러리 묶음
- **라이브러리** — 남이 만들어 둔 코드 묶음 (예: numpy, pandas)

---

## 02. 설치하기

설치 파일을 받아 순서대로 설치하고, 터미널에서 버전을 확인한다.

### Windows 설치 순서

1. **다운로드**: `Anaconda3-…-Windows-x86_64.exe`
2. **더블클릭**: Next → I Agree → Just Me
3. **경로**: 기본값 그대로 Next
4. **Add to PATH 체크** → Install (꼭 체크할 단계)

### 설치 확인

```bash
conda --version
conda info
python --version
```

📚 출처: [Anaconda 다운로드 아카이브](https://repo.anaconda.com/archive/)

---

## 03. 가상환경 관리

프로젝트마다 가상환경을 만들고, 들어가서 작업하고, 나온다.

### 한눈에 보기

```
생성(create) → 들어가기(activate) → 작업(pip install) → 나오기(deactivate) → 삭제(env remove)
```

### 환경 생성

기본 형식:

```bash
conda create -n 환경이름 python=3.11
```

우리 과정 환경:

```bash
conda create -n bucheon python=3.11
```

### 활성화 / 비활성화

```bash
conda activate bucheon
conda deactivate
```

### 환경 목록 / 삭제

```bash
conda env list
conda env remove -n bucheon
```

### 버전 확인

```bash
python --version
conda --version
```

### Anaconda 유지보수

```bash
conda info
conda update conda
conda clean --all
```

---

## 04. pip 라이브러리 설치

필요한 라이브러리는 **활성화한 환경 안에서** `pip install`로 설치한다.

### 기본 설치

```bash
pip install library-name
```

### 고급 명령어

```bash
# 다중 설치
pip install library1 library2 library3

# 파일에서 설치
pip install -r requirements.txt

# 특정 버전 설치
pip install library==1.2.3

# 업그레이드
pip install --upgrade library

# 라이브러리 목록 조회
pip list
```

---

## 05. 환경 내보내기 & 공유

`environment.yml` 파일 하나로 팀원이 같은 환경을 그대로 복원할 수 있다.

```
내 환경 → env export → environment.yml → 팀원에게 전달 → env create -f → 같은 환경 복원
```

### 환경 내보내기

```bash
conda env export > environment.yml
```

### 환경 복원

```bash
conda env create -f environment.yml
```

### 의존성 추출 (pip freeze & pipreqs)

설치된 라이브러리 목록을 `requirements.txt`로 저장한다.

```bash
# 목록 출력
pip freeze

# 파일로 저장
pip freeze > requirements.txt

# pipreqs: 실제 import한 의존성만 자동 추출
pip install pipreqs
pipreqs --force --savepath=requirements.txt .
```

---

## 06. 트러블슈팅: PowerShell에 (base)가 안 보일 때

### ① conda를 PowerShell에 초기화 (Anaconda Prompt에서)

```bash
conda init powershell
```

### ② 스크립트 실행 오류(profile.ps1 로드 실패)가 뜰 때

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

실행 후 터미널을 닫고 새로 열면 `(base) PS C:\...>`로 표시된다.

### ③ 자동으로 base가 붙는 게 싫을 때

```bash
conda config --set auto_activate_base false
```
