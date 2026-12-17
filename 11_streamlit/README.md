# 🎈 Streamlit

> Python만으로 웹 앱 만들기 — CCTV 실시간 탐지 · 실시간 그래프
> 출처: [Streamlit — 학습 허브](https://261207-260126-bucheon.vercel.app/streamlit.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [개요와 실행](#01-개요와-실행) | `streamlit run` · `st.*` 함수 | - |
| 02 | [CCTV 실시간 탐지](#02-cctv-실시간-탐지) | `st.empty()` + YOLO | [v11_02](v11_02_streamlit_basic.py) |
| 03 | [영상 + 실시간 그래프](#03-영상--실시간-그래프) | `bar_chart()` · `@st.cache_resource` | [v11_03](v11_03_streamlit_graph.py) |

### 📦 설치

```bash
pip install streamlit ultralytics opencv-python pandas
```

### 🧩 실시간 화면 한눈에

```
st.empty()로 빈 자리 만들기 → CCTV에서 프레임 읽기 → YOLO 탐지 → 빈 자리에 덮어쓰기
                              └──────────── 프레임마다 반복 ────────────┘
```

---

## 01. 개요와 실행

Streamlit은 HTML · CSS · JavaScript 없이 Python 코드만으로 웹 화면을 만드는 라이브러리다. AI 데모나 대시보드를 빠르게 만들 때 쓴다.

### 실행

```bash
streamlit run 11_streamlit/v11_02_streamlit_basic.py
```

브라우저에서 `http://localhost:8501`이 열린다. 끌 때는 터미널에서 `Ctrl + C`를 누른다.

> ⚠️ `python 파일명.py`로 실행하면 웹 화면이 뜨지 않고 `missing ScriptRunContext` 경고만 나온다.

### 주요 함수

| 함수 | 역할 |
|---|---|
| `st.set_page_config()` | 페이지 제목 · 너비 설정 |
| `st.title()` | 큰 제목 |
| `st.empty()` | 나중에 내용을 채울 빈 자리 (placeholder) |
| `st.columns(n)` | 화면을 좌우 n칸으로 나누기 |
| `st.warning()` | 노란 경고 메시지 |
| `st.button()` · `st.sidebar` | 버튼 · 사이드바 |
| `자리.image()` | 빈 자리에 이미지 넣기 |
| `자리.bar_chart()` | 빈 자리에 막대 그래프 넣기 |

### 꼭 알아둘 동작 방식

Streamlit은 버튼을 누르거나 값을 바꿀 때마다 **코드를 처음부터 다시 실행한다.** 그래서 모델처럼 무거운 것은 한 번만 불러오도록 캐시에 저장한다. → [03. `@st.cache_resource`](#모델은-한-번만-불러오기)

---

## 02. CCTV 실시간 탐지

CCTV 영상을 한 장씩 읽어 YOLO로 탐지하고, 같은 자리에 계속 덮어써서 영상처럼 보여준다.

| 순서 | 할 일 | 코드 |
|:---:|---|---|
| 1 | 페이지 설정 | `st.set_page_config(layout="wide")` |
| 2 | 영상 자리 비워두기 | `frame_placeholder = st.empty()` |
| 3 | CCTV 연결 | `cv2.VideoCapture(주소)` |
| 4 | 모델 불러오기 | `YOLO("yolo11n.pt")` |
| 5 | 프레임마다 탐지 · 표시 | `while cap.isOpened():` |
| 6 | 연결 닫기 | `cap.release()` |

```python
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        st.warning("프레임 읽기 실패")
        break
    results = model(frame)
    annotated_frame = results[0].plot()                       # 네모 박스를 그린 이미지
    frame_placeholder.image(annotated_frame, channels="BGR")  # 같은 자리에 덮어쓰기
```

- **`st.empty()`를 쓰는 이유:** 반복문 안에서 `st.image()`를 쓰면 이미지가 아래로 계속 쌓인다. 빈 자리에 덮어써야 영상처럼 보인다.
- **`channels="BGR"`을 쓰는 이유:** OpenCV는 색을 BGR 순서로 저장한다. 빠뜨리면 빨강과 파랑이 뒤바뀐다.
- **`cv2.imshow()`는 쓰지 않는다.** 화면은 브라우저에 나오므로 `cv2.destroyAllWindows()`도 필요 없다.

> 💡 사이트에는 `set_page_config()`를 반드시 맨 위에 쓰라고 나온다. 직접 해 보니 1.68 버전에서는 `st.title()` 뒤에 써도 오류가 없었다. 예전 버전에서는 오류가 나므로 맨 위에 두는 습관이 안전하다.

> ⚠️ `프레임 읽기 실패`가 뜨면 CCTV 주소가 바뀌었거나 끊긴 것일 수 있다. 새 주소는 [OpenAPI](../06_openapi/README.md)에서 배운 방법으로 받는다.

---

## 03. 영상 + 실시간 그래프

위에는 CCTV 영상, 아래에는 탐지한 개수 그래프를 보여준다.

### 화면 나누기

`st.empty()`를 두 번 쓰면 **적은 순서대로** 위에서 아래로 놓인다.

```python
frame_box = st.empty()   # 위 : 영상
chart_box = st.empty()   # 아래 : 그래프
```

### 모델은 한 번만 불러오기

```python
@st.cache_resource
def load_model():
    return YOLO("yolo11n.pt")

model = load_model()
```

코드가 다시 실행되어도 함수 안은 처음 한 번만 실행되고, 그다음부터는 저장해 둔 모델을 쓴다.

### 탐지 결과를 그래프로

```python
results = model(frame)[0]                                   # 사진 1장이어도 리스트로 나와 [0]으로 꺼냄
labels = [model.names[int(c)] for c in results.boxes.cls]   # 클래스 번호 → 이름
counts = pd.Series(labels, dtype=str).value_counts()       # 이름별 개수

frame_box.image(results.plot(), channels="BGR")
chart_box.bar_chart(counts)
```

| 단계 | 모습 | 예시 |
|---|---|---|
| `labels` | 이름 리스트 | `["car", "person", "car"]` |
| `pd.Series(labels)` | 번호가 붙은 한 줄 표 | `0 car` · `1 person` · `2 car` |
| `.value_counts()` | 이름별 개수 · 많은 순 | `car 2` · `person 1` |
| `bar_chart(counts)` | 막대 그래프 | 가로축 = 이름, 세로축 = 개수 |

> 💡 `dtype=str`은 아무것도 탐지되지 않아 리스트가 비었을 때를 대비한 것이다. pandas 3.1에서는 빼도 오류가 없었지만, 자료형이 일정하도록 적어 둔다.

### 직접 실행한 결과

v11_02의 CCTV 주소에서 프레임을 읽어 개수를 세어 보았다. 같은 장소도 프레임마다 개수가 달라진다.

| 프레임 | `car` | `bus` |
|:---:|:---:|:---:|
| 30번째 | 17 | 2 |
| 60번째 | 13 | 4 |

> 그래프는 **지금 화면에 보이는 수**이지, 지나간 차를 모두 더한 수가 아니다. 지나간 수를 세려면 [YOLO 심화](../05_yolo/02_advance/README.md)의 카운팅을 쓴다.

---

## 📖 용어

| 용어 | 뜻 |
|---|---|
| 대시보드 | 여러 정보를 한 화면에 모아 보여주는 페이지 |
| placeholder | 나중에 내용을 채우거나 바꿀 빈 자리 |
| 프레임 | 영상을 이루는 사진 한 장 |
| 캐시 | 다시 쓰려고 저장해 둔 결과 |
| m3u8 | 실시간 영상 방송에 쓰는 주소 형식 |
| Series | pandas의 한 줄짜리 표 · 엑셀의 열 하나와 비슷함 |
