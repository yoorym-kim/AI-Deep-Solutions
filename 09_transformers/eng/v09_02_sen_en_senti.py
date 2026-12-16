from transformers import pipeline

# 1. 감정 분석 파이프라인 생성
classifier = pipeline("sentiment-analysis")

# 2. 분석할 문장 입력
text = "I'm feeling really great today"
text = "I feel so sad and gloomy today"

# 3. 감정 추론
results = classifier(text)

# 4. 결과 확인
print(f"감정 분석 결과 : {results[0]['label']}")
print(f"감정 분석 점수 : {results[0]['score']:.4f}")
# 감정 분석 결과 : POSITIVE
# 감정 분석 점수 : 0.9999

# 감정 분석 결과 : NEGATIVE
# 감정 분석 점수 : 0.9986