import matplotlib.pyplot as plt # 시각화 관련 도구
from PIL import Image, ImageEnhance, ImageOps, ImageFilter   # 이미지 증강

# 1. 이미지 불러오기
img = Image.open("04_data/captured_images/pexels-veronica-bratunov-746833785-31661739.jpg")
img = img.convert("RGB")    # RGBA => RGB, A : 투명 채널

# 2. 이미지 증강 - 회전
img_rotated = img.rotate(90)

# 3. 이미지 증강 - 밝기 조절
enhancer = ImageEnhance.Brightness(img)
img_brightness = enhancer.enhance(0.5)  # 밝기 50% 설정

# 4. 이미지 증강 - 좌우 반전
img_flip = ImageOps.mirror(img)

# 5. 시각화
fig, ax = plt.subplots(2, 3, figsize=(20, 10))

# 5-1. 원본
ax[0, 0].imshow(img)
ax[0, 0].axis('off')
ax[0, 0].set_title("Original")

# 5-2. 회전
ax[0, 1].imshow(img_rotated)
ax[0, 1].axis('off')
ax[0, 1].set_title("Rotated 90")

# 5-3. 밝기 조절
ax[0, 2].imshow(img_brightness)
ax[0, 2].axis('off')
ax[0, 2].set_title("Brightness")

# 5-4. 좌우 반전
ax[1, 0].imshow(img_flip)
ax[1, 0].axis('off')
ax[1, 0].set_title("Flip")

# 12:10까지 시각화 창에서 비워져 있는 2칸을 이미지로 채워주세요 ~!

# 이미지 증강 - 흑백
img_grayscale = ImageOps.grayscale(img)

# 이미지 증강 - 흐리게
img_blurred = img.filter(ImageFilter.BLUR)

# 5-5. 흑백
ax[1, 1].imshow(img_grayscale)
ax[1, 1].axis('off')
ax[1, 1].set_title("Grayscale")

# 5-6. 흐리게
ax[1, 2].imshow(img_blurred)
ax[1, 2].axis('off')
ax[1, 2].set_title("Blurred")

plt.show()

# 6. 이미지 저장
img_rotated.save("./img_rotated.jpg")
img_brightness.save("./img_brightness.jpg")
img_flip.save("./img_flip.jpg")
img_grayscale.save("./img_grayscale.jpg")
img_blurred.save("./img_blurred.jpg")

print("이미지 저장 잘 되었습니다.")