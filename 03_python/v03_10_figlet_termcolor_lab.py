import pyfiglet
from termcolor import colored

# pyfiglet + colored를 동시에 적용된 문자를 만들어주세요!
# 적용된 문자 변수 이름 : py_color_sentence

py_color_sentence = pyfiglet.figlet_format("HI")

# colored(문자열, 글자색, 배경색, attrs=[스타일])
py_color_sentence = colored(py_color_sentence, "red", "on_green", ["bold"])
print(py_color_sentence)