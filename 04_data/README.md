# 📊 Data

> AI 학습용 데이터 만들기 — 수집 · 촬영 · 자동 수집 · 증강 · 라벨링
> 출처: [Data — 학습 허브](https://261207-260126-bucheon.vercel.app/data.html)

## 📑 목차

| STEP | 주제 | 핵심 도구 | 코드 |
|:---:|---|---|---|
| 01 | [데이터 수집 (공개 데이터)](#01-데이터-수집-공개-데이터) | 공개 데이터 사이트 | - |
| 02 | [데이터 수집 탐구 (과제)](#02-데이터-수집-탐구-과제) | `data_이름.md` 제출 | - |
| 03 | [로컬 데이터 수집 (카메라 촬영)](#03-로컬-데이터-수집-카메라-촬영) | `opencv-python` (cv2) | [v04_03](v04_03_cv2_capture.py) |
| 04 | [함수로 만들기 (def)](#04-함수로-만들기-def) | `def capture_images()` | [v04_04](v04_04_cv2_capture_def.py) |
| 05 | [스케줄 자동 수집 (schedule)](#05-스케줄-자동-수집-schedule) | `schedule` | [v04_05](v04_05_schedule.py) |
| 06 | [데이터 증강 (이미지 변환)](#06-데이터-증강-이미지-변환) | `pillow`, `matplotlib` | [v04_06](v04_06_augmentation.py) |
| 07 | [데이터 라벨링 (위치 기록)](#07-데이터-라벨링-위치-기록) | `ultralytics`, Label Studio, Roboflow | - |

### 📦 설치 명령 모음

```bash
pip install opencv-python        # STEP 03~05 — 카메라 (cv2)
pip install schedule             # STEP 05 — 자동 수집
pip install pillow matplotlib    # STEP 06 — 데이터 증강
pip install ultralytics          # STEP 07 — 자동 라벨링 (YOLO-World)
pip install label-studio         # STEP 07 — 라벨링 도구
```

---

## 01. 데이터 수집 (공개 데이터)

AI 학습에는 예시 사진·영상이 많이 필요하다 — **무료 공개 사이트**에서 받는다

### 한눈에 보기

```
① 공개 데이터 사이트 → ② 다운로드 (CSV · JSON · 이미지) → ③ 내 데이터셋
```

### 5가지 공개 데이터 소스

| | 사이트 | 설명 |
|:---:|---|---|
| 🇰🇷 | [AIhub — aihub.or.kr](https://www.aihub.or.kr/) | 한국 정부가 만든 AI 데이터 모음. 한국어 음성, 이미지, 영상 등 무료로 다운로드 가능 |
| 🧍 | [CrowdHuman — crowdhuman.org](https://www.crowdhuman.org/) | 사람을 탐지하는 AI 학습용 사진 모음. 이미 "어디에 사람이 있는지" 표시가 되어 있음 |
| 🏙️ | [서울 열린데이터광장 — data.seoul.go.kr](https://data.seoul.go.kr/) | 서울시의 다양한 실시간 데이터. CCTV 정보, 교통, 인구 등 |
| 📸 | [Pexels — pexels.com](https://www.pexels.com/) | 고화질 사진·영상을 무료로 사용 가능. 상업적 이용도 허용 |
| 🌍 | [EarthCam — earthcam.com](https://www.earthcam.com/) | 전 세계 실시간 CCTV 영상. 야외 환경 데이터 수집에 활용 |

### 추가 데이터 링크 모음

| | 사이트 | 설명 |
|:---:|---|---|
| 🏛️ | [공공데이터포털 — data.go.kr](https://www.data.go.kr/) | 대한민국 정부 부처 공개 데이터 통합 포털. 100,000개 이상 데이터셋 무료 제공 |
| 🏆 | [Kaggle — kaggle.com/datasets](https://www.kaggle.com/datasets) | 수백만 개 공개 데이터셋과 머신러닝 커뮤니티. 데이터 경진대회 및 노트북 환경 제공 |
| 🤗 | [Hugging Face Datasets — huggingface.co/datasets](https://huggingface.co/datasets) | NLP·컴퓨터 비전 등 최신 AI 모델 학습용 데이터셋 허브. 오픈소스 커뮤니티 운영 |
| 🎓 | [UCI ML Repository — archive.ics.uci.edu](https://archive.ics.uci.edu/) | 머신러닝 연구용 클래식 데이터셋 689종. 분류·회귀 등 전통 ML 벤치마크 모음 |
| 🔍 | [Google Dataset Search](https://datasetsearch.research.google.com/) | 웹상의 2,500만 개 데이터셋을 한 곳에서 검색 가능한 Google 제공 메타 검색 엔진 |
| 🤖 | [Roboflow Universe — universe.roboflow.com](https://universe.roboflow.com/) | 컴퓨터 비전 데이터셋 공유 플랫폼. 200,000개 이상 데이터셋, 1억+ 이미지 보유 |
| 🖼️ | [Open Images Dataset — Google](https://storage.googleapis.com/openimages/web/index.html) | Google이 제공하는 900만 개 이미지 대규모 객체 인식 데이터셋. 라벨·바운딩 박스 포함 |
| 🦁 | [COCO Dataset — cocodataset.org](https://cocodataset.org/) | 객체 감지·분할·캡셔닝용 대규모 컴퓨터 비전 데이터셋. 330,000개 이미지·80개 카테고리 |
| 🌐 | [ImageNet — image-net.org](https://image-net.org/) | 1,400만 개 이미지·20,000개 카테고리의 시각 객체 인식 기준 데이터베이스 |

---

## 02. 데이터 수집 탐구 (과제)

만들고 싶은 서비스를 정하고 필요한 데이터를 탐구한다

### 탐구 질문 (작성 순서)

| # | 항목 | 질문 |
|:---:|---|---|
| 1 | **서비스** | 어떤 서비스를 만들고 싶은가? ← 출발점 — 서비스부터 정한다 |
| 2 | **필요한 데이터** | 서비스를 만들려면 어떤 데이터가 필요한가? |
| 3 | **입력값 · 출력값** | 입력값 → 내 서비스 → 출력값 |
| 4 | **타겟층** | 누가 이 서비스를 쓰는가? |
| 5 | **자유 작성** | 그 외 떠오르는 아이디어 자유롭게 |
| 6 | 📎 **제출** | `data_이름.md` → [구글 드라이브 제출 폴더](https://drive.google.com/drive/folders/1soarCXyEQ_M2sMs-skQhA4rMR7YkYqQW)에 업로드 |

<details>
<summary>📝 과제 작성 템플릿 (data_이름.md)</summary>

```markdown
# 데이터 수집 탐구 — 이름

## 1. 서비스
- 

## 2. 필요한 데이터
- 

## 3. 입력값 · 출력값
- 입력값:
- 출력값:

## 4. 타겟층
- 

## 5. 자유 작성
- 
```

</details>

---

## 03. 로컬 데이터 수집 (카메라 촬영)

웹캠으로 직접 찍어 **나만의 이미지 데이터셋**을 만든다

### 한눈에 보기 — 사진 1장 저장 4단계

| 단계 | 하는 일 | 코드 |
|:---:|---|---|
| 1 | 폴더 준비 | `os.makedirs()` |
| 2 | 카메라 켜기 | `cv2.VideoCapture(0)` |
| 3 | 촬영 · 저장 | `cap.read()` → `cv2.imwrite()` |
| 4 | 카메라 끄기 | `cap.release()` |

> 저장 파일: `captured_images/result_<시간>.jpg` — 이름이 찍은 시간이라 겹치지 않음

### 전체 코드 — 필요한 라이브러리

```python
import cv2          # 카메라를 다루는 도구
import os           # 폴더를 만드는 도구
from datetime import datetime  # 지금 시간을 알려주는 도구
```

### 전체 코드 — 카메라 촬영 후 파일 저장

```python
import cv2
import os
from datetime import datetime

# [1단계] 사진을 저장할 폴더 준비
save_dir = "./captured_images"
os.makedirs(save_dir, exist_ok=True)  # 폴더가 없으면 자동으로 만들어요

# [2단계] 카메라를 켭니다 (0 = 내 컴퓨터의 첫 번째 카메라)
cap = cv2.VideoCapture(0)

# [3단계] 사진 한 장을 찍습니다
success, frame = cap.read()  # success=True면 성공, frame=찍힌 이미지
if success:
    # 사진 파일명: 찍은 시간을 쓰면 여러 장을 찍어도 이름이 겹치지 않아요
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")  # 예: 20260510_143022
    file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")

    # 파일로 저장
    cv2.imwrite(file_path, frame)
    print(f"사진이 저장됐습니다: {file_path}")
else:
    print("카메라를 찾을 수 없어요")

# [4단계] 카메라를 끕니다 (사용 후 반드시 해제)
cap.release()
```

### 코드 설명

| 코드 | 역할 |
|---|---|
| `cv2.VideoCapture(0)` | 카메라 켜기 — `0` = 첫 번째 카메라 |
| `cap.read()` | 카메라에서 사진 한 장 가져오기 |
| `cv2.imwrite()` | 사진을 파일로 저장 |

### 자주 묻는 질문

| 질문 | 답 |
|---|---|
| cv2는 어떻게 설치해요? | 터미널에서 `pip install opencv-python` |
| 사진이 어디에 저장돼요? | 실행한 폴더 안 `captured_images` — 없으면 코드가 자동 생성 |
| 카메라가 두 대면 어떤 번호를 써요? | `VideoCapture(0)` 첫 번째 · `VideoCapture(1)` 두 번째 — 번호를 바꿔 테스트 |
| 사진 여러 장을 한 번에 찍으려면? | `cap.read()` 를 `for`·`while` 반복문 안에 넣는다 |
| `cap.release()`를 빠뜨리면 어떻게 돼요? | 카메라가 켜진 채 남아 다른 프로그램이 못 쓸 수 있다 — **항상 마지막에 끈다** |

📚 출처: [OpenCV — 카메라 영상 다루기](https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html)

### 용어

- **웹캠** — 컴퓨터에 연결된 카메라
- **타임스탬프** — 찍은 시간(예: `20260510_143022`). 파일 이름에 쓰면 여러 장이어도 겹치지 않는다

---

## 04. 함수로 만들기 (def)

03번 촬영 코드 4단계를 **함수 하나로 묶는다** — 이름만 부르면 몇 번이든 다시 찍는다

### 한눈에 보기 — 정의 1번 → 호출 여러 번

```
① 정의 (1번)                  ② 호출 (여러 번)        결과
def capture_images():         capture_images()  →  사진 1장 ┐
  1 폴더 준비                  capture_images()  →  사진 1장 ├→ captured_images 폴더에 저장
  2 카메라 켜기                capture_images()  →  사진 1장 ┘
  3 촬영 · 저장
  4 카메라 끄기
(함수 정의 — 코드 묶음)        (함수 호출)
```

| 구분 | 03 코드 그대로 | 04 함수 |
|---|---|---|
| 실행 | 위 → 아래 1번 | 이름을 부를 때마다 |
| 여러 장 | 코드를 복사해 반복 | `capture_images()` 다시 호출 |
| 다음 단계 | — | 05번 스케줄에 함수 이름을 넘긴다 |

### 전체 코드 — 함수로 만든 촬영 코드

```python
import cv2 # 컴퓨터 비전
import os # OS 접근 관련
from datetime import datetime # 날짜 관련

def capture_images():
    # 1. 저장 디렉토리 설정
    save_dir = "./captured_images" # 사진을 저장할 폴더 경로
    os.makedirs(save_dir, exist_ok=True) # 폴더가 없으면 생성

    # 2. 카메라 연결
    cap = cv2.VideoCapture(0)

    # 3. 프레임 읽기
    success, frame = cap.read()
    if success:
        print("프레임 읽기 성공")
        
        # 현재 시간 기반 파일명 생성
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")
        
        # 이미지 파일 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장 됐습니다. {file_path}")
    else:
        print("프레임 읽기 실패")
        
    # 4. 자원 해제
    cap.release()
    cv2.destroyAllWindows()

# 함수 호출
capture_images()
```

📚 출처: [Python 튜토리얼 — 함수 정의하기](https://docs.python.org/ko/3/tutorial/controlflow.html#defining-functions)

### 용어

- **함수 정의** — `def 이름():` 아래에 실행할 코드를 묶어 이름을 붙이는 것
- **함수 호출** — `이름()` 으로 묶어 둔 코드를 실행하는 것
- **`destroyAllWindows()`** — OpenCV 가 연 창을 모두 닫는다

---

## 05. 스케줄 자동 수집 (schedule)

`schedule` 라이브러리로 04번 함수를 **정해진 간격마다 자동 실행** — 사람이 없어도 사진이 쌓인다

### 한눈에 보기

```
예약 설정 (1번): every(5).seconds.do(capture_images)
        ↓
┌─▶ while True
│     run_pending() → 5초 지났나?
│        ├─ 예    → capture_images() → 사진 1장 저장
│        └─ 아니오
│     time.sleep(1)
└──── 다시 처음으로

촬영 시점: 0초 시작 ── 5초 📸 ── 10초 📸 ── 15초 📸
(시작 직후는 안 찍음)
```

### 설치 (터미널)

```bash
pip install schedule
```

### 전체 코드 — 5초 간격 자동 촬영

```python
import cv2 # 컴퓨터 비전
import os # OS 접근 관련
from datetime import datetime # 날짜 관련
import schedule
import time

# 사진 캡쳐 간격 설정
interval_time = 5 

def capture_images():
    # 1. 저장 디렉토리 설정
    save_dir = "./captured_images" # 사진을 저장할 폴더 경로
    os.makedirs(save_dir, exist_ok=True) # 폴더가 없으면 생성

    # 2. 카메라 연결
    cap = cv2.VideoCapture(0)

    # 3. 프레임 읽기
    success, frame = cap.read()
    if success:
        print("프레임 읽기 성공")
        
        # 현재 시간 기반 파일명 생성
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")
        
        # 이미지 파일 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장 됐습니다. {file_path}")
    else:
        print("프레임 읽기 실패")
        
    # 4. 자원 해제
    cap.release()
    cv2.destroyAllWindows()

# 스케쥴러 설정
schedule.every(interval_time).seconds.do(capture_images)
print(f"{interval_time}초 간격으로 데이터를 수집합니다.")

# 스케쥴러 실행
while True:
    schedule.run_pending() # 예약된 작업 실행
    time.sleep(1) # 1초 대기
```

### 코드 설명

| 코드 | 역할 |
|---|---|
| `schedule.every(interval_time).seconds.do(capture_images)` | 5초마다 `capture_images` 실행을 예약 (1번) |
| `schedule.run_pending()` | 시간이 된 예약 작업만 실행 |
| `time.sleep(1)` | 1초 쉬고 다시 확인 |

> ⏹ `while True` 는 끝나지 않는다 — 멈추려면 터미널에서 **`Ctrl + C`**

📚 출처: [schedule 공식 문서](https://schedule.readthedocs.io/)

### 용어

- **스케줄러** — 정해 둔 시간·간격에 작업을 대신 실행해 주는 도구
- **`.do(함수)`** — 실행할 함수를 넘긴다. **괄호 없이 이름만** 쓴다 (`capture_images`)

---

## 06. 데이터 증강 (이미지 변환)

사진 1장을 **회전·밝기·반전**으로 변형해 학습 데이터를 늘리는 기법

### 한눈에 보기 — 원본 1장 → 3장

```
원본 1장 — Image.open()
   ├─▶ 회전 90°   — img.rotate(90)
   ├─▶ 밝기 50%   — Brightness.enhance(0.5)
   └─▶ 좌우 반전  — ImageOps.mirror()
→ 새로 생긴 학습 이미지 → 원본 포함 4장
```

### 설치 (터미널)

```bash
pip install pillow matplotlib
```

### 전체 코드 — 필요한 라이브러리

```python
from PIL import Image, ImageEnhance, ImageOps   # Pillow — 이미지 열기·변환·저장 라이브러리
import matplotlib.pyplot as plt                 # matplotlib — 그래프·이미지를 화면에 그려 보여주는 시각화 라이브러리
```

### 전체 코드 — 3가지 변환 방법

```python
from PIL import Image, ImageEnhance, ImageOps   # Pillow — 이미지 열기·변환·저장 라이브러리
import matplotlib.pyplot as plt                 # matplotlib — 그래프·이미지를 화면에 그려 보여주는 시각화 라이브러리

# [1단계] 이미지 불러오기 — PNG·JPG 모두 가능
img = Image.open("파일(이미지, 동영상, HTTP등) 경로 입력")
img = img.convert("RGB")   # PNG 투명 채널(RGBA) 제거 — 안 하면 .jpg 저장에서 오류

# [2단계] 회전 — 90도 반시계 방향
img_rotated = img.rotate(90)

# [3단계] 밝기 조절 — 0.5 = 원본의 50%
enhancer = ImageEnhance.Brightness(img)
img_brightness = enhancer.enhance(0.5)

# [4단계] 좌우 반전 — 거울처럼 뒤집기
img_flip = ImageOps.mirror(img)

# [5단계] 시각화 — 원본·변환 결과를 한 화면에 비교
fig, ax = plt.subplots(2, 3, figsize=(20, 10))

# 원본
ax[0,0].imshow(img)
ax[0,0].axis('off')
ax[0,0].set_title("Original")

# 회전
ax[0,1].imshow(img_rotated)
ax[0,1].axis('off')
ax[0,1].set_title("Rotated 90")

# 밝기
ax[0,2].imshow(img_brightness)
ax[0,2].axis('off')
ax[0,2].set_title("Brightness")

# 좌우 반전
ax[1,0].imshow(img_flip)
ax[1,0].axis('off')
ax[1,0].set_title("Flip")

plt.show()

# [6단계] 저장 — 변환된 이미지 3장 출력
img_rotated.save("./img_rotated.jpg")
img_brightness.save("./img_brightness.jpg")
img_flip.save("./img_flip.jpg")

print("이미지 저장이 잘 됐습니다.")
```

### 코드 설명

| 코드 | 결과 |
|---|---|
| `img.rotate(90)` | 90도 회전 |
| `ImageEnhance.Brightness(img).enhance(0.5)` | 밝기 50%로 |
| `ImageOps.mirror(img)` | 좌우 반전 (거울 이미지) |

### 자주 묻는 질문

| 질문 | 답 |
|---|---|
| 데이터 증강이 왜 필요한가요? | 학습 이미지가 적으면 특정 각도·밝기에만 익숙해져 틀리기 쉽다 — 변형 이미지로 폭넓게 학습 |
| 회전·밝기·반전 말고 다른 변환도 있나요? | `ImageFilter.BLUR`(흐리게) · `ImageOps.grayscale`(흑백) · `ImageEnhance.Contrast`(대비) 등 PIL만으로 10가지 이상 |
| PIL이랑 OpenCV 중 어떤 걸 써야 하나요? | 파일 변환·저장 → **PIL** · 실시간 처리·카메라 연동 → **OpenCV(cv2)** |
| 이미지 파일이 PNG가 아니어도 되나요? | `Image.open()` 은 JPG·BMP·TIFF 등 대부분 지원. `convert("RGB")` 는 PNG 투명 채널(RGBA) 제거용 — JPG 는 생략 가능 |
| YOLO 학습에 이 증강 이미지를 어떻게 사용하나요? | 이미지는 `images/train`, 같은 이름의 라벨 `.txt` 는 `labels/train` |

📚 출처: [Pillow 공식 문서](https://pillow.readthedocs.io/)

### 용어

- **데이터 증강** — 원본을 변형해 학습 데이터 수를 늘리는 것
- **Pillow (PIL)** — 이미지 열기·변환·저장 라이브러리

---

## 07. 데이터 라벨링 (위치 기록)

AI 학습용 이미지에 **객체 위치를 박스로 표시하고 좌표를 기록**하는 작업 — 결과는 CSV·JSON 형식으로 내보내기 가능

### 한눈에 보기 — 박스 → .txt 한 줄

```
이미지 — 박스 그리기 (person)  →  이미지이름.txt

  0       0.525     0.376     0.284   0.418
  클래스   중심 x    중심 y     너비     높이

classes.txt — 0번 줄 = person
값은 전부 0~1 — 픽셀 ÷ 이미지 크기
```

### 라벨링 도구

| | 도구 | 설명 |
|:---:|---|---|
| 🖥️ | [LabelImg — 로컬 설치형](https://github.com/HumanSignal/labelImg/tree/master) | PC에 설치해 사용하는 무료 오픈소스 라벨링 도구 — **2024년 보관(개발 종료), Label Studio 로 이전** |
| ☁️ | [Roboflow — 웹 기반](https://roboflow.com/) | 브라우저에서 라벨링 · 팀 협업 · 자동 데이터 증강 지원 |
| 🏷️ | [Label Studio — 로컬·웹 겸용](https://labelstud.io/) | 무료 오픈소스 · 데이터 외부 유출 없음 · 팀 협업 · 박스·폴리곤 · YOLO 형식 내보내기 · AI 초안 연동 |

> 💡 라벨링 도구는 필요한 라이브러리 버전이 달라 **가상환경을 따로** 만든다. (수업은 Python 3.9 사용)
>
> ```bash
> conda create -n label python=3.9
> conda activate label
> ```

### AI 초안 라벨링 — 이전 vs 지금

```
[이전 — 사람이 전부 직접]
원본 이미지 (captured_images/)
 → 사람이 박스 직접 그리기 (LabelImg) — 사진마다 전부 수작업 → 오래 걸림
 → 학습 (model.train())

[지금 — AI 초안 → 사람 검수]
원본 이미지 (captured_images/)
 → AI 가 박스 초안 (YOLO-World · SAM 3)          ← AI 자동 라벨링
 → 사람이 검수·수정 (Roboflow — 사진 + txt 업로드)
 → 학습 (model.train())
 → 헷갈린 사진 골라내기 (능동 학습)
 → 반복 — 헷갈린 사진만 다시 검수
```

### 설치 (터미널)

```bash
pip install ultralytics
```

### 전체 코드 — 자동 라벨링 (YOLO-World)

```python
from ultralytics import YOLOWorld

model = YOLOWorld("yolov8s-worldv2.pt")   # 글자로 클래스를 지정하는 탐지 모델
model.predict("라벨링할 이미지 상대 경로", save_txt=True)
```

🖼️ [예시 이미지 다운로드](https://261207-260126-bucheon.vercel.app/img/data/data_07.jpg)

### 코드 설명

| 코드 | 역할 |
|---|---|
| `save_txt=True` | 박스를 YOLO 형식 txt 로 저장 |
| `runs/detect/predict/labels/` | 사진마다 같은 이름의 txt 가 생기는 곳 |

### YOLO 좌표 형식 (.txt)

**정규화된 xywh 형식(0~1)** — 한 줄 = 객체 하나 / 클래스 번호는 **0부터** 시작

```text
# 형식: class x_center y_center width height
# 모든 값은 0~1 정규화 비율 (이미지 크기 기준)
#   x_center = 픽셀 중심 x ÷ 이미지 너비
#   y_center = 픽셀 중심 y ÷ 이미지 높이
#   width    = 픽셀 너비   ÷ 이미지 너비
#   height   = 픽셀 높이   ÷ 이미지 높이

0 0.525 0.376 0.284 0.418
# 클래스번호  x     y     w     h
```

### 자주 묻는 질문

#### Q. Label Studio 는 어떻게 시작하나요?

```bash
pip install label-studio
label-studio start
```

브라우저에서 `http://localhost:8080` 이 열린다

> ⚠️ `TypeError: Unknown option 'send_default_pii'` 오류가 나면 아래 명령 후 다시 `label-studio start`
> ```bash
> pip install "sentry-sdk<3"
> ```

#### Q. Label Studio 라벨링은 어떻게 하나요?

| 순서 | 핵심 작업 | 화면 조작 |
|:---:|---|---|
| 1 | 실행·접속 | `label-studio start` → `localhost:8080` |
| 2 | 회원가입 | Sign Up — 내 PC 안의 로컬 계정 |
| 3 | 프로젝트 만들기 | Create Project → Project Name |
| 4 | 사진 올리기 | Data Import → 사진 끌어다 놓기 |
| 5 | 라벨 종류 정하기 | Labeling Setup → Bounding Boxes → Save |
| 6 | 박스 그리기 🔁 *사진마다 반복* | Label All Tasks → 라벨 선택 → 드래그 → Submit |
| 7 | 내보내기 | Export → YOLO with Images |

> 결과 zip = `images/` · `labels/` · `classes.txt`

#### Q. AI 초안은 어디서 고치나요?

| 순서 | 핵심 작업 | 화면 조작 |
|:---:|---|---|
| 1 | 초안 만들기 | `predict(save_txt=True)` → `labels/*.txt` |
| 2 | 업로드 | Roboflow → Upload → 사진 + txt + classes.txt |
| 3 | 검수·수정 | Annotate → 틀린 박스만 고치기 |
| 4 | 내보내기 | Export Dataset → YOLO |

### classes.txt 만들기

YOLO 라벨 txt 에는 이름 없이 **번호만** 있다 — `classes.txt` = 번호 ↔ 이름 대응표 (**줄 순서 = 번호**)

| 파일 | 내용 |
|---|---|
| `input.txt` | `0 0.49 0.60 0.23 0.39` — 0번이 뭔지 모름 |
| `classes.txt` | person(0) · bicycle(1) · car(2) … |

| classes.txt | Roboflow 화면 |
|---|---|
| 없음 | 박스 이름이 `0` · `2` 번호로만 보임 |
| 있음 | 박스 이름이 `person` · `car` 로 보임 |

```python
from ultralytics import YOLOWorld

model = YOLOWorld("yolov8s-worldv2.pt")

names = model.names
# model.names = {0: "person", 1: "bicycle", 2: "car", ...}  ← 번호: 이름 딕셔너리

# classes.txt 파일을 쓰기("w") 모드로 연다
with open("classes.txt", "w") as f:
    # 0번부터 순서대로 이름을 한 줄씩 적는다
    for number in names:
        name = names[number]      # 번호로 이름 꺼내기 (0 → "person")
        f.write(name + "\n")      # 이름 쓰고 줄바꿈

print("classes.txt 저장 완료")
```

> 💡 학습(`model.train`)에는 `classes.txt` 대신 **`data.yaml` 의 `names`** 를 쓴다 — Roboflow Export → YOLO 하면 자동으로 생긴다

🔗 참고
- [Label Studio — classes.txt 예시](https://github.com/HumanSignal/label-studio-converter#yolo-directory-structure)
- [Roboflow — YOLO 라벨맵 형식](https://roboflow.com/formats/yolo-darknet-txt)

📚 출처: [Ultralytics — YOLO 데이터셋 형식](https://docs.ultralytics.com/ko/datasets/detect/#ultralytics-yolo-format)

### 용어

- **바운딩 박스** — 객체를 둘러싼 사각형
- **정규화** — 픽셀 값을 이미지 크기로 나눠 0~1 비율로 바꾸는 것
- **자동 라벨링** — AI 가 박스를 먼저 그리고 사람은 검수만 하는 방식
- **능동 학습** — 모델이 헷갈린 데이터만 골라 사람이 라벨링하는 방식
- **합성 데이터** — 실제 촬영 대신 생성 AI·시뮬레이션으로 만든 학습 데이터
