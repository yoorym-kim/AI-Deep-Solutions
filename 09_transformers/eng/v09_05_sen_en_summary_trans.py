from transformers import pipeline
from deep_translator import MyMemoryTranslator

def trans_en_to_ko(sentence):
    translated_sen = MyMemoryTranslator(source="en-US", target="ko-KR").translate(sentence)
    return translated_sen
    

# 1. 요약 파이프라인 생성
summarizer = pipeline("summarization", model="t5-small")

# 2. 요약할 원문
text = "Meanwhile, Princess Jasmine, who goes out to look after the people's livelihoods while hiding her identity, becomes entangled in trouble when she is falsely accused of theft for handing bread to starving children in the marketplace out of pity. The merchant drives Jasmine into a rage, accusing her of being a thief who took the bread without paying,[2] and even demands that she hand over the bracelet she was wearing. Witnessing this, Aladdin helps the troubled Jasmine, and their first meeting begins. Using her wits, Aladdin pretends to hand Jasmine's bracelet to a merchant and secretly takes it back, and as a result, she and Abu are chased by soldiers, but they manage to escape the city in a pursuit.(Jump Ahead) Jasmine develops feelings for Aladdin, who saved her, and the perceptive Aladdin realizes that he is from the palace. He knew that unless the person had come from the palace, such an expensive bracelet was out of the question, and that the imported silk fabric Jasmine was wearing was also a costly material only traded within the palace."

# 3. 요약 실행
summary = summarizer(
    text,
    min_length=50, # 최소 토큰 수
    max_length=70, # 최대 토큰 수
    do_sample=False# 매번 동일 결과
)

# 4. 결과 출력
sum_text = summary[0]["summary_text"]
print(f"요약된 문장 : {sum_text}")

kr_sum_text = trans_en_to_ko(sum_text)
print(f"번역된 문장 : {kr_sum_text}")