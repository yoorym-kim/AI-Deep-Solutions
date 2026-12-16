import os
from dotenv import load_dotenv
from huggingface_hub import InferenceClient

load_dotenv()  # .env 파일의 HF_TOKEN을 불러오기

client = InferenceClient(
    base_url="https://router.huggingface.co/v1",  # 실행할 서버를 자동으로 골라주는 주소
    api_key=os.environ["HF_TOKEN"],
)

q = input("질문을 입력해 주세요 : ")

completion = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-V3.2",
    messages=[{"role": "user", "content": q}],
)

print(completion.choices[0].message.content)