# 🧠 Transformers

> 모델을 내 컴퓨터에 내려받아 문장 다루기 — 유사도 · 감정 분석 · 생성 · 요약 · 번역
> 출처: [Transformers — 학습 허브](https://261207-260126-bucheon.vercel.app/transformers.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 영어 모델 | 코드 |
|:---:|---|---|---|
| 01 | [문장 유사도](#01-문장-유사도) | `all-MiniLM-L6-v2` | [eng](eng/v09_01_sen_en_similar.py) · [kor](kor/v09_01_sen_kor_similar.py) |
| 02 | [감정 분석](#02-감정-분석) | 기본 모델 (DistilBERT SST-2) | [eng](eng/v09_02_sen_en_senti.py) · [kor](kor/v09_02_sen_kor_senti.py) |
| 03 | [텍스트 생성](#03-텍스트-생성) | `gpt2` | [eng](eng/v09_03_sen_en_generation.py) · [kor](kor/v09_03_sen_kor_generation.py) |
| 04 | [요약](#04-요약) | `t5-small` | [eng](eng/v09_04_sen_en_summary.py) · [kor](kor/v09_04_sen_kor_summary.py) |
| 05 | [요약 + 번역](#05-요약--번역) | `t5-small` + MyMemory | [eng](eng/v09_05_sen_en_summary_trans.py) · [kor](kor/v09_05_sen_kor_summary_trans.py) |
| 06 | [한국어 실습](#06-한국어-실습) | 한국어 모델로 교체 | `kor/` |

### 📦 설치

```bash
pip install "transformers<5" "sentence-transformers<6" deep-translator
```

`transformers` 5 버전부터 사용법이 바뀌어 4 버전으로 고정한다.

> ⚠️ 이 버전은 `huggingface_hub`도 1.0 미만으로 낮춘다. [HuggingFace API](../08_huggingface/README.md)를 쓰는 프로젝트와는 **가상환경을 나누는 것**이 안전하다.

### 🧩 pipeline 한눈에

```
글 → 토큰으로 쪼개기 → 모델 계산 → 읽기 쉬운 결과로 정리
     └──────────── pipeline("할 일 이름")이 한 번에 처리 ────────────┘
```

| 할 일 이름 | 결과 꺼내기 |
|---|---|
| `"sentiment-analysis"` | `results[0]["label"]`, `results[0]["score"]` |
| `"text-generation"` | `results[0]["generated_text"]` |
| `"summarization"` | `summary[0]["summary_text"]` |

> ⚠️ 이름이 한 글자라도 틀리면 `Unknown task` 오류가 난다. `summerization` ❌ → `summarization` ✅

모델은 처음 한 번만 내려받고, 다음부터는 저장된 파일을 쓴다.

---

## 01. 문장 유사도

문장을 숫자 384개(벡터)로 바꾼 뒤, 두 벡터의 방향이 얼마나 비슷한지 잰다.

```python
emb1 = model.encode(sen1, convert_to_tensor=True)
emb2 = model.encode(sen2, convert_to_tensor=True)
cos_sim = util.pytorch_cos_sim(emb1, emb2)
```

| 코사인 유사도 | 뜻 |
|:---:|---|
| 1 | 같은 방향 · 의미가 같음 |
| 0 | 관련 없음 |
| -1 | 반대 방향 |

| 직접 실행한 결과 | 유사도 |
|---|:---:|
| "도서관에서 책을 읽는다"를 어순만 바꾼 두 문장 | **0.9723** |
| 고양이가 잔다 ↔ 내일 바다에 간다 | **0.0181** |

---

## 02. 감정 분석

```python
classifier = pipeline("sentiment-analysis")
results = classifier("I feel so sad and gloomy today")
```

| 문장 | `label` | `score` |
|---|---|:---:|
| I'm feeling really great today | POSITIVE | 0.9999 |
| I feel so sad and gloomy today | NEGATIVE | 0.9986 |

- `score`는 **softmax**를 거친 확률이다. 모델이 낸 숫자들을 합이 1이 되도록 바꾼 값이다.
- 기본 모델은 **영어 전용**이고 긍정과 부정만 구분한다. 중립이나 섞인 감정은 표현하지 못한다.

---

## 03. 텍스트 생성

입력한 문장 뒤에 올 토큰을 하나씩 예측해 이어 붙인다.

```python
generator = pipeline("text-generation", model="gpt2")
results = generator(q, max_new_tokens=50, num_return_sequences=1, truncation=True)
```

| 옵션 | 역할 |
|---|---|
| `max_new_tokens` | 새로 만들 토큰 수의 상한 |
| `num_return_sequences` | 만들 문장 개수 |
| `truncation` | 입력이 너무 길면 자르기 |

> GPT-2는 한국어에 약하고, 만들어 낸 내용이 사실이라는 보장도 없다.

---

## 04. 요약

```python
summarizer = pipeline("summarization", model="t5-small")
summary = summarizer(text, min_length=50, max_length=70, do_sample=False)
```

| 옵션 | 역할 |
|---|---|
| `min_length` | 최소 토큰 수 |
| `max_length` · `max_new_tokens` | 최대 토큰 수 · **둘 다 있으면 `max_new_tokens`가 우선** |
| `do_sample=False` | 실행할 때마다 같은 결과 |
| `no_repeat_ngram_size=2` | 같은 표현 반복 방지 |

### 인코더와 디코더

```
원문 → [인코더] 의미를 숫자로 이해 → [디코더] 숫자를 새 문장으로 → 요약문
```

T5는 글 앞에 붙는 **접두사**를 보고 할 일을 구분한다. 요약은 `summarize: `이며 pipeline이 자동으로 붙여준다.

---

## 05. 요약 + 번역

요약한 문장을 번역 API로 한 번 더 바꾼다.

```python
def trans_en_to_ko(sentence):
    return MyMemoryTranslator(source="en-US", target="ko-KR").translate(sentence)
```

| 번역기 | 언어 코드 | 특징 |
|---|---|---|
| `GoogleTranslator` | `en`, `ko` | 같은 IP에서 요청이 몰리면 `TooManyRequests` |
| `MyMemoryTranslator` | `en-US`, `ko-KR` | 키 없이 하루 5,000자 · **한 번에 500자까지** |

> 요약 모델은 내 컴퓨터에서 돌지만, 번역은 인터넷으로 글을 보낸다. 개인정보가 담긴 글은 넣지 않는다.

---

## 06. 한국어 실습

영어 모델은 한국어를 잘 다루지 못하므로 **모델과 원문을 함께** 바꾼다.

| STEP | 한국어 모델 | 함께 바꾼 점 |
|:---:|---|---|
| 01 유사도 | `jhgan/ko-sroberta-multitask` | 문장만 한국어로 |
| 02 감정 | `tabularisai/multilingual-sentiment-analysis` | 라벨이 2개 → **5단계** |
| 03 생성 | `skt/kogpt2-base-v2` | `repetition_penalty=1.5` 로 반복 줄이기 |
| 04 요약 | `gogamza/kobart-summarization` | `no_repeat_ngram_size=2` 로 반복 줄이기 |
| 05 요약 + 번역 | `gogamza/kobart-summarization` + MyMemory | 번역 방향을 한국어 → 영어로 |

### 직접 실행한 결과

**01 유사도**

| 비교한 문장 | 유사도 |
|---|:---:|
| 그는 도서관에서 책을 읽고 있다 ↔ 그는 책을 읽으며 도서관에 있다 | **0.9562** |
| 고양이가 소파에서 자고 있다 ↔ 내일 나는 바다에 갈 것이다 | **-0.0445** |

**02 감정**

| 문장 | `label` | `score` |
|---|---|:---:|
| 오늘 기분이 정말 최고야 | Very Positive | 0.7309 |
| 오늘은 너무 슬프고 우울해 | Very Negative | 0.3571 |

> 라벨은 `Very Negative` · `Negative` · `Neutral` · `Positive` · `Very Positive` 5개다. 확률을 5개로 나눠 갖기 때문에 영어 모델(2개)보다 점수가 낮게 나올 수 있다.

**03 생성** — 실행할 때마다 결과가 달라진다. 문장은 자연스러워도 앞뒤 내용이 맞지 않을 수 있다.

**04번을 바꾸며 알게 된 점:** 처음에는 요약에 "이를 이를 본"처럼 말이 겹쳤는데, `no_repeat_ngram_size=2`를 넣자 사라졌다.

---

## 📖 용어

| 용어 | 뜻 |
|---|---|
| 임베딩 | 글을 의미가 담긴 숫자 묶음으로 바꾼 것 |
| 토큰 | 모델이 글을 읽는 작은 조각 |
| 코퍼스 | 학습에 쓰는 많은 양의 글 |
| 트랜스포머 | 문장 속 단어들의 관계를 한꺼번에 살피는 모델 구조 |
| 텐서 | 숫자를 여러 차원으로 담는 그릇 · 1차원이면 벡터, 2차원이면 행렬 |
| 모델 ID | `작성자/모델명` 형식의 HuggingFace 모델 주소 |
