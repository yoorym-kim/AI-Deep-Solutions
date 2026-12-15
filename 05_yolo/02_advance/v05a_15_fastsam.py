import cv2
from ultralytics import FastSAM

# 1. 입력 이미지 경로 지정
img_path = "05_yolo/02_advance/fastsam.jpg"

# 2. FastSAM 모델 로드
model = FastSAM("FastSAM-s.pt")

# 3. 텍스트 프롬프트 입력
results = model(img_path, texts="girl")

# 4. 결과 이미지
output_path = "fastsam_result.jpg"
output_image = results[0].plot()

# 5. 결과 저장
cv2.imwrite(output_path, output_image)
print(f"결과 이미지가 저장됐습니다. {output_path}")