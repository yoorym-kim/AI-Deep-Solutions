from ultralytics import YOLO

# 1. 모델 로드
model = YOLO("yolo11n.pt")
print(model.names)

# 2. 모델 추론
model(
    "05_yolo/01_basic/yolo_09_input.jpg",
    save=True,
    classes=[0, 2], # 탐지할 클래스 번호 지정 (0: person, 2: car) / 이름이 아닌 숫자로 넣어야 함
    iou=0.5 , # IoU 임계값 (0~1) / 0.5 이상이면 같은 객체로 판단
)

# - 입력 이미지에서 사람, 자동차만 탐지될 수 있도록 하기
