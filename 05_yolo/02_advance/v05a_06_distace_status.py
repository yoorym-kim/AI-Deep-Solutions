# 거리 기반 상태 분류
    # 입력 영상, 픽셀 거리 설정 자유
    # 기본 상태 : Danger, Warning, Safe + @
    # 영상이 아닌 터미널에 출력

import cv2
from ultralytics import solutions

# 1. 비디오 경로 설정
cap = cv2.VideoCapture("05_yolo/02_advance/dogs_and_man.mp4")

# 2. 모델 로드
distance = solutions.DistanceCalculation(
    model="yolo11n.pt",
    show=False, # 창은 아래 cv2.imshow로 직접 띄움
    verbose=False, # 프레임마다 찍히는 탐지/Speed 로그 끄기 (상태 출력만 보이게)
)

# 상태 기준 거리(픽셀) / 자유롭게 조절
DANGER_DIST = 100
WARNING_DIST = 200
prev_status = None # 직전 상태 (상태가 바뀔 때만 출력하기 위함)

# 3. 윈도우 창 설정(크기 조절 및 클릭 등록)
cv2.namedWindow("Distance", cv2.WINDOW_NORMAL)
cv2.setMouseCallback("Distance", distance.mouse_event_for_distance)

# 4. 프레임 처리
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        print("프레임 읽기 실패")
        break
    # 4-1. 모델 추론
    results = distance(frame)
    dis = results.pixels_distance

    # 4-2. 거리 기반 상태 분류
    # 객체 2개를 클릭하기 전에는 거리가 0이라 Danger로 잘못 나오므로 따로 처리
    if len(distance.selected_boxes) < 2:
        status = "Not Selected"
    elif dis < DANGER_DIST:
        status = "Danger"
    elif dis < WARNING_DIST:
        status = "Warning"
    else:
        status = "Safe"

    # 4-3. 터미널에 상태 출력 (상태가 바뀔 때만)
    if status != prev_status:
        print(f"[상태 변경] {status} (거리: {dis:.1f}px)")
        prev_status = status

    # 4-4. 결과 시각화 정보
    annotated_frame = results.plot_im

    # 4-5. 윈도우 창 생성
    cv2.imshow("Distance", annotated_frame)
    
    # 4-6. q키를 눌러서 종료
    if cv2.waitKey(1) == ord('q'):
        print("q키를 눌러서 종료!")
        break
    
# 5. 자원 해제
cap.release()
cv2.destroyAllWindows()


# from ultralytics import solutions
# import cv2
# # 실습 : 거리에 따른 상태 조건을 출력

# # 1. 비디오 경로 설정
# cap = cv2.VideoCapture("파일(이미지, 동영상, HTTP등) 경로 입력")

# # 2. 거리 계산 객체 생성
# distance = solutions.DistanceCalculation(
#     model="yolo11n.pt",
#     show=False
# )

# # 2-1. 윈도우 창 설정 및 클릭 콜백 등록
# cv2.namedWindow("DISTANCE", cv2.WINDOW_NORMAL)
# cv2.setMouseCallback("DISTANCE", distance.mouse_event_for_distance)
# # DISTANCE 창 클릭 → 거리 계산 함수 자동 호출 (좌클릭 대상 선택 · 우클릭 초기화)
# # show=False 로 창을 직접 띄우므로 직접 연결 필요 — 없으면 클릭해도 거리 안 나옴

# # 3. 비디오 프레임 처리
# while cap.isOpened():
#     success, frame = cap.read()
#     if not success:
#         print("프레임 읽기 실패")
#         break

#     # 3-1. 거리 계산 수행
#     results = distance.process(frame)

#     # 3-2. pixels_distance 추출
#     pixel_distance = results.pixels_distance

#     # 결과 화면 표시 (waitKey 보다 먼저 — 창이 있어야 클릭·키 입력을 받음)
#     cv2.imshow("DISTANCE", results.plot_im)

#     # q 키 확인은 continue보다 먼저 — 뒤에 두면 객체 미선택 상태에서 q로 종료 불가
#     if cv2.waitKey(1) & 0xFF == ord('q'):
#         print("Q 키를 눌러서 종료합니다.")
#         break

#     # 아직 거리 측정 안 됐을 때 (좌클릭 2회로 대상 2개를 고르기 전)
#     if pixel_distance is None or pixel_distance == 0:
#         print("[거리] ----px [상태] 입력 안됨")
#         continue

#     # 3-3. 거리 조건에 따른 상태 정의
#     if pixel_distance >= 150:
#         status = "SAFE"
#     elif pixel_distance >= 100:
#         status = "Warning"
#     else:
#         status = "DANGER"

#     # 3-4. 상태 출력
#     print(f"[거리] {pixel_distance}px [상태] {status}")

# # 4. 자원 해제
# cap.release()
# cv2.destroyAllWindows()