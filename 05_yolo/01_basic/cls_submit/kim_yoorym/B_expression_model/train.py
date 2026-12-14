# 베스트 실험: exp5  (exp3 대비 epochs 20 → 30 만 변경)
# happy · sad · normal 표정 분류 — yolo11n-cls Fine-tuning
# 실행: expression_cls 폴더에서  python train.py

# 1. 라이브러리 불러오기
from ultralytics import YOLO

if __name__ == "__main__":
    # 2. 모델 로드 (분류 전용 pretrained)
    model = YOLO("yolo11n-cls.pt")
    # 3. 학습
    model.train(
        data="dataset",       # 데이터셋 폴더 (train/val/test 가 들어 있는 폴더)
        epochs=30,   # 전체 데이터 반복 횟수 (exp1·exp2 는 10, exp3·exp4 는 20)
        batch=16,      # GTX 1060 3GB → 16 이하 권장
        imgsz=256,      # 고정값
        device="0",     # GPU 번호 또는 "cpu"
        name="exp5",  # 결과 폴더 runs/classify/exp5
        seed=0,       # 고정값
    )