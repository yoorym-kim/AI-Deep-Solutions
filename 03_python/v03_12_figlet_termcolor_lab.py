import pyfiglet
from termcolor import colored

# pyfiglet + colored 를 적용한 함수 정의 후 호출
# 1. 타입 힌트, 2. 반환 힌트, 3. 독스트링 설정

def pyfig_plus_color(sentence: str,
                     color:str,
                     backcolor: str,
                     style: str = "bold") -> None:
    """
    입력된 문자열을 pyfiglet + termcolor 형식으로 출력합니다.
        \n 매개 변수 : sentence (str)
        \n 반환값 : None (출력만 수행)
    """
    figleted = pyfiglet.figlet_format(sentence)
    colorful_figlet =  colored(figleted, color, backcolor, [style])
    print(colorful_figlet)

pyfig_plus_color("JELLY-CAT", "light_blue", "on_light_grey")