import cv2
from ultralytics import solutions

# 1. 비디오 경로 설정
cap = cv2.VideoCapture("https://strm2.spatic.go.kr/live/207.stream/playlist.m3u8")

# 2. 구역 좌표 설정
region_points = {
    "region-1" : [(9, 179), (342, 180), (333, 464), (12, 461)],
    "region-2" : [(273, 260),  (269, 445), (508, 457), (489, 300)],
    "region-3" : [(269, 110),  (228, 151), (351, 215), (394, 149), (331, 119)]
}

# 3. 모델 로드
yolo_region = solutions.RegionCounter(
    model="yolo11n.pt",
    region=region_points
)

# 4. 프레임 처리
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        print("프레임 읽기 실패")
        break
    
    # 4-1. 프레임 크기 조정
    re_frame = cv2.resize(frame, (640, 480))
    
    # 4-2. 모델 추론(구역 내 객체 수 계산)
    results = yolo_region(re_frame)
    
    # 4-3. 윈도우 창 생성
    cv2.imshow("Region", results.plot_im)
    
    # 4-4. q키를 눌러서 종료
    if cv2.waitKey(1) == ord("q"):
        print("q키를 눌러서 종료")
        break

# 5. 자원 해제
cap.release()
cv2.destroyAllWindows()

# - 실습 : 영역 설정 + 2, 다각형 + 1
