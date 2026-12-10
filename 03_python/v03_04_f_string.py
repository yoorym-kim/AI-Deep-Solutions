name = "queen"
age = 99

# 기존 방식
print("저는", name, "입니당.", age, "살 입니다.") # 저는 queen 입니당. 99 살 입니다.

# f-string 방식 (권장)
print(f"저는 {name}입니다. 나이는 {age}살 입니다.") # 저는 queen입니다. 나이는 99살 입니다.

# 표현식 & 포맷 지정
a = 5
b = 10
print(f"{a} + {b} = {a + b}") # 5 + 10 = 15

# 포맷 지정
print(f"소수점 2자리 : {3.14159:.2f}") # 소수점 2자리 : 3.14

# .format() 방식
print("저는 {}입니다. 나이는 {}살 입니다.".format(name, age)) # 저는 queen입니다. 나이는 99살 입니다.