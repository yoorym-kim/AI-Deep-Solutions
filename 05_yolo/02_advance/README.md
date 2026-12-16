# 🚀 YOLO 심화

> 찾는 것에서 한 걸음 더 — 추적 · 알람 · 거리 · 구역 · 속도 · 작은 물체 · 세그먼테이션 · 웹 앱
> 출처: [YOLO — 학습 허브](https://261207-260126-bucheon.vercel.app/yolo.html) (심화 카테고리)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [추적](#01-추적-tracking) | `model.track()` · `persist=True` | [v05a_01](v05a_01_track.py) |
| 02 | [히트맵](#02-히트맵-heatmap) | `solutions.Heatmap` | [v05a_02](v05a_02_heatmap.py) |
| 03 | [보안 알람](#03-보안-알람-securityalarm) | `records` · Gmail 앱 비밀번호 | [v05a_03](v05a_03_alarm.py) |
| 04 | [블러 처리](#04-블러-처리-objectblurrer) | `blur_ratio` · 얼굴 전용 모델 | [v05a_04](v05a_04_blur.py) |
| 05 | [거리 계산](#05-거리-계산-distancecalculation) | 클릭 2번 · 픽셀 거리 | [v05a_05](v05a_05_distance.py) |
| 06 | [거리 상태 분류](#06-거리-상태-분류) | `pixels_distance` · 임계값 | [v05a_06](v05a_06_distace_status.py) |
| 07 | [영역 카운팅](#07-영역-카운팅-regioncounter) | 다각형 좌표 dict | [v05a_07](v05a_07_region.py) |
| 08 | [마우스로 좌표 얻기](#08-마우스로-좌표-얻기) | `cv2.setMouseCallback` | [v05a_08](v05a_08_get_region.py) |
| 09 | [출입 카운팅](#09-출입-카운팅-objectcounter) | 점 2개 = 줄 1개 · IN/OUT | [v05a_09](v05a_09_inandout.py) |
| 10~12 | [SAHI 작은 물체 탐지](#10-12-sahi-작은-물체-탐지) | 통째로 vs 타일로 잘라서 | [10](v05a_10_sahi_img.py) · [11](v05a_11_sahi_basic.py) · [12](v05a_12_sahi_slice.py) |
| 13 | [속도 추정](#13-속도-추정-speedestimator) | `meter_per_pixel` 보정 | [v05a_13](v05a_13_speed.py) |
| 14 | [SAM](#14-sam) | 모든 물체를 픽셀 단위로 분할 | [v05a_14](v05a_14_sam.py) |
| 15 | [FastSAM](#15-fastsam) | 글자로 대상 지정 | [v05a_15](v05a_15_fastsam.py) |
| 16 | [이미지 검색 앱](#16-이미지-검색-앱-searchapp) | CLIP · Flask | [v05a_16](v05a_16_search.py) |
| 17 | [Streamlit 웹 UI](#17-streamlit-웹-ui) | `solutions.Inference` | [v05a_17](v05a_17_streamlit.py) |
| + | [OpenVINO 변환과 FPS 측정](#추가-openvino-변환과-fps-측정) | 이론만 정리 (코드 없음) | - |

### 📦 설치와 실행

```bash
pip install ultralytics opencv-python sahi streamlit python-dotenv
```

- 코드 속 파일 경로가 `05_yolo/02_advance/...` 형식이라 **`woori` 폴더에서 실행**한다.
- 영상·이미지·모델 파일은 용량 때문에 깃에 올리지 않았다.

### 🧩 solutions 공통 사용법

STEP 02~09, 13은 모두 같은 모양이다. **객체를 만들고 → 프레임을 넣고 → `plot_im`을 보여준다.**

```python
tool = solutions.기능이름(model="yolo11n.pt", ...)  # 반복문 밖에서 한 번만 생성

results = tool(frame)                   # 프레임마다 호출
cv2.imshow("WINDOW", results.plot_im)   # 결과 화면
```

| 구분 | 반환값 | 화면에 그릴 때 |
|---|---|---|
| `model(frame)` · `model.track(frame)` | 결과 **리스트** | `results[0].plot()` |
| `solutions` 객체 호출 | `SolutionResults` **객체** | `results.plot_im` |

> ⚠️ `cv2.waitKey()`가 없으면 창이 갱신되지 않아 "응답 없음"이 되고, 키 입력도 받지 못한다.

---

## 01. 추적 (Tracking)

탐지는 프레임마다 새로 찾고, 추적은 물체마다 **고유 번호(ID)** 를 붙여 계속 따라간다.

| 구분 | 프레임 처리 | ID |
|---|---|---|
| 탐지 `model()` | 프레임마다 따로 | 없음 |
| 추적 `model.track()` | 앞뒤 프레임을 연결 | 같은 물체는 같은 번호 |

```python
results = model.track(frame, persist=True)   # 이전 프레임 정보를 기억
annotated_frame = results[0].plot()
```

### 추적기 고르기 — `tracker="이름.yaml"`

기본 추적기(ultralytics 8.4 기준 `tracktrack`)는 신뢰도 0.7 이상에만 새 ID를 준다. CCTV처럼 물체가 작으면 박스만 나오고 ID가 없을 수 있다.

| 추적기 | 새 ID 기준 | 어울리는 상황 |
|---|:---:|---|
| `tracktrack` | 0.7 | 물체가 크고 선명할 때 (기본값) |
| `bytetrack` | 0.25 | 작고 흐린 물체, CCTV · 가볍고 빠름 |
| `botsort` | 0.25 | 카메라가 흔들릴 때 |
| `ocsort` | 0.25 | 가려졌다 다시 나타나는 일이 많을 때 |
| `deepocsort` | 0.3 | 비슷한 물체가 많고 자주 가려질 때 · 무거움 |
| `fasttrack` | 0.25 | 빠르면서 가림에도 강해야 할 때 |

### 막혔을 때

| 증상 | 이유 · 해결 |
|---|---|
| 같은 사람의 ID가 계속 바뀜 | `persist=True`가 빠짐 |
| 가려졌다 나오면 ID가 바뀜 | 정상 범위 · 추적기를 바꿔 비교 |
| 놓치는 물체가 많음 | `conf`를 0.3~0.4로 낮춤 (대신 오탐 증가) |

📚 [Ultralytics — 다중 객체 추적](https://docs.ultralytics.com/ko/modes/track/)

---

## 02. 히트맵 (Heatmap)

물체가 자주 나타난 자리를 색으로 쌓아 보여준다. 매장 동선이나 인기 매대 분석에 쓴다.

```python
heatmap = solutions.Heatmap(
    model="yolo11n.pt",
    colormap=cv2.COLORMAP_DEEPGREEN   # 색상표: MAGMA · JET · HOT · PARULA 등
)
```

- **누적 방식**이라 영상 초반에는 거의 안 보인다. 몇 분 이상의 영상에서 패턴이 드러난다.
- 사람만 보려면 `classes=[0]`, 자동차만 보려면 `classes=[2]`를 추가한다.

---

## 03. 보안 알람 (SecurityAlarm)

정한 물체가 일정 수 이상 잡히면 이메일을 보낸다.

```
프레임 → 탐지 · 추적 → 물체 수 ≥ records ? → 메일 1통 발송
```

### 준비 — Gmail 앱 비밀번호

1. Google 계정에서 2단계 인증을 켠다.
2. 보안 → 앱 비밀번호에서 16자리를 발급받는다. (평소 비밀번호로는 로그인되지 않는다)
3. 코드에 적지 않고 `.env`에 둔다.

```
GMAIL_FROM=보내는 주소
GMAIL_APP_PASSWORD=앱 비밀번호 16자리
GMAIL_TO=받는 주소
```

```python
google_alarm = solutions.SecurityAlarm(model="yolo11n.pt", classes=[2], records=2)
google_alarm.authenticate(from_email, password, to_email)   # 반복문 전에 한 번만
```

| 코드 | 역할 |
|---|---|
| `records=2` | 한 프레임에 2개 이상 잡히면 발송 (기본 5) |
| `classes=[2]` | 자동차만 감시 |
| `.authenticate()` | 메일 서버 로그인 · 실패하면 여기서 오류 |

**메일이 안 올 때:** `records` 수에 도달했는지 → 스팸함 → 앱 비밀번호 오타 → 네트워크의 587 포트 차단 순서로 확인한다. 한 번 보낸 뒤에는 프로그램을 다시 실행해야 또 보낸다.

---

## 04. 블러 처리 (ObjectBlurrer)

탐지한 영역만 자동으로 흐리게 만든다. 좌표를 직접 지정하지 않아도 움직이는 대상을 따라간다.

```python
blurrer = solutions.ObjectBlurrer(
    model="05_yolo/02_advance/yolov11n-face.pt",  # 얼굴 전용 모델
    blur_ratio=0.3,                               # 블러 강도
    classes=[0]
)
```

| 모델 | 흐려지는 곳 |
|---|---|
| `yolo11n.pt` | 사람 **전체** (COCO 80개 클래스에 얼굴이 없음) |
| `yolov11n-face.pt` | **얼굴만** · [직접 내려받아야 함](https://github.com/akanametov/yolo-face) |

- 블러가 약하면 `blur_ratio`를 1.0 쪽으로 올린다.
- **탐지하지 못한 얼굴은 가려지지 않는다.** 확실히 가려야 하면 `conf`를 낮추거나 더 큰 모델을 쓴다.
- 화면 표시만 하므로, 파일로 남기려면 `cv2.VideoWriter`가 따로 필요하다.

---

## 05. 거리 계산 (DistanceCalculation)

화면에서 물체 2개를 클릭하면 두 중심점 사이의 거리를 잰다.

```python
distance = solutions.DistanceCalculation(model="yolo11n.pt")

cv2.namedWindow("Distance", cv2.WINDOW_NORMAL)                            # ① 창 먼저
cv2.setMouseCallback("Distance", distance.mouse_event_for_distance)       # ② 클릭 연결
```

| 조작 | 동작 |
|---|---|
| 좌클릭 2번 | 물체 2개 선택 → 거리 표시 |
| 우클릭 | 선택 초기화 |

- 클릭이 안 먹으면 `namedWindow` · `setMouseCallback` · `imshow`의 **창 이름이 모두 같은지** 본다.
- 단위는 미터가 아니라 **픽셀**이다. 원근 때문에 멀리 있는 1m는 더 짧게 나온다.

---

## 06. 거리 상태 분류

STEP 05의 거리를 기준값과 비교해 상태를 터미널에 출력한다.

```
물체 2개 미선택 → Not Selected
거리 < 100px    → Danger
거리 < 200px    → Warning
그 외           → Safe
```

```python
results = distance(frame)
dis = results.pixels_distance

if len(distance.selected_boxes) < 2:   # 선택 전에는 거리가 0 → Danger로 잘못 나오는 것 방지
    status = "Not Selected"
```

- 100 · 200은 정답이 아니라 **실습용으로 정한 값**이다. 카메라 높이와 줌에 맞춰 조절한다.
- `prev_status`와 비교해 **상태가 바뀔 때만** 출력하면 터미널이 깔끔하다.
- `continue`를 쓴다면 `cv2.waitKey()`를 그보다 앞에 둔다. 뒤에 있으면 `q`로 종료할 수 없다.

---

## 07. 영역 카운팅 (RegionCounter)

다각형 안에 있는 물체 수를 센다. dict에 키를 추가하면 여러 구역을 동시에 센다.

```python
region_points = {
    "region-1": [(9, 179), (342, 180), (333, 464), (12, 461)],                  # 사각형
    "region-3": [(269, 110), (228, 151), (351, 215), (394, 149), (331, 119)]    # 오각형도 가능
}
yolo_region = solutions.RegionCounter(model="yolo11n.pt", region=region_points)

re_frame = cv2.resize(frame, (640, 480))   # 좌표를 잰 크기와 똑같이
results = yolo_region(re_frame)
```

- 꼭짓점은 테두리를 따라 **한 방향으로** 적는다. 순서가 엇갈리면 선이 교차한다.
- 구역이 엉뚱한 곳에 그려지면 좌표를 잰 해상도와 프레임 크기가 다른 것이다.

---

## 08. 마우스로 좌표 얻기

STEP 07 · 09에 넣을 좌표를 화면 클릭으로 알아낸다.

```python
def mouse_callback(event, x, y, flags, param):
    if event == cv2.EVENT_LBUTTONDOWN:
        points.append((x, y))
        print(f"클릭된 좌표는 {x, y} 입니다.")
```

| 인자 | 뜻 |
|---|---|
| `event` | 어떤 동작인지 (좌클릭, 우클릭, 이동 등) |
| `x`, `y` | 클릭한 위치 |
| `flags` | 함께 누른 키 (Ctrl, Shift, Alt) |
| `param` | 밖에서 넘겨준 값 |

> `flags`와 `param`은 쓰지 않아도 자리를 비울 수 없다. OpenCV가 항상 인자 5개를 넘기기 때문이다.

**찍는 순서:** 좌상단 → 좌하단 → 우하단 → 우상단

---

## 09. 출입 카운팅 (ObjectCounter)

선을 하나 긋고, 넘어가는 물체를 방향에 따라 IN과 OUT으로 센다.

```python
count_points = [(52, 352), (373, 368)]   # 점 2개 = 줄 1개
counter = solutions.ObjectCounter(model="yolo11n.pt", region=count_points)
```

| 항목 | 내용 |
|---|---|
| 줄 방향 | 물체가 지나가는 길과 **직각**으로 긋는다 · 나란하면 넘지 않아 0 |
| 중복 방지 | 한 번 센 ID는 다시 세지 않는다 |
| 중복되는 경우 | 가려졌다가 새 ID를 받으면 또 센다 |
| IN/OUT 반대 | 점 순서를 바꿔도 그대로 · 숫자를 바꿔 읽는다 |

> ⚠️ 선 좌표를 640×480 화면에서 쟀으므로, `counter(frame)`이 아니라 크기를 맞춘 **`counter(re_frame)`** 을 써야 선 위치가 맞는다.

---

## 10-12. SAHI 작은 물체 탐지

SAHI는 사진을 조각(타일)으로 잘라 각각 추론한 뒤 합친다. 멀리서 찍은 작은 차나 사람을 찾을 때 쓴다.

| STEP | 하는 일 | 함수 |
|:---:|---|---|
| 10 | 연습용 이미지 2장 내려받기 | `download_from_url()` |
| 11 | 통째로 한 번 추론 (비교 기준) | `get_prediction()` |
| 12 | 200×200 타일로 잘라 추론 | `get_sliced_prediction()` |

```python
results = get_sliced_prediction(
    "demo_data/small-vehicles1.jpeg",
    detection_model,
    slice_height=200, slice_width=200,                   # 타일 크기
    overlap_height_ratio=0.1, overlap_width_ratio=0.1    # 경계에서 잘리는 물체 방지
)
print(f"탐지 수 : {len(results.object_prediction_list)}")
```

- 11과 12는 **추론 함수만 다르다.** 두 탐지 수의 차이가 슬라이싱 효과다.
- 타일은 찾을 물체의 2~4배 크기, 겹침은 0.1~0.2 정도가 무난하다.
- 타일 수만큼 추론을 반복하므로 **정확도를 얻는 대신 느려진다.**
- `export_dir`에는 파일 이름이 아니라 **폴더**를 넣는다.

---

## 13. 속도 추정 (SpeedEstimator)

차가 움직인 픽셀 거리를 실제 거리로 바꿔 km/h로 계산한다.

```python
yolo_speed = solutions.SpeedEstimator(
    model="yolo11n.pt",
    classes=[2],           # 자동차만
    meter_per_pixel=0.5,   # 1픽셀이 몇 m인지 — 현장마다 직접 보정
    max_speed=120          # 이보다 큰 값은 120으로 표시
)
```

### `meter_per_pixel` 구하기

```
실제 길이(m) ÷ 화면 길이(px)      예) 차선 점선 3m ÷ 6px = 0.5
```

| 방법 | 설명 | 특징 |
|---|---|---|
| 기준물 측정 | 길이를 아는 차선, 횡단보도 등을 화면에서 잰다 | 가장 간단 |
| 호모그래피 | `cv2.findHomography()`로 위에서 본 화면처럼 편다 | 원근 왜곡을 줄임 |
| 카메라 캘리브레이션 | 체커보드를 찍어 렌즈 왜곡까지 보정 | 가장 정밀 |

> 화면 하나에 값 하나만 쓰면 근사치다. 차가 실제로 지나가는 도로면에서 재야 한다.

---

## 14. SAM

Meta의 Segment Anything Model. 따로 학습하지 않아도 이미지 속 물체를 **픽셀 단위로 전부** 나눈다.

```python
model = SAM("sam_b.pt")          # 빠름 · sam_l.pt는 더 정확
model(image_path, save=True)     # runs/segment/ 아래에 저장
```

- 무거운 인코더를 써서 느리다. 실시간 영상에는 맞지 않는다.
- 특정 물체만 원하면 `points=`나 `bboxes=`로 위치를 알려준다.

---

## 15. FastSAM

YOLO 분할 구조를 써서 SAM보다 빠르고, **글자로 대상을 지정**할 수 있다.

```python
model = FastSAM("FastSAM-s.pt")           # s = 빠름, x = 정확
results = model(img_path, texts="girl")
cv2.imwrite("fastsam_result.jpg", results[0].plot())
```

| 구분 | SAM | FastSAM |
|---|---|---|
| 대상 | 보이는 것 전부 | 글자로 고른 것 |
| 속도 | 느림 | 빠름 |
| 쓰임 | 정밀한 분할 | 실습 · 실시간 |

> 글자와 이미지의 비슷한 정도(CLIP)로 고르기 때문에 엉뚱한 물체가 잡힐 수 있다. 단어를 더 구체적으로 바꿔 본다.

---

## 16. 이미지 검색 앱 (SearchApp)

단어를 입력하면 폴더 안에서 비슷한 이미지를 찾아준다.

```
폴더 속 이미지 → CLIP으로 벡터 변환 → 단어도 벡터로 변환 → 코사인 유사도 순으로 표시
```

```python
app = solutions.SearchApp(device="cpu")   # data="사진 폴더"로 내 사진 검색
app.run(debug=True)                       # http://127.0.0.1:5000
```

- **Flask 앱**이라 `python 파일명.py`로 실행한다. `streamlit run`으로 켜면 오류가 난다.
- 처음에는 모델 다운로드와 이미지 변환 때문에 오래 걸린다.

---

## 17. Streamlit 웹 UI

코드 몇 줄로 실시간 탐지 화면을 만든다.

```python
app = solutions.Inference(model="yolo11n.pt")   # 직접 학습한 best.pt도 가능
app.inference()
```

```bash
streamlit run 05_yolo/02_advance/v05a_17_streamlit.py
```

| 앱 | 실행 명령 | 기본 주소 |
|---|---|---|
| STEP 16 SearchApp (Flask) | `python 파일명.py` | `http://127.0.0.1:5000` |
| STEP 17 Inference (Streamlit) | `streamlit run 파일명.py` | `http://localhost:8501` |

---

## 추가. OpenVINO 변환과 FPS 측정

사이트에는 있지만 이 폴더에는 코드가 없는 내용이라 개념만 정리했다.

### OpenVINO — Intel CPU용 모델로 바꾸기

```python
YOLO("yolo11n.pt").export(format="openvino")   # pip install openvino
model = YOLO("yolo11n_openvino_model/")        # 파일이 아니라 폴더를 넣는다
```

| `format` | 쓰는 곳 |
|---|---|
| `onnx` | 여러 환경에서 두루 |
| `openvino` | Intel CPU |
| `engine` | NVIDIA GPU (TensorRT) |
| `coreml` | 아이폰 · 맥 |
| `tflite` | 안드로이드 · 라즈베리파이 |

### FPS — 1초에 몇 장 처리하는지

```python
start = time.perf_counter()
results = model(frame, verbose=False)
fps = 1 / (time.perf_counter() - start)   # 1장에 0.05초 → 20 FPS
```

- 시간 **간격**은 `time.time()`보다 눈금이 촘촘한 `time.perf_counter()`로 잰다.
- 두 모델을 비교할 때는 `imgsz`를 똑같이 맞추고 **한 번에 하나씩** 잰다. 처음 몇 프레임은 느리므로 제외한다.
- 변환해도 AMD CPU이거나 모델이 작으면 빨라지지 않을 수 있다.

📚 [Ultralytics — 내보내기 형식](https://docs.ultralytics.com/modes/export#export-formats)
