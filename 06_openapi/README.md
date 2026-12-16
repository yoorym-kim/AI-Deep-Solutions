# 🌐 OpenAPI

> 공공기관과 기업이 열어둔 데이터를 코드로 가져오기 — ITS CCTV를 YOLO로 분석
> 출처: [OpenAPI — 학습 허브](https://261207-260126-bucheon.vercel.app/openapi.html)를 공부하며 정리

## 📑 목차

| STEP | 주제 | 핵심 | 코드 |
|:---:|---|---|---|
| 01 | [API 개요와 키 설정](#01-api-개요와-키-설정) | 인증키 · URL 파라미터 | [v06_01](v06_01_openapi.py) |
| 02 | [CCTV 주소 받아오기](#02-cctv-주소-받아오기) | `bytes → str → dict → 표` | [v06_02](v06_02_openapi.py) |
| 03 | [함수로 정리하기](#03-함수로-정리하기) | `its_cctv()` | [v06_03](v06_03_openapi_def.py) |
| 04 | [YOLO 연결](#04-yolo-연결) | `import`로 재사용 | [v06_04](v06_04_openapi_yolo.py) |
| + | [다른 OpenAPI](#추가-다른-openapi) | 알라딘 · 기상청 · 카카오 · 네이버 · Tmap | - |

### 📦 설치와 키

```bash
pip install pandas python-dotenv requests ultralytics opencv-python
```

`woori/.env`에 [ITS 국가교통정보센터](https://www.its.go.kr)에서 받은 키를 넣는다. 키는 코드와 깃에 올리지 않는다.

```
ITS_API_KEY=발급받은 키
```

---

## 01. API 개요와 키 설정

API는 프로그램끼리 데이터를 주고받는 창구다. 인증키를 들고 정해진 주소로 요청하면 필요한 데이터를 돌려준다.

```
내 코드 → 요청 주소(URL) + 인증키 → ITS 서버 → JSON 응답
```

| 파라미터 | 뜻 | 예 |
|---|---|---|
| `apiKey` | 인증키 | `.env`에서 불러옴 |
| `type` | 도로 종류 | `its` 일반도로 · `ex` 고속도로 |
| `cctvType` | 영상 종류 | `1` 실시간 스트리밍 |
| `minX`, `maxX` | 경도 범위 (가로) | 120.95 ~ 127.02 |
| `minY`, `maxY` | 위도 범위 (세로) | 30.55 ~ 37.65 |
| `getType` | 응답 형식 | `json` |

> URL에서 `?` 뒤부터 파라미터가 시작되고, 여러 개는 `&`로 잇는다.

---

## 02. CCTV 주소 받아오기

```python
response = urllib.request.urlopen(url_cctv)               # 요청
json_str = response.read().decode("utf-8")                # bytes → str
json_dict = json.loads(json_str)                          # str → dict
cctv_play = pd.json_normalize(json_dict["response"]["data"])   # list → 표
test_url = cctv_play["cctvurl"][77]                       # 77번 CCTV 주소
```

### 자료가 바뀌는 과정

| 단계 | 자료형 | 값 꺼내기 |
|---|---|---|
| `urlopen()` | `HTTPResponse` | 아직 내용이 안 보임 |
| `.read()` | `bytes` | 한글이 `\xea…`처럼 보임 |
| `.decode("utf-8")` | `str` | 읽을 수 있지만 그냥 긴 글자 |
| `json.loads()` | `dict` | `json_dict["response"]["data"][0]["cctvname"]` |
| `["response"]["data"]` | `list` | `data[0]["cctvname"]` |
| `pd.json_normalize()` | `DataFrame` | `cctv_play["cctvname"][0]` |

> 이름으로 값을 꺼낼 수 있는 것은 `dict`부터다. CCTV 개수와 순서는 날마다 달라질 수 있다.

---

## 03. 함수로 정리하기

같은 코드를 매번 복사하지 않도록 함수 하나로 묶는다.

```python
def its_cctv(cctv_index: int = 0) -> str:   # 번호를 받아 영상 주소를 돌려줌
    ...
    return cctv_play["cctvurl"][cctv_index]
```

| 장점 | 내용 |
|---|---|
| 재사용 | 다른 파일에서 `import` 한 줄로 사용 |
| 변경 | 번호만 바꿔 다른 CCTV 선택 |
| 유지보수 | 주소나 키가 바뀌어도 한 곳만 수정 |

> 💡 `import`하면 그 파일의 **함수 밖 코드도 실행된다.** 연습 코드를 남겨두려면 `if __name__ == "__main__":` 아래에 넣으면 요청이 두 번 가지 않는다.

---

## 04. YOLO 연결

```python
from v06_03_openapi_def import its_cctv   # 두 파일이 같은 폴더에 있어야 함

cap = cv2.VideoCapture(its_cctv(100))     # 100번 CCTV
```

```
its_cctv(번호) → 영상 주소 → VideoCapture → 프레임마다 YOLO 탐지 → 화면 표시 → q로 종료
```

끝나면 `cap.release()`와 `cv2.destroyAllWindows()`로 자원을 돌려준다.

---

## 추가. 다른 OpenAPI

서비스마다 **키를 넣는 위치**가 다르다. 나머지는 `requests.get()` → `.json()`으로 비슷하다.

| 서비스 | 할 수 있는 일 | 키를 넣는 곳 |
|---|---|---|
| 알라딘 | 도서 검색, 베스트셀러, 신간 | 파라미터 `ttbkey` |
| 기상청 (공공데이터포털) | 단기 날씨 예보 | 파라미터 `serviceKey` |
| 카카오 로컬 | 장소 검색, 주소 ↔ 좌표 | 헤더 `Authorization: KakaoAK 키` |
| 네이버 검색 | 뉴스, 책, 쇼핑, 블로그 | 헤더 `X-Naver-Client-Id`, `X-Naver-Client-Secret` |
| Tmap | 장소 검색, 자동차 경로 | 헤더 `appKey` |

```python
# 헤더에 키를 넣는 예 — 카카오 장소 검색
res = requests.get(
    "https://dapi.kakao.com/v2/local/search/keyword.json",
    headers={"Authorization": f"KakaoAK {os.getenv('KAKAO_API_KEY')}"},
    params={"query": "부천역 카페", "size": 5},
)
for place in res.json()["documents"]:
    print(place["place_name"], place["address_name"])
```

- 기상청은 위도·경도 대신 **격자 번호**(`nx`, `ny`)를 쓰고, 최근 며칠만 조회된다.
- 네이버는 주소 끝만 바꾸면 검색 종류가 바뀐다. (`news.json` · `book.json` · `shop.json` · `blog.json`)
