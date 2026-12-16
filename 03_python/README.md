# 🐍 Python 

> 변수 · 연산 · 리스트 · 조건문 · 반복문 · 함수 · 클래스 · 람다
> 출처: [Python — 학습 허브](https://261207-260126-bucheon.vercel.app/python.html)

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [변수 타입](#01-변수-타입-variable-types) | 9가지 기본 타입 · 이름 규칙 | [v03_01](v03_01_var_type.py) |
| 02 | [기초 연산](#02-기초-연산-operations) | 산술 · 복합 대입 | [v03_02](v03_02_operations.py) |
| 03 | [리스트](#03-리스트-list) | 인덱싱 · 슬라이싱 · 메서드 | [v03_03](v03_03_list.py) |
| 04 | [f-string](#04-f-string) | `f"{변수}"` · `:.2f` | [v03_04](v03_04_f_string.py) |
| 05 | [조건문 if](#05-조건문-if--elif--else) | 처음 맞는 조건 하나만 | [v03_05](v03_05_if.py) |
| 06 | [반복문 for](#06-반복문-for) | `enumerate` | [v03_06](v03_06_for.py) |
| 07 | [zip()](#07-zip--두-리스트를-이어-묶기) | 두 리스트를 짝짓기 | [v03_07](v03_07_zip.py) |
| 08 | [pyfiglet](#08-pyfiglet--아스키-아트) | 아스키 아트 | [v03_08](v03_08_pyfiglet.py) |
| 09 | [termcolor](#09-termcolor--컬러-출력) | 글자색 · 배경색 | [v03_09](v03_09_termcolor.py) |
| 10 | [pyfiglet + termcolor](#10-pyfiglet--termcolor) | 두 라이브러리 조합 | [v03_10](v03_10_figlet_termcolor_lab.py) |
| 11 | [함수 def](#11-함수-def--pyfiglet) | 독스트링 · 타입 힌트 | [v03_11](v03_11_def.py) |
| 12 | [함수 def 실습](#12-함수-def--pyfiglet--termcolor) | 매개변수 2개 | [v03_12](v03_12_figlet_termcolor_lab.py) |
| 13 | [반환 return](#13-반환-return) | `print`와 차이 | [v03_13](v03_13_return_lab.py) |
| 14 | [예외 처리](#14-예외-처리-try--except) | `try` · `except` | [v03_14](v03_14_try_except.py) |
| 15 | [반복문 while](#15-반복문-while) | `break` | [v03_15](v03_15_while.py) |
| 16 | [파일 입출력 with](#16-파일-입출력-with) | `"w"` · `"r"` · `"a"` | [v03_16](v03_16_with.py) |
| 17 | [클래스 class](#17-클래스-class) | 속성 · 메서드 · 객체 | [v03_17](v03_17_class.py) |
| 18 | [람다 함수](#18-람다-함수-lambda) | 한 줄 함수 | [v03_18](v03_18_lambda.py) |
| 19 | [파이썬 전체 점검](#19-파이썬-전체-점검-총-10문제) | 10문제 · 정답 | - |

---

## 01. 변수 타입 (Variable Types)

변수는 데이터를 담아두는 **이름표 붙은 상자**입니다. 숫자·글자·참거짓처럼 데이터 종류마다 어울리는 상자 모양이 달라서, Python에는 **9가지 기본 타입**의 상자가 준비되어 있습니다.

### 9가지 기본 타입

| 타입 | 선언 예시 | 쓰임 |
|---|---|---|
| `int` | `age = 25` | 정수 — 나이, 개수 |
| `float` | `temperature = 36.5` | 실수 — 온도, 비율 |
| `str` | `name = "홍길동"` | 문자열 — 큰따옴표·작은따옴표 모두 가능 |
| `bool` | `is_student = True` | 논리값 — True / False |
| `list` | `fruits = ["사과", "바나나"]` | 순서 있음, 수정 가능 |
| `tuple` | `location = (37.56, 126.97)` | 순서 있음, 수정 불가 |
| `dict` | `student = {"name": "홍길동"}` | 키-값 쌍 |
| `set` | `lotto = {3, 12, 25}` | 중복 불가, 순서 없음 |
| `NoneType` | `phone = None` | 값 없음 |

**9개 전부 한 번에**

```python
age = 25  # int — 나이
temperature = 36.5  # float — 체온
name = "홍길동"  # str — 이름
is_student = True  # bool — 학생인가?
fruits = ["사과", "바나나", "포도"]  # list — 장바구니
location = (37.56, 126.97)  # tuple — 서울 위도·경도 (안 바뀜)
student = {"name": "홍길동", "age": 25}  # dict — 학생 정보
lotto = {3, 12, 25, 33, 41, 45}  # set — 로또 번호 (중복 없음)
phone = None  # NoneType — 아직 모름
```

### 타입 확인

```python
print(type(age))             # <class 'int'>
print(isinstance(age, int))  # True
```

### 변수 이름 짓기 규칙

| 규칙 | 예 |
|---|---|
| 영문자·숫자·`_`(밑줄)만 사용 | 한글·공백·특수기호 ❌ |
| 숫자로 시작 불가 | `2name` ❌ → `name2` ✅ |
| 대·소문자 구분 | `Age` ≠ `age` |
| 예약어 사용 불가 | 아래 예약어 표 참고 |

> ⚠️ **실제로 자주 내는 에러 3가지**
> - `2score = 95` — 숫자로 시작
> - `user name = "AI"` — 공백 포함
> - `if = 10` — 예약어 사용

### Python 주요 예약어 29개 (변수 이름으로 쓰면 오류)

| 분류 | 예약어 |
|---|---|
| 조건·반복 | `if` `elif` `else` `for` `while` `break` `continue` `pass` |
| 함수·클래스 | `def` `return` `class` `lambda` `yield` |
| 논리·값 | `True` `False` `None` `and` `or` `not` `in` `is` |
| 모듈·예외 | `import` `from` `as` `try` `except` `finally` `raise` `with` |

### 네이밍 스타일 3종 비교

| 스타일 | 표기 | Python 에서 |
|---|---|---|
| `snake_case` | 단어를 `_`로 연결 | **변수·함수에 공식 권장 (PEP 8)** |
| `PascalCase` | 단어마다 첫 글자를 대문자 | 클래스 이름에 사용 |
| `camelCase` | 두 번째 단어부터 첫 글자를 대문자 | JavaScript 스타일 — 비권장 |

```python
# snake_case — 변수·함수 (Python 권장)
user_name = "Alice"
total_score = 100

# PascalCase — 클래스 이름
class UserProfile:
    pass

# camelCase — Python에서는 비권장 (JS 스타일)
userName = "Alice"   # ⚠️ Python 비권장 (PEP 8 위반, 동작은 됨)

# ❌ 잘못된 이름
2score = 95          # 숫자로 시작
user name = "AI"     # 공백 포함
if = 10              # 예약어 사용
```

🎮 [사이트에서 게임으로 복습 — 타입 상자 분류](https://261207-260126-bucheon.vercel.app/python.html)
---

## 02. 기초 연산 (Operations)

숫자 계산에 쓰는 **산술 연산자**와 코드를 줄여주는 **복합 대입 연산자** 학습

### 산술 연산자

```python
a = 5
b = 2

print(a + b)   # 7    덧셈
print(a - b)   # 3    뺄셈
print(a * b)   # 10   곱셈
print(a / b)   # 2.5  나눗셈
print(a // b)  # 2    몫
print(a % b)   # 1    나머지
print(a ** b)  # 25   거듭제곱
```

### 문자열 연산

```python
a = "hello"
b = "world"
print(a + b)   # helloworld  (이어붙이기)
print(a * 2)   # hellohello  (반복)
```

### 복합 대입 연산자

> `score += 10` 은 `score = score + 10` 의 짧은 표현 — **반복문에서 자주 등장**

```python
score = 0

score += 10    # 10  ( score = score + 10 )
score -= 3     # 7   ( score = score - 3  )
score *= 2     # 14  ( score = score * 2  )
score /= 2     # 7.0 ( score = score / 2  )
```

🎮 [사이트에서 게임으로 복습 — 연산 러시](https://261207-260126-bucheon.vercel.app/python.html)
---

## 03. 리스트 (List)

리스트는 **순서가 있고** **수정 가능**하며 **중복을 허용**하는 자료형입니다.

### 인덱싱 & 슬라이싱

```python
colors = ["red", "green", "blue"]

print(colors[0])    # red    (첫 번째)
print(colors[-1])   # blue   (마지막)
print(colors[0:2])  # ['red', 'green']  (슬라이싱)
```

### 값 변경 & 주요 메서드

```python
colors[-1] = "black"         # 값 변경
colors.append("pink")        # 끝에 추가
colors.insert(0, "white")    # 특정 위치에 삽입
colors.remove("white")       # 값으로 제거

numbers = [8, 5, 3, 2, 7]
numbers.sort()               # 오름차순 정렬
numbers.sort(reverse=True)   # 내림차순 정렬
numbers.reverse()            # 순서 뒤집기
print(2 in numbers)          # True (포함 여부)
```

🎮 [사이트에서 게임으로 복습 — 인덱스 사격](https://261207-260126-bucheon.vercel.app/python.html)
---

## 04. f-string

**Python 3.6+** 에서 사용 가능한 문자열 포맷 방식입니다. 문자열 앞에 `f`를 붙이고 `{ }` 중괄호 안에 변수를 넣습니다.

### 기존 방식 vs f-string

```python
name = "King"
age = 99

# 기존 방식 (불편함)
print("저는", name, "입니다. 나이는", age, "살입니다.")

# f-string 방식 (권장)
print(f"저는 {name}입니다. 나이는 {age}살입니다.")
```

### 표현식 삽입 & 포맷 지정

```python
a = 5
b = 3
print(f"{a} + {b} = {a + b}")       # 5 + 3 = 8
print(f"소수점 2자리: {3.14159:.2f}") # 3.14
```

### .format() 방식

```python
name = "King"
age = 99

# { } 자리에 순서대로 채움
print("저는 {}입니다. 나이는 {}살입니다.".format(name, age))
```

🎮 [사이트에서 게임으로 복습 — 출력 퀴즈쇼](https://261207-260126-bucheon.vercel.app/python.html)
---

## 05. 조건문 (if / elif / else)

"만약 ~라면" 판단 — 위에서부터 차례로 확인, **처음 맞는 조건 하나만** 실행

### 한눈에 보기

```
if 조건? ──예──▶ if 블록만 실행
   │ 아니오
elif 조건? ──예──▶ elif 블록만 실행
   │ 아니오
else 블록 실행
```

> 위에서부터 차례로 확인 — 처음 맞는 조건 하나만 실행하고 나머지는 건너뜀 (조건 확인 = True / False)

### 기본 구조 — 비가 오면 우산 챙기기

```python
is_raining = True  # 비가 오는가?

if is_raining:
    print("우산을 챙겨요!")  # True이므로 이 줄 실행
else:
    print("우산 없어도 돼요")
```

### elif 활용 — 오늘 기온에 따른 옷차림

```python
temperature = 28  # 오늘 기온 (°C)

if temperature >= 30:
    print("덥다! 반팔 입기")
elif temperature >= 20:
    print("딱 좋아! 가볍게 입기")  # 이 줄 출력 (28 >= 20)
elif temperature >= 10:
    print("쌀쌀해, 겉옷 챙기기")
else:
    print("추워! 두꺼운 코트 입기")
```

🎮 [사이트에서 게임으로 복습 — 분기 따라가기](https://261207-260126-bucheon.vercel.app/python.html)
---

## 06. 반복문 for

리스트, 문자열 등에서 요소를 하나씩 꺼내며 반복 작업을 수행합니다.

### 기본 for 반복

```python
mixed = [1, "hello", 3.14, True]

for item in mixed:
    print(item)
# 1
# hello
# 3.14
# True
```

### enumerate — 인덱스 + 값 동시 출력

```python
for index, item in enumerate(mixed):
    print(f"index: {index}, item: {item}")
# index: 0, item: 1
# index: 1, item: hello
# index: 2, item: 3.14
# index: 3, item: True
```

🎮 [사이트에서 게임으로 복습 — 출력 순서 쌓기](https://261207-260126-bucheon.vercel.app/python.html)
---

## 07. zip() — 두 리스트를 이어 묶기

두 리스트를 지퍼처럼 **같은 자리끼리** 한 쌍으로 묶는 함수 — STEP 06 `for`문과 짝꿍

### 한눈에 보기

```
names · scores  ──▶  zip()  ──▶  ("뽀삐", 95) · ("초코", 88) · …
                    (묶는 함수)      (짝지은 튜플)
```

### 기본 — 두 리스트 같이 돌리기

이름과 점수를 같은 자리끼리 이어 한 쌍씩 출력 — for문이 한 번 돌 때마다 `(name, score)` 한 쌍을 받음

```python
names = ["뽀삐", "초코", "쿠키"]
scores = [95, 88, 72]

for name, score in zip(names, scores):
    print(f"{name}: {score}점")
# 출력:
# 뽀삐: 95점
# 초코: 88점
# 쿠키: 72점
```

### for문 없이 ① — `list(zip(...))` 결과 한 번에 받기

`list()`로 감싸면 이은 결과가 한꺼번에 **(이름, 점수) 튜플 리스트**로 출력 — 짝꿍이 어떻게 매칭됐는지 한눈에 확인 가능

```python
names = ["뽀삐", "초코", "쿠키"]
scores = [95, 88, 72]

pairs = list(zip(names, scores))
print(pairs)
# [('뽀삐', 95), ('초코', 88), ('쿠키', 72)]
```

### for문 없이 ② — `dict(zip(...))` 한 줄에 딕셔너리 만들기

**이름표 붙은 사물함** — `zip()`이 이름표(키)·내용(값)을 잇고, `dict()`가 사물함으로 묶음

```
keys · values → zip() → dict() → {"이름": "홍길동", …}
```

```python
keys = ["이름", "나이", "직업"]
values = ["홍길동", 30, "개발자"]

person = dict(zip(keys, values))
print(person)
# {'이름': '홍길동', '나이': 30, '직업': '개발자'}
```

### list vs dict — 어떤 그릇에 담을까?

> `zip()`은 잇기만 한 번, 결과를 담는 **그릇만 다름**

| 그릇 | 담는 방식 | 꺼내는 방법 |
|---|---|---|
| `list(zip(...))` | 줄 세우기 | 번호로 꺼냄 — `pairs[0]` |
| `dict(zip(...))` | 이름표 붙이기 | 이름표로 꺼냄 — `person["이름"]` |

### 실무에서는 — 이럴 때 쓴다

| 방식 | 실무 상황 |
|---|---|
| `for` + `zip` | 따로 받은 두 목록을 **나란히 처리** — 파일 이름 ↔ 처리 결과 |
| `list(zip(...))` | 열로 흩어진 값을 엑셀처럼 **한 줄(행)씩** 묶기 |
| `dict(zip(...))` | CSV **머리글 ↔ 한 줄 데이터**를 묶어 이름으로 꺼내기 |

### 이터러블 — 자료형별 순서 보장

| 자료형 | 이터러블? | 순서 보장? | 비고 |
|---|:---:|:---:|---|
| list `[1,2,3]` | ✅ | ✅ | 넣은 순서 그대로 |
| tuple `(1,2,3)` | ✅ | ✅ | |
| str `"abc"` | ✅ | ✅ | 글자 하나씩 |
| `range(3)` | ✅ | ✅ | 0, 1, 2 |
| dict `{"a":1}` | ✅ | ✅ | 키를 넣은 순서 (Python 3.7부터) |
| set `{3,1,2}` | ✅ | ❌ | 꺼내는 순서를 믿을 수 없음 |
| int `123` | ❌ | — | `for` 에 넣으면 TypeError |

### set 을 zip 에 넣으면?

```python
letters = ["a", "b", "c"]   # list — 순서 있음
numbers = {3, 1, 2}         # set  — 순서 없음

results = list(zip(letters, numbers))
print(results)
# [('a', 1), ('b', 2), ('c', 3)]  ← 'a' 가 3 이 아니라 1 과 짝지어짐
```

### 정리

- 여러 리스트를 **같은 자리끼리** 묶고 싶을 땐 항상 `zip()`
- ⚠️ 두 리스트의 **길이가 다르면 짧은 쪽 기준**으로 끝난다. 긴 쪽의 남는 항목은 조용히 버려진다.

🎮 [사이트에서 게임으로 복습 — 지퍼 짝 맞추기](https://261207-260126-bucheon.vercel.app/python.html)
🔗 [Ultralytics 예시 코드](https://github.com/ultralytics/ultralytics/blob/v8.4.182/ultralytics/engine/results.py#L856-L866)

---

## 08. pyfiglet — 아스키 아트

텍스트를 아스키 아트로 변환해주는 **외부 라이브러리**. `figlet_format` 함수에 문자열을 넘기면 큼지막한 아스키 아트로 출력

### 설치

```bash
pip install pyfiglet
```

### 사용 예제

```python
import pyfiglet

sentence = pyfiglet.figlet_format("Hello")
print(sentence)
```

### 실제 사례 — 아스키 아트 배너

- [balena CLI — balena login 배너](https://docs.balena.io/learn/getting-started/jetson-nano)
- [ACM Queue — Long Live Software Easter Eggs!](https://queue.acm.org/doi/10.1145/3534857)

---

## 09. termcolor — 컬러 출력

글자색·배경색·스타일을 적용해 터미널 출력을 컬러풀하게 꾸며주는 **외부 라이브러리**.
`colored(문자열, 글자색, 배경색, [스타일])` 형태로 사용

### 설치

```bash
pip install termcolor
```

### 사용 예제

```python
from termcolor import colored

# colored(문자열, 글자색, 배경색, attrs=[스타일])
result = colored("Hello", "red", "on_green", ["bold"])
print(result)
```

### 쓸 수 있는 값

| 자리 | 값 |
|---|---|
| 글자색 | `black` `grey` `red` `green` `yellow` `blue` `magenta` `cyan` `white`<br>밝은 톤은 앞에 `light_` — `light_red`, `light_cyan` 등 |
| 배경색 | 글자색 이름 앞에 `on_` — `on_red`, `on_green`, `on_light_blue` … |
| 스타일 | `bold` 굵게 · `dark` 흐리게 · `italic` 기울임 · `underline` 밑줄 · `blink` 깜빡임 · `reverse` 글자↔배경 반전 · `concealed` 감추기 · `strike` 취소선<br>여러 개를 리스트로 함께 — `["bold", "underline"]` |

> 💡 색·스타일은 **터미널이 지원해야 보인다.** `blink`·`dark`·`concealed` 는 무시하는 터미널이 많다. 안 먹으면 코드가 아니라 터미널 문제.

---

## 10. pyfiglet + termcolor

두 라이브러리를 함께 활용해 아스키 아트 텍스트에 색상까지 입히기.
`pyfiglet.figlet_format`으로 만든 텍스트를 `colored`에 넘기면 컬러풀한 아스키 아트 완성

### 조합 예제

```python
import pyfiglet
from termcolor import colored

py_text = pyfiglet.figlet_format("Hello")
color_text = colored(py_text, "red")
print(color_text)
```

> 💡 설치한 라이브러리는 `import`로 불러온다. 설치(`pip install`)와 불러오기(`import`)는 다르다.

### 배경색 + 스타일까지

```python
import pyfiglet
from termcolor import colored

py_text = pyfiglet.figlet_format("Python")
color_text = colored(py_text, "yellow", "on_blue", ["bold"])
print(color_text)
```

---

## 11. 함수 def — pyfiglet

함수는 자주 쓰는 코드를 이름표를 붙여 묶어 둔 **재사용 상자**입니다. 한 번 정의해 두면 어디서든 같은 이름으로 불러 동일한 작업을 반복할 수 있습니다.

| 요소 | 표기 | 역할 |
|---|---|---|
| 독스트링 | `"""..."""` | 함수 첫 줄에 적는 설명서 — 역할·매개변수·반환값을 기록 |
| 매개변수 타입 힌트 | `: str` | 받을 값의 자료형 표시 — 잘못된 타입 사용을 미리 알려 주는 안내판 |
| 반환 타입 힌트 | `-> int` | 돌려줄 값의 자료형 표시 — def 줄 끝에 화살표(`->`)로 적음 |

### 기본 함수 정의 — 독스트링 & 매개변수 타입 & 반환 타입

```python
import pyfiglet

def print_figlet(sentence: str) -> None:
    """
    입력된 문자열을 pyfiglet 형식으로 출력합니다.
    매개변수: sentence (str)
    반환: None — 출력만 수행
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    print(py_sentence)

print_figlet("GOOD")
```

🎮 [사이트에서 게임으로 복습 — 버그 헌터](https://261207-260126-bucheon.vercel.app/python.html)
---

## 12. 함수 def — pyfiglet + termcolor

11번 함수에 `colored` 를 더해 색을 입힌 아스키 아트를 출력하는 실습

### 전체 코드

```python
import pyfiglet
from termcolor import colored

def print_color_figlet(sentence: str, color: str) -> None:
    """
    입력된 문자열을 pyfiglet 으로 바꾸고 색을 입혀 출력합니다.
    매개변수: sentence (str), color (str)
    반환: None — 출력만 수행
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    color_text = colored(py_sentence, color)
    print(color_text)

print_color_figlet("GOOD", "red")
```

---

## 13. 반환 (return)

`return` — 함수 결과를 **바깥으로 건네주는** 명령 (`print` 는 보여주기만)

### 한눈에 보기

```
① 함수 실행 → ② return 결과 → ③ 변수에 담기 → ④ 다른 곳에서 재사용
```

### print vs return — 무엇이 다른가

| | 하는 일 | 결과를 다시 쓸 수 있나 |
|---|---|---|
| `print` | 화면에 **보여주기만** 한다 | ❌ 변수에 담으면 `None` |
| `return` | 결과를 **바깥으로 건네준다** | ✅ 변수에 담아 계산에 재사용 |

STEP 12 의 `print_color_figlet` 을 두 방식으로 만들어 비교 — 화면에는 둘 다 똑같이 보이지만, 담아 두고 다시 쓸 수 있는 쪽은 `return` 뿐

### ① print — 보여주기만 한다

```python
import pyfiglet
from termcolor import colored

def color_figlet(sentence: str, color: str) -> None:
    """
    입력된 문자열을 pyfiglet 으로 바꾸고 색을 입혀 출력합니다.
    매개변수: sentence (str), color (str)
    반환: None — 출력만 수행
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    color_text = colored(py_sentence, color)
    print(color_text)  # 화면에 보여주기만 함

color_figlet("GOOD", "red")  # 화면에 출력됨
```

### ② return — 결과를 돌려준다

```python
import pyfiglet
from termcolor import colored

def color_figlet(sentence: str, color: str) -> str:
    """
    입력된 문자열을 pyfiglet 으로 바꾸고 색을 입혀 돌려줍니다.
    매개변수: sentence (str), color (str)
    반환: str — 꾸민 텍스트
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    color_text = colored(py_sentence, color)  # 변수에 담음
    return color_text                         # 변수를 돌려줌

color_figlet("GOOD", "red")  # 문제: 화면에 출력될까?

# 정답: 아무것도 안 나옴 → print 로 감싸야 출력됨
print(color_figlet("GOOD", "red"))
```

🎮 [사이트에서 게임으로 복습 — None 탐지기](https://261207-260126-bucheon.vercel.app/python.html)
---

## 14. 예외 처리 (try / except)

오류 날 수 있는 코드는 `try`, 오류 시 할 일은 `except`

### 한눈에 보기

```
try 블록 실행 → 오류 발생?
   ├─ 예    → 즉시 except 로 이동
   └─ 아니오 → except 건너뜀
```

### 기본 구조 — ValueError

`ValueError` — 값의 형식이 잘못됐을 때 발생하는 오류. 예: 문자 `"안녕"`을 `float()`로 숫자로 바꾸려 하면 Python이 던짐

```python
user_input = input("미터 값을 입력해주세요: ")

try:
    meters = float(user_input)   # 숫자 변환 시도
    feet = meters * 3.28084
    print(f"{meters}m는 {feet:.2f}ft입니다.")
except ValueError:
    print("숫자를 입력해주세요.")  # 변환 실패 시 실행
```

### ZeroDivisionError

0으로 나누면 수학에서도 답이 없듯, Python도 오류를 던짐

```python
try:
    result = 10 / 0
except ZeroDivisionError:
    print("0으로 나눌 수 없어요!")
```

### TypeError

서로 다른 타입끼리 연산하면 발생. 예: 문자열에 숫자를 바로 이어 붙이기

```python
try:
    result = "나이: " + 20
except TypeError:
    print("문자열과 숫자는 바로 합칠 수 없어요! str(20) 으로 변환 필요")
```

### 자주 만나는 오류 6가지

| 오류 | 언제 · 예 | 해결 |
|---|---|---|
| `ModuleNotFoundError` | 설치 안 한 라이브러리 — `import cv2` | `pip install` · 가상환경 확인 |
| `FileNotFoundError` | 없는 파일 열기 — `open("memo.txt")` | 파일 이름·경로 확인 |
| `KeyError` | dict 에 없는 키 — `person["주소"]` | `person.get("주소")` |
| `IndexError` | 리스트 범위 밖 — `nums[3]` (길이 3) | 번호는 0부터 · 마지막은 `[-1]` |
| `NameError` | 없는 이름 · 오타 — `print(nmae)` | 변수 이름 확인 |
| `AttributeError` | 없는 메서드 — `[1, 2].push(3)` | `append` 처럼 맞는 이름 |

### try 문 더 쓰기

| 문법 | 하는 일 | 예 |
|---|---|---|
| `except … as e` | 오류 메시지 받아 보기 | `print(e)` |
| `else` | 오류가 **없을 때만** 실행 | 변환 성공 후 계산 |
| `finally` | 오류가 있든 없든 **항상** 실행 | 파일 닫기 · 정리 |
| `raise` | 내가 직접 오류 던지기 | `raise ValueError("나이는 0 이상")` |

🎮 [사이트에서 게임으로 복습 — 에러 폭탄 해체](https://261207-260126-bucheon.vercel.app/python.html)
---

## 15. 반복문 (while)

`while` — 조건이 True 인 동안 반복 (**회전목마**). `break` = **즉시 탈출 버튼**

### 한눈에 보기

```
while 조건: → 조건 True?
   ├─ 예    → 코드 실행 → 다시 확인 ↺ (조건으로 돌아감)
   └─ False → 반복 종료
break = 즉시 탈출
```

### while True + break — 입력 반복

횟수가 정해진 게 아니라, 올바른 입력을 받을 때까지 몇 번이든 다시 시도 → `break`로 탈출

#### ① float 없이 — TypeError

입력값은 **문자열** → 실수와 곱하면 TypeError. `except ValueError` 가 못 잡아 프로그램 종료

```python
def meters_to_feet(meters):
    return meters * 3.28084

while True:
    user_input = input("미터 값을 입력해주세요: ")
    try:
        meters = user_input            # float() 없이 문자열 그대로
        feet = meters_to_feet(meters)  # TypeError!
        print(f"{meters}m는 {feet:.2f}ft입니다.")
    except ValueError:
        print("숫자를 입력해주세요. 다시 시도하세요.")
```

#### ② break 없이 — 무한 반복

`float()` 로 계산은 성공, 하지만 `break` 가 없어 계속 다시 물어봄 → `Ctrl + C` 로 멈춤

```python
def meters_to_feet(meters):
    return meters * 3.28084

while True:
    user_input = input("미터 값을 입력해주세요: ")
    try:
        meters = float(user_input)
        feet = meters_to_feet(meters)
        print(f"{meters}m는 {feet:.2f}ft입니다.")
    except ValueError:
        print("숫자를 입력해주세요. 다시 시도하세요.")
```

#### ③ 완성 — break 로 탈출

성공하면 `break` 로 반복 종료

```python
def meters_to_feet(meters):
    return meters * 3.28084

while True:
    user_input = input("미터 값을 입력해주세요: ")
    try:
        meters = float(user_input)
        feet = meters_to_feet(meters)
        print(f"{meters}m는 {feet:.2f}ft입니다.")
        break          # 성공하면 루프 종료
    except ValueError:
        print("숫자를 입력해주세요. 다시 시도하세요.")
```

### while + 숫자 조건 — 카운트다운

숫자가 0보다 클 때만 계속 반복, 0이 되면 자연스럽게 종료 — `break` 없이도 멈출 수 있음

```python
number = 5
while number > 0:
    print(number)
    number -= 1
print("발사!")
# 5
# 4
# 3
# 2
# 1
# 발사!
```

### while — 회전목마 N바퀴

`lap`이 3 이하인 동안 회전, 3바퀴 채우면 자동 종료

```python
lap = 1
while lap <= 3:
    print(f"회전목마 {lap}바퀴!")
    lap += 1
print("끝!")
# 회전목마 1바퀴!
# 회전목마 2바퀴!
# 회전목마 3바퀴!
# 끝!
```

🎮 [사이트에서 게임으로 복습 — 회전목마 카운터](https://261207-260126-bucheon.vercel.app/python.html)
---

## 16. 파일 입출력 (with)

`with` — 블록이 끝나면 파일을 **자동으로 닫아주는 안전장치** (센서 수전)

### 한눈에 보기

```
① with open(...) → ② 블록 안에서 읽기·쓰기 → ③ 블록 끝 → ④ 자동으로 닫힘
```

### 파일 쓰기 — `"w"` 모드

메모장에 한 줄을 새로 쓰는 동작 — 한글이 깨지지 않도록 `encoding="utf-8"` 명시 권장

> ⚠️ `"w"` 는 같은 파일이 이미 있으면 **기존 내용을 통째로 덮어쓴다.** 없으면 새로 만든다.

```python
with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("안녕, 파이썬!\n")
    f.write("with문이 자동으로 닫아줌\n")
# 블록을 빠져나오면 파일은 알아서 닫힘
```

### 파일 읽기 — `"r"` 모드

방금 쓴 `memo.txt`를 통째로 읽어 화면에 출력 — `read()`는 전체 한 번에, `readlines()`는 줄 단위 리스트로 받기

```python
with open("memo.txt", "r", encoding="utf-8") as f:
    text = f.read()
print(text)
# 출력:
# 안녕, 파이썬!
# with문이 자동으로 닫아줌
```

### 이어 쓰기 — `"a"` 모드

`"a"`는 **append(이어 붙이기)** — 기존 내용은 그대로 두고 맨 끝에 새 줄만 덧붙이기. 일기처럼 매일 한 줄씩 추가할 때 적합

```python
with open("memo.txt", "a", encoding="utf-8") as f:
    f.write("새로운 한 줄 추가\n")
# 기존 내용은 그대로, 끝에만 한 줄이 더 붙음
```

### 정리 — 위 세 가지만 기억, 아래 셋은 참고

| 모드 | 하는 일 | 기존 내용 | 실무 사용 예 |
|---|---|---|---|
| `"w"` | 새로 쓰기 | 덮어쓰기 | 결과 보고서·설정 파일 저장 |
| `"r"` | 읽기 | 파일 내용 읽어오기 | 설정 파일·저장 데이터 불러오기 |
| `"a"` | 이어 쓰기 | 뒤에 덧붙이기 | 실행 기록(로그) 쌓기 |
| `"x"` | 새 파일 만들기 | 이미 있으면 오류 | 기존 파일을 실수로 덮지 않게 저장 |
| `"rb"` `"wb"` | 이미지 등 읽기·쓰기 | `"r"` `"w"` 와 같음 | 이미지 복사·업로드·저장 |
| `"r+"` | 읽기와 쓰기 둘 다 | 그대로 두고 수정 | 파일 일부만 고쳐 쓰기 |

```
"rb" — 이미지를 숫자로 읽기
이미지 파일 → "rb" 로 열기 → f.read() → 숫자 [137, 80, 78, 71, …]

"wb" — 숫자를 이미지로 쓰기
숫자 [137, 80, 78, 71, …] → "wb" 로 열기 → f.write() → 같은 이미지 파일
```

🎮 [사이트에서 게임으로 복습 — memo.txt 시뮬레이터](https://261207-260126-bucheon.vercel.app/python.html)
---

## 17. 클래스 (class)

`class` — 같은 틀로 여러 개를 찍어내는 **설계도** (붕어빵 틀). 정보 + 행동을 **한 통에 묶음**

### 한눈에 보기 — 코드를 쓴 순서대로 위에서 아래로

| 순서 | 코드 | 설명 | 구분 |
|:---:|---|---|---|
| 1 | `class Bbang:` | 설계도(틀) 등록 — 객체는 아직 없음 | 클래스 |
| 2 | `def __init__(self, flavor, price):` | 생성자 정의 — **지금은 실행 안 됨** | 생성자 |
| 3 | `self.flavor = flavor` / `self.price = price` | 속성 저장 정의 — **지금은 실행 안 됨** | 속성 |
| 4 | `def introduce(self):` | 메서드 정의 — **지금은 실행 안 됨** | 메서드 |
| 5 | `red_bean = Bbang("팥", 1000)` | **여기서 ②③ 실행** → 객체 red_bean 완성 | 객체 생성 |
| 6 | `red_bean.introduce()` | **여기서 ④ 실행** → 저는 팥 붕어빵, 1000원이에요! | 메서드 호출 |

> `cream = Bbang("슈크림", 1500)` 도 ⑤처럼 ②③ 을 다시 실행

### 함수 vs 클래스 — 왜 클래스를 쓸까?

1개는 함수로 충분 — 100개면 변수가 헝클어짐. **클래스는 정보 + 행동을 한 묶음으로 관리**

| | 담는 것 | 예 |
|---|---|---|
| 함수 | 한 가지 동작을 하는 도구 | 인사하기, 더하기 같은 일회성 작업 |
| 클래스 | 정보 + 동작을 함께 담은 상자 | 맛·가격을 가진 붕어빵이 자기소개하기 |

### 핵심 단어

| 용어 | 설명 | 코드에서 |
|---|---|---|
| 클래스 | 객체를 만드는 정의 — 속성과 메서드를 한 묶음으로 | `class Bbang` |
| 생성자 | 객체를 만들 때 자동 실행되어 속성 값을 넣는 메서드 | `__init__` |
| self | 지금 만들어지는 객체, 또는 메서드를 호출한 객체 자신 | `self` |
| 속성 | 객체에 저장된 값 (객체 안의 변수) | `self.flavor`, `self.price` |
| 메서드 | 클래스 안에 정의된 함수 — `객체.메서드()` 로 호출 | `introduce()` |
| 객체 | 클래스를 호출해 만든 실제 값 (인스턴스) | `red_bean`, `cream` |

### ① 클래스로 만들면 — Bbang 클래스 (붕어빵 만들기)

```python
class Bbang:                             # 클래스 정의 — 붕어빵 설계도(틀)
    def __init__(self, flavor, price):   # 생성자 — 객체 생성 시 자동 실행
        self.flavor = flavor             # 속성 flavor(맛) 저장
        self.price = price               # 속성 price(가격) 저장

    def introduce(self):                 # 메서드 정의 — 자기소개
        print(f"저는 {self.flavor} 붕어빵, {self.price}원이에요!")

# 객체 생성 — 같은 틀로 붕어빵 두 개 만들기
red_bean = Bbang("팥", 1000)
cream = Bbang("슈크림", 1500)

red_bean.introduce()  # 메서드 호출 — 저는 팥 붕어빵, 1000원이에요!   ◀ self = red_bean
cream.introduce()     # 메서드 호출 — 저는 슈크림 붕어빵, 1500원이에요! ◀ self = cream
print(cream.price)    # 속성 접근 — 1500
```

### ② 함수만으로 만들면 — 같은 붕어빵, 다른 방식

위 Bbang 클래스를 함수와 변수만으로 똑같이 만들어 보면 아래와 같음. 붕어빵 1~2개는 그럭저럭이지만 100개가 되면 손대기 어려워짐

```python
# 붕어빵 1
red_bean_flavor = "팥"    # 객체 1의 정보가
red_bean_price = 1000     # 따로따로 변수로 흩어짐

# 붕어빵 2
cream_flavor = "슈크림"
cream_price = 1500

def introduce(flavor, price):   # 소개는 외부 함수 (매번 맛·가격을 받아야 함)
    print(f"저는 {flavor} 붕어빵, {price}원이에요!")

introduce(red_bean_flavor, red_bean_price)  # 저는 팥 붕어빵, 1000원이에요!
introduce(cream_flavor, cream_price)        # 저는 슈크림 붕어빵, 1500원이에요!
print(cream_price)                          # 1500
```

### ② 방식이 뭐가 불편한가 (5가지) — 클래스를 쓰는 이유

| # | 불편 | 이유 |
|:---:|---|---|
| 1 | 변수 폭발 | 붕어빵마다 따로 — 100개면 변수 200개, 1000개면 2000개 |
| 2 | 묶음 표시 없음 | `red_bean`의 `flavor`·`price`가 한 통인지 접두어로만 짐작 |
| 3 | 정보를 매번 전달 | `introduce(red_bean_flavor, red_bean_price)` — `red_bean.introduce()` 처럼 자기 행동이 안 됨 |
| 4 | 속성 추가가 번거로움 | 새 속성(예: 크기)을 모든 붕어빵 변수에 일일이 추가 |
| 5 | 추적 어려움 | 함수(`introduce`)와 데이터(`red_bean_flavor`)가 분리 — 길어지면 연결 파악 곤란 |

> ✅ **클래스**는 이 모든 불편을 한 번에 해결 — 정보(속성)와 행동(**메서드**)을 한 통(**설계도**)에 묶어 두니, 1개든 1000개든 같은 틀로 깔끔하게 관리

🎮 [사이트에서 게임으로 복습 — 붕어빵 카드 뒤집기](https://261207-260126-bucheon.vercel.app/python.html)
---

## 18. 람다 함수 (lambda)

`lambda` — 함수를 한 줄로 줄여 쓰는 방법 (**짧은 쪽지**). 이름 없이 바로 쓰는 일회용 함수에 적합

### 양식 — 빈칸 채우기 모양

아래 양식의 빈칸 세 곳만 채우면 람다 한 줄이 완성

| 빈칸 | 채우는 것 |
|---|---|
| 함수명 | 함수에 붙일 이름표 |
| 매개변수 | 함수에 넣어줄 재료 |
| 반환값 | 재료로 만들어 돌려줄 결과 |

```python
# 람다 양식
함수명 = lambda 매개변수 : 반환값
```

### ① 여러 줄 레시피 — 정성스럽게 적은 함수

요리 레시피처럼 `def`로 시작해서 단계를 한 줄씩 차근차근 적는 보통 함수 (두 숫자를 더해서 결과를 돌려주는 더하기 함수 예시)

```python
# 일반 함수 — 여러 줄 레시피
def add(a, b):
    return a + b

print(add(7, 3))  # 10
```

### ② 한 줄 포스트잇 — ①과 똑같은 일을 한 줄로

위 더하기 함수와 결과는 같고, 한 줄로 끝냄

```
lambda → 재료 a, b → 콜론 : → 결과 a + b
```

```python
# 람다 함수 — 한 줄 포스트잇
add = lambda a, b: a + b

print(add(7, 3))  # 10
```

### 꾸미기 함수 — 글자를 큰 그림으로

글자를 큼지막한 아스키 아트로 바꿔주는 `pyfiglet`을 람다로 한 줄에 묶어 보기 ("Lambda"라는 글자를 넣으면 큰 그림 글씨로 출력)

```python
import pyfiglet

# 일반 함수로 만들면 (참고)
# def decorate_text(text):
#     return pyfiglet.figlet_format(text)

# 람다로 한 줄 줄임
decorate_text = lambda text: pyfiglet.figlet_format(text)
py_text = decorate_text("Lambda")
print(py_text)
```

### 정리

- 일반 함수는 **긴 편지**, 람다는 **짧은 쪽지**
- 한두 줄로 끝나는 간단한 일은 람다, 단계가 많은 일은 일반 함수가 어울림

🎮 [사이트에서 게임으로 복습 — 람다 조립](https://261207-260126-bucheon.vercel.app/python.html)
---

## 19. 파이썬 전체 점검 (총 10문제)

**Q1. 출력 결과는?**
```python
x = "5"
y = float(x) + 2
print(type(y), y)
```
- `<class 'float'> 7.0` / `<class 'str'> 52` / `<class 'float'> 7` / `TypeError`

**Q2. 빈칸에 들어갈 연산자는? (결과 2)**
```python
print(17 ___ 5)   # 2
```

**Q3. 출력 결과는?**
```python
c = ["a", "b", "c", "d"]
c.append("e")
print(c[1:3], c[-1])
```
- `['b', 'c', 'd'] e` / `['a', 'b'] d` / `['b', 'c'] e` / `['b', 'c'] d`

**Q4. 소수점 아래 2자리로 출력하려면 빈칸은? (콜론 `:` 뒤 부분만, 결과 3.14)**
```python
pi = 3.14159
print(f"{pi:___}")   # 3.14
```

**Q5. 출력 결과는? (→ 는 줄바꿈)**
```python
t = 25
if t >= 20:
    print("A")
elif t >= 10:
    print("B")
if t >= 10:
    print("C")
else:
    print("D")
```
- `A` / `A → C` / `A → B → C` / `B → C`

**Q6. 빈칸에 들어갈 연산자는? (결과 20)**
```python
nums = [3, 8, 2, 7]
total = 0
for n in nums:
    total ___ n
print(total)   # 20
```

**Q7. 출력 결과는?**
```python
keys = ["a", "b", "c"]
vals = [1, 2]
d = dict(zip(keys, vals))
print(d)
```
- `{'a': 1, 'b': 2, 'c': None}` / `{'a': 1, 'b': 2}` / `KeyError` / `{'a': 1, 'b': 2, 'c': 2}`

**Q8. 기존 내용 뒤에 이어 쓰려면 빈칸은? (모드 글자만)**
```python
with open("memo.txt", "___", encoding="utf-8") as f:
    f.write("추가")
```

**Q9. 출력 결과는? (→ 는 줄바꿈)**
```python
data = ["10", "x", "0", "5"]
i = 0
while i < 4:
    try:
        print(10 / float(data[i]))
    except ValueError:
        print("V")
    except ZeroDivisionError:
        print("Z")
        break
    i += 1
```
- `1.0 → V → Z` / `1.0 → V → Z → 2.0` / `1 → V → Z` / `1.0 → V`

**Q10. 출력 결과는?**
```python
class Shop:
    def __init__(self, price):
        self.price = price
    def total(self, n):
        return self.price * n

sale = lambda p: p - 500
s = Shop(1500)
print(sale(s.total(2)))
```
- `3000` / `1000` / `2000` / `2500`

<details>
<summary>✅ 정답과 풀이 (직접 풀어본 뒤 펼치기)</summary>

| 문제 | 정답 | 풀이 |
|:---:|---|---|
| Q1 | `<class 'float'> 7.0` | `float("5")`는 5.0, 실수에 정수를 더하면 실수 |
| Q2 | `%` | 17을 5로 나눈 나머지 |
| Q3 | `['b', 'c'] e` | `[1:3]`은 1번과 2번까지, `[-1]`은 추가한 마지막 값 |
| Q4 | `.2f` | 소수점 아래 2자리 |
| Q5 | `A → C` | `elif`는 건너뛰지만, 두 번째 `if`는 따로 검사 |
| Q6 | `+=` | 값을 계속 더해 쌓기 |
| Q7 | `{'a': 1, 'b': 2}` | `zip`은 짧은 쪽에 맞춰 끝남 |
| Q8 | `a` | append, 이어 쓰기 |
| Q9 | `1.0 → V → Z` | `"x"`는 ValueError, `"0"`은 ZeroDivisionError 후 `break` |
| Q10 | `2500` | 1500 × 2 = 3000, 3000 - 500 = 2500 |

</details>
