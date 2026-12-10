mix = [1, "hello", 3.14, True]

# 값 가져오기
for item in mix:
    print(item)
# 1
# hello
# 3.14
# True

# 인덱스 가져오기
for index, item in enumerate(mix):
    print(index, item)
# 0 1
# 1 hello
# 2 3.14
# 3 True