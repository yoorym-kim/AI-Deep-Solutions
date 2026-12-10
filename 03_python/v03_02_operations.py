a = 5
b = 2

print(a + b)   # 7    덧셈
print(a - b)   # 3    뺄셈
print(a * b)   # 10   곱셈
print(a / b)   # 2.5  나눗셈
print(a // b)  # 2    몫
print(a % b)   # 1    나머지
print(a ** b)  # 25   거듭제곱

# 문자열 연산
c = "Hello"
d = "Python"
print(c + d) # HelloPython
# print(c * d) # TypeError: can't multiply sequence by non-int of type 'str'
print(c * 2) # HelloHello

# 복합 대입 연산자
score = 0
score += 10 # 10 # score = score + 10
score -= 7 # 3
score *= 2 # 0
score /= 2 # 0.0

print(score)

