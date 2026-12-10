# 기본 구조 - ValueError

user_input = input("미터 값을 입력해 주세요 : ")
# print(user_input)

try:
    # meter 값을 feet 값으로 변환(1m = 3.28084ft)
    meter = float(user_input)
    feet = meter * 3.28084
    print(f"{meter}m는 {feet:.2f}ft")
except ValueError:
    print("숫자를 입력해 주세요!")

# 미터 값을 입력해 주세요 : 16
# 16.0m는 52.49ft

# 미터 값을 입력해 주세요 : kg
# 숫자를 입력해 주세요!