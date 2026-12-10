import os
import cv2
from datetime import datetime

# 03번 코드를 함수로 만들어주세요.
def capture_images(save_dir: str, img_name: str) -> None:

    os.makedirs(save_dir, exist_ok=True)
    cap = cv2.VideoCapture(0)

    success, frame = cap.read()
    if success:
        file_path = os.path.join(save_dir, img_name)
        cv2.imwrite(file_path, frame)
        
        print("성공적으로 이미지 수집 완료")
    else:
        print("카메라를 찾을 수 없습니다.")        
    cap.release()

timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
capture_images("04_data/captured_images", timestamp)