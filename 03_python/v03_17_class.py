# 클래스 : 객체를 만드는 설계도
# 생성자 : 객체 생성 시 자동 실행
# 속성 : 객체가 가진 값
# 메서드 : 클래스 안에서 정의한 함수
# 객체 : 클래스로 만든 제품

# # 클래스 정의 - (붕어빵 만들기)
# class Bbang:
#     def __init__(self, flavor, price): # 생성자
#         self.flavor = flavor    # 속성
#         self.price = price      # 속성
        
#     def introduce(self):
#         print(f"{self.flavor} 붕어빵이고, {self.price}원입니다.")

# # 객체 생성 - 클래스로 제품 만들기
# red_bean = Bbang("팥", 300)

# # 메서드 호출
# red_bean.introduce()
# # 팥 붕어빵이고, 300원입니다.



# 이번 시간까지 진행
    # 자유롭게 클래스 생성
    # 타입 힌트, 반환 힌트, 독스트링
    # 속성 3, 메서드 2, 객체 2

class Emotion:
    def __init__(self, feeling, description, preference):
        self.feeling = feeling
        self.description = description
        self.preference = preference
    
    def definition(self):
        print(f"{self.feeling}은 {self.description} 감정을 말한다.")
    
    def prefer(self):
        print(f"{self.feeling}은 {self.preference} 감정에 속한다.")

happiness = Emotion("행복", "편안하고 기분 좋은", "선호하는")
anger = Emotion("화남", "격하고 분노한", "선호하지 않는")
fear = Emotion("두려움", "위축되고 무서운", "선호하지 않는")

happiness.definition()
happiness.prefer()

anger.definition()
anger.prefer()

fear.definition()
fear.prefer()