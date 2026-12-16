# 🎯 YOLO 기초

> 사진·영상에서 물체를 찾아내는 AI 기술 — 분류 · 탐지 · 자세 감지 · 분할
> 출처: [YOLO — 학습 허브](https://261207-260126-bucheon.vercel.app/yolo.html) (기초 카테고리)

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [YOLO 창시자 이야기](#01-yolo-창시자-이야기) | 1-stage vs 2-stage · NMS · IoU | - |
| 02 | [분류 (Classification)](#02-분류-classification) | `yolo11n-cls.pt` | [v05_02](v05_02_cls.py) |
| 03 | [탐지 (Detection)](#03-탐지-detection) | `yolo11n.pt` · 바운딩 박스 | [v05b_03](v05b_03_det.py) |
| 04 | [자세 감지 (Pose)](#04-자세-감지-pose) | `yolo11n-pose.pt` · 관절 17개 | [v05b_04](v05b_04_pose.py) |
| 05 | [분할 (Segmentation)](#05-분할-segmentation) | `yolo11n-seg.pt` · 마스크 | [v05b_05](v05b_05_seg.py) |
| 06 | [분류 모델 학습](#06-분류-모델-학습) | 전이학습 · 파라미터 · 평가 지표 · 과적합 | [학습 폴더](make_cls_yolo_model) · [제출](cls_submit/kim_yoorym) |
| 07 | [추론 결과 저장](#07-추론-결과-저장) | `save=True` | [v05b_07](v05b_07_save.py) |
| 08 | [추론 파라미터 튜닝](#08-추론-파라미터-튜닝) | `conf` · `iou` · `max_det` · `save_crop` … | [v05b_08](v05b_08_param.py) |
| 09 | [원하는 객체 탐지](#09-원하는-객체만-탐지) | `classes=[...]` | [v05b_09](v05b_09_class.py) |
| 10 | [HTTP 스트림 (CCTV)](#10-http-스트림-cctv) | m3u8 · `cv2.waitKey(1) & 0xFF` | [b05b_10](b05b_10_stream.py) · [v05b_11](v05b_11_stream._yolo.py) |
| 11 | [영상에 글자 표시 (putText)](#11-영상에-글자-표시-puttext) | `cv2.putText` · BGR | [b05b_12](b05b_12_puttext.py) |

### 📦 설치

```bash
pip install ultralytics opencv-python
```

### 🧩 모델 파일 한눈에

| 작업 | 모델 파일 | 결과 |
|---|---|---|
| 분류 | `yolo11n-cls.pt` | 사진 1장 → 답 1개 |
| 탐지 | `yolo11n.pt` | 여러 물체 + 위치 박스 |
| 자세 감지 | `yolo11n-pose.pt` | 관절 17개 점·선 |
| 분할 | `yolo11n-seg.pt` | 물체 모양 그대로 색칠 (픽셀 단위) |

> 크기 순: `n → s → m → l → x` — 작을수록 빠름, 클수록 정확

---

## 01. YOLO 창시자 이야기

### YOLO의 시작 — 조셉 레드먼 TED

10년 전 컴퓨터는 강아지·고양이도 구별 어려운 수준, 오늘은 99% 이상 정확도. 그 비결이 바로 YOLO

### 한눈에 보기 — YOLO = You Only Look Once, "한 번만 본다"

```
① 이미지 · 영상 → ② 한 번만 보기 → ③ 모든 사물을 번개처럼 빠르게 찾기
                                     (얼룩말 · 정지 신호 · 사람 · 자동차)
```

### 어디에 쓰일까?

| 분야 | 쓰임 |
|---|---|
| 🚗 자율주행차 | 도로의 차·사람·신호 인식 |
| 🤖 로봇 공학 | 물건 집기, 길 찾기 |
| 🏥 의료 | 암 진단 보조 |

### 강연 영상 (영어, 자막 지원)

▶ [YouTube에서 보기 — How computers learn to recognize objects instantly | Joseph Redmon (TED)](https://www.youtube.com/watch?v=Cgxsv1riJhI)

### YOLO 탐지 과정

| 단계 | 하는 일 |
|---|---|
| ① 격자 나누기 | 사진을 S×S 칸으로 나눈다 |
| ② 동시 예측 | 칸마다 박스·신뢰도와 클래스 확률을 한 번에 예측한다 |
| ③ 최종 탐지 | 둘을 합쳐 확률 낮은 박스·겹친 박스를 지우고 남은 박스를 표시한다 |

### 1-stage vs 2-stage 탐지 모델

> **1-stage** = 한 번에 박스 + 클래스 (YOLO) · **2-stage** = 후보 영역을 먼저 찾고 다시 분류 (두 번 봄)

```
[2-stage — Faster R-CNN]
입력 이미지 → ① 후보 영역 제안 (RPN — 약 2,000개) → ② 영역마다 분류·박스 보정 (후보마다 다시 봄) → 결과: 박스 + 클래스

[1-stage — YOLO]
입력 이미지 → 한 번에 박스 + 클래스 예측 (You Only Look Once) → 결과: 박스 + 클래스
```

| 구분 | 대표 모델 | 속도 | 정확도 | 쓰임 |
|---|---|---|---|---|
| 1-stage | YOLO · SSD | 빠름 (논문 기준 약 45 FPS) | 초기엔 조금 낮음 → 최신 YOLO 는 거의 대등 | CCTV·자율주행·실시간 |
| 2-stage | Faster R-CNN | 느림 (논문 기준 약 7 FPS) | 높음 — 작은 물체 유리 | 의료·정밀 검사 |

### NMS (Non-Maximum Suppression) — 겹친 박스 정리

모델은 한 물체에 박스를 여러 개 낸다 → NMS 가 **가장 확실한 박스 1개만 남기고** 겹친 박스를 지운다 (위 표 ③ 최종 탐지)

```
모델 예측 직후 — 같은 물체에 박스 여러 개
 → conf 미만 박스 버리기 (conf=0.25)
 → 신뢰도 가장 높은 박스 선택 (0.91 > 0.84 > 0.62)   ← 핵심
 → 많이 겹치는 박스 삭제 (IoU ≥ iou(0.5))
 → 남은 박스로 반복 ↺
 → 최종 결과: 물체당 박스 1개
```

| 파라미터 | 뜻 | 기본값 | 값을 바꾸면 |
|---|---|---|---|
| `conf` | 이 신뢰도 미만 박스는 버림 | 0.25 | 올리면 확실한 것만 · 내리면 더 많이 찾음(오탐↑) |

📚 출처: [Ultralytics 용어집 — NMS](https://www.ultralytics.com/ko/glossary/non-maximum-suppression-nms) · 참고: [위키독스 — NMS 설명](https://wikidocs.net/142645)

### iou 설정 — 겹친 물체가 많을 때

> **IoU** = Intersection over Union — 두 박스가 겹친 넓이 ÷ 합친 넓이 (0 = 안 겹침 · 1 = 완전히 같음)

| 파라미터 | 뜻 | 기본값 | 값을 바꾸면 |
|---|---|---|---|
| `iou` | 이만큼 겹치면 같은 물체로 보고 삭제 | 0.5 | 내리면 더 많이 지움 · 올리면 붙어 있는 물체도 살림 |

| 상황 | 설정 | 이유 |
|---|---|---|
| 사람이 빽빽한 군중 · 줄지어 주차된 차 | `iou=0.7` 로 올림 | 서로 겹친 다른 물체를 같은 물체로 보고 지우는 실수 감소 |
| 올린 뒤 한 물체에 박스가 2개씩 보임 | `conf=0.4` 도 함께 올림 | 애매한 중복 박스를 신뢰도로 걸러냄 |
| 물체가 띄엄띄엄 · 중복 박스가 많음 | `iou=0.4` 로 내림 | 조금만 겹쳐도 지워서 박스 1개만 남김 |

```python
from ultralytics import YOLO

model = YOLO("yolo11n.pt")
model("파일(이미지, 동영상, HTTP등) 경로 입력", iou=0.7, conf=0.4, save=True)   # 군중 사진 예시
```

📚 출처: [You Only Look Once (Redmon et al., 2016) — Figure 2](https://arxiv.org/abs/1506.02640)

### 용어

- **YOLO** — 조셉 레드먼(Joseph Redmon)이 만든 오픈소스 객체 탐지 AI
- **2-stage** — 후보 영역을 먼저 찾고(1단계) 영역마다 다시 분류(2단계)하는 탐지 방식
- **1-stage** — 이미지를 한 번만 보고 박스와 클래스를 동시에 예측하는 탐지 방식
- **NMS** — 겹친 박스 중 가장 확실한 것만 남기는 후처리 (Non-Maximum Suppression)
- **IoU** — 두 박스가 겹친 넓이 ÷ 합친 넓이 (0~1)

---

## 02. 분류 (Classification)

사진 1장에 "이게 뭐야?" — **정답 1개**를 출력 (예: 강아지)

### 한눈에 보기 — 실행 4단계

| 단계 | 하는 일 | 코드 |
|:---:|---|---|
| 1 | 모델 로드 | `YOLO("yolo11n-cls.pt")` |
| 2 | 추론 | `results = model("경로")` |
| 3 | 결과 그리기 | `results[0].plot()` |
| 4 | 파일 저장 | `cv2.imwrite()` |

> 사진 1장 → 답 1개 (예: "강아지")

### 사용 모델

| 모델 | 뜻 |
|---|---|
| `yolo11n-cls.pt` | 분류 전용 모델 (n = 가장 빠른 버전) |
| 크기 순 | `n → s → m → l → x` — 작을수록 빠름, 클수록 정확 |

### 전체 코드

```python
from ultralytics import YOLO
import cv2

# 1. 모델 로드
model = YOLO("모델명")

# 2. 모델 추론 (이미지 경로 입력)
results = model("파일(이미지, 동영상, HTTP등) 경로 입력")

# 3. 결과 시각화
result_image = results[0].plot()

# 4. 결과 이미지 저장
output_image_path = "이미지 저장할 경로/저장할 이미지 파일 이름.jpg"
cv2.imwrite(output_image_path, result_image)
print(f"예측 결과 이미지가 잘 저장 되었습니다. {output_image_path}")
```

### 코드 설명

| 코드 | 역할 |
|---|---|
| `results[0].plot()` | 예측 결과를 이미지에 그려줌 |
| `cv2.imwrite()` | 그 이미지를 파일로 저장 |

---

## 03. 탐지 (Detection)

물체 위치를 **네모 박스(Bounding Box)** 로 표시 — 여러 물체를 동시에 찾는다 (몇 명인지, 차가 어디 있는지)

### 한눈에 보기 — 분류 vs 탐지

```
입력 사진
 ├─ 분류 (cls) → 사진 전체에 답 1개 → "강아지"
 └─ 탐지 (det) → 여러 물체 + 위치 박스 → [사람] [자동차] [의자]
                 (바운딩 박스 — 물체 하나에 하나)
```

### 전체 코드

```python
from ultralytics import YOLO
import cv2

# 1. 모델 로드 (탐지 전용 — 기본 YOLO)
model = YOLO("모델명")

# 2. 모델 추론 (이미지 경로 입력)
results = model("파일(이미지, 동영상, HTTP등) 경로 입력")

# 3. 결과 시각화
result_image = results[0].plot()

# 4. 결과 이미지 저장
output_image_path = "이미지 저장할 경로/저장할 이미지 파일 이름.jpg"
cv2.imwrite(output_image_path, result_image)
print(f"예측 결과 이미지가 잘 저장 되었습니다. {output_image_path}")
```

---

## 04. 자세 감지 (Pose)

사람의 **관절 17개** 위치를 점으로 표시 — 운동 자세 분석 · 댄스 동작 인식 · 낙상 감지

### 한눈에 보기

```
사람 사진 → yolo11n-pose.pt → 관절 17개 점 · 선
```

> 관절 17개 = 코 1 · 눈 2 · 귀 2 · 어깨 2 · 팔꿈치 2 · 손목 2 · 엉덩이 2 · 무릎 2 · 발목 2

### 전체 코드

```python
from ultralytics import YOLO
import cv2

# 1. 모델 로드
model = YOLO("모델명")

# 2. 모델 추론 (이미지 경로 입력)
results = model("파일(이미지, 동영상, HTTP등) 경로 입력")

# 3. 결과 시각화
result_image = results[0].plot()

# 4. 결과 이미지 저장
output_image_path = "이미지 저장할 경로/저장할 이미지 파일 이름.jpg"
cv2.imwrite(output_image_path, result_image)
print(f"예측 결과 이미지가 잘 저장 되었습니다. {output_image_path}")
```

### 코드 설명

| 코드 | 역할 |
|---|---|
| `yolo11n-pose.pt` | 자세 감지 전용 모델 |
| `results[0].plot()` | 관절 17개 점·선을 이미지 위에 그려줌 |
| `cv2.imwrite()` | 결과 이미지 파일로 저장 |

📚 출처: [Ultralytics 공식 문서 — 키포인트 17개 번호표](https://docs.ultralytics.com/ko/tasks/pose/#keypoint-index-map)

---

## 05. 분할 (Segmentation)

물체의 **정확한 외곽선**을 따낸다 (머리카락 한 올까지) — 사진 배경 제거 · 자율주행 도로 인식

### 한눈에 보기 — 탐지 vs 분할

```
입력 사진
 ├─ 탐지 (det) → 네모 박스만 (바운딩 박스)
 └─ 분할 (seg) → 모양 그대로 색칠 — 픽셀 단위 (분할 마스크: 외곽선 안쪽 색칠)
```

### 전체 코드

```python
from ultralytics import YOLO
import cv2

# 1. 모델 로드 (분할 전용)
model = YOLO("모델명")

# 2. 모델 추론 (이미지 경로 입력)
results = model("파일(이미지, 동영상, HTTP등) 경로 입력")

# 3. 결과 시각화
result_image = results[0].plot()

# 4. 결과 이미지 저장
output_image_path = "이미지 저장할 경로/저장할 이미지 파일 이름.jpg"
cv2.imwrite(output_image_path, result_image)
print(f"예측 결과 이미지가 잘 저장 되었습니다. {output_image_path}")
```

> 코드 구조는 자세 감지와 동일 — **모델 파일 이름(`yolo11n-seg.pt`)만 다르다**

---

## 06. 분류 모델 학습

### YOLO 이미지 분류 모델 학습

미리 학습된 `yolo11n-cls.pt` 를 출발점으로 새 클래스를 추가 학습 — **전이학습**의 한 기법인 **Fine-tuning**

📁 [플러그인 폴더 열기](https://drive.google.com/drive/folders/1WydRI4cT_vUgSH0vQPLeK6yqPhgM7DC4)

### 한눈에 보기

```
[모델 — 미세 조정 흐름]
① pretrained 가중치 — yolo11n-cls.pt (이미 1,000종 학습)
② 분류 헤드 자동 교체 — 1,000종 → 내 클래스 수
③ 새 데이터로 미세 조정 — model.train(data="dataset")   ← 핵심: 실제 학습이 일어나는 단계

[데이터 — 폴더 사용 순서]
① train/ — 학습 : 모델이 보고 배우는 사진
② val/   — 검증 : epoch 마다 성적 확인
③ test/  — 최종 확인 : 학습 끝난 뒤 한 번만
```

📚 출처: [Ultralytics 용어집 — 전이학습 (Transfer Learning)](https://www.ultralytics.com/ko/glossary/transfer-learning)

### ① 데이터셋 준비 — 폴더 구조

```text
dataset/
├─ train/                    # 학습용 (모델이 직접 보고 배우는 이미지)
│   ├─ happy/
│   │   ├─ happy_001.jpg
│   │   └─ happy_002.jpg
│   ├─ sad/
│   │   ├─ sad_001.jpg
│   │   └─ sad_002.jpg
│   └─ normal/
│       ├─ normal_001.jpg
│       └─ normal_002.jpg
├─ val/                      # 검증용 (학습 중 성능 측정)
│   ├─ happy/
│   ├─ sad/
│   └─ normal/
└─ test/                     # 시험용 (최종 평가, 학습엔 사용 안 함)
```

| 폴더 | 역할 | 비율 | 가중치 학습에 쓰나 |
|---|---|---|---|
| `train/` | 모델이 직접 보고 배우는 이미지 | 70~80% | 예 |
| `val/` | 매 epoch 마다 성능 측정 — 학습 중간 모의고사 | 10~15% | 아니오 (채점 전용) |
| `test/` | 학습 후 최종 평가 — 처음 보는 이미지로 실전 확인 | 10~15% | 아니오 |

> ⚠️ **클래스별 이미지 수량은 통일** — 불균형하면 한쪽으로 치우친 모델이 됨
> 예: 고양이 900장 · 개 100장 → 모델이 「다 고양이」라고만 답해도 정확도 90% — 개는 못 맞힘

📚 출처: [Google 머신러닝 단기집중과정 — 클래스 불균형 데이터 세트](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets)

#### val/ 검증셋 — 학습 중간 모의고사

val(validation) — 모델이 새 이미지도 잘 맞히는지 학습 중간에 점검하는 세트

| 항목 | 내용 |
|---|---|
| 역할 | 매 epoch 끝에 val 이미지를 자동 추론 → 정답률(val accuracy)·손실(val loss) 측정 |
| 학습엔 사용 안 함 | 가중치를 바꾸지 않음, 채점 전용 |
| best.pt 선정 기준 | val 성능이 가장 좋았던 epoch 의 가중치를 자동 저장 |
| train ↔ val 분리 | 같은 이미지가 양쪽에 있으면 "시험 문제 유출" — 점수가 부풀려짐 |
| 이미지 선택 | train 과 비슷한 분포지만 다른 사진 (다양한 각도·조명·배경) |
| 수량 | 클래스당 최소 20~30장 — 너무 적으면 점수가 우연에 휘둘림 |

#### test/ 시험셋 — 학습 후 최종 시험

test — 학습이 모두 끝난 뒤 처음 보는 이미지로 실전 성능을 확인하는 세트

| 항목 | 내용 |
|---|---|
| 역할 | 학습 종료 후 최종 성능 측정 |
| 학습·검증에 사용 안 함 | 가중치 조정에도, best.pt 선정에도 관여하지 않음 |
| val 과 차이 | val 은 학습 중 반복해서 쓰여 점수가 실제보다 좋게 나올 수 있음 — test 는 한 번도 안 쓴 이미지라 더 믿을 수 있음 |
| 실행 | `model.val(split="test")` |

> 💡 **이미지 모으기 꿀팁** — Chrome 웹 스토어 → **Image Downloader** 확장 프로그램: 웹페이지의 모든 이미지를 한 번에 다운로드. 수집 후 표정별 폴더로 나눠 dataset 구조에 맞춰 정리

### ② 학습 코드 작성

```python
from ultralytics import YOLO

# 1. 모델 로드 (분류 전용 pretrained)
model = YOLO("yolo11n-cls.pt")

# 2. 모델 학습
model.train(
    data="dataset",   # 데이터셋 경로
    epochs=2,         # 학습 횟수 (전체 데이터를 몇 번 반복할지)
    batch=-1,         # 한 번에 처리할 이미지 수 (-1 = GPU 메모리에 맞춰 자동)
    imgsz=256,        # 이미지 크기 (모든 입력을 256x256으로 리사이즈)
    patience=100,     # 성능이 안 오르면 기다릴 epoch 수
    freeze=0,         # 앞쪽 N개 층 고정 (0 = 고정 안 함)
    device=None,      # 학습 장치 (None = 자동 선택)
    name="train",     # 결과 폴더 이름
)
```

### 핵심 파라미터 — `epochs` · `batch` · `imgsz` 3개부터 익히기

| 파라미터 | 뜻 | 참고 | 장점 · 단점 |
|---|---|---|---|
| `data` | 데이터셋 폴더 경로 | 안의 train/val 자동 인식 | — |
| `epochs` | 전체 데이터 반복 학습 횟수 | 많을수록 정확도↑ 시간↑, 너무 많으면 과적합 | 장: 충분히 배움 / 단: 시간↑, 과적합 위험 |
| `batch` | 한 번에 GPU/CPU 에 올릴 이미지 수 | 메모리 허용 범위에서 클수록 빠름 | 장: 학습 속도↑ / 단: 너무 크면 메모리 부족(OOM) |
| `imgsz` | 입력 이미지 한 변 크기 | 256/640 자주 사용, 클수록 정확↑ 속도↓ | 장: 작은 물체도 잘 봄 / 단: 느려지고 메모리↑ |
| `patience` | 검증 성능이 안 오르면 기다릴 epoch 수 | 기본 100 — 그 안에 안 좋아지면 조기 종료 | 장: 과적합 방지·시간 절약 / 단: 너무 작으면 덜 배운 채 멈춤 |
| `freeze` | 앞쪽 N개 층을 고정(학습 안 함) | `freeze=10` — 사전학습 특징 유지 · 아래 freeze 참고 | 장: 빠르고 적은 데이터로도 안정 / 단: 새 데이터에 덜 맞춰짐 |
| `device` | 학습에 쓸 장치 | 비우면 자동 선택 · `0` NVIDIA GPU · `"mps"` Mac · `"cpu"` | 장: GPU 면 빠름 / 단: 없는 장치를 적으면 오류 |
| `name` | 결과 폴더 이름 | 이미 있으면 `train2` · `train3` 으로 자동 증가 | 장: 실험마다 구분 / 단: `best.pt` 경로도 함께 바뀜 |
| `resume` | 끊긴 학습 이어서 하기 | `YOLO("runs/.../weights/last.pt").train(resume=True)` | 장: 처음부터 다시 안 함 / 단: last.pt 가 있어야 함 |

📚 출처: [Ultralytics 공식 문서 — 학습 파라미터 전체](https://docs.ultralytics.com/ko/modes/train/#train-settings)

#### 헷갈리기 쉬운 점

| 파라미터 | 기억할 것 |
|---|---|
| `epochs` | train 사진 전체를 한 바퀴 보는 것이 1 epoch · 사진 100장, batch 12 → 1 epoch 에 가중치를 9번 수정 (100 ÷ 12 올림) |
| `batch` | 정확도가 아니라 **메모리와 속도**를 맞추는 값 |
| `imgsz` | 적지 않으면 분류 모델은 224, 탐지 모델은 640 |
| `patience` | `epochs` 보다 크면 조기 종료가 일어나지 않음 |
| `resume` | 처음 설정 그대로 이어가므로, 파라미터를 고쳐도 반영되지 않음 |

**`batch` 에 넣는 값**

| 값 | 뜻 |
|---|---|
| `16` | 16장씩 고정 (기본값) |
| `-1` | GPU 메모리의 약 60% 에 맞춰 자동 계산 |
| `0.7` | GPU 메모리의 70% 에 맞춰 자동 계산 (0~1 비율) |

> CPU 와 Mac 은 자동 계산을 하지 않고 16 으로 학습한다.

#### epochs · 클래스당 이미지 수 — 공식 권장값

| 항목 | 공식 권장 | 이번 실습에서는 |
|---|---|---|
| 클래스당 이미지 수 | 1,500장 이상 | 클래스당 수십~100장 → 과적합이 빨리 옴. 그래서 장수는 클래스끼리 똑같이 |
| epochs | 300 부터 시작 — 일찍 과적합이면 줄이고, 300 후에도 과적합이 없으면 600 · 1200 | 데이터가 적으니 작게 시작(예: 30~50) → 그래프 보고 조절 |
| epochs 기본값 | 100 (아무것도 안 쓰면) | patience 로 좋아지지 않으면 자동 멈춤 |
| 데이터 다양성 | 시간대 · 조명 · 각도 · 배경이 다른 사진 | 같은 사람·같은 배경만 모으지 않기 |

> 💡 정답 숫자는 없다 — 공식 문서도 「먼저 기본 설정으로 학습해 기준선을 만들고」 그래프를 보며 늘리거나 줄이라고 안내

📚 출처: [Ultralytics — 최고의 학습 결과를 위한 팁](https://docs.ultralytics.com/ko/yolov5/tutorials/tips_for_best_training_results/#dataset) · [Ultralytics — epochs 기본값](https://docs.ultralytics.com/ko/modes/train/#train-settings)

#### freeze — 실제 YOLO 층으로 보는 레이어 고정

> `freeze=N` → **0번 ~ N-1번 층을 고정** (가중치 그대로, 학습 안 함)

```
입력 이미지 (224×224 사진)
 ├─ 0 ~ 2층  — 얕은 특징 : 선 · 모서리 · 색 (Conv · C3k2)          ← freeze=3 까지 고정
 ├─ 3 ~ 6층  — 중간 특징 : 질감 · 무늬 · 부분 (Conv · C3k2)        ← freeze=7 까지 고정
 ├─ 7 ~ 9층  — 깊은 특징 : 전체 모양 · 물체 형태 (C3k2 · C2PSA)    ← freeze=10 까지 고정
 └─ 10층     — Classify 헤드 : 최종 클래스 결정 · 내 클래스 수로 교체 ← freeze=11 이상 고정
[0~9층 = 백본 — freeze 로 고정하는 쪽] [10층 = 헤드 — 보통 학습시키는 쪽]
```

| 부분 | 하는 일 | 비유 | 이 모델에서 |
|---|---|---|---|
| 백본 (Backbone) | 사진에서 선·질감·모양 같은 특징을 뽑는 앞쪽 층들 | 눈 — 무엇이 보이는지 파악 | 0 ~ 9층 · 이미 많은 사진으로 학습돼 재사용 가치 큼 |
| 헤드 (Head) | 백본이 뽑은 특징으로 최종 답을 내는 마지막 층 | 입 — 「이건 Happy」라고 말함 | 10층 Classify · 내 클래스 수에 맞춰 새로 학습 |

📚 출처: [Ultralytics 용어집 — 백본](https://www.ultralytics.com/ko/glossary/backbone) · [Ultralytics 용어집 — 헤드](https://www.ultralytics.com/ko/glossary/detection-head)

| freeze 값 | 고정되는 층 | 학습하는 층 | 언제 쓰나 |
|---|---|---|---|
| 0 (기본) | 없음 | 0 ~ 10 전부 | 데이터가 많고 시간 여유 있을 때 |
| 3 | 0 ~ 2 | 3 ~ 10 | 선·색 같은 기본 특징만 재사용 |
| 7 | 0 ~ 6 | 7 ~ 10 | 데이터가 조금 적을 때 |
| 10 | 0 ~ 9 (백본 전부) | 10 헤드만 | 데이터가 아주 적을 때 · 가장 빠름 |
| 11 ~ 100 | 0 ~ 10 전부 | 없음 | ⚠️ 학습할 층이 없어 의미 없음 — 11개 층뿐이라 11 이상은 모두 같음 |

**층 목록 직접 보기**

```python
from ultralytics import YOLO

model = YOLO("yolo11n-cls.pt")
for i, layer in enumerate(model.model.model):   # 층 번호 · 층 이름 출력
    print(i, layer.__class__.__name__)

# 0 Conv / 1 Conv / 2 C3k2 / 3 Conv / 4 C3k2 / 5 Conv
# 6 C3k2 / 7 Conv / 8 C3k2 / 9 C2PSA / 10 Classify
```

> 탐지 모델(`yolo11n.pt`)은 층이 더 많아(0 ~ 23) 같은 freeze 값이라도 고정 범위가 다르다 — 위 코드로 먼저 확인

📚 출처: [Ultralytics — 학습 인수 freeze](https://docs.ultralytics.com/ko/modes/train/#train-settings) · [Ultralytics — 레이어 고정 전이학습](https://docs.ultralytics.com/ko/yolov5/tutorials/transfer_learning_with_frozen_layers/)

### ③ 결과 확인 — 무엇을 보나

#### 평가 지표 — 학습 결과 파일 읽는 법

학습이 끝나면 `runs/classify/train/` 에 생기는 파일 — 채점은 **val accuracy · confusion matrix · 일반화 능력**

| 파일 | 내용 | 이렇게 읽는다 |
|---|---|---|
| `weights/best.pt` | val 성능이 가장 좋았던 epoch 의 가중치 | **제출·실전에 쓰는 파일** |
| `weights/last.pt` | 마지막 epoch 가중치 | 이어서 학습(resume)할 때만 |
| `results.csv` | epoch 마다 loss · 정확도 기록 | `metrics/accuracy_top1` = val 정확도. 마지막 줄보다 최고값 확인 |
| `results.png` | 위 표를 그린 곡선 | train loss ↓ 인데 val loss ↑ 면 과적합 |
| `confusion_matrix.png` | 정답(가로) × 예측(세로) 개수 표 | 대각선이 진할수록 정답. 대각선 밖 칸 = 헷갈린 표정 쌍 |
| `confusion_matrix_normalized.png` | 위 표를 비율(0~1)로 | 클래스별 장수가 달라도 공정하게 비교 |
| `val_batch0_pred.jpg` | 검증 사진에 예측 결과를 찍은 그림 | 틀린 사진을 눈으로 확인 |

#### 정확도 · 정밀도 · 재현율 · F1

| 칸 | 뜻 | 표정 예시 (Happy 기준) |
|---|---|---|
| TP | 맞다고 했고 실제로 맞음 | Happy 사진 → Happy 예측 |
| FN | 놓침 — 맞는데 아니라고 함 | Happy 사진 → Sad 예측 |
| FP | 오탐 — 아닌데 맞다고 함 | Normal 사진 → Happy 예측 |
| TN | 아니라고 했고 실제로 아님 | Sad 사진 → Happy 아님 |

| 지표 | 계산 | 뜻 |
|---|---|---|
| 정확도 (Accuracy) | (TP + TN) ÷ 전체 | 전체 중 맞힌 비율 — 분류 대회 채점 기준(top1) |
| 정밀도 (Precision) | TP ÷ (TP + FP) | 「Happy」라고 한 것 중 진짜 Happy 비율 — 오탐이 적을수록 ↑ |
| 재현율 (Recall) | TP ÷ (TP + FN) | 진짜 Happy 중 찾아낸 비율 — 놓친 게 적을수록 ↑ |
| F1 | 2 × P × R ÷ (P + R) | 정밀도·재현율의 조화평균 — 둘 중 낮은 쪽에 끌려감 |

**어떤 지표를 볼까** — 어떤 실수가 더 큰 문제인지로 고른다

| 지표 | 이럴 때 본다 | 예 |
|---|---|---|
| 정확도 | 클래스별 장수가 비슷하고, 어떤 실수든 비슷하게 나쁠 때 | 표정 분류 **← 이번 실습** |
| 정밀도 | 아닌데 맞다고 하면(오탐) 큰일일 때 | 스팸 필터 — 중요한 메일을 스팸으로 처리 |
| 재현율 | 맞는데 놓치면(미탐) 큰일일 때 | 암 진단 · 불량품 검사 |
| F1 | 둘 다 중요하거나 클래스 장수가 불균형할 때 | 고양이 900장 · 개 100장 |

> 🎯 과녁 비유 — 정확도 = 중심에 얼마나 가까운가 · 정밀도 = 얼마나 한 곳에 모이는가 (둘은 다른 개념)
> 정밀도 0.8 · 재현율 0.2 → 평균은 0.5 지만 **F1 = 0.32** — 한쪽이 낮으면 F1 도 낮다

📚 출처: [Ultralytics 블로그 — 정확도 · 정밀도 · 재현율](https://www.ultralytics.com/ko/blog/accuracy-precision-recall)

> 💡 **일반화 능력** = 처음 보는 사진도 맞히는 힘 — train 정확도와 val 정확도 격차가 작을수록 좋고, 마지막엔 `model.val(split="test")` 로 확인

📚 출처: [Ultralytics — 성능 지표 · 결과 해석](https://docs.ultralytics.com/ko/guides/yolo-performance-metrics/#interpretation-of-results)

#### 과적합 (Overfitting) — 가장 흔한 실패

> **과적합** — 모델이 train 이미지를 외워버린 상태. 문제집을 통째로 암기해 같은 문제는 다 맞고, 살짝 바뀐 문제는 못 푸는 학생

| 구분 | Loss 그래프 | 정확도 | 조치 |
|---|---|---|---|
| 정상 | train · val 이 함께 내려가 나란히 수렴 | 둘 다 높음 | 그대로 `best.pt` 사용 |
| 과적합 | train 은 계속 ↓ · val 은 내려가다 다시 ↑ | train 만 높고 격차가 벌어짐 | 아래 대응책 |
| 과소적합 (Underfitting) | 둘 다 높은 채로 안 내려감 | 둘 다 낮음 | epochs 늘리기 · 더 큰 모델 |

| 원인 | 왜 생기나 |
|---|---|
| epochs 너무 많음 | 같은 데이터를 반복해 디테일까지 외움 |
| 데이터 양 부족 | 다양성이 없어 패턴 일반화 실패 |
| 모델 용량 과다 | 작은 데이터에 너무 큰 모델 |

| 대응책 | 내용 |
|---|---|
| epochs 줄이기 · EarlyStopping | val 성능이 정체되면 자동 중단 — YOLO 는 `patience` 파라미터 |
| 데이터 증강 | 회전·뒤집기·밝기 변경 — YOLO 기본 활성 |
| 데이터 양 늘리기 | 가장 확실 |
| best.pt 사용 | last.pt 대신 val 최고점 시점 가중치 |

#### 과적합 그래프 — Loss 곡선으로 보기

val loss 가 최저점을 찍고 다시 오르기 시작하면 과적합 신호 — 학습은 val 정확도가 가장 높은 epoch 를 `best.pt` 로 자동 저장

```
Loss
1.0 ┤
    │ ╲╲
0.5 ┤   ╲ ╲            ╱╱╱  ← Val Loss (epoch 15 이후 상승 — Overfitting Zone)
    │     ╲  ╲___●___╱╱
    │       ╲    best.pt (≈ epoch 15)
0   ┤         ╲_______________  ← Train Loss (계속 하락)
    └──┬────┬────┬────┬────┬── Epoch
       10   20   30   40   50
```

| 그래프 요소 | 의미 |
|---|---|
| Train Loss | 계속 떨어짐 — train 데이터를 점점 더 잘 외움 |
| Val Loss | 같이 떨어지다가 epoch 15 부근에서 반등 |
| ● 지점 | val loss 최저점 — 과적합이 시작되기 직전 |
| 그 이후 (Overfitting Zone) | train 은 더 좋아지지만 새 이미지 성능은 나빠지는 과적합 구간 |

#### 트레이드오프 (Trade-off)

> 하나를 얻으면 다른 하나를 잃는 관계. 라면을 빨리 끓이려 불을 세게 하면 면이 덜 익는 것 (속도 vs 품질)

| 선택 | 얻는 것 | 잃는 것 |
|---|---|---|
| 큰 모델 (yolo11x) | 정확도 | 속도 — 작은 모델(yolo11n)은 반대 |
| 모델 복잡도 ↑ | train 정답률 | 새 데이터 성능 |

> "가장 좋은 설정"은 없음 — 하드웨어·시간·목표 정확도에 맞춰 **균형점**을 실험으로 찾는다

#### test 로 최종 확인

학습이 모두 끝난 뒤, 한 번도 쓰지 않은 `test/` 사진으로 **한 번만** 채점한다.

```python
from ultralytics import YOLO

model = YOLO("runs/classify/train/weights/best.pt")
metrics = model.val(data="dataset", split="test")   # test 폴더로 채점
print(metrics.top1)                                 # test 정확도
```

### ④ 표정 분류 챌린지

Happy · Sad · Normal 3가지 표정을 분류하는 나만의 모델 학습

| 항목 | 조건 |
|---|---|
| 이미지 크기 | **256 고정** |
| 배치 사이즈 | 자유 |
| epochs | 자유 |

> 🏆 **분류 모델 순위 도전** — 강의실 서버(강사 PC)가 켜져 있을 때 열립니다. `best.pt` 를 올리면 자동 채점

#### 제출 — 분류 모델 2종류

```text
cls_submit/
└─ 영문이름/
    ├─ A_custom_model/        # 내가 정한 클래스 분류
    └─ B_expression_model/    # 표정 분류 (happy · sad · normal)
```

| 항목 | 내용 |
|---|---|
| 폴더마다 5개 파일 | `best.pt` · `results.png` · `confusion_matrix.png` · `train.py` · `README.md` (가장 좋은 실험 기준) |
| `README.md` | 데이터셋 · 실험 비교(2개 이상) · 결과 해석 |
| 올리지 않는 것 | `dataset/` 사진 · `last.pt` · `runs/` 전체 |

내 제출물: [A 커스텀 분류](cls_submit/kim_yoorym/A_custom_model/README.md) · [B 표정 분류](cls_submit/kim_yoorym/B_expression_model/README.md)

📚 출처: [Google ML Crash Course — Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting) · [Google ML Glossary — Overfitting](https://developers.google.com/machine-learning/glossary#overfitting) · [Google ML Crash Course — Generalization](https://developers.google.com/machine-learning/crash-course/overfitting/generalization)

### 용어

- **사전학습 (Pre-training)** — 큰 데이터(ImageNet 약 128만 장)로 미리 학습해 둔 것. `yolo11n-cls.pt` 가 그 결과
- **전이학습 (Transfer Learning)** — 이미 학습된 모델의 지식을 새 문제에 이어 쓰는 학습 방식
- **Fine-tuning** — pretrained 가중치를 출발점 삼아 새 데이터에 맞춰 전체 가중치를 미세 조정하는 방식
- **가중치 (Weight)** — 어떤 특징을 얼마나 중요하게 볼지 정하는 모델 안의 숫자들. 학습 = 이 숫자를 고치는 과정
- **분류 헤드 (head)** — 모델의 맨 마지막 층. 앞에서 뽑은 특징을 받아 클래스별 점수를 내며, 출력 칸 수 = 클래스 수
- **top1 정확도** — 1등 예측이 정답인 비율. 클래스가 5개 이하면 top5 는 항상 1 이라 top1 을 본다
- **혼동행렬 (Confusion Matrix)** — 정답과 예측을 세어 만든 표. 대각선이 맞힌 개수

---

## 07. 추론 결과 저장

`save=True` 하나로 추론 결과 자동 저장

### 한눈에 보기

```
① YOLO("yolo11n.pt") 모델 로드 → ② print(model.names) 클래스 목록 확인 → ③ model(…, save=True) 결과 자동 저장
```

```python
from ultralytics import YOLO

model = YOLO("yolo11n.pt")
print(model.names)          # 클래스 목록
model("파일(이미지, 동영상, HTTP등) 경로 입력", save=True)  # 결과 저장
```

### 용어

- **`model.names`** — 현재 모델의 클래스 목록 (번호 ↔ 이름)

---

## 08. 추론 파라미터 튜닝

추론 파라미터로 결과를 세밀하게 제어 — `model.names`로 클래스 확인 후 원하는 클래스만 탐지 가능

### 한눈에 보기

```
① 모델 로드 → ② model.names 클래스 확인 → ③ 파라미터 넣어 추론
```

### 주요 파라미터

| 파라미터 | 뜻 | 기본값 · 아래 코드 값 |
|---|---|---|
| `save=True` | 결과 자동 저장 | — |
| `conf` | 신뢰도 임계값 | 기본 0.25 · 코드 0.5 |
| `iou` | 겹침이 이 값보다 크면 점수 낮은 박스 삭제 | 기본 0.5 |
| `imgsz` | 추론 이미지 크기 | 기본 640 |
| `max_det` | 최대 탐지 수 | 기본 1000 · 코드 1 |
| `save_crop` | 탐지 영역 저장 | — |
| `save_txt` | 좌표 텍스트 저장 | — |
| `save_conf` | 신뢰도 저장 | — |
| `visualize` | 판단 근거 히트맵(클래스 활성화 맵) 저장 — 결과 이미지 옆에 `이미지이름_cam.jpg` | 기본 False · 코드 True |

```python
from ultralytics import YOLO

# 1. 모델 로드
model = YOLO("yolo11x.pt")

# 2. 클래스 목록 확인
print(model.names)

# 3. 모델 추론 (파라미터 튜닝)
model(
    "파일(이미지, 동영상, HTTP등) 경로 입력",
    save=True,
    conf=0.5,            # 신뢰도 50% 이상만 탐지
    iou=0.5,             # 50% 넘게 겹친 박스는 하나만 남김
    imgsz=640,           # 추론 이미지 크기
    max_det=1,            # 최대 1개만 탐지
    save_crop=True,       # 탐지 영역 이미지 저장
    save_txt=True,        # 좌표 텍스트 저장
    save_conf=True,       # 신뢰도 저장
    visualize=True        # 판단 근거 히트맵 저장
)
```

### 겹침이 같아도 `iou` 값에 따라 결과가 다르다

붙어 있는 두 사람의 박스가 **0.6만큼 겹칠 때**

| 설정 | 비교 | 결과 |
|---|---|---|
| `iou=0.5` | 0.6 > 0.5 | 점수 낮은 박스 삭제 → **1명** |
| `iou=0.7` | 0.6 < 0.7 | 둘 다 남김 → **2명** |

📚 출처: [Ultralytics 공식 문서 — 추론 인자](https://docs.ultralytics.com/modes/predict/#inference-arguments)

---

## 09. 원하는 객체만 탐지

### 퀴즈

> **Q. 한 장의 사진에서 사람과 자동차만 탐지하려면, 어떤 파라미터에 어떤 값을 넣어야 할까요?**

| 힌트 | 내용 |
|---|---|
| 클래스 확인 | `model.names`로 클래스 ID ↔ 이름 매핑 확인 가능 |
| COCO 모델 | 사전학습 클래스 80개 (사람·동물·차량·가구 등) |
| 정답 | 사이트에서는 모자이크로 가려져 있음 — 직접 추론해서 작성 |

<details>
<summary>🔒 정답 코드 (직접 풀어본 뒤 펼치기)</summary>

```python
from ultralytics import YOLO

# 1. 모델 로드
model = YOLO("yolo11n.pt")

# 2. 모델 추론
model(
    "파일(이미지, 동영상, HTTP등) 경로 입력",
    classes=[0, 2],   # 0=person, 2=car 만 탐지
    save=True
)
```

</details>

🖼️ [실습 이미지 다운로드](https://drive.google.com/file/d/1PROO2OfO_f1wgpC1XXj8Wmv3mdRJTCCl/view?usp=drive_link)

---

## 10. HTTP 스트림 (CCTV)

### HTTP 실시간 CCTV 영상 받기

웹캠 대신 인터넷 **m3u8 주소**를 열어 실시간 CCTV 프레임 수신. 도시교통정보센터(UTIC)에서 공개된 CCTV 스트림 URL 사용

### 한눈에 보기 — m3u8 이란?

```
① 영상 → ② 수 초 단위 작은 조각으로 쪼갬 → ③ 순서대로 받아 재생 → 끊김 없는 실시간 송출
```

> **m3u8** = 그 조각들의 재생 목록 파일 — 유튜브 라이브·CCTV·OTT 라이브가 같은 방식

### 스트림 URL 얻는 방법

1. [utic.go.kr/map/map.do?menu=cctv](https://www.utic.go.kr/map/map.do?menu=cctv) 접속
2. 지도에서 원하는 CCTV 클릭 → 영상 팝업
3. 팝업에서 `F12` → **Network** 탭 → 필터에 `m3u8` 입력 (안 보이면 `F5`)
4. `playlist.m3u8` 클릭 → Headers 의 **Request URL** 복사
5. 복사한 주소를 코드의 `stream_url` 에 붙여넣기

> ⚠️ 영상을 우클릭해 복사한 주소는 `blob:` 으로 시작해 쓸 수 없다. `chunklist_…` 가 아니라 **`playlist.m3u8`** 을 고른다.

| 코드 | 역할 |
|---|---|
| `stream_url` | CCTV의 m3u8 주소 — UTIC에서 발급된 실시간 영상 경로 |
| `cv2.VideoCapture(stream_url)` | 웹캠 번호 대신 URL을 넣어 네트워크 영상 열기 |
| 나머지 | 웹캠 코드와 동일 — `q` 키로 종료 |

### CCTV 영상만 띄우기

YOLO 없이 영상이 잘 나오는지 먼저 확인한다.

```python
import cv2

stream_url = "복사한 playlist.m3u8 주소"
cap = cv2.VideoCapture(stream_url)

while cap.isOpened():
    success, frame = cap.read()          # 프레임 한 장 읽기
    if not success:
        print("CCTV URL 확인해주세요.")
        break

    cv2.imshow("CCTV", frame)            # 받은 프레임 그대로 띄우기
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
```

### CCTV 스트림 + YOLO 추론

프레임 한 장마다 YOLO 추론 → 실시간 CCTV 차량·사람 탐지. 웹캠 코드보다 늘어난 건 **두 줄** — 추론하고, 결과 그려진 프레임을 대신 띄운다

#### 한눈에 보기 — 프레임 반복 흐름

```
cv2.VideoCapture(stream_url)          ← m3u8 주소로 열기
while cap.isOpened():
 ┌→ cap.read() → 읽기 성공?
 │     ├─ 실패 → break
 │     └─ 성공 → model(frame)          ← 추가된 줄 ①
 │               → results[0].plot()   ← 추가된 줄 ②
 │               → cv2.imshow()
 │               → q 눌렀나? ── 예 → break
 └──────────── 아니오 (다음 프레임 반복)
반복 끝 — 자원 해제: release() · destroyAllWindows()
```

#### 전체 코드

```python
from ultralytics import YOLO  # YOLO 모델 라이브러리
import cv2                     # OpenCV — 영상·이미지 처리 라이브러리

# 1. 모델 로드 (n = nano, 가장 가벼운 모델 / n → s → m → l → x 순으로 무거워짐)
model = YOLO("yolo11n.pt")

# 2. CCTV 스트림 주소 (UTIC에서 발급된 m3u8 재생 목록 URL)
stream_url = "https://strm1.spatic.go.kr/live/57.stream/playlist.m3u8"
cap = cv2.VideoCapture(stream_url)

# 3. 실시간 프레임 처리
while cap.isOpened():                        # 스트림이 정상 열려 있는 동안 반복
    success, frame = cap.read()              # 프레임 한 장 읽기
    if not success:
        print("CCTV URL 확인 또는 웹캠 확인해주세요.")
        break                                # 읽기 실패 → 루프 종료

    # 3-1. 프레임 한 장 YOLO 추론  ← 추가된 줄
    results = model(frame, conf=0.5, verbose=False)
    # conf=0.5      — 확률 50% 미만 탐지는 버림 (CCTV 저화질이면 0.3까지 낮춰도 됨)
    # verbose=False — 프레임마다 터미널에 로그 찍히는 것 끄기

    # 3-2. 탐지 결과(박스·클래스명·확률)가 그려진 프레임 얻기  ← 추가된 줄
    annotated_frame = results[0].plot()
    # results[0] — 프레임 1장을 넣었으므로 결과도 1개

    cv2.imshow("CCTV YOLO", annotated_frame)  # 원본 frame 대신 결과 프레임을 띄움

    # 'q' 키 누르면 종료
    # cv2.waitKey(1) — 1ms 동안 키 입력 확인 (안 누르면 -1)
    # & 0xFF         — 키 번호의 뒤 8비트만 남김
    #                  (OS 마다 키 번호 앞자리가 달라서 붙임)
    #                  예) q 를 눌렀을 때 waitKey 값
    #                      Windows : 113      → & 0xFF → 113
    #                      mac     : 113      → & 0xFF → 113
    #                      Linux   : 1048689  → & 0xFF → 113  (일부 환경, 0x100071)
    #                  (옛 OpenCV(Linux) 대비 관습, OpenCV 4.x 에서는 없어도 됨)
    # ord('q')       — 'q' 키 번호(113)와 같으면 종료
    if cv2.waitKey(1) & 0xFF == ord('q'):
        print("q키를 눌러서 종료")
        break

cap.release()              # 스트림 자원 해제
cv2.destroyAllWindows()    # 모든 OpenCV 창 닫기
```

#### 코드 설명

| 코드 | 역할 |
|---|---|
| `model(frame)` | 프레임 한 장을 추론 — 영상 파일 경로 대신 이미지 배열을 그대로 넣을 수 있음 |
| `results[0].plot()` | 탐지 박스·클래스명·확률까지 그려진 새 이미지를 돌려줌 — 직접 사각형 그릴 필요 없음 |
| `verbose=False` | 없으면 초당 수십 줄씩 로그가 쏟아져 터미널이 안 보임 |
| `yolo11n.pt` | 첫 실행 시 가중치 파일을 자동 다운로드 (약 5MB) |

### `cv2.waitKey(1) & 0xFF == ord('q')` 요약 설명

> 한 줄 요약 — **"짧은 순간 키 눌렀나? 'q'면 종료"**

```
cv2.waitKey(1) 키 확인 → & 0xFF 뒤 8비트만 → ord('q') 와 비교 → 같으면 종료
```

| 조각 | 뜻 | 참고 |
|---|---|---|
| `cv2.waitKey(1)` | 1ms 동안 키를 눌렀는지 확인 | 안 눌렀으면 통과 → 다음 프레임 표시. **없으면 영상 안 보임** |
| `& 0xFF` | 키 번호를 0~255 범위로 정리 | 어떤 컴퓨터에서든 같은 번호가 되게 하는 안전장치 |
| `ord('q')` | 'q' 키의 번호 = 113 | 누른 키 번호와 같으면 q 를 누른 것 |

#### 0xFF 가 왜 필요한가 — 전화번호 비유

| | 📞 전화번호 | ⌨️ 키 번호 |
|---|---|---|
| 깔끔한 쪽 | 내 수첩 `1234-5678` | 어떤 컴퓨터 `113` |
| 군더더기 붙은 쪽 | 할머니 수첩 `2026년5월17일오후3시통화함1234-5678` | 어떤 컴퓨터 `1114225` |
| 그대로 비교하면 | 글자가 달라 "다른 번호" | `1114225 ≠ 113` → 종료 안 됨 |
| 해결 | 뒤 8자리만 보면 같은 번호 | `& 0xFF` 로 뒷부분만 남기면 둘 다 113 |

```
1114225 → & 0xFF ✂️ 뒷부분만 → 113 → 113 == 113 → 종료
```

#### 1114225 가 113 이 되는 과정

컴퓨터는 켜짐(1)·꺼짐(0) 두 가지만 구분해서 0과 1로만 센다 — **2진수**

| 10진수 (우리) | 2진수 (컴퓨터) |
|---|---|
| 5 | `101` |
| 113 | `0111 0001` |
| 1114225 | `0001 0001 0000 0000 0111 0001` |

> `& 0xFF` = "마지막 8자리만 가져와" — 진짜 키 번호는 마지막 8자리에만 있고 앞쪽은 버리는 부분

| 자릿값 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| 2진수 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |
| 더할 값 | 0 | 64 | 32 | 16 | 0 | 0 | 0 | 1 |

> 1이 켜진 칸의 자릿값만 더한다 — **64 + 32 + 16 + 1 = 113**

#### 왜 8비트만 남길까

| 항목 | 내용 |
|---|---|
| 비트 (bit) | 컴퓨터가 정보를 저장하는 가장 작은 칸 |
| 8비트 | 0~255 까지 표현 |
| 키보드 글자 | 모두 0~127 (7비트면 충분) → 8비트 안에 여유롭게 들어감 |
| 결론 | 뒤 8칸만 남기면 어떤 컴퓨터에서든 키 번호가 같아짐 → 비교 성공 |

| 글자 | 10진수 | 16진수 | 설명 |
|---|---|---|---|
| (공백) | 32 | 0x20 | 스페이스 바 |
| 0 | 48 | 0x30 | 숫자 0 시작 |
| 9 | 57 | 0x39 | 숫자 9 끝 |
| A | 65 | 0x41 | 대문자 A 시작 |
| Z | 90 | 0x5A | 대문자 Z 끝 |
| a | 97 | 0x61 | 소문자 a 시작 |
| **q** | **113** | **0x71** | ← 우리가 찾는 키! |
| z | 122 | 0x7A | 소문자 z 끝 |
| ~ | 126 | 0x7E | ASCII 마지막 글자 |

📚 전체 표 — [위키백과 ASCII 문서](https://ko.wikipedia.org/wiki/ASCII)

> 한 줄 정리 — `& 0xFF` = **"쓸데없는 앞부분 자르고 키 번호만 깔끔하게 만들기"**

---

## 11. 영상에 글자 표시 (putText)

### putText로 영상 위 글자 그리기

`cv2.putText` — 영상에 문자열을 그리는 OpenCV 함수. 탐지 결과(객체 수·상태)를 실시간 프레임 좌측 상단에 → CCTV 알람 UI·디버깅·시연 화면

### 한눈에 보기 — 글자 위치 org 와 좌표

```
(0,0) ───────────▶ x
  │  Detected : 1, Safe     ← org=(10, 30) 이 글자의 "좌측 하단" 기준점
  │                           color=(255, 0, 0) → BGR 이라 파랑
  │    ┌────────┐
  │    │ person │           ← plot() 이 그린 박스
  │    └────────┘
  ▼
  y (클수록 아래로)
```

### cv2.putText 매개변수 7개

| # | 매개변수 | 뜻 |
|:---:|---|---|
| ① | `frame` | 글자 그릴 영상(프레임 이미지) |
| ② | `text` | 출력 문자열 |
| ③ | `org` | 좌측 하단 시작 좌표 (x, y) |
| ④ | `fontFace` | 폰트 스타일 (예 `FONT_HERSHEY_SIMPLEX`) |
| ⑤ | `fontScale` | 폰트 크기(배율) |
| ⑥ | `color` | 글자색 — **BGR 순서** |
| ⑦ | `thickness` | 글자 두께(픽셀) |
| 옵션 | `lineType` | `cv2.LINE_AA` — 글자 가장자리 매끈 (안티앨리어싱) |

### 색상은 BGR 순서 (RGB 아님)

OpenCV 색 순서는 **B(파랑) → G(초록) → R(빨강)** — 일반 RGB 와 반대라 헷갈리기 쉬움

| BGR 값 | 색 |
|---|---|
| `(255, 0, 0)` | 🔵 파랑 |
| `(0, 255, 0)` | 🟢 초록 |
| `(0, 0, 255)` | 🔴 빨강 |

### 전체 코드

```python
from ultralytics import YOLO  # YOLO 모델 라이브러리
import cv2                     # OpenCV — 영상 처리·그리기 라이브러리

# 1. 모델 로드
model = YOLO("yolo11n.pt")

# 2. CCTV 스트리밍 URL 설정
stream_url = "http://210.99.70.120:1935/live/cctv009.stream/playlist.m3u8"

cap = cv2.VideoCapture(stream_url)            # URL을 열어 영상 캡처 객체 생성

# 3. 실시간 프레임 처리
while cap.isOpened():                          # 스트림이 열려 있는 동안 반복
    success, frame = cap.read()                # 프레임 한 장 읽기
    if not success:
        print("웹캠을 못 읽었습니다.")
        break                                  # 읽기 실패 → 루프 종료

    # 3-4. YOLO 추론 → 탐지 결과 얻기
    results = model(frame, conf=0.5, verbose=False)
    annotated_frame = results[0].plot()        # 탐지 박스가 그려진 프레임

    # 3-5. 표시할 값 — 실제 탐지 결과에서 뽑아냄
    count = len(results[0].boxes)              # 탐지된 객체 수 = 박스 개수
    status = "Safe"                            # 상태 문자열 (예: Safe / Warning)
    color = (255, 0, 0)                       # 글자색 — BGR 순서이므로 파랑

    # 3-6. 탐지 객체 수 및 상태 화면에 표시
    cv2.putText(
        annotated_frame,                        # ① 글자를 그릴 영상(탐지 결과 프레임)
        f"Detected : {count}, {status}",        # ② 출력할 문자열 (f-string 포맷)
        (10, 30),                               # ③ 글자 좌측 하단 시작 좌표 (x=10, y=30)
        cv2.FONT_HERSHEY_SIMPLEX,                # ④ 폰트 스타일 (가장 보편적)
        1,                                      # ⑤ 폰트 크기 배율 (1.0 = 기본)
        color,                                  # ⑥ 글자색 (B, G, R)
        2,                                      # ⑦ 글자 두께 (픽셀)
        cv2.LINE_AA                             # (옵션) 안티앨리어싱 — 글자 매끈하게
    )

    # 3-7. OpenCV 윈도우 출력
    cv2.imshow("CCTV Detection", annotated_frame)  # 글자 그려진 프레임을 창에 띄움

    # 3-8. q 키를 누르면 종료
    if cv2.waitKey(1) & 0xFF == ord('q'):
        print('q 키를 눌러서 종료합니다.')
        break

# 4. 자원 해제
cap.release()              # 스트림 해제
cv2.destroyAllWindows()    # 모든 OpenCV 창 닫기
```

### 코드 설명

| 코드 | 역할 |
|---|---|
| `cv2.putText(…)` | 영상 위에 문자열 그리기 |
| `org=(10, 30)` | 글자의 좌측 하단 기준점 — y가 클수록 아래로 |
| `color` | BGR 순서이므로 `(255, 0, 0)`는 파랑 |
| `cv2.LINE_AA` | 글자 가장자리를 부드럽게 (안티앨리어싱) |

### `count = len(results[0].boxes)` — 실제 탐지 수 세기

```
results[0].boxes — 이 프레임의 박스 전부 → 박스 1개 = 객체 1개 → len() = 탐지된 객체 수
```

| 상황 | 결과 |
|---|---|
| 아무것도 안 잡힘 | `0` — 리스트가 비어 에러가 아니라 0 |
| `conf=0.5` 조절 | 낮추면 많이 잡히고, 높이면 확실한 것만 |
| 글자 그릴 대상 | `annotated_frame` — 원본 `frame`에 그리면 탐지 박스가 안 보임 |

### 특정 클래스만 세고 싶다면

사람(0번)·자동차(2번)만 세려면 추론할 때 `classes`로 걸러내면 됨

```python
results = model(frame, conf=0.5, classes=[0, 2], verbose=False)
count = len(results[0].boxes)   # 사람 + 자동차만 카운트
```

> 클래스 번호 확인: `print(model.names)`
