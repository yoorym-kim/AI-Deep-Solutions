# 한글 텍스트 이미지 인식
# 한글 + 영어 텍스트 이미지 인식

import pytesseract
from PIL import Image

# 1. Tesseract 실행 파일 경로 지정
pytesseract.pytesseract.tesseract_cmd = "C:/Program Files/Tesseract-OCR/tesseract.exe"

# 2. 이미지 불러오기
kor_image = Image.open("10_ocr/ocr_kor.jpg")
eng_and_kor_image = Image.open("10_ocr/ocr_eng_and_kor.jpg")

# 3. OCR 수행
kor_results = pytesseract.image_to_string(
    kor_image,
    lang="kor"
)

eng_and_kor_results = pytesseract.image_to_string(
    eng_and_kor_image,
    lang="kor+eng"
)

# 4. 결과 출력
print("============")
print(kor_results)
print("============")
print(eng_and_kor_results)
"""

"""