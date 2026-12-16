from transformers import pipeline

# 1. 감정 분석 파이프라인 생성 (한국어를 지원하는 다국어 모델)
classifier = pipeline("sentiment-analysis", model="tabularisai/multilingual-sentiment-analysis")

# 2. 분석할 문장 입력
text = "오늘 기분이 정말 최고야"
text = "오늘은 너무 슬프고 우울해"

# 3. 감정 추론
results = classifier(text)

# 4. 결과 확인
print(f"감정 분석 결과 : {results[0]['label']}")
print(f"감정 분석 점수 : {results[0]['score']:.4f}")
# 감정 분석 결과 : Very Positive
# 감정 분석 점수 : 0.7309

# 감정 분석 결과 : Very Negative
# 감정 분석 점수 : 0.3571