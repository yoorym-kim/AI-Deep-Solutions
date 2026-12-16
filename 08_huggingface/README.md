# 🤗 HuggingFace

> 공개된 AI 모델을 API로 사용하기 — LLM 채팅 · 이미지 생성
> 출처: [HuggingFace — 학습 허브](https://261207-260126-bucheon.vercel.app/huggingface.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [개요와 토큰](#01-개요와-토큰) | Models · Datasets · Spaces | - |
| 02 | [LLM 채팅](#02-llm-채팅) | `chat.completions.create()` | [v08_02](v08_02_llm.py) |
| 03 | [이미지 생성](#03-이미지-생성-tti) | `text_to_image()` | [v08_03](v08_03_tti.py) |
| 04 | [허깅페이스 레포 과제](#04-허깅페이스-레포-과제) | CHECKMATE ♟ | [레포](https://github.com/yoorym-kim/261216_bucheon_huggingface_kyr) |

### 📦 설치

```bash
pip install huggingface_hub python-dotenv
```

---

## 01. 개요와 토큰

HuggingFace는 AI 모델과 데이터를 공유하는 플랫폼이다.

| 기능 | 내용 |
|---|---|
| Models | LLM, 이미지 생성, 번역, 분류 등 공개 모델 |
| Datasets | 학습용 데이터 |
| Spaces | Gradio · Streamlit 데모 앱 |
| InferenceClient | 모델을 내려받지 않고 서버에 요청해 사용 |

### 토큰 준비

[토큰 설정 페이지](https://huggingface.co/settings/tokens)에서 토큰을 만들고 `woori/.env`에 넣는다. `hf_`로 시작한다.

```
HF_TOKEN=발급받은 토큰
```

> ⚠️ `os.environ["HF_TOKEN"]`은 **환경변수만** 읽는다. `KeyError: 'HF_TOKEN'`이 나오면 코드 맨 위에 아래 두 줄을 추가해 `.env`를 먼저 읽는다.
>
> ```python
> from dotenv import load_dotenv
> load_dotenv()
> ```

### 서버(provider) 고르기

모델마다 실행해 주는 서버가 다르다.

| 방법 | 예 |
|---|---|
| 자동 | `InferenceClient(provider="auto", ...)` · 생략해도 같음 |
| 직접 지정 | `InferenceClient(provider="fal-ai", ...)` |
| 모델 이름에 붙이기 | `"deepseek-ai/DeepSeek-V3.2:novita"` |

무료로 쓸 수 있는 양에는 한도가 있다.

---

## 02. LLM 채팅

[Groq](../07_groq/README.md)와 사용법이 거의 같다. 클라이언트와 모델 이름만 다르다.

```python
client = InferenceClient(api_key=os.environ["HF_TOKEN"])

completion = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-V3.2",
    messages=[{"role": "user", "content": q}],
)
```

| 출력 | 결과 |
|---|---|
| `completion.choices[0].message` | 역할 등이 함께 담긴 메시지 객체 |
| `completion.choices[0].message.content` | **답변 글자만** |

---

## 03. 이미지 생성 (TTI)

TTI는 Text-to-Image, 글로 설명하면 그림을 만들어 주는 기능이다.

```python
image = client.text_to_image(q, model="black-forest-labs/FLUX.1-dev")
image.save("./tti_result.jpg")   # PIL 이미지 · 확장자에 맞춰 저장
```

### 프롬프트 쓰는 법

영어로 **대상 + 장소·시간 + 그림체 + 품질** 순서로 적으면 원하는 그림에 가까워진다.

| 구분 | 단어 예 |
|---|---|
| 그림체 | `photorealistic` · `watercolor` · `anime style` · `digital art` |
| 품질 | `high quality` · `detailed` · `sharp` |

---

## 04. 허깅페이스 레포 과제

배운 내용을 활용해 만든 서비스 → [♟️ CHECKMATE](https://github.com/yoorym-kim/261216_bucheon_huggingface_kyr)
상품 광고 문구를 근거와 비교해 주는 Streamlit 앱

`.env`는 올리지 않고, `requirements.txt`와 `README.md`는 반드시 넣는다.
