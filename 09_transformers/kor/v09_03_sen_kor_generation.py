from transformers import pipeline

# 1. 텍스트 생성 파이프라인 생성 (한국어 GPT-2 모델)
generator = pipeline("text-generation", model="skt/kogpt2-base-v2")

# 2. 시드 문장 입력
q = input("생성될 문장을 입력해 주세요 : ")

# 3. 텍스트 생성 실행
results = generator(
    q,
    max_new_tokens=50,
    num_return_sequences=1, # 반환 문장 개수
    repetition_penalty=1.5, # 같은 말 반복 억제 (1보다 클수록 강하게)
    truncation=True     # 입력이 모델 최대 길이 초과하면 자름
)

# 4. 결과 출력
print(results[0]["generated_text"])