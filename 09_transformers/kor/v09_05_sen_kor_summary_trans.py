from transformers import pipeline
from deep_translator import MyMemoryTranslator

def trans_ko_to_en(sentence):
    translated_sen = MyMemoryTranslator(source="ko-KR", target="en-US").translate(sentence)
    return translated_sen
    

# 1. 요약 파이프라인 생성 (한국어 요약 모델)
summarizer = pipeline("summarization", model="gogamza/kobart-summarization")

# 2. 요약할 원문
text = "한편 신분을 숨기고 백성들의 생활을 살피러 나온 자스민 공주는 시장에서 굶주린 아이들을 불쌍히 여겨 빵을 건네주었다가 도둑으로 몰리는 곤경에 처한다. 상인은 돈도 내지 않고 빵을 가져간 도둑이라며 자스민을 몰아세우고, 차고 있던 팔찌까지 내놓으라고 요구한다. 이를 본 알라딘이 곤란해하는 자스민을 도와주면서 두 사람의 첫 만남이 시작된다. 알라딘은 기지를 발휘해 자스민의 팔찌를 상인에게 건네는 척하다가 몰래 되찾아오고, 그 일로 아부와 함께 병사들에게 쫓기지만 추격전 끝에 무사히 도망친다. 자스민은 자신을 구해 준 알라딘에게 호감을 느끼고, 눈치 빠른 알라딘은 자스민이 궁전에서 나온 사람이라는 것을 알아차린다. 궁전 사람이 아니라면 그렇게 비싼 팔찌를 가질 수 없고, 자스민이 입고 있던 수입 비단도 궁전에서만 거래되는 값비싼 옷감이라는 것을 알고 있었기 때문이다."

# 3. 요약 실행
summary = summarizer(
    text,
    min_length=50, # 최소 토큰 수
    max_new_tokens=100, # 최대 토큰 수
    no_repeat_ngram_size=2, # 같은 표현 반복 방지
    do_sample=False# 매번 동일 결과
)

# 4. 결과 출력
sum_text = summary[0]["summary_text"]
print(f"요약된 문장 : {sum_text}")

en_sum_text = trans_ko_to_en(sum_text)
print(f"번역된 문장 : {en_sum_text}")