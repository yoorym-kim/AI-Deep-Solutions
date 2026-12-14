from ultralytics import YOLO

# 1. 모델 로드
model = YOLO("yolo11n.pt")

# 2. 모델 추론
model(
    "05_yolo/01_basic/det_input.jpg",
    save=True,
    conf=0.1, # 탐지한 값의 신뢰도 점수 10점 이상은 모두 출력 / 설정 안 하면 기본값
    max_det=3, # 탐지한 객체 중 상위 3개만 출력 / 설정 안 하면 기본값
    save_txt=True, # txt 파일로 저장
    visualize=True, # 탐지한 객체를 이미지에 표시
)

model2 = YOLO("05_yolo/01_basic/cls_submit/kim_yoorym/B_expression_model/best.pt")
model2(
    "05_yolo/01_basic/expressions_test_input1.jpg",
    save=True,
    conf=0.1, # 탐지한 값의 신뢰도 점수 10점 이상은 모두 출력 / 설정 안 하면 기본값
    max_det=3, # 탐지한 객체 중 상위 3개만 출력 / 설정 안 하면 기본값
    save_txt=True, # txt 파일로 저장
    visualize=True
)