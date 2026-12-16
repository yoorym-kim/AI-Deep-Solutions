# 🔍 OCR

> 이미지 속 글자를 텍스트로 뽑아내기 — Tesseract · pytesseract
> 출처: [OCR — 학습 허브](https://261207-260126-bucheon.vercel.app/ocr.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [개요와 설치](#01-개요와-설치) | Tesseract 엔진 + pytesseract | - |
| 02 | [이미지 텍스트 인식](#02-이미지-텍스트-인식) | `image_to_string()` | [v10_02](v10_02_ocr_img.py) |
| 03 | [lang 옵션과 한국어 인식](#03-lang-옵션과-한국어-인식) | `lang="kor+eng"` | [v10_03](v10_03_ocr_kor.py) |
| 04 | [결과 다듬기](#04-결과-다듬기) | `.strip()` · 전처리 | - |

### 📦 설치

```bash
pip install pytesseract pillow
```

> ⚠️ 이것만으로는 실행되지 않는다. **Tesseract 프로그램**도 따로 설치해야 한다. → [01. 개요와 설치](#01-개요와-설치)

### 🧩 OCR 한눈에

```
Tesseract 경로 지정 → 이미지 불러오기 → OCR 수행 → 결과 출력
                      Image.open()     image_to_string()
```

---

## 01. 개요와 설치

OCR(Optical Character Recognition, 광학 문자 인식)은 사진 속 글자를 읽어 텍스트로 바꾸는 기술이다. 간판이나 문서를 글자로 옮길 때 쓴다.

| 구성 요소 | 역할 |
|---|---|
| Tesseract | 실제로 글자를 읽는 엔진 · 파이썬과 별개인 프로그램 |
| `pytesseract` | 파이썬에서 Tesseract를 불러 쓰게 해 주는 라이브러리 |
| `PIL` (pillow) | 이미지 파일을 여는 라이브러리 |

### 설치 순서 (Windows)

1. [Tesseract 설치 파일](https://github.com/UB-Mannheim/tesseract/wiki)을 내려받아 설치한다. 한국어를 읽으려면 **한국어 언어팩(`kor`)** 도 함께 설치한다.
2. `pip install pytesseract pillow`
3. 코드에서 실행 파일 경로를 지정한다.

```python
pytesseract.pytesseract.tesseract_cmd = "C:/Program Files/Tesseract-OCR/tesseract.exe"
```

### 설치된 언어 확인

```powershell
& "C:/Program Files/Tesseract-OCR/tesseract.exe" --list-langs
```

목록에 `eng`와 `kor`가 있으면 이 폴더의 실습을 모두 실행할 수 있다.

---

## 02. 이미지 텍스트 인식

```python
image = Image.open("10_ocr/ocr.png")
results = pytesseract.image_to_string(image, lang="eng")
print(results)
```

| 코드 | 역할 |
|---|---|
| `tesseract_cmd` | Tesseract 실행 파일 위치 |
| `Image.open(경로)` | 이미지 파일 열기 |
| `image_to_string(image, lang)` | 글자를 뽑아 **문자열**로 반환 |

> 💡 이미지 경로는 `woori` 폴더 기준이다. 다른 폴더에서 실행하면 파일을 찾지 못한다.

> 💡 실습 이미지(`ocr.png` · `ocr_kor.jpg` · `ocr_eng_and_kor.jpg`)는 `.gitignore` 때문에 레포에 올라가지 않는다. 같은 이름으로 이미지를 넣고 실행한다.

### 직접 실행한 결과

흰 배경에 검은 글씨로 된 영어 이미지는 틀린 글자 없이 읽었다.

```
This is a lot of 12 point text to test the
ocr code and see if it works on all types
of file format.
```

---

## 03. lang 옵션과 한국어 인식

`lang`은 어떤 언어로 읽을지 알려주는 옵션이다. `+`로 여러 언어를 함께 쓴다.

| `lang` 값 | 언어 | 언어팩 |
|---|---|---|
| `eng` | 영어 · 기본값 | 기본 포함 |
| `kor` | 한국어 | 추가 설치 |
| `kor+eng` | 한국어 + 영어 | `kor` 추가 설치 |
| `chi_sim` | 중국어 간체 | 추가 설치 |
| `jpn` | 일본어 | 추가 설치 |

> ⚠️ 언어팩이 없으면 `TesseractError: ... Failed loading language 'jpn'` 오류가 난다.

### 직접 실행한 결과 ① 한국어 글꼴별

`ocr_kor.jpg`는 여러 글꼴이 섞인 이미지다. `lang="kor"`로 읽으니 글꼴에 따라 차이가 컸다.

| 글꼴 | 원문 | 인식 결과 |
|---|---|---|
| 보통 굵기 | 나무 다음에 눈물이 오고 | 나무 다음에 눈물이 오고 ✅ |
| 아주 굵음 | 노래 사이로 호흡이 있고 | 노래 사이로 **호듭**이 있고 |
| 가늘고 길쭉함 | 거리 속에는 정적이 있고 … | 끼채400비4래테비 ❌ |

### 직접 실행한 결과 ② 한국어 + 영어

`ocr_eng_and_kor.jpg`(한국어와 영어가 섞인 책 페이지)를 `lang`만 바꿔 읽었다.

| `lang` | 영어 문장 | 한국어 문장 |
|---|---|---|
| `eng` | 잘 읽음 | 엉뚱한 알파벳으로 나옴 |
| `kor` | 엉뚱한 숫자·글자로 나옴 | 잘 읽음 |
| `kor+eng` | 잘 읽음 | 대체로 잘 읽음 |
| `eng+kor` | 잘 읽음 | 글자 사이가 벌어짐 · `기쁜 소 식 이 있는데` |

- **언어 순서도 결과에 영향을 준다.** 이 이미지는 한국어를 앞에 둔 `kor+eng`가 더 나았다.
- `kor+eng`에서도 한국어 일부를 영어로 잘못 읽는다. `반응을` → `WSS`, `시간을` → `AS`

---

## 04. 결과 다듬기

### 앞뒤 공백 없애기

결과 문자열에는 줄바꿈(`\n`)이 들어 있다. `.strip()`은 **앞뒤** 공백만 없애고 문장 사이 줄바꿈은 남긴다.

```python
text = results.strip()
```

### 이미지 전처리

해상도가 낮거나 글꼴이 특수하면 잘 읽지 못한다. 이때 OCR 전에 이미지를 손본다.

```python
gray = image.convert("L")                              # 흑백 변환
big = gray.resize((gray.width * 2, gray.height * 2))   # 2배 확대
```

`ocr_kor.jpg`에 직접 적용해 원문과 얼마나 비슷한지 비교했다. (1에 가까울수록 원문과 같음 · 띄어쓰기 제외)

| 전처리 | 원문과의 유사도 |
|---|:---:|
| 없음 | 0.75 |
| 흑백 변환 | **0.76** |
| 흑백 + 2배 확대 | 0.61 |
| 흑백 + 3배 확대 | 0.66 |

> 전처리가 늘 도움이 되지는 않는다. 이 이미지는 2배로 키우자 아예 빠뜨린 줄이 생겼다. 이미지마다 결과를 비교하며 고른다.

### 다른 OCR 도구

Tesseract로 잘 읽히지 않으면 딥러닝 기반인 **EasyOCR**이나 **PaddleOCR**을 써 볼 수 있다.

---

## 📖 용어

| 용어 | 뜻 |
|---|---|
| OCR | 이미지 속 글자를 텍스트로 바꾸는 기술 |
| 엔진 | 실제 인식을 처리하는 핵심 프로그램 |
| 언어팩 | 언어별 글자 인식 데이터 · `kor.traineddata` 같은 파일 |
| 전처리 | 인식하기 좋게 이미지를 미리 손보는 일 |
| 해상도 | 이미지를 이루는 점(픽셀)의 수 · 높을수록 또렷함 |
