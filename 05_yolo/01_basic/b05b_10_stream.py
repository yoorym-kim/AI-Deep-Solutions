from ultralytics import YOLO

# ## 동영상 파일에서 객체 탐지하기
# # 1. 모델 로드
# model = YOLO("yolo11n.pt")
# print(model.names)

# # 2. 모델 추론
# model(
#     "05_yolo/01_basic/video_input.mp4",
#     save=True,
#     visualize=True
# )


## 실시간 스트림에서 객체 탐지하기
import cv2

# 1. CCTV 스트림 주소
stream_url = "https://strm1.spatic.go.kr/live/78.stream/playlist.m3u8"
cap = cv2.VideoCapture(stream_url)

# 2. 실시간 프레임 처리
while cap.isOpened():
   success, frame = cap.read()
   if not success:
       print("CCTV URL을 확인하세요.")
       break
   
   cv2.imshow("CCTV", frame)
   
   # 2-1. 'q' 키를 누르면 종료
   if cv2. waitKey(1) & 0xFF == ord("q"):
       print("'q' 키를 누르셨습니다. 종료합니다.")
       break

# 3. 자원 해제
cap.release()
cv2.destroyAllWindows()