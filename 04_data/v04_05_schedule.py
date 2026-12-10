import os   # 폴더를 만들기 위해서
import cv2  # 카메라를 다루는 도구
from datetime import datetime   # 지금 시간을 알려주는 
import schedule  # 작업 스케줄링을 위한 모듈
import time  # 시간 관련 기능을 위한 모듈

# 사진 캡쳐 간격 설정
interval_time = 5  # 스케줄링 간격 (초 단위)

def capture_images() -> None:
    # 1. 사진을 저장할 폴더 준비
    save_dir = "04_data/captured_images"
    os.makedirs(save_dir, exist_ok=True)    # 폴더 없으면 자동으로 만든다

    # 2. 카메라 on
    cap = cv2.VideoCapture(0)

    # 3. 사진 한 장 찍기
    success, frame = cap.read()
    if success:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"{timestamp}.jpg")
        
        # 파일로 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장되었습니다. => 경로: {file_path}")    
    else:
        print("카메라를 찾을 수 없습니다.")

    # 4. 카메라 종료
    cap.release()

# 스케줄러 설정
schedule.every(interval_time).seconds.do(capture_images)
print(f"{interval_time}초 간격으로 데이터를 수집합니다.")

# 스케줄러 실행
while True:
    schedule.run_pending()  # 설정된 작업을 실행
    time.sleep(1)  # 1초 대기