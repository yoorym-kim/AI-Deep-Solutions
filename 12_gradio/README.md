# 🎛️ Gradio

> Python 함수를 웹 화면으로 만들기 — 인사 · 번역 · YOLO 탐지
> 출처: [Gradio — 학습 허브](https://261207-260126-bucheon.vercel.app/gradio.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [개요와 실행](#01-개요와-실행) | `gr.Interface` · `launch()` | - |
| 02 | [기본 웹앱](#02-기본-웹앱) | `inputs="text"` · `share=True` | [v12_02](v12_02_gradio.py) |
| 03 | [번역 웹앱](#03-번역-웹앱) | `MyMemoryTranslator` | [v12_03](v12_03_gradio_trans.py) |
| 04 | [YOLO 이미지 탐지](#04-yolo-이미지-탐지) | `gr.Image()` + YOLO | [v12_04](v12_04_gradio_yolo.py) |
| 05 | [통합 앱 만들기](#05-통합-앱-만들기) | `gr.Blocks` · `.click()` | [v12_05](v12_05_gradio_block.py) |

### 📦 설치

```bash
pip install gradio deep-translator ultralytics
```

### 🧩 Gradio 한눈에

```
함수 만들기 → gr.Interface에 함수 · 입력 · 출력 적기 → launch() → 브라우저에서 사용
```

---

## 01. 개요와 실행

Gradio는 Python 함수에 입력칸과 출력칸을 붙여 웹 화면으로 만들어 주는 라이브러리다. HTML · CSS를 몰라도 AI 데모를 만들고 주소로 공유할 수 있다.

### 실행

```bash
python 12_gradio/v12_02_gradio.py
```

터미널에 나온 주소(보통 `http://127.0.0.1:7860`)를 브라우저에서 연다. 끌 때는 터미널에서 `Ctrl + C`를 누른다.

> 💡 [Streamlit](../11_streamlit/README.md)은 `streamlit run`으로 실행하지만, Gradio는 `python 파일명.py`로 실행한다.

### `gr.Interface` 주요 값

| 값 | 역할 | 예시 |
|---|---|---|
| `fn` | 실행할 함수 · 괄호 없이 이름만 | `fn=say_hello` |
| `inputs` | 입력칸 | `"text"` · `gr.Image(type="numpy")` |
| `outputs` | 출력칸 | `"text"` · `gr.Image()` |
| `title` | 앱 제목 | `title="번역기"` |
| `description` | 앱 설명 | `description="영어 → 한국어"` |

### `launch()` 두 가지

| 코드 | 접속 범위 |
|---|---|
| `launch()` | 내 컴퓨터에서만 |
| `launch(share=True)` | 인터넷 공개 주소 발급 · 최대 1주일 |

> ⚠️ 공개 주소는 **주소를 아는 누구나** 쓸 수 있다. 내 컴퓨터에서 프로그램을 끄면 접속도 끊긴다.

### `numpy.core.multiarray failed to import` 오류가 나면

Gradio가 아니라 numpy 버전 문제다. Gradio가 안에서 불러오는 pandas가 예전 numpy 1.x용이면 생긴다. numpy를 낮추지 말고 pandas · matplotlib을 최신 버전으로 올린다.

```bash
pip install -U pandas matplotlib
```

---

## 02. 기본 웹앱

이름을 적으면 인사말을 돌려주는 가장 간단한 앱이다.

```python
def say_hello(name):
    return "Hello" + name

gr_web = gr.Interface(
    fn=say_hello,   # 실행할 함수
    inputs="text",  # 텍스트 입력창
    outputs="text"  # 텍스트 출력창
)

gr_web.launch(share=True)
```

입력칸의 글자가 함수의 `name`으로 들어가고, `return`한 값이 출력칸에 나온다.

> 💡 위 코드에 `유림`을 넣으면 `Hello유림`처럼 붙어서 나온다. 띄우려면 `"Hello, " + name`으로 쓴다.

---

## 03. 번역 웹앱

영어 문장을 넣으면 한국어로 바꿔 준다. 번역은 `deep_translator`가 하고, Gradio는 화면만 맡는다.

```python
def trans_en_to_ko(sentence):
    translated_sen = MyMemoryTranslator(source="en-US", target="ko-KR").translate(sentence)
    return translated_sen

gr.Interface(
    fn=trans_en_to_ko,
    inputs="text",
    outputs="text",
    title="간단한 번역 웹 사이트",
    description="영어 문장을 입력하면 한국어로 번역됩니다"
).launch()
```

### 번역기 비교

사이트는 `GoogleTranslator`를, 실습 코드는 `MyMemoryTranslator`를 쓴다.

| 항목 | `GoogleTranslator` | `MyMemoryTranslator` |
|---|---|---|
| 언어 코드 | `"en"` · `"ko"` | `"en-US"` · `"ko-KR"` |
| 직접 실행한 결과 | `TooManyRequests` 오류 | 번역됨 |

> ⚠️ `MyMemoryTranslator`에 `"en"`을 쓰면 `LanguageNotSupportedException`이 난다. 500자가 넘는 문장을 넣어도 오류(`NotValidLength`)가 난다.

### 직접 실행한 결과

| 입력 | 결과 |
|---|---|
| `The weather is nice today.` | 오늘은 날씨가 좋습니다. |
| `Hello, nice to meet you.` | 여보세요! 만나서 반갑습니다. 네, 사생활 침해해서 솔직히 죄송합니다. |

> 💡 두 번째 결과에는 원문에 없는 말이 붙었다. MyMemory는 사람들이 등록해 둔 번역도 가져다 쓰므로 결과를 그대로 믿지 말고 확인한다.

---

## 04. YOLO 이미지 탐지

사진을 올리면 YOLO가 사물을 찾아 네모 박스를 그려 준다.

```python
model = YOLO("yolo11n.pt")

def det_image(image):
    results = model(image)
    annotated_image = results[0].plot()
    return annotated_image

gr.Interface(
    fn=det_image,
    inputs=gr.Image(type="numpy"),
    outputs=gr.Image(),
    title="YOLO 이미지 객체 탐지",
    description="이미지를 업로드하면 YOLO 모델이 객체를 탐지합니다."
).launch()
```

| 코드 | 역할 |
|---|---|
| `YOLO("yolo11n.pt")` | 모델 불러오기 · 파일이 없으면 자동으로 내려받음 |
| `gr.Image(type="numpy")` | 올린 사진을 숫자 배열로 바꿔 함수에 전달 (기본값도 `numpy`) |
| `results[0].plot()` | 박스와 이름표를 그린 이미지 |
| `gr.Image()` | 숫자 배열을 다시 그림으로 보여주기 |

- **모델을 함수 밖에서 불러오는 이유:** 함수는 사진을 넣을 때마다 실행된다. 밖에 두면 모델을 한 번만 불러온다.
- **사진 없이 제출하면:** 오류 대신 YOLO에 들어 있는 예제 사진(버스)의 결과가 나온다. 내 사진의 결과로 착각하지 않도록 주의한다.

### 색 순서 주의

Gradio는 사진을 RGB 순서로 주는데, YOLO는 숫자 배열을 BGR 순서로 여긴다. 화면 색은 정상이지만 **탐지 결과가 조금 달라질 수 있다.** `images` 폴더의 사진 4장으로 비교해 보았다.

| 사진 | 그대로 (RGB) | BGR로 바꿈 |
|---|---|---|
| `000000000139` | `chair` 3 · `tv` 1 · `person` 0 | `chair` 4 · `tv` 2 · `person` 1 |
| `000000000632` | `vase` 1 · `chair` 0 | `vase` 0 · `chair` 1 |
| `000000000724` · `000000000785` | 개수 같음 | 개수 같음 |

> 앞의 두 사진은 달라진 항목만 적었다.

맞춰 주려면 넣을 때 순서를 뒤집고, 나온 이미지도 다시 뒤집는다.

```python
results = model(image[..., ::-1])          # RGB → BGR
return results[0].plot()[..., ::-1]        # BGR → RGB
```

---

## 05. 통합 앱 만들기

02 ~ 04의 앱을 탭 3개로 묶어 하나로 만든다.

### `gr.Interface`와 `gr.Blocks`

| 항목 | `gr.Interface` | `gr.Blocks` |
|---|---|---|
| 화면 | Gradio가 알아서 만듦 | 내가 쓴 순서대로 배치 |
| 기능 수 | 1개 | 여러 개 |
| 실행 시점 | Submit 버튼 · 엔터 | `.click()` 등으로 직접 정함 |
| 쓸 때 | 간단한 데모 | 기능이 많거나 배치가 필요할 때 |

> 💡 사이트에는 `Interface`가 입력하면 자동으로 실행된다고 나온다. 6.33 버전에서 확인해 보니 기본은 **Submit 버튼**이고, `live=True`를 넣어야 입력할 때마다 실행된다.

### 핵심 코드

함수는 그대로 두고 화면 부분만 바꾼다.

```python
with gr.Blocks() as gr_web:
    gr.Markdown("# 내가 만든 웹 모음")

    with gr.Tab("인사"):
        name_box = gr.Textbox(label="이름")
        hello_out = gr.Textbox(label="인사말")
        gr.Button("인사하기").click(say_hello, name_box, hello_out)   # 함수, 입력칸, 출력칸

    with gr.Tab("번역"):
        en_box = gr.Textbox(label="영어")
        ko_box = gr.Textbox(label="한국어")
        gr.Button("번역하기").click(trans_en_to_ko, en_box, ko_box)

    with gr.Tab("YOLO 탐지"):
        img_in = gr.Image(type="numpy", label="사진 올리기")
        img_out = gr.Image(label="탐지 결과")
        gr.Button("탐지하기").click(det_image, img_in, img_out)

gr_web.launch(share=True)
```

### 배치 도구

`with`와 함께 쓰고, 들여쓰기가 그대로 화면 구조가 된다. `gr.Markdown()`만 `with` 없이 쓴다.

| 도구 | 역할 |
|---|---|
| `gr.Tab("이름")` | 탭으로 나누기 |
| `gr.Row()` | 가로로 나란히 놓기 |
| `gr.Column()` | 세로로 쌓기 |
| `gr.Accordion("이름")` | 접었다 펴기 |
| `gr.Markdown("...")` | 제목 · 설명 글 넣기 |

### 실행 시점

| 코드 | 언제 실행되나 |
|---|---|
| `.click()` | 버튼을 눌렀을 때 |
| `.submit()` | 텍스트 칸에서 엔터를 쳤을 때 |
| `.change()` | 칸의 내용이 바뀔 때마다 |

### 자주 하는 실수

| 실수 | 결과 |
|---|---|
| `.click()`을 `with gr.Blocks()` 밖에 씀 | `Cannot call click outside of a gradio.Blocks context` 오류 |
| 버튼만 만들고 `.click()`을 안 붙임 | 눌러도 아무 일이 없음 |
| 탭마다 같은 변수 이름을 씀 | 나중 칸이 앞의 칸을 덮어써 헷갈림 · 다른 이름으로 짓기 |
| `launch()`를 `with` 안에 씀 | 화면을 다 만든 뒤 `with` 밖에서 실행하기 |

---

## 📖 용어

| 용어 | 뜻 |
|---|---|
| 인터페이스 | 사용자가 프로그램을 쓰는 화면 |
| 컴포넌트 | 입력칸 · 버튼처럼 화면을 이루는 부품 |
| 데모 | 기능을 보여주려고 간단히 만든 앱 |
| `127.0.0.1` | 내 컴퓨터를 가리키는 주소 (`localhost`와 같음) |
| 이벤트 | 클릭 · 입력처럼 화면에서 일어나는 일 |
| RGB · BGR | 색을 저장하는 순서 (빨강 · 초록 · 파랑 / 파랑 · 초록 · 빨강) |
