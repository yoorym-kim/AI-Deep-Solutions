import cv2
from ultralytics import solutions

# 1. 비디오 경로 설정
cap = cv2.VideoCapture("https://strm2.spatic.go.kr/live/207.stream/playlist.m3u8")

# 2. 카운팅 선 설정
count_points = [ (52, 352), (373, 368)]

# 3. 모델 로드
counter = solutions.ObjectCounter(
    model="yolo11n.pt",
    region=count_points
)

# 4. 프레임 처리
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        print("프레임 읽기 실패")
        break
    # 4-1. 프레임 크기 조정
    re_frame = cv2.resize(frame, (640, 480))
    
    # 4-2. 모델 추론
    results = counter(re_frame)
    
    # 4-3. 윈도우 창 생성
    cv2.imshow("INOUT", results.plot_im)
    
    # 4-4. q키를 눌러서 종료
    if cv2.waitKey(1) == ord('q'):
        print("q키를 눌러서 종료")
        break
    
# 5. 자원 해제
cap.release()
cv2.destroyAllWindows()