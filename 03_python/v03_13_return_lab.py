import pyfiglet

# def print_figlet(sentence: str) -> None:
#     """
#     입력된 문자열을 pyfiglet 형식으로 출력합니다.
#     \n 매개 변수 : sentence (str)
#     \n 반환값 : None (출력만 수행)
#     """
#     py_sentence = pyfiglet.figlet_format(sentence)
#     print(py_sentence)

# print_figlet("Hello")
# print_figlet("GOOD")
# print_figlet("JELLY CAT")

def print_figlet(sentence: str) -> str:
    """
    입력된 문자열을 pyfiglet 형식으로 출력합니다.
    \n 매개 변수 : sentence (str)
    \n 반환값 : None (출력만 수행)
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    # print(py_sentence)
    return py_sentence

print_figlet("Hello") # 값이 안 나옴

# 값이 출력 되도록 하려면 ?
print(print_figlet("Hi"))
#  _   _ _ 
# | | | (_)
# | |_| | |
# |  _  | |
# |_| |_|_|
         