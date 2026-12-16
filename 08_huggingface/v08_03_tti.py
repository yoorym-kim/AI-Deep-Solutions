import os
from dotenv import load_dotenv
from huggingface_hub import InferenceClient

load_dotenv()  # .env 파일의 HF_TOKEN을 불러오기

client = InferenceClient(
    provider="fal-ai",
    api_key=os.environ["HF_TOKEN"],
)

q = input("생성할 이미지를 설명해 주세요 : ")

# output is a PIL.Image object
image = client.text_to_image(
    q,
    model="black-forest-labs/FLUX.1-dev",
)

image.save("./tti_result.jpg")
print("이미지 생성 완료!")