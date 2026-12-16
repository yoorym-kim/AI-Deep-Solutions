# ⚡ Groq API

> 내 코드에서 AI 모델 부르기 — 키 발급 · 기본 호출 · 대화형 챗봇
> 출처: [Groq API — 학습 허브](https://261207-260126-bucheon.vercel.app/claude-api.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [키 발급](#01-키-발급) | `.env` · `.gitignore` | - |
| 02 | [기본 호출](#02-기본-호출) | 클라이언트 · model · messages | [v07_02](v07_02_basic_call.py) |
| 03 | [대화형 챗봇](#03-대화형-챗봇) | 대화 기록 쌓기 | [v07_03_1](v07_03_chatbot_1.py) |
| 03+ | [페르소나와 온도](#03-페르소나와-온도) | `system` · `temperature` | [v07_03_2](v07_03_chatbot_2.py) |
| 04 | [챗봇 레포 과제](#04-챗봇-레포-과제) | MY DAY, MY MOVIE ! | [레포](https://github.com/yoorym-kim/261215_bucheon_chatbot_kyr) |

### 📦 설치

```bash
pip install groq python-dotenv termcolor
```

---

## 01. 키 발급

1. [console.groq.com](https://console.groq.com)에 가입한다. 카드 등록 없이 시작할 수 있고, 사용 횟수 한도가 있다.
2. API Keys 메뉴에서 키를 만들고 복사한다. `gsk_`로 시작한다.
3. `woori/.env`에 넣는다.

```
GROQ_API_KEY=발급받은 키
```

> ⚠️ 키를 깃허브에 올렸다면 파일만 지워서는 안 된다. 기존 키를 **삭제(Revoke)하고 새로 발급**한다.

---

## 02. 기본 호출

```python
load_dotenv()                                        # .env 읽기
client = Groq(api_key=os.getenv("GROQ_API_KEY"))     # ① 누가

res = client.chat.completions.create(
    model="openai/gpt-oss-20b",                      # ② 어떤 AI에게
    messages=[{"role": "user", "content": "한 문장으로 자기 소개 해줘"}]   # ③ 무엇을
)
print(res.choices[0].message.content)
```

| 답 꺼내기 | 뜻 |
|---|---|
| `res.choices` | 답 후보 목록 |
| `[0]` | 첫 번째 답 |
| `.message.content` | 답의 글자 |

`ModuleNotFoundError: groq`가 나오면 라이브러리를 설치한 가상환경이 켜져 있는지 확인한다.

---

## 03. 대화형 챗봇

AI는 이전 대화를 스스로 기억하지 못한다. 그래서 **지금까지의 대화 전체를 매번 다시 보낸다.**

```
질문 입력 → messages에 추가 → 전체 전송 → 답 출력 → 답도 messages에 추가 → 반복
```

```python
messages = []
while True:
    q = input("나 : ")
    if q == "exit":
        break
    messages.append({"role": "user", "content": q})
    res = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages)
    answer = res.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})   # 이 줄이 없으면 앞 답변을 모름
```

| `role` | 누구의 말 | 언제 추가 |
|---|---|---|
| `system` | 규칙 · 성격 | 맨 처음 한 번 |
| `user` | 나 | 질문을 입력한 뒤 |
| `assistant` | AI | 답을 받은 뒤 |

> 대화가 길어질수록 보내는 글자(토큰)도 늘어난다.

---

## 03+ 페르소나와 온도

```python
messages = [{"role": "system", "content": "너는 아주 친절한 AI 전문가야. ..."}]   # 성격과 규칙
...
temperature=0.7   # 답의 다양성
```

| `temperature` | 답의 성격 | 어울리는 일 |
|---|---|---|
| 0에 가까움 | 매번 비슷함 | 분류, 정보 추출 |
| 높음 (최대 2) | 다양함 | 글쓰기, 아이디어 |

---

## 04. 챗봇 레포 과제

배운 내용을 활용해 만든 챗봇 → [🎬 MY DAY, MY MOVIE !](https://github.com/yoorym-kim/261215_bucheon_chatbot_kyr)

| 제출 파일 | 확인할 것 |
|---|---|
| `.env` | `.gitignore`에 등록해 레포에 올라가지 않게 |
| `requirements.txt` | 코드에서 쓰는 라이브러리 목록 |
| `README.md` | 설치와 실행 방법 |
