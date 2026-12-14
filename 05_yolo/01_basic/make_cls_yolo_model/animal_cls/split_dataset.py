"""dataset/train/<클래스>/ 에 모아둔 이미지를 train / val / test 로 나눈다.

사용법 (animal_cls 폴더에서):
    python split_dataset.py            # 미리보기만 (파일 안 옮김)
    python split_dataset.py --apply    # 실제로 옮김

- 클래스별 장수는 가장 적은 클래스 수(n_keep)로 맞춘다.
- 쓰지 않는 사진은 지우지 않고 _removed/surplus/<클래스>/ 로 옮긴다.
"""
import argparse
import random
import shutil
from pathlib import Path

ROOT = Path(__file__).parent
DATA = ROOT / "dataset"
SURPLUS = ROOT / "_removed" / "surplus"
CLASSES = ["cat", "leopard", "tiger"]
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

SEED = 0
RATIO = (0.8, 0.1, 0.1)  # train, val, test


def choose_split(files, n_keep, ratio, seed):
    """files: 한 클래스의 파일 이름 리스트 (정렬됨)
    n_keep: 이 클래스에서 쓸 장수 (가장 적은 클래스 수)
    ratio:  (train, val, test) 비율
    seed:   고정 seed

    반환: (train_files, val_files, test_files, surplus_files)
          네 리스트를 합치면 files 와 정확히 같아야 한다 (빠짐·중복 없이).
    """
    shuffled = list(files)
    random.Random(seed).shuffle(shuffled)
    keep, surplus = shuffled[:n_keep], shuffled[n_keep:]
    n_val = round(n_keep * ratio[1])
    n_test = round(n_keep * ratio[2])
    val, test, train = keep[:n_val], keep[n_val:n_val + n_test], keep[n_val + n_test:]
    return train, val, test, surplus


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="실제로 파일을 옮긴다")
    args = ap.parse_args()

    pools = {
        c: sorted(p.name for p in (DATA / "train" / c).iterdir() if p.suffix.lower() in IMG_EXT)
        for c in CLASSES
    }
    n_keep = min(len(v) for v in pools.values())
    print(f"클래스별 사용 장수 n_keep = {n_keep}  (seed={SEED}, ratio={RATIO})\n")

    plan = {}
    for c in CLASSES:
        tr, va, te, sp = choose_split(pools[c], n_keep, RATIO, SEED)
        # 안전 점검: 빠짐·중복이 없어야 한다
        assert sorted(tr + va + te + sp) == pools[c], f"{c}: 파일이 빠지거나 중복됨"
        assert len(tr) + len(va) + len(te) == n_keep, f"{c}: 합계가 n_keep 과 다름"
        plan[c] = {"val": va, "test": te, "surplus": sp}
        print(f"{c:8s} train {len(tr):4d} | val {len(va):3d} | test {len(te):3d} | surplus {len(sp):3d}")

    if not args.apply:
        print("\n미리보기만 했어요. 실제로 옮기려면 --apply 를 붙여 다시 실행하세요.")
        return

    for c, dests in plan.items():
        src = DATA / "train" / c
        for split, names in dests.items():
            dst = (SURPLUS / c) if split == "surplus" else (DATA / split / c)
            dst.mkdir(parents=True, exist_ok=True)
            for n in names:
                shutil.move(str(src / n), str(dst / n))
    print("\n이동 완료.")


if __name__ == "__main__":
    main()
