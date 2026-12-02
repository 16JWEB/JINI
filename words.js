(function () {
  "use strict";

  const raw = {
    초등: {
      noun: `
apple|ˈæpəl|사과
book|bʊk|책
boy|bɔɪ|남자아이, 소년
girl|ɡɝːl|여자아이, 소녀
school|skuːl|학교
teacher|ˈtiːtʃər|선생님
student|ˈstuːdənt|학생
friend|frend|친구
family|ˈfæməli|가족
mother|ˈmʌðər|어머니
father|ˈfɑːðər|아버지
sister|ˈsɪstər|자매, 언니·누나·여동생
brother|ˈbrʌðər|남자 형제, 형·오빠·남동생
house|haʊs|집
room|ruːm|방
door|dɔːr|문
window|ˈwɪndoʊ|창문
table|ˈteɪbəl|탁자, 식탁
chair|tʃer|의자
bed|bed|침대
water|ˈwɔːtər|물
milk|mɪlk|우유
bread|bred|빵
rice|raɪs|쌀, 밥
egg|eɡ|달걀
food|fuːd|음식
cat|kæt|고양이
dog|dɔːɡ|개
bird|bɝːd|새
fish|fɪʃ|물고기, 생선
horse|hɔːrs|말
tree|triː|나무
flower|ˈflaʊər|꽃
sun|sʌn|해, 태양
moon|muːn|달
star|stɑːr|별
sky|skaɪ|하늘
rain|reɪn|비
snow|snoʊ|눈
wind|wɪnd|바람
day|deɪ|날, 하루
night|naɪt|밤
morning|ˈmɔːrnɪŋ|아침
time|taɪm|시간
year|jɪr|해, 년
name|neɪm|이름
hand|hænd|손
head|hed|머리
eye|aɪ|눈
face|feɪs|얼굴
foot|fʊt|발
mouth|maʊθ|입
leg|leɡ|다리
car|kɑːr|자동차
bus|bʌs|버스
train|treɪn|기차
bike|baɪk|자전거 (문맥에 따라 오토바이)
ball|bɔːl|공
game|ɡeɪm|게임, 경기
music|ˈmjuːzɪk|음악
picture|ˈpɪktʃər|그림, 사진
toy|tɔɪ|장난감
box|bɑːks|상자
bag|bæɡ|가방, 봉투
cup|kʌp|컵, 잔
clock|klɑːk|시계 (벽시계·탁상시계 등)
park|pɑːrk|공원
city|ˈsɪti|도시
garden|ˈɡɑːrdən|정원
street|striːt|거리, 도로
aunt|ænt|이모, 고모, 숙모, 외숙모, 큰어머니
uncle|ˈʌŋkəl|삼촌, 외삼촌, 고모부, 이모부, 큰아버지
cousin|ˈkʌzən|사촌
baby|ˈbeɪbi|아기
child|tʃaɪld|아이
man|mæn|남자
woman|ˈwʊmən|여자
parent|ˈperənt|부모 중 한 사람
son|sʌn|아들
daughter|ˈdɔːtər|딸
shirt|ʃɝːt|셔츠
pants|pænts|바지
dress|dres|원피스
skirt|skɝːt|치마
coat|koʊt|코트
jacket|ˈdʒækɪt|재킷
shoe|ʃuː|신발
sock|sɑːk|양말
hat|hæt|모자
cap|kæp|챙이 있는 모자
scarf|skɑːrf|목도리, 스카프
glove|ɡlʌv|장갑
belt|belt|벨트, 허리띠
pocket|ˈpɑːkɪt|주머니
uniform|ˈjuːnəfɔːrm|교복, 제복
classroom|ˈklæsruːm|교실
desk|desk|책상
notebook|ˈnoʊtbʊk|공책
pencil|ˈpensəl|연필
pen|pen|펜
eraser|ɪˈreɪsər|지우개
ruler|ˈruːlər|자
paper|ˈpeɪpər|종이
lesson|ˈlesən|수업
homework|ˈhoʊmwɝːk|숙제
test|test|시험
subject|ˈsʌbdʒɪkt|과목
lunch|lʌntʃ|점심, 점심 식사
sandwich|ˈsændwɪtʃ|샌드위치
breakfast|ˈbrekfəst|아침 식사
dinner|ˈdɪnər|저녁 식사 (하루의 주된 식사)
snack|snæk|간식
fruit|fruːt|과일
banana|bəˈnænə|바나나
orange|ˈɔːrɪndʒ|오렌지
grape|ɡreɪp|포도
lemon|ˈlemən|레몬
peach|piːtʃ|복숭아
pear|per|배 (과일)
strawberry|ˈstrɔːberi|딸기
vegetable|ˈvedʒtəbəl|채소
potato|pəˈteɪtoʊ|감자
tomato|təˈmeɪtoʊ|토마토
carrot|ˈkærət|당근
onion|ˈʌnjən|양파
corn|kɔːrn|옥수수
bean|biːn|콩
cheese|tʃiːz|치즈
butter|ˈbʌtər|버터
soup|suːp|수프
salad|ˈsæləd|샐러드
cake|keɪk|케이크
cookie|ˈkʊki|쿠키
candy|ˈkændi|사탕, 단 과자 (미국식)
chocolate|ˈtʃɔːklət|초콜릿
juice|dʒuːs|주스
tea|tiː|차 (음료)
coffee|ˈkɔːfi|커피
sugar|ˈʃʊɡər|설탕
salt|sɔːlt|소금
meat|miːt|고기
chicken|ˈtʃɪkɪn|닭고기
rabbit|ˈræbɪt|토끼
mouse|maʊs|생쥐
duck|dʌk|오리
sheep|ʃiːp|양
cow|kaʊ|소 (특히 암소)
pig|pɪɡ|돼지
goat|ɡoʊt|염소
bear|ber|곰
lion|ˈlaɪən|사자
tiger|ˈtaɪɡər|호랑이
monkey|ˈmʌŋki|원숭이
elephant|ˈeləfənt|코끼리
frog|frɔːɡ|개구리
turtle|ˈtɝːtəl|거북이
snake|sneɪk|뱀
bee|biː|벌
butterfly|ˈbʌtərflaɪ|나비
kitchen|ˈkɪtʃən|부엌
bathroom|ˈbæθruːm|욕실, 화장실
`,
      verb: `
be|biː|이다, 있다; ~한 상태이다
have|hæv|가지다, 가지고 있다; 먹다, 경험하다
do|duː|하다, 수행하다
go|ɡoʊ|가다
come|kʌm|오다
see|siː|보다, 보이다; 만나다, 이해하다
look|lʊk|보다, 바라보다; ~해 보이다
like|laɪk|좋아하다
love|lʌv|사랑하다, 아주 좋아하다
want|wɑːnt|원하다, ~하고 싶다
eat|iːt|먹다
drink|drɪŋk|마시다
make|meɪk|만들다
play|pleɪ|놀다, 경기하다; 연주하다
read|riːd|읽다 (과거형·과거분사 read /red/)
write|raɪt|쓰다
run|rʌn|달리다
walk|wɔːk|걷다
talk|tɔːk|이야기하다, 대화하다
say|seɪ|말하다
listen|ˈlɪsən|귀 기울여 듣다 (listen to)
hear|hɪr|소리가 들리다, 듣다
help|help|돕다
open|ˈoʊpən|열다
close|kloʊz|닫다
give|ɡɪv|주다
take|teɪk|가져가다, 데려가다; 타다, (시간이) 걸리다
get|ɡet|얻다, 받다; 도착하다, ~해지다
know|noʊ|알다
think|θɪŋk|생각하다, ~라고 생각하다
learn|lɝːn|배우다
study|ˈstʌdi|공부하다
work|wɝːk|일하다
sleep|sliːp|자다
sit|sɪt|앉다
stand|stænd|서다
buy|baɪ|사다
find|faɪnd|찾다, 발견하다
live|lɪv|살다, 거주하다
call|kɔːl|부르다, 전화하다
cook|kʊk|요리하다
wash|wɑːʃ|씻다
brush|brʌʃ|솔로 닦다, 빗질하다
smile|smaɪl|미소 짓다
laugh|læf|웃다
cry|kraɪ|울다
dance|dæns|춤추다
sing|sɪŋ|노래하다
jump|dʒʌmp|뛰어오르다, 뛰어내리다
swim|swɪm|수영하다
fly|flaɪ|날다
catch|kætʃ|잡다, 붙잡다; (교통수단을) 타다
throw|θroʊ|던지다
kick|kɪk|차다
pull|pʊl|당기다
push|pʊʃ|밀다
cut|kʌt|자르다
paint|peɪnt|칠하다, 그림을 그리다
fix|fɪks|고치다, 수리하다; 정하다
bake|beɪk|오븐에 굽다
boil|bɔɪl|끓이다, 끓다
pick|pɪk|고르다, 따다
feed|fiːd|먹이를 주다, 먹이다
use|juːz|사용하다
ride|raɪd|타다
turn|tɝːn|돌다, 돌리다; ~해지다
stop|stɑːp|멈추다, 멈추게 하다
wave|weɪv|손을 흔들다
point|pɔɪnt|가리키다
touch|tʌtʃ|만지다
count|kaʊnt|세다
check|tʃek|확인하다
cross|krɔːs|건너다
rest|rest|쉬다
hurry|ˈhɝːi|서두르다
smell|smel|냄새를 맡다, 냄새가 나다
taste|teɪst|맛보다, ~한 맛이 나다
save|seɪv|구하다, 절약하다, 저축하다, 저장하다
drop|drɑːp|떨어뜨리다, 떨어지다
shout|ʃaʊt|외치다
`,
      adjective: `
good|ɡʊd|좋은
bad|bæd|나쁜, 좋지 않은
big|bɪɡ|큰; 중요한
small|smɔːl|작은, 적은
long|lɔːŋ|긴, 오래 걸리는
short|ʃɔːrt|짧은, 키가 작은
new|nuː|새로운, 새로 생긴
old|oʊld|오래된, 나이 든
young|jʌŋ|어린, 젊은
happy|ˈhæpi|행복한, 기쁜
sad|sæd|슬픈, 서운한
nice|naɪs|좋은, 기분 좋은, 친절한
kind|kaɪnd|친절한
funny|ˈfʌni|웃기는, 재미있는; 이상한
easy|ˈiːzi|쉬운
hard|hɑːrd|어려운, 단단한, 딱딱한
hot|hɑːt|더운, 뜨거운; 매운
cold|koʊld|추운, 차가운
warm|wɔːrm|따뜻한
cool|kuːl|시원한, 서늘한
fast|fæst|빠른
slow|sloʊ|느린
clean|kliːn|깨끗한
dirty|ˈdɝːti|더러운, 지저분한
beautiful|ˈbjuːtəfəl|아름다운
pretty|ˈprɪti|예쁜
strong|strɔːŋ|강한, 튼튼한
weak|wiːk|약한, 힘이 없는
hungry|ˈhʌŋɡri|배고픈
tired|ˈtaɪərd|피곤한, 지친
tall|tɔːl|키가 큰, (건물 등이) 높은
low|loʊ|낮은, 적은
large|lɑːrdʒ|큰
little|ˈlɪtəl|작은, 어린; 거의 없는
full|fʊl|가득 찬, 꽉 찬; 배부른
empty|ˈempti|빈, 비어 있는
sleepy|ˈsliːpi|졸린
sick|sɪk|몸이 아픈, 병든; 메스꺼운
ill|ɪl|몸이 아픈, 병든 (주로 서술형)
brave|breɪv|용감한
noisy|ˈnɔɪzi|시끄러운
dark|dɑːrk|어두운
light|laɪt|밝은
soft|sɔːft|부드러운, 푹신한
loud|laʊd|(소리가) 큰, 시끄러운
sweet|swiːt|달콤한, 단
sour|ˈsaʊər|신, 시큼한
salty|ˈsɔːlti|짠
spicy|ˈspaɪsi|매운
fresh|freʃ|신선한, 갓 만든
delicious|dɪˈlɪʃəs|맛있는
favorite|ˈfeɪvərɪt|가장 좋아하는
next|nekst|다음의
last|læst|마지막의, 지난
early|ˈɝːli|이른, 예정된 시간보다 빠른
late|leɪt|늦은, 지각한
right|raɪt|맞는, 옳은; 오른쪽의
wrong|rɔːŋ|틀린, 잘못된
messy|ˈmesi|어질러진, 지저분한
`
    },
    중등: {
      noun: `
animal|ˈænəməl|동물
country|ˈkʌntri|나라, 국가; 시골, 전원 (the country)
language|ˈlæŋɡwɪdʒ|언어; 말투, 표현 방식
world|wɝːld|세계, 세상; 특정 분야의 세계
people|ˈpiːpəl|사람들 (person의 일반적인 복수형); 민족
person|ˈpɝːsən|사람, 개인 (일반 복수형 people)
place|pleɪs|장소, 자리 (명사); 놓다, 주문하다 (동사)
problem|ˈprɑːbləm|문제, 어려움; 풀어야 할 문제
question|ˈkwestʃən|질문, 의문 (명사); 의문을 제기하다 (동사)
answer|ˈænsər|대답, 답, 해결책 (명사); 대답하다 (동사)
idea|aɪˈdiːə|생각, 아이디어, 의견; 대략적인 이해
story|ˈstɔːri|이야기, 사연; 기사; 건물의 층 (미국식)
word|wɝːd|단어, 말; 소식, 약속
letter|ˈletər|편지; 문자, 글자
number|ˈnʌmbər|숫자
example|ɪɡˈzæmpəl|예, 사례
reason|ˈriːzən|이유
result|rɪˈzʌlt|결과
change|tʃeɪndʒ|변화
minute|ˈmɪnɪt|분
hour|ˈaʊər|시간
week|wiːk|주
month|mʌnθ|달, 월
holiday|ˈhɑːlədeɪ|휴일
weather|ˈweðər|날씨
season|ˈsiːzən|계절
spring|sprɪŋ|봄
summer|ˈsʌmər|여름
autumn|ˈɔːtəm|가을
winter|ˈwɪntər|겨울
river|ˈrɪvər|강
mountain|ˈmaʊntən|산
beach|biːtʃ|해변
forest|ˈfɔːrɪst|숲
island|ˈaɪlənd|섬
ocean|ˈoʊʃən|대양
earth|ɝːθ|지구
plant|plænt|식물
health|helθ|건강
hospital|ˈhɑːspɪtəl|병원
doctor|ˈdɑːktər|의사
medicine|ˈmedəsən|약
computer|kəmˈpjuːtər|컴퓨터
internet|ˈɪntərnet|인터넷
email|ˈiːmeɪl|이메일
phone|foʊn|전화기
office|ˈɔːfɪs|사무실
store|stɔːr|가게
market|ˈmɑːrkɪt|시장
money|ˈmʌni|돈
price|praɪs|가격
job|dʒɑːb|직업, 일
vacation|veɪˈkeɪʃən|휴가
festival|ˈfestəvəl|축제
museum|mjuˈziːəm|박물관
library|ˈlaɪbreri|도서관
science|ˈsaɪəns|과학
history|ˈhɪstəri|역사
art|ɑːrt|예술
energy|ˈenərdʒi|에너지
accident|ˈæksədənt|사고
activity|ækˈtɪvəti|활동
actor|ˈæktər|배우
address|ˈædres|주소
advertisement|ˌædvərˈtaɪzmənt|광고
advice|ədˈvaɪs|조언
airport|ˈerˌpɔːrt|공항
album|ˈælbəm|앨범
author|ˈɔːθər|작가
background|ˈbækɡraʊnd|배경
building|ˈbɪldɪŋ|건물
business|ˈbɪznəs|사업
capital|ˈkæpɪtəl|수도, 자본
career|kəˈrɪr|직업, 경력
century|ˈsentʃəri|세기
character|ˈkærəktər|성격, 등장인물
college|ˈkɑːlɪdʒ|대학
concert|ˈkɑːnsərt|음악회
customer|ˈkʌstəmər|손님, 고객
deadline|ˈdedlaɪn|마감일
department|dɪˈpɑːrtmənt|부서
direction|dəˈrekʃən|방향
discussion|dɪˈskʌʃən|토론
distance|ˈdɪstəns|거리
driver|ˈdraɪvər|운전자
entrance|ˈentrəns|입구
event|ɪˈvent|행사
exercise|ˈeksərsaɪz|운동, 연습
factory|ˈfæktəri|공장
flight|flaɪt|비행
guest|ɡest|손님
guide|ɡaɪd|안내자, 안내서
habit|ˈhæbɪt|습관
information|ˌɪnfərˈmeɪʃən|정보
machine|məˈʃiːn|기계
meal|miːl|식사
neighbor|ˈneɪbər|이웃
news|nuːz|뉴스
novel|ˈnɑːvəl|소설
passenger|ˈpæsəndʒər|승객
permission|pərˈmɪʃən|허락
postcard|ˈpoʊstkɑːrd|엽서
product|ˈprɑːdʌkt|제품
program|ˈproʊɡræm|프로그램
project|ˈprɑːdʒekt|과제, 프로젝트
report|rɪˈpɔːrt|보고서
skill|skɪl|기술, 능력
sport|spɔːrt|운동, 스포츠
traffic|ˈtræfɪk|교통
village|ˈvɪlɪdʒ|마을
website|ˈwebsaɪt|웹사이트
invention|ɪnˈvenʃən|발명품
journey|ˈdʒɝːni|여정
map|mæp|지도
appointment|əˈpɔɪntmənt|약속
atmosphere|ˈætməsfɪr|분위기
basket|ˈbæskɪt|바구니
bicycle|ˈbaɪsɪkəl|자전거
bridge|brɪdʒ|다리
custom|ˈkʌstəm|관습
`,
      verb: `
ask|æsk|묻다
begin|bɪˈɡɪn|시작하다
believe|bɪˈliːv|믿다
bring|brɪŋ|가져오다
build|bɪld|짓다, 만들다
carry|ˈkæri|나르다
choose|tʃuːz|선택하다
climb|klaɪm|오르다
decide|dɪˈsaɪd|결정하다
draw|drɔː|그리다
drive|draɪv|운전하다
enjoy|ɪnˈdʒɔɪ|즐기다
explain|ɪkˈspleɪn|설명하다
feel|fiːl|느끼다
finish|ˈfɪnɪʃ|끝내다
follow|ˈfɑːloʊ|따라가다
forget|fərˈɡet|잊다
grow|ɡroʊ|자라다, 기르다
hope|hoʊp|바라다
invite|ɪnˈvaɪt|초대하다
join|dʒɔɪn|가입하다, 함께하다
keep|kiːp|유지하다, 간직하다
leave|liːv|떠나다
meet|miːt|만나다
move|muːv|움직이다, 이사하다
need|niːd|필요하다
order|ˈɔːrdər|주문하다
pass|pæs|지나가다, 통과하다
practice|ˈpræktɪs|연습하다
remember|rɪˈmembər|기억하다
send|send|보내다
show|ʃoʊ|보여 주다
spend|spend|쓰다, 보내다
start|stɑːrt|시작하다
teach|tiːtʃ|가르치다
travel|ˈtrævəl|여행하다
try|traɪ|시도하다
understand|ˌʌndərˈstænd|이해하다
visit|ˈvɪzɪt|방문하다
wait|weɪt|기다리다
wear|wer|입다, 착용하다
win|wɪn|이기다
wish|wɪʃ|바라다, 소원하다
borrow|ˈbɑːroʊ|빌리다
return|rɪˈtɝːn|돌려주다, 돌아오다
share|ʃer|나누다, 공유하다
add|æd|더하다
advise|ədˈvaɪz|조언하다
announce|əˈnaʊns|발표하다
apologize|əˈpɑːlədʒaɪz|사과하다
apply|əˈplaɪ|신청하다, 적용하다
behave|bɪˈheɪv|행동하다
complain|kəmˈpleɪn|불평하다
complete|kəmˈpliːt|완료하다
continue|kənˈtɪnjuː|계속하다
control|kənˈtroʊl|통제하다
divide|dɪˈvaɪd|나누다
enter|ˈentər|들어가다
escape|ɪˈskeɪp|탈출하다
expect|ɪkˈspekt|기대하다
fail|feɪl|실패하다
fill|fɪl|채우다
guess|ɡes|추측하다
happen|ˈhæpən|일어나다
introduce|ˌɪntrəˈduːs|소개하다
miss|mɪs|놓치다, 그리워하다
prepare|prɪˈper|준비하다
promise|ˈprɑːmɪs|약속하다
reach|riːtʃ|도달하다
receive|rɪˈsiːv|받다
refuse|rɪˈfjuːz|거절하다
repeat|rɪˈpiːt|반복하다
reply|rɪˈplaɪ|대답하다
search|sɝːtʃ|찾다, 검색하다
seem|siːm|~인 것 같다
thank|θæŋk|감사하다
translate|trænsˈleɪt|번역하다
waste|weɪst|낭비하다
wonder|ˈwʌndər|궁금해하다
belong|bɪˈlɔːŋ|속하다
collect|kəˈlekt|모으다
deliver|dɪˈlɪvər|배달하다
handle|ˈhændəl|다루다
lead|liːd|이끌다
print|prɪnt|인쇄하다
raise|reɪz|올리다, 기르다
pack|pæk|짐을 싸다
remind|rɪˈmaɪnd|상기시키다
fold|foʊld|접다
calculate|ˈkælkjəleɪt|계산하다
celebrate|ˈseləbreɪt|축하하다
cancel|ˈkænsəl|취소하다
decorate|ˈdekəreɪt|장식하다
disagree|ˌdɪsəˈɡriː|동의하지 않다
download|ˌdaʊnˈloʊd|내려받다
`,
      adjective: `
afraid|əˈfreɪd|두려워하는
angry|ˈæŋɡri|화난
bright|braɪt|밝은, 똑똑한
careful|ˈkerfəl|조심하는
careless|ˈkerləs|부주의한
comfortable|ˈkʌmftərbəl|편안한
dangerous|ˈdeɪndʒərəs|위험한
different|ˈdɪfərənt|다른
difficult|ˈdɪfəkəlt|어려운
excited|ɪkˈsaɪtɪd|신이 난
famous|ˈfeɪməs|유명한
friendly|ˈfrendli|친절한
healthy|ˈhelθi|건강한
important|ɪmˈpɔːrtənt|중요한
interesting|ˈɪntrəstɪŋ|흥미로운
popular|ˈpɑːpjələr|인기 있는
quiet|ˈkwaɪət|조용한
ready|ˈredi|준비된
rich|rɪtʃ|부유한
safe|seɪf|안전한
same|seɪm|같은
special|ˈspeʃəl|특별한
surprised|sərˈpraɪzd|놀란
surprising|sərˈpraɪzɪŋ|놀라운
useful|ˈjuːsfəl|유용한
usual|ˈjuːʒuəl|평소의
wonderful|ˈwʌndərfəl|멋진
worried|ˈwɝːid|걱정하는
local|ˈloʊkəl|지역의
necessary|ˈnesəseri|필요한
possible|ˈpɑːsəbəl|가능한
simple|ˈsɪmpəl|간단한
terrible|ˈterəbəl|끔찍한
thirsty|ˈθɝːsti|목마른
absent|ˈæbsənt|결석한
active|ˈæktɪv|활동적인
alive|əˈlaɪv|살아 있는
alone|əˈloʊn|혼자 있는
amazing|əˈmeɪzɪŋ|놀라운
awful|ˈɔːfəl|끔찍한
blind|blaɪnd|눈이 먼
bored|bɔːrd|지루해하는
boring|ˈbɔːrɪŋ|지루한
cheerful|ˈtʃɪrfəl|쾌활한
clear|klɪr|분명한, 맑은
clever|ˈklevər|영리한
cloudy|ˈklaʊdi|흐린
dead|ded|죽은
deep|diːp|깊은
gentle|ˈdʒentəl|상냥한
glad|ɡlæd|기쁜
gray|ɡreɪ|회색의
green|ɡriːn|초록색의
helpful|ˈhelpfəl|도움이 되는
honest|ˈɑːnɪst|정직한
huge|hjuːdʒ|거대한
independent|ˌɪndɪˈpendənt|독립적인
lovely|ˈlʌvli|사랑스러운
mad|mæd|화난
narrow|ˈnæroʊ|좁은
nervous|ˈnɝːvəs|긴장한
pleased|pliːzd|기쁜, 만족한
proud|praʊd|자랑스러워하는
rainy|ˈreɪni|비가 오는
real|riːl|진짜의
responsible|rɪˈspɑːnsəbəl|책임감 있는
round|raʊnd|둥근
silent|ˈsaɪlənt|조용한
smooth|smuːð|매끄러운
social|ˈsoʊʃəl|사회적인
sorry|ˈsɑːri|미안한
straight|streɪt|곧은
sure|ʃʊr|확신하는
tiny|ˈtaɪni|아주 작은
upset|ʌpˈset|속상한
wet|wet|젖은
wise|waɪz|현명한
yellow|ˈjeloʊ|노란색의
curious|ˈkjʊriəs|궁금해하는
foreign|ˈfɔːrən|외국의
pleasant|ˈplezənt|기분 좋은
strange|streɪndʒ|이상한
shy|ʃaɪ|수줍은
wild|waɪld|야생의
minor|ˈmaɪnər|작은, 중요하지 않은
`,
    },
    고등: {
      noun: `
ability|əˈbɪləti|능력
advantage|ədˈvæntɪdʒ|장점
attention|əˈtenʃən|주의, 관심
behavior|bɪˈheɪvjər|행동
challenge|ˈtʃælɪndʒ|도전
choice|tʃɔɪs|선택
community|kəˈmjuːnəti|공동체
condition|kənˈdɪʃən|상태, 조건
culture|ˈkʌltʃər|문화
decision|dɪˈsɪʒən|결정
development|dɪˈveləpmənt|발달, 발전
education|ˌedʒəˈkeɪʃən|교육
effect|ɪˈfekt|영향, 결과
environment|ɪnˈvaɪrənmənt|환경
experience|ɪkˈspɪriəns|경험
fact|fækt|사실
freedom|ˈfriːdəm|자유
government|ˈɡʌvərnmənt|정부
knowledge|ˈnɑːlɪdʒ|지식
memory|ˈmeməri|기억
opportunity|ˌɑːpərˈtuːnəti|기회
opinion|əˈpɪnjən|의견
population|ˌpɑːpjəˈleɪʃən|인구
purpose|ˈpɝːpəs|목적
quality|ˈkwɑːləti|질, 품질
relationship|rɪˈleɪʃənʃɪp|관계
research|rɪˈsɝːtʃ|연구
responsibility|rɪˌspɑːnsəˈbɪləti|책임
society|səˈsaɪəti|사회
technology|tekˈnɑːlədʒi|기술
tradition|trəˈdɪʃən|전통
value|ˈvæljuː|가치
violence|ˈvaɪələns|폭력
wildlife|ˈwaɪldlaɪf|야생 동물
resource|ˈriːsɔːrs|자원
economy|ɪˈkɑːnəmi|경제
industry|ˈɪndəstri|산업
material|məˈtɪriəl|재료
method|ˈmeθəd|방법
opposite|ˈɑːpəzɪt|반대
achievement|əˈtʃiːvmənt|성취
argument|ˈɑːrɡjumənt|논쟁, 주장
communication|kəˌmjuːnəˈkeɪʃən|의사소통
competition|ˌkɑːmpəˈtɪʃən|경쟁
consequence|ˈkɑːnsəkwens|결과
solution|səˈluːʃən|해결책
standard|ˈstændərd|기준
treatment|ˈtriːtmənt|치료, 대우
wealth|welθ|부
feature|ˈfiːtʃər|특징
agriculture|ˈæɡrɪkʌltʃər|농업
analysis|əˈnæləsɪs|분석
approach|əˈproʊtʃ|접근, 접근법
area|ˈeriə|지역, 분야
aspect|ˈæspekt|측면
authority|əˈθɔːrəti|권한, 당국
category|ˈkætəɡɔːri|범주
climate|ˈklaɪmət|기후
conflict|ˈkɑːnflɪkt|갈등
context|ˈkɑːntekst|맥락
contract|ˈkɑːntrækt|계약
contribution|ˌkɑːntrɪˈbjuːʃən|기여
debate|dɪˈbeɪt|토론
demand|dɪˈmænd|요구, 수요
design|dɪˈzaɪn|설계, 디자인
detail|ˈdiːteɪl|세부 사항
diversity|daɪˈvɝːsəti|다양성
document|ˈdɑːkjumənt|문서
drama|ˈdrɑːmə|극, 드라마
duty|ˈduːti|의무
effort|ˈefərt|노력
element|ˈeləmənt|요소
evidence|ˈevədəns|증거
exchange|ɪksˈtʃeɪndʒ|교환
expense|ɪkˈspens|비용
expert|ˈekspɝːt|전문가
factor|ˈfæktər|요인
failure|ˈfeɪljər|실패
fashion|ˈfæʃən|유행, 패션
finance|ˈfaɪnæns|재정
focus|ˈfoʊkəs|초점
foundation|faʊnˈdeɪʃən|기초, 재단
function|ˈfʌŋkʃən|기능
goal|ɡoʊl|목표
growth|ɡroʊθ|성장
impact|ˈɪmpækt|영향
importance|ɪmˈpɔːrtəns|중요성
impression|ɪmˈpreʃən|인상
independence|ˌɪndɪˈpendəns|독립
issue|ˈɪʃuː|문제, 쟁점
item|ˈaɪtəm|항목
limit|ˈlɪmɪt|한계
majority|məˈdʒɔːrəti|대다수
management|ˈmænɪdʒmənt|관리
mission|ˈmɪʃən|임무
mistake|mɪˈsteɪk|실수
movement|ˈmuːvmənt|움직임, 운동
nature|ˈneɪtʃər|자연, 본성
object|ˈɑːbdʒekt|물체, 대상
occasion|əˈkeɪʒən|경우, 행사
policy|ˈpɑːləsi|정책
principle|ˈprɪnsəpəl|원칙
process|ˈprɑːses|과정
progress|ˈprɑːɡres|진전, 발전
property|ˈprɑːpərti|재산, 특성
range|reɪndʒ|범위
region|ˈriːdʒən|지역
regulation|ˌreɡjuˈleɪʃən|규정
security|sɪˈkjʊrəti|안전, 보안
source|sɔːrs|출처, 근원
structure|ˈstrʌktʃər|구조
survey|ˈsɝːveɪ|설문 조사
task|tæsk|과제
theory|ˈθɪri|이론
threat|θret|위협
topic|ˈtɑːpɪk|주제
view|vjuː|견해, 관점
award|əˈwɔːrd|상
belief|bɪˈliːf|믿음
benefit|ˈbenəfɪt|이점, 혜택
`,
      verb: `
achieve|əˈtʃiːv|성취하다
affect|əˈfekt|영향을 주다
allow|əˈlaʊ|허락하다
appear|əˈpɪr|나타나다
avoid|əˈvɔɪd|피하다
cause|kɔːz|초래하다
compare|kəmˈper|비교하다
consider|kənˈsɪdər|고려하다
create|kriˈeɪt|창조하다
describe|dɪˈskraɪb|묘사하다
develop|dɪˈveləp|발전시키다
discover|dɪˈskʌvər|발견하다
encourage|ɪnˈkɝːɪdʒ|격려하다
establish|ɪˈstæblɪʃ|설립하다
exist|ɪɡˈzɪst|존재하다
improve|ɪmˈpruːv|향상시키다
include|ɪnˈkluːd|포함하다
increase|ɪnˈkriːs|증가하다
influence|ˈɪnfluəns|영향을 미치다
involve|ɪnˈvɑːlv|포함하다, 관련시키다
manage|ˈmænɪdʒ|관리하다
offer|ˈɔːfər|제공하다
produce|prəˈduːs|생산하다
protect|prəˈtekt|보호하다
provide|prəˈvaɪd|제공하다
realize|ˈriːəlaɪz|깨닫다
reduce|rɪˈduːs|줄이다
remain|rɪˈmeɪn|남아 있다
require|rɪˈkwaɪər|요구하다
respond|rɪˈspɑːnd|응답하다
solve|sɑːlv|해결하다
support|səˈpɔːrt|지지하다
suggest|səˈdʒest|제안하다
suppose|səˈpoʊz|가정하다
survive|sərˈvaɪv|살아남다
accept|əkˈsept|받아들이다
argue|ˈɑːrɡjuː|논쟁하다
attend|əˈtend|참석하다
communicate|kəˈmjuːnəkeɪt|의사소통하다
contribute|kənˈtrɪbjuːt|기여하다
analyze|ˈænəlaɪz|분석하다
assess|əˈses|평가하다
assume|əˈsuːm|가정하다
claim|kleɪm|주장하다
clarify|ˈklerəfaɪ|명확하게 하다
conduct|kənˈdʌkt|수행하다
confirm|kənˈfɝːm|확인하다
connect|kəˈnekt|연결하다
consist|kənˈsɪst|이루어져 있다
convince|kənˈvɪns|확신시키다
demonstrate|ˈdemənstreɪt|입증하다
determine|dɪˈtɝːmɪn|결정하다
distinguish|dɪˈstɪŋɡwɪʃ|구별하다
distribute|dɪˈstrɪbjuːt|분배하다
emphasize|ˈemfəsaɪz|강조하다
enable|ɪˈneɪbəl|가능하게 하다
ensure|ɪnˈʃʊr|보장하다
evaluate|ɪˈvæljueɪt|평가하다
examine|ɪɡˈzæmɪn|조사하다
expand|ɪkˈspænd|확장하다
explore|ɪkˈsplɔːr|탐구하다
express|ɪkˈspres|표현하다
extend|ɪkˈstend|늘리다, 연장하다
gain|ɡeɪn|얻다
identify|aɪˈdentəfaɪ|확인하다, 식별하다
indicate|ˈɪndəkeɪt|나타내다
interpret|ɪnˈtɝːprɪt|해석하다
maintain|meɪnˈteɪn|유지하다
obtain|əbˈteɪn|얻다
perform|pərˈfɔːrm|수행하다
persuade|pərˈsweɪd|설득하다
prevent|prɪˈvent|막다, 예방하다
publish|ˈpʌblɪʃ|출판하다
recognize|ˈrekəɡnaɪz|알아보다, 인정하다
recommend|ˌrekəˈmend|추천하다
reflect|rɪˈflekt|반영하다, 숙고하다
reject|rɪˈdʒekt|거절하다
release|rɪˈliːs|발표하다, 풀어 주다
represent|ˌreprɪˈzent|나타내다, 대표하다
reveal|rɪˈviːl|드러내다
select|sɪˈlekt|선택하다
separate|ˈsepəreɪt|분리하다
strengthen|ˈstreŋθən|강화하다
struggle|ˈstrʌɡəl|애쓰다, 고군분투하다
target|ˈtɑːrɡɪt|목표로 삼다
transform|trænsˈfɔːrm|변화시키다
vary|ˈveri|달라지다
advance|ədˈvæns|진전시키다
attract|əˈtrækt|끌어들이다
combine|kəmˈbaɪn|결합하다
depend|dɪˈpend|의존하다
estimate|ˈestəmeɪt|추정하다
generate|ˈdʒenəreɪt|생성하다
ignore|ɪɡˈnɔːr|무시하다
imply|ɪmˈplaɪ|암시하다
occur|əˈkɝːr|발생하다
participate|pɑːrˈtɪsəpeɪt|참여하다
pursue|pərˈsuː|추구하다
recover|rɪˈkʌvər|회복하다
refer|rɪˈfɝːr|언급하다, 참고하다
relate|rɪˈleɪt|관련시키다
replace|rɪˈpleɪs|대체하다
request|rɪˈkwest|요청하다
retain|rɪˈteɪn|유지하다, 보유하다
`,
      adjective: `
aware|əˈwer|알고 있는
basic|ˈbeɪsɪk|기본적인
certain|ˈsɝːtən|확실한
common|ˈkɑːmən|흔한, 공통의
complex|kəmˈpleks|복잡한
confident|ˈkɑːnfədənt|자신 있는
creative|kriˈeɪtɪv|창의적인
current|ˈkɝːənt|현재의
effective|ɪˈfektɪv|효과적인
essential|ɪˈsenʃəl|필수적인
excellent|ˈeksələnt|훌륭한
global|ˈɡloʊbəl|세계적인
individual|ˌɪndəˈvɪdʒuəl|개인의
likely|ˈlaɪkli|가능성이 큰
major|ˈmeɪdʒər|주요한
modern|ˈmɑːdərn|현대의
natural|ˈnætʃərəl|자연의
ordinary|ˈɔːrdəneri|평범한
personal|ˈpɝːsənəl|개인적인
physical|ˈfɪzɪkəl|신체의, 물리적인
positive|ˈpɑːzətɪv|긍정적인
practical|ˈpræktɪkəl|실용적인
private|ˈpraɪvət|사적인
recent|ˈriːsənt|최근의
serious|ˈsɪriəs|심각한, 진지한
similar|ˈsɪmələr|비슷한
specific|spəˈsɪfɪk|구체적인
successful|səkˈsesfəl|성공한
traditional|trəˈdɪʃənəl|전통적인
valuable|ˈvæljuəbəl|가치 있는
accurate|ˈækjərət|정확한
additional|əˈdɪʃənəl|추가의
appropriate|əˈproʊpriət|적절한
beneficial|ˌbenəˈfɪʃəl|유익한
broad|brɔːd|넓은
capable|ˈkeɪpəbəl|유능한, 할 수 있는
chief|tʃiːf|주요한
civil|ˈsɪvəl|시민의
commercial|kəˈmɝːʃəl|상업의
competitive|kəmˈpetətɪv|경쟁력 있는
considerable|kənˈsɪdərəbəl|상당한
constant|ˈkɑːnstənt|끊임없는
cultural|ˈkʌltʃərəl|문화의
deliberate|dɪˈlɪbərət|의도적인
dependent|dɪˈpendənt|의존하는
direct|dəˈrekt|직접적인
distinct|dɪˈstɪŋkt|뚜렷이 다른
domestic|dəˈmestɪk|국내의, 가정의
dramatic|drəˈmætɪk|극적인
educational|ˌedʒəˈkeɪʃənəl|교육의
efficient|ɪˈfɪʃənt|효율적인
enormous|ɪˈnɔːrməs|거대한
financial|faɪˈnænʃəl|재정의
former|ˈfɔːrmər|이전의
formal|ˈfɔːrməl|공식적인
frequent|ˈfriːkwənt|빈번한
fundamental|ˌfʌndəˈmentəl|기본적인
initial|ɪˈnɪʃəl|초기의
limited|ˈlɪmɪtɪd|제한된
overall|ˌoʊvərˈɔːl|전반적인
particular|pərˈtɪkjələr|특정한
political|pəˈlɪtɪkəl|정치의
professional|prəˈfeʃənəl|전문적인
proper|ˈprɑːpər|적절한
relevant|ˈreləvənt|관련 있는
reliable|rɪˈlaɪəbəl|믿을 만한
remarkable|rɪˈmɑːrkəbəl|주목할 만한
significant|sɪɡˈnɪfɪkənt|중요한
slight|slaɪt|약간의
sufficient|səˈfɪʃənt|충분한
technical|ˈteknɪkəl|기술적인
temporary|ˈtempəreri|일시적인
theoretical|ˌθiːəˈretɪkəl|이론적인
unique|juˈniːk|독특한
urban|ˈɝːbən|도시의
widespread|ˈwaɪdspred|널리 퍼진
`,
    }
  };

  const nounExamples = {
    apple: "I eat an apple after school.",
    book: "I read a book before bed.",
    boy: "The boy is playing soccer.",
    girl: "The girl has a new bag.",
    school: "My school is near my house.",
    teacher: "My teacher is very kind.",
    student: "The student asks a good question.",
    friend: "I play with my friend after school.",
    family: "My family eats dinner together.",
    mother: "My mother makes breakfast for us.",
    father: "My father drives me to school.",
    sister: "My sister likes listening to music.",
    brother: "My brother plays basketball after school.",
    house: "Our house has a small garden.",
    room: "I clean my room every Saturday.",
    door: "Please close the door.",
    window: "Please open the window.",
    table: "The book is on the table.",
    chair: "Please sit on this chair.",
    bed: "I go to bed at nine.",
    water: "I drink water after I exercise.",
    milk: "She drinks milk every morning.",
    bread: "I eat bread for breakfast.",
    rice: "We eat rice with dinner.",
    egg: "I had an egg for breakfast.",
    food: "The food smells delicious.",
    cat: "The cat is sleeping on the sofa.",
    dog: "My dog likes to run in the park.",
    bird: "A bird is singing in the tree.",
    fish: "We saw a fish in the river.",
    horse: "The horse runs across the field.",
    tree: "A bird is sitting in the tree.",
    flower: "This flower smells sweet.",
    sun: "The sun is bright today.",
    moon: "The moon looks beautiful tonight.",
    star: "I can see a star in the sky.",
    sky: "The sky is clear today.",
    rain: "The rain stopped this morning.",
    snow: "The snow covered the ground.",
    wind: "The wind is strong today.",
    day: "I had a good day at school.",
    night: "I read a book at night.",
    morning: "I take a walk every morning.",
    time: "What time does the movie start?",
    year: "I will study hard this year.",
    name: "What is your name?",
    hand: "Please raise your hand.",
    head: "My head hurts.",
    eye: "She has blue eyes.",
    face: "He washed his face with warm water.",
    foot: "My foot hurts after the long walk.",
    mouth: "Please open your mouth.",
    leg: "He hurt his leg while running.",
    car: "My family travels by car.",
    bus: "I take the bus to school.",
    train: "The train arrives at noon.",
    bike: "I ride my bike to the park.",
    ball: "The boy kicked the ball.",
    game: "We played a fun game together.",
    music: "I listen to music on the bus.",
    picture: "I took a picture of the flowers.",
    toy: "The child put the toy away.",
    box: "Put the books in the box.",
    bag: "My school bag is heavy.",
    cup: "The cup is full of water.",
    clock: "The clock says ten o'clock.",
    park: "We play soccer in the park.",
    city: "New York is a large city.",
    garden: "We grow vegetables in our garden.",
    street: "Look both ways before crossing the street."
  };
  const examples = {
    noun: function (word, index, level) {
      if (nounExamples[word]) return nounExamples[word];
      const templates = level === "초등" ? [
        "Can you spot the " + word + " near the path while we walk to school?",
        "I found the " + word + " in our book and showed it to my family.",
        "Let's learn about the " + word + " and draw what we discover.",
        "We talked about the " + word + " after we saw it on our class trip.",
        "Tell me about the " + word + " you noticed during the science activity.",
        "I read about the " + word + " in class, then shared one new fact.",
        "Have you seen the " + word + " in a story or in real life?",
        "Can you find the " + word + " in this picture and explain where it is?"
      ] : level === "중등" ? [
        "We learned about the " + word + " in class and compared it with examples from everyday life.",
        "She found new facts about the " + word + " and used them in her science report.",
        "They discussed the " + word + " after school because it appeared in their reading assignment.",
        "He wrote a short report about the " + word + " and explained why it matters.",
        "Our class shared ideas about the " + word + " before choosing a topic for the project.",
        "We saw the " + word + " during our trip and recorded what made it unusual.",
        "Can you explain the " + word + " and give an example that makes its meaning clear?",
        "The book gives an example of the " + word + " in a chapter about daily life."
      ] : [
        "Researchers examined the role of the " + word + " in society and compared evidence from several communities.",
        "The report considers the impact of the " + word + " on daily life, including changes that are easy to overlook.",
        "Her essay compares the " + word + " with a related idea to show where their effects differ.",
        "The article presents a new perspective on the " + word + " by placing recent findings in historical context.",
        "We discussed how the " + word + " affects our community and which groups experience the greatest change.",
        "His research explores the history of the " + word + " and explains why its meaning shifted over time.",
        "The speaker explained why the " + word + " remains important despite changes in technology and public opinion.",
        "Understanding the " + word + " requires careful attention to context, evidence, and the assumptions behind each claim."
      ];
      return templates[index % templates.length];
    },
    verb: function (word, index, level) {
      const commonExamples = {
        be: "I want to be a good student.",
        have: "I have enough time.",
        do: "I do my homework after school.",
        see: "I see my friends every day.",
        like: "I like reading books.",
        love: "I love my family.",
        want: "I want to learn English.",
        know: "I know the answer."
      };
      if (commonExamples[word]) return commonExamples[word];
      const templates = [
        "During today's lesson, I learned how the verb '" + word + "' works in a complete sentence.",
        "We practiced the verb '" + word + "' in pairs, then wrote examples that showed its meaning.",
        "Can you use the verb '" + word + "' naturally when you explain what happened yesterday?",
        "Please write a sentence with '" + word + "' and add enough detail to make the action clear.",
        "She checked a dictionary to see how '" + word + "' changes meaning in different contexts.",
        "They are learning how to use '" + word + "' correctly in both questions and answers.",
        "Try using '" + word + "' in your answer, then explain why it fits the situation.",
        "Do you know what '" + word + "' means and how it changes the meaning of a sentence?"
      ];
      return templates[index % templates.length];
    },
    adjective: function (word, index, level) {
      const templates = level === "초등" ? [
        "We learned the adjective '" + word + "' today and used it to describe a picture.",
        "Can you say what '" + word + "' means and point to something it could describe?",
        "Use '" + word + "' in a sentence that tells us more about a person or place.",
        "She wrote '" + word + "' down beside a picture that helped her remember it.",
        "Let's practice '" + word + "' by describing what we saw on our walk.",
        "He chose '" + word + "' for his story because it helped readers picture the scene.",
        "Try '" + word + "' in this sentence and check that it describes the right thing.",
        "Do you know '" + word + "'? Tell me what it describes in your own words."
      ] : level === "중등" ? [
        "We used '" + word + "' in our class story and checked that it matched the scene.",
        "Can you explain what '" + word + "' means and choose a noun it can describe?",
        "She chose '" + word + "' to describe the scene more precisely for her readers.",
        "The word '" + word + "' appears in the passage, where it changes how we imagine the setting.",
        "He compared '" + word + "' with another adjective to notice the difference in tone.",
        "Try using '" + word + "' in your own sentence and make its meaning clear from context.",
        "Our teacher asked us to define '" + word + "' and support the definition with an example.",
        "They discussed how to use '" + word + "' without changing the meaning of the paragraph."
      ] : [
        "The author uses '" + word + "' to shape the reader's impression before revealing the character's decision.",
        "This adjective helps explain the character's changing mood as the situation becomes more difficult.",
        "The passage uses '" + word + "' to create a clear image that supports the central idea.",
        "Compare '" + word + "' with a more precise description and explain what each choice emphasizes.",
        "The writer chose '" + word + "' to strengthen the argument without making the claim sound exaggerated.",
        "Context can change how readers understand '" + word + "', especially when the surrounding details are ambiguous.",
        "The article uses '" + word + "' in a specific context to distinguish two ideas that seem similar.",
        "Explain why '" + word + "' is effective in this sentence and how a different adjective would change its tone."
      ];
      return templates[index % templates.length];
    }
  };

  const nounExampleTranslations = {
    apple: "방과 후에 사과를 먹습니다.",
    book: "잠자리에 들기 전에 책을 읽습니다.",
    boy: "그 소년은 축구를 하고 있습니다.",
    girl: "그 소녀는 새 가방을 가지고 있습니다.",
    school: "우리 학교는 집 근처에 있습니다.",
    teacher: "우리 선생님은 매우 친절하십니다.",
    student: "그 학생은 좋은 질문을 합니다.",
    friend: "방과 후에 친구와 놀아요.",
    family: "우리 가족은 함께 저녁을 먹습니다.",
    mother: "어머니는 우리를 위해 아침을 만들어 주십니다.",
    father: "아버지는 차로 저를 학교에 데려다주십니다.",
    sister: "여동생은 음악 듣는 것을 좋아합니다.",
    brother: "남자 형제는 방과 후에 농구를 합니다.",
    house: "우리 집에는 작은 정원이 있습니다.",
    room: "매주 토요일에 제 방을 청소합니다.",
    door: "문을 닫아 주세요.",
    window: "창문을 열어 주세요.",
    table: "책은 탁자 위에 있습니다.",
    chair: "이 의자에 앉으세요.",
    bed: "아홉 시에 잠자리에 듭니다.",
    water: "운동한 뒤에 물을 마십니다.",
    milk: "그녀는 매일 아침 우유를 마십니다.",
    bread: "아침 식사로 빵을 먹습니다.",
    rice: "저녁 식사에 밥을 먹습니다.",
    egg: "아침으로 달걀을 먹었습니다.",
    food: "음식에서 맛있는 냄새가 납니다.",
    cat: "고양이가 소파에서 자고 있습니다.",
    dog: "우리 강아지는 공원에서 뛰는 것을 좋아합니다.",
    bird: "새 한 마리가 나무에서 노래하고 있습니다.",
    fish: "강에서 물고기 한 마리를 보았습니다.",
    horse: "말이 들판을 가로질러 달립니다.",
    tree: "새 한 마리가 나무에 앉아 있습니다.",
    flower: "이 꽃은 향기가 달콤합니다.",
    sun: "오늘은 해가 밝게 빛납니다.",
    moon: "오늘 밤 달이 아름다워 보입니다.",
    star: "하늘에서 별 하나가 보입니다.",
    sky: "오늘 하늘은 맑습니다.",
    rain: "오늘 아침에 비가 그쳤습니다.",
    snow: "눈이 땅을 덮었습니다.",
    wind: "오늘은 바람이 강하게 붑니다.",
    day: "학교에서 즐거운 하루를 보냈습니다.",
    night: "밤에 책을 읽습니다.",
    morning: "매일 아침 산책합니다.",
    time: "영화는 몇 시에 시작하나요?",
    year: "올해는 열심히 공부할 거예요.",
    name: "이름이 무엇인가요?",
    hand: "손을 들어 주세요.",
    head: "머리가 아픕니다.",
    eye: "그녀는 파란 눈을 가지고 있습니다.",
    face: "그는 따뜻한 물로 얼굴을 씻었습니다.",
    foot: "오래 걸은 뒤 발이 아픕니다.",
    mouth: "입을 벌려 주세요.",
    leg: "그는 달리다가 다리를 다쳤습니다.",
    car: "우리 가족은 자동차로 여행합니다.",
    bus: "버스를 타고 학교에 갑니다.",
    train: "기차는 정오에 도착합니다.",
    bike: "자전거를 타고 공원에 갑니다.",
    ball: "그 소년은 공을 찼습니다.",
    game: "우리는 함께 재미있는 게임을 했습니다.",
    music: "버스에서 음악을 듣습니다.",
    picture: "꽃 사진을 찍었습니다.",
    toy: "아이가 장난감을 치웠습니다.",
    box: "책들을 상자 안에 넣으세요.",
    bag: "책가방이 무겁습니다.",
    cup: "컵에 물이 가득합니다.",
    clock: "시계가 열 시를 가리킵니다.",
    park: "공원에서 축구를 합니다.",
    city: "뉴욕은 큰 도시입니다.",
    garden: "정원에서 채소를 기릅니다.",
    street: "길을 건너기 전에 양쪽을 살펴보세요."
  };

  const nounKoreanTemplates = [
    "{obj} 볼 수 있나요?",
    "오늘 {obj} 찾았습니다.",
    "{meaning}에 대해 함께 배워 봅시다.",
    "{meaning}에 대해 이야기했습니다.",
    "{meaning}에 대해 말해 주세요.",
    "수업 시간에 {meaning}에 관한 글을 읽었습니다.",
    "{obj} 본 적 있나요?",
    "{obj} 찾을 수 있나요?"
  ];
  const levelNounKoreanTemplates = {
    중등: [
      "수업에서 {meaning}에 대해 배웠습니다.",
      "{meaning}에 관한 새로운 사실을 찾았습니다.",
      "방과 후에 {meaning}에 대해 토론했습니다.",
      "{meaning}에 대한 짧은 보고서를 썼습니다.",
      "우리 반은 {meaning}에 대한 생각을 나눴습니다.",
      "여행 중에 {obj} 보았습니다.",
      "{meaning}에 대해 설명해 줄 수 있나요?",
      "책에서 {meaning}의 예를 찾았습니다."
    ],
    고등: [
      "사회에서 {meaning}{subj} 어떤 역할을 하는지 연구했습니다.",
      "보고서는 {meaning}{subj} 일상에 미치는 영향을 다룹니다.",
      "그녀의 글은 {obj} 관련 개념과 비교합니다.",
      "기사는 {meaning}에 대한 새로운 관점을 제시합니다.",
      "{meaning}{subj} 공동체에 미치는 영향을 논의했습니다.",
      "그의 연구는 {meaning}의 역사를 살펴봅니다.",
      "발표자는 {meaning}{subj} 여전히 중요한 이유를 설명했습니다.",
      "{obj} 이해하려면 맥락을 주의 깊게 살펴야 합니다."
    ]
  };
  const levelAdjectiveKoreanTemplates = {
    중등: [
      "수업 이야기에서 '{word}'를 사용했습니다.",
      "'{word}'가 무슨 뜻인지 설명할 수 있나요?",
      "그녀는 장면을 묘사할 때 '{word}'를 골랐습니다.",
      "글에 '{word}'라는 단어가 나옵니다.",
      "그는 '{word}'를 다른 형용사와 비교했습니다.",
      "직접 만든 문장에 '{word}'를 사용해 보세요.",
      "선생님은 '{word}'의 뜻을 설명해 보라고 하셨습니다.",
      "'{word}'를 어떻게 쓰는지 함께 이야기했습니다."
    ],
    고등: [
      "글쓴이는 독자의 인상을 만들기 위해 '{word}'를 사용합니다.",
      "이 형용사는 인물의 달라지는 기분을 설명합니다.",
      "글은 선명한 이미지를 만들기 위해 '{word}'를 사용합니다.",
      "'{word}'와 더 정확한 표현을 비교해 보세요.",
      "글쓴이는 주장을 뒷받침하려고 '{word}'를 골랐습니다.",
      "문맥에 따라 '{word}'의 의미가 달라질 수 있습니다.",
      "이 기사는 특정한 맥락에서 '{word}'를 사용합니다.",
      "이 문장에서 '{word}'가 효과적인 이유를 설명하세요."
    ]
  };

  function primaryMeaning(meaning) {
    return String(meaning).split(/[;,]/)[0]
      .replace(/\s*\((?:명사|동사|형용사|부사|전치사|접속사)\)/g, "")
      .trim();
  }

  function koreanParticle(value) {
    const last = String(value).trim().replace(/[.!?'"”’)\]]+$/g, "").slice(-1);
    const code = last.charCodeAt(0);
    if (code < 0xac00 || code > 0xd7a3) return "를";
    return (code - 0xac00) % 28 === 0 ? "를" : "을";
  }

  function koreanSubjectParticle(value) {
    const last = String(value).trim().replace(/[.!?'"”’)\]]+$/g, "").slice(-1);
    const code = last.charCodeAt(0);
    if (code < 0xac00 || code > 0xd7a3) return "가";
    return (code - 0xac00) % 28 === 0 ? "가" : "이";
  }

  const verbKoreanTemplates = [
    "오늘 '{word}'라는 동사의 뜻을 배웠습니다.",
    "수업 시간에 '{word}'라는 동사를 연습했습니다.",
    "문장에서 '{word}'라는 동사를 사용할 수 있나요?",
    "'{word}'라는 동사를 넣어 문장을 써 보세요.",
    "그녀는 '{word}'의 뜻을 찾아봤습니다.",
    "그들은 '{word}'를 어떻게 사용하는지 배우고 있습니다.",
    "답에 '{word}'를 사용해 보세요.",
    "'{word}'가 무슨 뜻인지 아나요?"
  ];

  const verbExampleTranslations = {
    be: "훌륭한 학생이 되고 싶습니다.",
    have: "시간이 충분히 있습니다.",
    do: "방과 후에 숙제를 합니다.",
    see: "매일 친구들을 만납니다.",
    like: "책 읽는 것을 좋아합니다.",
    love: "가족을 사랑합니다.",
    want: "영어를 배우고 싶습니다.",
    know: "정답을 알고 있습니다."
  };

  const adjectiveKoreanTemplates = [
    "오늘 '{word}'를 배웠습니다.",
    "'{word}'라고 말할 수 있나요?",
    "문장에 '{word}'를 써 보세요.",
    "그녀는 '{word}'를 적었습니다.",
    "오늘 '{word}'를 연습합시다.",
    "그는 이야기에서 '{word}'를 골랐습니다.",
    "이 문장에 '{word}'를 써 보세요.",
    "'{word}'를 알고 있나요?"
  ];

  const alternateExampleTranslations = {
    "The movie was so dull that I almost fell asleep.": "영화가 너무 지루해서 거의 잠들 뻔했어요.",
    "This knife is too dull to cut tomatoes.": "이 칼은 너무 무뎌서 토마토를 자르기 어려워요.",
    "I had a dull ache in my back.": "등이 뻐근하게 아팠어요.",
    "This is a golden opportunity to learn something new.": "새로운 것을 배울 절호의 기회예요.",
    "This chair is made of recycled plastic.": "이 의자는 재활용 플라스틱으로 만들어졌어요.",
    "The water had a metallic taste.": "물에서 쇠 맛이 났어요.",
    "He gets prickly when people criticize his work.": "그는 사람들이 자기 일을 비판하면 예민해져요.",
    "It was a bumpy start to the project.": "프로젝트의 시작은 순탄하지 않았어요.",
    "We're in a sticky situation.": "우리는 난처한 상황에 처했어요.",
    "The river was muddy after the rain.": "비가 내린 뒤 강물이 탁해졌어요.",
    "I try to eat leafy greens every day.": "저는 매일 잎채소를 먹으려고 해요.",
    "They had a rocky relationship at first.": "처음에 두 사람의 관계는 순탄하지 않았어요.",
    "She has a sunny personality.": "그녀는 밝고 쾌활한 성격이에요.",
    "My head feels foggy this morning.": "오늘 아침에는 머리가 멍해요.",
    "She gave him an icy look.": "그녀는 그를 차갑게 쳐다봤어요.",
    "The idea received a lukewarm response.": "그 아이디어에 대한 반응은 미온적이었어요.",
    "The room looked bland without any decorations.": "장식이 하나도 없어서 방이 밋밋해 보였어요.",
    "The cookies are nice and crunchy.": "쿠키가 기분 좋게 바삭바삭해요.",
    "The chicken was tender and juicy.": "닭고기가 부드럽고 육즙이 풍부했어요.",
    "We had rotten luck with the weather.": "날씨 운이 정말 없었어요.",
    "The sea was calm in the morning.": "아침에는 바다가 잔잔했어요.",
    "Take a deep breath and calm down.": "심호흡을 하고 진정하세요.",
    "I'm thankful that no one was hurt.": "아무도 다치지 않아서 다행이에요.",
    "I'm grateful to you for your support.": "도와주셔서 감사해요.",
    "I was amazed at how beautiful the view was.": "경치가 너무 아름다워서 감탄했어요.",
    "I was disappointed with the service.": "서비스에 실망했어요.",
    "I was too embarrassed to ask for help.": "너무 부끄러워서 도움을 요청하지 못했어요.",
    "I'd be delighted to join you.": "기꺼이 함께할게요.",
    "You did very well on the test.": "시험을 아주 잘 봤어요.",
    "The street was crowded with tourists.": "거리는 관광객들로 붐볐어요.",
    "I'm a little jealous of your new bike.": "네 새 자전거가 조금 부러워.",
    "That's a fair price for a used bike.": "중고 자전거치고는 적정한 가격이에요.",
    "The station is busy in the morning.": "역은 아침에 붐벼요.",
    "Are you free this afternoon?": "오늘 오후에 시간 있어요?",
    "They freed the bird from the net.": "그들은 그물에 걸린 새를 풀어 주었어요.",
    "Heavy rain delayed our flight.": "폭우 때문에 우리 비행기가 지연됐어요.",
    "The soup is too thick.": "수프가 너무 걸쭉해요.",
    "He was tall and thin.": "그는 키가 크고 말랐어요.",
    "Open your mouth wide.": "입을 크게 벌리세요.",
    "She rents a small flat in London.": "그녀는 런던에서 작은 아파트를 빌려 살아요.",
    "We got a flat tire on the way home.": "집에 가는 길에 타이어에 펑크가 났어요.",
    "I had a rough day at work.": "오늘 직장에서 힘든 하루를 보냈어요.",
    "Can you give me a rough estimate?": "대략적인 견적을 알려 주실 수 있나요?",
    "Please dry your hands with a towel.": "수건으로 손을 닦아 말리세요.",
    "Add the pasta to the boiling water.": "끓는 물에 파스타를 넣으세요.",
    "Open a window to let the stale air out.": "창문을 열어 탁한 공기를 내보내세요.",
    "The factory buys raw materials from local suppliers.": "그 공장은 지역 공급업체에서 원자재를 구입해요.",
    "He felt bitter about losing his job.": "그는 일자리를 잃은 일로 몹시 억울해했어요.",
    "The museum displays a miniature of the old castle.": "박물관에는 옛 성의 축소 모형이 전시되어 있어요.",
    "They dimmed the lights before the movie began.": "영화가 시작되기 전에 조명을 어둡게 했어요.",
    "Would you like still or sparkling water?": "일반 물과 탄산수 중 어느 것으로 드릴까요?",
    "The new restaurant received glowing reviews.": "새로 문을 연 식당은 극찬을 받았어요.",
    "I'm happy to help you with your homework.": "숙제하는 걸 기꺼이 도와줄게요.",
    "There's a funny smell in the kitchen.": "부엌에서 이상한 냄새가 나요.",
    "Take it easy and get some rest.": "무리하지 말고 좀 쉬세요.",
    "It was hard to find a parking space.": "주차할 곳을 찾기가 힘들었어요.",
    "This sauce is too hot for me.": "이 소스는 제 입맛에는 너무 매워요.",
    "I think I'm coming down with a cold.": "감기에 걸리려는 것 같아요.",
    "Can you warm the milk for me?": "우유를 좀 데워 줄래요?",
    "Let the cake cool before you cut it.": "케이크를 자르기 전에 식히세요.",
    "Don't drive too fast.": "너무 빨리 운전하지 마세요.",
    "Slow down near the school.": "학교 근처에서는 속도를 줄이세요.",
    "The restaurant was pretty busy last night.": "어젯밤 그 식당은 꽤 붐볐어요.",
    "I prefer strong coffee in the morning.": "저는 아침에 진한 커피를 더 좋아해요.",
    "The Wi-Fi signal is weak in this room.": "이 방은 와이파이 신호가 약해요.",
    "I'm tired of hearing the same excuse.": "똑같은 변명을 듣는 데 싫증이 났어요.",
    "There is a tall building near the station.": "역 근처에 높은 건물이 있어요.",
    "The store offers low prices.": "그 가게는 물건을 저렴하게 팔아요.",
    "A large number of people came to the event.": "많은 사람들이 행사에 왔어요.",
    "We have little time left.": "남은 시간이 거의 없어요.",
    "Add a little milk to the coffee.": "커피에 우유를 조금 넣으세요.",
    "I'm full, so I don't need dessert.": "배가 불러서 디저트는 괜찮아요.",
    "Please empty the trash can.": "쓰레기통을 비워 주세요.",
    "I felt sick on the boat.": "배를 타고 있는데 속이 메스꺼웠어요.",
    "I'm sick of waiting in line.": "줄 서서 기다리는 데 진절머리가 났어요.",
    "The children were afraid of the dark.": "아이들은 어둠을 무서워했어요.",
    "She lit a candle on the table.": "그녀는 탁자 위의 초에 불을 붙였어요.",
    "She spoke in a soft voice.": "그녀는 부드럽고 작은 목소리로 말했어요.",
    "That was sweet of you to call.": "전화해 주다니 정말 다정하시네요.",
    "Let's go outside for some fresh air.": "밖에 나가서 신선한 공기를 좀 마셔요.",
    "This song is one of my favorites.": "이 노래는 제가 가장 좋아하는 곡 중 하나예요.",
    "The pharmacy is next to the bank.": "약국은 은행 바로 옆에 있어요.",
    "I saw her last week.": "지난주에 그녀를 만났어요.",
    "We arrived early to get good seats.": "좋은 자리를 잡으려고 일찍 도착했어요.",
    "I went to bed late last night.": "어젯밤에 늦게 잠자리에 들었어요.",
    "Everyone has the right to ask questions.": "누구나 질문할 권리가 있어요.",
    "Something went wrong with my computer.": "제 컴퓨터에 문제가 생겼어요.",
    "There are little doodles in the margin of my notebook.": "공책 여백에 작은 낙서들이 있어요.",
    "She wrapped a scarf around her neck.": "그녀는 목에 스카프를 둘렀어요.",
    "He wore a blue tie to work.": "그는 파란 넥타이를 매고 출근했어요.",
    "The game ended in a tie.": "경기는 무승부로 끝났어요.",
    "There is a knot in my shoelace.": "신발 끈에 매듭이 생겼어요.",
    "The zip on my bag is broken.": "가방 지퍼가 고장 났어요.",
    "Press the button to open the door.": "문을 열려면 버튼을 누르세요.",
    "The buckle on my belt is broken.": "벨트의 버클이 고장 났어요.",
    "Reading can unlock your imagination.": "독서는 상상력을 펼칠 수 있게 해 줘요.",
    "The light switch is next to the door.": "전등 스위치는 문 옆에 있어요.",
    "Please switch off the lights before you leave.": "나가기 전에 전등을 꺼 주세요.",
    "The plug won't fit this outlet.": "플러그가 이 콘센트에 맞지 않아요.",
    "She answered questions from the press.": "그녀는 언론의 질문에 답했어요.",
    "The door clicked shut.": "문이 딸깍 소리를 내며 닫혔어요.",
    "The museum has an ancient scroll.": "박물관에는 고대 두루마리가 있어요.",
    "Can I have a copy of the report?": "보고서 사본 한 부 받을 수 있을까요?",
    "Mix the flour and water into a smooth paste.": "밀가루와 물을 섞어 매끈한 반죽을 만드세요.",
    "The upload is almost complete.": "업로드가 거의 끝났어요.",
    "Follow the signs to the exit.": "표지판을 따라 출구로 가세요.",
    "Dark clouds are a sign of rain.": "먹구름은 비가 올 징조예요.",
    "Did we get any mail today?": "오늘 온 우편물이 있나요?",
    "I got a text from my dad.": "아빠에게서 문자가 왔어요.",
    "Read the text and answer the questions.": "본문을 읽고 질문에 답하세요.",
    "Turn the dial to set the temperature.": "다이얼을 돌려 온도를 설정하세요.",
    "We often hang out after school.": "우리는 방과 후에 자주 어울려 놀아요.",
    "I heard a loud clap behind me.": "제 뒤에서 큰 손뼉 소리가 들렸어요.",
    "We applaud her efforts to help others.": "우리는 다른 사람들을 돕기 위한 그녀의 노력을 높이 평가해요.",
    "He learned to shoot with a bow and arrow.": "그는 활 쏘는 법을 배웠어요.",
    "Don't skip breakfast before school.": "학교에 가기 전에 아침을 거르지 마세요.",
    "Hop on the bus before it leaves.": "버스가 출발하기 전에 얼른 타세요.",
    "This discovery was a leap forward in medicine.": "이 발견은 의학의 큰 발전이었어요.",
    "I stumbled upon an old photo.": "우연히 오래된 사진을 발견했어요.",
    "We're planning a trip to Busan.": "우리는 부산 여행을 계획하고 있어요.",
    "After a week at sea, we finally saw land.": "일주일간 바다에 있다가 마침내 육지가 보였어요.",
    "She landed a new job last month.": "그녀는 지난달에 새 일자리를 얻었어요.",
    "He lost his balance and fell.": "그는 균형을 잃고 넘어졌어요.",
    "I checked my bank balance.": "은행 계좌 잔액을 확인했어요.",
    "She's good at math.": "그녀는 수학을 잘해요.",
    "Walking is good for your health.": "걷기는 건강에 좋아요.",
    "Too much sugar is bad for your teeth.": "설탕을 너무 많이 먹으면 치아에 좋지 않아요.",
    "Have you been waiting long?": "오래 기다리셨어요?",
    "My dog is three years old.": "우리 강아지는 세 살이에요.",
    "He made a quick sketch of the building.": "그는 건물을 간단히 스케치했어요.",
    "There is a notice on the front door.": "현관문에 안내문이 붙어 있어요.",
    "She took a quick glance at the menu.": "그녀는 메뉴를 잠깐 훑어봤어요.",
    "The red light on the device is blinking.": "기기의 빨간 불빛이 깜박이고 있어요.",
    "I've had a cough for a few days.": "며칠째 기침이 나요.",
    "I brought some flowers to cheer her up.": "그녀의 기운을 북돋워 주려고 꽃을 가져왔어요.",
    "She spoke in a whisper.": "그녀는 속삭이듯 작은 목소리로 말했어요.",
    "The children hid behind the sofa.": "아이들이 소파 뒤에 숨었어요.",
    "Ask the security guard for directions.": "경비원에게 길을 물어보세요.",
    "The company adopted a new policy.": "회사는 새로운 방침을 도입했어요.",
    "She likes to bathe before going to bed.": "그녀는 잠자기 전에 목욕하는 것을 좋아해요.",
    "The tree is covered with white blossoms.": "나무에 하얀 꽃이 가득 피었어요.",
    "Tiny green sprouts appeared in the pot.": "화분에 작은 초록색 싹들이 올라왔어요.",
    "The farmers had a good harvest this year.": "농부들은 올해 풍작을 거뒀어요.",
    "There are weeds growing between the stones.": "돌 사이에 잡초가 자라고 있어요.",
    "I froze when I heard the sudden noise.": "갑작스러운 소리를 듣고 저는 얼어붙었어요.",
    "The lake freezes in winter.": "호수는 겨울에 얼어요.",
    "A swallow flew over the garden.": "제비 한 마리가 정원 위로 날아갔어요.",
    "He served in the army for two years.": "그는 군에서 2년간 복무했어요.",
    "This store serves hundreds of customers every day.": "이 가게는 매일 수백 명의 손님을 응대해요.",
    "She spread a blanket on the grass.": "그녀는 잔디 위에 담요를 펼쳤어요.",
    "The news spread quickly through the office.": "그 소식은 사무실에 빠르게 퍼졌어요.",
    "Put the banana peel in the compost bin.": "바나나 껍질을 퇴비통에 넣으세요.",
    "Would you like a slice of cake?": "케이크 한 조각 드실래요?",
    "The salad contains a mix of fresh vegetables.": "샐러드에는 여러 가지 신선한 채소가 섞여 있어요.",
    "The song stirred memories of my childhood.": "그 노래는 어린 시절의 추억을 불러일으켰어요.",
    "The oil spill polluted the beach.": "기름 유출로 해변이 오염됐어요.",
    "Coffee spilled onto my shirt.": "커피가 제 셔츠에 쏟아졌어요.",
    "It's pouring outside.": "밖에 비가 쏟아지고 있어요.",
    "I need to polish my speech before tomorrow.": "내일까지 발표문을 다듬어야 해요.",
    "Use a wet wipe to clean your hands.": "물티슈로 손을 닦으세요.",
    "There is a scratch on my car door.": "자동차 문에 긁힌 자국이 있어요.",
    "Turn off the tap while brushing your teeth.": "이를 닦는 동안 수도꼭지를 잠그세요.",
    "They shook hands after the meeting.": "회의가 끝난 뒤 서로 악수했어요.",
    "The movie has a surprising twist at the end.": "영화 마지막에 놀라운 반전이 있어요.",
    "Slow down before the bend in the road.": "도로가 굽은 곳에 이르기 전에 속도를 줄이세요.",
    "This fabric stretches easily.": "이 천은 쉽게 늘어나요.",
    "The wind filled the sails.": "바람이 돛을 부풀렸어요.",
    "We sat in the front row at the concert.": "콘서트에서 맨 앞줄에 앉았어요.",
    "Press the brake pedal gently.": "브레이크 페달을 살짝 밟으세요.",
    "The board approved the new plan.": "이사회가 새로운 계획을 승인했어요.",
    "Where is the nearest emergency exit?": "가장 가까운 비상구가 어디에 있나요?",
    "Follow these three simple steps.": "이 세 가지 간단한 단계를 따라 하세요.",
    "Let's move on to the next slide.": "다음 슬라이드로 넘어가요.",
    "The children took turns going down the slide.": "아이들이 번갈아 미끄럼틀을 탔어요.",
    "I had a warm bread roll with my soup.": "수프와 함께 따뜻한 작은 빵을 먹었어요.",
    "We need a new roll of paper towels.": "종이타월 한 롤이 새로 필요해요.",
    "The city lifted the parking ban.": "시는 주차 금지 조치를 해제했어요.",
    "Drag the file into this folder.": "파일을 이 폴더로 끌어서 옮기세요.",
    "The two countries increased their trade.": "두 나라는 무역 규모를 늘렸어요.",
    "The rescue took several hours.": "구조 작업에 몇 시간이 걸렸어요.",
    "She broke the school record for the 100-meter race.": "그녀는 100미터 달리기에서 학교 기록을 깼어요.",
    "I recorded the lecture on my phone.": "휴대전화로 강의를 녹음했어요.",
    "We did an experiment in science class.": "과학 시간에 실험을 했어요.",
    "Bacteria multiply quickly in warm conditions.": "세균은 따뜻한 환경에서 빠르게 번식해요.",
    "The wizard cast a magic spell.": "마법사가 마법 주문을 걸었어요.",
    "I read a few reviews before buying the camera.": "카메라를 사기 전에 후기 몇 개를 읽었어요.",
    "Could you review my report before I send it?": "보고서를 보내기 전에 검토해 주실래요?",
    "We organized a welcome party for the new students.": "신입생 환영 파티를 준비했어요.",
    "I'll arrange a meeting for next week.": "다음 주에 회의 일정을 잡을게요.",
    "What sort of music do you like?": "어떤 종류의 음악을 좋아하세요?",
    "This bag weighs about five kilograms.": "이 가방은 무게가 약 5킬로그램이에요.",
    "The school introduced new safety measures.": "학교는 새로운 안전 대책을 도입했어요.",
    "The temperature drops quickly at night.": "밤에는 기온이 빠르게 내려가요.",
    "Remember to save the file before closing it.": "파일을 닫기 전에 저장하는 것을 잊지 마세요.",
    "The lifeguard saved a child from drowning.": "안전요원이 물에 빠진 아이를 구조했어요.",
    "This soup tastes a little salty.": "이 수프는 조금 짠맛이 나요.",
    "Something smells delicious in here.": "여기서 맛있는 냄새가 나네요.",
    "I'll finish the rest of the work tomorrow.": "나머지 일은 내일 끝낼게요.",
    "Could we have the check, please?": "계산서 좀 주시겠어요?",
    "Every minute counts in an emergency.": "응급 상황에서는 매 순간이 중요해요.",
    "Her kindness touched my heart.": "그녀의 친절에 마음이 감동했어요.",
    "Our team won by two points.": "우리 팀은 2점 차이로 이겼어요.",
    "The next bus stop is near the library.": "다음 버스 정류장은 도서관 근처에 있어요.",
    "The leaves turn yellow in fall.": "가을에는 나뭇잎이 노랗게 변해요.",
    "It's your turn to choose a song.": "노래를 고를 네 차례야.",
    "Thanks for the ride home.": "집까지 태워 줘서 고마워요.",
    "This room is for staff use only.": "이 방은 직원만 사용할 수 있어요.",
    "We picked apples at the orchard.": "과수원에서 사과를 땄어요.",
    "Let's fix a date for the next meeting.": "다음 회의 날짜를 정해요.",
    "The paint is still wet.": "페인트가 아직 마르지 않았어요.",
    "We need to cut our spending this month.": "이번 달에는 지출을 줄여야 해요.",
    "We're throwing a party for her birthday.": "그녀의 생일을 맞아 파티를 열 거예요.",
    "I caught a cold last week.": "지난주에 감기에 걸렸어요.",
    "We need to catch the last train.": "막차를 타야 해요.",
    "A fly landed on the kitchen table.": "파리 한 마리가 식탁에 내려앉았어요.",
    "She greeted us with a warm smile.": "따뜻한 미소로 우리를 맞아 주었어요.",
    "Use a soft brush to clean your shoes.": "부드러운 솔로 신발을 닦으세요.",
    "My aunt is a cook at a local restaurant.": "이모는 동네 식당에서 요리사로 일해요.",
    "We watched the game live on TV.": "TV로 경기를 생중계로 봤어요.",
    "I found the book easy to read.": "그 책이 읽기 쉽다는 것을 알게 됐어요.",
    "I have a lot of work to finish today.": "오늘 끝내야 할 일이 많아요.",
    "The study looked at people's sleep habits.": "그 연구는 사람들의 수면 습관을 조사했어요.",
    "I learned about the change yesterday.": "어제 그 변경 사항을 알게 됐어요.",
    "I think we should leave now.": "이제 출발하는 게 좋을 것 같아요.",
    "It's getting dark outside.": "밖이 점점 어두워지고 있어요.",
    "What time did you get to the hotel?": "몇 시에 호텔에 도착했어요?",
    "Could you take a picture of us?": "우리 사진 좀 찍어 주실래요?",
    "It takes ten minutes to walk there.": "거기까지 걸어가는 데 10분 걸려요.",
    "I take the bus to work every morning.": "매일 아침 버스를 타고 출근해요.",
    "Let's go for a walk after dinner.": "저녁 먹고 산책하러 가요.",
    "Can you play that song again?": "그 노래를 다시 틀어 주실래요?",
    "This song makes me happy.": "이 노래를 들으면 기분이 좋아져요.",
    "Would you like a cold drink?": "차가운 음료 한 잔 드릴까요?",
    "You look tired today.": "오늘 피곤해 보여요.",
    "I see what you mean.": "무슨 말인지 알겠어요.",
    "I'm going to see a doctor tomorrow.": "내일 병원에 가서 진료를 받을 거예요.",
    "Where do you come from?": "어디 출신이세요?",
    "The milk went bad overnight.": "하룻밤 사이에 우유가 상했어요.",
    "Do you speak English?": "영어를 하시나요?",
    "I have to leave by seven.": "일곱 시까지는 출발해야 해요.",
    "We had a great time at the festival.": "축제에서 즐거운 시간을 보냈어요.",
    "Let's have lunch together tomorrow.": "내일 함께 점심을 먹어요.",
    "My keys are on the kitchen counter.": "제 열쇠는 주방 조리대 위에 있어요.",
    "I need to do the laundry this weekend.": "이번 주말에 빨래를 해야 해요.",
    "The stone sank to the bottom of the pond.": "돌이 연못 바닥으로 가라앉았어요.",
    "A sudden shower interrupted our picnic.": "갑자기 소나기가 내려서 소풍을 중단했어요.",
    "I take a shower after my workout.": "운동 후에 샤워를 해요.",
    "Comb your hair before the photo.": "사진을 찍기 전에 머리를 빗으세요.",
    "The farmer spread straw on the ground.": "농부가 바닥에 짚을 깔았어요.",
    "The pitcher threw a fastball.": "투수가 빠른 공을 던졌어요.",
    "Whisk the eggs and milk together.": "달걀과 우유를 함께 거품기로 섞어 주세요.",
    "I'll microwave the soup for lunch.": "점심으로 수프를 전자레인지에 데울게요.",
    "The survey results mirror our experience.": "설문 결과가 우리의 경험을 그대로 반영해요.",
    "I changed the wallpaper on my phone.": "휴대전화 배경화면을 바꿨어요.",
    "We set a ceiling on our monthly spending.": "월 지출에 상한선을 정했어요.",
    "The police station is across the street.": "경찰서는 길 건너편에 있어요.",
    "She works at a local radio station.": "지역 라디오 방송국에서 일해요.",
    "I picked up some chicken at the butcher's.": "정육점에서 닭고기를 좀 샀어요.",
    "We bought a small aquarium for our fish.": "물고기를 키울 작은 어항을 샀어요.",
    "Rabbits burrow into the ground.": "토끼는 땅속으로 굴을 파고들어요.",
    "He reads in the den after dinner.": "그는 저녁 식사 후 작은 거실에서 책을 읽어요.",
    "I found the recipe on the web.": "웹에서 그 요리법을 찾았어요.",
    "Swallows often nest under the eaves of houses.": "제비는 흔히 집 처마 밑에 둥지를 틀어요.",
    "Scale the image to fit the screen.": "이미지 크기를 화면에 맞게 조정하세요.",
    "Rate your pain on a scale of one to ten.": "통증의 정도를 1부터 10까지의 척도로 평가해 주세요.",
    "The project grew in scale over time.": "시간이 지나면서 프로젝트의 규모가 커졌어요.",
    "Step on the scale, please.": "체중계에 올라가 주세요.",
    "The detective tailed the car through town.": "형사는 시내에서 그 차를 미행했어요.",
    "The hospital added a new wing last year.": "병원은 지난해 새 병동을 증축했어요.",
    "We ordered some chicken wings to share.": "나눠 먹으려고 닭 날개 요리를 주문했어요.",
    "My calves were sore after the long walk.": "오랫동안 걸었더니 종아리가 뻐근했어요.",
    "We had grilled lamb for dinner.": "저녁으로 구운 양고기를 먹었어요.",
    "I ordered a turkey sandwich for lunch.": "점심으로 칠면조 고기 샌드위치를 주문했어요.",
    "Don't just parrot what you hear on TV.": "TV에서 들은 말을 그대로 따라 하기만 하지 마세요.",
    "The cherry trees bloom in early spring.": "벚나무는 이른 봄에 꽃을 피워요.",
    "She held the coin in her palm.": "손바닥에 동전을 올려놓고 있었어요.",
    "The problem stems from a lack of communication.": "그 문제는 소통 부족에서 비롯돼요.",
    "My dog barks when someone rings the doorbell.": "누군가 초인종을 누르면 우리 개가 짖어요.",
    "We need to find the root of the problem.": "문제의 근본 원인을 찾아야 해요.",
    "The road branches off to the left.": "도로가 왼쪽으로 갈라져요.",
    "The bank has a branch near my house.": "은행 지점이 우리 집 근처에 있어요.",
    "I leafed through a magazine while I waited.": "기다리면서 잡지를 가볍게 훑어봤어요.",
    "Sand the wood before you paint it.": "페인트를 칠하기 전에 나무를 사포로 문질러 주세요.",
    "My dad loves classic rock.": "아빠는 클래식 록 음악을 좋아하세요.",
    "We shelled the peas before dinner.": "저녁 식사 전에 완두콩을 꼬투리에서 꺼냈어요.",
    "We coasted down the hill on our bikes.": "우리는 페달을 밟지 않고 자전거를 타고 언덕을 내려갔어요.",
    "We stream movies on our TV.": "우리는 TV로 인터넷 영화를 스트리밍해요.",
    "Tears streamed down her face.": "눈물이 얼굴을 타고 흘러내렸어요.",
    "We fenced off the garden to keep rabbits out.": "토끼가 들어오지 못하도록 정원에 울타리를 쳤어요.",
    "They farm the land near the river.": "그들은 강 근처 땅에서 농사를 지어요.",
    "The players ran onto the field.": "선수들이 경기장으로 뛰어 들어갔어요.",
    "The Moon is Earth's natural satellite.": "달은 지구의 자연 위성이에요.",
    "Space the chairs evenly around the table.": "탁자 둘레에 의자를 일정한 간격으로 배치하세요.",
    "The detective shadowed the suspect.": "형사가 용의자를 몰래 뒤따라갔어요.",
    "This is my second visit to Seoul.": "서울에 온 것은 이번이 두 번째예요.",
    "The nurse took my temperature.": "간호사가 제 체온을 쟀어요.",
    "The trees shade the patio in the afternoon.": "오후에는 나무들이 테라스에 그늘을 만들어 줘요.",
    "I like this shade of blue.": "저는 이런 파란색 계열의 색조가 좋아요.",
    "My glasses fogged up when I came inside.": "실내에 들어오자 안경에 김이 서렸어요.",
    "Worry can cloud your judgment.": "걱정 때문에 판단력이 흐려질 수 있어요.",
    "I saved my photos to the cloud.": "사진을 클라우드에 저장했어요.",
    "My company offers remote work.": "우리 회사는 원격 근무를 허용해요.",
    "They live in a remote village.": "그들은 외딴 마을에 살아요.",
    "She photographed the sunset.": "해가 지는 모습을 사진으로 찍었어요.",
    "Take one tablet with water.": "물과 함께 알약 한 정을 복용하세요.",
    "The clinic screens patients for diabetes.": "그 병원은 환자들의 당뇨병 여부를 검사해요.",
    "The trees screen the house from the road.": "나무들이 도로에서 집이 보이지 않도록 가려 줘요.",
    "He plays the keyboard in a band.": "그는 밴드에서 건반을 연주해요.",
    "She coaches a children's soccer team.": "그녀는 어린이 축구팀을 지도해요.",
    "Cost is the principal reason for the delay.": "비용이 지연의 주된 이유예요.",
    "Some assembly is required.": "일부 조립이 필요해요.",
    "Can we schedule a meeting for Friday?": "금요일로 회의 일정을 잡을 수 있을까요?",
    "Please stamp this document.": "이 서류에 도장을 찍어 주세요.",
    "The document needs an official stamp.": "그 서류에는 공식 도장이 필요해요.",
    "Save the photos in a new folder.": "사진을 새 폴더에 저장하세요.",
    "People from around the globe joined the event.": "세계 각지에서 온 사람들이 행사에 참여했어요.",
    "Glue the paper to the cardboard.": "종이를 두꺼운 판지에 풀로 붙이세요.",
    "I can't bear this heat.": "이 더위를 견딜 수 없어요.",
    "He ducked under the low doorway.": "낮은 문을 지나려고 몸을 숙였어요.",
    "Click the button with your mouse.": "마우스로 버튼을 클릭하세요.",
    "The chickens are looking for food in the yard.": "닭들이 마당에서 먹이를 찾고 있어요.",
    "She wore an orange jacket.": "주황색 재킷을 입었어요.",
    "Let's change the subject.": "다른 이야기로 넘어가요.",
    "We need to test the new app before we release it.": "새 앱을 출시하기 전에 테스트해야 해요.",
    "I learned an important lesson from that mistake.": "그 실수에서 중요한 교훈을 얻었어요.",
    "She wrote a paper on climate change.": "기후 변화에 관한 논문을 썼어요.",
    "The king was a fair ruler.": "그 왕은 공정한 통치자였어요.",
    "Cut the potatoes into pieces of uniform size.": "감자를 일정한 크기로 잘라 주세요.",
    "Put the cap back on the bottle.": "병뚜껑을 다시 닫으세요.",
    "I dressed quickly and left for work.": "서둘러 옷을 입고 출근했습니다.",
    "Add one cup of flour to the bowl.": "그릇에 밀가루 한 컵을 넣으세요.",
    "Apple makes computers and phones.": "애플은 컴퓨터와 휴대전화를 만듭니다.",
    "We booked a table for six.": "여섯 명이 앉을 자리를 예약했습니다.",
    "We clean our classroom after art class.": "미술 수업이 끝나면 교실을 청소합니다.",
    "We planted herbs in a raised bed.": "우리는 높게 만든 화단에 허브를 심었습니다.",
    "He cut the wooden board in half.": "그는 나무판을 반으로 잘랐어요.",
    "The two athletes boxed for three rounds.": "두 선수는 3라운드 동안 권투 경기를 했습니다.",
    "They danced together at the school ball.": "그들은 학교 무도회에서 함께 춤을 췄습니다.",
    "Everyone calls me Alex.": "모두 저를 알렉스라고 불러요.",
    "Keep the change, please.": "잔돈은 가지세요.",
    "The station is close to my house.": "역은 우리 집에서 가깝습니다.",
    "Your new jacket looks cool.": "새 재킷이 멋져 보여요.",
    "They moved to the country last year.": "그들은 작년에 시골로 이사했습니다.",
    "They have been dating for a year.": "그들은 1년째 교제하고 있습니다.",
    "We made a deal with the local store.": "동네 가게와 거래를 했습니다.",
    "My grandparents grow tomatoes in their garden.": "조부모님은 정원에서 토마토를 기르십니다.",
    "Please hand me the blue notebook.": "파란 공책을 건네주세요.",
    "The minute hand is pointing to twelve.": "분침이 12를 가리키고 있습니다.",
    "We went home before it got dark.": "어두워지기 전에 집에 갔습니다.",
    "The building houses a small art collection.": "그 건물에는 작은 미술품 컬렉션이 있습니다.",
    "We must face the problem together.": "우리는 함께 그 문제에 맞서야 합니다.",
    "Our school held a science fair.": "우리 학교에서 과학 박람회를 열었습니다.",
    "He fasted before the medical test.": "그는 건강 검진 전에 금식했습니다.",
    "She works in the field of medicine.": "그녀는 의학 분야에서 일합니다.",
    "The latest sales figures are encouraging.": "최근 판매 수치는 고무적입니다.",
    "Drivers may pay a fine for parking here.": "이곳에 주차하면 운전자는 벌금을 낼 수 있습니다.",
    "We flew to Chicago last summer.": "지난여름에 비행기를 타고 시카고에 갔습니다.",
    "The room is ten feet wide.": "그 방의 너비는 10피트입니다(약 3미터).",
    "She studied hard for the exam.": "그녀는 시험을 위해 열심히 공부했습니다.",
    "Mina will head the new project.": "미나가 새 프로젝트를 이끌 예정입니다.",
    "What kind of music do you enjoy?": "어떤 종류의 음악을 즐겨 듣나요?",
    "The meeting lasted for an hour.": "회의는 한 시간 동안 계속됐습니다.",
    "They left before the rain began.": "그들은 비가 오기 전에 떠났습니다.",
    "The word 'cat' begins with the letter C.": "cat이라는 단어는 알파벳 C로 시작합니다.",
    "I received a letter from my cousin.": "사촌에게서 편지를 받았습니다.",
    "Please turn on the light.": "불을 켜 주세요.",
    "This bag is light enough to carry.": "이 가방은 들고 다닐 수 있을 만큼 가볍습니다.",
    "Her voice sounds like her mother's.": "그녀의 목소리는 어머니의 목소리와 비슷합니다.",
    "We lined up outside the theater.": "우리는 극장 밖에 줄을 섰습니다.",
    "What does this sign mean?": "이 표지판은 무슨 뜻인가요?",
    "It was mean to laugh at his mistake.": "그의 실수를 비웃는 것은 못된 행동이었습니다.",
    "He lit the candle with a match.": "그는 성냥으로 촛불을 켰습니다.",
    "These shoes match your jacket.": "이 신발은 재킷과 잘 어울립니다.",
    "We discussed an important matter at school.": "학교에서 중요한 문제를 논의했습니다.",
    "Your opinion matters to our team.": "당신의 의견은 우리 팀에 중요합니다.",
    "A minute detail changed the whole design.": "아주 작은 세부 사항 하나가 전체 디자인을 바꾸었습니다.",
    "I miss my friends during the summer break.": "여름 방학 동안 친구들이 그립습니다.",
    "Hurry, or you will miss the bus.": "서두르지 않으면 버스를 놓칠 거예요.",
    "This building was once a small library.": "이 건물은 한때 작은 도서관이었습니다.",
    "We ordered soup and salad for lunch.": "점심으로 수프와 샐러드를 주문했습니다.",
    "Please put the cards in alphabetical order.": "카드를 알파벳순으로 놓아 주세요.",
    "The doctor spoke kindly to each patient.": "의사는 환자 한 명 한 명에게 친절하게 말했습니다.",
    "You can park your car behind the building.": "건물 뒤에 차를 주차할 수 있습니다.",
    "Everyone can take part in the school play.": "누구나 학교 연극에 참여할 수 있습니다.",
    "She plays the piano after dinner.": "그녀는 저녁 식사 후 피아노를 연주합니다.",
    "Our class is putting on a play next week.": "우리 반은 다음 주에 연극을 공연합니다.",
    "The new plant makes electric cars.": "새 공장은 전기차를 만듭니다.",
    "We planted flowers along the path.": "길을 따라 꽃을 심었습니다.",
    "He made an important point during the discussion.": "그는 토론 중에 중요한 요점을 짚었습니다.",
    "I wrapped a present for my younger sister.": "여동생에게 줄 선물을 포장했어요.",
    "The mayor presented her with an award.": "시장이 그녀에게 상을 수여했어요.",
    "Please describe the present situation.": "현재 상황을 설명해 주세요.",
    "Turn right at the next street.": "다음 교차로에서 우회전하세요.",
    "My right hand is cold.": "오른손이 시려요.",
    "I'll ring you when I get home.": "집에 도착하면 전화할게요.",
    "The wind rocked the boat gently.": "바람이 배를 부드럽게 흔들었습니다.",
    "The runners completed one round of the track.": "달리기 선수들은 트랙을 한 바퀴 돌았습니다.",
    "Her parents run a small bakery downtown.": "그녀의 부모님은 시내에서 작은 빵집을 운영합니다.",
    "The old computer still runs well.": "그 오래된 컴퓨터는 아직도 잘 작동합니다.",
    "She saves a little money every month.": "그녀는 매달 돈을 조금씩 저축합니다.",
    "The race was decided by one second.": "경주는 1초 차이로 승패가 갈렸습니다.",
    "The judge sentenced him to community service.": "판사는 그에게 사회봉사 명령을 내렸습니다.",
    "We heard a strange sound outside.": "밖에서 이상한 소리가 들렸습니다.",
    "They made a sound decision after careful thought.": "그들은 신중히 생각한 끝에 합리적인 결정을 내렸습니다.",
    "Astronauts conduct research in space.": "우주비행사들은 우주에서 연구를 수행합니다.",
    "The cat sprang onto the chair.": "고양이가 의자 위로 펄쩍 뛰어올랐습니다.",
    "A clear spring flows near the village.": "마을 근처에 맑은 샘물이 흐릅니다.",
    "I can't stand the noise in this room.": "이 방의 소음을 참을 수 없습니다.",
    "Texas is a large state in the United States.": "텍사스는 미국의 큰 주입니다.",
    "Please state your name clearly.": "이름을 분명하게 말씀해 주세요.",
    "This device stores thousands of photos.": "이 기기는 사진 수천 장을 저장합니다.",
    "They train every morning before school.": "그들은 매일 아침 학교에 가기 전에 훈련합니다.",
    "We watched the birds from the window.": "창문에서 새들을 지켜보았습니다.",
    "A large wave splashed over the boat.": "큰 파도가 배 위로 들이쳤어요.",
    "The villagers get water from a deep well.": "마을 사람들은 깊은 우물에서 물을 얻습니다.",
    "The lights work perfectly after the repair.": "수리 후에 조명이 완벽하게 작동합니다.",
    "You have my word that I will help.": "돕겠다고 약속할게요.",
    "Please number each page of your report.": "보고서의 각 페이지에 번호를 매겨 주세요.",
    "She answered every question clearly.": "그녀는 모든 질문에 분명하게 대답했습니다.",
    "The library is open until eight tonight.": "도서관은 오늘 밤 여덟 시까지 문을 엽니다.",
    "He practices the guitar every afternoon.": "그는 매일 오후 기타를 연습합니다.",
    "He studied the works of the Impressionist school.": "그는 인상주의 화파의 작품을 연구했습니다.",
    "The table shows how much rain fell each month.": "표에는 매달 내린 비의 양이 나와 있습니다.",
    "The committee decided to table the proposal.": "위원회는 그 제안의 논의를 보류하기로 했습니다.",
    "Their office is on the fifth story of the building.": "그들의 사무실은 건물 5층에 있습니다.",
    "The documents are locked in the office safe.": "서류는 사무실 금고에 잠겨 있습니다.",
    "We are short of time, so let's begin.": "시간이 부족하니 시작합시다.",
    "Can you time my run with a stopwatch?": "스톱워치로 제 달리기 시간을 재 주실래요?"
  };

  const curatedExampleData = `
apple|The apple rolled off the table, so Mia picked it up and washed it.|사과가 탁자에서 굴러 떨어져서 미아는 주워 씻었습니다.
book|I borrowed a book about space from the library and finished it in two days.|도서관에서 우주에 관한 책을 빌려 이틀 만에 다 읽었습니다.
boy|The boy wore his raincoat and walked to school.|남자아이는 우비를 입고 학교에 걸어갔습니다.
girl|The girl practiced her song every evening before the school concert.|그 여자아이는 학교 음악회를 앞두고 매일 저녁 노래를 연습했습니다.
school|Our school is collecting old books to donate to a children's hospital.|우리 학교는 어린이 병원에 기부할 헌책을 모으고 있습니다.
teacher|Our teacher gave us a hint when we got stuck on the puzzle.|우리가 퍼즐을 풀다가 막혔을 때 선생님이 힌트를 주셨습니다.
student|Every student wrote one question for the guest speaker.|학생들은 각자 초청 강연자에게 할 질문을 하나씩 적었습니다.
friend|My friend saved me a seat, so we could work on the project together.|친구가 자리를 맡아 두어서 우리는 함께 과제를 할 수 있었습니다.
family|My family takes turns cooking dinner when everyone is home.|우리 가족은 모두 집에 있을 때 돌아가며 저녁을 준비합니다.
mother|My mother showed me how to make soup with the vegetables from our garden.|어머니는 정원에서 딴 채소로 수프를 만드는 법을 알려 주셨습니다.
father|My father checks the tire pressure before we leave on a long drive.|아버지는 장거리 운전을 떠나기 전에 타이어 공기압을 확인하십니다.
sister|My older sister lent me her umbrella when it started raining after school.|방과 후 비가 내리기 시작하자 누나가 우산을 빌려 주었습니다.
brother|My younger brother is saving up for a used guitar.|제 남동생은 중고 기타를 사려고 돈을 모으고 있습니다.
house|The old house has a blue door and a small garden in the back.|그 오래된 집에는 파란 문과 뒤편의 작은 정원이 있습니다.
room|Please leave your shoes by the door so the room stays clean.|방을 깨끗하게 유지할 수 있도록 신발은 문 옆에 두세요.
door|Someone knocked on the door just as we sat down to eat.|우리가 막 식탁에 앉았을 때 누군가 문을 두드렸습니다.
window|We opened the window to let the cool evening air into the room.|저녁의 시원한 공기가 방 안으로 들어오도록 창문을 열었습니다.
table|We spread the map across the table and planned our bike route.|탁자 위에 지도를 펼쳐 놓고 자전거 경로를 계획했습니다.
chair|Grandpa pulled up a chair so he could read beside the fireplace.|할아버지는 벽난로 옆에서 책을 읽으려고 의자를 끌어오셨습니다.
bed|After the long hike, everyone was ready to go to bed early.|긴 하이킹을 마친 뒤 모두 일찍 잠자리에 들고 싶어 했습니다.
water|Bring a bottle of water because the trail has no drinking fountain.|산책로에는 식수대가 없으니 물 한 병을 가져오세요.
milk|She poured milk into the bowl before adding the cereal.|그녀는 시리얼을 넣기 전에 그릇에 우유를 부었습니다.
bread|We toasted the bread and topped it with eggs for breakfast.|아침으로 빵을 구워 달걀을 얹어 먹었습니다.
rice|Dad added a little water to the rice before turning on the rice cooker.|아빠는 밥솥을 켜기 전에 쌀에 물을 조금 더 넣으셨습니다.
egg|I cracked an egg into the pan and cooked it for breakfast.|아침으로 프라이팬에 달걀을 하나 깨 넣어 익혔습니다.
food|The food at the market smelled so good that we stopped for lunch.|시장 음식 냄새가 너무 좋아서 점심을 먹으러 들렀습니다.
cat|Our cat sits by the window whenever it hears birds outside.|우리 고양이는 밖에서 새소리가 들릴 때마다 창가에 앉습니다.
dog|The dog carried its ball back to Leo and wagged its tail.|개는 공을 레오에게 물어다 주고 꼬리를 흔들었습니다.
bird|A small bird built its nest in the tree outside my bedroom.|작은 새 한 마리가 내 침실 밖 나무에 둥지를 틀었습니다.
fish|We watched the fish swim under the bridge in the park.|공원 다리 아래에서 물고기들이 헤엄치는 모습을 지켜봤습니다.
horse|The horse slowed down when the path became rocky.|길이 울퉁불퉁해지자 말은 속도를 늦췄습니다.
tree|We rested in the shade of a tree while we ate our lunch.|점심을 먹으며 나무 그늘에서 쉬었습니다.
flower|A yellow flower bloomed beside the fence after the rain.|비가 온 뒤 울타리 옆에 노란 꽃이 피었습니다.
sun|The sun came out, and the wet playground began to dry.|해가 나자 젖었던 운동장이 마르기 시작했습니다.
moon|The moon looked bright above the lake, even though it was cloudy.|구름이 꼈는데도 호수 위의 달은 밝아 보였습니다.
star|We used a star chart to find the North Star.|별자리 지도를 이용해 북극성을 찾았습니다.
sky|The sky turned orange as the sun went down behind the hills.|해가 언덕 너머로 지면서 하늘이 주황빛으로 변했습니다.
rain|The rain filled our rain barrel, and we used the water for the plants.|빗물통에 비가 가득 차서 그 물을 식물에 주었습니다.
snow|Fresh snow covered the path, and our footprints showed where we had walked.|새로 내린 눈이 길을 덮어 우리가 걸어간 자리에 발자국이 남았습니다.
wind|The strong wind blew my hat off, and it landed beside the fence.|강한 바람에 모자가 날아가 울타리 옆에 떨어졌습니다.
day|We spent the day at the beach and came home before sunset.|해변에서 하루를 보내고 해가 지기 전에 집에 돌아왔습니다.
night|The campsite grew quiet at night, except for the sound of crickets.|밤이 되자 캠핑장은 귀뚜라미 소리만 빼고 조용해졌습니다.
morning|I pack my lunch the night before so my morning is less rushed.|아침에 서두르지 않도록 전날 밤 도시락을 챙겨 둡니다.
time|We left with plenty of time to get to the station.|역에 충분히 여유 있게 도착할 수 있도록 일찍 출발했습니다.
year|This year, our class is growing tomatoes for the school garden.|올해 우리 반은 학교 텃밭에서 토마토를 기르고 있습니다.
name|Write your name on the first page before you hand in the workbook.|학습지를 제출하기 전에 첫 페이지에 이름을 쓰세요.
hand|She raised her hand to answer the question about the story.|그녀는 이야기와 관련된 질문에 답하려고 손을 들었습니다.
head|Wear a helmet to protect your head when you ride your bike.|자전거를 탈 때 머리를 보호할 수 있도록 헬멧을 쓰세요.
eye|The doctor checked each eye with a small light during the exam.|진료 중 의사는 작은 조명으로 양쪽 눈을 하나씩 검사했습니다.
face|He wiped the paint from his face before taking the class photo.|그는 학급 사진을 찍기 전에 얼굴에 묻은 페인트를 닦았습니다.
foot|I stepped on a sharp shell, so my foot hurt for the rest of the walk.|날카로운 조개껍데기를 밟아서 산책을 마칠 때까지 발이 아팠습니다.
mouth|Cover your mouth when you cough, and wash your hands afterward.|기침할 때 입을 가리고 그 뒤에 손을 씻으세요.
leg|She stretched her leg gently after the soccer game.|축구 경기가 끝난 뒤 다리를 천천히 스트레칭했습니다.
car|We packed the car the night before our trip so we wouldn't have to rush in the morning.|아침에 서두르지 않으려고 여행 전날 밤 차에 짐을 실었습니다.
bus|The bus was late, so the students waited together at the bus stop.|버스가 늦어서 학생들은 정류장에서 함께 기다렸습니다.
train|We took the train because it was faster than driving in heavy traffic.|차가 많이 막혀 운전하는 것보다 빨라서 기차를 탔습니다.
bike|I put a light on my bike so drivers can see me after dark.|어두워진 뒤 운전자들이 저를 볼 수 있도록 자전거에 조명을 달았습니다.
ball|The ball bounced over the fence, so Maya asked her neighbor to throw it back.|공이 울타리를 넘어가서 마야는 이웃에게 공을 다시 던져 달라고 부탁했습니다.
game|Our team changed its strategy at halftime and won the game.|우리 팀은 하프타임에 전략을 바꾸고 경기에서 이겼습니다.
music|Soft music played in the café while we finished our homework.|우리가 숙제를 마치는 동안 카페에서는 잔잔한 음악이 흘렀습니다.
picture|She drew a picture of the mountain she could see from her window.|창문 너머로 보이는 산을 그림으로 그렸습니다.
toy|The toddler put each toy back in the box before bedtime.|어린아이는 잠자리에 들기 전에 장난감을 하나씩 상자에 도로 넣었습니다.
box|The box was so heavy that I needed help carrying it.|상자가 너무 무거워서 옮기는 데 도움이 필요했습니다.
bag|I keep an extra snack in my bag in case practice runs late.|연습이 늦게 끝날 때를 대비해 가방에 간식을 하나 더 넣어 둡니다.
cup|He held a cup of hot tea to warm his hands.|뜨거운 차가 담긴 컵을 쥐고 손을 녹였습니다.
clock|The clock in the classroom is five minutes fast.|교실 시계는 실제 시간보다 5분 빠릅니다.
park|We walked through the park and watched the ducks near the pond.|공원을 걸으며 연못가의 오리들을 구경했습니다.
city|The city added a new bus route to connect the library and the hospital.|시는 도서관과 병원을 잇는 새 버스 노선을 만들었습니다.
garden|Grandma grows herbs in the garden and uses them in her cooking.|할머니는 정원에서 허브를 길러 요리에 사용하십니다.
street|Look both ways before you cross the street, even at the crosswalk.|횡단보도에서도 길을 건너기 전에 양쪽을 살펴보세요.
be|I want to be a teacher someday.|언젠가 선생님이 되고 싶어요.
have|We have enough chairs for everyone.|모두가 앉을 의자가 충분히 있어요.
do|I do my science homework at the kitchen table after dinner.|저는 저녁 식사 후 식탁에서 과학 숙제를 합니다.
go|Let's go to the library before it closes at six.|도서관이 여섯 시에 문을 닫기 전에 같이 가요.
come|Come inside and warm up. It's getting cold out here.|안으로 들어와서 몸을 녹이세요. 밖이 점점 추워지고 있어요.
see|From the top of the hill, we could see the river winding through town.|언덕 꼭대기에서 강이 마을 사이로 굽이쳐 흐르는 모습이 보였습니다.
look|Look at the map before we leave.|출발하기 전에 지도를 보세요.
like|I like making paper airplanes and seeing how far they fly.|저는 종이비행기를 만들어 얼마나 멀리 나는지 보는 것을 좋아해요.
love|They love visiting their grandparents and hearing stories from the past.|그들은 조부모님을 찾아뵙고 옛날이야기를 듣는 것을 무척 좋아합니다.
want|I want to learn how to bake bread for the weekend picnic.|주말 소풍을 위해 빵 굽는 법을 배우고 싶습니다.
eat|We eat dinner together whenever everyone's schedule allows.|모두의 일정이 맞을 때마다 함께 저녁을 먹습니다.
drink|Drink some water before the race begins, not just after it ends.|경주가 끝난 뒤에만 물을 마시지 말고 시작 전에도 마시세요.
make|We used cardboard and tape to make a model of the solar system.|우리는 판지와 테이프를 사용해 태양계 모형을 만들었습니다.
play|The children played outside until the streetlights came on.|아이들은 가로등이 켜질 때까지 밖에서 놀았습니다.
read|I read a few pages every night before bed.|저는 매일 밤 자기 전에 책을 몇 쪽씩 읽어요.
write|Please write your answer in a complete sentence, not just one word.|한 단어만 쓰지 말고 완전한 문장으로 답을 쓰세요.
run|We run around the track twice to warm up before practice.|우리는 연습 전에 몸을 풀려고 트랙을 두 바퀴 뜁니다.
walk|We walked home together because the weather was nice.|날씨가 좋아서 함께 걸어서 집에 갔어요.
talk|The two friends talked about their plans while they waited for the bus.|두 친구는 버스를 기다리며 앞으로의 계획에 관해 이야기했습니다.
say|Please say the new word slowly so everyone can hear it clearly.|모두 잘 들을 수 있도록 새 단어를 천천히 말해 주세요.
listen|Listen to the instructions first, then open the envelope on your desk.|먼저 안내를 들은 다음 책상 위 봉투를 여세요.
hear|From the playground, I could hear the school band practicing.|운동장에서 학교 밴드가 연습하는 소리를 들을 수 있었어요.
help|Could you help me carry these books to the classroom?|이 책들을 교실까지 옮기는 것 좀 도와주실래요?
open|Open the window a little if the room feels too warm.|방이 너무 더우면 창문을 조금 여세요.
close|Close the gate behind you so the dog doesn't get out.|개가 밖으로 나가지 못하도록 지나간 뒤 대문을 닫아 주세요.
give|Could you give me a few more minutes?|몇 분만 더 주실 수 있을까요?
take|Take an umbrella in case it rains this afternoon.|오늘 오후에 비가 올 수도 있으니 우산을 가져가세요.
get|I got a message from my friend this morning.|오늘 아침 친구에게서 메시지를 받았어요.
know|I know the answer because we studied this example yesterday.|어제 이 예문을 공부해서 정답을 알고 있습니다.
think|Think carefully before you choose which topic to research.|조사할 주제를 고르기 전에 신중하게 생각하세요.
learn|We learned how bees help plants make seeds.|벌이 식물의 씨앗 형성을 어떻게 돕는지 배웠어요.
study|Nora studies in short sessions and takes a quick break between them.|노라는 짧게 나누어 공부하고 중간마다 잠깐씩 쉽니다.
work|My parents work at different hospitals, but they ride the bus together.|부모님은 서로 다른 병원에서 일하시지만 버스는 함께 타십니다.
sleep|I usually sleep for seven hours a night.|저는 보통 하루에 일곱 시간씩 자요.
sit|We sat by the window so we could watch the rain.|비가 내리는 모습을 보려고 창가에 앉았어요.
stand|Please stand behind the yellow line as the train arrives.|기차가 들어올 때 노란 선 뒤에 서 주세요.
buy|We bought fresh peaches at the farmers' market on Saturday.|토요일에 농산물 직거래 장터에서 신선한 복숭아를 샀어요.
find|I found my missing key under the notebook on my desk.|책상 위 공책 아래에서 잃어버린 열쇠를 찾았습니다.
live|My cousins live near the coast, so they can walk to the beach.|사촌들은 해안 근처에 살아서 해변까지 걸어갈 수 있습니다.
call|Call me when you reach the library, and I will meet you outside.|도서관에 도착하면 전화하세요. 밖에서 만날게요.
good|This is a good place to watch the sunset because the hill faces west.|이곳의 언덕은 서쪽을 향해 있어서 일몰을 보기 좋은 장소입니다.
bad|Leaving food outside is a bad idea because it attracts insects.|음식을 밖에 두면 벌레가 꼬이기 때문에 좋지 않습니다.
big|A big wave pushed the empty boat back toward the shore.|큰 파도가 빈 배를 다시 해안 쪽으로 밀었습니다.
small|We found a small shell tucked between two rocks.|두 바위 사이에 끼어 있는 작은 조개껍데기를 찾았습니다.
long|The long bridge crosses the river and connects the two villages.|그 긴 다리는 강을 건너 두 마을을 이어 줍니다.
short|The movie was short, but its ending gave us a lot to discuss.|영화는 짧았지만 결말에 관해 이야기할 거리가 많았습니다.
new|Our new neighbor introduced herself and invited us to her garden.|새로 이사 온 이웃이 자기소개를 하고 우리를 자신의 정원에 초대했습니다.
old|We found an old map in a drawer at my grandfather's house.|할아버지 댁 서랍에서 오래된 지도를 발견했습니다.
young|The young puppy stayed close to its mother in the noisy park.|어린 강아지는 시끄러운 공원에서 어미 곁에 붙어 있었습니다.
happy|Mia was happy when her class chose her story for the school paper.|미아는 반 친구들이 자신의 글을 학교 신문에 실을 글로 선정해 기뻤습니다.
sad|He felt sad when the team had to cancel its trip because of the storm.|폭풍 때문에 팀의 여행을 취소해야 하자 그는 슬펐습니다.
nice|It was nice of our neighbor to bring soup when Dad was sick.|아빠가 아프셨을 때 이웃이 수프를 가져다주셔서 고마웠습니다.
kind|The kind librarian helped the child find a book about dinosaurs.|친절한 사서가 아이가 공룡 책을 찾도록 도와주었습니다.
funny|The comedian told a funny story that made the whole room laugh.|코미디언이 재미있는 이야기를 해서 방 안의 모든 사람이 웃었습니다.
easy|The first question was easy, but the last one took us ten minutes.|첫 번째 문제는 쉬웠지만 마지막 문제를 푸는 데는 10분이 걸렸습니다.
hard|The ground was hard after a week without rain.|일주일 동안 비가 오지 않아 땅이 딱딱했습니다.
hot|The soup was too hot to eat, so we let it cool for a few minutes.|수프가 너무 뜨거워서 몇 분 동안 식혔습니다.
cold|My hands felt cold because I had left my gloves at home.|장갑을 집에 두고 와서 손이 시렸습니다.
warm|A warm blanket made the chilly evening much more comfortable.|따뜻한 담요 덕분에 쌀쌀한 저녁이 훨씬 편안해졌습니다.
cool|We sat under a tree to stay cool while the sun was high.|해가 높이 떠 있을 때 더위를 피하려고 나무 아래에 앉았습니다.
fast|The fast train reaches the next city in less than an hour.|빠른 기차를 타면 한 시간도 안 되어 다음 도시에 도착합니다.
slow|The slow elevator stopped at every floor on the way up.|느린 엘리베이터는 올라가는 동안 층마다 멈췄습니다.
clean|Make sure the jars are clean before you fill them with jam.|병에 잼을 담기 전에 병이 깨끗한지 확인하세요.
dirty|His shoes were dirty after he helped plant trees in the field.|들판에 나무 심는 일을 돕고 나서 그의 신발은 더러워졌습니다.
beautiful|We watched a beautiful sunset from the path above the beach.|해변 위쪽 산책로에서 아름다운 일몰을 감상했습니다.
pretty|She wore a pretty blue ribbon in her hair.|그녀는 머리에 예쁜 파란색 리본을 달았습니다.
strong|The strong rope held the tent in place during the windy night.|튼튼한 밧줄 덕분에 바람이 부는 밤에도 텐트가 제자리에 있었습니다.
weak|After the flu, he felt too weak to carry his school bag.|독감을 앓고 난 뒤 그는 책가방을 들기도 힘들 만큼 기운이 없었습니다.
hungry|We were hungry after practice, so we shared sandwiches on the bus.|연습 후 배가 고파 버스에서 샌드위치를 나눠 먹었습니다.
tired|I felt tired after the long walk, but the view was worth it.|오래 걸어서 피곤했지만 그 경치를 볼 만한 가치가 있었습니다.
`;

  const additionalCuratedExampleData = `
animal|The wildlife center cared for an injured animal until it could return to the forest.|야생동물 보호소는 다친 동물이 숲으로 돌아갈 수 있을 때까지 돌봐 주었습니다.
country|She learned how people in that country celebrate the first day of spring.|그녀는 그 나라 사람들이 봄의 첫날을 어떻게 기념하는지 배웠습니다.
language|Knowing another language helped Luis talk with his new neighbors.|다른 언어를 할 줄 아는 덕분에 루이스는 새 이웃들과 이야기를 나눌 수 있었습니다.
world|We discussed news from around the world in our social studies class.|사회 수업 시간에 세계 각지의 뉴스를 토론했습니다.
people|Many people brought reusable bags to the neighborhood market.|많은 사람이 동네 시장에 재사용할 수 있는 가방을 가져왔습니다.
person|The first person to finish the puzzle helped the others.|퍼즐을 가장 먼저 푼 사람이 다른 사람들을 도와주었습니다.
place|We found a quiet place near the lake to eat our lunch.|호수 근처에서 조용히 점심을 먹을 만한 곳을 찾았습니다.
problem|Instead of blaming each other, the team worked together to solve the problem.|팀원들은 서로를 탓하는 대신 힘을 합쳐 문제를 해결했습니다.
question|Her question about the experiment helped the class notice a missing step.|실험에 관한 그녀의 질문 덕분에 반 친구들은 빠진 단계가 있다는 것을 알아차렸습니다.
answer|The answer was in the final paragraph, not in the chart.|정답은 도표가 아니라 마지막 문단에 있었습니다.
idea|Jamal had the idea of turning the empty lot into a community garden.|자말은 빈터를 주민들이 함께 가꾸는 텃밭으로 만들자는 생각을 했습니다.
story|Grandpa told us a story about the first time he saw the ocean.|할아버지는 처음 바다를 보셨을 때의 이야기를 들려주셨습니다.
word|I looked up the word in a dictionary because I wasn't sure what it meant.|뜻을 잘 몰라 사전에서 그 단어를 찾아봤습니다.
letter|She wrote a letter to thank the volunteers who cleaned the beach.|그녀는 해변을 청소한 자원봉사자들에게 감사 편지를 썼습니다.
number|Write the number of each page in the top-right corner.|각 페이지의 번호를 오른쪽 위 모서리에 적으세요.
example|The teacher gave an example that showed how to use the new rule.|선생님은 새 규칙을 어떻게 쓰는지 보여 주는 예를 들었습니다.
reason|The reason the plants wilted was that no one watered them over the weekend.|식물이 시든 이유는 주말 동안 아무도 물을 주지 않았기 때문이었습니다.
result|The result of the survey surprised us because most students preferred walking.|대부분의 학생이 걷는 것을 더 좋아해 설문 결과는 우리를 놀라게 했습니다.
change|A small change to the schedule gave everyone more time for lunch.|일정을 조금 바꾸자 모두에게 점심시간이 더 생겼습니다.
minute|The bus will arrive in five minutes, so we should wait by the stop.|버스가 5분 후에 도착하니 정류장에서 기다리는 게 좋겠습니다.
hour|After an hour of practice, the band could play the song without stopping.|한 시간 연습한 뒤 악단은 멈추지 않고 곡을 연주할 수 있었습니다.
week|We visit the library once a week to choose books for our reading group.|독서 모임에서 읽을 책을 고르러 일주일에 한 번 도서관에 갑니다.
month|The club raised enough money in one month to buy new sports equipment.|동아리는 한 달 만에 새 운동 장비를 살 만큼의 돈을 모았습니다.
holiday|During the winter holiday, we stayed with our cousins in the mountains.|겨울 방학 동안 산에 사는 사촌 집에서 지냈습니다.
weather|The weather changed quickly, so we moved the picnic indoors.|날씨가 갑자기 바뀌어 소풍 장소를 실내로 옮겼습니다.
season|Each season brings a different kind of bird to the wetlands.|계절마다 습지에 찾아오는 새의 종류가 달라집니다.
spring|In spring, the students plant vegetables and watch them grow.|봄이 되면 학생들은 채소를 심고 자라는 모습을 지켜봅니다.
summer|We swim in the lake during summer, when the water is warmest.|물이 가장 따뜻한 여름에 호수에서 수영합니다.
autumn|In autumn, the leaves turn red and gold along the mountain road.|가을이 되면 산길을 따라 나뭇잎이 빨갛고 노랗게 물듭니다.
winter|The roads can become slippery in winter, so the driver slowed down.|겨울에는 도로가 미끄러워질 수 있어 운전자가 속도를 줄였습니다.
river|The river rose after heavy rain, and the town closed the path beside it.|폭우 뒤 강물이 불어나자 마을은 강변 산책로를 폐쇄했습니다.
mountain|We started climbing the mountain before sunrise to avoid the afternoon heat.|오후 더위를 피하려고 해 뜨기 전에 산을 오르기 시작했습니다.
beach|We collected plastic bottles from the beach before the tide came in.|밀물이 들어오기 전에 해변에서 플라스틱병을 주웠습니다.
forest|A marked trail leads through the forest to a small waterfall.|표지된 산책로를 따라 숲을 지나면 작은 폭포가 나옵니다.
island|The family took a ferry to the island and rented bicycles there.|가족은 배를 타고 섬으로 가서 자전거를 빌렸습니다.
ocean|Scientists study the ocean to understand how its temperature is changing.|과학자들은 바닷물 온도가 어떻게 변하는지 알아보려고 대양을 연구합니다.
earth|Plants need sunlight, water, and healthy soil from the earth to grow.|식물이 자라려면 햇빛과 물, 땅에서 얻는 건강한 흙이 필요합니다.
plant|This plant grows best near a sunny window and needs water twice a week.|이 식물은 햇볕이 잘 드는 창가에서 가장 잘 자라며 일주일에 두 번 물을 줘야 합니다.
health|Regular sleep and exercise can make a big difference to your health.|규칙적인 수면과 운동은 건강에 큰 차이를 가져올 수 있습니다.
hospital|The new hospital has a quiet room where families can rest.|새 병원에는 가족들이 쉴 수 있는 조용한 방이 있습니다.
doctor|The doctor listened to my breathing and asked when the cough began.|의사는 제 호흡을 듣고 기침이 언제 시작됐는지 물었습니다.
medicine|Take this medicine with food, unless your doctor tells you otherwise.|의사가 달리 지시하지 않았다면 이 약은 음식과 함께 복용하세요.
computer|I saved my project on the computer before the battery ran out.|배터리가 다 되기 전에 컴퓨터에 과제를 저장했습니다.
internet|The school uses the internet to share homework with families.|학교는 인터넷을 통해 가정에 숙제를 안내합니다.
email|I sent an email to the museum to ask about its opening hours.|박물관 개관 시간을 물어보려고 이메일을 보냈습니다.
phone|My phone battery was low, so I used the map at the station instead.|휴대전화 배터리가 부족해 역에 있는 지도를 대신 사용했습니다.
office|The office closes at five, but the library stays open later.|사무실은 다섯 시에 문을 닫지만 도서관은 더 늦게까지 엽니다.
store|We compared prices at two stores before buying the backpack.|배낭을 사기 전에 두 가게의 가격을 비교했습니다.
market|At the market, the farmer explained how she grew the strawberries.|시장에서 농부는 딸기를 어떻게 길렀는지 설명해 주었습니다.
money|He put some money aside each week to pay for his art class.|그는 미술 수업료를 내려고 매주 돈을 조금씩 모았습니다.
price|The price of the bus ticket includes a transfer to the subway.|버스 요금에는 지하철 환승 비용이 포함되어 있습니다.
job|Her first job at the bakery taught her how to serve customers.|빵집에서 한 첫 일은 그녀에게 손님 응대법을 가르쳐 주었습니다.
vacation|We planned a quiet vacation so everyone could rest after exams.|시험이 끝난 뒤 모두 쉴 수 있도록 조용한 휴가를 계획했습니다.
festival|At the town festival, local musicians performed beside the food stalls.|마을 축제에서 지역 음악가들이 음식 가판대 옆에서 공연했습니다.
museum|The museum lets visitors handle objects that are safe to touch.|그 박물관에서는 만져도 되는 유물을 관람객이 직접 다뤄 볼 수 있습니다.
library|The library set up a reading corner for children near the window.|도서관은 창가에 어린이용 독서 공간을 마련했습니다.
science|Our science project tested which soil helped bean seeds grow fastest.|우리 과학 과제는 어떤 흙에서 콩 씨앗이 가장 빨리 자라는지 시험했습니다.
history|The guide explained how the old bridge changed the town's history.|안내자는 오래된 다리가 마을의 역사를 어떻게 바꾸었는지 설명했습니다.
art|The students used recycled paper to create art for the school hallway.|학생들은 재활용 종이로 학교 복도에 전시할 예술 작품을 만들었습니다.
energy|Turning off unused lights saves energy at home and at school.|사용하지 않는 조명을 끄면 집과 학교에서 에너지를 절약할 수 있습니다.
ask|Before we left, I asked the guide where the mountain trail began.|출발하기 전에 산길이 어디서 시작하는지 안내자에게 물었습니다.
begin|The movie will begin as soon as everyone finds a seat.|모두 자리를 찾으면 영화가 시작됩니다.
believe|I believe her story because she showed us the photograph she took.|그녀가 직접 찍은 사진을 보여 주어서 그 이야기를 믿습니다.
bring|Please bring your library card so you can borrow the book today.|오늘 책을 빌릴 수 있도록 도서관 카드를 가져오세요.
build|The volunteers will build a ramp so everyone can enter the garden.|누구나 정원에 들어올 수 있도록 자원봉사자들이 경사로를 만들 예정입니다.
carry|He carried the groceries upstairs while his sister opened the door.|여동생이 문을 여는 동안 그는 식료품을 위층으로 날랐습니다.
choose|You can choose either the blue folder or the green one for your report.|보고서에 파란색 폴더나 초록색 폴더 중 하나를 고르면 됩니다.
climb|We climbed the steps slowly and stopped to admire the view.|천천히 계단을 올라가며 멈춰 서서 경치를 감상했습니다.
decide|After comparing both routes, we decided to take the train.|두 경로를 비교한 뒤 기차를 타기로 결정했습니다.
draw|The map helped us draw a clear route from the school to the park.|지도를 참고해 학교에서 공원까지 가는 경로를 명확하게 그렸습니다.
drive|My aunt drives carefully when the road is wet or icy.|이모는 도로가 젖거나 얼었을 때 조심해서 운전합니다.
enjoy|We enjoyed the concert because the musicians invited the audience to sing.|음악가들이 관객에게 함께 노래하자고 해서 공연을 즐겁게 보았습니다.
explain|Could you explain why the plants need sunlight to grow?|식물이 자라는 데 햇빛이 필요한 이유를 설명해 주시겠어요?
feel|I feel more confident speaking English after practicing with my partner.|짝과 연습한 뒤 영어로 말하는 데 자신감이 더 생겼습니다.
finish|She finished her science report early and helped her partner check his.|그녀는 과학 보고서를 일찍 끝내고 짝의 보고서 확인을 도왔습니다.
follow|Follow the blue signs through the station to find the museum exit.|역 안의 파란 표지판을 따라가면 박물관 출구가 나옵니다.
forget|Don't forget to return the keys to the front desk before you leave.|떠나기 전에 열쇠를 안내 데스크에 돌려주는 것을 잊지 마세요.
grow|The young trees grew quickly after the community planted them by the river.|주민들이 강가에 심은 어린 나무들은 빠르게 자랐습니다.
hope|We hope the rain stops before the outdoor concert begins.|야외 음악회가 시작하기 전에 비가 그치기를 바랍니다.
invite|They invited their new neighbors to join them for dinner.|그들은 새 이웃들을 저녁 식사에 초대했습니다.
join|Several students joined the cleanup after they saw the littered beach.|쓰레기가 널린 해변을 본 학생 몇 명이 정화 활동에 참여했습니다.
keep|Keep your ticket until the end of the trip in case an inspector asks.|검표원이 확인할 수도 있으니 여행이 끝날 때까지 표를 가지고 계세요.
leave|We left the campsite cleaner than we found it.|우리는 캠핑장을 처음 왔을 때보다 더 깨끗하게 정리하고 떠났습니다.
meet|Let's meet beside the information desk at half past two.|두 시 반에 안내 데스크 옆에서 만납시다.
move|The family moved closer to the school so the children could walk.|아이들이 걸어 다닐 수 있도록 가족은 학교 가까이로 이사했습니다.
need|You need a helmet and a light to ride safely after sunset.|해가 진 뒤 안전하게 자전거를 타려면 헬멧과 등이 필요합니다.
order|We ordered vegetable soup because it was the warmest meal on the menu.|메뉴 중 가장 따뜻한 음식이라 채소 수프를 주문했습니다.
pass|The hikers passed a small waterfall before reaching the campsite.|등산객들은 캠핑장에 도착하기 전에 작은 폭포를 지나갔습니다.
practice|Our choir practices twice a week before the spring concert.|우리 합창단은 봄 음악회를 앞두고 일주일에 두 번 연습합니다.
remember|I remember visiting this museum with my grandmother when I was little.|어렸을 때 할머니와 이 박물관을 방문했던 기억이 납니다.
send|Please send me the address so I can find the meeting place.|모임 장소를 찾을 수 있도록 주소를 보내 주세요.
show|The guide showed us a photograph of the village before the bridge was built.|안내자는 다리가 놓이기 전 마을 사진을 보여 주었습니다.
spend|We spent the afternoon making signs for the neighborhood cleanup.|오후 내내 동네 청소에 쓸 표지판을 만들었습니다.
start|The runners started slowly and saved their energy for the final lap.|달리기 선수들은 천천히 출발해 마지막 바퀴를 위해 힘을 아꼈습니다.
teach|My grandfather taught me to recognize birds by their songs.|할아버지는 새들의 노래로 새를 알아보는 법을 가르쳐 주셨습니다.
travel|They traveled by train so they could enjoy the scenery along the coast.|해안 풍경을 즐기려고 기차를 타고 여행했습니다.
try|If the first recipe is too spicy, try adding a little yogurt.|첫 번째 조리법이 너무 매콤하면 요구르트를 조금 넣어 보세요.
understand|The diagram made it easier to understand how the water cycle works.|도표 덕분에 물의 순환이 어떻게 이루어지는지 이해하기 쉬웠습니다.
visit|We visited the history museum to learn about the town's first settlers.|마을의 초기 정착민에 대해 배우려고 역사 박물관을 방문했습니다.
wait|We waited under the station roof until the rain became lighter.|비가 잦아들 때까지 역 지붕 아래에서 기다렸습니다.
wear|Wear comfortable shoes because the museum tour lasts two hours.|박물관 관람이 두 시간 동안 이어지니 편한 신발을 신으세요.
win|Our class won the garden contest because every student helped.|학생 모두가 힘을 보태 우리 반이 정원 대회에서 우승했습니다.
wish|I wish you good luck in the spelling contest tomorrow.|내일 철자 대회에서 행운을 빌어요.
borrow|May I borrow your ruler to draw a straight line on my map?|지도에 곧은 선을 그리게 자를 빌려도 될까요?
return|Please return the camera to the desk after you finish taking pictures.|사진을 다 찍은 뒤 카메라를 데스크에 돌려주세요.
share|The neighbors shared their garden tools so everyone could plant flowers.|이웃들은 모두 꽃을 심을 수 있도록 정원 도구를 함께 사용했습니다.
afraid|The child was afraid of the dark hallway, so her brother walked with her.|아이는 어두운 복도를 무서워해서 오빠가 함께 걸어 주었습니다.
angry|Dad was angry when he saw the broken window, but he listened to our explanation.|아빠는 깨진 창문을 보고 화가 나셨지만 우리의 설명을 들어 주셨습니다.
bright|The bright classroom made it easy to read the map on the wall.|교실이 밝아서 벽에 걸린 지도를 읽기 쉬웠습니다.
careful|Be careful with the glass jar because it is full of hot soup.|유리병에 뜨거운 수프가 가득하니 조심해서 다루세요.
careless|A careless mistake on the map sent us to the wrong entrance.|지도에 표시를 잘못하는 바람에 우리는 엉뚱한 입구로 갔습니다.
comfortable|These comfortable shoes kept my feet from hurting on the long walk.|이 편한 신발 덕분에 오래 걸어도 발이 아프지 않았습니다.
dangerous|It is dangerous to swim here when the current is strong.|물살이 강할 때 이곳에서 수영하는 것은 위험합니다.
different|The two birds look similar, but their songs sound different.|두 새는 비슷해 보이지만 노랫소리는 다릅니다.
difficult|The last question was difficult, so we checked the example in our notes.|마지막 문제는 어려워서 노트에 있는 예를 확인했습니다.
excited|The children were excited to see their drawings displayed at the museum.|아이들은 자신들의 그림이 박물관에 전시된 것을 보고 신이 났습니다.
famous|The town is famous for its spring festival and handmade kites.|그 마을은 봄 축제와 수제 연로 유명합니다.
friendly|Our friendly guide answered every question during the forest walk.|친절한 안내자는 숲길을 걷는 동안 모든 질문에 답해 주었습니다.
healthy|A healthy lunch with vegetables helped us stay focused in class.|채소가 든 건강한 점심을 먹으니 수업에 집중하기 좋았습니다.
important|It is important to check the weather before planning a mountain hike.|산행을 계획하기 전에 날씨를 확인하는 것이 중요합니다.
interesting|The museum's map showed an interesting path through the old neighborhood.|박물관 지도에는 옛 동네를 지나는 흥미로운 길이 표시되어 있었습니다.
popular|That hiking trail is popular, so we arrived early to find a parking spot.|그 하이킹 코스는 인기가 많아 주차 자리를 찾으려고 일찍 도착했습니다.
quiet|We found a quiet corner of the library to practice our presentation.|발표 연습을 하려고 도서관의 조용한 구석을 찾았습니다.
ready|The students were ready to begin as soon as the bell rang.|종이 울리자 학생들은 바로 시작할 준비가 되어 있었습니다.
rich|The rich soil near the river helps the vegetables grow well.|강 근처의 비옥한 흙은 채소가 잘 자라도록 돕습니다.
safe|The children stayed in a safe area while the workers repaired the road.|작업자들이 도로를 수리하는 동안 아이들은 안전한 구역에 머물렀습니다.
same|We took the same trail home, but the sunset made it look different.|같은 산책로로 돌아왔지만 해넘이 때문에 길이 다르게 보였습니다.
special|Our class made a special card for the librarian who was retiring.|우리 반은 퇴직하는 사서 선생님을 위해 특별한 카드를 만들었습니다.
surprised|I was surprised to find a note from my friend inside the library book.|도서관 책 안에서 친구의 쪽지를 발견해 놀랐습니다.
surprising|The most surprising part of the trip was seeing dolphins near the boat.|여행에서 가장 놀라웠던 것은 배 근처에서 돌고래를 본 일이었습니다.
useful|The pocket map was useful when my phone lost its signal.|휴대전화 신호가 끊겼을 때 주머니에 넣은 지도가 유용했습니다.
usual|Unlike our usual route, this path passes through the old market.|평소 다니던 길과 달리 이 경로는 옛 시장을 통과합니다.
wonderful|We had a wonderful view of the valley from the top of the trail.|산책로 꼭대기에서 계곡의 멋진 풍경을 볼 수 있었습니다.
worried|Mom was worried when the bus did not arrive at its usual time.|버스가 평소 시간에 오지 않자 엄마는 걱정하셨습니다.
local|The local bakery uses apples grown on farms outside the town.|그 지역 빵집은 마을 외곽 농장에서 재배한 사과를 사용합니다.
necessary|A ticket is necessary to enter the concert hall.|음악회장에 들어가려면 표가 필요합니다.
possible|It is possible to finish the project today if we divide the work.|일을 나누어 하면 오늘 과제를 끝내는 것이 가능합니다.
simple|The instructions were simple enough for everyone to follow.|설명이 누구나 따라 할 수 있을 만큼 간단했습니다.
terrible|A terrible storm knocked down branches and blocked the road.|심한 폭풍이 나뭇가지를 쓰러뜨리고 도로를 막았습니다.
thirsty|After the long bike ride, we were thirsty and stopped for water.|자전거를 오래 탄 뒤 목이 말라 물을 마시려고 멈췄습니다.
`;

  const advancedCuratedExampleData = `
ability|Her ability to explain difficult ideas helped the younger students understand the lesson.|어려운 생각을 설명하는 그녀의 능력 덕분에 어린 학생들이 수업을 이해할 수 있었습니다.
advantage|One advantage of taking the train is that you can read instead of watching the road.|기차를 타면 길을 보는 대신 책을 읽을 수 있다는 장점이 있습니다.
attention|The guide asked everyone to pay attention before the boat left the dock.|배가 선착장을 떠나기 전에 안내자는 모두에게 주의를 기울여 달라고 했습니다.
behavior|The teacher praised the class for its respectful behavior during the guest's talk.|선생님은 초청 강연 중 예의 바르게 행동한 반을 칭찬하셨습니다.
challenge|Learning to speak in front of a crowd was a challenge, but she kept practicing.|많은 사람 앞에서 말하는 것은 어려운 일이었지만 그녀는 계속 연습했습니다.
choice|You have a choice between joining the art club and helping with the school newspaper.|미술 동아리에 가입하거나 학교 신문 제작을 도울 수 있습니다.
community|The community came together to repair the playground after the storm.|폭풍이 지나간 뒤 주민들이 힘을 모아 놀이터를 수리했습니다.
condition|The old bridge is still in good condition because workers inspect it every year.|작업자들이 매년 점검하기 때문에 오래된 다리는 아직 상태가 좋습니다.
culture|The festival introduced visitors to the music and culture of the island.|축제는 방문객들에게 그 섬의 음악과 문화를 소개했습니다.
decision|After reviewing the costs, the committee made a decision to repair the roof.|비용을 검토한 뒤 위원회는 지붕을 수리하기로 결정했습니다.
development|The development of a new battery made the electric bus cheaper to operate.|새 배터리의 개발로 전기 버스의 운행 비용이 낮아졌습니다.
education|A good education can help people make informed choices throughout their lives.|좋은 교육은 사람들이 평생에 걸쳐 충분한 정보를 바탕으로 선택하도록 도울 수 있습니다.
effect|The new lights had an immediate effect on how safe the path felt at night.|새 조명은 밤길이 얼마나 안전하게 느껴지는지에 즉각적인 영향을 주었습니다.
environment|Carrying a reusable bottle is a simple way to help protect the environment.|재사용 물병을 가지고 다니는 것은 환경을 보호하는 간단한 방법입니다.
experience|Volunteering at the animal shelter was an experience that changed how he saw pets.|동물 보호소 봉사는 그가 반려동물을 바라보는 방식을 바꿔 놓은 경험이었습니다.
fact|Before sharing the article, check each fact against a reliable source.|그 기사를 공유하기 전에 각 사실을 신뢰할 수 있는 출처와 대조해 보세요.
freedom|The students had the freedom to choose a topic that mattered to them.|학생들은 자신에게 중요한 주제를 자유롭게 고를 수 있었습니다.
government|The government announced a plan to make public buses more accessible.|정부는 대중교통 버스의 접근성을 높일 계획을 발표했습니다.
knowledge|Her knowledge of local birds helped the group identify the call in the trees.|지역 새에 대한 그녀의 지식 덕분에 일행은 나무에서 나는 울음소리의 주인을 알아냈습니다.
memory|The smell of cinnamon brought back a memory of baking with my grandmother.|계피 향은 할머니와 함께 빵을 굽던 기억을 떠올리게 했습니다.
opportunity|The summer program gave him an opportunity to study marine life up close.|여름 프로그램은 그에게 해양 생물을 가까이서 연구할 기회를 주었습니다.
opinion|In my opinion, the city should add more trees along busy streets.|제 생각에는 시에서 번화한 거리 주변에 나무를 더 심어야 합니다.
population|The population of the coastal town grows during the summer tourist season.|해안 마을의 인구는 여름 관광철에 늘어납니다.
purpose|The purpose of the survey was to learn how students travel to school.|설문 조사의 목적은 학생들이 어떻게 학교에 다니는지 알아보는 것이었습니다.
quality|We checked the quality of the water before opening the beach to swimmers.|해수욕장을 개방하기 전에 물의 수질을 확인했습니다.
relationship|The relationship between sleep and concentration became clear in the study.|그 연구에서는 수면과 집중력 사이의 관계가 분명하게 드러났습니다.
research|The research team compared water samples from the river and the lake.|연구팀은 강과 호수에서 채취한 물 표본을 비교했습니다.
responsibility|Taking care of the class plants is a responsibility we share each week.|학급 식물을 돌보는 일은 우리가 매주 나누어 맡는 책임입니다.
society|A fair society gives people a chance to participate in decisions that affect them.|공정한 사회는 사람들에게 자신에게 영향을 미치는 결정에 참여할 기회를 줍니다.
technology|The museum uses technology to let visitors explore a virtual version of the ancient city.|박물관은 기술을 활용해 관람객이 고대 도시를 가상으로 둘러볼 수 있게 합니다.
tradition|It is a family tradition to make dumplings together before the new year.|새해 전에 가족이 함께 만두를 빚는 것이 우리 집의 전통입니다.
value|The old camera has little market value, but it is valuable to our family.|그 오래된 카메라는 시장 가치는 낮지만 우리 가족에게는 소중합니다.
violence|The school teaches students how to settle disagreements without violence.|학교에서는 학생들에게 폭력 없이 의견 충돌을 해결하는 법을 가르칩니다.
wildlife|The new road includes a tunnel so wildlife can cross beneath it safely.|야생동물이 안전하게 길 아래로 지나갈 수 있도록 새 도로에 터널을 만들었습니다.
resource|Clean water is a limited resource, so the town asks residents not to waste it.|깨끗한 물은 한정된 자원이므로 마을은 주민들에게 물을 아껴 달라고 요청합니다.
economy|Tourism supports the local economy by creating jobs at hotels and restaurants.|관광업은 호텔과 식당의 일자리를 만들어 지역 경제를 뒷받침합니다.
industry|The fishing industry changed after new rules were introduced to protect young fish.|어린 물고기를 보호하는 새 규정이 도입된 뒤 어업이 달라졌습니다.
material|The artist chose a light material that would be easy to carry to the exhibition.|작가는 전시장까지 옮기기 쉽도록 가벼운 재료를 골랐습니다.
method|This method saves water by delivering it directly to the roots of each plant.|이 방법은 식물의 뿌리에 직접 물을 보내 물을 절약합니다.
opposite|The pharmacy is on the opposite side of the street from the bus stop.|약국은 버스 정류장 맞은편에 있습니다.
achievement|Finishing the marathon was a major achievement after months of training.|몇 달 동안 훈련한 끝에 마라톤을 완주한 것은 큰 성취였습니다.
argument|Their argument ended when they checked the instructions and found the answer.|설명서를 확인해 답을 찾자 그들의 논쟁은 끝났습니다.
communication|Clear communication helped the rescue team coordinate its search.|명확한 의사소통 덕분에 구조대는 수색 작업을 조율할 수 있었습니다.
competition|She entered the science competition with a model of a water filter.|그녀는 정수기 모형을 만들어 과학 경연 대회에 참가했습니다.
consequence|One consequence of cutting down the trees was that the hillside began to erode.|나무를 베어 낸 결과 언덕의 흙이 침식되기 시작했습니다.
solution|The class found a solution by sharing the equipment instead of buying more.|반 학생들은 장비를 더 사는 대신 함께 사용해 해결책을 찾았습니다.
standard|The safety standard requires every cyclist to wear a helmet on the course.|안전 기준에 따라 코스에 있는 자전거 이용자는 모두 헬멧을 써야 합니다.
treatment|The doctor explained the treatment and answered the family's questions.|의사는 치료 방법을 설명하고 가족들의 질문에 답했습니다.
wealth|The country's wealth comes partly from the natural resources beneath its land.|그 나라의 부는 일부가 국토 아래에 있는 천연자원에서 나옵니다.
feature|The best feature of the new app is that it works without an internet connection.|새 앱의 가장 좋은 특징은 인터넷 연결 없이도 작동한다는 점입니다.
achieve|She achieved her goal by practicing a little every day instead of cramming.|그녀는 벼락치기 대신 매일 조금씩 연습해 목표를 이루었습니다.
affect|A late-night screen can affect how easily you fall asleep.|늦은 밤 화면을 보면 잠드는 데 영향을 받을 수 있습니다.
allow|The pass allows visitors to enter the garden more than once in a day.|이 이용권으로 방문객은 하루에 한 번 넘게 정원에 들어갈 수 있습니다.
appear|A rainbow appeared over the field after the afternoon shower.|오후에 소나기가 내린 뒤 들판 위로 무지개가 나타났습니다.
avoid|We took a side street to avoid the traffic near the stadium.|경기장 근처의 교통 체증을 피하려고 골목길로 갔습니다.
cause|Leaving the freezer door open can cause the food inside to thaw.|냉동실 문을 열어 두면 안에 있는 음식이 녹을 수 있습니다.
compare|The class compared two maps to see how the coastline had changed.|반 학생들은 해안선이 어떻게 달라졌는지 알아보려고 지도 두 장을 비교했습니다.
consider|Before choosing a college, consider the courses and the cost of living.|대학을 고르기 전에 전공 수업과 생활비를 고려하세요.
create|The students created a short video to explain how to sort household waste.|학생들은 가정 쓰레기 분리배출 방법을 설명하는 짧은 영상을 만들었습니다.
describe|Use specific details to describe what you observed during the experiment.|실험 중 관찰한 내용을 묘사할 때는 구체적인 세부 정보를 사용하세요.
develop|The team is developing a low-cost filter for communities without clean water.|그 팀은 깨끗한 물이 부족한 지역을 위해 저렴한 필터를 개발하고 있습니다.
discover|Researchers discovered a new nesting site while tracking the birds.|연구자들은 새들을 추적하다 새로운 둥지를 발견했습니다.
encourage|Her coach encouraged her to try again after the first attempt failed.|첫 시도가 실패한 뒤 코치는 그녀에게 다시 도전하라고 격려했습니다.
establish|The town established a fund to help families after the flood.|마을은 홍수 피해를 입은 가족을 돕기 위한 기금을 마련했습니다.
exist|Several species of wild orchids exist only in this mountain region.|야생 난초 몇 종은 이 산악 지역에만 서식합니다.
improve|Adding short breaks helped improve the students' focus during long lessons.|짧은 휴식 시간을 넣자 긴 수업 동안 학생들의 집중력이 향상되었습니다.
include|Please include the source of each photograph in your report.|보고서에 사진마다 출처를 표시하세요.
increase|The city planted shade trees to reduce the heat as summer temperatures increase.|여름 기온이 오르자 시는 더위를 줄이려고 그늘 나무를 심었습니다.
influence|Friends can influence the music we listen to and the hobbies we try.|친구들은 우리가 듣는 음악과 새로 해 보는 취미에 영향을 줄 수 있습니다.
involve|The project will involve students, teachers, and families from the neighborhood.|그 프로젝트에는 동네의 학생, 교사, 가족들이 참여할 예정입니다.
manage|She manages the community garden and keeps a schedule for watering.|그녀는 공동체 텃밭을 관리하며 물 주는 일정을 정리합니다.
offer|The library offers free computer classes for adults on Saturday mornings.|도서관은 토요일 아침마다 성인을 위한 무료 컴퓨터 수업을 제공합니다.
produce|This farm produces enough vegetables to supply three local schools.|이 농장은 지역 학교 세 곳에 공급할 만큼의 채소를 생산합니다.
protect|A fence protects the young trees from animals and passing bicycles.|울타리는 어린 나무를 동물과 자전거로부터 보호합니다.
provide|The guide provided each hiker with a map and an emergency contact number.|안내자는 등산객마다 지도와 비상 연락처를 제공했습니다.
realize|I realized I had taken the wrong bus when we reached the airport.|공항에 도착해서야 버스를 잘못 탔다는 것을 깨달았습니다.
reduce|Using both sides of each sheet can reduce the amount of paper we waste.|종이의 양면을 모두 사용하면 낭비되는 종이를 줄일 수 있습니다.
remain|Only a few seats remain, so please reserve yours before Friday.|남은 자리가 몇 개뿐이니 금요일 전에 예약해 주세요.
require|The application will require your address and a contact phone number.|신청서에는 주소와 연락 가능한 전화번호가 필요합니다.
respond|The company responded to customers' questions within one business day.|회사는 영업일 기준 하루 안에 고객 문의에 답변했습니다.
solve|The engineers solved the drainage problem by changing the slope of the path.|기술자들은 길의 경사를 바꾸어 배수 문제를 해결했습니다.
support|Local businesses supported the festival by donating food and supplies.|지역 업체들은 음식과 물품을 기부해 축제를 지원했습니다.
suggest|The report suggests taking the train because it produces less pollution.|보고서는 오염을 덜 일으키므로 기차를 이용하라고 제안합니다.
suppose|Suppose the power goes out; where can we find a flashlight?|정전이 된다고 가정해 봅시다. 손전등은 어디서 찾을 수 있을까요?
survive|Some desert plants survive for months with very little rain.|어떤 사막 식물은 비가 거의 오지 않아도 몇 달 동안 살아남습니다.
accept|The club accepts new members who can attend the weekly meetings.|그 동아리는 주간 모임에 참석할 수 있는 새 회원을 받습니다.
argue|The neighbors argued about the fence until they agreed to share the repair cost.|이웃들은 수리비를 함께 부담하기로 할 때까지 울타리 문제로 논쟁했습니다.
attend|More than a hundred families attended the school's open house.|백 가구가 넘는 가족이 학교 공개 행사에 참석했습니다.
communicate|The team used clear signals to communicate during the noisy field exercise.|팀원들은 시끄러운 야외 훈련 중 명확한 신호로 의사소통했습니다.
contribute|Each student contributed one idea to the class plan for reducing waste.|학생들은 쓰레기를 줄이기 위한 학급 계획에 각자 아이디어를 하나씩 보탰습니다.
aware|Many shoppers are aware that reusable bags help reduce plastic waste.|많은 소비자는 재사용 가방이 플라스틱 쓰레기를 줄이는 데 도움이 된다는 것을 알고 있습니다.
basic|The course teaches basic first-aid skills that can help in an emergency.|이 수업에서는 응급 상황에 도움이 되는 기본 응급처치 기술을 가르칩니다.
certain|Certain plants attract bees, while others are pollinated by the wind.|어떤 식물은 벌을 끌어들이고 다른 식물은 바람을 통해 수분됩니다.
common|It is common for the trail to be muddy after several days of rain.|비가 며칠 내린 뒤 산책로가 진흙탕이 되는 것은 흔한 일입니다.
complex|The problem looked complex, but the diagram helped us understand each step.|그 문제는 복잡해 보였지만 도표 덕분에 각 단계를 이해할 수 있었습니다.
confident|After several rehearsals, he felt confident enough to give the speech.|여러 차례 연습한 뒤 그는 자신 있게 연설할 수 있었습니다.
creative|The students found a creative way to reuse the boxes from the delivery.|학생들은 배달 상자를 재사용할 창의적인 방법을 찾아냈습니다.
current|The current schedule lists the bus times for weekdays and weekends.|현재 시간표에는 평일과 주말의 버스 시간이 나와 있습니다.
effective|The new study plan was effective because it included regular review sessions.|새 학습 계획은 정기적인 복습 시간을 포함해 효과적이었습니다.
essential|Clean water is essential for the health of people, animals, and plants.|깨끗한 물은 사람과 동물, 식물의 건강에 필수적입니다.
excellent|Her excellent notes helped the whole group prepare for the history test.|그녀가 정리한 훌륭한 노트 덕분에 모둠 전체가 역사 시험을 준비할 수 있었습니다.
global|The class discussed how global warming affects weather in different regions.|반 학생들은 지구 온난화가 여러 지역의 날씨에 미치는 영향을 토론했습니다.
individual|Each individual learner can choose a reading pace that feels comfortable.|학습자 각자는 자신에게 편한 독서 속도를 선택할 수 있습니다.
likely|Dark clouds make it likely that we will need to move the game indoors.|먹구름을 보니 경기를 실내로 옮겨야 할 가능성이 큽니다.
major|The new bridge is a major improvement for people traveling between the towns.|새 다리는 두 마을 사이를 이동하는 사람들에게 큰 개선입니다.
modern|The modern library has quiet study rooms and a small recording booth.|현대식 도서관에는 조용한 학습실과 작은 녹음 부스가 있습니다.
natural|The park uses natural materials to build paths that blend into the forest.|공원은 숲과 어우러지는 산책로를 만들 때 천연 재료를 사용합니다.
ordinary|An ordinary walk home became memorable when we saw a family of foxes.|평범한 귀갓길 산책은 여우 가족을 본 뒤 기억에 남는 일이 되었습니다.
personal|Keep personal information private when you post photos online.|온라인에 사진을 올릴 때 개인정보를 비공개로 유지하세요.
physical|Regular physical activity can improve sleep and lower stress.|규칙적인 신체 활동은 수면을 개선하고 스트레스를 줄일 수 있습니다.
positive|The teacher gave positive feedback that helped him revise his essay.|선생님은 그가 글을 고치는 데 도움이 되는 긍정적인 조언을 해 주셨습니다.
practical|The guide gave practical advice for packing light on a weeklong trip.|안내서는 일주일 여행에서 짐을 가볍게 꾸리는 실용적인 조언을 제공했습니다.
private|The counselor offered a private room where students could talk freely.|상담 선생님은 학생들이 편하게 이야기할 수 있는 개인 상담실을 제공했습니다.
recent|A recent report shows that more families are using the new bike path.|최근 보고서에 따르면 더 많은 가족이 새 자전거 도로를 이용하고 있습니다.
serious|The serious injury kept the player off the field for several weeks.|심각한 부상 때문에 그 선수는 몇 주 동안 경기에 나서지 못했습니다.
similar|The two recipes are similar, but one uses yogurt instead of cream.|두 조리법은 비슷하지만 하나는 크림 대신 요구르트를 사용합니다.
specific|Please give a specific example to support your opinion in the essay.|글에서 의견을 뒷받침할 구체적인 예를 들어 주세요.
successful|The successful fundraiser paid for new books in the school library.|성공적인 모금 행사로 학교 도서관에 새 책을 마련할 수 있었습니다.
traditional|The family served a traditional meal made from recipes passed down for generations.|그 가족은 여러 세대에 걸쳐 전해진 조리법으로 전통 음식을 차렸습니다.
valuable|The experience was valuable because it taught us how to work as a team.|팀으로 일하는 법을 배웠기에 그 경험은 값졌습니다.
statistical|The statistical analysis controlled for age and location before comparing the survey results.|통계 분석에서는 설문 결과를 비교하기 전에 나이와 지역의 영향을 통제했습니다.
structural|Inspectors found structural damage in the bridge supports after the heavy storm.|점검관들은 큰 폭풍이 지나간 뒤 다리 지지대에서 구조적 손상을 발견했습니다.
subjective|The judge explained that the award was subjective and depended on each reviewer's interpretation.|심사위원은 수상이 주관적이며 심사위원마다 해석이 달라질 수 있다고 설명했습니다.
subsequent|Subsequent tests confirmed that the new filter removed more particles from the water.|후속 검사에서 새 필터가 물속의 입자를 더 많이 제거한다는 사실이 확인되었습니다.
substantial|The charity received substantial donations, allowing it to reopen the neighborhood clinic.|그 자선 단체는 상당한 기부금을 받아 동네 진료소를 다시 열 수 있었습니다.
systematic|The team took a systematic approach, checking each machine against the same safety list.|팀은 같은 안전 점검표에 따라 기계를 하나씩 확인하는 체계적인 접근법을 택했습니다.
valid|Your ticket is valid for any train that leaves before midnight.|이 표는 자정 전에 출발하는 모든 열차에서 유효합니다.
verifiable|The article relies on verifiable records rather than anonymous online claims.|그 기사는 익명의 온라인 주장 대신 검증 가능한 기록을 근거로 삼습니다.
versatile|A versatile camera lens let the photographer capture both portraits and wide landscapes.|다재다능한 카메라 렌즈 덕분에 사진작가는 인물 사진과 넓은 풍경을 모두 촬영할 수 있었습니다.
visible|The lighthouse remained visible from the boat even after the coastline disappeared in the fog.|해안선이 안개에 가려진 뒤에도 배에서는 등대가 보였습니다.
abstracted|The abstracted diagram shows the main stages without including every technical detail.|추상화된 도표는 모든 기술적 세부 사항을 담지 않고 주요 단계를 보여 줍니다.
ambiguous|The directions were ambiguous, so we called the museum to confirm which entrance to use.|안내가 모호해서 어느 입구를 이용해야 하는지 박물관에 전화해 확인했습니다.
approximate|The map gives an approximate travel time, but traffic may add another twenty minutes.|지도에는 대략적인 이동 시간이 표시되어 있지만 교통 상황에 따라 20분 더 걸릴 수 있습니다.
assertive|Her assertive response made it clear that the team needed more time to finish the work safely.|그녀는 단호하게 답하며 팀이 안전하게 일을 마치려면 시간이 더 필요하다고 분명히 밝혔습니다.
authoritative|The guide is an authoritative source because its recommendations are based on years of field research.|그 안내서는 수년간의 현장 연구를 바탕으로 권고 사항을 제시하므로 신뢰할 만한 자료입니다.
autocratic|The autocratic director made every decision alone and discouraged staff from questioning the plan.|독재적인 책임자는 모든 결정을 혼자 내리고 직원들이 계획에 의문을 제기하지 못하게 했습니다.
authoritarian|The novel portrays an authoritarian government that monitors public speech and restricts the press.|그 소설은 대중의 발언을 감시하고 언론을 제한하는 권위주의 정부를 그립니다.
bilateral|The two countries signed a bilateral agreement to share research on clean energy.|두 나라는 청정에너지 연구를 공유하기 위한 양자 협정을 체결했습니다.
biological|The researchers studied biological changes in the plants after weeks without rain.|연구진은 몇 주 동안 비가 내리지 않은 뒤 식물에 나타난 생물학적 변화를 연구했습니다.
biomedical|The biomedical team designed a safer device to monitor a patient's heart rhythm.|생의학 연구팀은 환자의 심장 박동을 관찰할 더 안전한 기기를 설계했습니다.
chemical|A chemical reaction released heat when the two liquids were mixed.|두 액체를 섞자 화학 반응으로 열이 발생했습니다.
chronological|The historian arranged the letters in chronological order to trace how the events unfolded.|역사학자는 사건의 전개를 추적하기 위해 편지들을 연대순으로 정리했습니다.
civic|The students joined a civic project that helped residents make the local park more accessible.|학생들은 주민들이 동네 공원을 더 편리하게 이용하도록 돕는 시민 프로젝트에 참여했습니다.
colonial|The museum examines how colonial rule changed the region's language, economy, and borders.|박물관은 식민 통치가 그 지역의 언어, 경제, 국경을 어떻게 바꾸었는지 살펴봅니다.
constitutional|The court reviewed whether the new law was constitutional before it could take effect.|법원은 새 법이 시행되기 전에 헌법에 부합하는지 심리했습니다.
controversial|The proposal remained controversial because residents disagreed about its cost and long-term effects.|주민들이 비용과 장기적인 영향에 대해 의견이 엇갈려 그 제안은 계속 논란이 되었습니다.
corporate|The company published a corporate policy explaining how it would reduce waste across its offices.|그 회사는 모든 사무실에서 폐기물을 줄이는 방법을 설명하는 기업 정책을 발표했습니다.
democratic|The club used a democratic process, giving every member a chance to vote on the venue.|그 동아리는 모든 회원에게 장소 투표 기회를 주는 민주적인 절차를 따랐습니다.
demographic|The report compares demographic changes in the city by age group and neighborhood.|그 보고서는 연령대와 동네별로 도시의 인구 통계 변화를 비교합니다.
derivative|The artist created a derivative work that acknowledged the original design while adding a new perspective.|그 예술가는 원작 디자인을 밝히면서 새로운 관점을 더한 파생 작품을 만들었습니다.
`;

  const curatedExamples = new Map();
  [curatedExampleData, additionalCuratedExampleData, advancedCuratedExampleData].forEach(function (data) {
    data.trim().split(/\n/).forEach(function (line) {
      const fields = line.split("|");
      if (fields.length === 3) curatedExamples.set(fields[0], { example: fields[1], exampleKo: fields[2] });
    });
  });

  const extraVocabulary = window.JINI_EXTRA_VOCABULARY || {};
  Object.keys(extraVocabulary).forEach(function (level) {
    Object.keys(extraVocabulary[level]).forEach(function (partOfSpeech) {
      if (!raw[level]) throw new Error("Unknown vocabulary level: " + level);
      if (!examples[partOfSpeech]) throw new Error("Unknown part of speech: " + partOfSpeech);
      raw[level][partOfSpeech] = (raw[level][partOfSpeech] || "") + "\n" + extraVocabulary[level][partOfSpeech];
    });
  });

  const result = [];
  let exampleIndex = 0;
  Object.keys(raw).forEach(function (level) {
    Object.keys(raw[level]).forEach(function (partOfSpeech) {
      raw[level][partOfSpeech].trim().split(/\n/).forEach(function (line) {
        const fields = line.trim().split("|");
        if (fields.length !== 3) return;
        const curatedExample = curatedExamples.get(fields[0]);
        const example = curatedExample ? curatedExample.example : examples[partOfSpeech](fields[0], exampleIndex, level);
        let exampleKo;
        if (curatedExample) {
          exampleKo = curatedExample.exampleKo;
        } else if (partOfSpeech === "noun") {
          exampleKo = nounExampleTranslations[fields[0]];
          if (!exampleKo) {
            const meaning = primaryMeaning(fields[2]);
            const templates = levelNounKoreanTemplates[level] || nounKoreanTemplates;
            exampleKo = templates[exampleIndex % templates.length]
              .replace(/\{obj\}/g, meaning + koreanParticle(meaning))
              .replace(/\{subj\}/g, meaning + koreanSubjectParticle(meaning))
              .replace(/\{meaning\}/g, meaning);
          }
        } else if (partOfSpeech === "verb") {
          exampleKo = verbExampleTranslations[fields[0]] ||
            verbKoreanTemplates[exampleIndex % verbKoreanTemplates.length].replace(/\{word\}/g, fields[0]);
        } else {
          const meaning = primaryMeaning(fields[2]);
          const templates = levelAdjectiveKoreanTemplates[level] || adjectiveKoreanTemplates;
          exampleKo = templates[exampleIndex % templates.length]
            .replace(/\{word\}/g, fields[0])
            .replace(/\{meaning\}/g, meaning);
        }
        exampleIndex += 1;
        result.push({
          level: level,
          partOfSpeech: partOfSpeech,
          word: fields[0],
          ipa: "/" + fields[1] + "/",
          meaning: fields[2],
          example: example,
          exampleKo: exampleKo,
          // 공통 문장 틀과 실제 개별 예문을 구별합니다.
          exampleReviewed: Boolean(curatedExample)
        });
      });
    });
  });

  const alternateSenses = {
    dull: [{"meaning":"지루한, 재미없는","example":"The movie was so dull that I almost fell asleep."},{"meaning":"날이 무딘","example":"This knife is too dull to cut tomatoes."},{"meaning":"(통증이) 둔한","example":"I had a dull ache in my back."}],
    golden: [{"meaning":"절호의, 아주 좋은 (golden opportunity)","example":"This is a golden opportunity to learn something new."}],
    plastic: [{"meaning":"플라스틱 (명사)","example":"This chair is made of recycled plastic."}],
    metallic: [{"meaning":"금속 같은 맛 (metallic taste)","example":"The water had a metallic taste."}],
    prickly: [{"meaning":"신경질적인, 예민한","example":"He gets prickly when people criticize his work."}],
    bumpy: [{"meaning":"순탄하지 않은","example":"It was a bumpy start to the project."}],
    sticky: [{"meaning":"곤란한, 난처한 (sticky situation)","example":"We're in a sticky situation."}],
    muddy: [{"meaning":"(물이) 흙탕물인, 탁한","example":"The river was muddy after the rain."}],
    leafy: [{"meaning":"잎이 많은 (leafy greens: 잎채소)","example":"I try to eat leafy greens every day."}],
    rocky: [{"meaning":"순탄하지 않은, 불안정한","example":"They had a rocky relationship at first."}],
    sunny: [{"meaning":"밝고 쾌활한 (성격)","example":"She has a sunny personality."}],
    foggy: [{"meaning":"머리가 멍한","example":"My head feels foggy this morning."}],
    icy: [{"meaning":"냉담한, 쌀쌀맞은","example":"She gave him an icy look."}],
    lukewarm: [{"meaning":"미온적인, 열의가 없는","example":"The idea received a lukewarm response."}],
    bland: [{"meaning":"특색 없는, 재미없는","example":"The room looked bland without any decorations."}],
    crunchy: [{"meaning":"바삭바삭한","example":"The cookies are nice and crunchy."}],
    juicy: [{"meaning":"(고기가) 육즙이 풍부한","example":"The chicken was tender and juicy."}],
    rotten: [{"meaning":"형편없는, 아주 나쁜","example":"We had rotten luck with the weather."}],
    calm: [{"meaning":"잔잔한, 고요한","example":"The sea was calm in the morning."},{"meaning":"진정시키다, 진정하다 (calm down)","example":"Take a deep breath and calm down."}],
    thankful: [{"meaning":"~해서 다행이라고 느끼는 (thankful that)","example":"I'm thankful that no one was hurt."}],
    grateful: [{"meaning":"~에게 감사하는 (grateful to)","example":"I'm grateful to you for your support."}],
    amazed: [{"meaning":"~에 감탄한 (amazed at)","example":"I was amazed at how beautiful the view was."}],
    disappointed: [{"meaning":"~에 실망한 (disappointed with)","example":"I was disappointed with the service."}],
    embarrassed: [{"meaning":"~하기가 부끄러운 (embarrassed to)","example":"I was too embarrassed to ask for help."}],
    delighted: [{"meaning":"기꺼이 ~하는 (delighted to)","example":"I'd be delighted to join you."}],
    crowded: [{"meaning":"~으로 가득 찬 (crowded with)","example":"The street was crowded with tourists."}],
    jealous: [{"meaning":"~을 질투하는, 부러워하는 (jealous of)","example":"I'm a little jealous of your new bike."}],
    busy: [{"meaning":"(장소가) 붐비는","example":"The station is busy in the morning."}],
    free: [{"meaning":"시간이 있는, 한가한","example":"Are you free this afternoon?"},{"meaning":"자유롭게 하다, 풀어 주다 (동사)","example":"They freed the bird from the net."}],
    heavy: [{"meaning":"(비가) 많이 내리는; (교통량이) 많은","example":"Heavy rain delayed our flight."}],
    thick: [{"meaning":"(액체가) 걸쭉한","example":"The soup is too thick."}],
    thin: [{"meaning":"(사람이) 마른","example":"He was tall and thin."}],
    wide: [{"meaning":"활짝, 크게 (부사)","example":"Open your mouth wide."}],
    flat: [{"meaning":"아파트 (명사, 영국식)","example":"She rents a small flat in London."},{"meaning":"(타이어의) 바람이 빠진","example":"We got a flat tire on the way home."}],
    rough: [{"meaning":"힘든, 고된","example":"I had a rough day at work."},{"meaning":"대략적인","example":"Can you give me a rough estimate?"}],
    dry: [{"meaning":"말리다, 마르다 (동사)","example":"Please dry your hands with a towel."}],
    boiling: [{"meaning":"끓고 있는","example":"Add the pasta to the boiling water."}],
    stale: [{"meaning":"(공기가) 탁한","example":"Open a window to let the stale air out."}],
    raw: [{"meaning":"가공되지 않은 (raw materials)","example":"The factory buys raw materials from local suppliers."}],
    bitter: [{"meaning":"원망하는, 억울해하는","example":"He felt bitter about losing his job."}],
    miniature: [{"meaning":"소형 모형, 축소판 (명사)","example":"The museum displays a miniature of the old castle."}],
    dim: [{"meaning":"어둡게 하다 (동사)","example":"They dimmed the lights before the movie began."}],
    sparkling: [{"meaning":"탄산이 든 (sparkling water)","example":"Would you like still or sparkling water?"}],
    glowing: [{"meaning":"극찬하는, 매우 긍정적인","example":"The new restaurant received glowing reviews."}],
    happy: [{"meaning":"기꺼이 ~하는 (happy to)","example":"I'm happy to help you with your homework."}],
    funny: [{"meaning":"이상한, 수상한","example":"There's a funny smell in the kitchen."}],
    easy: [{"meaning":"무리하지 않다, 편하게 지내다 (take it easy)","example":"Take it easy and get some rest."}],
    hot: [{"meaning":"매운 (특히 음식)","example":"This sauce is too hot for me."}],
    cold: [{"meaning":"감기 (명사)","example":"I think I'm coming down with a cold."}],
    warm: [{"meaning":"따뜻하게 하다, 데우다 (동사)","example":"Can you warm the milk for me?"}],
    slow: [{"meaning":"속도를 늦추다 (slow down)","example":"Slow down near the school."}],
    pretty: [{"meaning":"꽤, 상당히 (부사)","example":"The restaurant was pretty busy last night."}],
    strong: [{"meaning":"(맛·향 등이) 강한, 진한","example":"I prefer strong coffee in the morning."}],
    weak: [{"meaning":"(신호 등이) 약한","example":"The Wi-Fi signal is weak in this room."}],
    tired: [{"meaning":"~에 싫증이 난 (tired of)","example":"I'm tired of hearing the same excuse."}],
    tall: [{"meaning":"높은 (건물 등)","example":"There is a tall building near the station."}],
    low: [{"meaning":"(가격·수치가) 낮은","example":"The store offers low prices."}],
    large: [{"meaning":"(수나 양이) 많은","example":"A large number of people came to the event."}],
    little: [{"meaning":"거의 없는 (불가산명사 앞)","example":"We have little time left."},{"meaning":"조금 (a little)","example":"Add a little milk to the coffee."}],
    full: [{"meaning":"배부른","example":"I'm full, so I don't need dessert."}],
    empty: [{"meaning":"비우다 (동사)","example":"Please empty the trash can."}],
    sick: [{"meaning":"메스꺼운 (feel sick)","example":"I felt sick on the boat."},{"meaning":"~에 진절머리가 난 (sick of)","example":"I'm sick of waiting in line."}],
    dark: [{"meaning":"어둠 (명사)","example":"The children were afraid of the dark."}],
    soft: [{"meaning":"(소리·목소리가) 작은, 부드러운","example":"She spoke in a soft voice."}],
    sweet: [{"meaning":"상냥한, 다정한","example":"That was sweet of you to call."}],
    fresh: [{"meaning":"(공기 등이) 신선한, 상쾌한","example":"Let's go outside for some fresh air."}],
    favorite: [{"meaning":"가장 좋아하는 것 (명사)","example":"This song is one of my favorites."}],
    next: [{"meaning":"~의 바로 옆에 (next to)","example":"The pharmacy is next to the bank."}],
    early: [{"meaning":"일찍 (부사)","example":"We arrived early to get good seats."}],
    late: [{"meaning":"늦게 (부사)","example":"I went to bed late last night."}],
    wrong: [{"meaning":"잘못되다 (go wrong)","example":"Something went wrong with my computer."}],
    doodle: [{"meaning":"낙서, 끄적인 그림 (명사)","example":"There are little doodles in the margin of my notebook."}],
    wrap: [{"meaning":"몸에 감다, 두르다","example":"She wrapped a scarf around her neck."}],
    tie: [{"meaning":"넥타이 (명사)","example":"He wore a blue tie to work."},{"meaning":"동점, 무승부 (명사)","example":"The game ended in a tie."}],
    knot: [{"meaning":"매듭 (명사)","example":"There is a knot in my shoelace."}],
    zip: [{"meaning":"지퍼 (명사, 주로 영국식)","example":"The zip on my bag is broken."}],
    button: [{"meaning":"단추, 버튼 (명사)","example":"Press the button to open the door."}],
    buckle: [{"meaning":"버클, 잠금쇠 (명사)","example":"The buckle on my belt is broken."}],
    unlock: [{"meaning":"잠재력 등을 열어 주다, 발휘하게 하다","example":"Reading can unlock your imagination."}],
    switch: [{"meaning":"스위치 (명사)","example":"The light switch is next to the door."},{"meaning":"켜다, 끄다 (switch on/off)","example":"Please switch off the lights before you leave."}],
    plug: [{"meaning":"플러그 (명사)","example":"The plug won't fit this outlet."}],
    press: [{"meaning":"언론, 언론계 (명사)","example":"She answered questions from the press."}],
    click: [{"meaning":"딸깍 소리가 나다","example":"The door clicked shut."}],
    scroll: [{"meaning":"두루마리 (명사)","example":"The museum has an ancient scroll."}],
    copy: [{"meaning":"복사본, 책 한 부 (명사)","example":"Can I have a copy of the report?"}],
    paste: [{"meaning":"풀, 반죽처럼 걸쭉한 물질 (명사)","example":"Mix the flour and water into a smooth paste."}],
    upload: [{"meaning":"업로드, 파일 전송 (명사, /ˈʌpˌloʊd/)","example":"The upload is almost complete."}],
    sign: [{"meaning":"표지판, 표시 (명사)","example":"Follow the signs to the exit."},{"meaning":"징후, 조짐 (명사)","example":"Dark clouds are a sign of rain."}],
    mail: [{"meaning":"우편물 (명사)","example":"Did we get any mail today?"}],
    text: [{"meaning":"문자 메시지 (명사)","example":"I got a text from my dad."},{"meaning":"글, 본문 (명사)","example":"Read the text and answer the questions."}],
    dial: [{"meaning":"다이얼, 돌리는 조절 장치 (명사)","example":"Turn the dial to set the temperature."}],
    hang: [{"meaning":"친구와 시간을 보내다, 어울리다 (hang out)","example":"We often hang out after school."}],
    clap: [{"meaning":"손뼉 소리 (명사)","example":"I heard a loud clap behind me."}],
    applaud: [{"meaning":"칭찬하다, 높이 평가하다","example":"We applaud her efforts to help others."}],
    bow: [{"meaning":"활 (명사, /boʊ/)","example":"He learned to shoot with a bow and arrow."}],
    skip: [{"meaning":"건너뛰다, 거르다","example":"Don't skip breakfast before school."}],
    hop: [{"meaning":"재빨리 올라타다 (hop on)","example":"Hop on the bus before it leaves."}],
    leap: [{"meaning":"큰 도약, 비약 (명사)","example":"This discovery was a leap forward in medicine."}],
    stumble: [{"meaning":"우연히 발견하다 (stumble upon)","example":"I stumbled upon an old photo."}],
    trip: [{"meaning":"여행 (명사)","example":"We're planning a trip to Busan."}],
    land: [{"meaning":"땅, 육지 (명사)","example":"After a week at sea, we finally saw land."},{"meaning":"일자리 등을 얻다","example":"She landed a new job last month."}],
    balance: [{"meaning":"균형 (명사)","example":"He lost his balance and fell."},{"meaning":"잔액 (명사)","example":"I checked my bank balance."}],
    good: [{"meaning":"~을 잘하는 (good at)","example":"She's good at math."},{"meaning":"~에 좋은 (good for)","example":"Walking is good for your health."}],
    bad: [{"meaning":"~에 해로운 (bad for)","example":"Too much sugar is bad for your teeth."}],
    long: [{"meaning":"오랫동안 (부사)","example":"Have you been waiting long?"}],
    old: [{"meaning":"나이가 ~인 (나이 표현)","example":"My dog is three years old."}],
    sketch: [{"meaning":"스케치, 밑그림 (명사)","example":"He made a quick sketch of the building."}],
    notice: [{"meaning":"공지, 안내문 (명사)","example":"There is a notice on the front door."}],
    glance: [{"meaning":"흘끗 봄 (명사)","example":"She took a quick glance at the menu."}],
    blink: [{"meaning":"불빛이 깜박이다","example":"The red light on the device is blinking."}],
    cough: [{"meaning":"기침 (명사)","example":"I've had a cough for a few days."}],
    cheer: [{"meaning":"기운을 북돋우다 (cheer up)","example":"I brought some flowers to cheer her up."}],
    whisper: [{"meaning":"속삭임 (명사)","example":"She spoke in a whisper."}],
    hide: [{"meaning":"숨다","example":"The children hid behind the sofa."}],
    guard: [{"meaning":"경비원 (명사)","example":"Ask the security guard for directions."}],
    adopt: [{"meaning":"채택하다, 도입하다","example":"The company adopted a new policy."}],
    bathe: [{"meaning":"목욕하다","example":"She likes to bathe before going to bed."}],
    blossom: [{"meaning":"꽃 (명사)","example":"The tree is covered with white blossoms."}],
    sprout: [{"meaning":"싹 (명사)","example":"Tiny green sprouts appeared in the pot."}],
    harvest: [{"meaning":"수확, 수확량 (명사)","example":"The farmers had a good harvest this year."}],
    weed: [{"meaning":"잡초 (명사)","example":"There are weeds growing between the stones."}],
    freeze: [{"meaning":"얼다","example":"The lake freezes in winter."},{"meaning":"움직임을 멈추다","example":"I froze when I heard the sudden noise."}],
    swallow: [{"meaning":"제비 (명사)","example":"A swallow flew over the garden."}],
    serve: [{"meaning":"고객에게 서비스를 제공하다","example":"This store serves hundreds of customers every day."},{"meaning":"복무하다","example":"He served in the army for two years."}],
    spread: [{"meaning":"퍼지다","example":"The news spread quickly through the office."},{"meaning":"펼치다","example":"She spread a blanket on the grass."}],
    peel: [{"meaning":"과일 껍질 (명사)","example":"Put the banana peel in the compost bin."}],
    slice: [{"meaning":"얇은 조각 (명사)","example":"Would you like a slice of cake?"}],
    mix: [{"meaning":"혼합물, 섞인 것 (명사)","example":"The salad contains a mix of fresh vegetables."}],
    stir: [{"meaning":"감정을 불러일으키다","example":"The song stirred memories of my childhood."}],
    spill: [{"meaning":"쏟아지다","example":"Coffee spilled onto my shirt."},{"meaning":"유출 (명사)","example":"The oil spill polluted the beach."}],
    pour: [{"meaning":"비가 쏟아지다","example":"It's pouring outside."}],
    polish: [{"meaning":"다듬다, 완성도를 높이다","example":"I need to polish my speech before tomorrow."}],
    wipe: [{"meaning":"물티슈, 닦는 데 쓰는 천 (명사)","example":"Use a wet wipe to clean your hands."}],
    scratch: [{"meaning":"긁힌 자국 (명사)","example":"There is a scratch on my car door."}],
    tap: [{"meaning":"수도꼭지 (명사, 주로 영국식)","example":"Turn off the tap while brushing your teeth."}],
    shake: [{"meaning":"악수하다 (shake hands)","example":"They shook hands after the meeting."}],
    twist: [{"meaning":"예상 밖의 전개 (명사)","example":"The movie has a surprising twist at the end."}],
    bend: [{"meaning":"굽은 곳 (명사)","example":"Slow down before the bend in the road."}],
    stretch: [{"meaning":"늘어나다, 늘리다","example":"This fabric stretches easily."}],
    sail: [{"meaning":"돛 (명사)","example":"The wind filled the sails."}],
    row: [{"meaning":"줄, 열 (명사)","example":"We sat in the front row at the concert."}],
    pedal: [{"meaning":"페달 (명사)","example":"Press the brake pedal gently."}],
    exit: [{"meaning":"출구 (명사)","example":"Where is the nearest emergency exit?"}],
    step: [{"meaning":"단계 (명사)","example":"Follow these three simple steps."}],
    slide: [{"meaning":"미끄럼틀 (명사)","example":"The children took turns going down the slide."},{"meaning":"발표 자료의 한 장 (명사)","example":"Let's move on to the next slide."}],
    roll: [{"meaning":"두루마리, 한 롤 (명사)","example":"We need a new roll of paper towels."},{"meaning":"작은 빵 (명사)","example":"I had a warm bread roll with my soup."}],
    lift: [{"meaning":"제한을 해제하다","example":"The city lifted the parking ban."}],
    drag: [{"meaning":"화면에서 끌어 이동시키다","example":"Drag the file into this folder."}],
    trade: [{"meaning":"무역 (명사)","example":"The two countries increased their trade."}],
    rescue: [{"meaning":"구조 (명사)","example":"The rescue took several hours."}],
    record: [{"meaning":"녹음하다, 녹화하다","example":"I recorded the lecture on my phone."},{"meaning":"기록 (명사 /ˈrekərd/)","example":"She broke the school record for the 100-meter race."}],
    experiment: [{"meaning":"실험 (명사 /ɪkˈsperəmənt/)","example":"We did an experiment in science class."}],
    multiply: [{"meaning":"번식하다","example":"Bacteria multiply quickly in warm conditions."}],
    spell: [{"meaning":"마법 주문 (명사)","example":"The wizard cast a magic spell."}],
    review: [{"meaning":"검토하다","example":"Could you review my report before I send it?"},{"meaning":"후기, 평론 (명사)","example":"I read a few reviews before buying the camera."}],
    organize: [{"meaning":"행사를 기획하다, 준비하다","example":"We organized a welcome party for the new students."}],
    arrange: [{"meaning":"준비하다, 일정을 잡다","example":"I'll arrange a meeting for next week."}],
    sort: [{"meaning":"종류 (명사)","example":"What sort of music do you like?"}],
    weigh: [{"meaning":"무게가 ~이다","example":"This bag weighs about five kilograms."}],
    measure: [{"meaning":"조치, 대책 (명사)","example":"The school introduced new safety measures."}],
    drop: [{"meaning":"떨어지다, 내려가다","example":"The temperature drops quickly at night."}],
    taste: [{"meaning":"~한 맛이 나다","example":"This soup tastes a little salty."}],
    smell: [{"meaning":"냄새가 나다","example":"Something smells delicious in here."}],
    rest: [{"meaning":"나머지 (the rest)","example":"I'll finish the rest of the work tomorrow."}],
    check: [{"meaning":"계산서 (미국식 명사)","example":"Could we have the check, please?"}],
    count: [{"meaning":"중요하다","example":"Every minute counts in an emergency."}],
    touch: [{"meaning":"감동시키다","example":"Her kindness touched my heart."}],
    stop: [{"meaning":"정류장 (명사)","example":"The next bus stop is near the library."}],
    turn: [{"meaning":"차례 (명사)","example":"It's your turn to choose a song."},{"meaning":"~해지다","example":"The leaves turn yellow in fall."}],
    ride: [{"meaning":"차를 타고 가는 일, 승차 (명사)","example":"Thanks for the ride home."}],
    use: [{"meaning":"사용, 용도 (명사, 발음 /juːs/)","example":"This room is for staff use only."}],
    pick: [{"meaning":"꽃이나 열매를 따다","example":"We picked apples at the orchard."}],
    fix: [{"meaning":"정하다 (날짜·시간 등)","example":"Let's fix a date for the next meeting."}],
    paint: [{"meaning":"페인트, 물감 (명사)","example":"The paint is still wet."}],
    cut: [{"meaning":"줄이다, 삭감하다","example":"We need to cut our spending this month."}],
    throw: [{"meaning":"파티를 열다 (throw a party)","example":"We're throwing a party for her birthday."}],
    catch: [{"meaning":"교통수단을 타다, 시간에 맞춰 타다","example":"We need to catch the last train."},{"meaning":"병에 걸리다","example":"I caught a cold last week."}],
    smile: [{"meaning":"미소 (명사)","example":"She greeted us with a warm smile."}],
    brush: [{"meaning":"솔, 빗 (명사)","example":"Use a soft brush to clean your shoes."}],
    cook: [{"meaning":"요리사 (명사)","example":"My aunt is a cook at a local restaurant."}],
    live: [{"meaning":"생방송의, 생방송으로 (형용사·부사, 발음 /laɪv/)","example":"We watched the game live on TV."}],
    find: [{"meaning":"~라는 것을 알게 되다","example":"I found the book easy to read."}],
    study: [{"meaning":"연구 (명사)","example":"The study looked at people's sleep habits."}],
    learn: [{"meaning":"알게 되다","example":"I learned about the change yesterday."}],
    think: [{"meaning":"~라고 생각하다","example":"I think we should leave now."}],
    get: [{"meaning":"도착하다 (get to)","example":"What time did you get to the hotel?"},{"meaning":"~해지다","example":"It's getting dark outside."}],
    take: [{"meaning":"교통수단을 타다","example":"I take the bus to work every morning."},{"meaning":"시간이 걸리다","example":"It takes ten minutes to walk there."},{"meaning":"사진을 찍다 (take a picture)","example":"Could you take a picture of us?"}],
    walk: [{"meaning":"산책 (명사)","example":"Let's go for a walk after dinner."}],
    make: [{"meaning":"~하게 만들다 (make + 목적어 + 형용사)","example":"This song makes me happy."}],
    drink: [{"meaning":"음료 (명사)","example":"Would you like a cold drink?"}],
    look: [{"meaning":"~해 보이다","example":"You look tired today."}],
    see: [{"meaning":"만나다","example":"I'm going to see a doctor tomorrow."},{"meaning":"이해하다","example":"I see what you mean."}],
    come: [{"meaning":"~에서 오다, 출신이다 (come from)","example":"Where do you come from?"}],
    go: [{"meaning":"~해지다, 변하다","example":"The milk went bad overnight."}],
    do: [{"meaning":"의문문·부정문을 만드는 조동사","example":"Do you speak English?"}],
    have: [{"meaning":"먹다, 마시다","example":"Let's have lunch together tomorrow."},{"meaning":"겪다, 경험하다","example":"We had a great time at the festival."},{"meaning":"~해야 하다 (have to)","example":"I have to leave by seven."}],
    be: [{"meaning":"~에 있다 (위치)","example":"My keys are on the kitchen counter."}],
    laundry: [{"meaning":"빨래하기, 세탁","example":"I need to do the laundry this weekend."}],
    sink: [{"meaning":"가라앉다 (동사)","example":"The stone sank to the bottom of the pond."}],
    shower: [{"meaning":"샤워 (씻는 행위)","example":"I take a shower after my workout."},{"meaning":"소나기","example":"A sudden shower interrupted our picnic."}],
    comb: [{"meaning":"빗다 (동사)","example":"Comb your hair before the photo."}],
    straw: [{"meaning":"짚","example":"The farmer spread straw on the ground."}],
    pitcher: [{"meaning":"투수 (야구)","example":"The pitcher threw a fastball."}],
    whisk: [{"meaning":"거품기로 휘젓다 (동사)","example":"Whisk the eggs and milk together."}],
    microwave: [{"meaning":"전자레인지로 데우다 (동사)","example":"I'll microwave the soup for lunch."}],
    mirror: [{"meaning":"반영하다, 비추다 (동사)","example":"The survey results mirror our experience."}],
    wallpaper: [{"meaning":"화면 배경 이미지","example":"I changed the wallpaper on my phone."}],
    ceiling: [{"meaning":"상한선","example":"We set a ceiling on our monthly spending."}],
    station: [{"meaning":"방송국","example":"She works at a local radio station."},{"meaning":"경찰서 (police station)","example":"The police station is across the street."}],
    butcher: [{"meaning":"정육점","example":"I picked up some chicken at the butcher's."}],
    aquarium: [{"meaning":"어항","example":"We bought a small aquarium for our fish."}],
    burrow: [{"meaning":"굴을 파다, 파고들다 (동사)","example":"Rabbits burrow into the ground."}],
    den: [{"meaning":"집 안의 아늑한 휴식 공간 (미국식)","example":"He reads in the den after dinner."}],
    web: [{"meaning":"웹, 인터넷 정보망","example":"I found the recipe on the web."}],
    nest: [{"meaning":"둥지를 틀다 (동사)","example":"Swallows often nest under the eaves of houses."}],
    scale: [{"meaning":"저울, 체중계","example":"Step on the scale, please."},{"meaning":"규모","example":"The project grew in scale over time."},{"meaning":"눈금, 척도","example":"Rate your pain on a scale of one to ten."},{"meaning":"크기를 조정하다 (동사)","example":"Scale the image to fit the screen."}],
    tail: [{"meaning":"미행하다 (동사)","example":"The detective tailed the car through town."}],
    wing: [{"meaning":"닭 날개 요리","example":"We ordered some chicken wings to share."},{"meaning":"건물의 별관, 한쪽 부분","example":"The hospital added a new wing last year."}],
    calf: [{"meaning":"종아리","example":"My calves were sore after the long walk."}],
    lamb: [{"meaning":"어린 양의 고기","example":"We had grilled lamb for dinner."}],
    turkey: [{"meaning":"칠면조 고기","example":"I ordered a turkey sandwich for lunch."}],
    parrot: [{"meaning":"남의 말을 그대로 따라 하다 (동사)","example":"Don't just parrot what you hear on TV."}],
    bloom: [{"meaning":"꽃이 피다 (동사)","example":"The cherry trees bloom in early spring."}],
    palm: [{"meaning":"손바닥","example":"She held the coin in her palm."}],
    stem: [{"meaning":"~에서 비롯되다 (stem from)","example":"The problem stems from a lack of communication."}],
    bark: [{"meaning":"짖다 (동사)","example":"My dog barks when someone rings the doorbell."}],
    root: [{"meaning":"근원, 근본 원인","example":"We need to find the root of the problem."}],
    branch: [{"meaning":"지점, 지사","example":"The bank has a branch near my house."},{"meaning":"갈라지다 (동사)","example":"The road branches off to the left."}],
    leaf: [{"meaning":"책장을 훑어보다 (leaf through)","example":"I leafed through a magazine while I waited."}],
    sand: [{"meaning":"사포로 문질러 매끄럽게 하다 (동사)","example":"Sand the wood before you paint it."}],
    shell: [{"meaning":"껍질을 벗기다 (동사)","example":"We shelled the peas before dinner."}],
    coast: [{"meaning":"관성으로 움직이다 (동사)","example":"We coasted down the hill on our bikes."}],
    stream: [{"meaning":"흐르다, 흘러내리다 (동사)","example":"Tears streamed down her face."},{"meaning":"인터넷으로 실시간 전송하다·재생하다 (동사)","example":"We stream movies on our TV."}],
    fence: [{"meaning":"울타리를 치다 (동사)","example":"We fenced off the garden to keep rabbits out."}],
    farm: [{"meaning":"농사를 짓다 (동사)","example":"They farm the land near the river."}],
    satellite: [{"meaning":"위성 (자연 천체)","example":"The Moon is Earth's natural satellite."}],
    shadow: [{"meaning":"몰래 뒤따라가다 (동사)","example":"The detective shadowed the suspect."}],
    temperature: [{"meaning":"체온","example":"The nurse took my temperature."}],
    shade: [{"meaning":"색조","example":"I like this shade of blue."},{"meaning":"그늘지게 하다, 햇빛을 가리다 (동사)","example":"The trees shade the patio in the afternoon."}],
    fog: [{"meaning":"김이 서리다 (동사)","example":"My glasses fogged up when I came inside."}],
    cloud: [{"meaning":"클라우드 (온라인 저장·컴퓨팅 서비스)","example":"I saved my photos to the cloud."},{"meaning":"흐리게 하다 (동사)","example":"Worry can cloud your judgment."}],
    remote: [{"meaning":"외딴, 멀리 떨어진 (형용사)","example":"They live in a remote village."},{"meaning":"원격의, 원격으로 이루어지는 (형용사)","example":"My company offers remote work."}],
    photograph: [{"meaning":"사진을 찍다 (동사)","example":"She photographed the sunset."}],
    tablet: [{"meaning":"정제, 알약","example":"Take one tablet with water."}],
    screen: [{"meaning":"가리다, 차단하다 (동사)","example":"The trees screen the house from the road."},{"meaning":"검사하다, 선별하다 (동사)","example":"The clinic screens patients for diabetes."}],
    keyboard: [{"meaning":"건반 악기","example":"He plays the keyboard in a band."}],
    coach: [{"meaning":"지도하다, 코치하다 (동사)","example":"She coaches a children's soccer team."}],
    principal: [{"meaning":"주된, 주요한 (형용사)","example":"Cost is the principal reason for the delay."}],
    assembly: [{"meaning":"조립","example":"Some assembly is required."}],
    schedule: [{"meaning":"일정을 잡다, 예정하다 (동사)","example":"Can we schedule a meeting for Friday?"}],
    stamp: [{"meaning":"도장","example":"The document needs an official stamp."},{"meaning":"도장을 찍다 (동사)","example":"Please stamp this document."}],
    folder: [{"meaning":"컴퓨터 폴더","example":"Save the photos in a new folder."}],
    globe: [{"meaning":"지구, 세계","example":"People from around the globe joined the event."}],
    glue: [{"meaning":"풀로 붙이다, 접착하다 (동사)","example":"Glue the paper to the cardboard."}],
    bear: [{ meaning: "참다, 견디다 (동사)", example: "I can't bear this heat." }],
    duck: [{ meaning: "몸을 숙이다 (동사)", example: "He ducked under the low doorway." }],
    mouse: [{ meaning: "마우스 (컴퓨터 입력 장치)", example: "Click the button with your mouse." }],
    chicken: [{ meaning: "닭 (동물)", example: "The chickens are looking for food in the yard." }],
    orange: [{ meaning: "주황색; 주황색의 (명사·형용사)", example: "She wore an orange jacket." }],
    subject: [{ meaning: "주제, 화제", example: "Let's change the subject." }],
    test: [{ meaning: "검사하다, 시험하다 (동사)", example: "We need to test the new app before we release it." }],
    lesson: [{ meaning: "교훈", example: "I learned an important lesson from that mistake." }],
    paper: [{ meaning: "논문, 보고서", example: "She wrote a paper on climate change." }],
    ruler: [{ meaning: "통치자, 지배자", example: "The king was a fair ruler." }],
    uniform: [{ meaning: "균일한, 일정한 (형용사)", example: "Cut the potatoes into pieces of uniform size." }],
    cap: [{ meaning: "뚜껑, 마개", example: "Put the cap back on the bottle." }],
    dress: [{ meaning: "옷을 입다, 입히다 (동사)", example: "I dressed quickly and left for work." }],
    cup: [{ meaning: "한 컵 분량 (계량 단위)", example: "Add one cup of flour to the bowl." }],
    apple: [{ meaning: "애플(회사명)", example: "Apple makes computers and phones." }],
    book: [{ meaning: "예약하다 (동사)", example: "We booked a table for six." }],
    clean: [{ meaning: "청소하다 (동사)", example: "We clean our classroom after art class." }],
    bed: [{ meaning: "화단, 재배용 두둑", example: "We planted herbs in a raised bed." }],
    board: [{ meaning: "판자, 판 (명사)", example: "He cut the wooden board in half." }, {"meaning":"이사회 (명사)","example":"The board approved the new plan."}],
    box: [{ meaning: "권투하다 (동사)", example: "The two athletes boxed for three rounds." }],
    ball: [{ meaning: "무도회", example: "They danced together at the school ball." }],
    call: [{ meaning: "~라고 부르다", example: "Everyone calls me Alex." }],
    change: [{ meaning: "잔돈, 거스름돈", example: "Keep the change, please." }],
    close: [{ meaning: "가까운 (형용사, 발음 /kloʊs/)", example: "The station is close to my house." }],
    cool: [{ meaning: "멋진, 근사한", example: "Your new jacket looks cool." }, {"meaning":"식히다, 식다 (동사)","example":"Let the cake cool before you cut it."}],
    country: [{ meaning: "시골, 전원", example: "They moved to the country last year." }],
    date: [{ meaning: "데이트하다 (동사)", example: "They have been dating for a year." }],
    deal: [{ meaning: "거래, 합의", example: "We made a deal with the local store." }],
    grow: [{ meaning: "기르다, 재배하다", example: "My grandparents grow tomatoes in their garden." }],
    hand: [{ meaning: "건네주다 (동사)", example: "Please hand me the blue notebook." }, { meaning: "시곗바늘", example: "The minute hand is pointing to twelve." }],
    home: [{ meaning: "고향, 집으로", example: "We went home before it got dark." }],
    house: [{ meaning: "수용하다, 담다 (동사)", example: "The building houses a small art collection." }],
    face: [{ meaning: "마주하다, 직면하다 (동사)", example: "We must face the problem together." }],
    fair: [{ meaning: "박람회, 전시회 (명사)", example: "Our school held a science fair." }, {"meaning":"합리적인, 적정한","example":"That's a fair price for a used bike."}],
    fast: [{ meaning: "단식하다 (동사)", example: "He fasted before the medical test." }, {"meaning":"빨리 (부사)","example":"Don't drive too fast."}],
    field: [{ meaning: "분야, 전공", example: "She works in the field of medicine." }, {"meaning":"경기장, 운동장","example":"The players ran onto the field."}],
    figure: [{ meaning: "수치, 숫자", example: "The latest sales figures are encouraging." }],
    fine: [{ meaning: "벌금, 과태료", example: "Drivers may pay a fine for parking here." }],
    fly: [{ meaning: "날다, 비행기로 가다 (동사)", example: "We flew to Chicago last summer." }, {"meaning":"파리 (명사)","example":"A fly landed on the kitchen table."}],
    foot: [{ meaning: "피트 (길이 단위)", example: "The room is ten feet wide." }],
    hard: [{ meaning: "열심히 (부사)", example: "She studied hard for the exam." }, {"meaning":"어려운, 힘든","example":"It was hard to find a parking space."}],
    head: [{ meaning: "이끌다, 향하다 (동사)", example: "Mina will head the new project." }],
    kind: [{ meaning: "종류, 유형 (명사)", example: "What kind of music do you enjoy?" }],
    last: [{ meaning: "지속되다, 계속되다 (동사)", example: "The meeting lasted for an hour." }, {"meaning":"지난, 바로 이전의","example":"I saw her last week."}],
    left: [{ meaning: "떠났다 (leave의 과거형)", example: "They left before the rain began." }],
    letter: [{ meaning: "문자, 글자", example: "The word 'cat' begins with the letter C." }, { meaning: "편지", example: "I received a letter from my cousin." }],
    light: [{ meaning: "빛, 조명 (명사)", example: "Please turn on the light." }, { meaning: "가벼운", example: "This bag is light enough to carry." }, {"meaning":"불을 붙이다, 켜다 (동사)","example":"She lit a candle on the table."}],
    like: [{ meaning: "~처럼, ~와 같이 (전치사)", example: "Her voice sounds like her mother's." }],
    line: [{ meaning: "줄을 서다 (동사)", example: "We lined up outside the theater." }],
    mean: [{ meaning: "의미하다", example: "What does this sign mean?" }, { meaning: "심술궂은, 못된", example: "It was mean to laugh at his mistake." }],
    match: [{ meaning: "성냥", example: "He lit the candle with a match." }, { meaning: "어울리다, 일치하다 (동사)", example: "These shoes match your jacket." }],
    matter: [{ meaning: "문제, 일", example: "We discussed an important matter at school." }, { meaning: "중요하다 (동사)", example: "Your opinion matters to our team." }],
    minute: [{ meaning: "아주 작은", example: "A minute detail changed the whole design." }],
    miss: [{ meaning: "그리워하다", example: "I miss my friends during the summer break." }, { meaning: "놓치다", example: "Hurry, or you will miss the bus." }],
    once: [{ meaning: "한때, 예전에", example: "This building was once a small library." }],
    order: [{ meaning: "주문하다 (동사)", example: "We ordered soup and salad for lunch." }, { meaning: "순서, 질서", example: "Please put the cards in alphabetical order." }],
    patient: [{ meaning: "환자 (명사)", example: "The doctor spoke kindly to each patient." }],
    park: [{ meaning: "주차하다 (동사)", example: "You can park your car behind the building." }],
    part: [{ meaning: "참여하다 (동사)", example: "Everyone can take part in the school play." }],
    play: [{ meaning: "악기를 연주하다", example: "She plays the piano after dinner." }, { meaning: "연극", example: "Our class is putting on a play next week." }, {"meaning":"재생하다","example":"Can you play that song again?"}],
    plant: [{ meaning: "공장, 시설", example: "The new plant makes electric cars." }, { meaning: "심다 (동사)", example: "We planted flowers along the path." }],
    point: [{ meaning: "요점, 핵심", example: "He made an important point during the discussion." }, {"meaning":"점수 (명사)","example":"Our team won by two points."}],
    present: [{ meaning: "선물 (명사 /ˈprezənt/)", example: "I wrapped a present for my younger sister." }, { meaning: "수여하다, 전달하다 (동사)", example: "The mayor presented her with an award." }, { meaning: "현재의 (형용사 /ˈprezənt/)", example: "Please describe the present situation." }],
    right: [{ meaning: "오른쪽으로 (부사)", example: "Turn right at the next street." }, { meaning: "오른쪽의 (형용사)", example: "My right hand is cold." }, {"meaning":"권리 (명사)","example":"Everyone has the right to ask questions."}],
    ring: [{ meaning: "전화하다 (동사)", example: "I'll ring you when I get home." }],
    rock: [{ meaning: "흔들다 (동사)", example: "The wind rocked the boat gently." }, {"meaning":"록 음악","example":"My dad loves classic rock."}],
    round: [{ meaning: "한 차례, 회전", example: "The runners completed one round of the track." }],
    run: [{ meaning: "운영하다, 경영하다", example: "Her parents run a small bakery downtown." }, { meaning: "작동하다", example: "The old computer still runs well." }],
    save: [{ meaning: "저축하다", example: "She saves a little money every month." }, {"meaning":"구하다, 구조하다","example":"The lifeguard saved a child from drowning."},{"meaning":"저장하다","example":"Remember to save the file before closing it."}],
    second: [{ meaning: "초 (시간 단위)", example: "The race was decided by one second." }, {"meaning":"두 번째의 (형용사)","example":"This is my second visit to Seoul."}],
    sentence: [{ meaning: "선고하다 (동사)", example: "The judge sentenced him to community service." }],
    school: [{ meaning: "학파, 유파", example: "He studied the works of the Impressionist school." }],
    sound: [{ meaning: "소리, 음향", example: "We heard a strange sound outside." }, { meaning: "건전한, 건강한", example: "They made a sound decision after careful thought." }],
    space: [{ meaning: "우주", example: "Astronauts conduct research in space." }, {"meaning":"간격을 두다 (동사)","example":"Space the chairs evenly around the table."}],
    spring: [{ meaning: "튀어 오르다 (동사)", example: "The cat sprang onto the chair." }, { meaning: "샘, 온천", example: "A clear spring flows near the village." }],
    story: [{ meaning: "층 (건물의)", example: "Their office is on the fifth story of the building." }],
    stand: [{ meaning: "견디다, 참다 (동사)", example: "I can't stand the noise in this room." }],
    state: [{ meaning: "주, 미국의 주", example: "Texas is a large state in the United States." }, { meaning: "말하다, 진술하다 (동사)", example: "Please state your name clearly." }],
    store: [{ meaning: "저장하다 (동사)", example: "This device stores thousands of photos." }],
    table: [{ meaning: "표, 도표", example: "The table shows how much rain fell each month." }, { meaning: "논의를 보류하다 (미국식 동사)", example: "The committee decided to table the proposal." }],
    train: [{ meaning: "훈련하다 (동사)", example: "They train every morning before school." }],
    watch: [{ meaning: "보다, 지켜보다 (동사)", example: "We watched the birds from the window." }],
    wave: [{ meaning: "파도 (명사)", example: "A large wave splashed over the boat." }],
    well: [{ meaning: "우물 (명사)", example: "The villagers get water from a deep well." }, {"meaning":"잘, 훌륭하게 (부사)","example":"You did very well on the test."}],
    work: [{ meaning: "작동하다, 기능하다", example: "The lights work perfectly after the repair." }, {"meaning":"일, 업무 (명사)","example":"I have a lot of work to finish today."}],
    word: [{ meaning: "약속", example: "You have my word that I will help." }],
    number: [{ meaning: "번호를 매기다 (동사)", example: "Please number each page of your report." }],
    answer: [{ meaning: "대답하다 (동사)", example: "She answered every question clearly." }],
    open: [{ meaning: "열려 있는 (형용사)", example: "The library is open until eight tonight." }],
    practice: [{ meaning: "연습하다 (동사)", example: "He practices the guitar every afternoon." }],
    safe: [{ meaning: "금고 (명사)", example: "The documents are locked in the office safe." }],
    short: [{ meaning: "부족한", example: "We are short of time, so let's begin." }],
    time: [{ meaning: "시간을 재다 (동사)", example: "Can you time my run with a stopwatch?" }]
  };
  result.forEach(function (item) {
    item.otherSenses = (alternateSenses[item.word] || []).map(function (sense) {
      return {
        meaning: sense.meaning,
        example: sense.example,
        exampleKo: alternateExampleTranslations[sense.example] || "",
        exampleReviewed: Boolean(alternateExampleTranslations[sense.example])
      };
    });
  });
  const audit25MiddleSenses = {
  "language": [
    {
      "meaning": "표현 방식, 말투",
      "example": "Please use polite language in your email.",
      "exampleKo": "이메일에서는 공손한 표현을 사용해 주세요.",
      "exampleReviewed": true
    }
  ],
  "world": [
    {
      "meaning": "특정 분야의 세계",
      "example": "She wants to work in the world of fashion.",
      "exampleKo": "그녀는 패션계에서 일하고 싶어 합니다.",
      "exampleReviewed": true
    }
  ],
  "people": [
    {
      "meaning": "민족 (명사, 가산)",
      "example": "The region is home to many different peoples.",
      "exampleKo": "그 지역에는 여러 민족이 살고 있습니다.",
      "exampleReviewed": true
    }
  ],
  "person": [
    {
      "meaning": "직접 만나서 (in person)",
      "example": "I'd rather discuss this in person.",
      "exampleKo": "이 문제는 직접 만나서 이야기하고 싶습니다.",
      "exampleReviewed": true
    }
  ],
  "place": [
    {
      "meaning": "놓다 (동사)",
      "example": "Please place your bag under the seat.",
      "exampleKo": "가방을 좌석 아래에 놓아 주세요.",
      "exampleReviewed": true
    },
    {
      "meaning": "주문하다 (place an order)",
      "example": "I'd like to place an order for two pizzas.",
      "exampleKo": "피자 두 판을 주문하고 싶습니다.",
      "exampleReviewed": true
    }
  ],
  "problem": [
    {
      "meaning": "괜찮아요, 문제없어요 (no problem)",
      "example": "No problem. I can help you tomorrow.",
      "exampleKo": "괜찮아요. 내일 도와드릴 수 있어요.",
      "exampleReviewed": true
    }
  ],
  "question": [
    {
      "meaning": "의문을 제기하다 (동사)",
      "example": "Some students questioned the decision.",
      "exampleKo": "일부 학생들은 그 결정에 의문을 제기했습니다.",
      "exampleReviewed": true
    }
  ],
  "answer": [
    {
      "meaning": "해결책 (명사)",
      "example": "There is no easy answer to this problem.",
      "exampleKo": "이 문제에는 간단한 해결책이 없습니다.",
      "exampleReviewed": true
    }
  ],
  "idea": [
    {
      "meaning": "대략적인 이해 (have an idea of)",
      "example": "I have a rough idea of how much it will cost.",
      "exampleKo": "비용이 얼마나 들지 대략 알고 있습니다.",
      "exampleReviewed": true
    }
  ],
  "story": [
    {
      "meaning": "뉴스 기사 (명사)",
      "example": "I read a story about the new library.",
      "exampleKo": "새 도서관에 관한 기사를 읽었습니다.",
      "exampleReviewed": true
    }
  ],
  "word": [
    {
      "meaning": "소식 (명사)",
      "example": "Have you had any word from him?",
      "exampleKo": "그에게서 무슨 소식이 있었나요?",
      "exampleReviewed": true
    }
  ]
};
  result.forEach(function (item) {
    if (item.level === "중등" && audit25MiddleSenses[item.word]) item.otherSenses.push(...audit25MiddleSenses[item.word]);
  });
  const audit26Middle = {
  "number": {
    "meaning": "숫자, 수, 번호",
    "example": "Write the page number in the top-right corner.",
    "exampleKo": "페이지 번호를 오른쪽 위 모서리에 적으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전화번호 (phone number)",
        "example": "Could I have your phone number?",
        "exampleKo": "전화번호를 알려 주시겠어요?",
        "exampleReviewed": true
      }
    ]
  },
  "example": {
    "meaning": "예, 사례, 본보기",
    "example": "The teacher gave an example to show us how to use the new rule.",
    "exampleKo": "선생님은 새 규칙을 어떻게 적용하는지 예를 들어 보여 주셨습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "본보기 (set a good example)",
        "example": "She sets a good example for younger students.",
        "exampleKo": "그녀는 어린 학생들에게 좋은 본보기가 됩니다.",
        "exampleReviewed": true
      }
    ]
  },
  "reason": {
    "meaning": "이유, 근거; 이성",
    "addSenses": [
      {
        "meaning": "이성, 합리적 판단 (명사)",
        "example": "Try to listen to reason.",
        "exampleKo": "합리적인 말에 귀를 기울여 보세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "추론하다 (동사)",
        "example": "She reasoned that leaving early would save time.",
        "exampleKo": "그녀는 일찍 출발하면 시간을 절약할 수 있다고 판단했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "result": {
    "meaning": "결과, 성과",
    "example": "We were surprised by the survey results because most students preferred walking.",
    "exampleKo": "대부분의 학생이 걷는 것을 더 좋아한다는 설문 결과에 놀랐습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 초래하다 (result in)",
        "example": "The heavy rain resulted in delays.",
        "exampleKo": "폭우로 인해 지연이 발생했습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에서 비롯되다 (result from)",
        "example": "The problem resulted from a misunderstanding.",
        "exampleKo": "그 문제는 오해에서 비롯되었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "change": {
    "meaning": "변화, 변경; 잔돈, 거스름돈 (명사); 바꾸다 (동사)",
    "addSenses": [
      {
        "meaning": "바꾸다, 변하다 (동사)",
        "example": "Can we change the date of our meeting?",
        "exampleKo": "회의 날짜를 변경할 수 있을까요?",
        "exampleReviewed": true
      }
    ]
  },
  "minute": {
    "meaning": "분 (60초); 아주 작은 (형용사, 발음 다름)",
    "example": "The bus will arrive in five minutes, so let's wait at the stop.",
    "exampleKo": "버스가 5분 뒤에 도착하니 정류장에서 기다립시다.",
    "exampleReviewed": true,
    "senseFix": {
      "example": "A minute detail changed the whole design.",
      "meaning": "아주 작은, 미세한 (형용사, /maɪˈnuːt/)"
    }
  },
  "hour": {
    "meaning": "시간 (60분; h는 묵음)",
    "example": "After an hour of practice, the band could play the song without stopping.",
    "exampleKo": "한 시간 연습한 뒤 밴드는 멈추지 않고 곡을 연주할 수 있었습니다.",
    "exampleReviewed": true
  },
  "week": {
    "meaning": "주, 일주일 (7일)"
  },
  "month": {
    "meaning": "달, 월, 한 달"
  },
  "holiday": {
    "meaning": "휴일, 공휴일; 휴가·방학 (주로 영국식)"
  },
  "weather": {
    "meaning": "날씨, 기상 상태 (불가산명사)",
    "example": "The weather changed quickly, so we moved the picnic indoors.",
    "exampleKo": "날씨가 빠르게 바뀌어서 소풍 장소를 실내로 옮겼습니다.",
    "exampleReviewed": true
  },
  "season": {
    "meaning": "계절; 특정 활동의 시기, 시즌",
    "addSenses": [
      {
        "meaning": "특정 활동의 시기, 시즌 (명사)",
        "example": "The baseball season starts next month.",
        "exampleKo": "야구 시즌은 다음 달에 시작합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "양념하다 (동사)",
        "example": "Season the soup with salt and pepper.",
        "exampleKo": "수프에 소금과 후추로 간을 하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "spring": {
    "meaning": "봄; 샘, 용수철 (명사); 튀어 오르다 (동사)",
    "addSenses": [
      {
        "meaning": "용수철, 스프링 (명사)",
        "example": "The spring in the pen is broken.",
        "exampleKo": "펜 안의 용수철이 고장 났습니다.",
        "exampleReviewed": true
      }
    ],
    "senseFix": {
      "example": "A clear spring flows near the village.",
      "meaning": "샘, 샘물 (명사)"
    }
  },
  "autumn": {
    "meaning": "가을 (미국식 fall도 사용)"
  },
  "river": {
    "meaning": "강, 하천"
  },
  "beach": {
    "meaning": "해변, 물가의 모래·자갈 사장"
  },
  "forest": {
    "meaning": "숲, 삼림",
    "example": "A marked trail leads through the forest to a small waterfall.",
    "exampleKo": "표지판을 따라 숲길을 걸으면 작은 폭포가 나옵니다.",
    "exampleReviewed": true
  },
  "island": {
    "meaning": "섬 (s는 묵음)",
    "example": "The family took a ferry to the island and rented bicycles there.",
    "exampleKo": "그 가족은 여객선을 타고 섬으로 가서 자전거를 빌렸습니다.",
    "exampleReviewed": true
  },
  "ocean": {
    "meaning": "대양, 바다",
    "example": "Scientists study the ocean to understand how its temperature is changing.",
    "exampleKo": "과학자들은 바닷물의 온도가 어떻게 변하는지 알아보기 위해 바다를 연구합니다.",
    "exampleReviewed": true
  },
  "earth": {
    "meaning": "지구 (the Earth); 땅, 흙",
    "example": "Earth is the only planet currently known to support life.",
    "exampleKo": "지구는 현재까지 생명체가 살 수 있다고 알려진 유일한 행성입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "흙, 땅 (명사)",
        "example": "The seeds were covered with moist earth.",
        "exampleKo": "씨앗을 촉촉한 흙으로 덮었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "plant": {
    "meaning": "식물; 공장, 시설 (명사); 심다 (동사)"
  },
  "health": {
    "meaning": "건강, 건강 상태",
    "example": "Getting enough sleep and exercising regularly are good for your health.",
    "exampleKo": "충분히 자고 규칙적으로 운동하는 것은 건강에 좋습니다.",
    "exampleReviewed": true
  },
  "hospital": {
    "meaning": "병원 (입원·치료 시설)"
  },
  "doctor": {
    "example": "The doctor listened to my breathing and asked when the cough began.",
    "exampleKo": "의사는 제 숨소리를 듣고 기침이 언제 시작됐는지 물었습니다.",
    "exampleReviewed": true
  },
  "medicine": {
    "meaning": "약, 의약품; 의학",
    "example": "The pharmacist explained how to take the medicine.",
    "exampleKo": "약사는 그 약을 어떻게 복용하는지 설명했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의학 (명사)",
        "example": "He wants to study medicine at university.",
        "exampleKo": "그는 대학에서 의학을 공부하고 싶어 합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "computer": {
    "example": "I saved my project on the computer before shutting it down.",
    "exampleKo": "컴퓨터를 끄기 전에 과제 파일을 저장했습니다.",
    "exampleReviewed": true
  },
  "internet": {
    "meaning": "인터넷 (보통 the internet)",
    "example": "The school uses the internet to share homework assignments with students and their families.",
    "exampleKo": "학교는 인터넷을 통해 학생과 학부모에게 숙제를 안내합니다.",
    "exampleReviewed": true
  },
  "email": {
    "meaning": "이메일, 전자우편 (명사); 이메일을 보내다 (동사)",
    "addSenses": [
      {
        "meaning": "이메일을 보내다 (동사)",
        "example": "I'll email you the details tomorrow.",
        "exampleKo": "내일 자세한 내용을 이메일로 보내겠습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "phone": {
    "meaning": "전화기, 휴대전화 (명사); 전화하다 (동사)",
    "example": "My phone battery was low, so I used the map at the station instead.",
    "exampleKo": "휴대전화 배터리가 얼마 남지 않아 대신 역에 있는 지도를 이용했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전화하다 (동사)",
        "example": "Please phone me when you arrive.",
        "exampleKo": "도착하면 전화해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "office": {
    "meaning": "사무실, 업무 기관; 공직",
    "addSenses": [
      {
        "meaning": "공직, 직책 (명사)",
        "example": "She held public office for ten years.",
        "exampleKo": "그녀는 10년간 공직에 있었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "store": {
    "meaning": "가게, 상점 (주로 미국식); 저장하다 (동사)"
  },
  "market": {
    "meaning": "시장, 장터; 상품의 시장, 수요",
    "addSenses": [
      {
        "meaning": "상품의 시장, 수요 (명사)",
        "example": "There is a growing market for electric bikes.",
        "exampleKo": "전기 자전거 시장이 성장하고 있습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "판매를 촉진하다, 마케팅하다 (동사)",
        "example": "The company markets its products online.",
        "exampleKo": "그 회사는 온라인에서 제품을 홍보합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "money": {
    "meaning": "돈, 금전 (불가산명사)"
  },
  "price": {
    "meaning": "가격, 값; 대가",
    "addSenses": [
      {
        "meaning": "대가 (명사)",
        "example": "Success often comes at a price.",
        "exampleKo": "성공에는 종종 대가가 따릅니다.",
        "exampleReviewed": true
      }
    ]
  },
  "job": {
    "meaning": "직업, 일자리; 맡은 일",
    "example": "Her first job at a bakery taught her how to serve customers.",
    "exampleKo": "빵집에서 처음 일하면서 손님을 응대하는 법을 배웠습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "맡은 일, 과업 (명사)",
        "example": "You did a great job on the presentation.",
        "exampleKo": "발표를 아주 잘했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "vacation": {
    "meaning": "휴가, 방학 (주로 미국식)",
    "example": "We planned a relaxing vacation so everyone could rest after exams.",
    "exampleKo": "시험이 끝난 뒤 모두 쉴 수 있도록 여유로운 휴가를 계획했습니다.",
    "exampleReviewed": true
  },
  "festival": {
    "meaning": "축제, 기념 행사"
  },
  "museum": {
    "meaning": "박물관, 미술관",
    "example": "The museum allows visitors to handle some of the objects on display.",
    "exampleKo": "그 박물관에서는 관람객이 일부 전시품을 직접 만져 볼 수 있습니다.",
    "exampleReviewed": true
  },
  "library": {
    "meaning": "도서관; 자료 모음",
    "addSenses": [
      {
        "meaning": "자료 모음, 라이브러리 (명사)",
        "example": "The app has a large library of videos.",
        "exampleKo": "그 앱에는 방대한 영상 자료가 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "science": {
    "meaning": "과학, 과학 분야",
    "example": "For our science project, we tested which type of soil helped bean seeds grow fastest.",
    "exampleKo": "과학 과제로 어떤 종류의 흙에서 콩 씨앗이 가장 빨리 자라는지 실험했습니다.",
    "exampleReviewed": true
  },
  "history": {
    "meaning": "역사, 이력",
    "example": "The guide explained the history of the old bridge and its importance to the town.",
    "exampleKo": "안내자는 오래된 다리의 역사와 마을에서 그 다리가 갖는 중요성을 설명했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이력, 과거 기록 (명사)",
        "example": "The doctor asked about my medical history.",
        "exampleKo": "의사는 제 병력을 물었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "art": {
    "meaning": "예술, 미술; 기술",
    "example": "The students used recycled paper to create works of art for the school hallway.",
    "exampleKo": "학생들은 재활용 종이로 학교 복도에 전시할 예술 작품을 만들었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기술, 기법 (명사)",
        "example": "She is learning the art of public speaking.",
        "exampleKo": "그녀는 대중 앞에서 말하는 기술을 배우고 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "energy": {
    "meaning": "에너지, 기운, 활력",
    "addSenses": [
      {
        "meaning": "기운, 활력 (명사)",
        "example": "I don't have much energy today.",
        "exampleKo": "오늘은 기운이 별로 없습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "accident": {
    "meaning": "사고; 뜻밖의 일, 우연",
    "example": "Nobody was hurt in the accident.",
    "exampleKo": "그 사고로 다친 사람은 없었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "우연히, 실수로 (by accident)",
        "example": "I deleted the file by accident.",
        "exampleKo": "실수로 파일을 삭제했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "activity": {
    "meaning": "활동, 행위",
    "example": "The teacher planned a fun activity for the class.",
    "exampleKo": "선생님은 수업 시간에 할 재미있는 활동을 계획하셨습니다.",
    "exampleReviewed": true
  },
  "actor": {
    "meaning": "배우, 연기자",
    "example": "The actor answered questions after the film screening.",
    "exampleKo": "배우는 영화 상영이 끝난 뒤 질문에 답했습니다.",
    "exampleReviewed": true
  },
  "address": {
    "meaning": "주소; 연설 (명사); 다루다, 해결에 착수하다 (동사)",
    "example": "Please write your address on the form.",
    "exampleKo": "양식에 주소를 적어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문제를 다루다, 해결에 착수하다 (동사, /əˈdres/)",
        "example": "We need to address this problem as soon as possible.",
        "exampleKo": "가능한 한 빨리 이 문제를 해결해야 합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "연설 (명사)",
        "example": "The president gave a brief address.",
        "exampleKo": "대통령은 짧은 연설을 했습니다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit26Middle, item.word)) return;
    const p = audit26Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    if (p.example) { item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true; }
    if (p.senseFix) { const sense = item.otherSenses.find(x => x.example === p.senseFix.example); if (!sense) throw Error("Missing audited sense: " + item.word); sense.meaning = p.senseFix.meaning; }
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit27Middle = {
  "advertisement": {
    "meaning": "광고, 광고물 (줄여서 ad)",
    "example": "I saw an advertisement for a new phone on the subway.",
    "exampleKo": "지하철에서 새 휴대전화 광고를 봤어요.",
    "exampleReviewed": true
  },
  "advice": {
    "meaning": "조언, 충고 (불가산명사; a piece of advice: 조언 하나)",
    "example": "My teacher gave me some useful advice on how to improve my writing.",
    "exampleKo": "선생님이 글쓰기 실력을 높이는 방법에 대해 유용한 조언을 해 주셨어요.",
    "exampleReviewed": true
  },
  "airport": {
    "example": "We arrived at the airport two hours before our flight.",
    "exampleKo": "항공편 출발 두 시간 전에 공항에 도착했어요.",
    "exampleReviewed": true
  },
  "album": {
    "meaning": "앨범, 음반; 사진첩",
    "example": "Their new album comes out next month.",
    "exampleKo": "그 밴드의 새 앨범이 다음 달에 나와요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사진첩 (명사)",
        "example": "We looked through an old photo album.",
        "exampleKo": "오래된 사진첩을 함께 넘겨 봤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "author": {
    "meaning": "저자, 작가 (명사)",
    "example": "The author signed my copy of her book.",
    "exampleKo": "그 작가는 제가 가지고 있던 자신의 책에 사인해 줬어요.",
    "exampleReviewed": true
  },
  "background": {
    "meaning": "배경; 출신·경력 등의 배경 지식",
    "example": "The mountains in the background make this photo even more beautiful.",
    "exampleKo": "배경에 보이는 산들이 이 사진을 한층 더 아름답게 만들어 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "출신, 경험, 경력 등의 배경",
        "example": "She has a background in computer science.",
        "exampleKo": "그녀는 컴퓨터 과학을 공부한 경력이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "building": {
    "meaning": "건물; 건축하는 일",
    "example": "The new library is the tallest building on campus.",
    "exampleKo": "새 도서관은 캠퍼스에서 가장 높은 건물이에요.",
    "exampleReviewed": true
  },
  "business": {
    "meaning": "사업, 장사; 회사; 업무",
    "example": "Her family runs a small business.",
    "exampleKo": "그녀의 가족은 작은 사업체를 운영해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "업무 (명사)",
        "example": "I'm here on business.",
        "exampleKo": "업무차 이곳에 왔어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "회사, 사업체 (명사)",
        "example": "Many local businesses support the festival.",
        "exampleKo": "많은 지역 업체가 그 축제를 후원해요.",
        "exampleReviewed": true
      }
    ]
  },
  "capital": {
    "meaning": "수도; 자본, 자금; 대문자 (명사)",
    "example": "Tokyo is the capital of Japan.",
    "exampleKo": "도쿄는 일본의 수도예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자본, 사업 자금 (명사)",
        "example": "They need more capital to start the business.",
        "exampleKo": "사업을 시작하려면 자금이 더 필요해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "대문자 (명사·수식)",
        "example": "Write your name in capital letters.",
        "exampleKo": "이름을 대문자로 적어 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "career": {
    "meaning": "직업 생활, 경력, 진로",
    "example": "He wants to pursue a career in medicine.",
    "exampleKo": "그는 의료 분야에서 경력을 쌓고 싶어 해요.",
    "exampleReviewed": true
  },
  "century": {
    "meaning": "세기, 100년",
    "example": "This temple was built in the eighteenth century.",
    "exampleKo": "이 사원은 18세기에 지어졌어요.",
    "exampleReviewed": true
  },
  "character": {
    "meaning": "등장인물; 성격, 인품; 문자",
    "example": "The main character learns to trust her friends.",
    "exampleKo": "주인공은 친구들을 믿는 법을 배우게 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "성격, 인품",
        "example": "She has a strong character.",
        "exampleKo": "그녀는 의지가 강한 사람이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "문자, 기호",
        "example": "Your password must contain at least eight characters.",
        "exampleKo": "비밀번호는 최소 여덟 자여야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "college": {
    "meaning": "대학, 단과대학",
    "example": "My brother plans to study engineering in college.",
    "exampleKo": "제 형은 대학에서 공학을 공부할 계획이에요.",
    "exampleReviewed": true
  },
  "concert": {
    "meaning": "콘서트, 음악회",
    "example": "The concert starts at eight tonight.",
    "exampleKo": "콘서트는 오늘 밤 여덟 시에 시작해요.",
    "exampleReviewed": true
  },
  "customer": {
    "meaning": "고객, 손님 (상품·서비스를 구매하는 사람)",
    "example": "A customer asked for a refund.",
    "exampleKo": "한 고객이 환불을 요청했어요.",
    "exampleReviewed": true
  },
  "deadline": {
    "meaning": "마감일, 마감 시한",
    "example": "The deadline for submitting the report is Friday.",
    "exampleKo": "보고서 제출 마감일은 금요일이에요.",
    "exampleReviewed": true
  },
  "department": {
    "meaning": "부서, 학과, (매장 등의) 구역",
    "example": "She works in the sales department.",
    "exampleKo": "그녀는 영업 부서에서 일해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학과 (명사)",
        "example": "He teaches in the history department.",
        "exampleKo": "그는 역사학과에서 가르쳐요.",
        "exampleReviewed": true
      }
    ]
  },
  "direction": {
    "meaning": "방향; 길 안내·지시 사항 (주로 복수형 directions)",
    "example": "Which direction should we go to get to the station?",
    "exampleKo": "역에 가려면 어느 방향으로 가야 하나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "길 안내 (directions)",
        "example": "Can you give me directions to the station?",
        "exampleKo": "역까지 가는 길을 알려 주시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "지시 사항 (directions)",
        "example": "Follow the directions on the package.",
        "exampleKo": "포장에 적힌 사용법을 따르세요.",
        "exampleReviewed": true
      }
    ]
  },
  "discussion": {
    "meaning": "논의, 토론",
    "example": "We had a discussion about the new rules.",
    "exampleKo": "우리는 새 규칙에 대해 이야기를 나눴어요.",
    "exampleReviewed": true
  },
  "distance": {
    "meaning": "거리, 간격",
    "example": "The distance between the two cities is about 50 kilometers.",
    "exampleKo": "두 도시 사이의 거리는 약 50킬로미터예요.",
    "exampleReviewed": true
  },
  "driver": {
    "meaning": "운전자, 운전기사; 장치 구동 프로그램",
    "example": "The bus driver stopped to let a passenger get off.",
    "exampleKo": "버스 기사가 승객 한 명을 내려 주려고 차를 세웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "장치 구동 프로그램 (명사)",
        "example": "You may need to update the printer driver.",
        "exampleKo": "프린터 드라이버를 업데이트해야 할 수도 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "entrance": {
    "meaning": "입구; 입장, 입학",
    "example": "Meet me near the main entrance to the station.",
    "exampleKo": "역의 주 출입구 근처에서 만나요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "입학 (명사 수식: entrance exam)",
        "example": "She's preparing for the university entrance exam.",
        "exampleKo": "그녀는 대학 입학시험을 준비하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "event": {
    "meaning": "행사, 사건; 경기 종목",
    "example": "The school is holding a sports event on Saturday.",
    "exampleKo": "학교에서 토요일에 체육 행사를 열어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사건, 일 (명사)",
        "example": "That event changed the course of his life.",
        "exampleKo": "그 사건은 그의 인생을 바꿔 놓았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "exercise": {
    "meaning": "운동; 연습, 연습 문제 (명사); 운동하다 (동사)",
    "example": "I try to get some exercise every day.",
    "exampleKo": "매일 조금이라도 운동하려고 노력해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연습 문제 (명사)",
        "example": "Complete the grammar exercises on page ten.",
        "exampleKo": "10페이지의 문법 연습 문제를 풀어 보세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "운동하다 (동사)",
        "example": "She exercises three times a week.",
        "exampleKo": "그녀는 일주일에 세 번 운동해요.",
        "exampleReviewed": true
      }
    ]
  },
  "factory": {
    "example": "The factory makes car parts.",
    "exampleKo": "그 공장은 자동차 부품을 만들어요.",
    "exampleReviewed": true
  },
  "flight": {
    "meaning": "항공편, 비행; 계단 한 층 구간",
    "example": "Our flight was delayed by an hour.",
    "exampleKo": "우리 항공편은 한 시간 지연됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비행 (명사)",
        "example": "The bird was injured during flight.",
        "exampleKo": "그 새는 날다가 다쳤어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "계단 한 구간 (a flight of stairs)",
        "example": "We walked up a flight of stairs.",
        "exampleKo": "계단을 한 층 올라갔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "guest": {
    "meaning": "손님, 투숙객, 초대받은 사람",
    "example": "We have a guest staying with us tonight.",
    "exampleKo": "오늘 밤 우리 집에 손님이 머물 예정이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "투숙객 (명사)",
        "example": "Hotel guests can use the pool for free.",
        "exampleKo": "호텔 투숙객은 수영장을 무료로 이용할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "guide": {
    "meaning": "안내자, 안내서 (명사); 안내하다 (동사)",
    "example": "Our guide explained the history of the old palace.",
    "exampleKo": "안내원이 옛 궁궐의 역사를 설명해 줬어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "안내서 (명사)",
        "example": "I bought a travel guide before the trip.",
        "exampleKo": "여행 전에 여행 안내서를 샀어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "안내하다 (동사)",
        "example": "The staff guided us to our seats.",
        "exampleKo": "직원이 우리를 자리로 안내해 줬어요.",
        "exampleReviewed": true
      }
    ]
  },
  "habit": {
    "meaning": "습관, 버릇",
    "example": "Reading before bed is a good habit.",
    "exampleKo": "자기 전에 책을 읽는 것은 좋은 습관이에요.",
    "exampleReviewed": true
  },
  "information": {
    "meaning": "정보 (불가산명사; a piece of information: 정보 하나)",
    "example": "I need more information about the course.",
    "exampleKo": "그 강좌에 대한 정보가 더 필요해요.",
    "exampleReviewed": true
  },
  "machine": {
    "meaning": "기계, 기기",
    "example": "This machine makes coffee in less than a minute.",
    "exampleKo": "이 기계는 1분도 안 돼 커피를 만들어요.",
    "exampleReviewed": true
  },
  "meal": {
    "meaning": "식사, 한 끼",
    "example": "We enjoyed a delicious meal together.",
    "exampleKo": "함께 맛있는 식사를 했어요.",
    "exampleReviewed": true
  },
  "neighbor": {
    "meaning": "이웃 (미국식; 영국식 neighbour)",
    "example": "Our neighbor helped us move the sofa.",
    "exampleKo": "이웃이 소파 옮기는 것을 도와줬어요.",
    "exampleReviewed": true
  },
  "news": {
    "meaning": "소식, 뉴스 (불가산명사, 단수 취급)",
    "example": "I heard the news on the radio.",
    "exampleKo": "라디오에서 그 소식을 들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "뉴스·소식의 단수 취급",
        "example": "That's great news!",
        "exampleKo": "정말 좋은 소식이네요!",
        "exampleReviewed": true
      }
    ]
  },
  "novel": {
    "meaning": "소설 (명사); 새로운, 참신한 (형용사)",
    "example": "I borrowed a mystery novel from the library.",
    "exampleKo": "도서관에서 추리 소설을 빌렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "새로운, 참신한 (형용사)",
        "example": "They came up with a novel solution.",
        "exampleKo": "그들은 참신한 해결책을 생각해 냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "passenger": {
    "example": "Every passenger must wear a seat belt.",
    "exampleKo": "모든 승객은 안전벨트를 매야 해요.",
    "exampleReviewed": true
  },
  "permission": {
    "meaning": "허락, 허가 (불가산명사)",
    "example": "You need permission to enter this room.",
    "exampleKo": "이 방에 들어가려면 허락을 받아야 해요.",
    "exampleReviewed": true
  },
  "postcard": {
    "example": "She sent me a postcard while she was visiting Paris.",
    "exampleKo": "그녀는 파리를 여행하는 동안 제게 엽서를 보냈어요.",
    "exampleReviewed": true
  },
  "product": {
    "meaning": "제품, 상품; 결과물",
    "example": "Please read the instructions before using the product.",
    "exampleKo": "제품을 사용하기 전에 설명서를 읽어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결과물 (명사)",
        "example": "The book is the product of years of research.",
        "exampleKo": "그 책은 수년간의 연구 결과물이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "program": {
    "meaning": "프로그램, 방송 프로그램, 계획된 활동 (미국식)",
    "example": "The school offers an after-school music program.",
    "exampleKo": "그 학교는 방과 후 음악 프로그램을 운영해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방송 프로그램 (명사)",
        "example": "I watched a cooking program on TV.",
        "exampleKo": "TV에서 요리 프로그램을 봤어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "프로그래밍하다 (동사)",
        "example": "She programmed the robot to move forward.",
        "exampleKo": "그녀는 로봇이 앞으로 움직이도록 프로그래밍했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "project": {
    "meaning": "과제, 프로젝트, 계획된 사업 (명사)",
    "example": "Our team finished the project on time.",
    "exampleKo": "우리 팀은 프로젝트를 기한 내에 끝냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "예측하다 (동사, /prəˈdʒekt/)",
        "example": "The company projects higher sales next year.",
        "exampleKo": "그 회사는 내년 매출이 늘어날 것으로 예상해요.",
        "exampleReviewed": true
      }
    ]
  },
  "report": {
    "meaning": "보고서, 보도 (명사); 보고하다 (동사)",
    "example": "Please send me the report by Monday.",
    "exampleKo": "월요일까지 보고서를 보내 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보고하다, 신고하다 (동사)",
        "example": "Please report any problems to the manager.",
        "exampleKo": "문제가 있으면 관리자에게 알려 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "보도 (명사)",
        "example": "I read a news report about the storm.",
        "exampleKo": "폭풍에 관한 뉴스 보도를 읽었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "skill": {
    "meaning": "기술, 숙련된 능력",
    "example": "Cooking is a useful life skill.",
    "exampleKo": "요리는 일상생활에 유용한 기술이에요.",
    "exampleReviewed": true
  },
  "sport": {
    "meaning": "스포츠, 운동 경기",
    "example": "Basketball is the sport I enjoy most.",
    "exampleKo": "농구는 제가 가장 좋아하는 스포츠예요.",
    "exampleReviewed": true
  },
  "traffic": {
    "meaning": "교통량, 차량 통행; 인터넷 이용량 (불가산명사)",
    "example": "There was heavy traffic on the way home.",
    "exampleKo": "집에 오는 길에 교통 체증이 심했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인터넷 이용량, 접속량 (명사)",
        "example": "The website gets a lot of traffic on weekends.",
        "exampleKo": "그 웹사이트는 주말에 접속량이 많아요.",
        "exampleReviewed": true
      }
    ]
  },
  "village": {
    "meaning": "마을, 소규모 취락",
    "example": "My grandparents live in a small mountain village.",
    "exampleKo": "조부모님은 작은 산골 마을에 사세요.",
    "exampleReviewed": true
  },
  "website": {
    "meaning": "웹사이트, 여러 웹페이지로 이루어진 사이트",
    "example": "I found the schedule on the school's website.",
    "exampleKo": "학교 웹사이트에서 일정을 찾았어요.",
    "exampleReviewed": true
  },
  "invention": {
    "meaning": "발명품, 발명",
    "example": "The washing machine was an invention that made daily life easier.",
    "exampleKo": "세탁기는 일상생활을 더 편리하게 만든 발명품이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "발명 (명사)",
        "example": "The invention of the telephone changed communication.",
        "exampleKo": "전화기의 발명은 의사소통 방식을 바꿨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "journey": {
    "meaning": "여행, 여정 (주로 이동 과정에 초점)",
    "example": "The long journey left us tired but excited.",
    "exampleKo": "긴 여행으로 피곤했지만 설레는 기분이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비유적 여정 (명사)",
        "example": "Learning a new language is a long journey.",
        "exampleKo": "새로운 언어를 배우는 것은 긴 여정이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "map": {
    "meaning": "지도 (명사); 지도로 나타내다 (동사)",
    "example": "Can you show me the route on the map?",
    "exampleKo": "지도에서 이동 경로를 보여 주실 수 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지도로 나타내다, 경로를 계획하다 (map out)",
        "example": "Let's map out our route before we leave.",
        "exampleKo": "출발 전에 이동 경로를 계획해요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit27Middle, item.word)) return;
    const p = audit27Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit28Middle = {
  "appointment": {
    "meaning": "예약, 약속 (특히 진료·업무 등); 임명",
    "example": "I have a dentist's appointment tomorrow morning.",
    "exampleKo": "내일 아침에 치과 진료 예약이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "임명 (명사)",
        "example": "Her appointment as director was announced yesterday.",
        "exampleKo": "그녀의 이사 임명 소식이 어제 발표됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "atmosphere": {
    "meaning": "분위기; 대기",
    "example": "The café has a warm and friendly atmosphere.",
    "exampleKo": "그 카페는 따뜻하고 친근한 분위기예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대기 (명사)",
        "example": "The Earth's atmosphere protects us from much of the sun's harmful radiation.",
        "exampleKo": "지구의 대기는 태양의 유해한 복사 에너지 상당 부분으로부터 우리를 보호해요.",
        "exampleReviewed": true
      }
    ]
  },
  "basket": {
    "meaning": "바구니; 농구 골대, 득점",
    "example": "She carried the groceries home in a large basket.",
    "exampleKo": "그녀는 큰 바구니에 식료품을 담아 집으로 가져갔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "농구 골대에 공을 넣어 얻는 득점",
        "example": "She scored a basket just before the game ended.",
        "exampleKo": "그녀는 경기 종료 직전에 골을 넣었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bicycle": {
    "meaning": "자전거 (줄여서 bike)",
    "example": "I ride my bicycle to school when the weather is nice.",
    "exampleKo": "날씨가 좋으면 자전거를 타고 학교에 가요.",
    "exampleReviewed": true
  },
  "bridge": {
    "meaning": "다리, 교량; 연결하는 것",
    "example": "We crossed the bridge to get to the museum.",
    "exampleKo": "박물관에 가려고 다리를 건넜어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "차이를 좁히다, 연결하다 (동사)",
        "example": "The program helps bridge the gap between school and work.",
        "exampleKo": "그 프로그램은 학교 교육과 직장 생활 사이의 격차를 좁히는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "custom": {
    "meaning": "관습, 풍습; (형용사) 맞춤 제작의",
    "example": "Removing your shoes indoors is a common custom in Korea.",
    "exampleKo": "실내에서 신발을 벗는 것은 한국에서 흔한 관습이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "맞춤 제작의 (형용사)",
        "example": "We ordered a custom desk for the small room.",
        "exampleKo": "작은 방에 맞게 책상을 주문 제작했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "announcement": {
    "meaning": "공지, 발표, 안내 방송",
    "example": "An announcement at the airport told us that our gate had changed.",
    "exampleKo": "공항 안내 방송에서 탑승구가 바뀌었다고 알려 줬어요.",
    "exampleReviewed": true
  },
  "apology": {
    "meaning": "사과, 사죄",
    "example": "She accepted his apology after they talked.",
    "exampleKo": "두 사람이 대화한 뒤 그녀는 그의 사과를 받아들였어요.",
    "exampleReviewed": true
  },
  "application": {
    "meaning": "신청, 지원, 신청서; 응용 프로그램; 적용",
    "example": "I submitted my application for the summer course.",
    "exampleKo": "여름 강좌 신청서를 제출했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "응용 프로그램, 앱 (명사)",
        "example": "This application helps me track my expenses.",
        "exampleKo": "이 앱은 지출을 기록하는 데 도움이 돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "적용, 활용 (명사)",
        "example": "We discussed the practical applications of this technology.",
        "exampleKo": "이 기술을 실제로 활용할 방법에 대해 이야기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "audience": {
    "meaning": "청중, 관객, 시청자",
    "example": "The audience applauded at the end of the concert.",
    "exampleKo": "관객들은 공연이 끝나자 박수를 쳤어요.",
    "exampleReviewed": true
  },
  "bell": {
    "meaning": "종, 벨, 초인종",
    "example": "The bell rang just as the lesson ended.",
    "exampleKo": "수업이 끝나는 순간 종이 울렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "초인종, 벨 (명사)",
        "example": "Ring the bell when you arrive.",
        "exampleKo": "도착하면 벨을 눌러 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "campus": {
    "meaning": "대학 등의 교정, 캠퍼스",
    "example": "There is a small lake in the middle of the campus.",
    "exampleKo": "캠퍼스 한가운데 작은 호수가 있어요.",
    "exampleReviewed": true
  },
  "certificate": {
    "meaning": "증명서, 수료증, 자격증",
    "example": "You will receive a certificate after completing the course.",
    "exampleKo": "강좌를 수료하면 수료증을 받게 돼요.",
    "exampleReviewed": true
  },
  "club": {
    "meaning": "동아리, 클럽, 모임; 곤봉",
    "example": "She joined the school's photography club.",
    "exampleKo": "그녀는 학교 사진 동아리에 가입했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "골프채 (golf club)",
        "example": "He bought a new set of golf clubs.",
        "exampleKo": "그는 새 골프채 세트를 샀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conclusion": {
    "meaning": "결론, 결말",
    "example": "We reached the same conclusion after examining the evidence.",
    "exampleKo": "증거를 검토한 뒤 우리는 같은 결론에 도달했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결말, 끝부분 (명사)",
        "example": "The conclusion of the film was unexpected.",
        "exampleKo": "영화의 결말은 예상 밖이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conversation": {
    "meaning": "대화, 이야기",
    "example": "I had a short conversation with my new neighbor.",
    "exampleKo": "새 이웃과 잠깐 이야기를 나눴어요.",
    "exampleReviewed": true
  },
  "course": {
    "meaning": "강좌, 과정; 경로; 식사의 한 코스",
    "example": "I'm taking an online course in basic programming.",
    "exampleKo": "저는 기초 프로그래밍 온라인 강좌를 듣고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경로, 진행 방향 (명사)",
        "example": "The storm changed its course overnight.",
        "exampleKo": "폭풍의 이동 경로가 밤사이에 바뀌었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "식사의 한 코스 (명사)",
        "example": "We ordered a three-course meal.",
        "exampleKo": "우리는 세 가지 코스로 구성된 식사를 주문했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "degree": {
    "meaning": "학위; 정도; 도 (온도·각도 단위)",
    "example": "She earned a degree in computer science.",
    "exampleKo": "그녀는 컴퓨터 과학 학위를 받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "온도·각도의 단위, 도 (명사)",
        "example": "It's twenty degrees outside.",
        "exampleKo": "바깥 기온은 20도예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "정도 (명사)",
        "example": "The job requires a high degree of patience.",
        "exampleKo": "그 일에는 상당한 인내심이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "exam": {
    "meaning": "시험 (examination의 줄임말)",
    "example": "I studied for the math exam all weekend.",
    "exampleKo": "주말 내내 수학 시험공부를 했어요.",
    "exampleReviewed": true
  },
  "grade": {
    "meaning": "성적, 등급; 학년 (미국식); 채점하다 (동사)",
    "example": "He received a good grade on his science project.",
    "exampleKo": "그는 과학 과제에서 좋은 성적을 받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학년 (명사, 미국식)",
        "example": "My sister is in the seventh grade.",
        "exampleKo": "제 여동생은 7학년이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "채점하다 (동사)",
        "example": "The teacher is grading the exams.",
        "exampleKo": "선생님은 시험지를 채점하고 계세요.",
        "exampleReviewed": true
      }
    ]
  },
  "grammar": {
    "meaning": "문법 (불가산명사)",
    "example": "This book explains English grammar in simple terms.",
    "exampleKo": "이 책은 영어 문법을 쉽게 설명해요.",
    "exampleReviewed": true
  },
  "group": {
    "meaning": "집단, 모둠, 무리 (명사); 분류하다 (동사)",
    "example": "Our group worked together on the presentation.",
    "exampleKo": "우리 모둠은 발표를 함께 준비했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "분류하다, 무리 짓다 (동사)",
        "example": "Group the words by meaning.",
        "exampleKo": "단어들을 의미에 따라 분류하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "instruction": {
    "meaning": "지시, 설명 (보통 복수형 instructions); 교육, 지도",
    "example": "Please follow the instructions on the screen.",
    "exampleKo": "화면에 나오는 안내를 따라 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교육, 지도 (명사)",
        "example": "The course includes instruction in basic photography.",
        "exampleKo": "그 강좌에는 기초 사진 촬영 교육이 포함돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "interview": {
    "meaning": "면접, 인터뷰 (명사); 면접하다, 인터뷰하다 (동사)",
    "example": "I have a job interview on Thursday.",
    "exampleKo": "목요일에 취업 면접이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "면접하다, 인터뷰하다 (동사)",
        "example": "The reporter interviewed the author.",
        "exampleKo": "기자가 작가를 인터뷰했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "mark": {
    "meaning": "표시, 흔적; 점수 (주로 영국식); 표시하다, 채점하다 (동사)",
    "example": "The teacher gave me a high mark for my essay.",
    "exampleKo": "선생님은 제 글에 높은 점수를 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "흔적, 자국 (명사)",
        "example": "There is a small mark on the table.",
        "exampleKo": "탁자에 작은 자국이 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "표시하다 (동사)",
        "example": "Mark the correct answer with a circle.",
        "exampleKo": "정답에 동그라미를 표시하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "note": {
    "meaning": "메모, 필기; 음표; 지폐 (주로 영국식); 주목하다 (동사)",
    "example": "I wrote a note to remind myself to call her.",
    "exampleKo": "그녀에게 전화하는 걸 잊지 않으려고 메모를 남겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "음표, 음 (명사)",
        "example": "She played the wrong note on the piano.",
        "exampleKo": "그녀는 피아노에서 음 하나를 잘못 쳤어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "지폐 (명사, 주로 영국식)",
        "example": "Do you have a ten-pound note?",
        "exampleKo": "10파운드 지폐가 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "주목하다, 유의하다 (동사)",
        "example": "Please note that the office closes at five.",
        "exampleKo": "사무실이 5시에 문을 닫는다는 점에 유의해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "paragraph": {
    "meaning": "문단, 단락",
    "example": "Write one paragraph about your favorite place.",
    "exampleKo": "가장 좋아하는 장소에 관해 한 문단을 쓰세요.",
    "exampleReviewed": true
  },
  "presentation": {
    "meaning": "발표, 프레젠테이션; 제시 방식",
    "example": "She practiced giving her presentation in front of her family.",
    "exampleKo": "그녀는 가족 앞에서 발표하는 연습을 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "제시 방식, 차림새 (명사)",
        "example": "The presentation of the food was beautiful.",
        "exampleKo": "음식을 담아낸 모습이 아름다웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "semester": {
    "meaning": "학기 (보통 2학기제로 나눈 한 학기)",
    "example": "We have three major exams this semester.",
    "exampleKo": "이번 학기에는 주요 시험이 세 번 있어요.",
    "exampleReviewed": true
  },
  "vocabulary": {
    "meaning": "어휘, 어휘력, 단어 목록",
    "example": "Reading regularly can help you expand your vocabulary.",
    "exampleKo": "꾸준히 책을 읽으면 어휘력을 늘리는 데 도움이 돼요.",
    "exampleReviewed": true
  },
  "workshop": {
    "meaning": "워크숍, 실습 중심 연수·강좌; 작업장",
    "example": "I attended a workshop on public speaking.",
    "exampleKo": "대중 앞에서 말하는 법을 배우는 워크숍에 참가했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작업장 (명사)",
        "example": "He makes furniture in his workshop.",
        "exampleKo": "그는 작업장에서 가구를 만들어요.",
        "exampleReviewed": true
      }
    ]
  },
  "admission": {
    "meaning": "입장, 입장료; 입학 허가; 인정",
    "example": "Admission to the museum is free on Sundays.",
    "exampleKo": "일요일에는 박물관에 무료로 입장할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "입학 허가 (명사)",
        "example": "She applied for admission to the university.",
        "exampleKo": "그녀는 그 대학에 입학 지원을 했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "인정 (명사)",
        "example": "His admission that he was wrong surprised us.",
        "exampleKo": "그가 자신의 잘못을 인정해서 우리는 놀랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "agenda": {
    "meaning": "의제, 회의 안건 목록",
    "example": "The manager shared the meeting agenda in advance.",
    "exampleKo": "관리자가 회의 의제를 미리 공유했어요.",
    "exampleReviewed": true
  },
  "algebra": {
    "example": "We learned how to solve simple equations in algebra class.",
    "exampleKo": "대수학 수업에서 간단한 방정식을 푸는 법을 배웠어요.",
    "exampleReviewed": true
  },
  "attendance": {
    "meaning": "출석, 참석 (불가산명사)",
    "example": "The teacher takes attendance at the beginning of class.",
    "exampleKo": "선생님은 수업을 시작할 때 출석을 확인하세요.",
    "exampleReviewed": true
  },
  "chapter": {
    "meaning": "장, 단원; 인생 등의 한 시기",
    "example": "Please read the next chapter before Monday.",
    "exampleKo": "월요일 전까지 다음 장을 읽어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인생 등의 한 시기 (명사)",
        "example": "Moving abroad marked a new chapter in her life.",
        "exampleKo": "해외 이주는 그녀의 삶에 새로운 장을 열었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "comment": {
    "meaning": "의견, 논평, 댓글 (명사); 의견을 말하다 (동사)",
    "example": "She left a helpful comment on my essay.",
    "exampleKo": "그녀가 제 에세이에 유용한 의견을 남겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "댓글 (명사)",
        "example": "I left a comment under the video.",
        "exampleKo": "영상 아래에 댓글을 남겼어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "의견을 말하다 (동사)",
        "example": "She declined to comment on the decision.",
        "exampleKo": "그녀는 그 결정에 관해 의견을 밝히지 않았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "coursework": {
    "meaning": "수업 과제, 학기 중 학업 활동 (불가산명사)",
    "example": "I spend two hours a day on my coursework.",
    "exampleKo": "저는 수업 과제에 하루 두 시간을 써요.",
    "exampleReviewed": true
  },
  "credit": {
    "meaning": "학점; 공로, 인정; 신용, 외상",
    "example": "You need three more credits to graduate.",
    "exampleKo": "졸업하려면 3학점이 더 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공로, 인정 (명사)",
        "example": "Give her credit for all her hard work.",
        "exampleKo": "그녀가 열심히 노력한 공로를 인정해 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "신용, 외상 (명사)",
        "example": "They bought the furniture on credit.",
        "exampleKo": "그들은 가구를 외상으로 샀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "diploma": {
    "meaning": "졸업장, 과정 수료·자격 증서",
    "example": "He received his diploma at the graduation ceremony.",
    "exampleKo": "그는 졸업식에서 졸업장을 받았어요.",
    "exampleReviewed": true
  },
  "essay": {
    "meaning": "에세이, 짧은 논술문, 수필",
    "example": "Our teacher asked us to write an essay about friendship.",
    "exampleKo": "선생님이 우정에 관한 글을 쓰라고 하셨어요.",
    "exampleReviewed": true
  },
  "field trip": {
    "meaning": "현장 학습, 견학",
    "example": "Our class went on a field trip to the science museum.",
    "exampleKo": "우리 반은 과학관으로 현장 학습을 갔어요.",
    "exampleReviewed": true
  },
  "final": {
    "meaning": "기말시험 (주로 미국식), 결승전 (명사); 마지막의 (형용사)",
    "example": "I have to study for my history final tonight.",
    "exampleKo": "오늘 밤에는 역사 기말시험 공부를 해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결승전 (명사)",
        "example": "Our team reached the final.",
        "exampleKo": "우리 팀은 결승전에 진출했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "마지막의, 최종적인 (형용사)",
        "example": "Is that your final decision?",
        "exampleKo": "그게 최종 결정인가요?",
        "exampleReviewed": true
      }
    ]
  },
  "flashcard": {
    "meaning": "학습용 카드, 암기 카드",
    "example": "I make flashcards to help me remember new words.",
    "exampleKo": "새 단어를 쉽게 기억하려고 암기 카드를 만들어요.",
    "exampleReviewed": true
  },
  "handout": {
    "meaning": "유인물, 배포 자료; 무상 지원",
    "example": "The teacher gave us a handout before the lecture.",
    "exampleKo": "선생님이 강의 전에 유인물을 나눠 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "무상 지원, 지원금·물품 (명사)",
        "example": "The charity provides food handouts to people in need.",
        "exampleKo": "그 자선단체는 도움이 필요한 사람들에게 식량을 무료로 나눠 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "lab": {
    "meaning": "실험실 (laboratory의 줄임말)",
    "example": "We tested the water samples in the lab.",
    "exampleKo": "실험실에서 물 시료를 검사했어요.",
    "exampleReviewed": true
  },
  "midterm": {
    "meaning": "중간고사 (미국식); 중간 시기의 (형용사)",
    "example": "The midterm covers the first five chapters.",
    "exampleKo": "중간고사의 시험 범위는 1장부터 5장까지예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "중간 시기의 (형용사)",
        "example": "We discussed the results of the midterm review.",
        "exampleKo": "중간 점검 결과에 대해 이야기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "outline": {
    "meaning": "개요, 윤곽 (명사); 개략적으로 설명하다 (동사)",
    "example": "Make an outline before writing your report.",
    "exampleKo": "보고서를 쓰기 전에 개요를 작성하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "윤곽 (명사)",
        "example": "We could see the outline of the mountains.",
        "exampleKo": "산의 윤곽이 보였어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "개략적으로 설명하다 (동사)",
        "example": "She outlined the plan at the meeting.",
        "exampleKo": "그녀는 회의에서 계획을 개략적으로 설명했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "period": {
    "meaning": "기간; 교시; 마침표 (미국식); 생리 기간",
    "example": "Math is our first period on Mondays.",
    "exampleKo": "월요일 1교시는 수학이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기간 (명사)",
        "example": "The store will be closed for a short period.",
        "exampleKo": "그 가게는 잠시 문을 닫을 예정이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "마침표 (명사, 미국식)",
        "example": "Put a period at the end of the sentence.",
        "exampleKo": "문장 끝에 마침표를 찍으세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "생리 (명사)",
        "example": "My period started yesterday.",
        "exampleKo": "어제 생리가 시작됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "quiz": {
    "meaning": "짧은 시험, 퀴즈 (명사); 질문하여 시험하다 (동사)",
    "example": "We have a short vocabulary quiz every Friday.",
    "exampleKo": "금요일마다 짧은 단어 시험이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질문하여 지식을 확인하다 (동사)",
        "example": "Can you quiz me on these words?",
        "exampleKo": "이 단어들로 저한테 퀴즈를 내 줄래요?",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit28Middle, item.word)) return;
    const p = audit28Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit29Middle = {
  "staff": {
    "meaning": "직원, 교직원 등 직원 전체 (집합명사; 직원 한 명은 a staff member)",
    "example": "A member of the school staff helped me find my lost bag.",
    "exampleKo": "학교 직원 한 분이 잃어버린 가방을 찾도록 도와주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "직원을 배치하다 (동사)",
        "example": "The clinic is staffed by experienced nurses.",
        "exampleKo": "그 진료소에는 경험 많은 간호사들이 근무하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "study group": {
    "meaning": "스터디 모임, 함께 공부하는 모임",
    "example": "Our study group meets after school on Wednesdays.",
    "exampleKo": "우리 스터디 모임은 매주 수요일 방과 후에 모여요.",
    "exampleReviewed": true
  },
  "term": {
    "meaning": "용어; 학기; 임기; 조건 (복수형 terms)",
    "example": "We learned several new scientific terms today.",
    "exampleKo": "우리는 오늘 새로운 과학 용어 몇 개를 배웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학기 (명사)",
        "example": "The new term starts next week.",
        "exampleKo": "새 학기는 다음 주에 시작돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "임기 (명사)",
        "example": "She served a four-year term as mayor.",
        "exampleKo": "그녀는 시장으로 4년의 임기를 지냈어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "조건 (복수형 terms)",
        "example": "Please read the terms of the agreement carefully.",
        "exampleKo": "계약 조건을 주의 깊게 읽어 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "worksheet": {
    "meaning": "학습지, 연습 문제지; 스프레드시트의 시트",
    "example": "Please complete the worksheet before the bell rings.",
    "exampleKo": "종이 울리기 전에 학습지 문제를 다 풀어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "스프레드시트의 시트 (명사)",
        "example": "Add a new worksheet for next month's expenses.",
        "exampleKo": "다음 달 지출을 기록할 새 시트를 추가하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "citizen": {
    "meaning": "시민, 국민 (국적을 가진 사람)",
    "example": "Every citizen has a role in keeping the community clean.",
    "exampleKo": "지역 사회를 깨끗하게 유지하는 데에는 모든 시민의 역할이 중요해요.",
    "exampleReviewed": true
  },
  "difference": {
    "meaning": "차이, 차이점; 영향",
    "example": "Can you explain the difference between these two plans?",
    "exampleKo": "이 두 계획의 차이를 설명해 주실 수 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영향을 주다, 변화를 만들다 (make a difference)",
        "example": "Even a small donation can make a difference.",
        "exampleKo": "적은 기부금도 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "election": {
    "meaning": "선거, 선출",
    "example": "The school held an election for class president.",
    "exampleKo": "학교에서 학급 회장 선거를 실시했어요.",
    "exampleReviewed": true
  },
  "law": {
    "meaning": "법, 법률; 법칙",
    "example": "The new law takes effect next January.",
    "exampleKo": "새 법은 내년 1월부터 시행돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "법칙 (명사)",
        "example": "We learned about the laws of motion in science class.",
        "exampleKo": "과학 수업에서 운동 법칙을 배웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "leader": {
    "meaning": "지도자, 리더, 선두 주자",
    "example": "A good leader listens to the whole team.",
    "exampleKo": "좋은 지도자는 팀원 모두의 의견을 들어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "선두 주자 (명사)",
        "example": "The company is a leader in renewable energy.",
        "exampleKo": "그 회사는 재생 에너지 분야의 선두 주자예요.",
        "exampleReviewed": true
      }
    ]
  },
  "meeting": {
    "meaning": "회의, 모임, 만남",
    "example": "Our team has a meeting every Monday morning.",
    "exampleKo": "우리 팀은 매주 월요일 아침에 회의를 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "만남 (명사)",
        "example": "Our first meeting was at a friend's birthday party.",
        "exampleKo": "우리가 처음 만난 곳은 친구의 생일 파티였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "member": {
    "meaning": "구성원, 회원, 단원",
    "example": "My sister is a member of the school orchestra.",
    "exampleKo": "제 여동생은 학교 오케스트라 단원이에요.",
    "exampleReviewed": true
  },
  "organization": {
    "meaning": "단체, 조직; 조직화, 준비",
    "example": "This organization helps families find affordable housing.",
    "exampleKo": "이 단체는 가족들이 경제적으로 부담 없는 주거지를 찾도록 도와줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조직화, 준비 (명사)",
        "example": "The event required careful organization.",
        "exampleKo": "그 행사를 준비하려면 체계적인 계획이 필요했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "president": {
    "meaning": "대통령; 회장, 사장, 총장 (기관에 따라)",
    "example": "The club elected a new president yesterday.",
    "exampleKo": "그 동아리는 어제 새 회장을 선출했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대통령 (명사)",
        "example": "The president gave a speech on television.",
        "exampleKo": "대통령은 텔레비전에서 연설했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "기업의 사장, 기관의 장 (명사)",
        "example": "She became president of the company last year.",
        "exampleKo": "그녀는 지난해 그 회사의 사장이 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "public": {
    "meaning": "대중, 일반인 (the public); 공공의, 공개된 (형용사)",
    "example": "This park is open to the public all year round.",
    "exampleKo": "이 공원은 일 년 내내 일반인에게 개방돼 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공공의 (형용사)",
        "example": "Smoking is not allowed in this public building.",
        "exampleKo": "이 공공 건물에서는 흡연이 금지돼 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "공개적으로, 사람들 앞에서 (in public)",
        "example": "I feel nervous speaking in public.",
        "exampleKo": "사람들 앞에서 말하면 긴장돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "rule": {
    "meaning": "규칙, 규정 (명사); 통치하다 (동사)",
    "example": "Please follow the safety rules in the laboratory.",
    "exampleKo": "실험실에서는 안전 규칙을 지켜 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통치하다 (동사)",
        "example": "The queen ruled the country for many years.",
        "exampleKo": "여왕은 오랫동안 그 나라를 통치했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "service": {
    "meaning": "서비스, 봉사, 업무; 정비 (명사·동사)",
    "example": "The restaurant provides excellent service.",
    "exampleKo": "그 식당은 서비스가 아주 좋아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "봉사 활동 (명사)",
        "example": "Students take part in community service.",
        "exampleKo": "학생들은 지역 사회 봉사 활동에 참여해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "정비하다 (동사)",
        "example": "I need to get my car serviced.",
        "exampleKo": "차량 정비를 받아야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "volunteer": {
    "meaning": "자원봉사자, 자원자 (명사); 자발적으로 나서다, 자원봉사하다 (동사)",
    "example": "We need a few more volunteers for the school festival.",
    "exampleKo": "학교 축제에 자원봉사자가 몇 명 더 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자원봉사하다 (동사)",
        "example": "I volunteer at the local library twice a month.",
        "exampleKo": "저는 한 달에 두 번 지역 도서관에서 자원봉사를 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "자발적으로 나서다 (동사)",
        "example": "She volunteered to lead the discussion.",
        "exampleKo": "그녀는 자원해서 토론을 진행하기로 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "agreement": {
    "meaning": "합의, 협정; 동의",
    "example": "We reached an agreement after a long discussion.",
    "exampleKo": "우리는 긴 논의 끝에 합의에 이르렀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "동의, 의견 일치 (명사)",
        "example": "She nodded in agreement.",
        "exampleKo": "그녀는 동의한다는 뜻으로 고개를 끄덕였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "cooperation": {
    "meaning": "협력, 협조 (불가산명사)",
    "example": "The project succeeded because of everyone's cooperation.",
    "exampleKo": "모두가 협력한 덕분에 프로젝트가 성공했어요.",
    "exampleReviewed": true
  },
  "crime": {
    "meaning": "범죄, 범죄 행위",
    "example": "The police are investigating a crime that was reported last night.",
    "exampleKo": "경찰은 어젯밤에 신고된 범죄를 수사하고 있어요.",
    "exampleReviewed": true
  },
  "fairness": {
    "meaning": "공정함, 공평함 (불가산명사)",
    "example": "The new rules were designed to ensure fairness.",
    "exampleKo": "새 규칙은 공정성을 보장하도록 만들어졌어요.",
    "exampleReviewed": true
  },
  "generation": {
    "meaning": "세대; 생성, 발전(發電)",
    "example": "Each generation faces its own challenges.",
    "exampleKo": "세대마다 각기 다른 어려움에 직면해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생성, 발전 (명사)",
        "example": "Solar panels are used for electricity generation.",
        "exampleKo": "태양광 패널은 전기를 생산하는 데 사용돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "identity": {
    "meaning": "정체성; 신원",
    "example": "You need to prove your identity to open an account.",
    "exampleKo": "계좌를 개설하려면 신원을 증명해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정체성 (명사)",
        "example": "Language is an important part of cultural identity.",
        "exampleKo": "언어는 문화적 정체성의 중요한 부분이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "justice": {
    "meaning": "정의, 공정한 대우; 사법",
    "example": "The victims' families continued to demand justice.",
    "exampleKo": "피해자 가족들은 계속해서 정의가 실현되기를 요구했어요.",
    "exampleReviewed": true
  },
  "minority": {
    "meaning": "소수, 소수 집단",
    "example": "The policy aims to protect the rights of minority groups.",
    "exampleKo": "그 정책은 소수 집단의 권리를 보호하는 것을 목표로 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소수 (명사)",
        "example": "Only a small minority of students chose that option.",
        "exampleKo": "아주 적은 수의 학생만 그 선택지를 골랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "neighborhood": {
    "meaning": "동네, 인근 지역 (미국식; 영국식 neighbourhood)",
    "example": "A new grocery store opened in our neighborhood.",
    "exampleKo": "우리 동네에 새 식료품점이 문을 열었어요.",
    "exampleReviewed": true
  },
  "population growth": {
    "meaning": "인구 증가, 인구 성장",
    "example": "Rapid population growth has increased the need for schools.",
    "exampleKo": "빠른 인구 증가로 학교가 더 많이 필요해졌어요.",
    "exampleReviewed": true
  },
  "rights": {
    "meaning": "권리 (right의 복수형)",
    "example": "Everyone should know their basic rights.",
    "exampleKo": "모든 사람은 자신의 기본적인 권리를 알아야 해요.",
    "exampleReviewed": true
  },
  "volunteering": {
    "meaning": "자원봉사 활동 (불가산명사)",
    "example": "Volunteering helped me meet people in my community.",
    "exampleKo": "자원봉사 덕분에 지역 주민들을 만날 수 있었어요.",
    "exampleReviewed": true
  },
  "arrival": {
    "meaning": "도착; 도착한 사람이나 물건",
    "example": "The arrival of our train was delayed by heavy snow.",
    "exampleKo": "폭설로 우리가 탈 열차의 도착이 늦어졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "새로 도착한 사람·물건 (명사)",
        "example": "The hotel welcomed the new arrivals.",
        "exampleKo": "호텔은 새로 도착한 손님들을 맞이했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "border": {
    "meaning": "국경, 경계; 가장자리",
    "example": "We showed our passports at the border.",
    "exampleKo": "우리는 국경에서 여권을 보여 줬어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가장자리, 테두리 (명사)",
        "example": "The garden has a border of white flowers.",
        "exampleKo": "정원 가장자리에 하얀 꽃이 줄지어 피어 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "국경을 접하다 (동사)",
        "example": "Canada borders the United States.",
        "exampleKo": "캐나다는 미국과 국경을 접하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "departure": {
    "meaning": "출발; 기존 방식에서 벗어남",
    "example": "Check your flight's departure time before you leave home.",
    "exampleKo": "집에서 나가기 전에 항공편 출발 시간을 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존 방식에서 벗어남 (명사)",
        "example": "The design is a departure from our usual style.",
        "exampleKo": "이 디자인은 우리가 평소 사용하던 스타일과 달라요.",
        "exampleReviewed": true
      }
    ]
  },
  "destination": {
    "meaning": "목적지, 여행지",
    "example": "Our final destination is a small town near the coast.",
    "exampleKo": "우리의 최종 목적지는 해안 근처의 작은 마을이에요.",
    "exampleReviewed": true
  },
  "fare": {
    "meaning": "교통 요금, 운임 (명사); 지내다, 성과를 내다 (동사)",
    "example": "How much is the bus fare to the airport?",
    "exampleKo": "공항까지 버스 요금이 얼마인가요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지내다, 성과를 내다 (동사)",
        "example": "How did you fare in the interview?",
        "exampleKo": "면접은 어떻게 봤어요?",
        "exampleReviewed": true
      }
    ]
  },
  "passport": {
    "example": "Make sure your passport is valid before booking a flight.",
    "exampleKo": "항공편을 예약하기 전에 여권이 유효한지 확인하세요.",
    "exampleReviewed": true
  },
  "platform": {
    "meaning": "승강장; 단상; 온라인 플랫폼",
    "example": "The train to Busan leaves from platform three.",
    "exampleKo": "부산행 열차는 3번 승강장에서 출발해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "온라인 플랫폼 (명사)",
        "example": "The school uses an online learning platform.",
        "exampleKo": "학교는 온라인 학습 플랫폼을 사용해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "단상, 발판 (명사)",
        "example": "The speaker stood on a raised platform.",
        "exampleKo": "연설자는 높게 만든 단상 위에 서 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "route": {
    "meaning": "경로, 노선",
    "example": "This route takes us through the city center.",
    "exampleKo": "이 경로를 따라가면 도심을 지나게 돼요.",
    "exampleReviewed": true
  },
  "ticket": {
    "meaning": "표, 입장권, 승차권; 교통 위반 딱지",
    "example": "I bought a train ticket on my phone.",
    "exampleKo": "휴대전화로 기차표를 샀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교통 위반 딱지 (명사)",
        "example": "He got a parking ticket yesterday.",
        "exampleKo": "그는 어제 주차 위반 딱지를 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tour": {
    "meaning": "관광, 견학, 순회 (명사); 둘러보다, 순회하다 (동사)",
    "example": "We joined a walking tour of the old town.",
    "exampleKo": "우리는 구시가지를 걸어서 둘러보는 관광 프로그램에 참여했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "둘러보다, 관광하다 (동사)",
        "example": "We toured the museum in the afternoon.",
        "exampleKo": "오후에 박물관을 둘러봤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tourist": {
    "meaning": "관광객, 여행객",
    "example": "The tourist asked me how to get to the palace.",
    "exampleKo": "관광객이 제게 궁전으로 가는 길을 물었어요.",
    "exampleReviewed": true
  },
  "transportation": {
    "meaning": "교통, 운송, 교통수단 (주로 미국식, 불가산명사)",
    "example": "Public transportation is convenient in this city.",
    "exampleKo": "이 도시는 대중교통이 편리해요.",
    "exampleReviewed": true
  },
  "vehicle": {
    "meaning": "차량, 운송 수단",
    "example": "Please do not park your vehicle in front of the gate.",
    "exampleKo": "출입구 앞에는 차량을 주차하지 마세요.",
    "exampleReviewed": true
  },
  "visa": {
    "meaning": "비자, 사증",
    "example": "She applied for a student visa last week.",
    "exampleKo": "그녀는 지난주 학생 비자를 신청했어요.",
    "exampleReviewed": true
  },
  "accommodation": {
    "meaning": "숙소, 숙박 시설 (영국식 불가산 용법; 미국식 accommodations도 사용)",
    "example": "We booked accommodation close to the station.",
    "exampleKo": "역에서 가까운 숙소를 예약했어요.",
    "exampleReviewed": true
  },
  "aisle": {
    "meaning": "좌석·선반 사이의 통로 (s는 묵음)",
    "example": "I'd like an aisle seat, please.",
    "exampleKo": "통로 쪽 좌석으로 부탁드려요.",
    "exampleReviewed": true
  },
  "podium": {
    "meaning": "연단, 시상대",
    "example": "The speaker stepped onto the podium and began her speech.",
    "exampleKo": "연설자는 연단에 올라 연설을 시작했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시상대 (명사)",
        "example": "The three medalists stood on the podium.",
        "exampleKo": "메달을 받은 세 선수는 시상대에 섰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "booking": {
    "meaning": "예약, 예약 건",
    "example": "I received a confirmation email for my hotel booking.",
    "exampleKo": "호텔 예약 확인 이메일을 받았어요.",
    "exampleReviewed": true
  },
  "bus stop": {
    "example": "The bus stop is across the street from the bank.",
    "exampleKo": "버스 정류장은 은행 건너편에 있어요.",
    "exampleReviewed": true
  },
  "cab": {
    "meaning": "택시 (주로 미국식); 차량의 운전석 공간",
    "example": "We took a cab to the airport because it was raining.",
    "exampleKo": "비가 와서 택시를 타고 공항에 갔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "트럭 등의 운전석 공간 (명사)",
        "example": "The driver climbed into the cab of the truck.",
        "exampleKo": "운전기사가 트럭 운전석에 올라탔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "commute": {
    "meaning": "통근, 출퇴근길 (명사); 통근하다 (동사)",
    "example": "My daily commute to work takes about forty minutes each way.",
    "exampleKo": "매일 출퇴근할 때 편도로 약 40분이 걸려요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통근하다 (동사)",
        "example": "I commute to work by train.",
        "exampleKo": "저는 기차로 출퇴근해요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit29Middle, item.word)) return;
    const p = audit29Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit30Middle = {
  "delay": {
    "meaning": "지연, 지체 (명사); 미루다, 지연시키다 (동사)",
    "example": "We apologized to the customers for the delay.",
    "exampleKo": "지연된 점에 대해 고객들에게 사과했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "미루다, 지연시키다 (동사)",
        "example": "Heavy snow delayed our flight.",
        "exampleKo": "폭설로 우리 항공편이 지연됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "gate": {
    "meaning": "문, 출입구; 공항의 탑승구",
    "example": "Passengers on our flight are now boarding at gate twelve.",
    "exampleKo": "우리 항공편의 승객들이 지금 12번 탑승구에서 탑승하고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문, 출입구 (명사)",
        "example": "Please close the gate behind you.",
        "exampleKo": "들어오거나 나간 뒤 문을 닫아 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "highway": {
    "meaning": "주요 간선도로, 고속도로 (주로 미국식; 모든 highway가 고속도로인 것은 아님)",
    "example": "Traffic on the highway was heavy this morning.",
    "exampleKo": "오늘 아침 고속도로에 차가 많이 막혔어요.",
    "exampleReviewed": true
  },
  "hostel": {
    "meaning": "호스텔, 저렴한 숙박 시설 (공용 객실이 흔함)",
    "example": "We stayed at a small hostel near the old town.",
    "exampleKo": "우리는 구시가지 근처의 작은 호스텔에 머물렀어요.",
    "exampleReviewed": true
  },
  "intersection": {
    "meaning": "교차로; 교차점",
    "example": "Turn left at the next intersection.",
    "exampleKo": "다음 교차로에서 좌회전하세요.",
    "exampleReviewed": true
  },
  "itinerary": {
    "meaning": "여행 일정, 일정표",
    "example": "I shared our travel itinerary with my family.",
    "exampleKo": "가족에게 여행 일정표를 공유했어요.",
    "exampleReviewed": true
  },
  "luggage": {
    "meaning": "짐, 수하물 (불가산명사; a piece of luggage: 짐 하나)",
    "example": "You can leave your luggage at the hotel after checkout.",
    "exampleKo": "체크아웃 후에도 호텔에 짐을 맡길 수 있어요.",
    "exampleReviewed": true
  },
  "parking": {
    "meaning": "주차, 주차 공간의 이용 (불가산명사)",
    "example": "Is free parking available for hotel guests?",
    "exampleKo": "호텔 투숙객은 무료 주차가 가능한가요?",
    "exampleReviewed": true
  },
  "reservation": {
    "meaning": "예약; 유보, 의구심 (주로 복수형 reservations)",
    "example": "I need to change my dinner reservation to seven o'clock.",
    "exampleKo": "저녁 식사 예약을 7시로 변경해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의구심, 유보적인 의견 (복수형 reservations)",
        "example": "I have some reservations about the plan.",
        "exampleKo": "그 계획에 대해 조금 우려되는 점이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "transfer": {
    "meaning": "환승, 이동, 이전, 송금 (명사); 옮기다, 갈아타다 (동사)",
    "example": "We have only fifteen minutes to make the transfer.",
    "exampleKo": "환승할 시간이 15분밖에 없어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "갈아타다, 환승하다 (동사, /trænsˈfɜːr/)",
        "example": "Transfer to line two at the next station.",
        "exampleKo": "다음 역에서 2호선으로 갈아타세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "송금 (명사)",
        "example": "I paid by bank transfer.",
        "exampleKo": "계좌이체로 결제했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "way": {
    "meaning": "길, 방향; 방법, 방식",
    "example": "Is there a faster way to get to the station?",
    "exampleKo": "역까지 더 빨리 가는 방법이 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방식, 방법 (명사)",
        "example": "That's a good way to remember new words.",
        "exampleKo": "그건 새 단어를 기억하는 좋은 방법이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "가는 길에 (on the way)",
        "example": "I'll pick up some bread on the way home.",
        "exampleKo": "집에 가는 길에 빵을 좀 사 갈게요.",
        "exampleReviewed": true
      }
    ]
  },
  "account": {
    "meaning": "계좌, 계정; 설명, 이야기 (명사)",
    "example": "I opened a new savings account at the bank.",
    "exampleKo": "은행에서 새 저축 계좌를 개설했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "온라인 계정 (명사)",
        "example": "I forgot the password for my account.",
        "exampleKo": "계정 비밀번호를 잊어버렸어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "설명, 이야기 (명사)",
        "example": "She gave a detailed account of what happened.",
        "exampleKo": "그녀는 무슨 일이 있었는지 자세히 설명했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 고려하다 (take into account)",
        "example": "We need to take the weather into account.",
        "exampleKo": "날씨를 고려해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "article": {
    "meaning": "기사, 글; 물품; 관사 (문법)",
    "example": "I read an interesting article about space travel.",
    "exampleKo": "우주여행에 관한 흥미로운 기사를 읽었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관사 (문법)",
        "example": "The word 'a' is an indefinite article.",
        "exampleKo": "a는 부정관사예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "물품 (명사)",
        "example": "Please check that you haven't left any articles of clothing behind.",
        "exampleKo": "옷을 두고 온 것이 없는지 확인하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "channel": {
    "meaning": "방송·영상 채널; 수로; 전달 경로",
    "example": "Please subscribe to our school's video channel.",
    "exampleKo": "우리 학교의 영상 채널을 구독해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수로 (명사)",
        "example": "Boats travel through the narrow channel.",
        "exampleKo": "배들이 좁은 수로를 지나가요.",
        "exampleReviewed": true
      },
      {
        "meaning": "전달 경로 (명사)",
        "example": "Email is our main channel of communication.",
        "exampleKo": "이메일은 우리의 주요 소통 수단이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "connection": {
    "meaning": "연결, 접속; 관련성; 환승편",
    "example": "My internet connection keeps dropping during meetings.",
    "exampleKo": "회의 중에 인터넷 연결이 자꾸 끊겨요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관련성 (명사)",
        "example": "There is a connection between sleep and memory.",
        "exampleKo": "수면과 기억력 사이에는 관련성이 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "환승편 (명사)",
        "example": "We missed our connection in Frankfurt.",
        "exampleKo": "프랑크푸르트에서 환승편을 놓쳤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "device": {
    "meaning": "기기, 장치; 특정 목적을 위한 수단",
    "example": "Please turn off your device during the performance.",
    "exampleKo": "공연 중에는 기기를 꺼 주세요.",
    "exampleReviewed": true
  },
  "file": {
    "meaning": "파일, 서류철 (명사); 제출하다, 보관하다 (동사)",
    "example": "I attached the wrong file to the email.",
    "exampleKo": "이메일에 잘못된 파일을 첨부했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공식적으로 제출하다 (동사)",
        "example": "She filed a complaint with the company.",
        "exampleKo": "그녀는 회사에 정식으로 불만을 제기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "message": {
    "meaning": "메시지, 전달할 말; 핵심 의미 (명사); 메시지를 보내다 (동사)",
    "example": "I sent you a message about tomorrow's meeting.",
    "exampleKo": "내일 회의에 관해 메시지를 보냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "메시지를 보내다 (동사)",
        "example": "Message me when you get home.",
        "exampleKo": "집에 도착하면 메시지를 보내 줘요.",
        "exampleReviewed": true
      },
      {
        "meaning": "핵심 의미 (명사)",
        "example": "The film has a powerful message about friendship.",
        "exampleKo": "그 영화는 우정에 관한 강렬한 메시지를 담고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "network": {
    "meaning": "네트워크, 연결망, 인맥 (명사); 인맥을 쌓다 (동사)",
    "example": "The office network is down this morning.",
    "exampleKo": "오늘 아침 사무실 네트워크가 먹통이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인맥, 사람들의 연결망 (명사)",
        "example": "She has a wide network of professional contacts.",
        "exampleKo": "그녀는 업무상 인맥이 넓어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "인맥을 쌓다 (동사)",
        "example": "The conference is a chance to network with other designers.",
        "exampleKo": "그 회의는 다른 디자이너들과 인맥을 쌓을 기회예요.",
        "exampleReviewed": true
      }
    ]
  },
  "password": {
    "meaning": "비밀번호, 암호",
    "example": "Choose a strong password for your account.",
    "exampleKo": "계정에 사용할 보안성이 높은 비밀번호를 정하세요.",
    "exampleReviewed": true
  },
  "signal": {
    "meaning": "신호 (명사); 신호를 보내다, 나타내다 (동사)",
    "example": "My phone has no signal inside the tunnel.",
    "exampleKo": "터널 안에서는 휴대전화 신호가 잡히지 않아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신호를 보내다 (동사)",
        "example": "The driver signaled before turning left.",
        "exampleKo": "운전자는 좌회전하기 전에 방향지시등을 켰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "software": {
    "meaning": "소프트웨어, 프로그램의 총칭 (불가산명사)",
    "example": "The software automatically saves your work.",
    "exampleKo": "그 소프트웨어는 작업 내용을 자동으로 저장해요.",
    "exampleReviewed": true
  },
  "video": {
    "meaning": "영상, 동영상",
    "example": "She sent me a short video from the concert.",
    "exampleKo": "그녀는 콘서트에서 찍은 짧은 영상을 보내 줬어요.",
    "exampleReviewed": true
  },
  "wireless": {
    "meaning": "무선의, 선을 연결하지 않는 (형용사)",
    "example": "This wireless keyboard connects to my tablet.",
    "exampleKo": "이 무선 키보드는 제 태블릿에 연결돼요.",
    "exampleReviewed": true,
    "partOfSpeech": "adjective"
  },
  "app": {
    "meaning": "앱, 응용 프로그램 (application의 줄임말)",
    "example": "I use an app to track my daily spending.",
    "exampleKo": "저는 앱으로 매일 지출을 기록해요.",
    "exampleReviewed": true
  },
  "browser": {
    "meaning": "웹 브라우저, 웹페이지를 열어 보는 프로그램",
    "example": "Open the website in a different browser.",
    "exampleKo": "다른 브라우저에서 그 웹사이트를 열어 보세요.",
    "exampleReviewed": true
  },
  "emoji": {
    "meaning": "이모지, 메시지에 쓰는 그림 문자",
    "example": "He added a smiley emoji to the end of his message.",
    "exampleKo": "그는 메시지 끝에 웃는 얼굴 이모지를 넣었어요.",
    "exampleReviewed": true
  },
  "hashtag": {
    "meaning": "해시태그 (#으로 시작하는 주제 표시)",
    "example": "Add a hashtag so people can find your post.",
    "exampleKo": "사람들이 게시물을 찾을 수 있도록 해시태그를 넣으세요.",
    "exampleReviewed": true
  },
  "icon": {
    "meaning": "아이콘, 그림 기호; 상징적 인물",
    "example": "Tap the bell icon to turn on notifications.",
    "exampleKo": "알림을 켜려면 종 모양 아이콘을 누르세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상징적인 인물 (명사)",
        "example": "She became a fashion icon.",
        "exampleKo": "그녀는 패션의 상징적인 인물이 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "login": {
    "meaning": "로그인, 로그인 정보 (명사; 동사는 log in)",
    "example": "Enter your login details to access your account.",
    "exampleKo": "계정에 접속하려면 로그인 정보를 입력하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "로그인하다 (log in, 두 단어로 쓰는 동사)",
        "example": "You need to log in to view your messages.",
        "exampleKo": "메시지를 보려면 로그인해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "online": {
    "meaning": "온라인으로, 인터넷을 통해 (부사); 온라인의 (형용사)",
    "example": "You can submit the application online.",
    "exampleKo": "신청서를 온라인으로 제출할 수 있어요.",
    "exampleReviewed": true,
    "partOfSpeech": "adverb",
    "addSenses": [
      {
        "meaning": "온라인의 (형용사)",
        "example": "I'm taking an online English course.",
        "exampleKo": "온라인 영어 강좌를 듣고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "podcast": {
    "meaning": "팟캐스트, 인터넷으로 제공되는 연속적인 음성·영상 콘텐츠",
    "example": "I listen to a history podcast on my way to work.",
    "exampleKo": "출근길에 역사 팟캐스트를 들어요.",
    "exampleReviewed": true
  },
  "profile": {
    "meaning": "프로필, 개인 소개; 옆모습",
    "example": "She updated her profile picture yesterday.",
    "exampleKo": "그녀는 어제 프로필 사진을 바꿨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "옆모습 (명사)",
        "example": "The portrait shows her in profile.",
        "exampleKo": "그 초상화에는 그녀의 옆모습이 그려져 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "social media": {
    "meaning": "소셜 미디어, 온라인 소통·공유 매체",
    "example": "Many students share their artwork on social media.",
    "exampleKo": "많은 학생이 소셜 미디어에 자신의 작품을 공유해요.",
    "exampleReviewed": true
  },
  "update": {
    "meaning": "업데이트, 최신 정보 (명사); 갱신하다, 새 정보를 알려 주다 (동사)",
    "example": "The app needs an update before it will open.",
    "exampleKo": "앱을 실행하려면 먼저 업데이트해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "최신 정보, 진행 상황 (명사)",
        "example": "Can you give me an update on the project?",
        "exampleKo": "프로젝트 진행 상황을 알려 주시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "갱신하다 (동사, /ʌpˈdeɪt/)",
        "example": "Please update your contact information.",
        "exampleKo": "연락처 정보를 갱신해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "user": {
    "meaning": "사용자, 이용자",
    "example": "Each user can change the language in the settings.",
    "exampleKo": "사용자는 설정에서 언어를 변경할 수 있어요.",
    "exampleReviewed": true
  },
  "artist": {
    "meaning": "예술가, 화가, 공연 예술가 등",
    "example": "The artist showed us how she mixes her paints.",
    "exampleKo": "그 화가는 물감을 섞는 방법을 보여 줬어요.",
    "exampleReviewed": true
  },
  "artwork": {
    "meaning": "미술 작품, 삽화·디자인 등 시각 작품",
    "example": "Students displayed their artwork in the school hallway.",
    "exampleKo": "학생들이 학교 복도에 미술 작품을 전시했어요.",
    "exampleReviewed": true
  },
  "band": {
    "meaning": "밴드, 악단; 띠, 밴드",
    "example": "My friend's band is playing at the festival tonight.",
    "exampleKo": "제 친구가 속한 밴드가 오늘 밤 축제에서 공연해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "띠, 고무줄 등 (명사)",
        "example": "She tied the papers together with a rubber band.",
        "exampleKo": "그녀는 고무줄로 종이들을 묶었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "canvas": {
    "meaning": "캔버스, 그림용 천; 질긴 면직물",
    "example": "She painted a landscape on a large canvas.",
    "exampleKo": "그녀는 큰 캔버스에 풍경화를 그렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질긴 천 (명사)",
        "example": "I bought a canvas bag for grocery shopping.",
        "exampleKo": "장을 볼 때 쓸 캔버스 천 가방을 샀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "cartoon": {
    "meaning": "만화, 만화 영화, 풍자 만화",
    "example": "My little brother watches a cartoon after breakfast.",
    "exampleKo": "제 남동생은 아침을 먹고 만화 영화를 봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "풍자 만화 (명사)",
        "example": "The newspaper published a political cartoon.",
        "exampleKo": "신문에 정치 풍자 만화가 실렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "choir": {
    "meaning": "합창단, 성가대",
    "example": "The school choir practiced for the winter concert.",
    "exampleKo": "학교 합창단은 겨울 음악회를 위해 연습했어요.",
    "exampleReviewed": true
  },
  "costume": {
    "meaning": "의상, 분장용 옷, 무대 의상",
    "example": "I made the costume for our school play.",
    "exampleKo": "저는 학교 연극에 쓸 의상을 만들었어요.",
    "exampleReviewed": true
  },
  "exhibition": {
    "meaning": "전시회, 전시",
    "example": "The photography exhibition opens next weekend.",
    "exampleKo": "사진 전시회는 다음 주말에 열려요.",
    "exampleReviewed": true
  },
  "gallery": {
    "meaning": "미술관, 화랑; 작품·사진 모음",
    "example": "You can see paintings by local artists at this gallery.",
    "exampleKo": "이 미술관에서는 지역 화가들의 그림을 볼 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사진·작품 모음 (명사)",
        "example": "Open the photo gallery on your phone.",
        "exampleKo": "휴대전화의 사진 갤러리를 열어 보세요.",
        "exampleReviewed": true
      }
    ]
  },
  "instrument": {
    "meaning": "악기; 도구, 기구, 측정 장치",
    "example": "Which musical instrument would you like to learn?",
    "exampleKo": "어떤 악기를 배우고 싶나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "측정 기구 (명사)",
        "example": "A thermometer is an instrument for measuring temperature.",
        "exampleKo": "온도계는 온도를 측정하는 기구예요.",
        "exampleReviewed": true
      }
    ]
  },
  "melody": {
    "meaning": "선율, 멜로디",
    "example": "I recognized the melody but couldn't remember the song's name.",
    "exampleKo": "멜로디는 익숙했지만 노래 제목이 기억나지 않았어요.",
    "exampleReviewed": true
  },
  "performance": {
    "meaning": "공연, 연기; 성과, 성능",
    "example": "The dancers received a standing ovation after their performance.",
    "exampleKo": "무용수들은 공연이 끝난 뒤 기립 박수를 받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "성능 (명사)",
        "example": "The update improved the performance of my laptop.",
        "exampleKo": "업데이트로 노트북의 성능이 좋아졌어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "성과, 수행 결과 (명사)",
        "example": "The teacher praised her performance in class.",
        "exampleKo": "선생님은 그녀의 수업 성과를 칭찬하셨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "photography": {
    "meaning": "사진 촬영, 사진술 (불가산명사)",
    "example": "She became interested in photography during her travels.",
    "exampleKo": "그녀는 여행하면서 사진 찍는 일에 관심을 갖게 됐어요.",
    "exampleReviewed": true
  },
  "poem": {
    "meaning": "시, 시 작품",
    "example": "Our teacher asked us to write a short poem about spring.",
    "exampleKo": "선생님은 봄을 주제로 짧은 시를 쓰라고 하셨어요.",
    "exampleReviewed": true
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit30Middle, item.word)) return;
    const p = audit30Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    if (p.partOfSpeech) item.partOfSpeech = p.partOfSpeech;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit31Middle = {
  "poet": {
    "meaning": "시인, 시를 쓰는 사람",
    "example": "The poet read her latest poem aloud at the library.",
    "exampleKo": "그 시인은 도서관에서 자신의 최신 시를 낭독했어요.",
    "exampleReviewed": true
  },
  "portrait": {
    "meaning": "초상화, 인물 사진; 인물 묘사",
    "example": "The portrait of her grandmother hangs in the living room.",
    "exampleKo": "그녀의 할머니를 그린 초상화가 거실에 걸려 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인물 사진 (명사)",
        "example": "The photographer took a portrait of my family.",
        "exampleKo": "사진작가는 우리 가족의 인물 사진을 찍었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "rhythm": {
    "meaning": "리듬, 박자감; 규칙적인 반복",
    "example": "Try clapping your hands to the rhythm of the music.",
    "exampleKo": "음악의 리듬에 맞춰 손뼉을 쳐 보세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "규칙적인 반복, 생활 리듬 (명사)",
        "example": "It took me a week to get back into my daily rhythm.",
        "exampleKo": "일상 리듬을 되찾는 데 일주일이 걸렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "scene": {
    "meaning": "장면; 사건 현장; 특정 활동 분야",
    "example": "The final scene of the movie made me cry.",
    "exampleKo": "영화의 마지막 장면을 보고 눈물이 났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사건 현장 (명사)",
        "example": "Police arrived at the scene of the accident.",
        "exampleKo": "경찰이 사고 현장에 도착했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "특정 활동 분야 (명사)",
        "example": "The city has a lively music scene.",
        "exampleKo": "그 도시에서는 음악 활동이 활발해요.",
        "exampleReviewed": true
      }
    ]
  },
  "stage": {
    "meaning": "무대; 단계, 시기 (명사); 공연을 올리다 (동사)",
    "example": "The actors walked onto the stage when the lights came on.",
    "exampleKo": "조명이 켜지자 배우들이 무대 위로 걸어 나왔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "단계, 시기 (명사)",
        "example": "We're still in the early stages of the project.",
        "exampleKo": "우리는 아직 프로젝트의 초기 단계에 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "공연을 올리다 (동사)",
        "example": "The theater will stage a new play this summer.",
        "exampleKo": "그 극장은 올여름 새 연극을 무대에 올릴 예정이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "title": {
    "meaning": "제목; 직함, 칭호; 우승 타이틀",
    "example": "I forgot the title of the book you recommended.",
    "exampleKo": "추천해 주신 책의 제목을 잊어버렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "직함 (명사)",
        "example": "What's your official job title?",
        "exampleKo": "공식 직함이 무엇인가요?",
        "exampleReviewed": true
      },
      {
        "meaning": "우승 타이틀 (명사)",
        "example": "She won her first national title.",
        "exampleKo": "그녀는 처음으로 전국 대회에서 우승했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "viewer": {
    "meaning": "시청자, 관람객 (영상·작품을 보는 사람)",
    "example": "Millions of viewers watched the live broadcast.",
    "exampleKo": "수백만 명의 시청자가 생방송을 시청했어요.",
    "exampleReviewed": true
  },
  "animation": {
    "meaning": "애니메이션, 움직이는 영상 제작 기법",
    "example": "The animation was created by a small team of students.",
    "exampleKo": "그 애니메이션은 몇 명의 학생이 한 팀을 이루어 제작했어요.",
    "exampleReviewed": true
  },
  "applause": {
    "meaning": "박수, 갈채 (불가산명사)",
    "example": "The audience burst into applause after the song.",
    "exampleKo": "노래가 끝나자 관객들이 큰 박수를 보냈어요.",
    "exampleReviewed": true
  },
  "audition": {
    "meaning": "오디션, 배역·공연을 위한 실기 심사 (명사); 오디션을 보다 (동사)",
    "example": "She has an audition for the school musical tomorrow.",
    "exampleKo": "그녀는 내일 학교 뮤지컬 오디션을 봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "오디션을 보다 (동사)",
        "example": "He auditioned for the lead role.",
        "exampleKo": "그는 주연 배역에 지원해 오디션을 봤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "composer": {
    "example": "The composer wrote this piece when he was only sixteen.",
    "exampleKo": "그 작곡가는 겨우 열여섯 살 때 이 곡을 작곡했어요.",
    "exampleReviewed": true
  },
  "craft": {
    "meaning": "공예, 숙련된 기술; 선박·항공기 (명사); 정성 들여 만들다 (동사)",
    "example": "My grandfather taught me a traditional craft.",
    "exampleKo": "할아버지는 제게 전통 공예를 가르쳐 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정성 들여 만들다 (동사)",
        "example": "She carefully crafted a wooden jewelry box.",
        "exampleKo": "그녀는 나무 보석함을 정성 들여 만들었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "숙련된 기술 (명사)",
        "example": "The writer spent years perfecting her craft.",
        "exampleKo": "그 작가는 글쓰기 기술을 다듬는 데 수년을 보냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "film": {
    "meaning": "영화; 필름, 얇은 막 (명사); 촬영하다 (동사)",
    "example": "We watched a short film made by local teenagers.",
    "exampleKo": "우리는 지역 청소년들이 만든 단편 영화를 봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "촬영하다 (동사)",
        "example": "We filmed the concert with our phones.",
        "exampleKo": "휴대전화로 콘서트를 촬영했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "얇은 막 (명사)",
        "example": "A thin film of oil covered the surface of the soup.",
        "exampleKo": "수프 표면에 얇은 기름막이 떠 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "lyrics": {
    "meaning": "노래 가사 (복수형)",
    "example": "I looked up the lyrics so I could sing along.",
    "exampleKo": "따라 부르려고 노래 가사를 찾아봤어요.",
    "exampleReviewed": true
  },
  "musician": {
    "meaning": "음악가, 연주자",
    "example": "The musician tuned her guitar before the show.",
    "exampleKo": "그 음악가는 공연 전에 기타를 조율했어요.",
    "exampleReviewed": true
  },
  "screenplay": {
    "meaning": "영화 각본, 시나리오",
    "example": "The director made several changes to the screenplay.",
    "exampleKo": "감독은 각본을 여러 군데 수정했어요.",
    "exampleReviewed": true
  },
  "studio": {
    "meaning": "작업실, 녹음실, 촬영 스튜디오",
    "example": "The artist works in a small studio behind her house.",
    "exampleKo": "그 예술가는 집 뒤편의 작은 작업실에서 작업해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원룸형 주거 공간 (studio apartment)",
        "example": "She rents a studio apartment near her office.",
        "exampleKo": "그녀는 사무실 근처에 원룸을 빌려 살아요.",
        "exampleReviewed": true
      }
    ]
  },
  "talent": {
    "meaning": "재능, 소질; 재능 있는 사람들",
    "example": "She has a natural talent for playing the piano.",
    "exampleKo": "그녀는 피아노 연주에 타고난 재능이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "재능 있는 사람들 (명사)",
        "example": "The company is looking for new talent.",
        "exampleKo": "그 회사는 새로운 인재를 찾고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ticket office": {
    "meaning": "매표소, 표를 판매하는 곳",
    "example": "You can collect your tickets at the ticket office.",
    "exampleKo": "매표소에서 표를 수령할 수 있어요.",
    "exampleReviewed": true
  },
  "wellness": {
    "meaning": "신체적·정신적 건강과 건강 관리 (불가산명사)",
    "example": "The company offers a wellness program for employees.",
    "exampleKo": "회사는 직원들을 위한 건강 관리 프로그램을 운영해요.",
    "exampleReviewed": true
  },
  "dentist": {
    "example": "I have an appointment with the dentist tomorrow morning.",
    "exampleKo": "내일 아침에 치과 진료 예약이 있어요.",
    "exampleReviewed": true
  },
  "diet": {
    "meaning": "평소 식단, 식습관; 체중 조절 등을 위한 식이요법 (명사); 식이 조절을 하다 (동사)",
    "example": "I'm trying to include more vegetables in my diet.",
    "exampleKo": "식단에 채소를 더 많이 넣으려고 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "체중 조절 등을 위한 식이요법 (명사)",
        "example": "He's on a low-salt diet.",
        "exampleKo": "그는 저염 식단을 따르고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fever": {
    "meaning": "발열, 열; 열광",
    "example": "She stayed home because she had a high fever.",
    "exampleKo": "그녀는 열이 높아서 집에서 쉬었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "열광 (명사)",
        "example": "Football fever swept through the town.",
        "exampleKo": "축구 열기가 마을 전체에 퍼졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fitness": {
    "meaning": "체력, 신체 건강; 적합성",
    "example": "Walking every day has improved my fitness.",
    "exampleKo": "매일 걸었더니 체력이 좋아졌어요.",
    "exampleReviewed": true
  },
  "headache": {
    "meaning": "두통; 골칫거리",
    "example": "I got a headache after staring at the screen all afternoon.",
    "exampleKo": "오후 내내 화면을 들여다봤더니 머리가 아팠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "골칫거리 (명사, 비유적)",
        "example": "The constant delays are a real headache.",
        "exampleKo": "계속되는 지연이 정말 골칫거리예요.",
        "exampleReviewed": true
      }
    ]
  },
  "pain": {
    "meaning": "통증, 고통; 정신적 괴로움",
    "example": "Tell the doctor where you feel the most pain.",
    "exampleKo": "어디가 가장 아픈지 의사에게 말씀하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정신적 고통 (명사)",
        "example": "It took time to overcome the pain of losing a friend.",
        "exampleKo": "친구를 잃은 슬픔을 극복하는 데 시간이 걸렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "pressure": {
    "meaning": "압력, 압박감; 혈압 (blood pressure)",
    "example": "The nurse checked my blood pressure before the examination.",
    "exampleKo": "간호사가 진찰 전에 제 혈압을 쟀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "압박감 (명사)",
        "example": "I work better when I'm not under pressure.",
        "exampleKo": "압박을 받지 않을 때 일을 더 잘해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "물리적 압력 (명사)",
        "example": "Check the tire pressure before a long trip.",
        "exampleKo": "장거리 여행 전에 타이어 공기압을 확인하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "stress": {
    "meaning": "스트레스, 압박; 강세 (명사); 강조하다 (동사)",
    "example": "Taking short breaks helps me manage stress at work.",
    "exampleKo": "중간중간 짧게 쉬면 직장에서 받는 스트레스를 관리하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "강세 (명사)",
        "example": "In this word, the stress falls on the second syllable.",
        "exampleKo": "이 단어에서는 두 번째 음절에 강세가 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "강조하다 (동사)",
        "example": "The teacher stressed the importance of regular practice.",
        "exampleKo": "선생님은 꾸준한 연습의 중요성을 강조하셨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "appointment card": {
    "meaning": "진료·방문 예약 일시가 적힌 카드",
    "example": "The receptionist wrote the date on my appointment card.",
    "exampleKo": "접수 직원이 예약 카드에 날짜를 적어 줬어요.",
    "exampleReviewed": true
  },
  "bandage": {
    "meaning": "붕대 (명사); 붕대를 감다 (동사)",
    "example": "The nurse wrapped a clean bandage around my wrist.",
    "exampleKo": "간호사가 제 손목에 깨끗한 붕대를 감아 줬어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "붕대를 감다 (동사)",
        "example": "The nurse bandaged his injured hand.",
        "exampleKo": "간호사가 그의 다친 손에 붕대를 감아 줬어요.",
        "exampleReviewed": true
      }
    ]
  },
  "checkup": {
    "meaning": "검진, 건강검진 (미국식; check-up도 사용)",
    "example": "I booked a checkup for next Thursday.",
    "exampleKo": "다음 주 목요일로 건강검진을 예약했어요.",
    "exampleReviewed": true
  },
  "clinic": {
    "meaning": "의원, 진료소, 전문 진료 기관",
    "example": "There's a small clinic across from the station.",
    "exampleKo": "역 맞은편에 작은 진료소가 있어요.",
    "exampleReviewed": true
  },
  "emergency": {
    "meaning": "긴급 상황, 응급 상황",
    "example": "Call for help immediately in an emergency.",
    "exampleKo": "응급 상황에서는 즉시 도움을 요청하세요.",
    "exampleReviewed": true
  },
  "injury": {
    "meaning": "부상, 신체적 손상",
    "example": "She took a break from running after her ankle injury.",
    "exampleKo": "그녀는 발목 부상 이후 달리기를 잠시 쉬었어요.",
    "exampleReviewed": true
  },
  "nap": {
    "meaning": "짧은 잠, 낮잠 (명사); 잠깐 자다 (동사)",
    "example": "I took a short nap after lunch.",
    "exampleKo": "점심을 먹고 잠깐 낮잠을 잤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잠깐 자다 (동사)",
        "example": "The baby napped for an hour.",
        "exampleKo": "아기는 한 시간 동안 낮잠을 잤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "nutrition": {
    "meaning": "영양, 영양 섭취 (불가산명사)",
    "example": "Good nutrition is important for growing children.",
    "exampleKo": "성장기 어린이에게는 균형 잡힌 영양 섭취가 중요해요.",
    "exampleReviewed": true
  },
  "recovery": {
    "meaning": "회복; 되찾음, 복구",
    "example": "The doctor said her recovery was going well.",
    "exampleKo": "의사는 그녀가 잘 회복하고 있다고 말했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "복구 (명사)",
        "example": "The software helps with data recovery.",
        "exampleKo": "그 소프트웨어는 데이터 복구에 도움이 돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경기 회복 (명사)",
        "example": "The economy is showing signs of recovery.",
        "exampleKo": "경제가 회복될 조짐을 보이고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "routine": {
    "meaning": "일과, 정해진 절차 (명사); 일상적인, 정기적인 (형용사)",
    "example": "My morning routine includes stretching and eating breakfast.",
    "exampleKo": "제 아침 일과에는 스트레칭과 아침 식사가 포함돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일상적인, 정기적인 (형용사)",
        "example": "The car needs a routine inspection.",
        "exampleKo": "차량에 정기 점검이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "throat": {
    "meaning": "목구멍, 인후",
    "example": "My throat feels dry after speaking for hours.",
    "exampleKo": "몇 시간 동안 말을 했더니 목이 건조해요.",
    "exampleReviewed": true
  },
  "well-being": {
    "meaning": "신체적·정신적 안녕, 건강하고 행복한 상태",
    "example": "Spending time with friends supports my emotional well-being.",
    "exampleKo": "친구들과 시간을 보내면 정서적 안정에 도움이 돼요.",
    "exampleReviewed": true
  },
  "appointment time": {
    "meaning": "예약 시간, 약속한 방문 시간",
    "example": "I need to change my appointment time to three o'clock.",
    "exampleKo": "예약 시간을 세 시로 변경해야 해요.",
    "exampleReviewed": true
  },
  "allergy": {
    "meaning": "알레르기, 특정 물질에 대한 과민 반응",
    "example": "Please tell us if your child has a food allergy.",
    "exampleKo": "자녀에게 음식 알레르기가 있다면 알려 주세요.",
    "exampleReviewed": true
  },
  "breath": {
    "meaning": "숨, 호흡, 한 번의 숨 (명사; 동사 breathe와 구별)",
    "example": "Take a deep breath before you start speaking.",
    "exampleKo": "말하기 전에 숨을 깊이 들이마시세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "숨이 차서 (out of breath)",
        "example": "I was out of breath after climbing the stairs.",
        "exampleKo": "계단을 올라가고 나니 숨이 찼어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "숨을 참다 (hold one's breath)",
        "example": "He held his breath while swimming underwater.",
        "exampleKo": "그는 물속에서 수영하는 동안 숨을 참았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "care": {
    "meaning": "돌봄, 보살핌; 주의, 조심 (명사); 신경 쓰다, 돌보다 (동사)",
    "example": "My grandmother needs extra care after her surgery.",
    "exampleKo": "할머니는 수술 후 더 세심한 돌봄이 필요하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주의, 조심 (명사)",
        "example": "Handle the glass with care.",
        "exampleKo": "유리 제품을 조심해서 다루세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "신경 쓰다, 중요하게 여기다 (동사)",
        "example": "I care about what you think.",
        "exampleKo": "저는 당신이 어떻게 생각하는지를 중요하게 여겨요.",
        "exampleReviewed": true
      },
      {
        "meaning": "돌보다 (care for)",
        "example": "She cares for her elderly father.",
        "exampleKo": "그녀는 연로한 아버지를 돌봐요.",
        "exampleReviewed": true
      }
    ]
  },
  "confidence": {
    "meaning": "자신감; 신뢰, 확신",
    "example": "Practicing every day helped her build confidence.",
    "exampleKo": "매일 연습한 덕분에 그녀는 자신감을 키웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신뢰, 확신 (명사)",
        "example": "I have confidence in our team.",
        "exampleKo": "저는 우리 팀을 신뢰해요.",
        "exampleReviewed": true
      }
    ]
  },
  "contentment": {
    "meaning": "만족감, 마음이 충족된 상태 (불가산명사)",
    "example": "She felt a deep sense of contentment with her quiet life.",
    "exampleKo": "그녀는 소박하고 조용한 삶에 깊은 만족감을 느꼈어요.",
    "exampleReviewed": true
  },
  "courage": {
    "meaning": "용기 (불가산명사)",
    "example": "It took courage to admit that I was wrong.",
    "exampleKo": "제가 틀렸다는 것을 인정하려면 용기가 필요했어요.",
    "exampleReviewed": true
  },
  "curiosity": {
    "meaning": "호기심; 진기한 물건이나 대상",
    "example": "The child's curiosity led her to ask many questions.",
    "exampleKo": "그 아이는 호기심 때문에 질문을 많이 했어요.",
    "exampleReviewed": true
  },
  "disappointment": {
    "meaning": "실망, 실망감; 실망스러운 사람·일",
    "example": "I could hear the disappointment in his voice.",
    "exampleKo": "그의 목소리에서 실망한 마음이 느껴졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실망스러운 일 (가산명사)",
        "example": "The canceled concert was a big disappointment.",
        "exampleKo": "콘서트가 취소된 것은 정말 실망스러운 일이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "doubt": {
    "meaning": "의심, 의문 (명사); 의심하다 (동사; b는 묵음)",
    "example": "There is some doubt about the accuracy of the results.",
    "exampleKo": "그 결과의 정확성에 대해 어느 정도 의문이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의심하다 (동사)",
        "example": "I doubt that the store will be open this late.",
        "exampleKo": "이렇게 늦은 시간에 가게가 열려 있을 것 같지는 않아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "의심할 여지 없이 (without a doubt)",
        "example": "She's without a doubt the best player on the team.",
        "exampleKo": "그녀는 의심할 여지 없이 팀에서 가장 뛰어난 선수예요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit31Middle, item.word)) return;
    const p = audit31Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit32Middle = {
  "dream": {
    "meaning": "꿈, 꿈속 경험; 장래의 소망 (명사); 꿈꾸다 (동사)",
    "example": "Her dream is to become a wildlife photographer.",
    "exampleKo": "그녀의 꿈은 야생동물 사진가가 되는 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잠잘 때 꾸는 꿈 (명사)",
        "example": "I had a strange dream last night.",
        "exampleKo": "어젯밤에 이상한 꿈을 꿨어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "꿈꾸다, 소망하다 (dream of)",
        "example": "She dreams of opening her own bakery.",
        "exampleKo": "그녀는 자신의 빵집을 여는 꿈을 꿔요.",
        "exampleReviewed": true
      }
    ]
  },
  "fear": {
    "meaning": "두려움, 공포 (명사); 두려워하다 (동사)",
    "example": "He learned to manage his fear of speaking in public.",
    "exampleKo": "그는 사람들 앞에서 말할 때 느끼는 두려움을 조절하는 법을 배웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "두려워하다 (동사)",
        "example": "Some children fear the dark.",
        "exampleKo": "어떤 아이들은 어둠을 무서워해요.",
        "exampleReviewed": true
      }
    ]
  },
  "feeling": {
    "meaning": "감정, 기분; 느낌, 감각; 예감",
    "example": "I had a strange feeling that I had forgotten something.",
    "exampleKo": "뭔가를 잊어버린 것 같은 이상한 느낌이 들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신체 감각 (명사)",
        "example": "I've lost feeling in my fingertips.",
        "exampleKo": "손끝에 감각이 없어졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "imagination": {
    "meaning": "상상력, 상상 (명사)",
    "example": "Reading stories can help children develop their imagination.",
    "exampleKo": "이야기책을 읽으면 아이들이 상상력을 기르는 데 도움이 돼요.",
    "exampleReviewed": true
  },
  "interest": {
    "meaning": "관심, 흥미; 이자; 이해관계 (명사); 관심을 끌다 (동사)",
    "example": "She developed an interest in history after visiting the museum.",
    "exampleKo": "그녀는 박물관을 방문한 뒤 역사에 관심을 갖게 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이자 (명사)",
        "example": "This savings account earns interest.",
        "exampleKo": "이 저축 계좌에는 이자가 붙어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "관심을 끌다 (동사)",
        "example": "Does this topic interest you?",
        "exampleKo": "이 주제에 관심이 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "이해관계, 이익 (명사)",
        "example": "The decision is in the best interests of the children.",
        "exampleKo": "그 결정은 아이들에게 가장 이로운 선택이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "mood": {
    "meaning": "기분, 심리 상태; 분위기",
    "example": "Listening to music often improves my mood.",
    "exampleKo": "음악을 들으면 기분이 좋아지는 경우가 많아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하고 싶은 기분 (in the mood for)",
        "example": "I'm in the mood for something spicy.",
        "exampleKo": "매운 음식이 당겨요.",
        "exampleReviewed": true
      }
    ]
  },
  "patience": {
    "meaning": "인내심, 참을성 (불가산명사)",
    "example": "Learning a new language takes time and patience.",
    "exampleKo": "새로운 언어를 배우려면 시간과 인내심이 필요해요.",
    "exampleReviewed": true
  },
  "peace": {
    "meaning": "평화; 평온, 마음의 안정 (불가산명사)",
    "example": "After the argument, they talked calmly and made peace.",
    "exampleKo": "말다툼한 뒤 그들은 차분히 대화하고 화해했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평화 (명사)",
        "example": "Everyone hopes for lasting peace.",
        "exampleKo": "모두가 지속적인 평화를 바라요.",
        "exampleReviewed": true
      },
      {
        "meaning": "평온, 조용함 (명사)",
        "example": "I need some peace and quiet after work.",
        "exampleKo": "퇴근 후에는 조용히 쉬고 싶어요.",
        "exampleReviewed": true
      }
    ]
  },
  "pleasure": {
    "meaning": "즐거움, 기쁨; 기쁜 일",
    "example": "It was a pleasure to meet your family.",
    "exampleKo": "가족분들을 만나서 정말 기뻤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "천만에요, 기꺼이요 (My pleasure)",
        "example": "It was my pleasure to help.",
        "exampleKo": "기꺼이 도와드린 거예요.",
        "exampleReviewed": true
      }
    ]
  },
  "pride": {
    "meaning": "자부심, 긍지; 자존심",
    "example": "She took pride in completing the work on her own.",
    "exampleKo": "그녀는 스스로 일을 끝낸 것을 자랑스러워했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 자랑스러워하다 (take pride in)",
        "example": "He takes pride in his work.",
        "exampleKo": "그는 자신의 일에 자부심을 느껴요.",
        "exampleReviewed": true
      }
    ]
  },
  "regret": {
    "meaning": "후회, 유감 (명사); 후회하다, 유감스럽게 여기다 (동사)",
    "example": "My only regret is that I didn't visit my grandparents more often.",
    "exampleKo": "제가 유일하게 후회하는 일은 조부모님을 더 자주 찾아뵙지 않은 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~한 것을 후회하다 (regret doing)",
        "example": "I regret not studying harder.",
        "exampleKo": "더 열심히 공부하지 않은 것을 후회해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~하게 되어 유감이다 (regret to do)",
        "example": "We regret to inform you that the event has been canceled.",
        "exampleKo": "행사가 취소되었다는 소식을 전하게 되어 유감입니다.",
        "exampleReviewed": true
      }
    ]
  },
  "respect": {
    "meaning": "존중, 존경; 측면 (명사); 존중하다 (동사)",
    "example": "The students showed respect for each other by listening carefully.",
    "exampleKo": "학생들은 서로의 말을 귀 기울여 들으며 상대를 존중했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "존중하다 (동사)",
        "example": "We should respect other people's opinions.",
        "exampleKo": "다른 사람의 의견을 존중해야 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "측면 (명사)",
        "example": "The two phones differ in several respects.",
        "exampleKo": "두 휴대전화는 여러 측면에서 달라요.",
        "exampleReviewed": true
      }
    ]
  },
  "success": {
    "meaning": "성공 (불가산명사); 성공한 일이나 사람 (가산명사)",
    "example": "The event was a success thanks to the volunteers.",
    "exampleKo": "자원봉사자들 덕분에 행사가 성공적으로 끝났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "성공한 일, 사람 (가산명사)",
        "example": "Her first book was a huge success.",
        "exampleKo": "그녀의 첫 책은 큰 성공을 거뒀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "surprise": {
    "meaning": "놀라움; 뜻밖의 일, 깜짝 선물·행사 (명사); 놀라게 하다 (동사)",
    "example": "We planned a surprise for our teacher's birthday.",
    "exampleKo": "선생님의 생일에 깜짝 이벤트를 준비했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "놀라게 하다 (동사)",
        "example": "The results surprised everyone.",
        "exampleKo": "그 결과는 모두를 놀라게 했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "놀랍게도 (to one's surprise)",
        "example": "To my surprise, the store was still open.",
        "exampleKo": "놀랍게도 가게가 아직 문을 열고 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "thought": {
    "meaning": "생각, 의견; 사고, 숙고 (명사); think의 과거형·과거분사",
    "example": "A sudden thought made me check whether I had locked the door.",
    "exampleKo": "문득 문을 잠갔는지 확인해야겠다는 생각이 들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의견 (명사, 복수형)",
        "example": "What are your thoughts on this plan?",
        "exampleKo": "이 계획에 대해 어떻게 생각하세요?",
        "exampleReviewed": true
      },
      {
        "meaning": "think의 과거형",
        "example": "I thought you were already home.",
        "exampleKo": "이미 집에 도착한 줄 알았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "trust": {
    "meaning": "신뢰, 믿음 (명사); 신뢰하다, 믿다 (동사)",
    "example": "It takes time to build trust with new teammates.",
    "exampleKo": "새로운 팀원들과 신뢰를 쌓는 데는 시간이 걸려요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "믿다, 신뢰하다 (동사)",
        "example": "I trust you to make the right decision.",
        "exampleKo": "올바른 결정을 내릴 거라고 믿어요.",
        "exampleReviewed": true
      }
    ]
  },
  "truth": {
    "meaning": "진실, 사실",
    "example": "She finally told her parents the truth about the broken window.",
    "exampleKo": "그녀는 마침내 창문이 깨진 일에 대해 부모님께 사실대로 말씀드렸어요.",
    "exampleReviewed": true
  },
  "anthology": {
    "meaning": "선집, 여러 작품을 모은 책",
    "example": "Our class read an anthology of short stories by young writers.",
    "exampleKo": "우리 반은 젊은 작가들의 단편소설 선집을 읽었어요.",
    "exampleReviewed": true
  },
  "autobiography": {
    "meaning": "자서전 (자신의 삶을 직접 쓴 글)",
    "example": "In her autobiography, the singer describes her childhood.",
    "exampleKo": "그 가수는 자서전에서 자신의 어린 시절을 이야기해요.",
    "exampleReviewed": true
  },
  "biography": {
    "meaning": "전기 (다른 사람의 생애를 기록한 글)",
    "example": "I borrowed a biography of the scientist from the library.",
    "exampleKo": "도서관에서 그 과학자의 전기를 빌렸어요.",
    "exampleReviewed": true
  },
  "brochure": {
    "meaning": "안내 책자, 홍보용 소책자",
    "example": "The hotel brochure includes a map of nearby attractions.",
    "exampleKo": "호텔 안내 책자에는 주변 명소 지도가 들어 있어요.",
    "exampleReviewed": true
  },
  "caption": {
    "meaning": "사진·그림 설명, 영상의 자막 (명사)",
    "example": "Read the caption below the photo to learn when it was taken.",
    "exampleKo": "사진 아래의 설명을 읽으면 촬영 시기를 알 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영상 자막 (명사, 주로 복수형)",
        "example": "Turn on captions if you can't hear the video clearly.",
        "exampleKo": "영상 소리가 잘 들리지 않으면 자막을 켜세요.",
        "exampleReviewed": true
      }
    ]
  },
  "ceremony": {
    "meaning": "의식, 기념식, 공식 행사",
    "example": "Parents were invited to the graduation ceremony.",
    "exampleKo": "부모님들이 졸업식에 초대되었어요.",
    "exampleReviewed": true
  },
  "charity": {
    "meaning": "자선 단체; 자선 활동, 자선",
    "example": "The students collected warm clothes for a local charity.",
    "exampleKo": "학생들은 지역 자선 단체에 기부할 따뜻한 옷을 모았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자선, 기부 활동 (불가산명사)",
        "example": "They donated part of their profits to charity.",
        "exampleKo": "그들은 수익의 일부를 자선 활동에 기부했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "chorus": {
    "meaning": "노래의 후렴; 합창단, 합창",
    "example": "Everyone sang along when the chorus began.",
    "exampleKo": "후렴이 시작되자 모두가 따라 불렀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "합창단 (명사)",
        "example": "She sings in the school chorus.",
        "exampleKo": "그녀는 학교 합창단에서 노래해요.",
        "exampleReviewed": true
      }
    ]
  },
  "coastline": {
    "meaning": "해안선, 해안의 윤곽",
    "example": "We followed the coastline and stopped at a quiet beach.",
    "exampleKo": "우리는 해안선을 따라가다가 조용한 해변에 들렀어요.",
    "exampleReviewed": true
  },
  "community center": {
    "meaning": "지역 주민을 위한 커뮤니티 시설, 주민 문화·활동 센터",
    "example": "The community center offers free computer classes on weekends.",
    "exampleKo": "지역 주민 센터에서는 주말에 무료 컴퓨터 수업을 운영해요.",
    "exampleReviewed": true
  },
  "counselor": {
    "meaning": "상담사, 상담 교사 (미국식; 영국식 counsellor)",
    "example": "The school counselor helped me choose my classes for next year.",
    "exampleKo": "학교 상담 선생님이 내년에 들을 수업을 선택하도록 도와주셨어요.",
    "exampleReviewed": true
  },
  "countryside": {
    "meaning": "시골, 농촌 지역 (보통 the countryside)",
    "example": "My grandparents live in the countryside, far from the busy city.",
    "exampleKo": "우리 조부모님은 번잡한 도시에서 멀리 떨어진 시골에 사세요.",
    "exampleReviewed": true
  },
  "crowd": {
    "meaning": "군중, 많은 사람들의 무리 (명사); 몰려들다 (동사)",
    "example": "A large crowd gathered outside the concert hall.",
    "exampleKo": "많은 사람이 공연장 밖에 모였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "몰려들다 (동사)",
        "example": "Fans crowded around the singer.",
        "exampleKo": "팬들이 가수 주변으로 몰려들었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "customer service": {
    "meaning": "고객 서비스, 고객 응대; 고객 지원 부서",
    "example": "I contacted customer service because my order arrived damaged.",
    "exampleKo": "주문한 물건이 파손된 채 도착해서 고객센터에 연락했어요.",
    "exampleReviewed": true
  },
  "decoration": {
    "meaning": "장식, 꾸미기; 장식품",
    "example": "We made paper decorations for the school festival.",
    "exampleKo": "우리는 학교 축제를 위해 종이 장식품을 만들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꾸미기, 장식 (불가산명사)",
        "example": "We bought flowers for decoration.",
        "exampleKo": "장식용으로 꽃을 샀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "editor": {
    "meaning": "편집자; 편집 프로그램",
    "example": "The editor suggested a clearer title for my article.",
    "exampleKo": "편집자는 제 기사에 더 명확한 제목을 붙이자고 제안했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "편집 프로그램 (명사)",
        "example": "I opened the image in a photo editor.",
        "exampleKo": "사진 편집 프로그램에서 이미지를 열었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "entertainment": {
    "meaning": "오락, 즐길 거리, 공연 등 (일반적으로 불가산명사)",
    "example": "The festival provides free entertainment for families.",
    "exampleKo": "그 축제에서는 가족들이 무료로 즐길 수 있는 공연과 즐길 거리를 제공해요.",
    "exampleReviewed": true
  },
  "equality": {
    "meaning": "평등, 동등함 (불가산명사)",
    "example": "The students discussed why equality in education matters.",
    "exampleKo": "학생들은 교육에서 평등이 왜 중요한지 토론했어요.",
    "exampleReviewed": true
  },
  "fundraiser": {
    "meaning": "모금 행사; 모금 활동을 하는 사람",
    "example": "Our class held a fundraiser to buy books for the library.",
    "exampleKo": "우리 반은 도서관에 책을 사 주기 위한 모금 행사를 열었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "모금 담당자 (명사)",
        "example": "She works as a fundraiser for a charity.",
        "exampleKo": "그녀는 자선 단체의 모금 담당자로 일해요.",
        "exampleReviewed": true
      }
    ]
  },
  "headline": {
    "meaning": "신문·뉴스 기사의 제목, 표제",
    "example": "The newspaper headline caught my attention immediately.",
    "exampleKo": "신문 기사의 제목이 단번에 제 눈길을 끌었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주요 뉴스가 되다 (make headlines)",
        "example": "The discovery made headlines around the world.",
        "exampleKo": "그 발견은 전 세계에서 주요 뉴스가 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "homepage": {
    "meaning": "홈페이지, 웹사이트의 첫 화면 (home page도 사용)",
    "example": "You can find the opening hours on the museum's homepage.",
    "exampleKo": "박물관 홈페이지에서 운영 시간을 확인할 수 있어요.",
    "exampleReviewed": true
  },
  "journalist": {
    "meaning": "기자, 언론인",
    "example": "The journalist interviewed people who had witnessed the storm.",
    "exampleKo": "기자는 폭풍을 직접 겪은 사람들을 인터뷰했어요.",
    "exampleReviewed": true
  },
  "librarian": {
    "meaning": "사서, 도서관 전문 직원",
    "example": "Ask the librarian if you can't find the book you need.",
    "exampleKo": "필요한 책을 찾지 못하면 사서에게 물어보세요.",
    "exampleReviewed": true
  },
  "membership": {
    "meaning": "회원 자격, 회원권; 회원 전체",
    "example": "My gym membership expires at the end of this month.",
    "exampleKo": "제 헬스장 회원권은 이번 달 말에 만료돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "회원 전체, 회원 수 (명사)",
        "example": "The club has a membership of about two hundred.",
        "exampleKo": "그 동아리의 회원은 약 200명이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "opinion poll": {
    "meaning": "의견 조사, 여론 조사",
    "example": "An opinion poll showed that most students wanted a longer lunch break.",
    "exampleKo": "의견 조사 결과 대부분의 학생이 점심시간이 더 길어지기를 원했어요.",
    "exampleReviewed": true
  },
  "orchestra": {
    "meaning": "오케스트라, 관현악단",
    "example": "The school orchestra practiced for the winter concert.",
    "exampleKo": "학교 관현악단은 겨울 음악회를 위해 연습했어요.",
    "exampleReviewed": true
  },
  "orientation": {
    "meaning": "오리엔테이션, 신입 대상 안내 교육; 방향, 성향",
    "example": "New students will attend an orientation on Monday.",
    "exampleKo": "신입생들은 월요일에 오리엔테이션에 참석할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방향, 배치 (명사)",
        "example": "Change the page orientation to landscape.",
        "exampleKo": "페이지 방향을 가로로 바꾸세요.",
        "exampleReviewed": true
      }
    ]
  },
  "package tour": {
    "meaning": "교통편·숙박 등이 묶인 패키지여행",
    "example": "We chose a package tour because it included a guide and transportation.",
    "exampleKo": "가이드와 교통편이 포함되어 있어서 패키지여행을 선택했어요.",
    "exampleReviewed": true
  },
  "poverty": {
    "meaning": "가난, 빈곤 (불가산명사)",
    "example": "The organization works to reduce poverty in rural communities.",
    "exampleKo": "그 단체는 농촌 지역의 빈곤을 줄이기 위해 활동해요.",
    "exampleReviewed": true
  },
  "recycling": {
    "meaning": "재활용 (불가산명사)",
    "example": "Our school has separate bins for recycling paper and plastic.",
    "exampleKo": "우리 학교에는 종이와 플라스틱을 재활용하기 위한 분리수거함이 있어요.",
    "exampleReviewed": true
  },
  "referee": {
    "meaning": "경기 심판 (명사); 심판을 맡다 (동사)",
    "example": "The referee stopped the match after a player was injured.",
    "exampleKo": "선수가 다치자 심판은 경기를 중단시켰어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "심판을 맡다 (동사)",
        "example": "She refereed the final match.",
        "exampleKo": "그녀는 결승전 심판을 맡았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "spectator": {
    "meaning": "관중, 구경하는 사람 (특히 현장에서 보는 사람)",
    "example": "The spectators stood up to applaud the winning team.",
    "exampleKo": "관중들이 일어나 승리한 팀에 박수를 보냈어요.",
    "exampleReviewed": true
  },
  "sponsor": {
    "meaning": "후원자, 후원 기업 (명사); 후원하다 (동사)",
    "example": "A local business agreed to be the main sponsor of the event.",
    "exampleKo": "지역 업체 한 곳이 그 행사의 주요 후원사가 되기로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "후원하다 (동사)",
        "example": "Several local companies sponsored the festival.",
        "exampleKo": "여러 지역 기업이 축제를 후원했어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit32Middle, item.word)) return;
    const p = audit32Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit33Middle = {
  "tournament": {
    "meaning": "경기 대회, 토너먼트 (여러 경기로 우승자를 가리는 대회)",
    "example": "Our team reached the final round of the basketball tournament.",
    "exampleKo": "우리 팀은 농구 대회 결승 라운드에 진출했어요.",
    "exampleReviewed": true
  },
  "traffic jam": {
    "meaning": "교통 체증, 차량 정체",
    "example": "We missed the beginning of the movie because of a traffic jam.",
    "exampleKo": "차가 막혀서 영화의 처음 부분을 놓쳤어요.",
    "exampleReviewed": true
  },
  "translation": {
    "meaning": "번역, 번역문",
    "example": "The Korean translation helped me understand the poem.",
    "exampleKo": "한국어 번역문 덕분에 그 시를 이해할 수 있었어요.",
    "exampleReviewed": true
  },
  "youth center": {
    "meaning": "청소년 활동·문화 센터",
    "example": "The youth center runs art workshops after school.",
    "exampleKo": "청소년 센터에서는 방과 후 미술 수업을 운영해요.",
    "exampleReviewed": true
  },
  "guesthouse": {
    "meaning": "게스트하우스, 소규모 숙박 시설",
    "example": "We stayed at a small guesthouse near the train station.",
    "exampleKo": "기차역 근처의 작은 게스트하우스에 묵었어요.",
    "exampleReviewed": true
  },
  "landmark": {
    "meaning": "랜드마크, 눈에 띄는 지형물·건축물; 중요한 이정표",
    "example": "The old clock tower is a famous landmark in our town.",
    "exampleKo": "오래된 시계탑은 우리 마을을 대표하는 유명한 건축물이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "중요한 이정표 (비유적 명사)",
        "example": "The discovery was a landmark in medical research.",
        "exampleKo": "그 발견은 의학 연구의 중요한 이정표였습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "ask": {
    "meaning": "묻다, 질문하다; 부탁하다, 요청하다",
    "example": "Before we left, I asked the guide where the mountain trail began.",
    "exampleKo": "출발하기 전에 안내원에게 등산로가 어디서 시작하는지 물었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부탁하다 (ask someone to do)",
        "example": "Could you ask him to call me back?",
        "exampleKo": "그에게 제게 다시 전화해 달라고 부탁해 주시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 요청하다 (ask for)",
        "example": "Don't be afraid to ask for help.",
        "exampleKo": "도움을 요청하는 것을 두려워하지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "begin": {
    "meaning": "시작하다, 시작되다 (begin–began–begun)",
    "example": "The movie will begin as soon as everyone finds a seat.",
    "exampleKo": "모두 자리를 찾으면 영화가 시작됩니다.",
    "exampleReviewed": true
  },
  "believe": {
    "meaning": "믿다, 사실이라고 생각하다; 신뢰하다 (believe in)",
    "example": "I believe her story because she showed us the photograph she took.",
    "exampleKo": "그녀가 직접 찍은 사진을 보여 주어서 그 이야기를 믿습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "존재나 능력을 믿다 (believe in)",
        "example": "I believe in your ability to succeed.",
        "exampleKo": "저는 당신이 성공할 수 있다고 믿습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "bring": {
    "meaning": "가져오다, 데려오다 (bring–brought–brought)",
    "example": "Please bring your library card so you can borrow the book today.",
    "exampleKo": "오늘 책을 빌릴 수 있도록 도서관 카드를 가져오세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "데려오다",
        "example": "Feel free to bring a friend to the party.",
        "exampleKo": "파티에 친구를 데려와도 괜찮습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "build": {
    "meaning": "짓다, 만들다; 쌓다, 발전시키다 (build–built–built)",
    "example": "The volunteers will build a ramp so everyone can enter the garden.",
    "exampleKo": "누구나 정원에 들어올 수 있도록 자원봉사자들이 경사로를 만들 예정입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "쌓다, 기르다",
        "example": "Regular practice helps build confidence.",
        "exampleKo": "꾸준한 연습은 자신감을 기르는 데 도움이 됩니다.",
        "exampleReviewed": true
      }
    ]
  },
  "carry": {
    "meaning": "나르다, 들고 다니다; (상품을) 취급하다",
    "example": "He carried the groceries upstairs while his sister opened the door.",
    "exampleKo": "그의 여동생이 문을 열어 주는 동안 그는 장 본 물건을 위층으로 옮겼습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "들고 다니다",
        "example": "I always carry a water bottle in my bag.",
        "exampleKo": "저는 항상 가방에 물병을 가지고 다닙니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "상품을 취급하다",
        "example": "Does this store carry men's shoes?",
        "exampleKo": "이 가게에서 남성용 신발도 판매하나요?",
        "exampleReviewed": true
      }
    ]
  },
  "choose": {
    "meaning": "선택하다, 고르다 (choose–chose–chosen)",
    "example": "You can choose either the blue folder or the green one for your report.",
    "exampleKo": "보고서를 넣을 파란색 폴더와 초록색 폴더 중 하나를 고르면 됩니다.",
    "exampleReviewed": true
  },
  "climb": {
    "meaning": "오르다, 기어오르다; 상승하다 (b는 묵음)",
    "example": "We climbed the steps slowly and stopped to admire the view.",
    "exampleKo": "우리는 천천히 계단을 올라가다가 멈춰 서서 경치를 감상했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상승하다",
        "example": "Temperatures climbed throughout the afternoon.",
        "exampleKo": "오후 내내 기온이 올랐습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "decide": {
    "meaning": "결정하다, 결심하다 (decide to do)",
    "example": "After comparing both routes, we decided to take the train.",
    "exampleKo": "두 경로를 비교한 뒤 기차를 타기로 결정했습니다.",
    "exampleReviewed": true
  },
  "draw": {
    "meaning": "그리다; 끌어당기다; 이끌어 내다 (draw–drew–drawn)",
    "example": "She drew a map to show me how to get to her house.",
    "exampleKo": "그녀는 집에 가는 길을 알려 주려고 지도를 그려 주었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "끌다, 유도하다",
        "example": "The exhibition drew a large crowd.",
        "exampleKo": "그 전시회에 많은 관람객이 몰렸습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "결론을 내리다 (draw a conclusion)",
        "example": "We need more evidence before we draw a conclusion.",
        "exampleKo": "결론을 내리기 전에 증거가 더 필요합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "drive": {
    "meaning": "운전하다; 차로 데려다주다; 몰아가다 (drive–drove–driven)",
    "example": "My aunt drives carefully when the road is wet or icy.",
    "exampleKo": "이모는 도로가 젖거나 얼었을 때 조심해서 운전합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "차로 데려다주다",
        "example": "Can you drive me to the airport?",
        "exampleKo": "공항까지 차로 데려다주실 수 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "~한 상태로 몰아가다",
        "example": "The constant noise is driving me crazy.",
        "exampleKo": "계속되는 소음 때문에 미칠 것 같습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "enjoy": {
    "meaning": "즐기다, 즐겁게 시간을 보내다 (enjoy + 명사/동명사)",
    "example": "We enjoyed singing along with the musicians at the concert.",
    "exampleKo": "공연에서 음악가들과 함께 노래를 따라 부르며 즐거운 시간을 보냈습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "즐거운 시간을 보내다 (enjoy oneself)",
        "example": "We really enjoyed ourselves at the party.",
        "exampleKo": "파티에서 정말 즐거운 시간을 보냈습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "explain": {
    "meaning": "설명하다 (explain something to someone)",
    "example": "Could you explain why the plants need sunlight to grow?",
    "exampleKo": "식물이 자라는 데 햇빛이 필요한 이유를 설명해 주시겠어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 설명하다 (explain something to someone)",
        "example": "Could you explain this rule to me?",
        "exampleKo": "이 규칙을 저에게 설명해 주시겠어요?",
        "exampleReviewed": true
      }
    ]
  },
  "feel": {
    "meaning": "느끼다; ~한 기분이 들다; 만져 보다 (feel–felt–felt)",
    "example": "I feel more confident speaking English after practicing with my partner.",
    "exampleKo": "짝과 연습한 뒤 영어로 말하는 데 자신감이 더 생겼습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "촉감이 ~하다 (feel + 형용사)",
        "example": "This blanket feels soft.",
        "exampleKo": "이 담요는 촉감이 부드럽습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "finish": {
    "meaning": "끝내다, 마치다 (finish + 명사/동명사)",
    "example": "She finished her science report early and helped her partner check his.",
    "exampleKo": "그녀는 과학 보고서를 일찍 끝내고 짝이 쓴 보고서를 검토하는 것을 도왔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 끝내다 (finish doing)",
        "example": "Have you finished reading the book?",
        "exampleKo": "그 책을 다 읽으셨나요?",
        "exampleReviewed": true
      }
    ]
  },
  "follow": {
    "meaning": "따라가다; 따르다, 준수하다; 이해하다",
    "example": "Follow the blue signs through the station to find the exit nearest the museum.",
    "exampleKo": "역 안의 파란 표지판을 따라가면 박물관에서 가장 가까운 출구를 찾을 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "규칙이나 지시를 따르다",
        "example": "Please follow the instructions carefully.",
        "exampleKo": "지시 사항을 잘 따라 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "말이나 설명을 이해하다",
        "example": "Sorry, I couldn't follow your explanation.",
        "exampleKo": "죄송하지만 설명을 이해하지 못했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "forget": {
    "meaning": "잊다, 깜빡하다 (forget–forgot–forgotten)",
    "example": "Don't forget to return the keys to the front desk before you leave.",
    "exampleKo": "떠나기 전에 열쇠를 프런트 데스크에 반납하는 것을 잊지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "과거에 한 일을 잊다 (forget doing)",
        "example": "I'll never forget meeting you for the first time.",
        "exampleKo": "당신을 처음 만난 일을 절대 잊지 못할 겁니다.",
        "exampleReviewed": true
      }
    ]
  },
  "grow": {
    "meaning": "자라다, 기르다; 점차 ~해지다 (grow–grew–grown)",
    "example": "The young trees grew quickly after the community planted them by the river.",
    "exampleKo": "주민들이 강가에 심은 어린 나무들은 빠르게 자랐습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "점차 ~해지다",
        "example": "She grew tired of waiting.",
        "exampleKo": "그녀는 기다리는 데 점점 지쳤습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "hope": {
    "meaning": "바라다, 희망하다 (hope to do / hope that)",
    "example": "We hope the rain stops before the outdoor concert begins.",
    "exampleKo": "야외 음악회가 시작하기 전에 비가 그치기를 바랍니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기를 바라다 (hope to do)",
        "example": "I hope to see you again soon.",
        "exampleKo": "곧 다시 뵙기를 바랍니다.",
        "exampleReviewed": true
      }
    ]
  },
  "invite": {
    "meaning": "초대하다, 권하다 (invite someone to do)",
    "example": "They invited their new neighbors to join them for dinner.",
    "exampleKo": "그들은 새 이웃들을 저녁 식사에 초대했습니다.",
    "exampleReviewed": true
  },
  "join": {
    "meaning": "가입하다, 참여하다; 합류하다; 연결하다",
    "example": "Several students joined the cleanup after they saw the littered beach.",
    "exampleKo": "쓰레기가 널린 해변을 본 학생 몇 명이 정화 활동에 참여했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "합류하다",
        "example": "Would you like to join us for lunch?",
        "exampleKo": "저희와 함께 점심을 드시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "연결하다",
        "example": "This bridge joins the two islands.",
        "exampleKo": "이 다리는 두 섬을 연결합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "keep": {
    "meaning": "유지하다, 보관하다; 계속하다 (keep–kept–kept)",
    "example": "Keep your ticket until the end of the trip in case an inspector asks.",
    "exampleKo": "검표원이 확인할 수도 있으니 여행이 끝날 때까지 표를 가지고 계세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "계속하다 (keep doing)",
        "example": "Keep practicing until you feel comfortable.",
        "exampleKo": "익숙해질 때까지 계속 연습하세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "상태를 유지하다 (keep + 목적어 + 형용사)",
        "example": "Please keep the door closed.",
        "exampleKo": "문을 닫아 두세요.",
        "exampleReviewed": true
      }
    ]
  },
  "leave": {
    "meaning": "떠나다, 출발하다; 남겨 두다, 두고 오다 (leave–left–left)",
    "example": "We left the campsite cleaner than we found it.",
    "exampleKo": "우리는 캠핑장을 처음 도착했을 때보다 더 깨끗하게 해 놓고 떠났습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "두고 오다",
        "example": "I left my phone at home.",
        "exampleKo": "휴대전화를 집에 두고 왔습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "남겨 두다",
        "example": "Leave some space for your notes.",
        "exampleKo": "메모할 공간을 조금 남겨 두세요.",
        "exampleReviewed": true
      }
    ]
  },
  "meet": {
    "meaning": "만나다; 충족하다 (meet–met–met)",
    "example": "Let's meet beside the information desk at half past two.",
    "exampleKo": "두 시 반에 안내 데스크 옆에서 만납시다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "충족하다",
        "example": "This product meets all our requirements.",
        "exampleKo": "이 제품은 우리의 모든 요구 사항을 충족합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "기한을 지키다 (meet a deadline)",
        "example": "We worked hard to meet the deadline.",
        "exampleKo": "마감 기한을 지키기 위해 열심히 일했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "move": {
    "meaning": "움직이다, 옮기다, 이사하다; 감동시키다",
    "example": "The family moved closer to the school so the children could walk.",
    "exampleKo": "아이들이 걸어 다닐 수 있도록 가족은 학교 가까이로 이사했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "감동시키다",
        "example": "Her speech moved the audience.",
        "exampleKo": "그녀의 연설은 청중에게 감동을 주었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "need": {
    "meaning": "필요로 하다; ~할 필요가 있다 (need to do)",
    "example": "You need a helmet and a light to ride safely after sunset.",
    "exampleKo": "해가 진 뒤 안전하게 자전거를 타려면 헬멧과 자전거 조명이 필요합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 필요가 있다 (need to do)",
        "example": "You need to charge your phone.",
        "exampleKo": "휴대전화를 충전해야 합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "order": {
    "meaning": "주문하다; 명령하다 (동사); 주문, 순서, 질서 (명사)",
    "example": "We ordered vegetable soup to warm up after our walk in the cold.",
    "exampleKo": "추운 날씨에 산책을 한 뒤 몸을 녹이려고 채소 수프를 주문했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "명령하다",
        "example": "The officer ordered everyone to leave the building.",
        "exampleKo": "경찰관은 모두에게 건물 밖으로 나가라고 명령했습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "주문 (명사)",
        "example": "Is my order ready?",
        "exampleKo": "제 주문이 준비되었나요?",
        "exampleReviewed": true
      }
    ],
    "removeSenses": [
      "We ordered soup and salad for lunch."
    ]
  },
  "pass": {
    "meaning": "지나가다, 통과하다; 합격하다; 건네다; (시간이) 흐르다",
    "example": "The hikers passed a small waterfall before reaching the campsite.",
    "exampleKo": "등산객들은 캠핑장에 도착하기 전에 작은 폭포를 지나갔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "합격하다",
        "example": "She passed her driving test.",
        "exampleKo": "그녀는 운전면허 시험에 합격했습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "건네다",
        "example": "Could you pass me the salt?",
        "exampleKo": "소금을 좀 건네주시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "시간이 흐르다",
        "example": "Two hours passed quickly.",
        "exampleKo": "두 시간이 빠르게 흘렀습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "practice": {
    "meaning": "연습하다 (동사, 미국식; 영국식 practise); 연습, 관행 (명사)",
    "example": "Our choir practices twice a week before the spring concert.",
    "exampleKo": "우리 합창단은 봄 음악회를 앞두고 일주일에 두 번 연습합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연습 (명사)",
        "example": "It takes practice to speak fluently.",
        "exampleKo": "유창하게 말하려면 연습이 필요합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~하는 연습을 하다 (practice doing)",
        "example": "I practice speaking English every day.",
        "exampleKo": "저는 매일 영어로 말하는 연습을 합니다.",
        "exampleReviewed": true
      }
    ],
    "removeSenses": [
      "He practices the guitar every afternoon."
    ]
  },
  "remember": {
    "meaning": "기억하다, 잊지 않고 ~하다",
    "example": "I remember visiting this museum with my grandmother when I was little.",
    "exampleKo": "어렸을 때 할머니와 이 박물관을 방문했던 기억이 납니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잊지 않고 ~하다 (remember to do)",
        "example": "Remember to lock the door before you leave.",
        "exampleKo": "나가기 전에 잊지 말고 문을 잠그세요.",
        "exampleReviewed": true
      }
    ]
  },
  "send": {
    "meaning": "보내다 (send–sent–sent)",
    "example": "Please send me the address so I can find the meeting place.",
    "exampleKo": "모임 장소를 찾을 수 있도록 주소를 보내 주세요.",
    "exampleReviewed": true
  },
  "show": {
    "meaning": "보여 주다, 나타내다 (show–showed–shown)",
    "example": "The guide showed us a photograph of the village before the bridge was built.",
    "exampleKo": "안내자는 다리가 놓이기 전 마을 사진을 보여 주었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "나타내다",
        "example": "The survey shows that most students prefer online classes.",
        "exampleKo": "설문 조사는 대부분의 학생이 온라인 수업을 선호한다는 것을 보여 줍니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "공연, 방송 (명사)",
        "example": "We watched a comedy show last night.",
        "exampleKo": "어젯밤에 코미디 프로그램을 봤습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "spend": {
    "meaning": "(돈을) 쓰다, (시간을) 보내다 (spend–spent–spent)",
    "example": "We spent the afternoon making signs for the neighborhood cleanup.",
    "exampleKo": "우리는 오후 내내 동네 환경 정화 활동에 쓸 안내판을 만들었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "돈을 쓰다 (spend money on)",
        "example": "I spend most of my money on food and rent.",
        "exampleKo": "저는 대부분의 돈을 식비와 집세에 씁니다.",
        "exampleReviewed": true
      }
    ]
  },
  "start": {
    "meaning": "시작하다, 출발하다; (기계 등을) 작동시키다",
    "example": "The runners started slowly and saved their energy for the final lap.",
    "exampleKo": "선수들은 천천히 출발해 마지막 바퀴를 돌 때 쓸 힘을 아껴 두었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작동시키다",
        "example": "The car won't start.",
        "exampleKo": "자동차 시동이 걸리지 않습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "teach": {
    "meaning": "가르치다 (teach–taught–taught)",
    "example": "My grandfather taught me to recognize birds by their songs.",
    "exampleKo": "할아버지는 새의 울음소리를 듣고 어떤 새인지 알아보는 법을 가르쳐 주셨습니다.",
    "exampleReviewed": true
  },
  "travel": {
    "meaning": "여행하다, 이동하다; (빛·소리 등이) 전달되다",
    "example": "They traveled by train so they could enjoy the scenery along the coast.",
    "exampleKo": "해안 풍경을 즐기려고 기차를 타고 여행했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전달되다, 이동하다",
        "example": "Sound travels through water.",
        "exampleKo": "소리는 물을 통해 전달됩니다.",
        "exampleReviewed": true
      }
    ]
  },
  "try": {
    "meaning": "시도하다, 노력하다; 시험 삼아 해 보다",
    "example": "If the soup is too spicy, try adding a little yogurt.",
    "exampleKo": "수프가 너무 매우면 요구르트를 조금 넣어 보세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하려고 노력하다 (try to do)",
        "example": "I tried to open the window, but it was stuck.",
        "exampleKo": "창문을 열려고 했지만 꼼짝하지 않았습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "understand": {
    "meaning": "이해하다, 알아듣다 (understand–understood–understood)",
    "example": "The diagram made it easier to understand how the water cycle works.",
    "exampleKo": "도표 덕분에 물의 순환이 어떻게 이루어지는지 이해하기 쉬웠습니다.",
    "exampleReviewed": true
  },
  "visit": {
    "meaning": "방문하다, 찾아가다 (동사); 방문 (명사)",
    "example": "We visited the history museum to learn about the town's first settlers.",
    "exampleKo": "마을의 초기 정착민에 대해 배우려고 역사 박물관을 방문했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방문 (명사)",
        "example": "Thank you for your visit.",
        "exampleKo": "방문해 주셔서 감사합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "wait": {
    "meaning": "기다리다 (wait for + 대상)",
    "example": "We waited under the station's covered entrance until the rain eased.",
    "exampleKo": "비가 잦아들 때까지 역 입구의 지붕 아래에서 기다렸습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 기다리다 (wait for)",
        "example": "I'm waiting for the bus.",
        "exampleKo": "버스를 기다리고 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "wear": {
    "meaning": "입다, 착용하다; 닳게 하다 (wear–wore–worn)",
    "example": "Wear comfortable shoes because the museum tour lasts two hours.",
    "exampleKo": "박물관 관람이 두 시간 동안 이어지니 편한 신발을 신으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "닳다 (wear out)",
        "example": "These shoes have worn out.",
        "exampleKo": "이 신발은 다 닳았습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "win": {
    "meaning": "이기다, 우승하다; 상 등을 얻다 (win–won–won)",
    "example": "Our class won the garden contest because every student helped.",
    "exampleKo": "학생 모두가 힘을 보태 우리 반이 정원 대회에서 우승했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상이나 보상을 얻다",
        "example": "She won a scholarship to study abroad.",
        "exampleKo": "그녀는 해외 유학 장학금을 받았습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "wish": {
    "meaning": "바라다, 소원하다; 행운 등을 빌다",
    "example": "I wish you good luck in the spelling contest tomorrow.",
    "exampleKo": "내일 철자 대회에서 행운을 빌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현실과 다른 상황을 바라다 (wish + 과거형)",
        "example": "I wish I had more free time.",
        "exampleKo": "자유 시간이 더 많으면 좋겠습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "행운을 빌다 (wish someone luck)",
        "example": "Wish me luck on my interview.",
        "exampleKo": "제 면접이 잘되도록 행운을 빌어 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "borrow": {
    "meaning": "빌리다 (borrow something from someone; lend는 빌려주다)",
    "example": "May I borrow your ruler to draw a straight line on my map?",
    "exampleKo": "지도에 직선을 그리려고 하는데 자를 빌려도 될까요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게서 빌리다 (borrow from)",
        "example": "I borrowed a book from my friend.",
        "exampleKo": "친구에게서 책을 빌렸습니다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit33Middle, item.word)) return;
    const p = audit33Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.removeSenses) item.otherSenses = item.otherSenses.filter(x => !p.removeSenses.includes(x.example));
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit34Middle = {
  "return": {
    "meaning": "돌려주다, 반납하다; 돌아오다, 돌아가다",
    "example": "Please return the camera to the front desk when you're done taking pictures.",
    "exampleKo": "사진을 다 찍으면 카메라를 프런트 데스크에 반납해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "돌아오다, 돌아가다",
        "example": "What time did you return home last night?",
        "exampleKo": "어젯밤에 몇 시에 집에 돌아왔어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "반품하다",
        "example": "I'd like to return these shoes.",
        "exampleKo": "이 신발을 반품하고 싶어요.",
        "exampleReviewed": true
      }
    ]
  },
  "share": {
    "meaning": "나누다, 함께 사용하다, 공유하다 (share something with someone)",
    "example": "The neighbors shared their gardening tools so everyone could plant flowers.",
    "exampleKo": "이웃들은 모두가 꽃을 심을 수 있도록 정원 도구를 함께 사용했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "(경험·정보 등을) 공유하다",
        "example": "She shared her travel experiences with us.",
        "exampleKo": "그녀는 자신의 여행 경험을 우리에게 이야기해 줬어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "몫, 지분 (명사)",
        "example": "We each paid our share of the bill.",
        "exampleKo": "우리는 각자 자기 몫의 비용을 냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "add": {
    "meaning": "더하다, 추가하다 (add A to B)",
    "example": "Please add your name to the list before Friday.",
    "exampleKo": "금요일 전까지 명단에 이름을 추가해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "덧붙여 말하다",
        "example": "She added that the meeting might end early.",
        "exampleKo": "그녀는 회의가 일찍 끝날 수도 있다고 덧붙였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "advise": {
    "meaning": "조언하다, 권하다 (동사; 명사는 advice, 끝소리 /s/)",
    "example": "I advise you to keep backup copies of your important files.",
    "exampleKo": "중요한 파일은 백업 사본을 보관해 두라고 권하고 싶어요.",
    "exampleReviewed": true
  },
  "announce": {
    "meaning": "발표하다, 알리다, 공지하다",
    "example": "The principal will announce the contest winners tomorrow.",
    "exampleKo": "교장 선생님이 내일 대회 수상자를 발표하실 거예요.",
    "exampleReviewed": true
  },
  "apologize": {
    "meaning": "사과하다 (apologize to 사람 for 이유)",
    "example": "I need to apologize for arriving late to the meeting.",
    "exampleKo": "회의에 늦게 도착한 것에 대해 사과해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 ~에 대해 사과하다",
        "example": "He apologized to me for breaking my mug.",
        "exampleKo": "그는 제 머그컵을 깨뜨린 것에 대해 저에게 사과했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "apply": {
    "meaning": "신청하다, 지원하다; 적용하다, 바르다",
    "example": "You can apply for the scholarship online.",
    "exampleKo": "그 장학금은 온라인으로 신청할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 지원하다 (apply to)",
        "example": "She's applying to three universities.",
        "exampleKo": "그녀는 대학 세 곳에 지원하고 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "적용하다",
        "example": "We can apply this rule to other situations.",
        "exampleKo": "이 규칙을 다른 상황에도 적용할 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "바르다",
        "example": "Apply a small amount of cream to your hands.",
        "exampleKo": "손에 크림을 조금 바르세요.",
        "exampleReviewed": true
      }
    ]
  },
  "behave": {
    "meaning": "행동하다, 처신하다; 예의 바르게 행동하다",
    "example": "The children behaved politely during the museum visit.",
    "exampleKo": "아이들은 박물관을 견학하는 동안 예의 바르게 행동했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "예의 바르게 행동하다 (behave oneself)",
        "example": "The children behaved themselves at the restaurant.",
        "exampleKo": "아이들은 식당에서 얌전하게 행동했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "complain": {
    "meaning": "불평하다, 항의하다 (complain to 사람 about 문제)",
    "example": "Several neighbors complained about the noise at night.",
    "exampleKo": "이웃 몇 명이 밤에 나는 소음에 대해 불평했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 ~에 대해 항의하다",
        "example": "I complained to the manager about the poor service.",
        "exampleKo": "서비스가 좋지 않아서 관리자에게 항의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "complete": {
    "meaning": "완료하다, 완성하다 (동사); 완전한 (형용사)",
    "example": "You must complete the form before the interview.",
    "exampleKo": "면접 전에 양식을 빠짐없이 작성해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "완전한, 빠짐없는 (형용사)",
        "example": "Is this a complete list of the ingredients?",
        "exampleKo": "이게 재료의 전체 목록인가요?",
        "exampleReviewed": true
      }
    ]
  },
  "continue": {
    "meaning": "계속하다, 계속되다 (continue doing/to do)",
    "example": "The rain stopped, so we decided to continue our hike.",
    "exampleKo": "비가 그쳐서 우리는 등산을 계속하기로 했어요.",
    "exampleReviewed": true
  },
  "control": {
    "meaning": "통제하다, 조절하다 (동사); 통제, 제어 (명사)",
    "example": "Use this button to control the volume of the speakers.",
    "exampleKo": "이 버튼으로 스피커 음량을 조절하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통제, 제어 (명사)",
        "example": "The driver lost control of the car.",
        "exampleKo": "운전자는 차량을 제어하지 못했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "divide": {
    "meaning": "나누다, 분할하다; 나눗셈하다",
    "example": "Let's divide the pizza into eight equal slices.",
    "exampleKo": "피자를 같은 크기로 여덟 조각으로 나눠요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "나눗셈하다",
        "example": "Divide twenty by four.",
        "exampleKo": "20을 4로 나누세요.",
        "exampleReviewed": true
      }
    ]
  },
  "enter": {
    "meaning": "들어가다; 입력하다; 참가하다 (enter + 장소에 보통 into 불필요)",
    "example": "Enter your password to access your account settings.",
    "exampleKo": "계정 설정에 들어가려면 비밀번호를 입력하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "장소에 들어가다",
        "example": "Please knock before you enter the room.",
        "exampleKo": "방에 들어가기 전에 노크해 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "대회 등에 참가하다",
        "example": "She decided to enter the writing competition.",
        "exampleKo": "그녀는 글쓰기 대회에 참가하기로 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "escape": {
    "meaning": "탈출하다, 빠져나가다, 벗어나다",
    "example": "The cat managed to escape through the open window.",
    "exampleKo": "고양이는 열린 창문으로 빠져나가는 데 성공했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 벗어나다",
        "example": "We went to the countryside to escape the noise of the city.",
        "exampleKo": "도시의 소음에서 벗어나려고 시골로 갔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "expect": {
    "meaning": "예상하다, 기대하다 (expect someone to do)",
    "example": "We expect the package to arrive before noon.",
    "exampleKo": "소포가 정오 전에 도착할 것으로 예상해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "어떤 행동을 기대하다",
        "example": "I expect everyone to arrive on time.",
        "exampleKo": "모두가 제시간에 도착하기를 기대해요.",
        "exampleReviewed": true
      }
    ]
  },
  "fail": {
    "meaning": "실패하다, 시험에 떨어지다; ~하지 못하다 (fail to do)",
    "example": "If you fail the driving test, you can take it again.",
    "exampleKo": "운전면허 시험에 떨어지더라도 다시 응시할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하지 못하다 (fail to do)",
        "example": "The printer failed to connect to the network.",
        "exampleKo": "프린터가 네트워크에 연결되지 않았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fill": {
    "meaning": "채우다, 가득하게 하다 (fill A with B)",
    "example": "Please fill this bottle with drinking water.",
    "exampleKo": "이 병에 마실 물을 채워 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "양식을 작성하다 (fill out)",
        "example": "Please fill out this application form.",
        "exampleKo": "이 신청서를 작성해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "guess": {
    "meaning": "추측하다, 짐작하다; 맞혀 보다 (동사)",
    "example": "Can you guess how many marbles are in the jar?",
    "exampleKo": "병에 구슬이 몇 개 들어 있는지 맞혀 볼래요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "추측, 짐작 (명사)",
        "example": "That's a good guess, but it's not quite right.",
        "exampleKo": "좋은 추측이지만 정답은 아니에요.",
        "exampleReviewed": true
      }
    ]
  },
  "happen": {
    "meaning": "(일이) 일어나다, 발생하다; 우연히 ~하다 (happen to do)",
    "example": "What will happen if we miss the last train?",
    "exampleKo": "막차를 놓치면 어떻게 될까요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "우연히 ~하다 (happen to do)",
        "example": "I happened to meet an old friend at the station.",
        "exampleKo": "역에서 우연히 옛 친구를 만났어요.",
        "exampleReviewed": true
      }
    ]
  },
  "introduce": {
    "meaning": "소개하다; 도입하다 (introduce A to B)",
    "example": "I'd like to introduce my friend to the rest of the group.",
    "exampleKo": "모임의 다른 사람들에게 제 친구를 소개하고 싶어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "도입하다",
        "example": "The school introduced a new lunch program.",
        "exampleKo": "학교는 새로운 급식 프로그램을 도입했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "miss": {
    "meaning": "놓치다, 빠지다; 그리워하다",
    "example": "I missed the bus because I left home too late.",
    "exampleKo": "집에서 너무 늦게 나오는 바람에 버스를 놓쳤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결석하다, 참석하지 못하다",
        "example": "I missed two classes last week.",
        "exampleKo": "지난주에 수업 두 번을 빠졌어요.",
        "exampleReviewed": true
      }
    ],
    "removeSenses": [
      "Hurry, or you will miss the bus."
    ]
  },
  "prepare": {
    "meaning": "준비하다, 대비하다 (prepare for + 명사)",
    "example": "We need to prepare everything before the guests arrive.",
    "exampleKo": "손님들이 도착하기 전에 모든 것을 준비해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대비하다 (prepare for)",
        "example": "I'm preparing for a job interview.",
        "exampleKo": "취업 면접을 준비하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "promise": {
    "meaning": "약속하다 (promise to do); 약속 (명사)",
    "example": "I promise to return your book by Monday.",
    "exampleKo": "월요일까지 네 책을 돌려주겠다고 약속할게.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "약속 (명사)",
        "example": "You should keep your promise.",
        "exampleKo": "약속을 지켜야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "reach": {
    "meaning": "도달하다, 도착하다; 손이 닿다; 연락이 닿다",
    "example": "We should reach the mountain shelter before sunset.",
    "exampleKo": "해가 지기 전에 산속 대피소에 도착할 수 있을 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "손이 닿다",
        "example": "I can't reach the top shelf.",
        "exampleKo": "맨 위 선반에 손이 닿지 않아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "연락이 닿다",
        "example": "You can reach me by email.",
        "exampleKo": "이메일로 저에게 연락하실 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "합의에 이르다",
        "example": "We finally reached an agreement.",
        "exampleKo": "마침내 합의에 이르렀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "receive": {
    "meaning": "받다, 수령하다",
    "example": "Did you receive the confirmation email yesterday?",
    "exampleKo": "어제 확인 이메일을 받았나요?",
    "exampleReviewed": true
  },
  "refuse": {
    "meaning": "거절하다, 거부하다 (refuse to do)",
    "example": "The shop refused to accept the damaged coupon.",
    "exampleKo": "가게는 훼손된 쿠폰을 받기를 거절했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "쓰레기 (명사, /ˈrefjuːs/)",
        "example": "Household refuse is collected every Tuesday.",
        "exampleKo": "생활 쓰레기는 매주 화요일에 수거돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "repeat": {
    "meaning": "반복하다, 다시 말하다",
    "example": "Could you repeat the last sentence more slowly?",
    "exampleKo": "마지막 문장을 좀 더 천천히 다시 말해 주실래요?",
    "exampleReviewed": true
  },
  "reply": {
    "meaning": "대답하다, 답장하다 (reply to + 대상); 답변 (명사)",
    "example": "Please reply to my message when you have time.",
    "exampleKo": "시간 날 때 제 메시지에 답장해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "답장, 답변 (명사)",
        "example": "I'm still waiting for a reply.",
        "exampleKo": "아직 답장을 기다리고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "search": {
    "meaning": "찾다, 수색하다, 검색하다 (search 장소 for 대상)",
    "example": "I searched the website for information about the museum.",
    "exampleKo": "박물관에 관한 정보를 찾으려고 웹사이트를 검색했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 찾다 (search for)",
        "example": "We're searching for a place to stay.",
        "exampleKo": "묵을 곳을 찾고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "seem": {
    "meaning": "~인 듯하다, ~인 것 같다 (seem + 형용사 / to do)",
    "example": "You seem tired today; did you sleep well?",
    "exampleKo": "오늘 피곤해 보이는데, 잠은 잘 잤어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것 같다 (seem to do)",
        "example": "He seems to know the answer.",
        "exampleKo": "그는 답을 아는 것 같아요.",
        "exampleReviewed": true
      }
    ]
  },
  "thank": {
    "meaning": "감사하다, 감사 인사를 하다 (thank 사람 for 이유)",
    "example": "Don't forget to thank your teacher for the extra help.",
    "exampleKo": "선생님이 따로 도와주신 것에 대해 감사 인사를 드리는 걸 잊지 마세요.",
    "exampleReviewed": true
  },
  "translate": {
    "meaning": "번역하다, 옮기다 (translate A into B)",
    "example": "Could you translate this short email into Korean?",
    "exampleKo": "이 짧은 이메일을 한국어로 번역해 줄 수 있나요?",
    "exampleReviewed": true
  },
  "waste": {
    "meaning": "낭비하다 (동사); 낭비, 폐기물 (명사)",
    "example": "Don't waste clean water while brushing your teeth.",
    "exampleKo": "양치할 때 깨끗한 물을 낭비하지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "낭비 (명사)",
        "example": "It's a waste of time to argue about this.",
        "exampleKo": "이 문제로 논쟁하는 것은 시간 낭비예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "폐기물 (명사)",
        "example": "The factory is trying to reduce waste.",
        "exampleKo": "그 공장은 폐기물을 줄이려고 노력하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "wonder": {
    "meaning": "궁금해하다, 의아해하다 (동사); 경이로운 것 (명사)",
    "example": "I wonder why the library is closed today.",
    "exampleKo": "오늘 도서관이 왜 문을 닫았는지 궁금해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정중한 부탁·질문 (I wonder if)",
        "example": "I wonder if you could help me with this.",
        "exampleKo": "이것 좀 도와주실 수 있을까요?",
        "exampleReviewed": true
      },
      {
        "meaning": "경이로운 것 (명사)",
        "example": "The waterfall is one of the region's natural wonders.",
        "exampleKo": "그 폭포는 이 지역의 경이로운 자연 경관 중 하나예요.",
        "exampleReviewed": true
      }
    ]
  },
  "belong": {
    "meaning": "~에 속하다, ~의 것이다 (belong to); 소속감을 느끼다",
    "example": "This blue umbrella doesn't belong to me.",
    "exampleKo": "이 파란 우산은 제 것이 아니에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소속감을 느끼다",
        "example": "I finally feel that I belong here.",
        "exampleKo": "마침내 제가 이곳에 속해 있다는 느낌이 들어요.",
        "exampleReviewed": true
      }
    ]
  },
  "collect": {
    "meaning": "모으다, 수집하다; 수령하다, 거두다",
    "example": "We collect used batteries at school for recycling.",
    "exampleKo": "우리 학교에서는 재활용하려고 폐건전지를 모아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수령하다, 찾아가다",
        "example": "You can collect your tickets at the entrance.",
        "exampleKo": "입구에서 표를 수령하실 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deliver": {
    "meaning": "배달하다, 배송하다; 연설하다",
    "example": "The company will deliver the furniture on Saturday.",
    "exampleKo": "그 회사는 토요일에 가구를 배송할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연설을 하다",
        "example": "She delivered a speech at the graduation ceremony.",
        "exampleKo": "그녀는 졸업식에서 연설했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "handle": {
    "meaning": "다루다, 처리하다 (동사); 손잡이 (명사)",
    "example": "Please handle the glass vase carefully.",
    "exampleKo": "유리 꽃병을 조심해서 다뤄 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문제를 처리하다",
        "example": "Don't worry. I can handle the situation.",
        "exampleKo": "걱정하지 마세요. 제가 이 상황을 처리할 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "손잡이 (명사)",
        "example": "The handle of the door is loose.",
        "exampleKo": "문손잡이가 헐거워요.",
        "exampleReviewed": true
      }
    ]
  },
  "lead": {
    "meaning": "이끌다, 안내하다; ~로 이어지다 (lead–led–led)",
    "example": "Our guide will lead us through the old town.",
    "exampleKo": "안내원이 우리를 이끌고 구시가지를 둘러볼 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 이어지다, 초래하다 (lead to)",
        "example": "Regular practice can lead to better results.",
        "exampleKo": "꾸준한 연습은 더 좋은 결과로 이어질 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "선두, 우세 (명사)",
        "example": "Our team took the lead in the second half.",
        "exampleKo": "우리 팀은 후반전에 앞서기 시작했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "납 (명사, /led/)",
        "example": "Old paint may contain lead.",
        "exampleKo": "오래된 페인트에는 납이 들어 있을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "print": {
    "meaning": "인쇄하다, 출력하다; 정자체로 쓰다",
    "example": "Can you print two copies of the schedule?",
    "exampleKo": "일정표를 두 부 인쇄해 줄래요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정자체로 쓰다",
        "example": "Please print your name clearly.",
        "exampleKo": "이름을 알아보기 쉽게 정자체로 써 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "raise": {
    "meaning": "올리다, 높이다; 기르다; 모금하다 (목적어가 필요한 동사, rise와 구별)",
    "example": "Please raise your hand if you know the answer.",
    "exampleKo": "정답을 알면 손을 들어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기르다, 양육하다",
        "example": "They raised three children in a small town.",
        "exampleKo": "그들은 작은 마을에서 세 아이를 키웠어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "모금하다",
        "example": "We're raising money for the animal shelter.",
        "exampleKo": "동물 보호소를 위해 모금하고 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "문제를 제기하다",
        "example": "She raised an important question at the meeting.",
        "exampleKo": "그녀는 회의에서 중요한 질문을 제기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "pack": {
    "meaning": "짐을 싸다, 포장하다; 가득 채우다",
    "example": "I need to pack my suitcase before my morning flight.",
    "exampleKo": "아침 비행기를 타기 전에 여행 가방에 짐을 싸야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "포장하다",
        "example": "The workers packed the glasses in bubble wrap.",
        "exampleKo": "직원들은 유리잔을 완충 포장재로 포장했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "remind": {
    "meaning": "상기시키다, 기억나게 하다 (remind 사람 to do / of 대상)",
    "example": "Please remind me to buy milk on my way home.",
    "exampleKo": "집에 가는 길에 우유 사는 걸 잊지 않도록 알려 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 떠올리게 하다 (remind A of B)",
        "example": "This song reminds me of my childhood.",
        "exampleKo": "이 노래를 들으면 어린 시절이 떠올라요.",
        "exampleReviewed": true
      }
    ]
  },
  "fold": {
    "meaning": "접다, 개다",
    "example": "Fold the paper in half before cutting it.",
    "exampleKo": "종이를 자르기 전에 반으로 접으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "(빨래 등을) 개다",
        "example": "I folded the clean towels and put them away.",
        "exampleKo": "깨끗한 수건을 개서 정리했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "calculate": {
    "meaning": "계산하다, 산출하다",
    "example": "We calculated the total cost of the trip before booking our flights.",
    "exampleKo": "항공편을 예약하기 전에 여행의 총비용을 계산했어요.",
    "exampleReviewed": true
  },
  "celebrate": {
    "meaning": "축하하다, 기념하다",
    "example": "Our family will celebrate Grandma's birthday on Sunday.",
    "exampleKo": "우리 가족은 일요일에 할머니 생신을 축하할 거예요.",
    "exampleReviewed": true
  },
  "cancel": {
    "meaning": "취소하다 (미국식 canceled/canceling; 영국식 cancelled/cancelling)",
    "example": "I had to cancel my appointment because of a fever.",
    "exampleKo": "열이 나서 예약을 취소해야 했어요.",
    "exampleReviewed": true
  },
  "decorate": {
    "meaning": "장식하다, 꾸미다 (decorate A with B)",
    "example": "We decorate the classroom with paper flowers every spring.",
    "exampleKo": "우리는 매년 봄 종이꽃으로 교실을 장식해요.",
    "exampleReviewed": true
  },
  "disagree": {
    "meaning": "동의하지 않다, 의견이 다르다 (disagree with 사람/about 문제)",
    "example": "It's okay to disagree, but please listen to the other person.",
    "exampleKo": "의견이 달라도 괜찮지만 상대방의 말을 들어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 의견이 다르다 (disagree with)",
        "example": "I disagree with you on that point.",
        "exampleKo": "그 점에 대해서는 당신과 의견이 달라요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit34Middle, item.word)) return;
    const p = audit34Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.removeSenses) item.otherSenses = item.otherSenses.filter(x => !p.removeSenses.includes(x.example));
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit35Middle = {
  "download": {
    "meaning": "내려받다, 다운로드하다 (동사); 내려받은 파일, 다운로드 (명사)",
    "example": "You can download the map before losing your internet connection.",
    "exampleKo": "인터넷 연결이 끊기기 전에 지도를 내려받을 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "내려받은 파일 (명사, /ˈdaʊnloʊd/)",
        "example": "You can find the file in your recent downloads.",
        "exampleKo": "최근 다운로드 목록에서 그 파일을 찾을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "appreciate": {
    "meaning": "고마워하다; 가치를 알아보다, 감상하다; 이해하다 (appreciate + 명사/동명사)",
    "example": "I really appreciate your help with the heavy boxes.",
    "exampleKo": "무거운 상자를 옮기는 걸 도와주셔서 정말 감사해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~해 주는 것에 감사하다 (appreciate doing)",
        "example": "I appreciate you taking the time to explain this.",
        "exampleKo": "시간을 내서 이것을 설명해 주셔서 감사해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "가치를 알아보다, 감상하다",
        "example": "You don't have to be an artist to appreciate art.",
        "exampleKo": "예술을 감상하기 위해 꼭 예술가일 필요는 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "correct": {
    "meaning": "바로잡다, 수정하다 (동사); 맞는, 올바른 (형용사)",
    "example": "The teacher asked us to correct the spelling mistakes.",
    "exampleKo": "선생님은 우리에게 철자 오류를 고치라고 하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "맞는, 올바른 (형용사)",
        "example": "Choose the correct answer from the list.",
        "exampleKo": "목록에서 정답을 고르세요.",
        "exampleReviewed": true
      }
    ]
  },
  "destroy": {
    "meaning": "파괴하다, 완전히 망가뜨리다",
    "example": "The storm could destroy the small wooden bridge.",
    "exampleKo": "폭풍으로 작은 나무다리가 완전히 부서질 수도 있어요.",
    "exampleReviewed": true
  },
  "browse": {
    "meaning": "가볍게 둘러보다, 훑어보다 (웹페이지·상품·책 등)",
    "example": "I like to browse the shelves before choosing a book.",
    "exampleKo": "책을 고르기 전에 서가를 둘러보는 걸 좋아해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "웹페이지를 둘러보다",
        "example": "I browsed several websites for travel ideas.",
        "exampleKo": "여행 아이디어를 얻으려고 여러 웹사이트를 둘러봤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "camp": {
    "meaning": "야영하다, 캠핑하다 (동사); 야영지, 캠프 (명사)",
    "example": "We plan to camp beside the lake this weekend.",
    "exampleKo": "우리는 이번 주말에 호숫가에서 야영할 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "캠프, 야영지 (명사)",
        "example": "The children spent a week at summer camp.",
        "exampleKo": "아이들은 여름 캠프에서 일주일을 보냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "erase": {
    "meaning": "지우다, 삭제하다",
    "example": "Use a soft eraser to erase the pencil marks.",
    "exampleKo": "부드러운 지우개로 연필 자국을 지우세요.",
    "exampleReviewed": true
  },
  "hike": {
    "meaning": "도보 여행을 하다, 등산하다 (동사); 도보 여행, 인상 (명사)",
    "example": "We usually hike in the mountains when the weather is cool.",
    "exampleKo": "날씨가 선선하면 보통 산에 등산하러 가요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "(가격 등의) 인상 (명사)",
        "example": "The price hike surprised many customers.",
        "exampleKo": "가격 인상에 많은 고객이 놀랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "kneel": {
    "meaning": "무릎을 꿇다 (k는 묵음; kneel–knelt–knelt 또는 kneeled)",
    "example": "The gardener had to kneel to plant the flowers.",
    "exampleKo": "정원사는 꽃을 심기 위해 무릎을 꿇어야 했어요.",
    "exampleReviewed": true
  },
  "mend": {
    "meaning": "수선하다, 고치다; 관계 등을 회복하다",
    "example": "Grandma showed me how to mend a hole in my sock.",
    "exampleKo": "할머니는 양말에 난 구멍을 꿰매는 법을 보여 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관계 등을 회복하다",
        "example": "They tried to mend their friendship.",
        "exampleKo": "그들은 우정이 회복되도록 노력했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "admire": {
    "meaning": "존경하다, 감탄하다 (admire A for B)",
    "example": "I admire people who work hard to reach their goals.",
    "exampleKo": "목표를 이루려고 열심히 노력하는 사람들을 존경해요.",
    "exampleReviewed": true
  },
  "admit": {
    "meaning": "인정하다, 시인하다; 입장·입원 등을 허가하다",
    "example": "He finally had to admit that he had broken the cup.",
    "exampleKo": "그는 결국 자신이 컵을 깼다고 인정해야 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~했음을 인정하다 (admit doing)",
        "example": "He admitted making a mistake.",
        "exampleKo": "그는 실수를 했다고 인정했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "입원을 허가하다 (be admitted to)",
        "example": "She was admitted to the hospital for observation.",
        "exampleKo": "그녀는 경과 관찰을 위해 병원에 입원했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "concentrate": {
    "meaning": "집중하다 (concentrate on); 농축하다",
    "example": "It's hard to concentrate when the television is on.",
    "exampleKo": "텔레비전이 켜져 있으면 집중하기 어려워요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 집중하다 (concentrate on)",
        "example": "I need to concentrate on my homework.",
        "exampleKo": "숙제에 집중해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "cooperate": {
    "meaning": "협력하다, 협조하다 (cooperate with 사람·단체)",
    "example": "The students must cooperate to finish the group project.",
    "exampleKo": "학생들은 조별 과제를 끝내려면 협력해야 해요.",
    "exampleReviewed": true
  },
  "judge": {
    "meaning": "판단하다, 평가하다 (동사); 판사, 심사위원 (명사)",
    "example": "Don't judge someone by their clothes alone.",
    "exampleKo": "옷차림만 보고 사람을 판단하지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "심사위원, 판사 (명사)",
        "example": "The judges chose the best performance.",
        "exampleKo": "심사위원들은 가장 뛰어난 공연을 선정했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "prefer": {
    "meaning": "~을 더 좋아하다, 선호하다 (prefer A to B)",
    "example": "I prefer walking to school to taking the bus.",
    "exampleKo": "버스를 타는 것보다 걸어서 학교에 가는 것을 더 좋아해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 편을 더 좋아하다 (prefer to do)",
        "example": "I prefer to work in a quiet room.",
        "exampleKo": "조용한 방에서 일하는 편을 더 좋아해요.",
        "exampleReviewed": true
      }
    ]
  },
  "approve": {
    "meaning": "승인하다 (approve + 목적어); 찬성하다, 좋게 여기다 (approve of)",
    "example": "The principal must approve our plan for the school trip.",
    "exampleKo": "교장 선생님이 수학여행 계획을 승인해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 좋게 여기다, 찬성하다 (approve of)",
        "example": "My parents approve of my decision.",
        "exampleKo": "부모님은 제 결정을 지지하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "attach": {
    "meaning": "붙이다, 연결하다, 첨부하다 (attach A to B)",
    "example": "Please attach a photo of the receipt to your email.",
    "exampleKo": "이메일에 영수증 사진을 첨부해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "물리적으로 붙이다, 부착하다",
        "example": "Attach the label to the box.",
        "exampleKo": "상자에 라벨을 붙이세요.",
        "exampleReviewed": true
      }
    ]
  },
  "disappear": {
    "meaning": "사라지다, 보이지 않게 되다 (자동사)",
    "example": "The rainbow slowly disappeared as the clouds moved in.",
    "exampleKo": "구름이 몰려오면서 무지개가 서서히 사라졌어요.",
    "exampleReviewed": true
  },
  "earn": {
    "meaning": "(돈을) 벌다; 노력하여 얻다",
    "example": "She works on weekends to earn money for college.",
    "exampleKo": "그녀는 대학에 다닐 비용을 마련하려고 주말에 일해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "노력하여 얻다",
        "example": "She earned the trust of her teammates.",
        "exampleKo": "그녀는 팀원들의 신뢰를 얻었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "educate": {
    "meaning": "교육하다, 가르치다 (educate A about B)",
    "example": "The program aims to educate children about road safety.",
    "exampleKo": "그 프로그램은 아이들에게 교통안전 수칙을 가르치는 것을 목표로 해요.",
    "exampleReviewed": true
  },
  "graduate": {
    "meaning": "졸업하다 (graduate from 학교); 졸업생 (명사, 끝음절 /ət/)",
    "example": "My cousin will graduate from high school next February.",
    "exampleKo": "사촌은 내년 2월에 고등학교를 졸업할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "졸업생 (명사, /ˈɡrædʒuət/)",
        "example": "The company is hiring recent graduates.",
        "exampleKo": "그 회사는 최근 졸업한 사람들을 채용하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "take part": {
    "meaning": "참여하다, 참가하다 (take part in + 활동)",
    "example": "Would you like to take part in the school talent show?",
    "exampleKo": "학교 장기 자랑에 참여하고 싶나요?",
    "exampleReviewed": true
  },
  "mention": {
    "meaning": "언급하다, 말하다 (mention + 명사/동명사/that절)",
    "example": "She didn't mention the schedule change during the meeting.",
    "exampleKo": "그녀는 회의 중에 일정 변경을 언급하지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~한 것을 언급하다 (mention doing)",
        "example": "He mentioned visiting the museum last weekend.",
        "exampleKo": "그는 지난 주말에 박물관에 다녀왔다고 말했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "plan": {
    "meaning": "계획하다 (plan to do); 계획 (명사)",
    "example": "Let's plan our trip before booking the hotel.",
    "exampleKo": "호텔을 예약하기 전에 여행을 계획해 봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 계획이다 (plan to do)",
        "example": "We plan to move next year.",
        "exampleKo": "내년에 이사할 계획이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "계획 (명사)",
        "example": "What's your plan for the weekend?",
        "exampleKo": "주말 계획이 어떻게 되나요?",
        "exampleReviewed": true
      }
    ]
  },
  "register": {
    "meaning": "등록하다, 신청하다; 기록하다 (동사); 등록부, 금전등록기 (명사)",
    "example": "You need to register for the class online in advance.",
    "exampleKo": "수업에 참여하려면 미리 온라인으로 등록해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "등록부 (명사)",
        "example": "Please sign the visitor register.",
        "exampleKo": "방문자 명부에 서명해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "relax": {
    "meaning": "긴장을 풀다, 쉬다; 규칙 등을 완화하다",
    "example": "I like to relax with a book after dinner.",
    "exampleKo": "저녁을 먹고 책을 읽으며 쉬는 걸 좋아해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "규칙을 완화하다",
        "example": "The school decided to relax its dress code.",
        "exampleKo": "학교는 복장 규정을 완화하기로 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "remove": {
    "meaning": "제거하다, 치우다; 벗다, 떼다 (remove A from B)",
    "example": "Please remove your shoes before entering the room.",
    "exampleKo": "방에 들어가기 전에 신발을 벗어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 제거하다 (remove A from B)",
        "example": "Remove the batteries from the remote control.",
        "exampleKo": "리모컨에서 건전지를 빼세요.",
        "exampleReviewed": true
      }
    ]
  },
  "rent": {
    "meaning": "돈을 내고 빌리다; 임대하다 (동사); 임대료 (명사)",
    "example": "We decided to rent bicycles for the afternoon.",
    "exampleKo": "오후에 탈 자전거를 빌리기로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "임대료, 월세 (명사)",
        "example": "How much do you pay in rent each month?",
        "exampleKo": "매달 월세로 얼마를 내세요?",
        "exampleReviewed": true
      },
      {
        "meaning": "빌려주다, 임대하다 (rent out)",
        "example": "They rent out their apartment during the summer.",
        "exampleKo": "그들은 여름 동안 아파트를 임대해 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "reserve": {
    "meaning": "예약하다, 확보해 두다; 남겨 두다 (동사)",
    "example": "I'd like to reserve a table for four at seven.",
    "exampleKo": "7시에 네 명 자리로 예약하고 싶어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "특정 목적을 위해 남겨 두다, 확보하다",
        "example": "These seats are reserved for guests.",
        "exampleKo": "이 좌석들은 손님들을 위해 따로 확보해 두었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accompany": {
    "meaning": "동행하다, 함께 가다; 수반하다; 반주하다",
    "example": "A parent must accompany children under ten on this tour.",
    "exampleKo": "이 투어에서는 열 살 미만 어린이에게 부모가 반드시 동행해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수반하다, 동반하다",
        "example": "A warning message accompanied the update.",
        "exampleKo": "업데이트와 함께 경고 메시지가 표시됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "반주하다",
        "example": "She accompanied the singer on the piano.",
        "exampleKo": "그녀는 가수에게 피아노 반주를 해 주었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "advertise": {
    "meaning": "광고하다, 홍보하다",
    "example": "The café will advertise its new menu on social media.",
    "exampleKo": "카페는 새 메뉴를 소셜 미디어에 광고할 거예요.",
    "exampleReviewed": true
  },
  "afford": {
    "meaning": "~할 경제적·시간적 여유가 있다 (can/can't afford + 명사/to do)",
    "example": "I can't afford a new laptop this month.",
    "exampleKo": "이번 달에는 새 노트북을 살 형편이 안 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 여유가 없다 (can't afford to do)",
        "example": "We can't afford to waste any more time.",
        "exampleKo": "더 이상 시간을 낭비할 여유가 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assist": {
    "meaning": "돕다, 보조하다 (assist 사람 with 일)",
    "example": "A staff member will assist you with your luggage.",
    "exampleKo": "직원이 짐을 옮기는 것을 도와드릴 거예요.",
    "exampleReviewed": true
  },
  "attempt": {
    "meaning": "시도하다 (attempt to do); 시도 (명사)",
    "example": "She attempted to solve the puzzle without looking at the answer.",
    "exampleKo": "그녀는 정답을 보지 않고 퍼즐을 풀어 보려고 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시도 (명사)",
        "example": "It took three attempts to open the jar.",
        "exampleKo": "병뚜껑을 여는 데 세 번의 시도가 필요했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "blame": {
    "meaning": "탓하다, 책임을 돌리다 (blame A for B / blame B on A)",
    "example": "It's unfair to blame her for a mistake we all made.",
    "exampleKo": "우리 모두가 저지른 실수를 그녀 탓으로 돌리는 건 불공평해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 ~의 탓으로 돌리다 (blame B on A)",
        "example": "Don't blame your mistakes on other people.",
        "exampleKo": "자신의 실수를 다른 사람 탓으로 돌리지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "compete": {
    "meaning": "경쟁하다, 겨루다 (compete with/against 상대, for 목표)",
    "example": "Our team will compete against three other schools.",
    "exampleKo": "우리 팀은 다른 세 학교와 겨룰 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 얻기 위해 경쟁하다 (compete for)",
        "example": "The students are competing for a scholarship.",
        "exampleKo": "학생들이 장학금을 받기 위해 경쟁하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "compliment": {
    "meaning": "칭찬하다 (compliment 사람 on 대상); 칭찬 (명사)",
    "example": "I wanted to compliment the chef on the delicious soup.",
    "exampleKo": "맛있는 수프를 만들어 준 요리사에게 칭찬의 말을 전하고 싶었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "칭찬 (명사)",
        "example": "She gave me a lovely compliment on my outfit.",
        "exampleKo": "그녀는 제 옷차림을 아주 좋게 칭찬해 줬어요.",
        "exampleReviewed": true
      }
    ]
  },
  "cycle": {
    "meaning": "자전거를 타다; 순환하다 (동사); 주기, 순환 (명사)",
    "example": "Many people cycle along the river on sunny days.",
    "exampleKo": "맑은 날에는 많은 사람이 강변에서 자전거를 타요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주기, 순환 (명사)",
        "example": "We learned about the water cycle in science class.",
        "exampleKo": "과학 시간에 물의 순환에 대해 배웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "disappoint": {
    "meaning": "실망시키다 (disappointed는 실망한 상태)",
    "example": "I don't want to disappoint my parents by breaking my promise.",
    "exampleKo": "약속을 어겨 부모님을 실망시키고 싶지 않아요.",
    "exampleReviewed": true
  },
  "display": {
    "meaning": "전시하다, 진열하다; 화면에 표시하다 (동사); 전시, 화면 (명사)",
    "example": "The museum will display children's artwork this month.",
    "exampleKo": "그 박물관은 이번 달에 어린이들의 미술 작품을 전시할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화면에 표시하다",
        "example": "The screen displays the current temperature.",
        "exampleKo": "화면에 현재 온도가 표시돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "화면, 표시 장치 (명사)",
        "example": "The laptop has a bright display.",
        "exampleKo": "그 노트북은 화면이 밝아요.",
        "exampleReviewed": true
      }
    ]
  },
  "encounter": {
    "meaning": "우연히 마주치다; 문제 등에 부딪히다 (동사); 만남 (명사)",
    "example": "We might encounter wild animals on the forest trail.",
    "exampleKo": "숲길에서 야생동물을 마주칠 수도 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문제에 부딪히다",
        "example": "We encountered several problems during the installation.",
        "exampleKo": "설치하는 동안 몇 가지 문제에 부딪혔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "entertain": {
    "meaning": "즐겁게 하다; 손님을 대접하다; 생각 등을 고려하다",
    "example": "The magician came to entertain the children at the party.",
    "exampleKo": "마술사가 파티에서 아이들을 즐겁게 해 주려고 왔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "손님을 대접하다",
        "example": "We often entertain guests at home.",
        "exampleKo": "집에서 손님들을 자주 대접해요.",
        "exampleReviewed": true
      }
    ]
  },
  "hesitate": {
    "meaning": "망설이다, 주저하다 (hesitate to do)",
    "example": "Don't hesitate to ask questions if you're confused.",
    "exampleKo": "헷갈리는 점이 있으면 주저하지 말고 질문하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잠시 망설이다",
        "example": "She hesitated before answering the question.",
        "exampleKo": "그녀는 질문에 답하기 전에 잠시 망설였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "inspire": {
    "meaning": "영감을 주다, 고무하다 (inspire 사람 to do)",
    "example": "Her story may inspire others to try again.",
    "exampleKo": "그녀의 이야기는 다른 사람들이 다시 도전할 용기를 북돋아 줄 수도 있어요.",
    "exampleReviewed": true
  },
  "interrupt": {
    "meaning": "말을 끊다, 끼어들다; 진행을 중단시키다",
    "example": "Please don't interrupt your friend while she's speaking.",
    "exampleKo": "친구가 말하는 동안 끼어들지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진행을 중단시키다",
        "example": "A power outage interrupted the meeting.",
        "exampleKo": "정전으로 회의가 중단됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "locate": {
    "meaning": "위치를 찾아내다; ~에 위치시키다 (be located in/at: ~에 위치하다)",
    "example": "We used a map to locate the nearest pharmacy.",
    "exampleKo": "지도를 이용해 가장 가까운 약국의 위치를 찾았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 위치하다 (be located)",
        "example": "The library is located near the station.",
        "exampleKo": "도서관은 역 근처에 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "marry": {
    "meaning": "~와 결혼하다 (marry + 사람; get married to 사람)",
    "example": "They plan to marry next spring after finishing school.",
    "exampleKo": "그들은 학교를 마친 뒤 내년 봄에 결혼할 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 결혼하다 (marry + 사람)",
        "example": "She married her college sweetheart.",
        "exampleKo": "그녀는 대학 시절 사귀던 사람과 결혼했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "obey": {
    "meaning": "(명령·규칙 등을) 따르다, 복종하다",
    "example": "Drivers must obey traffic signals even late at night.",
    "exampleKo": "운전자는 밤늦게도 교통 신호를 따라야 해요.",
    "exampleReviewed": true
  },
  "react": {
    "meaning": "반응하다 (react to); 화학 반응을 일으키다",
    "example": "How did you react when you heard the good news?",
    "exampleKo": "좋은 소식을 들었을 때 어떤 반응을 보였나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 반응을 일으키다",
        "example": "Some metals react with water.",
        "exampleKo": "일부 금속은 물과 반응해요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit35Middle, item.word)) return;
    const p = audit35Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit36Middle = {
  "retire": {
    "meaning": "은퇴하다, 퇴직하다 (retire from 직장·직업)",
    "example": "My grandfather plans to retire at the end of this year.",
    "exampleKo": "할아버지는 올해 말에 은퇴하실 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 은퇴하다 (retire from)",
        "example": "She retired from teaching last year.",
        "exampleKo": "그녀는 지난해 교직에서 은퇴했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "sign up": {
    "meaning": "등록하다, 신청하다 (sign up for 활동; sign up to do)",
    "example": "You can sign up for the cooking class online.",
    "exampleKo": "요리 수업은 온라인으로 등록할 수 있어요.",
    "exampleReviewed": true
  },
  "absorb": {
    "meaning": "흡수하다; 지식·정보를 받아들이다; 몰두하게 하다",
    "example": "A dry towel can absorb the spilled water.",
    "exampleKo": "마른 수건은 쏟아진 물을 흡수할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 받아들이다, 이해하다",
        "example": "It takes time to absorb new information.",
        "exampleKo": "새로운 정보를 이해하고 받아들이는 데는 시간이 걸려요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 몰두하다 (be absorbed in)",
        "example": "He was absorbed in his book.",
        "exampleKo": "그는 책 읽기에 푹 빠져 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accomplish": {
    "meaning": "완수하다, 성취하다, 이루다",
    "example": "Our team worked together to accomplish its goal.",
    "exampleKo": "우리 팀은 목표를 이루기 위해 힘을 합쳤어요.",
    "exampleReviewed": true
  },
  "accuse": {
    "meaning": "~의 혐의를 제기하다, ~했다고 비난하다 (accuse A of B/doing)",
    "example": "It's unfair to accuse someone of stealing without evidence.",
    "exampleKo": "증거도 없이 누군가가 물건을 훔쳤다고 주장하는 것은 불공평해요.",
    "exampleReviewed": true
  },
  "adjust": {
    "meaning": "조절하다, 조정하다; 적응하다 (adjust to)",
    "example": "You can adjust the seat to make it more comfortable.",
    "exampleKo": "더 편하게 앉을 수 있도록 좌석을 조절할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 적응하다 (adjust to)",
        "example": "It took me a week to adjust to the new schedule.",
        "exampleKo": "새 일정에 적응하는 데 일주일이 걸렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "aim": {
    "meaning": "목표로 하다, 겨누다 (aim to do / aim at); 목표 (명사)",
    "example": "The athlete aims to break the school record.",
    "exampleKo": "그 선수는 학교 기록을 깨는 것을 목표로 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "겨누다, 향하게 하다",
        "example": "She aimed the camera at the waterfall.",
        "exampleKo": "그녀는 카메라를 폭포 쪽으로 향하게 했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "목표, 목적 (명사)",
        "example": "The main aim of the course is to improve communication skills.",
        "exampleKo": "그 강좌의 주요 목표는 의사소통 능력을 높이는 것이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "appoint": {
    "meaning": "임명하다, 지명하다; 시간·장소를 정하다",
    "example": "The principal will appoint a new team leader tomorrow.",
    "exampleKo": "교장 선생님은 내일 새 팀장을 임명하실 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 정하다",
        "example": "They appointed a time for the meeting.",
        "exampleKo": "그들은 회의 시간을 정했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "astonish": {
    "meaning": "깜짝 놀라게 하다, 경탄하게 하다",
    "example": "The magician's final trick astonished the audience.",
    "exampleKo": "마술사의 마지막 묘기는 관객들을 깜짝 놀라게 했어요.",
    "exampleReviewed": true
  },
  "doubtful": {
    "meaning": "의심스러운, 확신이 없는; 가능성이 낮은 (형용사; b 묵음)",
    "example": "It's doubtful that the parcel will arrive before noon.",
    "exampleKo": "소포가 정오 전에 도착할 가능성은 낮아요.",
    "exampleReviewed": true,
    "partOfSpeech": "adjective",
    "addSenses": [
      {
        "meaning": "확신이 없는 (doubtful about)",
        "example": "I'm doubtful about the accuracy of these figures.",
        "exampleKo": "이 수치가 정확한지 확신이 서지 않아요.",
        "exampleReviewed": true
      }
    ]
  },
  "ban": {
    "meaning": "금지하다 (ban A from doing); 금지 조치 (명사)",
    "example": "The city plans to ban smoking in public parks.",
    "exampleKo": "시는 공공 공원에서의 흡연을 금지할 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "금지 조치 (명사)",
        "example": "The museum introduced a ban on flash photography.",
        "exampleKo": "박물관은 플래시 촬영 금지 조치를 도입했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "beg": {
    "meaning": "간청하다, 애원하다 (beg A to do); 구걸하다",
    "example": "The child begged her parents to let her stay longer.",
    "exampleKo": "그 아이는 조금 더 머물게 해 달라고 부모님께 간청했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "구걸하다 (beg for)",
        "example": "He begged for food on the street.",
        "exampleKo": "그는 거리에서 음식을 구걸했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "block": {
    "meaning": "막다, 차단하다 (동사); 덩어리, 구획, 도시의 한 블록 (명사)",
    "example": "A fallen tree blocked the road after the storm.",
    "exampleKo": "폭풍이 지나간 뒤 쓰러진 나무가 길을 막았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "차단하다",
        "example": "I blocked the unknown number on my phone.",
        "exampleKo": "휴대전화에서 모르는 번호를 차단했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "도시의 한 블록 (명사)",
        "example": "The café is two blocks from the station.",
        "exampleKo": "카페는 역에서 두 블록 떨어져 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bookmark": {
    "meaning": "즐겨찾기에 추가하다 (동사); 책갈피, 즐겨찾기 (명사)",
    "example": "Bookmark this page so you can find it again later.",
    "exampleKo": "나중에 다시 찾을 수 있도록 이 페이지를 즐겨찾기에 추가하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "책갈피 (명사)",
        "example": "I put a bookmark between the pages.",
        "exampleKo": "책장 사이에 책갈피를 끼웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "capture": {
    "meaning": "붙잡다, 포획하다; 사진·영상 등에 담다; 관심을 사로잡다",
    "example": "The photographer captured a beautiful sunset.",
    "exampleKo": "사진작가는 아름다운 노을을 사진에 담았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "붙잡다, 포획하다",
        "example": "The rescue team captured the escaped animal safely.",
        "exampleKo": "구조팀은 탈출한 동물을 안전하게 포획했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "관심을 사로잡다",
        "example": "The colorful display captured my attention.",
        "exampleKo": "화려한 전시물이 제 눈길을 사로잡았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "carve": {
    "meaning": "깎아 만들다, 조각하다; 고기를 썰다",
    "example": "He learned how to carve a small bird from wood.",
    "exampleKo": "그는 나무를 깎아 작은 새 모양을 만드는 법을 배웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조각하다, 새기다",
        "example": "She carved her initials into the wooden box.",
        "exampleKo": "그녀는 나무 상자에 자신의 이름 머리글자를 새겼어요.",
        "exampleReviewed": true
      }
    ]
  },
  "command": {
    "meaning": "명령하다 (동사); 명령, 지휘권 (명사)",
    "example": "The officer commanded the soldiers to stop.",
    "exampleKo": "장교는 병사들에게 멈추라고 명령했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "명령 (명사)",
        "example": "The dog responded to a simple command.",
        "exampleKo": "개는 간단한 명령에 반응했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "commit": {
    "meaning": "(범죄·잘못을) 저지르다; 전념하다, 약속하다 (commit to + 명사/동명사)",
    "example": "He was arrested for committing a serious crime.",
    "exampleKo": "그는 중대한 범죄를 저질러 체포됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 전념하다 (commit to doing)",
        "example": "She committed to practicing English every day.",
        "exampleKo": "그녀는 매일 영어를 연습하기로 굳게 결심했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "compose": {
    "meaning": "작곡하다, 글을 작성하다; 구성하다 (be composed of: ~으로 이루어지다)",
    "example": "She composed a short song for the school concert.",
    "exampleKo": "그녀는 학교 음악회를 위해 짧은 곡을 작곡했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~으로 구성되다 (be composed of)",
        "example": "The team is composed of five students.",
        "exampleKo": "그 팀은 학생 다섯 명으로 이루어져 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "글을 작성하다",
        "example": "He composed a short email to his teacher.",
        "exampleKo": "그는 선생님께 보낼 짧은 이메일을 작성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "confuse": {
    "meaning": "혼란스럽게 하다, 혼동하다 (confuse A with B)",
    "example": "The two similar street names confuse visitors.",
    "exampleKo": "방문객들은 비슷한 두 거리 이름 때문에 혼란스러워해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "A를 B와 혼동하다",
        "example": "I sometimes confuse these two words with each other.",
        "exampleKo": "가끔 이 두 단어를 서로 혼동해요.",
        "exampleReviewed": true
      }
    ]
  },
  "conserve": {
    "meaning": "보존하다, 보호하다; 자원·에너지를 아끼다",
    "example": "Turn off the lights when you leave to conserve energy.",
    "exampleKo": "에너지를 아끼려면 나갈 때 불을 끄세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보존하다, 보호하다",
        "example": "The park was created to conserve local wildlife.",
        "exampleKo": "그 공원은 지역 야생동물을 보호하기 위해 조성되었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "contact": {
    "meaning": "연락하다 (contact + 사람·기관); 연락, 접촉 (명사)",
    "example": "Please contact the hotel if your flight is delayed.",
    "exampleKo": "항공편이 지연되면 호텔에 연락하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연락, 접촉 (명사)",
        "example": "We stayed in contact after graduation.",
        "exampleKo": "졸업 후에도 계속 연락하고 지냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "crash": {
    "meaning": "충돌하다; 컴퓨터·프로그램이 갑자기 멈추다 (동사); 충돌 사고 (명사)",
    "example": "The car crashed into a fence, but no one was hurt.",
    "exampleKo": "차가 울타리에 충돌했지만 다친 사람은 없었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "프로그램이 갑자기 멈추다",
        "example": "My browser crashed while I was filling out the form.",
        "exampleKo": "양식을 작성하던 중 브라우저가 갑자기 종료됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "충돌 사고 (명사)",
        "example": "The crash caused a long traffic jam.",
        "exampleKo": "그 충돌 사고 때문에 심한 교통 체증이 발생했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "criticize": {
    "meaning": "비판하다, 흠을 지적하다 (criticize A for B; 영국식 criticise도 사용)",
    "example": "It's easier to criticize a plan than to improve it.",
    "exampleKo": "계획을 개선하는 것보다 비판하는 게 더 쉬워요.",
    "exampleReviewed": true
  },
  "damage": {
    "meaning": "손상시키다, 피해를 입히다 (동사); 손상, 피해 (명사, 일반적으로 불가산)",
    "example": "The heavy rain damaged several houses near the river.",
    "exampleKo": "폭우로 강 근처의 집 여러 채가 파손됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "손상, 피해 (명사)",
        "example": "The storm caused considerable damage to the roof.",
        "exampleKo": "폭풍으로 지붕이 크게 손상됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deny": {
    "meaning": "부인하다 (deny doing/that절); ~을 주지 않다, 거부하다",
    "example": "She denied taking the missing notebook.",
    "exampleKo": "그녀는 사라진 공책을 가져가지 않았다고 부인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 허락하지 않다, 거부하다",
        "example": "Visitors were denied access to the building.",
        "exampleKo": "방문객들은 건물에 들어갈 수 없었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deserve": {
    "meaning": "~을 받을 만하다, ~할 자격이 있다 (deserve + 명사/to do)",
    "example": "You worked hard, and you deserve a break.",
    "exampleKo": "열심히 일했으니 좀 쉬어도 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 만하다 (deserve to do)",
        "example": "Everyone deserves to be treated with respect.",
        "exampleKo": "모든 사람은 존중받을 자격이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "donate": {
    "meaning": "기부하다, 기증하다 (donate A to B)",
    "example": "We decided to donate our old books to the library.",
    "exampleKo": "우리는 다 읽은 책들을 도서관에 기증하기로 했어요.",
    "exampleReviewed": true
  },
  "edit": {
    "meaning": "편집하다, 수정하다, 교정하다",
    "example": "I need to edit the video before uploading it.",
    "exampleKo": "영상을 올리기 전에 편집해야 해요.",
    "exampleReviewed": true
  },
  "elect": {
    "meaning": "선거로 선출하다 (elect A as/to 직위)",
    "example": "The students will elect a class president on Friday.",
    "exampleKo": "학생들은 금요일에 반장을 선출할 거예요.",
    "exampleReviewed": true
  },
  "employ": {
    "meaning": "고용하다; 방법·수단을 사용하다",
    "example": "The factory employs more than two hundred workers.",
    "exampleKo": "그 공장은 직원 200명 이상을 고용하고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방법·수단을 사용하다",
        "example": "The researchers employed a new method.",
        "exampleKo": "연구진은 새로운 방법을 사용했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "export": {
    "meaning": "수출하다; 데이터를 내보내다 (동사); 수출품, 수출 (명사)",
    "example": "The company exports coffee to several countries.",
    "exampleKo": "그 회사는 여러 나라에 커피를 수출해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "데이터를 내보내다",
        "example": "You can export the report as a PDF.",
        "exampleKo": "보고서를 PDF로 내보낼 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "수출품 (명사, /ˈekspɔːrt/)",
        "example": "Coffee is one of the country's main exports.",
        "exampleKo": "커피는 그 나라의 주요 수출품 중 하나예요.",
        "exampleReviewed": true
      }
    ]
  },
  "force": {
    "meaning": "강요하다, 억지로 ~하게 하다 (force A to do); 힘 (명사)",
    "example": "Don't force your younger brother to play if he doesn't want to.",
    "exampleKo": "남동생이 놀고 싶어 하지 않으면 억지로 놀게 하지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "힘 (명사)",
        "example": "The force of the wind broke several branches.",
        "exampleKo": "바람의 힘으로 나뭇가지 몇 개가 부러졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "forbid": {
    "meaning": "금지하다 (forbid doing / forbid A to do; forbid–forbade–forbidden)",
    "example": "The school rules forbid using phones during exams.",
    "exampleKo": "학교 규정은 시험 중 휴대전화 사용을 금지해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 ~하는 것을 금지하다",
        "example": "The rules forbid visitors to touch the paintings.",
        "exampleKo": "규정상 방문객은 그림을 만질 수 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "forecast": {
    "meaning": "예측하다, 예보하다 (동사); 예보, 전망 (명사)",
    "example": "Meteorologists forecast rain for the weekend.",
    "exampleKo": "기상학자들은 주말에 비가 올 것으로 예측해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "예보, 전망 (명사)",
        "example": "The weather forecast says it will rain tomorrow.",
        "exampleKo": "일기예보에 따르면 내일 비가 올 거래요.",
        "exampleReviewed": true
      }
    ]
  },
  "frighten": {
    "meaning": "겁주다, 무섭게 하다 (frightened: 겁먹은)",
    "example": "Loud fireworks can frighten young children and pets.",
    "exampleKo": "큰 폭죽 소리에 어린아이들과 반려동물이 겁을 먹을 수 있어요.",
    "exampleReviewed": true
  },
  "guarantee": {
    "meaning": "보장하다, 확약하다 (동사); 보장, 보증 (명사)",
    "example": "A receipt does not guarantee a full refund.",
    "exampleKo": "영수증이 있다고 해서 전액 환불이 보장되지는 않아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보증 (명사)",
        "example": "The washing machine comes with a two-year guarantee.",
        "exampleKo": "그 세탁기는 2년간 품질 보증이 제공돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "hire": {
    "meaning": "고용하다; 돈을 내고 빌리다 (주로 영국식)",
    "example": "The restaurant plans to hire two more servers.",
    "exampleKo": "그 식당은 종업원 두 명을 더 고용할 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "돈을 내고 빌리다 (주로 영국식)",
        "example": "We hired a car for the weekend.",
        "exampleKo": "주말에 이용할 차를 빌렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "host": {
    "meaning": "주최하다, 진행하다, 손님을 맞이하다 (동사); 주최자, 진행자, 주인 (명사)",
    "example": "Our school will host a science fair next month.",
    "exampleKo": "우리 학교는 다음 달에 과학 박람회를 개최할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진행자 (명사)",
        "example": "The host welcomed the guests to the show.",
        "exampleKo": "진행자는 방송에 출연한 손님들을 환영했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "hunt": {
    "meaning": "사냥하다; 찾아다니다 (hunt for)",
    "example": "The children hunted for hidden clues around the classroom.",
    "exampleKo": "아이들은 교실 곳곳에 숨겨진 단서를 찾아다녔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사냥하다",
        "example": "Some birds hunt at night.",
        "exampleKo": "일부 새들은 밤에 사냥해요.",
        "exampleReviewed": true
      }
    ]
  },
  "imitate": {
    "meaning": "흉내 내다, 모방하다",
    "example": "The toddler tried to imitate his father's dance moves.",
    "exampleKo": "어린아이는 아빠의 춤 동작을 흉내 내려 했어요.",
    "exampleReviewed": true
  },
  "inform": {
    "meaning": "알리다, 통지하다 (inform A of/about B)",
    "example": "Please inform the teacher if you cannot attend.",
    "exampleKo": "참석할 수 없다면 선생님께 알려 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 ~을 알리다 (inform A of B)",
        "example": "Please inform us of any changes to your plans.",
        "exampleKo": "계획에 변경 사항이 있으면 알려 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "injure": {
    "meaning": "다치게 하다, 부상을 입히다",
    "example": "She injured her ankle while playing basketball.",
    "exampleKo": "그녀는 농구를 하다가 발목을 다쳤어요.",
    "exampleReviewed": true
  },
  "insist": {
    "meaning": "강하게 주장하다, 요구하다 (insist that / insist on + 명사·동명사)",
    "example": "He insisted that he had locked the door.",
    "exampleKo": "그는 문을 잠갔다고 계속 주장했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 강하게 요구하다 (insist on doing)",
        "example": "She insisted on paying for dinner.",
        "exampleKo": "그녀는 저녁값을 꼭 자신이 내겠다고 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "instruct": {
    "meaning": "지시하다 (instruct A to do); 가르치다 (instruct A in B)",
    "example": "The coach instructed us to warm up before running.",
    "exampleKo": "코치는 달리기 전에 준비 운동을 하라고 지시했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가르치다 (instruct A in B)",
        "example": "He instructs beginners in basic photography.",
        "exampleKo": "그는 초보자들에게 기초 사진 촬영법을 가르쳐요.",
        "exampleReviewed": true
      }
    ]
  },
  "invest": {
    "meaning": "투자하다; 시간·노력을 들이다 (invest in)",
    "example": "They decided to invest in new equipment for the bakery.",
    "exampleKo": "그들은 빵집에 들일 새 장비에 투자하기로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시간이나 노력을 들이다",
        "example": "It's worth investing time in learning a new skill.",
        "exampleKo": "새로운 기술을 배우는 데 시간을 들일 가치가 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "launch": {
    "meaning": "출시하다, 시작하다; 발사하다 (동사); 출시, 발사 (명사)",
    "example": "The company will launch its new app next week.",
    "exampleKo": "그 회사는 다음 주에 새 앱을 출시할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "발사하다",
        "example": "The space agency launched a satellite.",
        "exampleKo": "우주 기관은 인공위성을 발사했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "출시, 시작 (명사)",
        "example": "The product launch attracted a lot of attention.",
        "exampleKo": "제품 출시가 많은 관심을 끌었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "leak": {
    "meaning": "(액체·기체가) 새다; (비밀을) 유출하다 (동사); 누출 (명사)",
    "example": "Water began to leak from the pipe under the sink.",
    "exampleKo": "싱크대 아래 배관에서 물이 새기 시작했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 유출하다",
        "example": "Someone leaked the details of the new product.",
        "exampleKo": "누군가 새 제품의 세부 정보를 유출했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "누출 (명사)",
        "example": "We found a leak in the roof.",
        "exampleKo": "지붕에서 물이 새는 곳을 발견했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "load": {
    "meaning": "싣다, 적재하다; 데이터를 불러오다 (동사); 짐, 적재량 (명사)",
    "example": "We loaded our luggage into the car before sunrise.",
    "exampleKo": "우리는 해 뜨기 전에 짐을 차에 실었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "데이터를 불러오다",
        "example": "The page takes a few seconds to load.",
        "exampleKo": "페이지를 불러오는 데 몇 초가 걸려요.",
        "exampleReviewed": true
      },
      {
        "meaning": "짐, 적재량 (명사)",
        "example": "The truck was carrying a heavy load.",
        "exampleKo": "트럭은 무거운 짐을 싣고 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "motivate": {
    "meaning": "동기를 부여하다, 의욕을 북돋우다 (motivate A to do)",
    "example": "Her kind words motivated me to keep practicing.",
    "exampleKo": "그녀의 따뜻한 말 덕분에 계속 연습할 의욕이 생겼어요.",
    "exampleReviewed": true
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit36Middle, item.word)) return;
    const p = audit36Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    if (p.partOfSpeech) item.partOfSpeech = p.partOfSpeech;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit37Middle = {
  "pause": {
    "meaning": "잠시 멈추다, 일시 정지하다 (동사); 잠깐의 중단 (명사)",
    "example": "Could you pause the video while I take notes?",
    "exampleKo": "제가 메모하는 동안 영상을 잠시 멈춰 주시겠어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잠깐의 중단, 쉼 (명사)",
        "example": "After a short pause, she continued speaking.",
        "exampleKo": "잠시 말을 멈췄다가 그녀는 다시 이야기를 이어 갔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "permit": {
    "meaning": "허락하다, 허용하다 (permit doing / permit A to do); 허가증 (명사)",
    "example": "The museum does not permit flash photography.",
    "exampleKo": "그 박물관은 플래시 촬영을 허용하지 않아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "허가증 (명사, /ˈpɜːrmɪt/)",
        "example": "You need a permit to park here.",
        "exampleKo": "여기에 주차하려면 허가증이 필요해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에게 ~하도록 허락하다",
        "example": "The teacher permitted us to leave early.",
        "exampleKo": "선생님은 우리가 일찍 나가는 것을 허락하셨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "punish": {
    "meaning": "벌주다, 처벌하다 (punish A for B)",
    "example": "The teacher chose to explain the rule rather than punish the child.",
    "exampleKo": "선생님은 아이를 벌주는 대신 규칙을 설명하기로 했어요.",
    "exampleReviewed": true
  },
  "recycle": {
    "meaning": "재활용하다, 다시 자원으로 활용하다",
    "example": "This plant recycles used plastic bottles into new products.",
    "exampleKo": "이 공장은 사용한 플라스틱병을 재활용해 새 제품을 만들어요.",
    "exampleReviewed": true
  },
  "repair": {
    "meaning": "수리하다, 고치다 (동사); 수리 (명사)",
    "example": "A technician came to repair our washing machine.",
    "exampleKo": "기술자가 세탁기를 수리하러 왔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수리 (명사)",
        "example": "The bike needs some repairs.",
        "exampleKo": "자전거는 수리가 좀 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "ask for": {
    "meaning": "~을 요청하다, 달라고 하다",
    "example": "Don't be afraid to ask for help when you need it.",
    "exampleKo": "도움이 필요할 때는 주저하지 말고 도움을 요청하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 달라고 하다",
        "example": "Could I ask for a glass of water?",
        "exampleKo": "물 한 잔 부탁드려도 될까요?",
        "exampleReviewed": true
      }
    ]
  },
  "break down": {
    "meaning": "고장 나다; 분해하다, 세부적으로 나누다; 감정적으로 무너지다",
    "example": "Our car broke down on the way to the airport.",
    "exampleKo": "공항에 가는 길에 우리 차가 고장 났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "세부적으로 나누어 설명하다",
        "example": "Let's break the problem down into smaller parts.",
        "exampleKo": "문제를 더 작은 부분으로 나누어 봅시다.",
        "exampleReviewed": true
      },
      {
        "meaning": "감정적으로 무너지다",
        "example": "She broke down in tears after hearing the news.",
        "exampleKo": "그 소식을 듣고 그녀는 울음을 터뜨렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bring up": {
    "meaning": "(화제를) 꺼내다, 언급하다; 양육하다",
    "example": "She brought up an important issue during the meeting.",
    "exampleKo": "그녀는 회의 중에 중요한 문제를 꺼냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "양육하다",
        "example": "He was brought up by his grandparents.",
        "exampleKo": "그는 조부모님 손에서 자랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "call back": {
    "meaning": "다시 전화하다, 답전하다 (call me back)",
    "example": "I'm in a meeting right now. I'll call you back in an hour.",
    "exampleKo": "지금 회의 중이에요. 한 시간 뒤에 다시 전화할게요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 다시 전화하다 (대명사 목적어는 가운데)",
        "example": "Could you call me back later?",
        "exampleKo": "나중에 다시 전화해 주시겠어요?",
        "exampleReviewed": true
      }
    ]
  },
  "call off": {
    "meaning": "취소하다, 중단시키다 (call it off)",
    "example": "They had to call off the picnic because of the storm.",
    "exampleKo": "폭풍 때문에 소풍을 취소해야 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "취소하다 (대명사 목적어는 가운데)",
        "example": "The meeting was unnecessary, so we called it off.",
        "exampleKo": "회의가 필요하지 않아서 취소했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "carry on": {
    "meaning": "계속하다 (carry on doing / carry on with + 명사)",
    "example": "Even when it started raining, the runners carried on.",
    "exampleKo": "비가 내리기 시작했지만 달리기 선수들은 계속 달렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 계속하다 (carry on with)",
        "example": "Please carry on with your work.",
        "exampleKo": "하던 일을 계속해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "check in": {
    "meaning": "숙박·탑승 수속을 하다 (check in at 장소); 안부나 상황을 확인하다 (check in with)",
    "example": "We need to check in at the airport two hours before our flight.",
    "exampleKo": "항공편 출발 두 시간 전에 공항에서 탑승 수속을 해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "호텔에 체크인하다",
        "example": "We checked in at the hotel around three.",
        "exampleKo": "오후 세 시쯤 호텔에서 체크인했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "안부·상황을 확인하다 (check in with)",
        "example": "I'll check in with you tomorrow.",
        "exampleKo": "내일 연락해서 어떻게 지내는지 확인할게요.",
        "exampleReviewed": true
      }
    ]
  },
  "check out": {
    "meaning": "둘러보다, 확인하다; 숙박 시설에서 퇴실 수속을 하다; 대출하다",
    "example": "Let's check out that new bookstore after lunch.",
    "exampleKo": "점심을 먹고 새로 생긴 서점을 한번 둘러봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "숙박 시설에서 퇴실 수속을 하다",
        "example": "We have to check out by noon.",
        "exampleKo": "정오까지 체크아웃해야 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "도서 등을 대출하다",
        "example": "I checked out three books from the library.",
        "exampleKo": "도서관에서 책 세 권을 빌렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "come across": {
    "meaning": "우연히 발견하다, 우연히 만나다; ~한 인상을 주다 (come across as)",
    "example": "I came across an old photo while cleaning my room.",
    "exampleKo": "방을 청소하다가 우연히 옛 사진을 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "우연히 만나다",
        "example": "I came across a former classmate at the mall.",
        "exampleKo": "쇼핑몰에서 옛 반 친구를 우연히 만났어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~한 인상을 주다 (come across as)",
        "example": "She comes across as very friendly.",
        "exampleKo": "그녀는 매우 친근한 인상을 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "come along": {
    "meaning": "함께 가다; 나타나다; 진척되다",
    "example": "Would you like to come along to the market?",
    "exampleKo": "시장에 같이 갈래요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진척되다",
        "example": "How is your project coming along?",
        "exampleKo": "프로젝트는 어떻게 진행되고 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "나타나다",
        "example": "A better opportunity may come along.",
        "exampleKo": "더 좋은 기회가 찾아올 수도 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "come up with": {
    "meaning": "생각해 내다, 고안하다 (아이디어·해결책 등)",
    "example": "Our group came up with a solution to the problem.",
    "exampleKo": "우리 조는 그 문제의 해결책을 생각해 냈어요.",
    "exampleReviewed": true
  },
  "count on": {
    "meaning": "~을 믿고 의지하다 (count on A to do)",
    "example": "You can count on me to pick you up after school.",
    "exampleKo": "방과 후에 꼭 데리러 갈 테니 저를 믿어도 돼요.",
    "exampleReviewed": true
  },
  "drop off": {
    "meaning": "내려 주다, 물건을 맡기다; 잠들다; 감소하다",
    "example": "I'll drop off the package on my way to work.",
    "exampleKo": "출근하는 길에 소포를 맡기고 갈게요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "차로 데려다주고 내려 주다",
        "example": "I'll drop you off at the station.",
        "exampleKo": "역에 데려다줄게요.",
        "exampleReviewed": true
      },
      {
        "meaning": "잠들다",
        "example": "I dropped off while watching TV.",
        "exampleKo": "TV를 보다가 잠들었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "감소하다",
        "example": "Sales usually drop off after the holidays.",
        "exampleKo": "연휴가 끝나면 보통 매출이 감소해요.",
        "exampleReviewed": true
      }
    ]
  },
  "fill out": {
    "meaning": "(신청서·양식 등을) 작성하다 (미국식, 영국식 fill in도 사용)",
    "example": "Please fill out this form before your appointment.",
    "exampleKo": "예약한 진료를 받기 전에 이 양식을 작성해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "양식을 작성하다 (대명사 목적어는 가운데)",
        "example": "Here's the form. Please fill it out.",
        "exampleKo": "여기 양식이 있습니다. 작성해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "find out": {
    "meaning": "알아내다, 알게 되다 (find out about / that / 의문사절)",
    "example": "I called the station to find out when the train leaves.",
    "exampleKo": "기차가 언제 출발하는지 알아보려고 역에 전화했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 사실을 알게 되다",
        "example": "I found out that the store was closed on Mondays.",
        "exampleKo": "그 가게가 월요일에는 문을 닫는다는 사실을 알게 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "get along": {
    "meaning": "사이좋게 지내다 (get along with); 그럭저럭 해 나가다",
    "example": "My neighbors and I get along much better now.",
    "exampleKo": "저와 이웃들은 이제 훨씬 더 사이좋게 지내요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 사이좋게 지내다 (get along with)",
        "example": "Do you get along with your coworkers?",
        "exampleKo": "직장 동료들과 사이좋게 지내나요?",
        "exampleReviewed": true
      }
    ]
  },
  "get back": {
    "meaning": "돌아오다, 돌아가다; 되찾다 (get something back); 나중에 연락하다 (get back to)",
    "example": "What time did you get back from the museum?",
    "exampleKo": "박물관에서 몇 시에 돌아왔어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "되찾다",
        "example": "Did you get your money back?",
        "exampleKo": "돈을 돌려받았나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "나중에 답변하다 (get back to)",
        "example": "I'll get back to you after checking the schedule.",
        "exampleKo": "일정을 확인하고 다시 연락드릴게요.",
        "exampleReviewed": true
      }
    ]
  },
  "get in": {
    "meaning": "들어가다, 승용차·택시 등에 타다; 도착하다",
    "example": "Please get in the car before it starts raining.",
    "exampleKo": "비가 오기 전에 차에 타세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "도착하다",
        "example": "What time does your flight get in?",
        "exampleKo": "항공편이 몇 시에 도착하나요?",
        "exampleReviewed": true
      }
    ]
  },
  "get off": {
    "meaning": "버스·기차·비행기 등에서 내리다; 일을 마치다",
    "example": "We need to get off the bus at the next stop.",
    "exampleKo": "우리는 다음 정류장에서 버스에서 내려야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "퇴근하다, 일을 마치다",
        "example": "What time do you get off work?",
        "exampleKo": "몇 시에 퇴근하세요?",
        "exampleReviewed": true
      }
    ]
  },
  "get on": {
    "meaning": "버스·기차·비행기 등에 타다; 잘 지내다 (get on with, 주로 영국식); 일을 계속하다",
    "example": "Hurry up and get on the train before the doors close.",
    "exampleKo": "문이 닫히기 전에 서둘러 기차에 타세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 잘 지내다 (get on with, 주로 영국식)",
        "example": "I get on well with my neighbors.",
        "exampleKo": "저는 이웃들과 사이좋게 지내요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 계속 진행하다 (get on with)",
        "example": "Let's get on with the meeting.",
        "exampleKo": "회의를 계속 진행합시다.",
        "exampleReviewed": true
      }
    ]
  },
  "get out": {
    "meaning": "밖으로 나가다 (get out of); (소식·비밀이) 알려지다",
    "example": "Everyone must get out of the building during the fire drill.",
    "exampleKo": "화재 대피 훈련 중에는 모두 건물 밖으로 나가야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "승용차 등에서 내리다 (get out of)",
        "example": "She got out of the taxi in front of the hotel.",
        "exampleKo": "그녀는 호텔 앞에서 택시에서 내렸어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "비밀이 알려지다",
        "example": "We don't want the news to get out yet.",
        "exampleKo": "아직 그 소식이 알려지지 않았으면 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "get over": {
    "meaning": "극복하다; 질병 등에서 회복하다",
    "example": "It took him several weeks to get over the flu.",
    "exampleKo": "그는 독감에서 회복하는 데 몇 주가 걸렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실패·실망 등을 극복하다",
        "example": "It took me a while to get over the disappointment.",
        "exampleKo": "실망감을 극복하는 데 시간이 좀 걸렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "get together": {
    "meaning": "모이다, 만나서 시간을 보내다",
    "example": "My old classmates and I get together once a year.",
    "exampleKo": "저와 옛 반 친구들은 일 년에 한 번 모여요.",
    "exampleReviewed": true
  },
  "give away": {
    "meaning": "무료로 나누어 주다; 비밀·정답을 누설하다",
    "example": "We decided to give away the toys we no longer use.",
    "exampleKo": "더 이상 쓰지 않는 장난감을 다른 사람들에게 나눠 주기로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비밀, 정답을 누설하다",
        "example": "Don't give away the ending of the movie.",
        "exampleKo": "영화 결말을 말해 버리지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "give back": {
    "meaning": "돌려주다, 반환하다; 사회에 보답하다 (give back to)",
    "example": "Please give me back the book I lent you.",
    "exampleKo": "제가 빌려준 책을 돌려주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회에 보답하다 (give back to)",
        "example": "She volunteers to give back to her community.",
        "exampleKo": "그녀는 지역 사회에 보답하기 위해 자원봉사를 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "give up": {
    "meaning": "포기하다, 그만두다 (give up doing)",
    "example": "Don't give up just because the first lesson is difficult.",
    "exampleKo": "첫 수업이 어렵다고 포기하지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 그만두다 (give up doing)",
        "example": "He gave up drinking soda.",
        "exampleKo": "그는 탄산음료를 마시는 것을 그만뒀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "go ahead": {
    "meaning": "진행하다, 먼저 하다; 허락할 때 '하세요'",
    "example": "If you're ready, go ahead with your presentation.",
    "exampleKo": "준비가 됐다면 발표를 진행하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "허락·권유: 하세요",
        "example": "Can I open the window? — Sure, go ahead.",
        "exampleKo": "창문을 열어도 될까요? — 네, 그러세요.",
        "exampleReviewed": true
      }
    ]
  },
  "go away": {
    "meaning": "떠나다, 멀리 가다; 통증·문제 등이 사라지다",
    "example": "The children didn't want their grandparents to go away.",
    "exampleKo": "아이들은 할아버지와 할머니가 떠나시는 것을 원하지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통증 등이 사라지다",
        "example": "My headache finally went away.",
        "exampleKo": "마침내 두통이 사라졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "go on": {
    "meaning": "계속되다, 계속하다; 일어나다, 진행되다",
    "example": "The concert will go on even if it rains.",
    "exampleKo": "비가 와도 공연은 계속될 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "무슨 일이 일어나다",
        "example": "What's going on outside?",
        "exampleKo": "밖에서 무슨 일이 일어나고 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "계속 ~하다 (go on doing)",
        "example": "She went on talking despite the noise.",
        "exampleKo": "소음에도 불구하고 그녀는 계속 이야기했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "이어서 다른 일을 하다 (go on to do)",
        "example": "He went on to explain the next step.",
        "exampleKo": "그는 이어서 다음 단계를 설명했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "grow up": {
    "meaning": "성장하다, 어른이 되다 (grow–grew–grown)",
    "example": "She wants to be a veterinarian when she grows up.",
    "exampleKo": "그녀는 자라서 수의사가 되고 싶어 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 자라다",
        "example": "I grew up in a small town.",
        "exampleKo": "저는 작은 마을에서 자랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "hang out": {
    "meaning": "어울려 시간을 보내다 (비격식; hang out with 사람)",
    "example": "We often hang out at the park after school.",
    "exampleKo": "우리는 방과 후에 공원에서 자주 어울려 놀아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 어울려 시간을 보내다",
        "example": "I like hanging out with my friends on weekends.",
        "exampleKo": "주말에 친구들과 어울려 시간을 보내는 것을 좋아해요.",
        "exampleReviewed": true
      }
    ]
  },
  "keep on": {
    "meaning": "계속 ~하다 (keep on doing)",
    "example": "Keep on practicing, and you'll find the song easier to play.",
    "exampleKo": "계속 연습하면 그 곡을 연주하기가 더 쉬워질 거예요.",
    "exampleReviewed": true
  },
  "leave out": {
    "meaning": "빼놓다, 빠뜨리다, 제외하다",
    "example": "Don't leave out your phone number when you fill out the application.",
    "exampleKo": "신청서를 작성할 때 전화번호를 빠뜨리지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "제외하다 (대명사 목적어는 가운데)",
        "example": "This detail isn't necessary, so leave it out.",
        "exampleKo": "이 세부 내용은 필요 없으니 빼세요.",
        "exampleReviewed": true
      }
    ]
  },
  "look after": {
    "meaning": "~을 돌보다, 보살피다",
    "example": "Can you look after my cat while I'm away?",
    "exampleKo": "제가 없는 동안 고양이를 돌봐 줄 수 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 돌보다 (목적어는 after 뒤에)",
        "example": "Can you look after them for an hour?",
        "exampleKo": "한 시간 동안 그들을 돌봐 줄 수 있나요?",
        "exampleReviewed": true
      }
    ]
  },
  "look around": {
    "meaning": "둘러보다, 주변을 살펴보다",
    "example": "We had time to look around the market before lunch.",
    "exampleKo": "우리는 점심 전에 시장을 둘러볼 시간이 있었어요.",
    "exampleReviewed": true
  },
  "look for": {
    "meaning": "~을 찾다 (찾는 과정; find는 찾아내다)",
    "example": "I'm looking for a charger that fits this phone.",
    "exampleKo": "이 휴대전화에 맞는 충전기를 찾고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 찾다 (목적어는 for 뒤에)",
        "example": "I lost my keys, and I'm still looking for them.",
        "exampleKo": "열쇠를 잃어버려서 아직 찾고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "look forward to": {
    "meaning": "~을 기대하다, 고대하다 (to는 전치사; 뒤에 명사/동명사)",
    "example": "I'm looking forward to meeting your family this weekend.",
    "exampleKo": "이번 주말에 가족분들을 만날 생각에 기대돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기를 고대하다 (to + 동명사)",
        "example": "I look forward to hearing from you.",
        "exampleKo": "연락을 기다리겠습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "look into": {
    "meaning": "문제·사건을 조사하다, 자세히 알아보다",
    "example": "The manager promised to look into the missing payment.",
    "exampleKo": "관리자는 누락된 결제 건을 조사하겠다고 약속했어요.",
    "exampleReviewed": true
  },
  "look out": {
    "meaning": "조심하다, 주의하다 (look out for + 대상)",
    "example": "Look out! There's a bicycle coming from behind you.",
    "exampleKo": "조심해요! 뒤에서 자전거가 오고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 조심하다 (look out for)",
        "example": "Look out for cars when crossing the street.",
        "exampleKo": "길을 건널 때 자동차를 조심하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "look up": {
    "meaning": "정보를 찾아보다; 고개를 들어 올려다보다; 상황이 좋아지다",
    "example": "You can look up the word in an online dictionary.",
    "exampleKo": "온라인 사전에서 그 단어를 찾아볼 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 찾아보다 (대명사 목적어는 가운데)",
        "example": "If you don't know the word, look it up.",
        "exampleKo": "그 단어를 모르면 찾아보세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "올려다보다",
        "example": "She looked up at the sky.",
        "exampleKo": "그녀는 하늘을 올려다봤어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "상황이 좋아지다",
        "example": "Things are finally looking up.",
        "exampleKo": "상황이 마침내 좋아지고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "make up": {
    "meaning": "지어내다; 화해하다; 구성하다; 화장하다; 보충하다",
    "example": "He made up an excuse for being late.",
    "exampleKo": "그는 지각한 이유를 꾸며냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화해하다 (make up with)",
        "example": "She made up with her friend after the argument.",
        "exampleKo": "그녀는 말다툼 후 친구와 화해했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "구성하다, 차지하다",
        "example": "Women make up half of the team.",
        "exampleKo": "여성이 팀의 절반을 차지해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "보충하다",
        "example": "I need to make up the class I missed.",
        "exampleKo": "빠졌던 수업을 보충해야 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "화장하다 (make oneself up)",
        "example": "She made herself up for the stage.",
        "exampleKo": "그녀는 무대에 오르기 위해 화장을 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "pick up": {
    "meaning": "집어 들다; 데리러 가다, 찾아오다; 자연스럽게 익히다; 전화를 받다",
    "example": "Could you pick up my package at the front desk?",
    "exampleKo": "프런트 데스크에서 제 소포를 찾아다 주시겠어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "집어 들다",
        "example": "Please pick up the papers from the floor.",
        "exampleKo": "바닥에 떨어진 종이를 주워 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "데리러 가다 (대명사 목적어는 가운데)",
        "example": "Can you pick me up at six?",
        "exampleKo": "여섯 시에 저를 데리러 와 줄 수 있나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "자연스럽게 익히다",
        "example": "She picked up some Spanish while traveling.",
        "exampleKo": "그녀는 여행하면서 스페인어를 조금 익혔어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "전화를 받다",
        "example": "I called twice, but nobody picked up.",
        "exampleKo": "두 번 전화했지만 아무도 받지 않았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "put away": {
    "meaning": "제자리에 넣다, 정리하다; 돈을 저축하다",
    "example": "Please put away your books before dinner.",
    "exampleKo": "저녁을 먹기 전에 책을 제자리에 정리해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "저축하다",
        "example": "I put away some money every month.",
        "exampleKo": "매달 돈을 조금씩 저축해요.",
        "exampleReviewed": true
      }
    ]
  },
  "put off": {
    "meaning": "미루다, 연기하다 (put off doing); 정떨어지게 하다",
    "example": "We had to put off the trip because of the storm.",
    "exampleKo": "폭풍 때문에 여행을 미뤄야 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 미루다 (put off doing)",
        "example": "Don't put off studying until the night before the exam.",
        "exampleKo": "시험 전날 밤까지 공부를 미루지 마세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "마음이 내키지 않게 하다",
        "example": "The strong smell put me off the food.",
        "exampleKo": "강한 냄새 때문에 그 음식을 먹고 싶지 않아졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "put on": {
    "meaning": "입다, 착용하다; 공연 등을 열다; 체중이 늘다 (put on weight)",
    "example": "Put on your jacket before you go outside.",
    "exampleKo": "밖에 나가기 전에 재킷을 입으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "착용하다 (대명사 목적어는 가운데)",
        "example": "These gloves are warm. Put them on.",
        "exampleKo": "이 장갑은 따뜻해요. 끼세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "공연을 열다",
        "example": "The students put on a play for their parents.",
        "exampleKo": "학생들은 부모님을 위해 연극 공연을 올렸어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "체중이 늘다 (put on weight)",
        "example": "He put on some weight over the winter.",
        "exampleKo": "그는 겨울 동안 체중이 조금 늘었어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit37Middle, item.word)) return;
    const p = audit37Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit38Middle = {
  "put out": {
    "meaning": "(불 등을) 끄다; 내놓다; 불편을 끼치다 (분리 가능: put it out)",
    "example": "The firefighters managed to put out the kitchen fire.",
    "exampleKo": "소방관들이 주방에서 난 불을 끄는 데 성공했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "내놓다, 밖에 내다",
        "example": "Please put the trash out before seven.",
        "exampleKo": "일곱 시 전에 쓰레기를 밖에 내놓으세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "불편을 끼치다",
        "example": "I hope I'm not putting you out.",
        "exampleKo": "제가 불편을 끼치는 것은 아니었으면 좋겠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "afraid": {
    "meaning": "두려워하는, 무서워하는 (be afraid of + 명사/동명사; be afraid to do); 유감이지만 ~이다 (I'm afraid that)",
    "example": "The child was afraid of the dark hallway, so her brother walked with her.",
    "exampleKo": "아이는 어두운 복도를 무서워해서 오빠가 함께 걸어 주었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기를 두려워하다 (afraid to do)",
        "example": "She's afraid to speak in front of a large audience.",
        "exampleKo": "그녀는 많은 사람 앞에서 말하기를 두려워합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "유감이지만 ~입니다 (정중한 나쁜 소식)",
        "example": "I'm afraid we're fully booked tonight.",
        "exampleKo": "죄송하지만 오늘 저녁은 예약이 모두 찼습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "angry": {
    "meaning": "화난, 성난 (angry with/at 사람, about 일)",
    "example": "Dad was angry when he saw the broken window, but he listened to our explanation.",
    "exampleKo": "아빠는 깨진 창문을 보고 화가 나셨지만 우리의 설명을 들어 주셨습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 화가 나다",
        "example": "Are you angry with me?",
        "exampleKo": "저에게 화가 나셨나요?",
        "exampleReviewed": true
      }
    ]
  },
  "bright": {
    "meaning": "밝은, 빛나는; 영리한; 희망적인",
    "example": "The bright classroom made it easy to read the map on the wall.",
    "exampleKo": "교실이 밝아서 벽에 걸린 지도를 읽기 쉬웠습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영리한",
        "example": "She's a bright student who learns quickly.",
        "exampleKo": "그녀는 배우는 속도가 빠른 영리한 학생입니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "희망적인",
        "example": "The team has a bright future ahead.",
        "exampleKo": "그 팀 앞에는 밝은 미래가 펼쳐져 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "careful": {
    "meaning": "조심하는, 주의 깊은 (be careful with/about; be careful not to do)",
    "example": "Be careful with the glass jar because it is full of hot soup.",
    "exampleKo": "유리병에 뜨거운 수프가 가득하니 조심해서 다루세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하지 않도록 주의하다",
        "example": "Be careful not to spill your coffee.",
        "exampleKo": "커피를 쏟지 않도록 조심하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "careless": {
    "meaning": "부주의한, 조심성 없는 (careless with/about)",
    "example": "A careless mistake when reading the map sent us to the wrong entrance.",
    "exampleKo": "지도를 부주의하게 읽은 탓에 우리는 엉뚱한 입구로 갔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 부주의하게 다루는",
        "example": "Don't be careless with your personal information.",
        "exampleKo": "개인정보를 부주의하게 다루지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "comfortable": {
    "meaning": "편안한, 안락한; 마음이 편한 (comfortable with)",
    "example": "These comfortable shoes kept my feet from hurting on the long walk.",
    "exampleKo": "이 편안한 신발 덕분에 오랫동안 걸어도 발이 아프지 않았습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "마음이 편한, 부담 없는",
        "example": "I feel comfortable speaking English with my friends.",
        "exampleKo": "친구들과 영어로 이야기할 때 마음이 편합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "dangerous": {
    "meaning": "위험한, 해를 끼칠 수 있는",
    "example": "It is dangerous to swim here when the current is strong.",
    "exampleKo": "물살이 강할 때 이곳에서 수영하는 것은 위험합니다.",
    "exampleReviewed": true
  },
  "different": {
    "meaning": "다른, 서로 같지 않은 (different from; 미국식 different than도 사용)",
    "example": "The two birds look similar, but their songs sound different.",
    "exampleKo": "두 새는 비슷해 보이지만 울음소리는 다릅니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 다른 (different from)",
        "example": "This version is different from the original.",
        "exampleKo": "이 버전은 원본과 다릅니다.",
        "exampleReviewed": true
      }
    ]
  },
  "difficult": {
    "meaning": "어려운, 힘든; 다루기 까다로운",
    "example": "The last question was difficult, so we checked the example in our notes.",
    "exampleKo": "마지막 문제는 어려워서 노트에 있는 예를 확인했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다루기 까다로운",
        "example": "It can be difficult to work with someone who never listens.",
        "exampleKo": "다른 사람의 말을 전혀 듣지 않는 사람과 일하기는 어려울 수 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "excited": {
    "meaning": "신이 난, 기대감에 들뜬 (사람이 느끼는 감정; exciting은 신나게 하는)",
    "example": "The children were excited to see their drawings displayed at the museum.",
    "exampleKo": "아이들은 자신들의 그림이 박물관에 전시된 것을 보고 신이 났습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 기대하며 들뜬",
        "example": "I'm excited about our upcoming trip.",
        "exampleKo": "다가오는 여행이 기대되어 설렙니다.",
        "exampleReviewed": true
      }
    ]
  },
  "famous": {
    "meaning": "유명한 (famous for: ~으로 유명한; famous as: ~로 유명한)",
    "example": "The town is famous for its spring festival and handmade kites.",
    "exampleKo": "그 마을은 봄 축제와 손수 만든 연으로 유명합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 유명한 (famous as)",
        "example": "She is famous as a children's book author.",
        "exampleKo": "그녀는 아동 도서 작가로 유명합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "friendly": {
    "meaning": "친절한, 다정한; 우호적인 (-ly로 끝나지만 형용사)",
    "example": "Our friendly guide answered every question during the forest walk.",
    "exampleKo": "친절한 안내원은 숲길을 걷는 동안 모든 질문에 답해 주었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 친화적인 (합성 형용사)",
        "example": "The hotel offers family-friendly rooms.",
        "exampleKo": "그 호텔은 가족이 이용하기 편한 객실을 제공합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "healthy": {
    "meaning": "건강한; 건강에 좋은",
    "example": "We packed a healthy lunch with plenty of vegetables.",
    "exampleKo": "우리는 채소가 듬뿍 들어간 건강한 점심 도시락을 준비했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "건강한 상태의",
        "example": "Regular walks help me stay healthy.",
        "exampleKo": "규칙적으로 산책하면 건강을 유지하는 데 도움이 됩니다.",
        "exampleReviewed": true
      }
    ]
  },
  "important": {
    "meaning": "중요한, 중대한 (important to: ~에게 중요한; important for: ~에 중요한)",
    "example": "It is important to check the weather before planning a mountain hike.",
    "exampleKo": "산행을 계획하기 전에 날씨를 확인하는 것이 중요합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 중요한",
        "example": "Family is important to me.",
        "exampleKo": "저에게는 가족이 중요합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "interesting": {
    "meaning": "흥미로운, 관심을 끄는 (interested는 관심을 느끼는)",
    "example": "The guide told us an interesting story about the old neighborhood.",
    "exampleKo": "안내원은 옛 동네에 관한 흥미로운 이야기를 들려주었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "흥미를 일으키는 (interested와 구별)",
        "example": "The lecture was interesting, so I wanted to learn more.",
        "exampleKo": "강의가 흥미로워서 더 배우고 싶었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "popular": {
    "meaning": "인기 있는, 많은 사람이 좋아하는 (popular with/among); 대중의",
    "example": "That hiking trail is popular, so we arrived early to find a parking spot.",
    "exampleKo": "그 하이킹 코스는 인기가 많아 주차 자리를 찾으려고 일찍 도착했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~사이에서 인기 있는",
        "example": "This café is popular with college students.",
        "exampleKo": "이 카페는 대학생들 사이에서 인기가 많습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "quiet": {
    "meaning": "조용한, 소리가 적은; 한산한",
    "example": "We found a quiet corner of the library to read our books.",
    "exampleKo": "우리는 책을 읽으려고 도서관의 조용한 구석을 찾았습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "한산한",
        "example": "The streets are usually quiet early in the morning.",
        "exampleKo": "이른 아침에는 거리가 대체로 한산합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "ready": {
    "meaning": "준비된 (ready for + 명사 / ready to do)",
    "example": "The students were ready to begin as soon as the bell rang.",
    "exampleKo": "종이 울리자 학생들은 바로 시작할 준비가 되어 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 준비가 된 (ready for)",
        "example": "Are you ready for your interview?",
        "exampleKo": "면접 준비가 되셨나요?",
        "exampleReviewed": true
      }
    ]
  },
  "rich": {
    "meaning": "부유한; 비옥한; 풍부한 (rich in); 맛이 진한",
    "example": "The rich soil near the river helps the vegetables grow well.",
    "exampleKo": "강 근처의 비옥한 흙 덕분에 채소가 잘 자랍니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부유한",
        "example": "He grew up in a rich family.",
        "exampleKo": "그는 부유한 가정에서 자랐습니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~이 풍부한 (rich in)",
        "example": "Beans are rich in protein.",
        "exampleKo": "콩에는 단백질이 풍부합니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "맛이 진한",
        "example": "The cake has a rich chocolate flavor.",
        "exampleKo": "그 케이크는 초콜릿 맛이 진합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "safe": {
    "meaning": "안전한, 위험이 없는 (형용사); 금고 (명사)",
    "example": "The children stayed in a safe area while the workers repaired the road.",
    "exampleKo": "작업자들이 도로를 수리하는 동안 아이들은 안전한 구역에 머물렀습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "안전하게 ~할 수 있는",
        "example": "Is it safe to walk here at night?",
        "exampleKo": "밤에 이곳을 걸어 다녀도 안전한가요?",
        "exampleReviewed": true
      }
    ]
  },
  "same": {
    "meaning": "같은, 동일한 (보통 the same; the same as)",
    "example": "We took the same trail home, but the sunset made it look different.",
    "exampleKo": "같은 산책로로 돌아왔지만 노을 때문에 길이 다르게 보였습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 같은 (the same as)",
        "example": "My answer is the same as yours.",
        "exampleKo": "제 답은 당신의 답과 같습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "special": {
    "meaning": "특별한, 특별히 마련된 (형용사); 특선 메뉴 (명사)",
    "example": "Our class made a special card for the librarian who was retiring.",
    "exampleKo": "우리 반은 퇴직하는 사서 선생님을 위해 특별한 카드를 만들었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "특선 메뉴 (명사)",
        "example": "What's today's special?",
        "exampleKo": "오늘의 특선 메뉴는 무엇인가요?",
        "exampleReviewed": true
      }
    ]
  },
  "surprised": {
    "meaning": "놀란 (감정을 느끼는 쪽; surprised at/by, surprised to do)",
    "example": "I was surprised to find a note from my friend inside the library book.",
    "exampleKo": "도서관 책 안에서 친구의 쪽지를 발견해 놀랐습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 놀란 (surprised by)",
        "example": "We were surprised by the sudden change in the weather.",
        "exampleKo": "갑작스러운 날씨 변화에 놀랐습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "surprising": {
    "meaning": "놀라운, 뜻밖의 (놀라움을 일으키는 쪽)",
    "example": "The most surprising part of the trip was seeing dolphins near the boat.",
    "exampleKo": "여행에서 가장 놀라웠던 것은 배 근처에서 돌고래를 본 일이었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "뜻밖의",
        "example": "It's surprising that nobody noticed the mistake.",
        "exampleKo": "아무도 그 실수를 알아차리지 못했다니 놀랍습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "useful": {
    "meaning": "유용한, 도움이 되는 (useful for + 명사/동명사)",
    "example": "The pocket map was useful when my phone lost its signal.",
    "exampleKo": "휴대전화 신호가 끊겼을 때 휴대용 지도가 유용했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 데 유용한",
        "example": "This app is useful for learning new words.",
        "exampleKo": "이 앱은 새로운 단어를 배우는 데 유용합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "usual": {
    "meaning": "평소의, 통상적인 (as usual: 평소처럼)",
    "example": "Unlike our usual route, this path passes through the old market.",
    "exampleKo": "평소 다니던 길과 달리 이 경로는 옛 시장을 통과합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평소처럼 (as usual)",
        "example": "She arrived early, as usual.",
        "exampleKo": "그녀는 평소처럼 일찍 도착했습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "wonderful": {
    "meaning": "훌륭한, 멋진, 아주 좋은",
    "example": "We had a wonderful view of the valley from the top of the hill.",
    "exampleKo": "언덕 꼭대기에서 계곡의 멋진 풍경을 볼 수 있었습니다.",
    "exampleReviewed": true
  },
  "worried": {
    "meaning": "걱정하는, 염려하는 (worried about)",
    "example": "Mom was worried when the bus did not arrive at its usual time.",
    "exampleKo": "버스가 평소 시간에 오지 않자 엄마는 걱정하셨습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 걱정하는",
        "example": "I'm worried about the exam results.",
        "exampleKo": "시험 결과가 걱정됩니다.",
        "exampleReviewed": true
      }
    ]
  },
  "local": {
    "meaning": "지역의, 현지의 (형용사); 현지 주민 (명사)",
    "example": "The local bakery uses apples grown on farms outside the town.",
    "exampleKo": "그 지역 빵집은 마을 외곽 농장에서 재배한 사과를 사용합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현지 주민 (명사)",
        "example": "We asked a local for directions.",
        "exampleKo": "현지 주민에게 길을 물었습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "necessary": {
    "meaning": "필요한, 필수적인 (necessary for / necessary to do)",
    "example": "A ticket is necessary to enter the concert hall.",
    "exampleKo": "음악회장에 들어가려면 표가 필요합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "필요하다면 (if necessary)",
        "example": "We can change the schedule if necessary.",
        "exampleKo": "필요하다면 일정을 바꿀 수 있습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "possible": {
    "meaning": "가능한, 있을 법한 (as ... as possible: 가능한 한 ~하게)",
    "example": "It is possible to finish the project today if we divide the work.",
    "exampleKo": "일을 나누어 하면 오늘 과제를 끝낼 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가능한 한 ~하게",
        "example": "Please reply as soon as possible.",
        "exampleKo": "가능한 한 빨리 답장해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "simple": {
    "meaning": "간단한, 이해하기 쉬운; 단순한, 꾸밈없는",
    "example": "The instructions were simple enough for everyone to follow.",
    "exampleKo": "설명이 누구나 따라 할 수 있을 만큼 간단했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꾸밈없는, 소박한",
        "example": "They lead a simple life in the countryside.",
        "exampleKo": "그들은 시골에서 소박한 생활을 합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "terrible": {
    "meaning": "끔찍한, 아주 나쁜; 심한",
    "example": "A terrible storm brought down branches and blocked the road.",
    "exampleKo": "심한 폭풍으로 나뭇가지가 떨어져 도로가 막혔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아주 나쁜",
        "example": "I had a terrible night's sleep.",
        "exampleKo": "밤에 잠을 아주 설쳤습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "thirsty": {
    "meaning": "목마른 (be thirsty); ~을 갈망하는 (thirsty for)",
    "example": "After the long bike ride, we were thirsty and stopped for water.",
    "exampleKo": "오랫동안 자전거를 타고 나니 목이 말라 물을 마시려고 멈췄습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 갈망하는",
        "example": "Young learners are often thirsty for knowledge.",
        "exampleKo": "어린 학습자들은 흔히 새로운 지식을 갈망합니다.",
        "exampleReviewed": true
      }
    ]
  },
  "absent": {
    "meaning": "결석한, 자리에 없는 (absent from); 존재하지 않는",
    "example": "Mina was absent from school because she had a fever.",
    "exampleKo": "미나는 열이 나서 학교에 결석했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "존재하지 않는",
        "example": "That ingredient is absent from the final product.",
        "exampleKo": "그 성분은 최종 제품에 들어 있지 않아요.",
        "exampleReviewed": true
      }
    ]
  },
  "active": {
    "meaning": "활동적인, 활발한; 작동 중인, 활성화된",
    "example": "My grandfather stays active by walking every morning.",
    "exampleKo": "할아버지는 매일 아침 걸으며 활동적인 생활을 유지하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작동 중인, 활성화된",
        "example": "Make sure your account is still active.",
        "exampleKo": "계정이 아직 활성 상태인지 확인하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "alive": {
    "meaning": "살아 있는 (주로 보어로 사용: be/stay alive; 명사 앞에는 보통 living)",
    "example": "The rescued kitten was weak but still alive.",
    "exampleKo": "구조된 새끼 고양이는 힘이 없었지만 아직 살아 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생생한, 활기 있는",
        "example": "The streets come alive at night.",
        "exampleKo": "밤이 되면 거리가 활기를 띠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "alone": {
    "meaning": "혼자인, 혼자서 (형용사·부사; lonely는 외로운 감정)",
    "example": "I don't like walking home alone after dark.",
    "exampleKo": "저는 어두워진 뒤 혼자 집에 걸어가는 것을 좋아하지 않아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "혼자서 (부사)",
        "example": "I finished the project alone.",
        "exampleKo": "저는 프로젝트를 혼자서 끝냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "amazing": {
    "meaning": "놀라운, 감탄할 만한 (amazed는 놀란 사람의 감정)",
    "example": "The view from the top of the mountain was amazing.",
    "exampleKo": "산 정상에서 바라본 풍경은 정말 멋졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "감탄할 만한",
        "example": "She made amazing progress in just a month.",
        "exampleKo": "그녀는 한 달 만에 놀라운 발전을 이루었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "awful": {
    "meaning": "끔찍한, 아주 나쁜; 매우 심한",
    "example": "An awful smell was coming from the trash bin.",
    "exampleKo": "쓰레기통에서 끔찍한 냄새가 나고 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아주 나쁜",
        "example": "I feel awful about missing your birthday.",
        "exampleKo": "생일을 챙기지 못해서 정말 미안해요.",
        "exampleReviewed": true
      }
    ]
  },
  "blind": {
    "meaning": "시각 장애가 있는, 앞을 볼 수 없는; ~을 알아차리지 못하는 (blind to)",
    "example": "The blind musician read the music in Braille.",
    "exampleKo": "시각 장애가 있는 음악가는 점자 악보를 읽었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 알아차리지 못하는 (blind to)",
        "example": "He was blind to the risks involved.",
        "exampleKo": "그는 그 일에 따르는 위험을 알아차리지 못했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bored": {
    "meaning": "지루해하는, 싫증 난 (bored with/by; boring은 지루하게 만드는)",
    "example": "I got bored while waiting for the delayed train.",
    "exampleKo": "지연된 기차를 기다리다가 지루해졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 싫증 난 (bored with)",
        "example": "I'm bored with eating the same lunch every day.",
        "exampleKo": "매일 같은 점심을 먹는 것이 지겨워요.",
        "exampleReviewed": true
      }
    ]
  },
  "boring": {
    "meaning": "지루한, 재미없는 (지루함을 일으키는 쪽)",
    "example": "The lecture was boring because it repeated the same points.",
    "exampleKo": "강의가 같은 내용을 반복해서 지루했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "재미없는 (bored와 구별)",
        "example": "The movie was so boring that I almost fell asleep.",
        "exampleKo": "영화가 너무 지루해서 거의 잠들 뻔했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "cheerful": {
    "meaning": "쾌활한, 명랑한; 기분 좋게 하는",
    "example": "Our cheerful neighbor always says hello with a smile.",
    "exampleKo": "쾌활한 이웃은 언제나 웃으며 인사해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기분 좋게 하는",
        "example": "The cheerful music lifted my mood.",
        "exampleKo": "밝고 경쾌한 음악 덕분에 기분이 좋아졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "clear": {
    "meaning": "분명한, 명확한; 맑은, 투명한 (형용사); 치우다, 맑아지다 (동사)",
    "example": "The instructions are clear enough for beginners to follow.",
    "exampleKo": "설명이 분명해서 초보자도 따라 할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "맑은, 투명한",
        "example": "The lake is so clear that you can see the bottom.",
        "exampleKo": "호수가 아주 맑아서 바닥이 보여요.",
        "exampleReviewed": true
      },
      {
        "meaning": "치우다 (동사)",
        "example": "Please clear the table after dinner.",
        "exampleKo": "저녁 식사 후 식탁을 치워 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "clever": {
    "meaning": "영리한, 재치 있는; 기발한",
    "example": "The clever child solved the puzzle in just a minute.",
    "exampleKo": "영리한 아이가 단 1분 만에 퍼즐을 풀었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기발한",
        "example": "That's a clever way to solve the problem.",
        "exampleKo": "그건 문제를 해결하는 기발한 방법이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "cloudy": {
    "meaning": "(날씨가) 흐린; (액체가) 탁한",
    "example": "It was cloudy all morning, but it never rained.",
    "exampleKo": "오전 내내 흐렸지만 비는 오지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "탁한",
        "example": "The water in the glass looks cloudy.",
        "exampleKo": "유리잔 속 물이 탁해 보여요.",
        "exampleReviewed": true
      }
    ]
  },
  "dead": {
    "meaning": "죽은, 생명이 없는; 작동하지 않는",
    "example": "We found a dead plant on the windowsill.",
    "exampleKo": "창턱에서 죽은 식물을 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작동하지 않는",
        "example": "My phone is dead because the battery ran out.",
        "exampleKo": "배터리가 다 떨어져서 휴대전화가 꺼졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deep": {
    "meaning": "깊은; 깊이 있는; (목소리 등이) 낮은, (색이) 짙은",
    "example": "The water is too deep for young children to swim in.",
    "exampleKo": "물이 너무 깊어서 어린아이들은 수영할 수 없어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "깊이 있는",
        "example": "We had a deep conversation about our future.",
        "exampleKo": "우리는 미래에 대해 깊이 있는 대화를 나눴어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "낮은 (목소리)",
        "example": "He has a deep voice.",
        "exampleKo": "그는 목소리가 낮아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "짙은 (색)",
        "example": "She chose a deep blue for the walls.",
        "exampleKo": "그녀는 벽에 칠할 색으로 짙은 파란색을 골랐어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit38Middle, item.word)) return;
    const p = audit38Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit39Middle = {
  "gentle": {
    "meaning": "상냥한, 온화한; 부드러운, 세지 않은",
    "example": "Please be gentle when you hold the baby rabbit.",
    "exampleKo": "새끼 토끼를 안을 때는 조심스럽고 부드럽게 다뤄 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부드러운, 세지 않은",
        "example": "A gentle breeze came through the window.",
        "exampleKo": "부드러운 바람이 창문으로 들어왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "glad": {
    "meaning": "기쁜, 다행이라고 느끼는 (주로 보어; glad to do / glad that)",
    "example": "I'm glad you made it home before the rain started.",
    "exampleKo": "비가 오기 전에 집에 무사히 도착해서 다행이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하게 되어 기쁜 (glad to do)",
        "example": "I'm glad to hear that you're feeling better.",
        "exampleKo": "몸이 좀 나아졌다는 소식을 들으니 기뻐요.",
        "exampleReviewed": true
      }
    ]
  },
  "gray": {
    "meaning": "회색의 (미국식 gray, 영국식 grey); 흐릿한, 잿빛의",
    "example": "My father bought a gray coat for the winter.",
    "exampleKo": "아버지는 겨울에 입을 회색 코트를 사셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잿빛의, 흐린",
        "example": "The sky was gray all morning.",
        "exampleKo": "오전 내내 하늘이 잿빛이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "green": {
    "meaning": "초록색의; 환경친화적인; 경험이 부족한",
    "example": "The leaves turn bright green in the spring.",
    "exampleKo": "봄이 되면 잎이 선명한 초록색으로 변해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "환경친화적인",
        "example": "The city is investing in green energy.",
        "exampleKo": "시는 친환경 에너지에 투자하고 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경험이 부족한",
        "example": "I was still pretty green when I started my first job.",
        "exampleKo": "첫 직장을 시작했을 때 저는 아직 경험이 많이 부족했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "helpful": {
    "meaning": "도움이 되는; 기꺼이 도와주는",
    "example": "The station map was helpful when we changed trains.",
    "exampleKo": "기차를 갈아탈 때 역 안내도가 도움이 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기꺼이 도와주는",
        "example": "The hotel staff were friendly and helpful.",
        "exampleKo": "호텔 직원들은 친절하고 기꺼이 도와주었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "honest": {
    "meaning": "정직한, 솔직한 (h는 묵음; an honest person)",
    "example": "Please give me your honest opinion about this plan.",
    "exampleKo": "이 계획에 대한 솔직한 의견을 말해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "솔직히 말하면 (to be honest)",
        "example": "To be honest, I didn't enjoy the movie.",
        "exampleKo": "솔직히 말하면 그 영화는 재미없었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "huge": {
    "meaning": "거대한, 엄청나게 큰 (크기·양·정도)",
    "example": "A huge crowd gathered outside the stadium.",
    "exampleKo": "경기장 밖에 엄청난 인파가 모였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정도가 엄청난",
        "example": "The new schedule made a huge difference.",
        "exampleKo": "새 일정은 엄청난 변화를 가져왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "independent": {
    "meaning": "독립적인, 자립적인; ~에 의존하지 않는 (independent of)",
    "example": "She's become more independent since moving out.",
    "exampleKo": "그녀는 집을 나와 따로 살기 시작한 뒤로 더 자립적이 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 의존하지 않는",
        "example": "She wants to be financially independent of her parents.",
        "exampleKo": "그녀는 부모님에게 경제적으로 의존하지 않고 싶어 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "lovely": {
    "meaning": "사랑스러운, 아름다운; 아주 즐거운, 훌륭한",
    "example": "We had a lovely dinner with our friends by the river.",
    "exampleKo": "우리는 강가에서 친구들과 즐거운 저녁 식사를 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아름다운, 사랑스러운",
        "example": "What a lovely garden!",
        "exampleKo": "정말 아름다운 정원이네요!",
        "exampleReviewed": true
      }
    ]
  },
  "mad": {
    "meaning": "화난 (특히 미국식; mad at); 미친, 터무니없는 (비격식); ~에 열광하는 (mad about)",
    "example": "I was mad when I found out that someone had broken my bike.",
    "exampleKo": "누군가 제 자전거를 망가뜨렸다는 사실을 알고 화가 났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 열광하는 (mad about)",
        "example": "He's mad about football.",
        "exampleKo": "그는 축구에 푹 빠져 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "터무니없는 (비격식)",
        "example": "You'd be mad to turn down such a good offer.",
        "exampleKo": "그렇게 좋은 제안을 거절하는 건 말도 안 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "narrow": {
    "meaning": "좁은; 근소한 (형용사); 좁히다, 범위를 줄이다 (동사)",
    "example": "The alley is too narrow for two cars to pass each other.",
    "exampleKo": "골목이 너무 좁아서 차 두 대가 서로 지나갈 수 없어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "근소한",
        "example": "Our team won by a narrow margin.",
        "exampleKo": "우리 팀은 근소한 차이로 이겼어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "범위를 좁히다 (narrow down)",
        "example": "We narrowed down the list to three candidates.",
        "exampleKo": "후보 명단을 세 명으로 좁혔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "nervous": {
    "meaning": "긴장한, 불안한 (nervous about); 신경의",
    "example": "I always feel nervous before speaking in front of a crowd.",
    "exampleKo": "저는 많은 사람 앞에서 말하기 전에 항상 긴장해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대해 긴장한",
        "example": "I'm nervous about tomorrow's interview.",
        "exampleKo": "내일 면접 때문에 긴장돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "신경의",
        "example": "The brain is part of the nervous system.",
        "exampleKo": "뇌는 신경계의 일부예요.",
        "exampleReviewed": true
      }
    ]
  },
  "pleased": {
    "meaning": "기쁜, 만족한 (pleased with/about; pleased to do)",
    "example": "The teacher was pleased with our progress this month.",
    "exampleKo": "선생님은 이번 달에 우리가 발전한 모습에 만족하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하게 되어 기쁜",
        "example": "I'm pleased to meet you.",
        "exampleKo": "만나 뵙게 되어 기뻐요.",
        "exampleReviewed": true
      }
    ]
  },
  "proud": {
    "meaning": "자랑스러워하는, 자부심을 느끼는 (proud of / proud to do)",
    "example": "Her parents were proud of her hard work.",
    "exampleKo": "부모님은 그녀가 열심히 노력한 것을 자랑스러워하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하게 되어 자랑스러운",
        "example": "I'm proud to be part of this team.",
        "exampleKo": "이 팀의 일원인 것이 자랑스러워요.",
        "exampleReviewed": true
      }
    ]
  },
  "rainy": {
    "meaning": "비가 오는, 비가 많이 내리는",
    "example": "We played board games at home on a rainy afternoon.",
    "exampleKo": "비 오는 어느 오후에 집에서 보드게임을 했어요.",
    "exampleReviewed": true
  },
  "real": {
    "meaning": "진짜의, 실제의; 실질적인",
    "example": "Is that a real diamond or just a piece of glass?",
    "exampleKo": "그거 진짜 다이아몬드인가요, 아니면 그냥 유리 조각인가요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실제의",
        "example": "The story is based on real events.",
        "exampleKo": "그 이야기는 실제 사건을 바탕으로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "responsible": {
    "meaning": "책임감 있는; ~을 담당하는, ~에 책임이 있는 (responsible for)",
    "example": "Each student is responsible for keeping the classroom clean.",
    "exampleKo": "학생마다 교실을 깨끗하게 유지할 책임이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "책임감 있는",
        "example": "She's a responsible employee who always meets deadlines.",
        "exampleKo": "그녀는 항상 마감 기한을 지키는 책임감 있는 직원이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~의 원인에 책임이 있는",
        "example": "A faulty cable was responsible for the power failure.",
        "exampleKo": "불량 케이블이 정전의 원인이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "round": {
    "meaning": "둥근, 원형의 (형용사); 한 차례, 한 바퀴 (명사); 수를 반올림하다 (동사)",
    "example": "We sat at a round table in the corner of the café.",
    "exampleKo": "우리는 카페 구석에 있는 둥근 탁자에 앉았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반올림하다 (동사)",
        "example": "Round the number to the nearest whole number.",
        "exampleKo": "그 수를 가장 가까운 정수로 반올림하세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "한 차례, 라운드 (명사)",
        "example": "She reached the final round of the competition.",
        "exampleKo": "그녀는 대회의 결승 라운드에 진출했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "silent": {
    "meaning": "소리 없는, 말이 없는; 발음되지 않는 (silent letter)",
    "example": "The audience fell silent as the pianist began to play.",
    "exampleKo": "피아니스트가 연주를 시작하자 관객들이 조용해졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "발음되지 않는",
        "example": "The letter k in 'know' is silent.",
        "exampleKo": "know의 k는 발음하지 않아요.",
        "exampleReviewed": true
      }
    ]
  },
  "smooth": {
    "meaning": "매끄러운; 순조로운; 부드럽고 자연스러운",
    "example": "The stone felt smooth after years in the river.",
    "exampleKo": "그 돌은 오랫동안 강물에 닳아 표면이 매끄러웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "순조로운",
        "example": "We had a smooth flight with no delays.",
        "exampleKo": "지연 없이 순조롭게 비행했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "social": {
    "meaning": "사회의, 사회적인; 사교적인, 사람들과 교류하는",
    "example": "The club organizes social events for new students.",
    "exampleKo": "동아리는 신입생들이 서로 어울릴 수 있는 행사를 열어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회의, 사회적인",
        "example": "The class discussed several social issues.",
        "exampleKo": "수업에서 여러 사회 문제에 대해 토론했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "sorry": {
    "meaning": "미안한, 유감스러운 (sorry for/about; sorry to hear)",
    "example": "I'm sorry I forgot to bring your umbrella.",
    "exampleKo": "우산을 가져오는 걸 잊어서 미안해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유감을 나타내다 (sorry to hear)",
        "example": "I'm sorry to hear that you're leaving.",
        "exampleKo": "떠나신다니 아쉽네요.",
        "exampleReviewed": true
      }
    ]
  },
  "straight": {
    "meaning": "곧은, 직선의 (형용사); 똑바로, 곧장 (부사); 솔직한",
    "example": "Draw a straight line under the title.",
    "exampleKo": "제목 아래에 직선을 그으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "곧장, 똑바로 (부사)",
        "example": "Go straight until you reach the station.",
        "exampleKo": "역에 도착할 때까지 쭉 직진하세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "솔직한",
        "example": "Please give me a straight answer.",
        "exampleKo": "솔직하게 답해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "sure": {
    "meaning": "확신하는, 확실한 (sure of/about/that); 반드시 ~하다 (be sure to)",
    "example": "Are you sure you locked the front door?",
    "exampleKo": "현관문을 잠근 게 확실해요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반드시 ~하도록 하다 (make sure)",
        "example": "Make sure you turn off the lights before leaving.",
        "exampleKo": "나가기 전에 반드시 불을 끄세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "확신하는",
        "example": "I'm not sure about the exact date.",
        "exampleKo": "정확한 날짜는 확실히 모르겠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tiny": {
    "meaning": "아주 작은, 극히 작은",
    "example": "A tiny spider was hiding behind the picture frame.",
    "exampleKo": "아주 작은 거미 한 마리가 액자 뒤에 숨어 있었어요.",
    "exampleReviewed": true
  },
  "upset": {
    "meaning": "속상한, 마음이 상한 (형용사); 속상하게 하다, 뒤엎다 (동사)",
    "example": "Mina was upset when her best friend forgot her birthday.",
    "exampleKo": "미나는 가장 친한 친구가 자신의 생일을 잊어서 속상했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "속상하게 하다 (동사)",
        "example": "The bad news upset everyone.",
        "exampleKo": "그 나쁜 소식은 모두를 속상하게 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "wet": {
    "meaning": "젖은, 축축한; 비가 많이 오는 (형용사); 적시다 (동사)",
    "example": "Hang your wet jacket by the door to dry.",
    "exampleKo": "젖은 재킷을 말리려면 문 옆에 걸어 두세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비가 많이 오는",
        "example": "We had a wet summer last year.",
        "exampleKo": "작년 여름에는 비가 많이 왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "wise": {
    "meaning": "현명한, 지혜로운; 분별 있는",
    "example": "It was wise to check the weather before hiking.",
    "exampleKo": "등산하기 전에 날씨를 확인한 것은 현명한 선택이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현명한 판단",
        "example": "It was a wise decision to save money for emergencies.",
        "exampleKo": "긴급 상황에 대비해 돈을 저축한 것은 현명한 결정이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "yellow": {
    "meaning": "노란색의 (형용사); 노란색 (명사)",
    "example": "The yellow bus stops in front of our school.",
    "exampleKo": "노란 버스가 우리 학교 앞에 정차해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "노란색 (명사)",
        "example": "Yellow is my favorite color.",
        "exampleKo": "제가 가장 좋아하는 색은 노란색이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "curious": {
    "meaning": "궁금해하는, 호기심 많은 (curious about); 기이한, 특이한",
    "example": "The children were curious about how the robot moved.",
    "exampleKo": "아이들은 로봇이 어떻게 움직이는지 궁금해했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기이한, 특이한",
        "example": "We noticed a curious pattern in the data.",
        "exampleKo": "데이터에서 특이한 패턴을 발견했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "foreign": {
    "meaning": "외국의, 외국에서 온; 낯선 (foreign to)",
    "example": "Learning a foreign language takes practice and patience.",
    "exampleKo": "외국어를 배우려면 연습과 인내심이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "낯선, 익숙하지 않은 (foreign to)",
        "example": "The concept was completely foreign to me.",
        "exampleKo": "그 개념은 제게 완전히 낯설었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "pleasant": {
    "meaning": "기분 좋은, 즐거운; 상냥한",
    "example": "We had a pleasant walk along the river after dinner.",
    "exampleKo": "우리는 저녁 식사 후 강변을 기분 좋게 산책했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상냥한",
        "example": "The receptionist was pleasant and polite.",
        "exampleKo": "접수 직원은 상냥하고 예의 바랐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "strange": {
    "meaning": "이상한, 기이한; 낯선, 익숙하지 않은",
    "example": "I heard a strange noise coming from the kitchen.",
    "exampleKo": "부엌에서 이상한 소리가 들렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "낯선, 익숙하지 않은",
        "example": "We arrived in a strange city late at night.",
        "exampleKo": "밤늦게 낯선 도시에 도착했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "shy": {
    "meaning": "수줍은, 부끄러움을 많이 타는; ~을 꺼리는",
    "example": "He was too shy to introduce himself to the class.",
    "exampleKo": "그는 너무 수줍어서 반 친구들 앞에서 자기소개를 하지 못했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기를 수줍어하는",
        "example": "She's shy about singing in front of others.",
        "exampleKo": "그녀는 다른 사람들 앞에서 노래하는 것을 쑥스러워해요.",
        "exampleReviewed": true
      }
    ]
  },
  "wild": {
    "meaning": "야생의; 통제되지 않는, 거친; 터무니없는",
    "example": "We saw wild deer near the forest at dawn.",
    "exampleKo": "우리는 새벽에 숲 근처에서 야생 사슴을 봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "거친, 통제되지 않는",
        "example": "Wild waves crashed against the rocks.",
        "exampleKo": "거센 파도가 바위에 부딪쳤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "minor": {
    "meaning": "작은, 경미한, 중요도가 낮은 (형용사); 미성년자, 부전공 (명사)",
    "example": "The bicycle suffered only minor damage when it fell over.",
    "exampleKo": "자전거가 넘어졌지만 조금밖에 파손되지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "미성년자 (명사)",
        "example": "Minors must be accompanied by an adult.",
        "exampleKo": "미성년자는 성인과 동행해야 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "부전공 (명사)",
        "example": "She has a minor in history.",
        "exampleKo": "그녀는 역사를 부전공했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accessible": {
    "meaning": "접근하거나 이용하기 쉬운; 이해하기 쉬운; 장애인도 이용할 수 있는 (accessible to)",
    "example": "The museum is accessible by subway and bus.",
    "exampleKo": "그 박물관은 지하철과 버스로 쉽게 갈 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "장애인도 이용할 수 있는",
        "example": "The building is accessible to wheelchair users.",
        "exampleKo": "그 건물은 휠체어 이용자도 접근할 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "이해하기 쉬운",
        "example": "The author makes science accessible to young readers.",
        "exampleKo": "그 작가는 어린 독자들도 과학을 쉽게 이해하도록 설명해요.",
        "exampleReviewed": true
      }
    ]
  },
  "accidental": {
    "meaning": "우연한, 의도하지 않은, 실수로 일어난",
    "example": "The damage was accidental, not intentional.",
    "exampleKo": "그 손상은 고의가 아니라 실수로 생긴 것이었어요.",
    "exampleReviewed": true
  },
  "amused": {
    "meaning": "재미있어하는, 즐거워하는 (amused by/at; amusing은 재미를 주는)",
    "example": "The students were amused by the teacher's funny story.",
    "exampleKo": "학생들은 선생님의 웃긴 이야기를 듣고 재미있어했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 재미있어하는 (amused by)",
        "example": "I was amused by the cat's reaction.",
        "exampleKo": "고양이의 반응이 재미있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "anxious": {
    "meaning": "불안한, 걱정하는 (anxious about); 간절히 바라는 (anxious to do)",
    "example": "I felt anxious while waiting for my exam results.",
    "exampleKo": "시험 결과를 기다리는 동안 불안했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "간절히 바라는 (anxious to do)",
        "example": "We're anxious to hear the results.",
        "exampleKo": "우리는 결과를 빨리 듣고 싶어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ashamed": {
    "meaning": "부끄러워하는, 수치심을 느끼는 (주로 보어; ashamed of + 명사/동명사)",
    "example": "He felt ashamed of lying to his friend.",
    "exampleKo": "그는 친구에게 거짓말한 것을 부끄러워했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~한 것이 부끄럽다",
        "example": "There's no need to be ashamed of asking for help.",
        "exampleKo": "도움을 요청하는 것을 부끄러워할 필요는 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "athletic": {
    "meaning": "운동을 잘하는, 운동에 적합한 체격의; 운동 경기의",
    "example": "My athletic cousin enjoys running and playing basketball.",
    "exampleKo": "운동을 잘하는 사촌은 달리기와 농구를 즐겨요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "운동 경기의",
        "example": "The school is building a new athletic field.",
        "exampleKo": "학교는 새 운동장을 건설하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "attractive": {
    "meaning": "매력적인, 보기 좋은; 마음을 끄는",
    "example": "The café has an attractive garden full of flowers.",
    "exampleKo": "그 카페에는 꽃이 가득한 아름다운 정원이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "마음을 끄는, 솔깃한",
        "example": "The company made her an attractive job offer.",
        "exampleKo": "그 회사는 그녀에게 매력적인 채용 제안을 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "awkward": {
    "meaning": "어색한, 난처한; 다루기 불편한, 서투른",
    "example": "There was an awkward silence when nobody laughed at my joke.",
    "exampleKo": "제 농담에 아무도 웃지 않자 어색한 침묵이 흘렀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다루기 불편한",
        "example": "The box was awkward to carry because of its shape.",
        "exampleKo": "상자 모양 때문에 들고 나르기가 불편했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "brief": {
    "meaning": "짧은, 간단한 (형용사); 개요, 지시 사항 (명사); 사전 설명하다 (동사)",
    "example": "The manager gave us a brief update before the meeting.",
    "exampleKo": "관리자는 회의 전에 간단히 진행 상황을 알려 줬어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사전 설명하다 (동사)",
        "example": "The manager briefed us on the new project.",
        "exampleKo": "관리자는 새 프로젝트에 대해 사전 설명을 해 주었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "carefree": {
    "meaning": "걱정 없는, 근심 없이 지내는",
    "example": "On vacation, we spent a carefree afternoon at the beach.",
    "exampleKo": "휴가 중에 해변에서 아무 걱정 없이 오후를 보냈어요.",
    "exampleReviewed": true
  },
  "casual": {
    "meaning": "격식을 차리지 않는, 편안한; 가벼운, 무심한",
    "example": "The invitation says we can wear casual clothes.",
    "exampleKo": "초대장에는 격식을 차리지 않고 편하게 입어도 된다고 적혀 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가벼운, 격식 없는",
        "example": "We had a casual conversation over coffee.",
        "exampleKo": "커피를 마시며 가볍게 대화를 나눴어요.",
        "exampleReviewed": true
      }
    ]
  },
  "challenging": {
    "meaning": "어렵지만 능력이나 노력을 시험하는, 도전할 만한",
    "example": "The final math problem was challenging but interesting.",
    "exampleKo": "마지막 수학 문제는 풀기 어려웠지만 흥미로웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "노력과 능력을 요구하는",
        "example": "Learning a new language can be challenging but rewarding.",
        "exampleKo": "새 언어를 배우는 일은 어렵지만 보람 있을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "charming": {
    "meaning": "매력적인, 마음을 사로잡는",
    "example": "We stayed in a charming little village near the sea.",
    "exampleKo": "우리는 바다 근처의 매력적인 작은 마을에 머물렀어요.",
    "exampleReviewed": true
  },
  "complicated": {
    "meaning": "복잡한, 이해하거나 해결하기 어려운",
    "example": "The instructions were so complicated that I asked for help.",
    "exampleKo": "설명이 너무 복잡해서 도움을 요청했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "해결하기 복잡한",
        "example": "It's a complicated problem with no easy solution.",
        "exampleKo": "쉽게 해결할 방법이 없는 복잡한 문제예요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit39Middle, item.word)) return;
    const p = audit39Middle[item.word];
    if (p.meaning) item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit40Middle = {
  "considerate": {
    "meaning": "사려 깊은, 남을 배려하는 (considerate of)",
    "example": "It was considerate of you to save me a seat.",
    "exampleKo": "나를 위해 자리를 맡아 주다니 정말 배려심이 깊네요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 배려하는 (considerate of)",
        "example": "Please be considerate of other passengers.",
        "exampleKo": "다른 승객들을 배려해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "cooperative": {
    "meaning": "협조적인, 기꺼이 협력하는; 공동의",
    "example": "The students were cooperative during the group project.",
    "exampleKo": "학생들은 조별 과제를 하는 동안 협조적인 태도를 보였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공동의, 협력에 의한",
        "example": "It took a cooperative effort to finish the project on time.",
        "exampleKo": "과제를 제시간에 끝내려면 모두의 협력이 필요했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "energetic": {
    "meaning": "활기찬, 에너지가 넘치는",
    "example": "Our puppy is most energetic early in the morning.",
    "exampleKo": "우리 강아지는 이른 아침에 가장 활기차요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "힘이 넘치는",
        "example": "She gave an energetic performance on stage.",
        "exampleKo": "그녀는 무대에서 활기찬 공연을 펼쳤어요.",
        "exampleReviewed": true
      }
    ]
  },
  "enthusiastic": {
    "meaning": "열정적인, 열의가 있는 (enthusiastic about)",
    "example": "The new students were enthusiastic about joining the club.",
    "exampleKo": "신입생들은 동아리에 들어가는 일에 큰 열의를 보였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 열의를 보이는",
        "example": "He's enthusiastic about learning to cook.",
        "exampleKo": "그는 요리를 배우는 데 열의를 보이고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "exact": {
    "meaning": "정확한, 꼭 맞는",
    "example": "Please tell me the exact time the train leaves.",
    "exampleKo": "기차가 출발하는 정확한 시간을 알려 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "바로 그, 정확히 그",
        "example": "That's the exact same bag I bought yesterday.",
        "exampleKo": "그건 내가 어제 산 것과 똑같은 가방이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "fascinating": {
    "meaning": "매우 흥미로운, 매혹적인",
    "example": "I watched a fascinating documentary about deep-sea animals.",
    "exampleKo": "심해 동물에 관한 매우 흥미로운 다큐멘터리를 봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "매우 흥미를 끄는 (fascinated는 흥미를 느끼는)",
        "example": "I found her explanation of the stars fascinating.",
        "exampleKo": "별에 관한 그녀의 설명이 정말 흥미로웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "flexible": {
    "meaning": "융통성 있는, 조정 가능한; 잘 휘어지는",
    "example": "My work schedule is flexible, so we can meet in the afternoon.",
    "exampleKo": "근무 일정을 조정할 수 있어서 오후에 만날 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잘 휘어지는, 유연한",
        "example": "This hose is flexible enough to bend around the corner.",
        "exampleKo": "이 호스는 모퉁이를 돌아갈 만큼 잘 휘어져요.",
        "exampleReviewed": true
      }
    ]
  },
  "fortunate": {
    "meaning": "운이 좋은, 다행인 (fortunate to do/that)",
    "example": "We were fortunate to catch the last bus home.",
    "exampleKo": "운 좋게 집으로 가는 막차를 탔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~해서 다행인 (fortunate that)",
        "example": "We were fortunate that nobody was injured.",
        "exampleKo": "아무도 다치지 않아서 다행이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "frustrated": {
    "meaning": "답답해하는, 좌절감을 느끼는 (frustrated with/at)",
    "example": "She felt frustrated because the app kept crashing.",
    "exampleKo": "앱이 계속 오류로 종료돼서 그녀는 답답했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 답답함을 느끼는",
        "example": "I'm frustrated with how slowly the repairs are going.",
        "exampleKo": "수리가 너무 느리게 진행돼서 답답해요.",
        "exampleReviewed": true
      }
    ]
  },
  "graceful": {
    "meaning": "우아한, 동작이 부드럽고 아름다운",
    "example": "The dancer made a graceful turn on stage.",
    "exampleKo": "무용수는 무대에서 우아하게 몸을 돌렸어요.",
    "exampleReviewed": true
  },
  "hopeful": {
    "meaning": "희망을 품은, 기대하는; 희망을 주는",
    "example": "I'm hopeful that my ankle will heal before the race.",
    "exampleKo": "경기 전에 발목이 나을 거라는 희망을 품고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "희망을 주는, 긍정적인",
        "example": "There are some hopeful signs of recovery.",
        "exampleKo": "회복을 기대하게 하는 징후가 몇 가지 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "imaginative": {
    "meaning": "상상력이 풍부한, 창의적인",
    "example": "Her imaginative stories always surprise the class.",
    "exampleKo": "그녀의 상상력이 풍부한 이야기는 늘 반 친구들을 놀라게 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독창적인",
        "example": "They came up with an imaginative solution to the problem.",
        "exampleKo": "그들은 문제를 해결할 창의적인 방법을 생각해 냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "impressive": {
    "meaning": "인상적인, 감탄할 만한",
    "example": "Your improvement in pronunciation is impressive.",
    "exampleKo": "발음 실력이 눈에 띄게 좋아졌네요. 정말 인상적이에요.",
    "exampleReviewed": true
  },
  "inexpensive": {
    "meaning": "값이 비싸지 않은, 저렴한",
    "example": "We found an inexpensive restaurant near the station.",
    "exampleKo": "역 근처에서 가격이 저렴한 식당을 찾았어요.",
    "exampleReviewed": true
  },
  "invisible": {
    "meaning": "눈에 보이지 않는 (invisible to)",
    "example": "The marks are almost invisible under this light.",
    "exampleKo": "이 조명 아래에서는 자국이 거의 보이지 않아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 눈에 보이지 않는",
        "example": "These tiny organisms are invisible to the naked eye.",
        "exampleKo": "이 작은 생물들은 맨눈으로는 볼 수 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "memorable": {
    "meaning": "기억에 남는, 인상 깊은",
    "example": "Our first camping trip was a memorable experience.",
    "exampleKo": "첫 캠핑 여행은 기억에 남는 경험이었어요.",
    "exampleReviewed": true
  },
  "mysterious": {
    "meaning": "신비로운, 수수께끼 같은; 설명하기 어려운",
    "example": "A mysterious letter arrived without a sender's name.",
    "exampleKo": "보낸 사람 이름이 없는 수수께끼 같은 편지가 도착했어요.",
    "exampleReviewed": true
  },
  "neat": {
    "meaning": "깔끔한, 단정한; 멋진 (비격식)",
    "example": "Please keep your desk neat so you can find your books.",
    "exampleKo": "책을 쉽게 찾을 수 있도록 책상을 깔끔하게 정리하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "멋진, 근사한 (비격식)",
        "example": "That's a neat trick for remembering new words.",
        "exampleKo": "새 단어를 기억하는 데 정말 좋은 방법이네요.",
        "exampleReviewed": true
      }
    ]
  },
  "negative": {
    "meaning": "부정적인; 음수의; 음성의 (검사 결과)",
    "example": "Try not to let one negative comment ruin your day.",
    "exampleKo": "부정적인 댓글 하나 때문에 하루를 망치지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "음성인 (검사 결과)",
        "example": "The test result was negative.",
        "exampleKo": "검사 결과는 음성이었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "0보다 작은, 음수의",
        "example": "The temperature fell to negative five degrees Celsius.",
        "exampleKo": "기온이 영하 5도까지 떨어졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "optimistic": {
    "meaning": "낙관적인, 좋은 결과를 기대하는 (optimistic about)",
    "example": "Despite the delay, the team remained optimistic.",
    "exampleKo": "일정이 지연됐지만 팀은 여전히 낙관적이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 낙관하는",
        "example": "I'm optimistic about our chances of success.",
        "exampleKo": "저는 우리가 성공할 가능성을 낙관적으로 보고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "powerful": {
    "meaning": "힘이 센, 강력한; 영향력이 큰",
    "example": "The storm brought powerful winds to the coast.",
    "exampleKo": "폭풍이 해안 지역에 강한 바람을 몰고 왔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영향력이 큰, 강렬한",
        "example": "The film delivers a powerful message about friendship.",
        "exampleKo": "그 영화는 우정에 관한 강렬한 메시지를 전달해요.",
        "exampleReviewed": true
      }
    ]
  },
  "precious": {
    "meaning": "소중한, 귀중한; 값진 (보석 등)",
    "example": "This photo is precious because it's the last one with my grandmother.",
    "exampleKo": "이 사진은 할머니와 함께 찍은 마지막 사진이라 소중해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "귀중한, 값비싼",
        "example": "The museum displays precious stones from around the world.",
        "exampleKo": "박물관은 세계 각지의 귀한 보석들을 전시해요.",
        "exampleReviewed": true
      }
    ]
  },
  "reasonable": {
    "meaning": "합리적인, 타당한; 가격이 적당한",
    "example": "The repair shop offered a reasonable price.",
    "exampleKo": "수리점에서 적당한 가격을 제시했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "타당한, 무리하지 않은",
        "example": "That's a reasonable request.",
        "exampleKo": "그건 충분히 타당한 요청이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "respectful": {
    "meaning": "존중하는, 예의 바른 (respectful of/toward)",
    "example": "Please be respectful when someone else is speaking.",
    "exampleKo": "다른 사람이 말할 때는 예의를 지켜 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 존중하는",
        "example": "We should be respectful of other people's beliefs.",
        "exampleKo": "우리는 다른 사람들의 신념을 존중해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "romantic": {
    "meaning": "낭만적인; 연애의, 사랑에 관한",
    "example": "They planned a romantic dinner by the lake.",
    "exampleKo": "그들은 호숫가에서 낭만적인 저녁 식사를 계획했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연애의, 사랑에 관한",
        "example": "They have a romantic relationship.",
        "exampleKo": "두 사람은 연인 관계예요.",
        "exampleReviewed": true
      }
    ]
  },
  "skillful": {
    "meaning": "능숙한, 숙련된 (미국식 skillful, 영국식 skilful)",
    "example": "The skillful carpenter fixed the broken chair in minutes.",
    "exampleKo": "능숙한 목수가 몇 분 만에 부서진 의자를 고쳤어요.",
    "exampleReviewed": true
  },
  "thoughtful": {
    "meaning": "사려 깊은, 세심한; 생각에 잠긴",
    "example": "That was a thoughtful gift. You remembered my favorite book.",
    "exampleKo": "제가 가장 좋아하는 책을 기억해 주셨네요. 정말 세심한 선물이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생각에 잠긴",
        "example": "He looked thoughtful for a moment before answering.",
        "exampleKo": "그는 대답하기 전에 잠시 생각에 잠긴 듯했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tight": {
    "meaning": "꽉 끼는, 단단히 조여진; 빠듯한",
    "example": "These shoes are too tight around my toes.",
    "exampleKo": "이 신발은 발가락 부분이 너무 꽉 끼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "빠듯한 (시간·예산)",
        "example": "We're working on a tight budget.",
        "exampleKo": "우리는 빠듯한 예산으로 일하고 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "단단히 닫힌, 꽉 조여진",
        "example": "Make sure the lid is tight before you shake the bottle.",
        "exampleKo": "병을 흔들기 전에 뚜껑이 꽉 닫혀 있는지 확인하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "uncomfortable": {
    "meaning": "몸이 불편한; 마음이 불편한, 어색한",
    "example": "The chair was uncomfortable during the long lecture.",
    "exampleKo": "긴 강의 동안 의자가 불편했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "마음이 불편한 (uncomfortable with/about)",
        "example": "I felt uncomfortable with the personal questions.",
        "exampleKo": "개인적인 질문들이 불편하게 느껴졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "unforgettable": {
    "meaning": "잊을 수 없는, 오래 기억에 남는",
    "example": "Seeing the northern lights was an unforgettable moment.",
    "exampleKo": "오로라를 본 것은 잊을 수 없는 순간이었어요.",
    "exampleReviewed": true
  },
  "ancient": {
    "meaning": "고대의; 아주 오래된",
    "example": "We visited the ruins of an ancient temple.",
    "exampleKo": "우리는 고대 사원의 유적을 방문했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아주 오래된 (비격식·과장)",
        "example": "My laptop is ancient, but it still works.",
        "exampleKo": "내 노트북은 아주 오래됐지만 아직 작동해요.",
        "exampleReviewed": true
      }
    ]
  },
  "annual": {
    "meaning": "매년 열리는, 연례의; 1년간의",
    "example": "The school holds an annual science fair in October.",
    "exampleKo": "학교는 매년 10월에 과학 전시회를 열어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연간의",
        "example": "My annual income increased last year.",
        "exampleKo": "지난해 제 연간 소득이 늘었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "available": {
    "meaning": "이용할 수 있는, 구할 수 있는; 시간이 되는",
    "example": "Is this meeting room available after three o'clock?",
    "exampleKo": "이 회의실은 세 시 이후에 사용할 수 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시간이 되는",
        "example": "Are you available for a call this afternoon?",
        "exampleKo": "오늘 오후에 통화할 시간 되세요?",
        "exampleReviewed": true
      },
      {
        "meaning": "구할 수 있는, 구매 가능한",
        "example": "This jacket is available in three colors.",
        "exampleKo": "이 재킷은 세 가지 색상으로 나와요.",
        "exampleReviewed": true
      }
    ]
  },
  "convenient": {
    "meaning": "편리한, 이용하기 좋은 (convenient for)",
    "example": "Online check-in is convenient when you're in a hurry.",
    "exampleKo": "시간이 촉박할 때 온라인 체크인은 편리해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시간이나 장소가 편한",
        "example": "Would Friday afternoon be convenient for you?",
        "exampleKo": "금요일 오후가 편하신가요?",
        "exampleReviewed": true
      }
    ]
  },
  "daily": {
    "meaning": "매일의, 일상적인; 매일 (부사)",
    "example": "A short daily walk can help clear your mind.",
    "exampleKo": "매일 잠깐 산책하면 머리를 맑게 하는 데 도움이 될 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "매일 (부사)",
        "example": "The store is open daily from nine to six.",
        "exampleKo": "그 가게는 매일 9시부터 6시까지 문을 열어요.",
        "exampleReviewed": true
      }
    ]
  },
  "expensive": {
    "meaning": "값이 비싼, 비용이 많이 드는",
    "example": "That coat looks nice, but it's too expensive for me.",
    "exampleKo": "그 코트는 멋지지만 내게는 너무 비싸요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비용이 많이 드는",
        "example": "Repairing the roof could be expensive.",
        "exampleKo": "지붕을 수리하는 데 돈이 많이 들 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "familiar": {
    "meaning": "익숙한, 친숙한 (familiar with: ~을 잘 아는; familiar to: ~에게 익숙한)",
    "example": "Her voice sounded familiar, but I couldn't remember her name.",
    "exampleKo": "그녀의 목소리는 익숙했지만 이름이 기억나지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 잘 아는 (familiar with)",
        "example": "Are you familiar with this software?",
        "exampleKo": "이 소프트웨어를 잘 아시나요?",
        "exampleReviewed": true
      },
      {
        "meaning": "~에게 익숙한 (familiar to)",
        "example": "This song is familiar to many people.",
        "exampleKo": "이 노래는 많은 사람에게 익숙해요.",
        "exampleReviewed": true
      }
    ]
  },
  "international": {
    "meaning": "국제적인, 여러 국가가 관련된",
    "example": "Students from ten countries joined the international event.",
    "exampleKo": "열 개 나라에서 온 학생들이 국제 행사에 참가했어요.",
    "exampleReviewed": true
  },
  "lucky": {
    "meaning": "운이 좋은, 다행인; 행운을 가져다주는",
    "example": "We were lucky to find two empty seats on the train.",
    "exampleKo": "운 좋게 기차에서 빈자리 두 개를 찾았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "행운을 가져다준다고 여겨지는",
        "example": "This is my lucky charm.",
        "exampleKo": "이건 제 행운의 부적이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "peaceful": {
    "meaning": "평화로운, 조용하고 평온한; 비폭력적인",
    "example": "The park is peaceful before the crowds arrive.",
    "exampleKo": "사람들이 몰려오기 전에는 공원이 평화로워요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평화적인, 비폭력적인",
        "example": "The protest remained peaceful throughout the day.",
        "exampleKo": "시위는 하루 종일 평화적으로 진행됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "regular": {
    "meaning": "규칙적인, 정기적인; 평소의, 일반적인",
    "example": "Regular exercise helps me sleep better at night.",
    "exampleKo": "규칙적인 운동은 밤에 숙면하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평소의, 보통의",
        "example": "I'll have a regular coffee, please.",
        "exampleKo": "일반 커피 한 잔 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "단골의, 정기적으로 오는",
        "example": "She's a regular customer at this café.",
        "exampleKo": "그녀는 이 카페의 단골손님이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "adorable": {
    "meaning": "사랑스러운, 매우 귀여운",
    "example": "The kitten looked adorable sleeping in the basket.",
    "exampleKo": "바구니 안에서 자는 새끼 고양이가 정말 사랑스러워 보였어요.",
    "exampleReviewed": true
  },
  "allergic": {
    "meaning": "알레르기가 있는 (be allergic to)",
    "example": "My brother is allergic to peanuts, so please check the ingredients.",
    "exampleKo": "제 남동생은 땅콩 알레르기가 있으니 원재료를 확인해 주세요.",
    "exampleReviewed": true
  },
  "blank": {
    "meaning": "비어 있는, 아무것도 적혀 있지 않은; 멍한",
    "example": "Leave this box blank if you don't have a phone number.",
    "exampleKo": "전화번호가 없으면 이 칸을 비워 두세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "멍한, 무표정한",
        "example": "She gave me a blank look when I asked the question.",
        "exampleKo": "내가 질문하자 그녀는 멍한 표정으로 나를 바라봤어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "빈칸 (명사)",
        "example": "Fill in the blanks with the correct words.",
        "exampleKo": "빈칸에 알맞은 단어를 채우세요.",
        "exampleReviewed": true
      }
    ]
  },
  "blurry": {
    "meaning": "흐릿한, 초점이 맞지 않는",
    "example": "The photo is blurry because my hand moved.",
    "exampleKo": "손이 움직여서 사진이 흐릿하게 나왔어요.",
    "exampleReviewed": true
  },
  "bulky": {
    "meaning": "부피가 큰, 크고 다루기 불편한",
    "example": "This bulky suitcase won't fit in the overhead compartment.",
    "exampleKo": "이 부피가 큰 여행 가방은 머리 위 짐칸에 들어가지 않아요.",
    "exampleReviewed": true
  },
  "central": {
    "meaning": "중심에 있는, 중앙의; 핵심적인",
    "example": "The library is in a central location near the bus terminal.",
    "exampleKo": "도서관은 버스 터미널 근처의 중심지에 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "핵심적인, 가장 중요한",
        "example": "Trust is central to a good relationship.",
        "exampleKo": "신뢰는 좋은 관계의 핵심이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "classic": {
    "meaning": "고전적인, 오랫동안 인정받는; 전형적인; 고전 명작 (명사)",
    "example": "My father still enjoys classic movies from the 1960s.",
    "exampleKo": "아버지는 아직도 1960년대 고전 영화를 즐겨 보세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전형적인, 대표적인",
        "example": "That's a classic example of poor communication.",
        "exampleKo": "그건 의사소통이 원활하지 않은 전형적인 사례예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "고전 명작 (명사)",
        "example": "This novel is considered a classic.",
        "exampleKo": "이 소설은 고전 명작으로 여겨져요.",
        "exampleReviewed": true
      }
    ]
  },
  "dizzy": {
    "meaning": "어지러운, 현기증이 나는",
    "example": "I felt dizzy after spinning around too many times.",
    "exampleKo": "너무 많이 빙빙 돈 뒤에 어지러웠어요.",
    "exampleReviewed": true
  },
  "eager": {
    "meaning": "간절히 원하는, 몹시 ~하고 싶어 하는 (eager to do/for)",
    "example": "The children were eager to open their presents.",
    "exampleKo": "아이들은 선물을 빨리 열어 보고 싶어 안달이 났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 간절히 원하는 (eager for)",
        "example": "The team is eager for another chance to compete.",
        "exampleKo": "팀은 다시 경기에 나설 기회를 간절히 원해요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit40Middle, item.word)) return;
    const p = audit40Middle[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit41Middle = {
  "elderly": {
    "meaning": "나이가 지긋한, 연세가 많은 (older person도 흔함)",
    "example": "The bus driver waited until the elderly passenger sat down.",
    "exampleKo": "버스 기사는 나이가 지긋한 승객이 앉을 때까지 기다렸어요.",
    "exampleReviewed": true
  },
  "equal": {
    "meaning": "동등한, 같은 양·크기의 (equal to); 평등한",
    "example": "All team members should have an equal chance to speak.",
    "exampleKo": "모든 팀원에게 발언할 기회가 똑같이 주어져야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 같은 양·수치의 (equal to)",
        "example": "Ten millimeters is equal to one centimeter.",
        "exampleKo": "10밀리미터는 1센티미터와 같아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "평등한",
        "example": "Everyone deserves equal treatment.",
        "exampleKo": "모든 사람은 평등한 대우를 받을 자격이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "extra": {
    "meaning": "여분의, 추가의; 추가로 (부사)",
    "example": "I packed an extra pair of socks for the hike.",
    "exampleKo": "등산을 위해 양말 한 켤레를 여분으로 챙겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "추가로 (부사)",
        "example": "You have to pay extra for delivery.",
        "exampleKo": "배송비를 추가로 내야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "fancy": {
    "meaning": "화려한, 고급스러운; 정교한",
    "example": "She wore a fancy dress to the award ceremony.",
    "exampleKo": "그녀는 시상식에 화려한 드레스를 입고 갔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고급스러운",
        "example": "We had dinner at a fancy restaurant.",
        "exampleKo": "우리는 고급 레스토랑에서 저녁을 먹었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fierce": {
    "meaning": "사나운, 맹렬한; 치열한",
    "example": "A fierce dog barked at us from behind the fence.",
    "exampleKo": "사나운 개가 울타리 뒤에서 우리를 향해 짖었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "치열한",
        "example": "There is fierce competition for the job.",
        "exampleKo": "그 일자리를 놓고 경쟁이 치열해요.",
        "exampleReviewed": true
      }
    ]
  },
  "fashionable": {
    "meaning": "유행하는, 세련된",
    "example": "That style of jacket is fashionable this season.",
    "exampleKo": "그런 스타일의 재킷은 이번 시즌에 유행해요.",
    "exampleReviewed": true
  },
  "fuzzy": {
    "meaning": "보송보송한, 솜털이 있는; 흐릿한, 불분명한",
    "example": "My new blanket feels fuzzy and warm.",
    "exampleKo": "새 담요는 보송보송하고 따뜻해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "흐릿한, 불분명한",
        "example": "My memory of that day is a little fuzzy.",
        "exampleKo": "그날의 기억이 조금 흐릿해요.",
        "exampleReviewed": true
      }
    ]
  },
  "guilty": {
    "meaning": "죄책감을 느끼는 (guilty about/for); 유죄인 (guilty of)",
    "example": "I felt guilty for forgetting to feed the fish.",
    "exampleKo": "물고기에게 먹이를 주는 걸 잊어서 죄책감이 들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유죄인 (guilty of)",
        "example": "He was found guilty of theft.",
        "exampleKo": "그는 절도죄로 유죄 판결을 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "innocent": {
    "meaning": "죄가 없는, 무죄인 (innocent of); 순진한, 악의 없는",
    "example": "The evidence showed that the accused man was innocent.",
    "exampleKo": "증거를 통해 기소된 남자가 무죄라는 사실이 드러났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "악의 없는",
        "example": "It was an innocent mistake.",
        "exampleKo": "그건 악의 없는 실수였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "obvious": {
    "meaning": "명백한, 쉽게 알 수 있는 (obvious to)",
    "example": "It was obvious that the dog wanted to go outside.",
    "exampleKo": "개가 밖에 나가고 싶어 한다는 것은 분명했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 명백한",
        "example": "The answer was obvious to everyone but me.",
        "exampleKo": "나만 빼고 모두에게 답이 분명했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "perfect": {
    "meaning": "완벽한, 흠이 없는; 딱 알맞은",
    "example": "This table is the perfect size for our small kitchen.",
    "exampleKo": "이 식탁은 우리 작은 부엌에 딱 맞는 크기예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "딱 알맞은 (perfect for)",
        "example": "This bag is perfect for a weekend trip.",
        "exampleKo": "이 가방은 주말 여행에 딱 좋아요.",
        "exampleReviewed": true
      }
    ]
  },
  "plain": {
    "meaning": "무늬 없는, 수수한; 꾸밈없는, 명백한",
    "example": "He prefers plain white shirts without patterns.",
    "exampleKo": "그는 무늬 없는 흰 셔츠를 더 좋아해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꾸밈없는, 알기 쉬운",
        "example": "Please explain it in plain English.",
        "exampleKo": "쉬운 영어로 설명해 주세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "아무것도 첨가하지 않은",
        "example": "I prefer plain yogurt to sweetened yogurt.",
        "exampleKo": "저는 단맛을 첨가한 요구르트보다 플레인 요구르트를 좋아해요.",
        "exampleReviewed": true
      }
    ]
  },
  "rare": {
    "meaning": "드문, 희귀한; (고기가) 거의 익지 않은",
    "example": "It's rare to see snow in this town in April.",
    "exampleKo": "이 마을에서 4월에 눈을 보는 일은 드물어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "희귀한",
        "example": "This is a rare species of bird.",
        "exampleKo": "이것은 희귀한 새의 한 종이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "거의 익히지 않은 (고기)",
        "example": "He ordered his steak rare.",
        "exampleKo": "그는 스테이크를 레어로 주문했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "selfish": {
    "meaning": "이기적인, 자기 이익만 생각하는",
    "example": "It was selfish to eat the whole cake without sharing.",
    "exampleKo": "나눠 주지 않고 케이크를 혼자 다 먹은 건 이기적인 행동이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이기적으로 행동하는 (selfish of)",
        "example": "It was selfish of me not to think about your feelings.",
        "exampleKo": "네 감정을 생각하지 않은 건 내 이기적인 행동이었어.",
        "exampleReviewed": true
      }
    ]
  },
  "sensible": {
    "meaning": "분별 있는, 합리적인, 현명한 (sensitive와 구별)",
    "example": "Wearing a helmet is a sensible choice when cycling.",
    "exampleKo": "자전거를 탈 때 헬멧을 쓰는 것은 현명한 선택이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현명한, 현실적인",
        "example": "Let's find a sensible way to solve this problem.",
        "exampleKo": "이 문제를 해결할 합리적인 방법을 찾아봐요.",
        "exampleReviewed": true
      }
    ]
  },
  "sharp": {
    "meaning": "날카로운; 급격한; 예리한; 정각에 (부사)",
    "example": "Be careful: this knife has a very sharp blade.",
    "exampleKo": "조심하세요. 이 칼날은 매우 날카로워요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "급격한",
        "example": "There was a sharp rise in prices.",
        "exampleKo": "물가가 급격히 올랐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "정각에 (부사)",
        "example": "The meeting starts at nine sharp.",
        "exampleKo": "회의는 정확히 9시에 시작해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "예리한",
        "example": "She has a sharp eye for detail.",
        "exampleKo": "그녀는 세부 사항을 잘 알아차리는 예리한 눈을 가졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "strict": {
    "meaning": "엄격한 (strict with 사람 / about 규칙·일)",
    "example": "Our teacher is strict about turning in homework on time.",
    "exampleKo": "우리 선생님은 숙제 제출 기한을 엄격하게 지키도록 하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 엄격한 (strict with)",
        "example": "My parents were strict with me when I was young.",
        "exampleKo": "어렸을 때 부모님은 저에게 엄격하셨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "various": {
    "meaning": "여러 가지의, 다양한",
    "example": "The market sells various kinds of fresh fruit.",
    "exampleKo": "그 시장에서는 다양한 종류의 신선한 과일을 팔아요.",
    "exampleReviewed": true
  },
  "acceptable": {
    "meaning": "받아들일 만한, 용인할 수 있는 (acceptable to)",
    "example": "A short delay is acceptable, but an hour is too long.",
    "exampleKo": "조금 늦는 건 받아들일 만하지만 한 시간은 너무 길어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 받아들일 만한",
        "example": "Is this arrangement acceptable to you?",
        "exampleKo": "이 조건을 받아들일 수 있으세요?",
        "exampleReviewed": true
      }
    ]
  },
  "cheap": {
    "meaning": "값이 싼, 저렴한; 질이 낮은 (문맥에 따라)",
    "example": "I bought a cheap umbrella, but it broke the next day.",
    "exampleKo": "싼 우산을 샀는데 다음 날 망가졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질이 낮아 보이는",
        "example": "The plastic handle feels cheap.",
        "exampleKo": "플라스틱 손잡이가 싸구려처럼 느껴져요.",
        "exampleReviewed": true
      }
    ]
  },
  "brilliant": {
    "meaning": "뛰어난, 훌륭한; 눈부시게 밝은",
    "example": "She had a brilliant idea for saving water at school.",
    "exampleKo": "그녀는 학교에서 물을 절약할 기발한 아이디어를 떠올렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "눈부시게 밝은",
        "example": "The sky was a brilliant blue.",
        "exampleKo": "하늘은 눈부시게 파랬어요.",
        "exampleReviewed": true
      }
    ]
  },
  "cautious": {
    "meaning": "조심스러운, 신중한 (cautious about)",
    "example": "Be cautious when crossing the road in heavy rain.",
    "exampleKo": "비가 많이 올 때 도로를 건널 때는 조심하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대해 신중한",
        "example": "Be cautious about sharing personal information online.",
        "exampleKo": "온라인에서 개인정보를 공유할 때 신중하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "exhausting": {
    "meaning": "몹시 지치게 하는 (exhausted는 지친 상태)",
    "example": "Moving all those boxes upstairs was exhausting.",
    "exampleKo": "그 상자들을 전부 위층으로 옮기는 일은 몹시 힘들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "몹시 지치게 하는",
        "example": "The long flight was exhausting.",
        "exampleKo": "긴 비행은 몹시 피곤했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fake": {
    "meaning": "가짜의, 모조의; 가짜로 꾸미다 (동사)",
    "example": "The shop was fined for selling fake designer bags.",
    "exampleKo": "그 가게는 가짜 명품 가방을 팔아 벌금을 물었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가짜로 꾸미다 (동사)",
        "example": "He faked a smile for the camera.",
        "exampleKo": "그는 카메라 앞에서 억지로 미소를 지었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "false": {
    "meaning": "사실이 아닌, 틀린; 인조의",
    "example": "The article contained false information about the event.",
    "exampleKo": "그 기사에는 그 사건에 관한 잘못된 정보가 담겨 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인조의",
        "example": "She wore false eyelashes for the performance.",
        "exampleKo": "그녀는 공연을 위해 인조 속눈썹을 붙였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "faithful": {
    "meaning": "충실한, 충성스러운 (faithful to); 원본에 충실한",
    "example": "The faithful dog waited by the door for its owner.",
    "exampleKo": "충직한 개는 문 옆에서 주인을 기다렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원본에 충실한",
        "example": "The film is faithful to the original novel.",
        "exampleKo": "그 영화는 원작 소설에 충실해요.",
        "exampleReviewed": true
      }
    ]
  },
  "fearless": {
    "meaning": "두려움 없는, 겁 없는",
    "example": "The fearless firefighter entered the burning building.",
    "exampleKo": "두려움을 모르는 소방관이 불타는 건물에 들어갔어요.",
    "exampleReviewed": true
  },
  "fertile": {
    "meaning": "비옥한; 번식 능력이 있는",
    "example": "Vegetables grow well in the fertile soil near the river.",
    "exampleKo": "강 근처의 비옥한 토양에서는 채소가 잘 자라요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수정된 (알)",
        "example": "The eggs are fertile and may hatch.",
        "exampleKo": "그 알들은 수정란이라 부화할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "harmless": {
    "meaning": "해가 없는, 무해한 (harmless to)",
    "example": "The spider looks scary, but it's harmless to people.",
    "exampleKo": "그 거미는 무섭게 생겼지만 사람에게 해가 없어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 해가 없는",
        "example": "The substance is harmless to plants.",
        "exampleKo": "그 물질은 식물에 해가 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "horizontal": {
    "meaning": "수평의, 가로 방향의 (vertical의 반대)",
    "example": "Draw a horizontal line across the middle of the page.",
    "exampleKo": "종이 가운데를 가로지르는 수평선을 그리세요.",
    "exampleReviewed": true
  },
  "humorous": {
    "meaning": "유머가 있는, 재미있는",
    "example": "His humorous speech made everyone laugh.",
    "exampleKo": "그의 재치 있는 연설에 모두가 웃었어요.",
    "exampleReviewed": true
  },
  "ideal": {
    "meaning": "이상적인, 아주 적합한 (ideal for); 이상 (명사)",
    "example": "A quiet room is ideal for recording clear audio.",
    "exampleKo": "조용한 방은 깨끗한 음성을 녹음하기에 이상적이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이상, 목표로 삼는 가치 (명사)",
        "example": "Equality is an ideal we should strive for.",
        "exampleKo": "평등은 우리가 추구해야 할 이상이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "immediate": {
    "meaning": "즉각적인, 지체 없는; 바로 인접한",
    "example": "The problem needs immediate attention.",
    "exampleKo": "그 문제는 즉시 조치해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "바로 인접한",
        "example": "There are no stores in the immediate area.",
        "exampleKo": "바로 근처에는 가게가 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "indoor": {
    "meaning": "실내의, 실내에서 하는 (주로 명사 앞; indoors는 부사)",
    "example": "The children played indoor games because it was raining.",
    "exampleKo": "비가 와서 아이들은 실내에서 게임을 했어요.",
    "exampleReviewed": true
  },
  "itchy": {
    "meaning": "가려운, 가려움을 느끼는",
    "example": "This sweater makes my neck itchy.",
    "exampleKo": "이 스웨터를 입으면 목이 가려워요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가려운",
        "example": "I have itchy eyes in the spring.",
        "exampleKo": "봄에는 눈이 가려워요.",
        "exampleReviewed": true
      }
    ]
  },
  "loose": {
    "meaning": "헐렁한, 느슨한; 고정되지 않은 (lose와 철자·발음 구별)",
    "example": "These pants are too loose around the waist.",
    "exampleKo": "이 바지는 허리 부분이 너무 헐렁해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "헐겁게 고정된",
        "example": "One of the screws is loose.",
        "exampleKo": "나사 하나가 풀려 있어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "중등" || !Object.prototype.hasOwnProperty.call(audit41Middle, item.word)) return;
    const p = audit41Middle[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit49High = {
  "ability": {
    "meaning": "능력, 역량 (ability to + 동사원형); 타고난 재능이나 습득한 능력",
    "example": "Her ability to explain complex ideas in simple terms makes her an effective teacher.",
    "exampleKo": "복잡한 개념을 쉽게 설명하는 능력 덕분에 그녀는 훌륭한 교사예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "능력의 한도 (to the best of one's ability)",
        "example": "I'll carry out my duties to the best of my ability.",
        "exampleKo": "제 능력이 닿는 한 맡은 일을 최선을 다해 수행하겠습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "advantage": {
    "meaning": "장점, 이점; 경쟁에서의 유리한 조건 (advantage over)",
    "example": "One advantage of taking the train is that you can read during the journey.",
    "exampleKo": "기차를 타는 장점 중 하나는 이동 중에 책을 읽을 수 있다는 점이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기회를 활용하다 (take advantage of)",
        "example": "We took advantage of the free training program.",
        "exampleKo": "우리는 무료 교육 프로그램을 활용했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~보다 유리한 점 (have an advantage over)",
        "example": "Experience gives her an advantage over other applicants.",
        "exampleKo": "경험 덕분에 그녀는 다른 지원자들보다 유리해요.",
        "exampleReviewed": true
      }
    ]
  },
  "attention": {
    "meaning": "주의, 관심, 집중 (불가산); 돌봄, 조치",
    "example": "The teacher asked the students to pay attention to the instructions.",
    "exampleKo": "선생님은 학생들에게 지시 사항에 주의를 기울이라고 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "즉각적인 조치가 필요하다 (require immediate attention)",
        "example": "This issue requires immediate attention.",
        "exampleKo": "이 문제는 즉시 조치해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "behavior": {
    "meaning": "행동, 행실; 물질·시스템 등이 특정 조건에서 보이는 양상 (주로 불가산, 영국식 behaviour)",
    "example": "The teacher praised the class for its respectful behavior during the guest's talk.",
    "exampleKo": "선생님은 초청 강연 중 학생들이 예의 바르게 행동한 것을 칭찬했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소비자 행동 (consumer behavior)",
        "example": "Online reviews can influence consumer behavior.",
        "exampleKo": "온라인 후기는 소비자 행동에 영향을 미칠 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "challenge": {
    "meaning": "도전, 해결하기 어려운 과제; 이의 제기; 도전하다, 이의를 제기하다 (동사)",
    "example": "Learning to speak in front of a crowd was a challenge, but she kept practicing.",
    "exampleKo": "많은 사람 앞에서 말하는 것은 어려운 과제였지만 그녀는 계속 연습했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존 견해에 이의를 제기하다 (동사)",
        "example": "The new findings challenge the traditional explanation.",
        "exampleKo": "새로운 연구 결과는 기존 설명에 의문을 제기해요.",
        "exampleReviewed": true
      }
    ]
  },
  "choice": {
    "meaning": "선택, 선택권; 선택 가능한 대상 (choice between A and B)",
    "example": "You have a choice between joining the art club and helping with the school newspaper.",
    "exampleKo": "미술 동아리에 가입하거나 학교 신문 제작을 돕는 것 중 선택할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 수밖에 없다 (have no choice but to)",
        "example": "We had no choice but to cancel the trip.",
        "exampleKo": "우리는 여행을 취소할 수밖에 없었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "community": {
    "meaning": "공동체, 지역 사회; 공통 관심사를 가진 집단",
    "example": "The community came together to repair the playground after the storm.",
    "exampleKo": "폭풍이 지나간 뒤 지역 주민들이 힘을 모아 놀이터를 수리했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학계, 과학자 공동체 (scientific community)",
        "example": "The discovery attracted attention from the scientific community.",
        "exampleKo": "그 발견은 과학계의 관심을 끌었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "condition": {
    "meaning": "상태, 상황; 조건; 질환; (복수형) 환경·여건",
    "example": "The old bridge is still in good condition because workers inspect it every year.",
    "exampleKo": "작업자들이 매년 점검하기 때문에 오래된 다리는 아직 상태가 좋아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 조건으로 (on condition that)",
        "example": "You can borrow the car on condition that you return it by six.",
        "exampleKo": "6시까지 돌려준다는 조건으로 차를 빌려도 돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "질환 (medical condition)",
        "example": "He has a medical condition that requires regular checkups.",
        "exampleKo": "그는 정기 검진이 필요한 질환이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "culture": {
    "meaning": "문화, 생활양식; 조직의 문화; 세균·세포의 배양",
    "example": "The festival introduced visitors to the music and culture of the island.",
    "exampleKo": "축제는 방문객들에게 그 섬의 음악과 문화를 소개했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조직 문화 (workplace culture)",
        "example": "A supportive workplace culture encourages employees to share ideas.",
        "exampleKo": "서로 돕는 직장 문화는 직원들이 아이디어를 공유하도록 장려해요.",
        "exampleReviewed": true
      }
    ]
  },
  "decision": {
    "meaning": "결정, 판단, 결단 (make a decision; decision to + 동사원형)",
    "example": "After reviewing the costs, the committee made a decision to repair the roof.",
    "exampleKo": "비용을 검토한 뒤 위원회는 지붕을 수리하기로 결정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결정에 이르다 (reach a decision)",
        "example": "The committee reached a decision after a lengthy discussion.",
        "exampleKo": "위원회는 오랜 논의 끝에 결정을 내렸어요.",
        "exampleReviewed": true
      }
    ]
  },
  "development": {
    "meaning": "발달, 발전, 개발; 새로운 전개나 사건",
    "example": "The development of a new battery made the electric bus cheaper to operate.",
    "exampleKo": "새 배터리의 개발로 전기 버스의 운행 비용이 줄었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "새로운 전개 (a new development)",
        "example": "There has been an unexpected development in the negotiations.",
        "exampleKo": "협상에서 예상치 못한 새 상황이 발생했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "education": {
    "meaning": "교육, 학습 과정; 받은 교육 (주로 불가산)",
    "example": "A good education can help people make informed choices throughout their lives.",
    "exampleKo": "좋은 교육은 사람들이 평생 충분한 정보를 바탕으로 선택하도록 도울 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고등 교육 (higher education)",
        "example": "Access to higher education can expand career opportunities.",
        "exampleKo": "고등 교육을 받을 기회는 진로 선택의 폭을 넓힐 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "effect": {
    "meaning": "영향, 결과, 효과 (명사; affect는 주로 영향을 미치다라는 동사); 시행·효력",
    "example": "The new lights had an immediate effect on how safe the path felt at night.",
    "exampleKo": "새 조명은 밤에 그 길을 더 안전하게 느끼도록 즉각적인 영향을 주었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시행되다 (take effect)",
        "example": "The new policy will take effect next month.",
        "exampleKo": "새 정책은 다음 달부터 시행돼요.",
        "exampleReviewed": true
      },
      {
        "meaning": "영향을 미치다 (have an effect on)",
        "example": "Lack of sleep can have a negative effect on concentration.",
        "exampleKo": "수면 부족은 집중력에 부정적인 영향을 미칠 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "environment": {
    "meaning": "환경; 자연환경; 생활·업무를 둘러싼 조건",
    "example": "Carrying a reusable bottle is a simple way to help protect the environment.",
    "exampleKo": "재사용 물병을 가지고 다니는 것은 환경 보호에 도움이 되는 간단한 방법이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학습 환경 (learning environment)",
        "example": "A quiet learning environment can improve concentration.",
        "exampleKo": "조용한 학습 환경은 집중력을 높이는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "experience": {
    "meaning": "경험, 경력 (불가산); 개별적으로 겪은 일 (가산); 경험하다 (동사)",
    "example": "Volunteering at the animal shelter was an experience that changed how he saw pets.",
    "exampleKo": "동물 보호소 봉사는 그가 반려동물을 바라보는 방식을 바꾼 경험이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 경험·경력 (experience in)",
        "example": "She has five years of experience in software development.",
        "exampleKo": "그녀는 소프트웨어 개발 경력이 5년이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경험하다, 겪다 (동사)",
        "example": "Customers may experience delays during the holiday season.",
        "exampleKo": "고객들은 연휴 기간에 지연을 겪을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fact": {
    "meaning": "사실, 실제로 확인된 내용 (의견 opinion과 구별)",
    "example": "Before sharing the article, check each fact against a reliable source.",
    "exampleKo": "기사를 공유하기 전에 각각의 사실을 신뢰할 수 있는 출처와 대조해 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 사실에도 불구하고 (despite the fact that)",
        "example": "We continued the project despite the fact that funding was limited.",
        "exampleKo": "자금이 부족했음에도 프로젝트를 계속했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "freedom": {
    "meaning": "자유, 자유롭게 행동할 권리; 제약이나 억압이 없는 상태",
    "example": "The students had the freedom to choose a topic that mattered to them.",
    "exampleKo": "학생들은 자신에게 중요한 주제를 자유롭게 선택할 수 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로부터의 자유 (freedom from)",
        "example": "Everyone deserves freedom from discrimination.",
        "exampleKo": "모든 사람은 차별받지 않을 자유를 누릴 자격이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "government": {
    "meaning": "정부, 통치 기관; 통치 체제·행위",
    "example": "The government announced a plan to make public buses more accessible.",
    "exampleKo": "정부는 대중교통 버스를 더 쉽게 이용할 수 있도록 하는 계획을 발표했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지방 정부 (local government)",
        "example": "The local government is investing in public libraries.",
        "exampleKo": "지방 정부는 공공도서관에 투자하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "knowledge": {
    "meaning": "지식, 이해 (불가산); 특정 분야에 대한 지식 (knowledge of)",
    "example": "Her knowledge of local birds helped the group identify the call in the trees.",
    "exampleKo": "그 지역의 새에 대한 그녀의 지식 덕분에 일행은 나무에서 들리는 울음소리가 어느 새의 것인지 알아냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아는 한 (to the best of my knowledge)",
        "example": "To the best of my knowledge, the report has not been published yet.",
        "exampleKo": "제가 아는 한 그 보고서는 아직 발표되지 않았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "memory": {
    "meaning": "기억력 (불가산); 개별 기억·추억 (가산); 컴퓨터의 메모리",
    "example": "The smell of cinnamon brought back a memory of baking with my grandmother.",
    "exampleKo": "계피 향을 맡으니 할머니와 함께 빵을 굽던 기억이 떠올랐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 추모하여 (in memory of)",
        "example": "A tree was planted in memory of the former teacher.",
        "exampleKo": "예전에 근무하던 선생님을 추모하여 나무 한 그루를 심었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "메모리 (컴퓨터)",
        "example": "The laptop needs more memory to run the software smoothly.",
        "exampleKo": "이 노트북에서 소프트웨어를 원활하게 실행하려면 메모리가 더 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "opportunity": {
    "meaning": "기회, 좋은 가능성 (opportunity to do / for)",
    "example": "The summer program gave him an opportunity to study marine life up close.",
    "exampleKo": "여름 프로그램은 그에게 해양 생물을 가까이서 연구할 기회를 주었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기회를 잡다 (seize an opportunity)",
        "example": "She seized the opportunity to work abroad.",
        "exampleKo": "그녀는 해외에서 일할 기회를 잡았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "opinion": {
    "meaning": "의견, 견해, 판단 (사실 fact와 구별)",
    "example": "In my opinion, the city should add more trees along busy streets.",
    "exampleKo": "제 생각에는 시에서 번화한 거리 주변에 나무를 더 심어야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 의견 (opinion on)",
        "example": "I'd like to hear your opinion on the proposed changes.",
        "exampleKo": "제안된 변경 사항에 대한 의견을 듣고 싶어요.",
        "exampleReviewed": true
      }
    ]
  },
  "population": {
    "meaning": "인구, 주민 전체; 특정 생물의 개체군",
    "example": "The population of the coastal town has grown steadily over the past decade.",
    "exampleKo": "지난 10년 동안 그 해안 마을의 인구는 꾸준히 늘었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "야생 동물의 개체군",
        "example": "The local bird population declined after the forest was cleared.",
        "exampleKo": "숲이 사라진 뒤 그 지역의 새 개체 수가 줄었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "purpose": {
    "meaning": "목적, 의도, 용도 (purpose of + 명사·동명사)",
    "example": "The purpose of the survey was to learn how students travel to school.",
    "exampleKo": "설문 조사의 목적은 학생들이 어떻게 통학하는지 알아보는 것이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일부러, 고의로 (on purpose)",
        "example": "I didn't delete the file on purpose.",
        "exampleKo": "파일을 일부러 삭제한 건 아니에요.",
        "exampleReviewed": true
      }
    ]
  },
  "quality": {
    "meaning": "질, 품질, 우수성; 성질, 자질 (가산)",
    "example": "We checked the quality of the water before opening the beach to swimmers.",
    "exampleKo": "해수욕장을 개방하기 전에 수질을 확인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "개인의 자질 (personal quality)",
        "example": "Patience is an important quality in a good teacher.",
        "exampleKo": "인내심은 좋은 교사에게 중요한 자질이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "relationship": {
    "meaning": "관계, 관련성; 인간관계, 연애 관계",
    "example": "The researchers examined the relationship between sleep and concentration.",
    "exampleKo": "연구진은 수면과 집중력 사이의 관계를 조사했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 관계를 맺다 (build a relationship with)",
        "example": "It takes time to build a good relationship with new colleagues.",
        "exampleKo": "새로운 동료들과 좋은 관계를 맺는 데에는 시간이 걸려요.",
        "exampleReviewed": true
      }
    ]
  },
  "research": {
    "meaning": "연구, 조사 (보통 불가산; do/conduct research); 연구하다 (동사)",
    "example": "The team conducted research on water quality in the river and the lake.",
    "exampleKo": "연구팀은 강과 호수의 수질을 조사했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대해 연구하다 (동사)",
        "example": "She is researching the history of the town.",
        "exampleKo": "그녀는 그 마을의 역사를 연구하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "responsibility": {
    "meaning": "책임, 의무; 책임져야 할 일 (가산·불가산)",
    "example": "Taking care of the class plants is a responsibility we share each week.",
    "exampleKo": "교실의 식물을 돌보는 일은 우리가 매주 나누어 맡는 책임이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 책임을 지다 (take responsibility for)",
        "example": "The manager took responsibility for the mistake.",
        "exampleKo": "관리자는 그 실수에 대한 책임을 졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "society": {
    "meaning": "사회, 사회 구성원 전체; 특정 목적의 협회·단체 (가산)",
    "example": "A fair society gives people a chance to participate in decisions that affect them.",
    "exampleKo": "공정한 사회는 사람들에게 자신에게 영향을 미치는 결정에 참여할 기회를 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학회·협회 (a society)",
        "example": "She joined a local historical society.",
        "exampleKo": "그녀는 지역 역사 연구회에 가입했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "technology": {
    "meaning": "기술, 과학 지식의 실용적 적용; 개별 기술 (가산)",
    "example": "The museum uses technology to let visitors explore a virtual version of the ancient city.",
    "exampleKo": "박물관은 기술을 활용해 관람객이 고대 도시를 가상으로 둘러볼 수 있게 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "첨단 기술 (advanced technology)",
        "example": "Advanced technology can make medical equipment more precise.",
        "exampleKo": "첨단 기술은 의료 장비의 정밀도를 높일 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tradition": {
    "meaning": "전통, 오랫동안 이어 온 관습 (custom은 관습·관례 전반)",
    "example": "It is a family tradition to make dumplings together before the new year.",
    "exampleKo": "새해 전에 가족이 함께 만두를 빚는 것은 우리 집의 전통이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전통을 이어 가다 (carry on a tradition)",
        "example": "The children decided to carry on the family tradition.",
        "exampleKo": "아이들은 가족의 전통을 이어 가기로 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "value": {
    "meaning": "가치, 가격·수치; (복수형) 가치관; 소중히 여기다, 평가하다 (동사)",
    "example": "The old camera has little market value, but it is valuable to our family.",
    "exampleKo": "그 오래된 카메라는 시장 가치는 낮지만 우리 가족에게는 소중해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소중히 여기다 (동사)",
        "example": "We value honest feedback from our customers.",
        "exampleKo": "우리는 고객의 솔직한 의견을 소중히 여겨요.",
        "exampleReviewed": true
      },
      {
        "meaning": "가치관 (복수형 values)",
        "example": "Their shared values helped them build a strong partnership.",
        "exampleKo": "공통된 가치관은 그들이 탄탄한 협력 관계를 구축하는 데 도움이 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "violence": {
    "meaning": "폭력, 물리적 폭력 행위 (불가산); 격렬함",
    "example": "The school teaches students how to settle disagreements without violence.",
    "exampleKo": "학교에서는 학생들에게 폭력 없이 의견 충돌을 해결하는 법을 가르쳐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "폭력에 의존하다 (resort to violence)",
        "example": "Disagreements can be resolved without resorting to violence.",
        "exampleKo": "폭력에 의존하지 않고도 의견 충돌을 해결할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "wildlife": {
    "meaning": "야생 동물 (집합·불가산; 문맥에 따라 야생 생물 전반)",
    "example": "The new road includes a tunnel so wildlife can cross beneath it safely.",
    "exampleKo": "야생 동물이 도로 아래로 안전하게 이동할 수 있도록 새 도로에 터널을 만들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "야생 동물 보호 (wildlife conservation)",
        "example": "The organization supports wildlife conservation projects.",
        "exampleKo": "그 단체는 야생 동물 보호 사업을 지원해요.",
        "exampleReviewed": true
      }
    ]
  },
  "resource": {
    "meaning": "자원, 활용 가능한 수단; 자료, 재원 (주로 가산)",
    "example": "Clean water is a limited resource, so the town asks residents not to waste it.",
    "exampleKo": "깨끗한 물은 한정된 자원이므로 마을은 주민들에게 물을 낭비하지 말아 달라고 요청해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학습 자료 (learning resource)",
        "example": "The library offers free learning resources for adults.",
        "exampleKo": "도서관은 성인을 위한 무료 학습 자료를 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "economy": {
    "meaning": "경제, 경제 체제; 절약; 일반석 (economy class)",
    "example": "Tourism supports the local economy by creating jobs at hotels and restaurants.",
    "exampleKo": "관광업은 호텔과 식당에 일자리를 만들어 지역 경제를 뒷받침해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일반석 (economy class)",
        "example": "We booked economy class to keep travel costs down.",
        "exampleKo": "여행 비용을 줄이려고 일반석을 예약했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "industry": {
    "meaning": "산업, 업계 (가산); 산업 활동 전반 (불가산)",
    "example": "The fishing industry changed after new rules were introduced to protect young fish.",
    "exampleKo": "어린 물고기를 보호하는 새 규정이 도입된 뒤 어업이 달라졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "업계 기준 (industry standard)",
        "example": "The software meets current industry standards.",
        "exampleKo": "그 소프트웨어는 현재 업계 기준을 충족해요.",
        "exampleReviewed": true
      }
    ]
  },
  "material": {
    "meaning": "재료, 소재; 자료, 교재; 물질적인 (형용사)",
    "example": "The artist chose a lightweight material that would be easy to carry to the exhibition.",
    "exampleKo": "작가는 전시장까지 옮기기 쉬운 가벼운 재료를 골랐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교육용 자료 (teaching materials)",
        "example": "The teacher prepared additional teaching materials for the lesson.",
        "exampleKo": "선생님은 수업을 위한 추가 교육 자료를 준비했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "method": {
    "meaning": "방법, 방식, 일정한 절차 (method of / for + 동명사)",
    "example": "This method saves water by delivering it directly to the roots of each plant.",
    "exampleKo": "이 방법은 식물의 뿌리에 물을 직접 공급해 물을 절약해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 방법 (research method)",
        "example": "The researchers used a different method to collect the data.",
        "exampleKo": "연구진은 데이터를 수집하기 위해 다른 방법을 사용했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "opposite": {
    "meaning": "정반대인 것 (명사); 반대의, 맞은편의 (형용사); ~의 맞은편에 (전치사)",
    "example": "The opposite of success is not always failure.",
    "exampleKo": "성공의 반대가 언제나 실패인 것은 아니에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반대의, 맞은편의 (형용사)",
        "example": "The pharmacy is on the opposite side of the street from the bus stop.",
        "exampleKo": "약국은 버스 정류장 맞은편에 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~의 맞은편에 (전치사)",
        "example": "The bank is opposite the station.",
        "exampleKo": "은행은 역 맞은편에 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "achievement": {
    "meaning": "성취, 업적; 노력해서 목표를 이루는 일",
    "example": "Finishing the marathon was a major achievement after months of training.",
    "exampleKo": "몇 달간 훈련한 끝에 마라톤을 완주한 것은 큰 성취였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "성취감 (a sense of achievement)",
        "example": "Completing the course gave me a real sense of achievement.",
        "exampleKo": "과정을 마치고 나니 정말 큰 성취감을 느꼈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "argument": {
    "meaning": "논쟁, 말다툼; 근거를 갖춘 주장·논거 (argument for/against)",
    "example": "Their argument ended when they checked the instructions and found the answer.",
    "exampleKo": "설명서를 확인해 답을 찾자 두 사람의 논쟁이 끝났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 지지하는 논거 (argument for)",
        "example": "She presented a convincing argument for reducing plastic waste.",
        "exampleKo": "그녀는 플라스틱 폐기물을 줄여야 한다는 설득력 있는 논거를 제시했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "communication": {
    "meaning": "의사소통, 정보 전달 (주로 불가산); 통신",
    "example": "Clear communication helped the rescue team coordinate its search.",
    "exampleKo": "명확한 의사소통 덕분에 구조대는 수색 작업을 조율할 수 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의사소통 능력 (communication skills)",
        "example": "Strong communication skills are essential in this role.",
        "exampleKo": "이 직무에는 뛰어난 의사소통 능력이 필수적이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "competition": {
    "meaning": "경쟁 (불가산); 대회, 경연 (가산); 경쟁자·경쟁 업체 (the competition)",
    "example": "She entered the science competition with a model of a water filter.",
    "exampleKo": "그녀는 정수기 모형을 만들어 과학 경연 대회에 참가했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 차지하기 위한 경쟁 (competition for)",
        "example": "Competition for affordable housing is intense in the city.",
        "exampleKo": "그 도시에서는 저렴한 주택을 구하기 위한 경쟁이 치열해요.",
        "exampleReviewed": true
      }
    ]
  },
  "consequence": {
    "meaning": "결과, 여파 (특히 좋지 않은 결과); 중요성",
    "example": "One consequence of cutting down the trees was that the hillside began to erode.",
    "exampleKo": "나무를 베어 낸 결과 중 하나로 언덕의 흙이 침식되기 시작했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 결과로 (as a consequence of)",
        "example": "Several flights were canceled as a consequence of the storm.",
        "exampleKo": "폭풍으로 인해 여러 항공편이 취소됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "solution": {
    "meaning": "해결책, 해법 (solution to + 문제); 용액",
    "example": "The class found a solution by sharing the equipment instead of buying more.",
    "exampleKo": "반 학생들은 장비를 더 사는 대신 함께 사용해 해결책을 찾았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "용액 (화학)",
        "example": "Dissolve the salt in water to make a salt solution.",
        "exampleKo": "소금을 물에 녹여 소금물 용액을 만드세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 대한 해결책 (solution to)",
        "example": "We need a practical solution to the parking problem.",
        "exampleKo": "주차 문제에 대한 실용적인 해결책이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "standard": {
    "meaning": "기준, 표준; 수준 (명사); 표준적인, 일반적인 (형용사)",
    "example": "The safety standard requires every cyclist to wear a helmet on the course.",
    "exampleKo": "안전 기준에 따라 코스에 있는 모든 자전거 이용자는 헬멧을 착용해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기준을 충족하다 (meet a standard)",
        "example": "All products must meet the required safety standards.",
        "exampleKo": "모든 제품은 요구되는 안전 기준을 충족해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "treatment": {
    "meaning": "치료, 처치; 대우, 취급; 처리·가공 (문맥에 따라)",
    "example": "The doctor explained the treatment and answered the family's questions.",
    "exampleKo": "의사는 치료 방법을 설명하고 가족들의 질문에 답했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공정한 대우 (fair treatment)",
        "example": "All employees are entitled to fair treatment.",
        "exampleKo": "모든 직원은 공정한 대우를 받을 권리가 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "수처리 (water treatment)",
        "example": "The town invested in a new water treatment facility.",
        "exampleKo": "그 마을은 새로운 수처리 시설에 투자했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "wealth": {
    "meaning": "부, 재산, 풍부함 (불가산); 풍부한 양 (a wealth of)",
    "example": "The country's wealth comes partly from the natural resources beneath its land.",
    "exampleKo": "그 나라의 부는 일부가 지하에 있는 천연자원에서 나와요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "풍부한 정보 (a wealth of information)",
        "example": "The museum website provides a wealth of information about local history.",
        "exampleKo": "박물관 웹사이트는 지역 역사에 관한 풍부한 정보를 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "feature": {
    "meaning": "특징, 기능, 특집 기사 (명사); ~을 주요 요소로 포함하다 (동사)",
    "example": "The best feature of the new app is that it works without an internet connection.",
    "exampleKo": "새 앱의 가장 좋은 기능은 인터넷 연결 없이도 작동한다는 점이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주요 요소로 포함하다 (동사)",
        "example": "The exhibition features works by local artists.",
        "exampleKo": "그 전시회는 지역 예술가들의 작품을 주요 전시물로 선보여요.",
        "exampleReviewed": true
      },
      {
        "meaning": "특집 기사 (명사)",
        "example": "The magazine published a feature on sustainable architecture.",
        "exampleKo": "그 잡지는 지속 가능한 건축에 관한 특집 기사를 실었어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit49High, item.word)) return;
    const p = audit49High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit50High = {
  "agriculture": {
    "meaning": "농업, 농경 (불가산; 작물 재배와 가축 사육 등을 포함)",
    "example": "Agriculture provides food and jobs for many families.",
    "exampleKo": "농업은 많은 가정에 식량과 일자리를 제공해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지속 가능한 농업 (sustainable agriculture)",
        "example": "Sustainable agriculture aims to protect the soil while producing food.",
        "exampleKo": "지속 가능한 농업은 식량을 생산하면서 토양을 보호하는 것을 목표로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "analysis": {
    "meaning": "분석, 분석 결과 (복수 analyses /əˈnæləsiːz/; 동사 analyze)",
    "example": "The analysis showed why sales had fallen.",
    "exampleKo": "분석 결과 매출이 감소한 이유가 드러났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상세한 분석 (a detailed analysis of)",
        "example": "The report provides a detailed analysis of consumer spending.",
        "exampleKo": "그 보고서는 소비 지출에 대한 상세한 분석을 제공해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "분석의 복수형 (analyses)",
        "example": "The two analyses produced similar results.",
        "exampleKo": "두 분석에서 비슷한 결과가 나왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "approach": {
    "meaning": "접근, 접근법, 문제를 다루는 방식 (approach to); 접근하다, 다가가다 (동사)",
    "example": "We need a different approach to this problem.",
    "exampleKo": "이 문제에는 다른 접근법이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다가가다, 접근하다 (동사)",
        "example": "A staff member approached me to offer assistance.",
        "exampleKo": "직원 한 명이 도움을 주려고 제게 다가왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "area": {
    "meaning": "지역, 구역; 분야, 영역; 면적",
    "example": "The city plans to build a park in this area.",
    "exampleKo": "시는 이 지역에 공원을 만들 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문 분야 (area of expertise)",
        "example": "Data security is her main area of expertise.",
        "exampleKo": "데이터 보안은 그녀의 주요 전문 분야예요.",
        "exampleReviewed": true
      }
    ]
  },
  "aspect": {
    "meaning": "측면, 양상, 여러 특징 중 하나 (aspect of)",
    "example": "We should consider every aspect of the proposal.",
    "exampleKo": "제안의 모든 측면을 고려해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "중요한 측면 (a key aspect)",
        "example": "Trust is a key aspect of effective teamwork.",
        "exampleKo": "신뢰는 효과적인 팀워크의 핵심 요소예요.",
        "exampleReviewed": true
      }
    ]
  },
  "authority": {
    "meaning": "권한, 권위; 당국, 기관 (복수 authorities); 권위 있는 전문가",
    "example": "The local authority approved the plan.",
    "exampleKo": "지역 당국이 그 계획을 승인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 권한 (authority to)",
        "example": "Only the manager has the authority to approve this request.",
        "exampleKo": "관리자만 이 요청을 승인할 권한이 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "당국 (the authorities)",
        "example": "The authorities issued a warning about the storm.",
        "exampleKo": "당국은 폭풍에 대한 경고를 발령했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "category": {
    "meaning": "범주, 유형, 분류상의 항목",
    "example": "Put each item into the correct category.",
    "exampleKo": "각 항목을 알맞은 범주에 넣으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 속하다 (fall into a category)",
        "example": "These expenses fall into three main categories.",
        "exampleKo": "이러한 지출은 크게 세 가지 범주로 나뉘어요.",
        "exampleReviewed": true
      }
    ]
  },
  "climate": {
    "meaning": "기후 (장기간의 날씨 특성; weather는 특정 시점의 날씨); 사회·경제적 분위기",
    "example": "The region has a warm, dry climate.",
    "exampleKo": "그 지역은 따뜻하고 건조한 기후를 가지고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경제 상황 (economic climate)",
        "example": "Small businesses are struggling in the current economic climate.",
        "exampleKo": "소규모 사업체들은 현재의 경제 상황에서 어려움을 겪고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conflict": {
    "meaning": "갈등, 충돌, 대립 (명사); 충돌하다, 상충하다 (동사 /kənˈflɪkt/)",
    "example": "The two teams resolved their conflict through discussion.",
    "exampleKo": "두 팀은 대화를 통해 갈등을 해결했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상충하다 (conflict with)",
        "example": "The new schedule conflicts with my existing plans.",
        "exampleKo": "새 일정이 기존 계획과 겹쳐요.",
        "exampleReviewed": true
      }
    ]
  },
  "context": {
    "meaning": "맥락, 문맥, 상황적 배경",
    "example": "You need to read the sentence in context.",
    "exampleKo": "그 문장을 문맥 속에서 읽어야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "맥락에서 벗어나다 (out of context)",
        "example": "The comment sounds misleading when taken out of context.",
        "exampleKo": "그 발언을 맥락에서 떼어 놓으면 오해를 불러일으킬 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "contract": {
    "meaning": "계약, 계약서 (명사); 계약하다, 수축하다, 병에 걸리다 (동사 /kənˈtrækt/)",
    "example": "Please read the contract before signing it.",
    "exampleKo": "서명하기 전에 계약서를 읽어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "계약을 맺다 (enter into a contract)",
        "example": "The two companies entered into a long-term contract.",
        "exampleKo": "두 회사는 장기 계약을 맺었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "수축하다 (동사)",
        "example": "Metal contracts as it cools.",
        "exampleKo": "금속은 식으면서 수축해요.",
        "exampleReviewed": true
      }
    ]
  },
  "contribution": {
    "meaning": "기여, 공헌; 기부금, 분담금 (contribution to)",
    "example": "Her contribution helped the project succeed.",
    "exampleKo": "그녀의 기여가 프로젝트의 성공에 도움이 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 기여하다 (make a contribution to)",
        "example": "Volunteers made a significant contribution to the community.",
        "exampleKo": "자원봉사자들은 지역 사회에 크게 기여했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "기부금 (financial contribution)",
        "example": "Every small contribution helps fund the program.",
        "exampleKo": "작은 기부금 하나하나가 프로그램의 재원 마련에 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "debate": {
    "meaning": "토론, 논쟁 (명사); 토론하다, 숙고하다 (동사)",
    "example": "The students held a debate about online privacy.",
    "exampleKo": "학생들은 온라인 개인정보 보호를 주제로 토론했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할지 고민하다 (debate whether)",
        "example": "We're debating whether to expand the project next year.",
        "exampleKo": "내년에 프로젝트를 확대할지 논의하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "demand": {
    "meaning": "요구 (가산), 수요 (주로 불가산); 강하게 요구하다 (동사)",
    "example": "Demand for electric cars is growing.",
    "exampleKo": "전기차에 대한 수요가 증가하고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수요가 많은 (in demand)",
        "example": "Workers with strong digital skills are in high demand.",
        "exampleKo": "디지털 역량이 뛰어난 인력에 대한 수요가 많아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~할 것을 요구하다 (demand that)",
        "example": "The workers demanded that the company improve safety.",
        "exampleKo": "노동자들은 회사에 안전을 개선하라고 요구했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "design": {
    "meaning": "설계, 디자인, 도안; 계획된 구조; 설계하다, 디자인하다 (동사)",
    "example": "The new design uses less plastic.",
    "exampleKo": "새 디자인은 플라스틱 사용량을 줄였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하도록 설계되다 (be designed to)",
        "example": "The device is designed to reduce energy consumption.",
        "exampleKo": "이 장치는 에너지 소비를 줄이도록 설계됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "detail": {
    "meaning": "세부 사항, 구체적 내용; 상세함; 상세히 설명하다 (동사)",
    "example": "Please check every detail before submitting the form.",
    "exampleKo": "서류를 제출하기 전에 세부 사항을 모두 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상세하게 (in detail)",
        "example": "The guide explains the application process in detail.",
        "exampleKo": "안내서에는 신청 절차가 자세히 설명되어 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "diversity": {
    "meaning": "다양성, 서로 다른 종류나 특성이 공존하는 상태 (주로 불가산)",
    "example": "The school celebrates cultural diversity.",
    "exampleKo": "그 학교는 문화적 다양성을 존중하고 기념해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생물 다양성 (biological diversity)",
        "example": "Protecting forests helps preserve biological diversity.",
        "exampleKo": "숲을 보호하는 것은 생물 다양성 보전에 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "document": {
    "meaning": "문서, 서류 (명사); 기록하다, 문서화하다 (동사)",
    "example": "Keep a copy of the document for your records.",
    "exampleKo": "기록용으로 문서 사본을 보관하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기록하다 (동사)",
        "example": "The researchers documented every stage of the experiment.",
        "exampleKo": "연구진은 실험의 모든 단계를 기록했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "drama": {
    "meaning": "극, 연극, 드라마; 극적인 사건이나 소동",
    "example": "The drama explores the relationship between two families.",
    "exampleKo": "그 드라마는 두 가족 사이의 관계를 다뤄요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "불필요한 소동 (비격식)",
        "example": "I'd rather avoid unnecessary drama at work.",
        "exampleKo": "직장에서 불필요한 소동은 피하고 싶어요.",
        "exampleReviewed": true
      }
    ]
  },
  "duty": {
    "meaning": "의무, 직무, 책임; 관세 (duty); 근무 (on duty)",
    "example": "It is our duty to protect the environment.",
    "exampleKo": "환경을 보호하는 것은 우리의 의무예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "근무 중인 (on duty)",
        "example": "There is always a nurse on duty at night.",
        "exampleKo": "밤에는 항상 근무 중인 간호사가 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "관세 (customs duty)",
        "example": "You may have to pay customs duty on imported goods.",
        "exampleKo": "수입품에 관세를 내야 할 수도 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "effort": {
    "meaning": "노력, 수고 (불가산); 특정한 시도 (가산)",
    "example": "Learning a new language takes time and effort.",
    "exampleKo": "새 언어를 배우는 데는 시간과 노력이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하려고 노력하다 (make an effort to)",
        "example": "I make an effort to speak English every day.",
        "exampleKo": "저는 매일 영어로 말하려고 노력해요.",
        "exampleReviewed": true
      }
    ]
  },
  "element": {
    "meaning": "요소, 구성 성분; 화학 원소",
    "example": "Trust is an essential element of a good friendship.",
    "exampleKo": "신뢰는 좋은 우정의 필수 요소예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 원소 (chemical element)",
        "example": "Oxygen is a chemical element essential to human life.",
        "exampleKo": "산소는 인간의 생명 유지에 필수적인 화학 원소예요.",
        "exampleReviewed": true
      }
    ]
  },
  "evidence": {
    "meaning": "증거, 근거 (불가산; a piece of evidence); proof는 사실을 입증하는 증거·입증 자체",
    "example": "The police collected evidence at the scene.",
    "exampleKo": "경찰은 현장에서 증거를 수집했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 증거 (evidence that)",
        "example": "There is little evidence that the new method is more effective.",
        "exampleKo": "새 방법이 더 효과적이라는 근거는 거의 없어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "증거 하나 (a piece of evidence)",
        "example": "The photograph was an important piece of evidence.",
        "exampleKo": "그 사진은 중요한 증거 자료였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "exchange": {
    "meaning": "교환, 교류; 환전, 거래소; 교환하다 (동사)",
    "example": "The students took part in a cultural exchange program.",
    "exampleKo": "학생들은 문화 교류 프로그램에 참가했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 교환하다 (exchange A for B)",
        "example": "Can I exchange this shirt for a larger size?",
        "exampleKo": "이 셔츠를 더 큰 사이즈로 교환할 수 있을까요?",
        "exampleReviewed": true
      }
    ]
  },
  "expense": {
    "meaning": "비용, 지출; (복수 expenses) 경비",
    "example": "Travel is our biggest expense this month.",
    "exampleKo": "이번 달 가장 큰 지출 항목은 여행이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 희생하여 (at the expense of)",
        "example": "Don't pursue speed at the expense of accuracy.",
        "exampleKo": "정확성을 희생하면서까지 속도를 추구하지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "expert": {
    "meaning": "전문가, 숙련자 (expert in/on); 전문적인, 숙련된 (형용사)",
    "example": "We asked an expert to review the design.",
    "exampleKo": "우리는 전문가에게 디자인을 검토해 달라고 요청했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문가의 조언 (expert advice)",
        "example": "We sought expert advice before making the final decision.",
        "exampleKo": "최종 결정을 내리기 전에 전문가의 조언을 구했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "factor": {
    "meaning": "요인, 요소; 수학의 인수; 고려하다 (factor in)",
    "example": "Cost is an important factor in our decision.",
    "exampleKo": "비용은 우리 결정에서 중요한 요인이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 고려하다 (factor in)",
        "example": "You should factor in travel time when planning your schedule.",
        "exampleKo": "일정을 계획할 때 이동 시간도 고려해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "failure": {
    "meaning": "실패 (가산·불가산); 고장, 기능 부전; ~하지 않음 (failure to)",
    "example": "The project failed, but we learned from the failure.",
    "exampleKo": "프로젝트는 실패했지만 우리는 그 실패에서 배웠어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하지 않은 것 (failure to)",
        "example": "Failure to follow the instructions may damage the equipment.",
        "exampleKo": "지시 사항을 따르지 않으면 장비가 손상될 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "고장, 기능 부전 (power failure)",
        "example": "A power failure interrupted the meeting.",
        "exampleKo": "정전으로 회의가 중단됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "fashion": {
    "meaning": "패션, 유행; 방식 (in a ... fashion); 만들다 (동사)",
    "example": "Fashion trends change quickly, but comfort matters too.",
    "exampleKo": "패션 유행은 빠르게 변하지만 편안함도 중요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일정한 방식으로 (in an orderly fashion)",
        "example": "The audience left the theater in an orderly fashion.",
        "exampleKo": "관객들은 질서 있게 극장을 나갔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "finance": {
    "meaning": "재정, 금융 (불가산); (복수 finances) 재정 상태; 자금을 조달하다, 지원하다 (동사)",
    "example": "She studied finance at university.",
    "exampleKo": "그녀는 대학교에서 금융을 공부했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자금을 지원하다 (동사)",
        "example": "The company plans to finance the expansion through a bank loan.",
        "exampleKo": "그 회사는 은행 대출로 사업 확장 자금을 마련할 계획이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "focus": {
    "meaning": "초점, 중심, 집중 대상 (focus on); 집중하다, 초점을 맞추다 (동사)",
    "example": "Our main focus is improving customer service.",
    "exampleKo": "우리가 가장 중점을 두는 것은 고객 서비스 개선이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 집중하다 (focus on)",
        "example": "Try to focus on what you can control.",
        "exampleKo": "자신이 통제할 수 있는 일에 집중해 보세요.",
        "exampleReviewed": true
      }
    ]
  },
  "foundation": {
    "meaning": "기초, 토대; 건물의 기초 구조; 재단; 화장품 파운데이션",
    "example": "Regular practice lays a solid foundation for learning mathematics.",
    "exampleKo": "꾸준한 연습은 수학 학습의 탄탄한 기초를 마련해 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 토대를 마련하다 (lay the foundation for)",
        "example": "These basic skills lay the foundation for advanced study.",
        "exampleKo": "이러한 기초 기술은 심화 학습의 토대를 마련해 줘요.",
        "exampleReviewed": true
      },
      {
        "meaning": "재단 (명사)",
        "example": "The foundation provides scholarships to students.",
        "exampleKo": "그 재단은 학생들에게 장학금을 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "function": {
    "meaning": "기능, 역할; 공식 행사; 수학의 함수; 작동하다, 기능하다 (동사)",
    "example": "The new function makes the app easier to use.",
    "exampleKo": "새 기능 덕분에 앱을 더 쉽게 사용할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 기능하다 (function as)",
        "example": "This room also functions as a small office.",
        "exampleKo": "이 방은 작은 사무실로도 쓰여요.",
        "exampleReviewed": true
      }
    ]
  },
  "goal": {
    "meaning": "목표, 달성하려는 결과; 스포츠의 골, 득점",
    "example": "Set a realistic goal for your first month of study.",
    "exampleKo": "첫 한 달 동안 달성할 현실적인 목표를 세우세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "목표를 달성하다 (achieve a goal)",
        "example": "She achieved her goal of running a half marathon.",
        "exampleKo": "그녀는 하프 마라톤을 완주하겠다는 목표를 달성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "growth": {
    "meaning": "성장, 증가, 발달 (주로 불가산); 자라난 것",
    "example": "The company reported steady growth this year.",
    "exampleKo": "회사는 올해 꾸준한 성장을 기록했다고 발표했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경제 성장 (economic growth)",
        "example": "Investment in education can support long-term economic growth.",
        "exampleKo": "교육에 대한 투자는 장기적인 경제 성장에 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "impact": {
    "meaning": "영향, 충격 (impact on); 영향을 미치다, 충돌하다 (동사)",
    "example": "The new law could have a major impact on small businesses.",
    "exampleKo": "새 법은 소규모 사업체에 큰 영향을 줄 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "물리적 충격 (명사)",
        "example": "The helmet absorbed some of the impact.",
        "exampleKo": "헬멧이 충격의 일부를 흡수했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "importance": {
    "meaning": "중요성, 중요도 (불가산)",
    "example": "The teacher explained the importance of regular practice.",
    "exampleKo": "선생님은 꾸준한 연습의 중요성을 설명하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 중요하게 여기다 (attach importance to)",
        "example": "The organization attaches great importance to data privacy.",
        "exampleKo": "그 단체는 개인정보 보호를 매우 중요하게 여겨요.",
        "exampleReviewed": true
      }
    ]
  },
  "impression": {
    "meaning": "인상, 느낌; 생각이나 추측; 흉내 (가산)",
    "example": "She made a good impression during the interview.",
    "exampleKo": "그녀는 면접에서 좋은 인상을 남겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 인상을 받다 (get the impression that)",
        "example": "I got the impression that she was unhappy with the decision.",
        "exampleKo": "그녀가 그 결정에 불만이 있는 것 같다는 인상을 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "independence": {
    "meaning": "독립, 자립, 자주성 (불가산)",
    "example": "The country celebrates its independence every year.",
    "exampleKo": "그 나라는 매년 독립을 기념해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경제적 자립 (financial independence)",
        "example": "She hopes to achieve financial independence before retirement.",
        "exampleKo": "그녀는 은퇴 전에 경제적으로 자립하기를 바라요.",
        "exampleReviewed": true
      }
    ]
  },
  "issue": {
    "meaning": "문제, 쟁점; 정기 간행물의 한 호; 발행·발급하다 (동사)",
    "example": "We need to discuss this issue before making a decision.",
    "exampleKo": "결정하기 전에 이 문제를 논의해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "발급하다 (동사)",
        "example": "The agency issued a new travel document.",
        "exampleKo": "그 기관은 새로운 여행 증명서를 발급했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "정기 간행물의 호 (the latest issue)",
        "example": "I bought the latest issue of the magazine.",
        "exampleKo": "그 잡지의 최신호를 샀어요.",
        "exampleReviewed": true
      }
    ]
  },
  "item": {
    "meaning": "항목, 개별 물품, 품목; 기사·뉴스의 한 항목",
    "example": "The first item on the list is a laptop.",
    "exampleKo": "목록의 첫 번째 항목은 노트북이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "안건 (agenda item)",
        "example": "The next item on the agenda is the annual budget.",
        "exampleKo": "다음 회의 안건은 연간 예산이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "limit": {
    "meaning": "한계, 제한, 한도 (limit on/to); 제한하다 (동사)",
    "example": "There is a limit to how much luggage you can carry.",
    "exampleKo": "가져갈 수 있는 수하물의 양에는 제한이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~으로 제한하다 (limit A to B)",
        "example": "The organizer limited each presentation to ten minutes.",
        "exampleKo": "주최 측은 각 발표를 10분으로 제한했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "majority": {
    "meaning": "대다수, 대부분; 과반수 (a majority of); 다수파",
    "example": "The majority of students supported the new rule.",
    "exampleKo": "대부분의 학생이 새 규칙에 찬성했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "압도적 다수 (overwhelming majority)",
        "example": "An overwhelming majority of voters supported the proposal.",
        "exampleKo": "유권자의 압도적 다수가 그 제안에 찬성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "management": {
    "meaning": "관리, 경영 (불가산); 경영진, 관리부",
    "example": "Good time management can reduce stress.",
    "exampleKo": "시간을 잘 관리하면 스트레스를 줄일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경영진 (the management)",
        "example": "The management agreed to improve working conditions.",
        "exampleKo": "경영진은 근무 여건을 개선하기로 합의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "mission": {
    "meaning": "임무, 사명; 특별한 목적의 파견 활동",
    "example": "The rescue team's mission was to find the missing hikers.",
    "exampleKo": "구조대의 임무는 실종된 등산객을 찾는 것이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기업·단체의 사명 (mission statement)",
        "example": "The organization's mission statement emphasizes equal access to education.",
        "exampleKo": "그 단체의 사명 선언문은 교육에 대한 동등한 접근 기회를 강조해요.",
        "exampleReviewed": true
      }
    ]
  },
  "mistake": {
    "meaning": "실수, 잘못된 판단; ~을 …로 착각하다 (동사: mistake A for B)",
    "example": "I made a mistake when entering the address.",
    "exampleKo": "주소를 입력할 때 실수했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 착각하다 (동사)",
        "example": "I mistook a stranger for my coworker.",
        "exampleKo": "낯선 사람을 직장 동료로 착각했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "movement": {
    "meaning": "움직임, 이동; 사회적·정치적 운동; 음악의 악장",
    "example": "The camera can detect movement in the room.",
    "exampleKo": "그 카메라는 방 안의 움직임을 감지할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회 운동 (social movement)",
        "example": "The campaign grew into a nationwide social movement.",
        "exampleKo": "그 캠페인은 전국적인 사회 운동으로 발전했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "nature": {
    "meaning": "자연 (불가산); 본성, 성격, 사물의 본질·특성",
    "example": "Spending time in nature helps me relax.",
    "exampleKo": "자연 속에서 시간을 보내면 마음이 편안해져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 본질·성격 (the nature of)",
        "example": "We need to understand the nature of the problem before proposing a solution.",
        "exampleKo": "해결책을 제안하기 전에 문제의 본질을 이해해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "object": {
    "meaning": "물체, 대상; 목적; 반대하다 (동사 /əbˈdʒekt/, object to + 명사·동명사)",
    "example": "The scientist examined the object under a microscope.",
    "exampleKo": "과학자는 현미경으로 그 물체를 살펴봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 반대하다 (object to)",
        "example": "Several residents objected to building a new parking lot.",
        "exampleKo": "주민 몇 명은 새 주차장을 만드는 것에 반대했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "목적, 목표 (명사)",
        "example": "The object of the game is to collect as many points as possible.",
        "exampleKo": "게임의 목적은 가능한 한 많은 점수를 모으는 것이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "occasion": {
    "meaning": "특정한 때, 경우; 특별한 행사 (가산); 기회",
    "example": "We save this dish for special occasions.",
    "exampleKo": "우리는 특별한 날에 이 음식을 해 먹어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가끔 (on occasion)",
        "example": "I work from home on occasion when I need to concentrate.",
        "exampleKo": "집중해야 할 일이 있으면 가끔 재택근무를 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~할 때 (on this occasion)",
        "example": "On this occasion, we decided to make an exception.",
        "exampleKo": "이번에는 예외를 두기로 결정했어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit50High, item.word)) return;
    const p = audit50High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit51High = {
  "policy": {
    "meaning": "정책, 방침 (policy on/toward); 보험 계약·증권",
    "example": "The company changed its remote-work policy.",
    "exampleKo": "회사는 원격 근무 정책을 변경했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보험 계약 (insurance policy)",
        "example": "Check whether your insurance policy covers overseas medical expenses.",
        "exampleKo": "보험 계약이 해외 의료비를 보장하는지 확인하세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "정책·방침 (policy on)",
        "example": "The school has a clear policy on mobile phone use.",
        "exampleKo": "그 학교에는 휴대전화 사용에 관한 명확한 방침이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "principle": {
    "meaning": "원칙, 신념, 기본 법칙 (principal은 주요한·교장·원금)",
    "example": "The principle of fairness should guide our decisions.",
    "exampleKo": "공정성의 원칙이 우리의 결정을 이끌어야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원칙적으로, 이론상 (in principle)",
        "example": "I agree with the proposal in principle, but we need to discuss the details.",
        "exampleKo": "원칙적으로 그 제안에 동의하지만 세부 사항은 논의해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "process": {
    "meaning": "과정, 절차, 일련의 단계; 처리하다, 가공하다 (동사)",
    "example": "The application process usually takes about a week.",
    "exampleKo": "신청 절차는 보통 일주일 정도 걸려요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "처리하다 (동사)",
        "example": "The system processes thousands of transactions every day.",
        "exampleKo": "그 시스템은 매일 수천 건의 거래를 처리해요.",
        "exampleReviewed": true
      }
    ]
  },
  "progress": {
    "meaning": "진전, 발전 (불가산; make progress); 진행되다, 발전하다 (동사 /prəˈɡres/)",
    "example": "She has made great progress in learning Korean.",
    "exampleKo": "그녀는 한국어 학습에서 큰 진전을 이뤘어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진행 중인 (in progress)",
        "example": "The renovation is still in progress.",
        "exampleKo": "리모델링 공사는 아직 진행 중이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "진행되다, 발전하다 (동사)",
        "example": "The negotiations progressed more slowly than expected.",
        "exampleKo": "협상은 예상보다 느리게 진행됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "property": {
    "meaning": "재산, 소유물 (집합·불가산); 부동산 (가산); 물질 등의 특성 (가산)",
    "example": "The storm damaged several houses and other property.",
    "exampleKo": "폭풍으로 여러 집과 기타 재산이 피해를 입었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "물리적 특성 (physical properties)",
        "example": "Scientists studied the physical properties of the new material.",
        "exampleKo": "과학자들은 새로운 소재의 물리적 특성을 연구했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "부동산 (가산 명사)",
        "example": "They bought a small property near the station.",
        "exampleKo": "그들은 역 근처의 작은 부동산을 구입했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "range": {
    "meaning": "범위, 폭; 다양한 종류 (a range of); 산맥; 일정 범위에 걸치다 (동사)",
    "example": "This store sells a wide range of outdoor equipment.",
    "exampleKo": "이 가게에서는 다양한 야외 장비를 판매해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~부터 …까지 걸치다 (range from A to B)",
        "example": "Prices range from twenty to fifty dollars.",
        "exampleKo": "가격은 20달러에서 50달러까지 다양해요.",
        "exampleReviewed": true
      }
    ]
  },
  "region": {
    "meaning": "지역, 지방, 일정한 범위의 구역; 신체의 특정 부위",
    "example": "This region is famous for its green tea.",
    "exampleKo": "이 지역은 녹차로 유명해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신체 부위 (the lower back region)",
        "example": "The pain was concentrated in the lower back region.",
        "exampleKo": "통증은 허리 아래쪽에 집중되어 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "regulation": {
    "meaning": "규정, 규제 (가산); 통제·조절 (불가산)",
    "example": "New safety regulations take effect next month.",
    "exampleKo": "새 안전 규정이 다음 달에 시행돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "규정을 준수하다 (comply with regulations)",
        "example": "All manufacturers must comply with safety regulations.",
        "exampleKo": "모든 제조업체는 안전 규정을 준수해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "security": {
    "meaning": "안전, 보안, 경비; 안정감 (불가산); 증권 (복수 securities)",
    "example": "The website uses encryption to improve security.",
    "exampleKo": "그 웹사이트는 보안을 강화하기 위해 암호화를 사용해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고용 안정 (job security)",
        "example": "Many workers value job security as much as salary.",
        "exampleKo": "많은 근로자는 급여만큼 고용 안정도 중요하게 여겨요.",
        "exampleReviewed": true
      }
    ]
  },
  "source": {
    "meaning": "출처, 근원, 공급원; 자료의 제공자; 조달하다 (동사)",
    "example": "Always check the source of information before sharing it.",
    "exampleKo": "정보를 공유하기 전에 반드시 출처를 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 주요 공급원 (a major source of)",
        "example": "Beans are a good source of plant-based protein.",
        "exampleKo": "콩은 식물성 단백질의 좋은 공급원이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "structure": {
    "meaning": "구조, 체계; 구조물, 건축물; 체계적으로 구성하다 (동사)",
    "example": "The engineer checked the structure of the old bridge.",
    "exampleKo": "기술자가 오래된 다리의 구조를 점검했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "체계적으로 구성하다 (동사)",
        "example": "Structure your presentation around three main points.",
        "exampleKo": "세 가지 핵심 내용을 중심으로 발표를 구성하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "survey": {
    "meaning": "설문 조사, 개괄적 조사, 측량 (명사); 조사하다, 둘러보다 (동사 /sərˈveɪ/)",
    "example": "More than 500 people answered the survey.",
    "exampleKo": "500명이 넘는 사람들이 설문조사에 응답했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "설문 조사를 실시하다 (conduct a survey)",
        "example": "The company conducted a survey to measure customer satisfaction.",
        "exampleKo": "그 회사는 고객 만족도를 파악하기 위해 설문 조사를 실시했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "task": {
    "meaning": "과제, 해야 할 일, 맡은 업무; 임무를 맡기다 (동사)",
    "example": "My first task today is replying to customer emails.",
    "exampleKo": "오늘 제 첫 번째 업무는 고객 이메일에 답장하는 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 임무를 맡기다 (be tasked with)",
        "example": "She was tasked with coordinating the event.",
        "exampleKo": "그녀는 행사 진행을 조율하는 임무를 맡았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "theory": {
    "meaning": "이론, 설명 체계; 가설이나 추측 (일상적 의미)",
    "example": "The scientist tested her theory in the laboratory.",
    "exampleKo": "과학자는 실험실에서 자신의 이론을 검증했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이론상 (in theory)",
        "example": "The plan sounds simple in theory, but it may be difficult to implement.",
        "exampleKo": "그 계획은 이론상 간단해 보이지만 실행하기는 어려울 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "threat": {
    "meaning": "위협, 위험 요인; 협박 (threat to / threat of)",
    "example": "Rising sea levels are a threat to coastal towns.",
    "exampleKo": "해수면 상승은 해안 도시들에 위협이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "위협을 가하다 (pose a threat to)",
        "example": "Air pollution poses a threat to public health.",
        "exampleKo": "대기 오염은 공중 보건에 위협이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "topic": {
    "meaning": "주제, 화제, 논의·글의 중심 내용 (topic of)",
    "example": "Our discussion topic today is online privacy.",
    "exampleKo": "오늘 토론 주제는 온라인 개인정보 보호예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화제를 바꾸다 (change the topic)",
        "example": "She changed the topic when the conversation became uncomfortable.",
        "exampleKo": "대화가 불편해지자 그녀는 화제를 바꿨어요.",
        "exampleReviewed": true
      }
    ]
  },
  "view": {
    "meaning": "견해, 관점; 경치, 시야; 보다, 여기다 (동사)",
    "example": "She shared a different view on the problem.",
    "exampleKo": "그녀는 그 문제에 대해 다른 견해를 제시했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 여기다 (view A as B)",
        "example": "Many employers view experience as an asset.",
        "exampleKo": "많은 고용주는 경험을 자산으로 여겨요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경치, 전망 (명사)",
        "example": "Our room has a clear view of the ocean.",
        "exampleKo": "우리 방에서는 바다가 잘 보여요.",
        "exampleReviewed": true
      }
    ]
  },
  "award": {
    "meaning": "상, 수상 내역; 상금·판정에 따른 지급액; 수여하다 (동사)",
    "example": "The student received an award for her science project.",
    "exampleKo": "그 학생은 과학 프로젝트로 상을 받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상을 수여하다 (award A to B)",
        "example": "The committee awarded the scholarship to a local student.",
        "exampleKo": "위원회는 지역 학생 한 명에게 장학금을 수여했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "belief": {
    "meaning": "믿음, 신념; 어떤 것이 사실이라는 생각 (belief in / belief that)",
    "example": "He has a strong belief in the value of education.",
    "exampleKo": "그는 교육의 가치를 굳게 믿어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 믿음 (belief that)",
        "example": "Her belief that everyone can improve shapes her teaching.",
        "exampleKo": "누구나 발전할 수 있다는 그녀의 믿음은 교육 방식에 영향을 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "benefit": {
    "meaning": "이점, 혜택, 이익; 복리후생·수당 (복수 benefits); 이익을 얻다·주다 (동사)",
    "example": "One benefit of walking is improved fitness.",
    "exampleKo": "걷기의 장점 중 하나는 체력이 좋아진다는 것이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로부터 혜택을 얻다 (benefit from)",
        "example": "Small businesses can benefit from lower energy costs.",
        "exampleKo": "소규모 사업체는 에너지 비용 절감의 혜택을 누릴 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "복리후생 (employee benefits)",
        "example": "The company offers generous employee benefits.",
        "exampleKo": "그 회사는 직원들에게 좋은 복리후생을 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "abstraction": {
    "meaning": "추상화, 구체적인 세부 사항에서 핵심 개념을 추출하는 과정; 추상적 개념",
    "example": "Abstraction allows programmers to hide unnecessary implementation details.",
    "exampleKo": "추상화는 프로그래머가 불필요한 구현 세부 사항을 감출 수 있게 해 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "추상적 개념 (an abstraction)",
        "example": "A perfect circle is a mathematical abstraction.",
        "exampleKo": "완벽한 원은 수학적 추상 개념이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "accountability": {
    "meaning": "책무성, 책임을 지고 자신의 행동·결과를 설명할 의무 (불가산; responsibility는 맡은 책임 전반)",
    "example": "Clear responsibilities improve accountability in a team.",
    "exampleKo": "책임을 명확히 정하면 팀의 책임성이 높아져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "책무성 강화 (ensure accountability)",
        "example": "Independent audits help ensure accountability in public institutions.",
        "exampleKo": "독립적인 감사는 공공기관의 책무성을 확보하는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "accumulation": {
    "meaning": "축적, 누적, 점차 쌓이는 과정이나 결과 (accumulation of)",
    "example": "The accumulation of dust can damage the machine.",
    "exampleKo": "먼지가 쌓이면 기계가 손상될 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부채의 누적 (accumulation of debt)",
        "example": "The gradual accumulation of debt made repayment difficult.",
        "exampleKo": "부채가 점차 쌓이면서 상환하기 어려워졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accuracy": {
    "meaning": "정확성, 참값이나 사실에 가까운 정도 (불가산; precision은 정밀성·측정값의 일관성)",
    "example": "We checked the accuracy of the measurements twice.",
    "exampleKo": "우리는 측정값의 정확성을 두 번 확인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 정확성을 높이다",
        "example": "Regular calibration improves the accuracy of the instrument.",
        "exampleKo": "정기적인 교정은 측정 기기의 정확성을 높여요.",
        "exampleReviewed": true
      }
    ]
  },
  "acquisition": {
    "meaning": "획득, 습득; 기업·자산의 인수 (가산)",
    "example": "Language acquisition often begins with listening.",
    "exampleKo": "언어 습득은 흔히 듣기에서 시작돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기업 인수 (an acquisition)",
        "example": "The acquisition gave the company access to new markets.",
        "exampleKo": "그 기업 인수로 회사는 새로운 시장에 진출할 수 있게 됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "지식·기술의 습득",
        "example": "The acquisition of new skills requires regular practice.",
        "exampleKo": "새로운 기술을 습득하려면 꾸준한 연습이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "adaptation": {
    "meaning": "적응, 환경에 맞게 변화하는 과정; 각색, 개작된 작품 (가산)",
    "example": "Adaptation to a new environment takes time.",
    "exampleKo": "새로운 환경에 적응하는 데는 시간이 걸려요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "각색 작품 (an adaptation of)",
        "example": "The film is an adaptation of a bestselling novel.",
        "exampleKo": "그 영화는 베스트셀러 소설을 각색한 작품이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "환경에 대한 적응 (adaptation to)",
        "example": "Adaptation to colder conditions can take several generations.",
        "exampleKo": "더 추운 환경에 적응하는 데는 여러 세대가 걸릴 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "advocacy": {
    "meaning": "옹호, 지지 활동, 특정 권리·정책을 적극적으로 지지하는 행위 (불가산; advocacy for)",
    "example": "Her advocacy helped bring attention to disability rights.",
    "exampleKo": "그녀의 옹호 활동은 장애인 권리에 대한 관심을 높이는 데 도움이 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 위한 옹호 활동",
        "example": "Her advocacy for accessible public transportation led to meaningful changes.",
        "exampleKo": "교통 접근성 향상을 위한 그녀의 활동은 의미 있는 변화를 이끌어 냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "aggregation": {
    "meaning": "집계, 여러 항목을 하나로 모으는 과정; 집합체",
    "example": "The aggregation of data from several schools revealed a trend.",
    "exampleKo": "여러 학교의 데이터를 집계하자 하나의 추세가 드러났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "데이터 집계 (data aggregation)",
        "example": "Data aggregation allows analysts to summarize thousands of individual records.",
        "exampleKo": "데이터 집계를 통해 분석가는 수천 건의 개별 기록을 요약할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ambiguity": {
    "meaning": "모호성, 둘 이상의 해석이 가능하거나 의미가 명확하지 않은 상태",
    "example": "The ambiguity of the instructions caused confusion.",
    "exampleKo": "지시가 모호해서 혼란이 생겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "법적 문구의 모호성",
        "example": "The contract was revised to eliminate ambiguity about payment terms.",
        "exampleKo": "지급 조건의 모호성을 없애기 위해 계약서를 수정했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "두 가지 해석이 가능한 모호성",
        "example": "The ambiguity of the phrase led to two different interpretations.",
        "exampleKo": "그 표현의 모호성 때문에 두 가지 해석이 나왔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "analogy": {
    "meaning": "비유, 유추, 두 대상의 유사점에 근거한 비교 (draw an analogy between)",
    "example": "The teacher used an analogy to explain how the brain works.",
    "exampleKo": "선생님은 뇌의 작동 방식을 설명하려고 비유를 사용하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~사이의 유사성을 비유로 설명하다",
        "example": "The instructor drew an analogy between a computer's memory and a desk.",
        "exampleKo": "강사는 컴퓨터의 메모리를 책상에 비유했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "anatomy": {
    "meaning": "해부학 (불가산); 생물의 해부학적 구조; 대상의 내부 구성",
    "example": "Students examined the anatomy of the human heart.",
    "exampleKo": "학생들은 사람 심장의 해부학적 구조를 살펴봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "해부학을 공부하다",
        "example": "Medical students study human anatomy in their first year.",
        "exampleKo": "의대생들은 1학년 때 인체 해부학을 공부해요.",
        "exampleReviewed": true
      }
    ]
  },
  "anomaly": {
    "meaning": "이상 현상, 예외적 사례, 정상적인 패턴에서 벗어난 것 (가산)",
    "example": "The unusual reading may indicate an anomaly in the system.",
    "exampleKo": "그 특이한 측정값은 시스템의 이상 현상을 나타낼 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통계적 이상 현상 (statistical anomaly)",
        "example": "The researchers investigated a statistical anomaly in the survey results.",
        "exampleKo": "연구진은 설문 결과의 통계적 이상 현상을 조사했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "anticipation": {
    "meaning": "기대, 예상, 앞으로 일어날 일을 기다리는 마음 (불가산)",
    "example": "She waited for the results with nervous anticipation.",
    "exampleKo": "그녀는 긴장과 기대 속에서 결과를 기다렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 예상하여, ~에 대비하여 (in anticipation of)",
        "example": "The store ordered extra stock in anticipation of increased demand.",
        "exampleKo": "그 가게는 수요 증가에 대비해 재고를 추가 주문했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "apparatus": {
    "meaning": "장치, 기구, 특정 목적에 쓰이는 장비; 조직·체계",
    "example": "The laboratory apparatus must be cleaned after each experiment.",
    "exampleKo": "실험 장치는 실험이 끝날 때마다 청소해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "호흡 장치 (breathing apparatus)",
        "example": "Firefighters train with specialized breathing apparatus.",
        "exampleKo": "소방관들은 특수 호흡 장치를 착용하고 훈련해요.",
        "exampleReviewed": true
      }
    ]
  },
  "appraisal": {
    "meaning": "평가, 가치·성과에 대한 판단; 감정 평가",
    "example": "The manager gave a detailed appraisal of my performance.",
    "exampleKo": "관리자는 제 업무 성과에 대해 자세히 평가했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부동산 감정 평가 (property appraisal)",
        "example": "The bank requested an independent appraisal of the property.",
        "exampleKo": "은행은 해당 부동산에 대한 독립적인 감정 평가를 요청했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "arbitration": {
    "meaning": "중재, 분쟁을 제삼자의 판단으로 해결하는 절차 (불가산; mediation은 합의를 돕는 조정)",
    "example": "The two companies agreed to settle the dispute through arbitration.",
    "exampleKo": "두 회사는 중재를 통해 분쟁을 해결하기로 합의했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "중재에 회부하다 (go to arbitration)",
        "example": "The dispute went to arbitration after negotiations failed.",
        "exampleKo": "협상이 결렬된 뒤 분쟁은 중재 절차로 넘어갔어요.",
        "exampleReviewed": true
      }
    ]
  },
  "artifact": {
    "meaning": "인공물, 사람이 만든 물건, 특히 역사적·고고학적 유물; 영상·측정상의 인공적 왜곡 (영국식 artefact)",
    "example": "Archaeologists discovered an ancient artifact near the river.",
    "exampleKo": "고고학자들은 강 근처에서 고대 유물을 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영상의 인공적 왜곡 (image artifact)",
        "example": "Compression can introduce visible artifacts into digital images.",
        "exampleKo": "압축 과정에서 디지털 영상에 눈에 띄는 왜곡이 생길 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assertion": {
    "meaning": "단언, 주장, 사실이라고 강하게 말하는 진술 (가산; assertion that)",
    "example": "His assertion was not supported by any evidence.",
    "exampleKo": "그의 주장은 어떤 증거로도 뒷받침되지 않았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "근거 없는 주장 (unsupported assertion)",
        "example": "The report challenged several unsupported assertions about the policy.",
        "exampleKo": "그 보고서는 정책에 대한 몇 가지 근거 없는 주장에 의문을 제기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assimilation": {
    "meaning": "동화, 흡수, 새로운 문화·지식 등을 받아들여 통합하는 과정 (불가산)",
    "example": "Cultural assimilation can affect a community's traditions.",
    "exampleKo": "문화적 동화는 공동체의 전통에 영향을 줄 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "음운 동화 (phonological assimilation)",
        "example": "Assimilation can occur when neighboring sounds become more similar.",
        "exampleKo": "인접한 소리들이 서로 비슷해질 때 음운 동화가 일어날 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assumption": {
    "meaning": "가정, 추정, 사실로 받아들이는 전제; 책임 등을 맡음",
    "example": "Our plan is based on the assumption that prices will remain stable.",
    "exampleKo": "우리 계획은 가격이 안정적으로 유지될 것이라는 가정에 바탕을 두고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가정하다 (make an assumption)",
        "example": "Don't make assumptions about someone's background based on their appearance.",
        "exampleKo": "외모만 보고 다른 사람의 배경을 단정하지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "attribute": {
    "meaning": "속성, 특성, 자질 (명사 /ˈætrɪbjuːt/); ~을 …의 결과로 여기다 (동사 /əˈtrɪbjuːt/, attribute A to B)",
    "example": "Patience is an important attribute of a good teacher.",
    "exampleKo": "인내심은 좋은 교사의 중요한 자질이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …의 결과로 여기다 (동사)",
        "example": "The researchers attributed the improvement to better training.",
        "exampleKo": "연구진은 향상의 원인이 더 나은 훈련에 있다고 보았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "authenticity": {
    "meaning": "진위, 진품 여부; 진정성, 꾸밈없는 성질 (불가산)",
    "example": "Experts questioned the authenticity of the painting.",
    "exampleKo": "전문가들은 그 그림이 진품인지 의문을 제기했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진위를 확인하다 (verify authenticity)",
        "example": "The museum verified the authenticity of the historical document.",
        "exampleKo": "박물관은 그 역사적 문서의 진위를 확인했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "autonomy": {
    "meaning": "자율성, 독립적으로 판단하고 행동할 권한; 자치 (불가산)",
    "example": "The new policy gives schools greater autonomy.",
    "exampleKo": "새 정책은 학교에 더 큰 자율성을 부여해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "개인의 자율성 (personal autonomy)",
        "example": "The policy respects patients' autonomy in making treatment decisions.",
        "exampleKo": "그 방침은 치료 결정을 내리는 환자의 자율성을 존중해요.",
        "exampleReviewed": true
      }
    ]
  },
  "axiom": {
    "meaning": "공리, 증명 없이 출발점으로 받아들이는 기본 명제; 자명한 원칙",
    "example": "The proof begins with a basic mathematical axiom.",
    "exampleKo": "그 증명은 기본적인 수학 공리에서 시작해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공리를 토대로 하다",
        "example": "The theory rests on a small set of axioms.",
        "exampleKo": "그 이론은 소수의 공리를 토대로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "benchmark": {
    "meaning": "비교·평가의 기준점, 성능 기준; 기준과 비교해 평가하다 (동사)",
    "example": "Last year's sales figures serve as a benchmark for this year's goals.",
    "exampleKo": "지난해 매출 수치는 올해 목표의 기준이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 기준으로 성능을 비교하다 (benchmark against)",
        "example": "The team benchmarked the new system against the previous version.",
        "exampleKo": "팀은 이전 버전을 기준으로 새 시스템의 성능을 비교했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bias": {
    "meaning": "편향, 편견, 특정 방향으로 치우치는 경향; 편향을 일으키다 (동사)",
    "example": "Researchers tried to reduce bias in the survey.",
    "exampleKo": "연구자들은 설문조사의 편향을 줄이려고 노력했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "표본 편향 (sampling bias)",
        "example": "Sampling bias can make survey results unrepresentative of the population.",
        "exampleKo": "표본 편향 때문에 설문 결과가 전체 모집단을 제대로 대표하지 못할 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 대한 편견 (bias against)",
        "example": "The hiring process was redesigned to reduce bias against older applicants.",
        "exampleKo": "고령 지원자에 대한 편견을 줄이기 위해 채용 절차를 재설계했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "calculation": {
    "meaning": "계산, 산출 (가산·불가산); 신중한 계산이나 의도적 판단",
    "example": "There was an error in the final calculation.",
    "exampleKo": "최종 계산에 오류가 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "계산에 따르면 (according to calculations)",
        "example": "According to our calculations, the project will take six months.",
        "exampleKo": "우리 계산에 따르면 프로젝트에는 6개월이 걸릴 거예요.",
        "exampleReviewed": true
      }
    ]
  },
  "capacity": {
    "meaning": "수용량, 용량; 능력, 역량; 생산 능력; 특정 역할·자격",
    "example": "The hall has a seating capacity of 300 people.",
    "exampleKo": "그 홀에는 300명이 앉을 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 능력 (capacity to)",
        "example": "The new battery has the capacity to store more energy.",
        "exampleKo": "새 배터리는 더 많은 에너지를 저장할 수 있는 용량을 갖췄어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~의 자격으로 (in one's capacity as)",
        "example": "She spoke in her capacity as chair of the committee.",
        "exampleKo": "그녀는 위원회 의장의 자격으로 발언했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "categorization": {
    "meaning": "범주화, 분류, 공통 특성에 따라 범주로 나누는 과정",
    "example": "The categorization of the books made them easier to find.",
    "exampleKo": "책을 분류하니 찾기가 더 쉬워졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 따른 분류 (categorization by)",
        "example": "Categorization by difficulty helps learners find suitable exercises.",
        "exampleKo": "난이도에 따른 분류는 학습자가 적합한 연습 문제를 찾는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "causation": {
    "meaning": "인과관계, 어떤 일이 다른 일을 일으키는 관계 (불가산; correlation은 상관관계)",
    "example": "A strong correlation does not necessarily prove causation.",
    "exampleKo": "강한 상관관계가 반드시 인과관계를 증명하는 것은 아니에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인과관계를 확립하다 (establish causation)",
        "example": "Researchers need more evidence to establish causation between the two factors.",
        "exampleKo": "연구진은 두 요인 사이의 인과관계를 확립하기 위해 더 많은 증거가 필요해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "상관관계와 인과관계의 구별",
        "example": "The study found a link between the variables but did not demonstrate causation.",
        "exampleKo": "그 연구는 변수 사이의 연관성을 발견했지만 인과관계를 입증하지는 못했어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit51High, item.word)) return;
    const p = audit51High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit52High = {
  "coefficient": {
    "meaning": "계수, 변수나 항에 곱해지는 수·상수; 특정 관계를 나타내는 수치",
    "example": "In the expression 3x, the coefficient of x is 3.",
    "exampleKo": "3x라는 식에서 x의 계수는 3이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상관계수 (correlation coefficient)",
        "example": "A correlation coefficient close to zero indicates little linear association.",
        "exampleKo": "상관계수가 0에 가까우면 선형적인 관련성이 약하다는 뜻이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "coherence": {
    "meaning": "응집성, 논리적 연결성, 전체가 조리 있게 이어지는 성질 (불가산; consistency는 서로 모순되지 않거나 일정한 성질)",
    "example": "The editor improved the coherence of the argument.",
    "exampleKo": "편집자는 논증이 논리적으로 잘 이어지도록 다듬었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "글의 논리적 연결성",
        "example": "Clear transitions improve the coherence of an essay.",
        "exampleKo": "명확한 연결 표현은 글의 논리적 연결성을 높여요.",
        "exampleReviewed": true
      },
      {
        "meaning": "논리적 연결성과 일관성",
        "example": "The argument lacked coherence even though its individual claims were consistent.",
        "exampleKo": "개별 주장들이 서로 모순되지는 않았지만 논증 전체는 논리적으로 이어지지 않았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "coincidence": {
    "meaning": "우연의 일치, 우연히 동시에 일어난 일 (가산·불가산)",
    "example": "It was a coincidence that we booked the same flight.",
    "exampleKo": "우리가 같은 항공편을 예약한 건 우연이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "우연히 (by coincidence)",
        "example": "By coincidence, we arrived at the station at the same time.",
        "exampleKo": "우연히 우리는 같은 시간에 역에 도착했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "compilation": {
    "meaning": "편집, 편집 과정; 여러 자료를 모은 편집물·모음집; 컴퓨터 코드의 컴파일",
    "example": "This book is a compilation of essays by young writers.",
    "exampleKo": "이 책은 젊은 작가들의 수필을 모은 수필집이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "코드를 컴파일하는 과정",
        "example": "An error occurred during the compilation of the program.",
        "exampleKo": "프로그램을 컴파일하는 과정에서 오류가 발생했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "자료 모음집 (a compilation of)",
        "example": "The album is a compilation of live recordings.",
        "exampleKo": "그 앨범은 라이브 녹음곡을 모은 모음집이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "complexity": {
    "meaning": "복잡성, 복잡한 정도 (불가산); 복잡한 세부 요소 (복수 complexities)",
    "example": "The complexity of the problem surprised the team.",
    "exampleKo": "문제가 예상보다 복잡해서 팀이 놀랐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "계산 복잡도 (computational complexity)",
        "example": "The course introduces the computational complexity of algorithms.",
        "exampleKo": "이 강의는 알고리즘의 계산 복잡도를 소개해요.",
        "exampleReviewed": true
      }
    ]
  },
  "compliance": {
    "meaning": "준수, 규정·요구에 따름 (불가산; compliance with)",
    "example": "The factory was inspected for compliance with safety regulations.",
    "exampleKo": "그 공장은 안전 규정 준수 여부를 점검받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 준수하여 (in compliance with)",
        "example": "The building was designed in compliance with local safety codes.",
        "exampleKo": "그 건물은 지역 안전 규정을 준수하여 설계됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "composition": {
    "meaning": "구성, 성분, 조성; 작문, 작곡, 작품; 구성 방식",
    "example": "Scientists studied the chemical composition of the water.",
    "exampleKo": "과학자들은 물의 화학적 구성을 연구했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "음악 작품, 작곡 (가산)",
        "example": "The orchestra performed a composition by a young musician.",
        "exampleKo": "오케스트라는 젊은 음악가가 작곡한 작품을 연주했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conception": {
    "meaning": "개념, 관념, 이해 방식 (conception of); 착상, 임신의 성립",
    "example": "Our conception of a good education changes over time.",
    "exampleKo": "좋은 교육에 대한 우리의 생각은 시간이 지나면서 달라져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 관념 (conception of)",
        "example": "The novel challenges conventional conceptions of success.",
        "exampleKo": "그 소설은 성공에 대한 기존 관념에 의문을 제기해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "착상, 아이디어의 구상",
        "example": "The conception of the project dates back several years.",
        "exampleKo": "그 프로젝트의 구상은 몇 년 전으로 거슬러 올라가요.",
        "exampleReviewed": true
      }
    ]
  },
  "conformity": {
    "meaning": "규범·관습에 대한 순응, 획일성; 규격·기준과의 일치 (불가산)",
    "example": "The school emphasized conformity rather than creativity.",
    "exampleKo": "그 학교는 창의성보다 획일적인 순응을 강조했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 부합하여 (in conformity with)",
        "example": "The products were manufactured in conformity with industry standards.",
        "exampleKo": "제품은 업계 표준에 부합하도록 제조됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "집단 규범에 순응함",
        "example": "Pressure toward conformity can discourage independent thinking.",
        "exampleKo": "집단에 순응하라는 압력은 독립적인 사고를 위축시킬 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "consistency": {
    "meaning": "일관성, 모순 없이 일정한 성질; 지속적으로 일정한 수준; 물질의 농도·질감",
    "example": "The two reports showed consistency in their findings.",
    "exampleKo": "두 보고서는 연구 결과에서 일관성을 보였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "농도, 점도 (음식 등의 질감)",
        "example": "Add water until the sauce reaches the desired consistency.",
        "exampleKo": "소스가 원하는 농도가 될 때까지 물을 넣으세요.",
        "exampleReviewed": true
      }
    ]
  },
  "constraint": {
    "meaning": "제약, 제한 조건, 행동이나 선택을 제한하는 요소 (가산)",
    "example": "Limited time is our biggest constraint.",
    "exampleKo": "제한된 시간이 우리의 가장 큰 제약이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "예산상의 제약 (budget constraints)",
        "example": "Budget constraints forced us to revise the original plan.",
        "exampleKo": "예산상의 제약 때문에 원래 계획을 수정해야 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "convergence": {
    "meaning": "수렴, 한 지점·값으로 가까워짐; 서로 다른 기술·견해 등이 융합되는 현상",
    "example": "The convergence of the two technologies led to new products.",
    "exampleKo": "두 기술의 융합으로 새로운 제품이 탄생했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수학적 수렴 (convergence of a sequence)",
        "example": "We studied the convergence of an infinite sequence.",
        "exampleKo": "우리는 무한수열의 수렴을 공부했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "correlation": {
    "meaning": "상관관계, 두 변수 사이의 통계적 관련성 (correlation between A and B; 인과관계와는 별개)",
    "example": "The study found a correlation between sleep and memory.",
    "exampleKo": "그 연구는 수면과 기억력 사이의 상관관계를 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "양의 상관관계 (positive correlation)",
        "example": "A positive correlation means that higher values of one variable tend to accompany higher values of another.",
        "exampleKo": "양의 상관관계는 한 변수의 값이 높을수록 다른 변수의 값도 높은 경향이 있음을 뜻해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "상관관계가 인과관계를 뜻하지는 않음",
        "example": "Correlation alone does not establish causation.",
        "exampleKo": "상관관계만으로는 인과관계를 확립할 수 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "criterion": {
    "meaning": "판단·선택·평가의 기준 (단수 criterion, 복수 criteria /kraɪˈtɪriə/)",
    "example": "Cost is one important criterion for choosing a hotel.",
    "exampleKo": "비용은 호텔을 선택할 때 중요한 기준 중 하나예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평가 기준 (복수 criteria)",
        "example": "Applicants must meet all the selection criteria.",
        "exampleKo": "지원자는 모든 선발 기준을 충족해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "deduction": {
    "meaning": "연역적 추론, 전제에서 논리적으로 결론을 도출함; 공제, 차감",
    "example": "The conclusion that whales are vertebrates follows by deduction from the facts that all mammals are vertebrates and whales are mammals.",
    "exampleKo": "모든 포유류가 척추동물이고 고래가 포유류라는 사실에서 고래가 척추동물이라는 결론을 연역적으로 도출할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "세금 공제 (tax deduction)",
        "example": "Some business expenses may qualify for a tax deduction.",
        "exampleKo": "일부 사업 경비는 세금 공제 대상이 될 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "금액에서 공제함 (deduction from)",
        "example": "The deduction from my paycheck was clearly explained.",
        "exampleKo": "급여에서 공제된 금액에 대해 명확한 설명을 들었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deficiency": {
    "meaning": "결핍, 부족 (deficiency in/of); 결함, 불충분한 점",
    "example": "A vitamin deficiency can cause serious health problems.",
    "exampleKo": "비타민 결핍은 심각한 건강 문제를 일으킬 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "철분 결핍 (iron deficiency)",
        "example": "Iron deficiency can lead to anemia.",
        "exampleKo": "철분 결핍은 빈혈로 이어질 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "definition": {
    "meaning": "정의, 용어의 의미 설명; 영상 등의 선명도",
    "example": "Please give a clear definition of the term.",
    "exampleKo": "그 용어의 뜻을 명확히 정의해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고화질 (high definition)",
        "example": "The documentary was filmed in high definition.",
        "exampleKo": "그 다큐멘터리는 고화질로 촬영됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deviation": {
    "meaning": "편차, 기준값에서 벗어남; 규칙·계획에서의 일탈 (deviation from)",
    "example": "The results showed a slight deviation from the expected value.",
    "exampleKo": "측정 결과는 예상값에서 조금 벗어났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "표준편차 (standard deviation)",
        "example": "A larger standard deviation indicates that the values are more spread out around the mean.",
        "exampleKo": "표준편차가 클수록 값들이 평균을 중심으로 더 넓게 퍼져 있다는 뜻이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "discrepancy": {
    "meaning": "불일치, 서로 일치해야 할 수치·기록·설명 사이의 차이 (가산)",
    "example": "We found a discrepancy between the receipt and the bank statement.",
    "exampleKo": "영수증과 은행 거래 내역 사이에서 불일치를 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기록 간 불일치를 해결하다",
        "example": "The accountant investigated the discrepancy between the two records.",
        "exampleKo": "회계사는 두 기록 사이의 불일치를 조사했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "distribution": {
    "meaning": "분포, 값이나 대상이 퍼져 있는 양상; 분배, 배급, 유통",
    "example": "The chart shows the distribution of income across age groups.",
    "exampleKo": "그 도표는 연령대별 소득 분포를 보여 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상품 유통 (product distribution)",
        "example": "The company improved its distribution network to reach rural areas.",
        "exampleKo": "그 회사는 농촌 지역에도 상품을 공급하기 위해 유통망을 개선했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ecosystem": {
    "meaning": "생태계, 생물 공동체와 비생물적 환경이 상호작용하는 체계; 비유적으로 상호 연결된 산업·서비스 환경",
    "example": "Plastic waste can harm the marine ecosystem.",
    "exampleKo": "플라스틱 쓰레기는 해양 생태계에 해를 끼칠 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기술 생태계 (technology ecosystem)",
        "example": "Open standards can support a healthy technology ecosystem.",
        "exampleKo": "개방형 표준은 건전한 기술 생태계 형성에 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "organism": {
    "meaning": "생물, 유기체, 독립적인 살아 있는 개체",
    "example": "The pond is home to many tiny organisms.",
    "exampleKo": "그 연못에는 작은 생물들이 많이 살고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "단세포 생물 (single-celled organism)",
        "example": "An amoeba is a single-celled organism.",
        "exampleKo": "아메바는 단세포 생물이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "specimen": {
    "meaning": "표본, 검체, 연구·검사를 위해 채취하거나 보존한 개체 또는 일부",
    "example": "The scientist labeled each specimen before the experiment.",
    "exampleKo": "과학자는 실험 전에 각 표본에 이름표를 붙였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "혈액 검체 (blood specimen)",
        "example": "The laboratory received a blood specimen for testing.",
        "exampleKo": "검사실은 검사를 위한 혈액 검체를 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "habitat": {
    "meaning": "서식지, 생물이 자연적으로 살아가는 장소나 환경",
    "example": "Protecting the forest helps preserve the animals' habitat.",
    "exampleKo": "숲을 보호하면 동물들의 서식지를 보전하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서식지 감소 (habitat loss)",
        "example": "Habitat loss is a major threat to many wild animals.",
        "exampleKo": "서식지 감소는 많은 야생 동물에게 큰 위협이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "biodiversity": {
    "meaning": "생물 다양성, 유전자·종·생태계 수준의 생물학적 다양성 (불가산)",
    "example": "Biodiversity is important for a healthy ecosystem.",
    "exampleKo": "생물 다양성은 건강한 생태계에 중요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생물 다양성을 보전하다",
        "example": "Restoring wetlands can help conserve biodiversity.",
        "exampleKo": "습지를 복원하면 생물 다양성을 보전하는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "organ": {
    "meaning": "기관, 특정 기능을 수행하는 여러 조직으로 이루어진 신체 구조; 오르간 (악기)",
    "example": "The heart is an organ that pumps blood around the body.",
    "exampleKo": "심장은 온몸으로 혈액을 내보내는 기관이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "오르간 (악기)",
        "example": "She played the organ at the concert.",
        "exampleKo": "그녀는 연주회에서 오르간을 연주했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tissue": {
    "meaning": "조직, 특정 기능을 수행하는 세포와 세포외 성분의 집합; 얇은 종이, 화장지 (가산)",
    "example": "The doctor examined a small sample of tissue.",
    "exampleKo": "의사는 소량의 조직 표본을 검사했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "종이 티슈 (가산)",
        "example": "Could you hand me a tissue?",
        "exampleKo": "티슈 한 장 건네주시겠어요?",
        "exampleReviewed": true
      }
    ]
  },
  "cell": {
    "meaning": "세포, 생물의 기본 구조·기능 단위; 작은 방, 감방; 전지의 단위; 표의 셀",
    "example": "Every living cell needs energy to function.",
    "exampleKo": "모든 살아 있는 세포는 기능하려면 에너지가 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "스프레드시트의 셀",
        "example": "Enter the total amount in the highlighted cell.",
        "exampleKo": "강조 표시된 셀에 총액을 입력하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "molecule": {
    "meaning": "분자, 두 개 이상의 원자가 결합한 전기적으로 중성인 입자 (모든 화합물이 분자로 구성되는 것은 아님)",
    "example": "A water molecule contains two hydrogen atoms and one oxygen atom.",
    "exampleKo": "물 분자는 수소 원자 두 개와 산소 원자 한 개로 이루어져 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "산소 분자",
        "example": "An oxygen molecule contains two oxygen atoms.",
        "exampleKo": "산소 분자 하나는 산소 원자 두 개로 이루어져 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "atom": {
    "meaning": "원자, 화학 원소의 정체성을 유지하는 기본 단위로 원자핵과 전자로 구성됨",
    "example": "An atom is made up of a nucleus and electrons.",
    "exampleKo": "원자는 원자핵과 전자로 이루어져 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원소를 구분하는 원자핵의 양성자 수",
        "example": "Every carbon atom has six protons in its nucleus.",
        "exampleKo": "모든 탄소 원자는 원자핵에 양성자 여섯 개를 가지고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "compound": {
    "meaning": "화합물, 두 종류 이상의 원소가 일정한 비율로 화학 결합한 물질; 복합어·복합체 (명사 /ˈkɑːmpaʊnd/); 악화시키다, 혼합하다, 복리로 계산하다 (동사 /kəmˈpaʊnd/)",
    "example": "Water is a compound of hydrogen and oxygen.",
    "exampleKo": "물은 수소와 산소로 이루어진 화합물이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문제를 더 악화시키다 (동사)",
        "example": "Poor communication compounded the existing problems.",
        "exampleKo": "원활하지 않은 의사소통이 기존 문제를 더 악화시켰어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "화합물과 혼합물의 구분",
        "example": "Unlike a mixture, a pure compound has elements chemically combined in a fixed ratio.",
        "exampleKo": "혼합물과 달리 순수한 화합물은 원소들이 일정한 비율로 화학 결합해 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "particle": {
    "meaning": "입자, 매우 작은 물질의 단위; 물리학의 입자; 문법의 불변화사·소사",
    "example": "A tiny particle of dust landed on the lens.",
    "exampleKo": "작은 먼지 입자 하나가 렌즈 위에 내려앉았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대기 중 미세 입자",
        "example": "Fine particles in the air can affect air quality.",
        "exampleKo": "공기 중 미세 입자는 대기질에 영향을 줄 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "substance": {
    "meaning": "물질, 특정 성질을 가진 물질; 실질, 핵심 내용 (불가산)",
    "example": "The label warns that the substance is harmful if swallowed.",
    "exampleKo": "표시에는 그 물질을 삼키면 해롭다고 경고되어 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실질적인 내용",
        "example": "The speech was impressive in style but lacked substance.",
        "exampleKo": "그 연설은 표현 방식은 인상적이었지만 실질적인 내용이 부족했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "reaction": {
    "meaning": "반응, 자극이나 사건에 대한 반응; 화학 반응, 물질이 화학적으로 변하는 과정",
    "example": "The experiment produced a chemical reaction that released heat.",
    "exampleKo": "그 실험에서는 열을 방출하는 화학 반응이 일어났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 반응 (reaction to)",
        "example": "The audience's reaction to the announcement was positive.",
        "exampleKo": "발표에 대한 청중의 반응은 긍정적이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "catalyst": {
    "meaning": "촉매, 반응 속도를 높이고 반응 전체에서 순소모되지 않는 물질; 변화의 계기·촉진제",
    "example": "A catalyst can speed up a chemical reaction.",
    "exampleKo": "촉매는 화학 반응의 속도를 높일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "변화의 촉진제 (a catalyst for)",
        "example": "The invention became a catalyst for change in the industry.",
        "exampleKo": "그 발명은 업계 변화의 촉진제가 됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "화학 촉매의 작용",
        "example": "A catalyst provides a reaction pathway with lower activation energy.",
        "exampleKo": "촉매는 활성화 에너지가 더 낮은 반응 경로를 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "enzyme": {
    "meaning": "효소, 생화학 반응을 촉진하는 생물학적 촉매 (대부분 단백질이며 일부는 RNA)",
    "example": "An enzyme helps the body break down food.",
    "exampleKo": "효소는 몸이 음식을 분해하도록 도와줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소화 효소 (digestive enzyme)",
        "example": "Digestive enzymes help break down large food molecules into smaller ones.",
        "exampleKo": "소화 효소는 음식의 큰 분자를 더 작은 분자로 분해하는 데 도움을 줘요.",
        "exampleReviewed": true
      },
      {
        "meaning": "효소의 기질 선택성",
        "example": "An enzyme often acts on a particular substrate or a group of related substrates.",
        "exampleKo": "효소는 흔히 특정 기질이나 관련된 기질의 집단에 작용해요.",
        "exampleReviewed": true
      }
    ]
  },
  "protein": {
    "meaning": "단백질, 아미노산 사슬로 이루어진 생체 고분자; 영양소로서의 단백질 (불가산)",
    "example": "Beans are a good source of plant protein.",
    "exampleKo": "콩은 식물성 단백질을 얻기 좋은 식품이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기능성 단백질 (가산)",
        "example": "Hemoglobin is a protein that helps transport oxygen in the blood.",
        "exampleKo": "헤모글로빈은 혈액에서 산소 운반을 돕는 단백질이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "chromosome": {
    "meaning": "염색체, DNA와 결합 단백질 등으로 이루어져 유전 정보를 담는 구조 (세포 생물 기준)",
    "example": "Each chromosome carries genetic information.",
    "exampleKo": "각 염색체에는 유전 정보가 담겨 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "염색체의 수",
        "example": "Most human body cells contain 46 chromosomes.",
        "exampleKo": "대부분의 인간 체세포에는 염색체가 46개 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "gene": {
    "meaning": "유전자, 기능성 RNA나 단백질의 생성 등에 필요한 유전 정보를 담은 DNA 서열 (일부 바이러스는 RNA)",
    "example": "The researchers identified a gene linked to the disease.",
    "exampleKo": "연구자들은 그 질병과 연관된 유전자 하나를 확인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유전자 발현 (gene expression)",
        "example": "Gene expression can vary between different types of cells.",
        "exampleKo": "유전자 발현은 세포 유형에 따라 달라질 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "genetics": {
    "meaning": "유전학, 유전과 생물학적 변이를 연구하는 학문 (단수 취급)",
    "example": "She studies genetics to understand inherited traits.",
    "exampleKo": "그녀는 유전 형질을 이해하기 위해 유전학을 연구해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유전학 연구 분야",
        "example": "Genetics helps explain why some traits run in families.",
        "exampleKo": "유전학은 일부 형질이 가족 내에서 나타나는 이유를 설명하는 데 도움을 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "heredity": {
    "meaning": "유전, 유전 정보가 부모 세대에서 자손에게 전달되는 현상 (불가산; genetics는 이를 연구하는 학문)",
    "example": "Heredity influences some physical characteristics.",
    "exampleKo": "유전은 일부 신체적 특징에 영향을 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유전과 환경",
        "example": "Both heredity and environment can influence an individual's traits.",
        "exampleKo": "유전과 환경은 모두 개인의 형질에 영향을 줄 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "mutation": {
    "meaning": "돌연변이, 유전 물질의 염기서열이나 구조가 변하는 현상 또는 그 변화",
    "example": "A mutation can change the instructions carried by a gene.",
    "exampleKo": "돌연변이는 유전자에 담긴 정보를 바꿀 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유전적 변이의 원천",
        "example": "Mutations can introduce new genetic variation into a population.",
        "exampleKo": "돌연변이는 집단에 새로운 유전적 변이를 만들어 낼 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "돌연변이의 효과는 다양함",
        "example": "A mutation may be harmful, beneficial, or neutral depending on its effects and the environment.",
        "exampleKo": "돌연변이는 그 효과와 환경에 따라 해로울 수도, 유익할 수도, 중립적일 수도 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "evolution": {
    "meaning": "진화, 생물 집단의 유전되는 특성이 여러 세대에 걸쳐 변화하는 과정; 점진적 발전·변화",
    "example": "Evolution explains how populations change over generations.",
    "exampleKo": "진화는 생물 집단이 여러 세대를 거쳐 어떻게 변하는지 설명해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기술의 점진적 변화 (the evolution of)",
        "example": "The exhibition traces the evolution of mobile communication.",
        "exampleKo": "그 전시회는 이동통신 기술의 발전 과정을 보여 줘요.",
        "exampleReviewed": true
      },
      {
        "meaning": "생물 집단 수준의 진화",
        "example": "Evolution occurs in populations over generations, not in individual organisms during their lifetimes.",
        "exampleKo": "진화는 개별 생물의 일생 동안 일어나는 것이 아니라 생물 집단에서 여러 세대에 걸쳐 일어나요.",
        "exampleReviewed": true
      }
    ]
  },
  "fossil": {
    "meaning": "화석, 과거 생물의 보존된 유해·흔적; 화석 연료의 구성 표현 (fossil fuel)",
    "example": "The museum displays a fossil of an ancient fish.",
    "exampleKo": "박물관에는 고대 물고기의 화석이 전시되어 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "흔적 화석 (trace fossil)",
        "example": "A fossilized footprint is an example of a trace fossil.",
        "exampleKo": "화석으로 남은 발자국은 흔적 화석의 한 예예요.",
        "exampleReviewed": true
      }
    ]
  },
  "metabolism": {
    "meaning": "대사, 생물체에서 생명 유지를 위해 일어나는 모든 화학 반응의 총체 (신진대사)",
    "example": "Metabolism includes the chemical reactions that allow organisms to obtain and use energy.",
    "exampleKo": "대사에는 생물이 에너지를 얻고 사용할 수 있도록 하는 화학 반응이 포함돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "세포 대사",
        "example": "Cellular metabolism includes reactions that break down molecules and reactions that build them.",
        "exampleKo": "세포 대사에는 분자를 분해하는 반응과 합성하는 반응이 모두 포함돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "respiration": {
    "meaning": "호흡, 기체 교환·호흡 운동; 세포 호흡, 유기 물질에서 에너지를 얻는 과정 (문맥에 따라)",
    "example": "The researchers measured the fish's rate of respiration.",
    "exampleKo": "연구자들은 물고기의 호흡 속도를 측정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "세포 호흡 (cellular respiration)",
        "example": "Aerobic cellular respiration uses oxygen to help produce ATP.",
        "exampleKo": "유산소 세포 호흡에서는 산소를 이용해 ATP를 생성해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "호흡과 세포 호흡의 구별",
        "example": "In biology, respiration can refer to cellular processes as well as the exchange of respiratory gases.",
        "exampleKo": "생물학에서 호흡은 호흡 기체의 교환뿐 아니라 세포 수준의 과정도 가리킬 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "photosynthesis": {
    "meaning": "광합성, 빛 에너지를 이용해 이산화탄소 등으로부터 유기 물질을 합성하는 과정 (식물·조류·일부 세균)",
    "example": "Plants use light energy to make sugars from carbon dioxide and water through photosynthesis.",
    "exampleKo": "식물은 광합성을 통해 빛 에너지를 이용하여 이산화탄소와 물로부터 당을 만들어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "식물의 광합성에서 산소 방출",
        "example": "In plants, photosynthesis releases oxygen as water molecules are split.",
        "exampleKo": "식물의 광합성에서는 물 분자가 분해되면서 산소가 방출돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "nutrient": {
    "meaning": "영양소, 생물의 생장·유지에 필요한 물질 (가산)",
    "example": "Calcium is an important nutrient for bone health.",
    "exampleKo": "칼슘은 뼈 건강에 중요한 영양소예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "토양의 영양소",
        "example": "Plant roots absorb water and mineral nutrients from the soil.",
        "exampleKo": "식물의 뿌리는 토양에서 물과 무기 영양소를 흡수해요.",
        "exampleReviewed": true
      }
    ]
  },
  "species": {
    "meaning": "종, 생물 분류의 기본 단위 (단수·복수 형태 동일; 생식 가능한 집단 등 정의는 맥락에 따라 다름)",
    "example": "Several species of birds nest in this forest.",
    "exampleKo": "이 숲에는 여러 종의 새가 둥지를 틀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "멸종 위기 종 (endangered species)",
        "example": "The conservation program protects several endangered species.",
        "exampleKo": "그 보전 사업은 여러 멸종 위기 종을 보호해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "단수와 복수의 형태가 같은 명사",
        "example": "This species lives in freshwater, while these two species live in the ocean.",
        "exampleKo": "이 종은 민물에 살지만 이 두 종은 바다에 살아요.",
        "exampleReviewed": true
      }
    ]
  },
  "predator": {
    "meaning": "포식자, 다른 생물을 사냥해 먹는 생물; 비유적으로 다른 사람을 착취하는 사람·조직",
    "example": "The fox is a predator that hunts small animals.",
    "exampleKo": "여우는 작은 동물을 사냥하는 포식자예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "포식자와 먹이 (predator and prey)",
        "example": "Camouflage can help prey avoid detection by predators.",
        "exampleKo": "위장은 피식자가 포식자에게 발견되는 것을 피하는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit52High, item.word)) return;
    const p = audit52High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit53High = {
  "prey": {
    "meaning": "먹이, 피식자 (보통 불가산·집합 명사); 희생양; ~을 사냥하다·착취하다 (prey on)",
    "example": "The owl watched its prey from a high branch.",
    "exampleKo": "올빼미는 높은 나뭇가지에서 먹잇감을 지켜봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 먹이로 사냥하다 (prey on)",
        "example": "Owls prey on small mammals and other animals.",
        "exampleKo": "올빼미는 작은 포유류와 다른 동물을 사냥해 먹어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~의 희생양이 되다 (fall prey to)",
        "example": "Some consumers fall prey to misleading advertisements.",
        "exampleKo": "일부 소비자는 오해를 부르는 광고의 피해를 입어요.",
        "exampleReviewed": true
      }
    ]
  },
  "parasite": {
    "meaning": "기생 생물, 숙주에서 또는 숙주 안에서 살며 이익을 얻고 숙주에게 해를 끼치는 생물; 기생충",
    "example": "The veterinarian found a parasite in the dog's fur.",
    "exampleKo": "수의사는 개의 털에서 기생충을 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "숙주와 기생 생물",
        "example": "A parasite depends on its host for resources such as nutrients.",
        "exampleKo": "기생 생물은 영양분 같은 자원을 숙주에게 의존해요.",
        "exampleReviewed": true
      }
    ]
  },
  "microbe": {
    "meaning": "미생물, 육안으로 보기 어려운 미세한 생물 (넓은 용례에서는 바이러스도 포함)",
    "example": "Not every microbe causes disease.",
    "exampleKo": "모든 미생물이 질병을 일으키는 것은 아니에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유익한 미생물",
        "example": "Many microbes in the soil help break down organic matter.",
        "exampleKo": "토양의 많은 미생물은 유기물을 분해하는 데 도움을 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "bacterium": {
    "meaning": "세균 한 개체, 핵막으로 둘러싸인 핵이 없는 단세포 생물 (단수 bacterium, 복수 bacteria /bækˈtɪriə/)",
    "example": "A single bacterium can reproduce under suitable conditions.",
    "exampleKo": "세균 한 개체도 조건이 맞으면 증식할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "복수형 bacteria",
        "example": "Some bacteria help us digest food.",
        "exampleKo": "일부 세균은 우리가 음식을 소화하도록 도와줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "virus": {
    "meaning": "바이러스, 유전 물질과 단백질 외피 등을 갖고 숙주 세포에서 증식하는 감염성 입자; 컴퓨터 바이러스",
    "example": "The virus spreads mainly through close contact.",
    "exampleKo": "그 바이러스는 주로 밀접한 접촉을 통해 퍼져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "숙주 세포 내 증식",
        "example": "A virus relies on a host cell to make new copies of itself.",
        "exampleKo": "바이러스는 자신의 복제본을 만들기 위해 숙주 세포에 의존해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "컴퓨터 바이러스",
        "example": "The software detected a computer virus on the device.",
        "exampleKo": "소프트웨어가 기기에서 컴퓨터 바이러스를 발견했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "immunity": {
    "meaning": "면역, 감염원 등에 대한 방어 능력·상태 (불가산); 법적 면책·면제",
    "example": "Vaccination can help the body build immunity.",
    "exampleKo": "예방접종은 몸이 면역력을 형성하는 데 도움이 될 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "법적 면책 (immunity from prosecution)",
        "example": "The witness was granted immunity from prosecution.",
        "exampleKo": "그 증인은 형사 기소를 면제받았어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 대한 면역 (immunity to)",
        "example": "Immunity to one strain does not always protect against another.",
        "exampleKo": "한 균주나 변이형에 대한 면역이 다른 유형에 대해서도 항상 보호 효과를 내는 것은 아니에요.",
        "exampleReviewed": true
      }
    ]
  },
  "antibody": {
    "meaning": "항체, 특정 항원을 인식해 결합하는 면역 단백질 (복수 antibodies)",
    "example": "The test looks for a specific antibody in the blood.",
    "exampleKo": "그 검사는 혈액에서 특정 항체를 찾아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "항원과 항체의 결합",
        "example": "An antibody can bind to a specific antigen.",
        "exampleKo": "항체는 특정 항원에 결합할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "infection": {
    "meaning": "감염, 병원체가 숙주에 침입하여 증식하는 과정·상태; 감염증 (가산·불가산)",
    "example": "The doctor checked the wound for signs of infection.",
    "exampleKo": "의사는 상처에 감염 징후가 있는지 살펴봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "감염과 증상의 구별",
        "example": "An infection can occur without noticeable symptoms.",
        "exampleKo": "감염이 발생해도 뚜렷한 증상이 없을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "diagnosis": {
    "meaning": "진단, 증상·검사 결과 등을 통해 질환이나 문제를 판단함 또는 그 결과 (복수 diagnoses /ˌdaɪəɡˈnoʊsiːz/)",
    "example": "An accurate diagnosis helps doctors choose the right treatment.",
    "exampleKo": "정확한 진단은 의사가 적절한 치료를 선택하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진단을 내리다 (make a diagnosis)",
        "example": "The doctor reviewed the test results before making a diagnosis.",
        "exampleKo": "의사는 진단을 내리기 전에 검사 결과를 검토했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "복수 diagnoses",
        "example": "The study compared the initial and final diagnoses.",
        "exampleKo": "그 연구는 초기 진단과 최종 진단을 비교했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "symptom": {
    "meaning": "증상, 환자가 느끼거나 경험하는 질환의 징후 (의학에서 sign은 객관적으로 관찰되는 징후); 문제의 징후",
    "example": "A persistent cough can be a symptom of several illnesses.",
    "exampleKo": "지속적인 기침은 여러 질병의 증상일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "증상과 객관적 징후",
        "example": "Fatigue is a symptom that cannot always be measured directly.",
        "exampleKo": "피로감은 항상 직접 측정할 수 있는 것은 아닌 증상이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "비유적인 문제의 징후",
        "example": "Frequent delays may be a symptom of poor planning.",
        "exampleKo": "잦은 지연은 계획이 부실하다는 징후일 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "therapy": {
    "meaning": "치료, 질환·기능 문제를 개선하거나 관리하는 치료 과정; 심리 치료 (가산·불가산)",
    "example": "After the injury, she attended physical therapy twice a week.",
    "exampleKo": "그녀는 부상 후 일주일에 두 번 물리 치료를 받았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "언어 치료 (speech therapy)",
        "example": "The child received speech therapy to improve communication skills.",
        "exampleKo": "그 아이는 의사소통 능력을 향상하기 위해 언어 치료를 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "vaccine": {
    "meaning": "백신, 특정 감염원 등에 대한 면역 반응을 유도하도록 만든 제제 (vaccination은 접종 행위)",
    "example": "The clinic explained when the vaccine would be available.",
    "exampleKo": "진료소에서는 백신을 언제 접종할 수 있는지 설명했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "백신과 면역 반응",
        "example": "A vaccine can train the immune system to recognize a pathogen.",
        "exampleKo": "백신은 면역계가 병원체를 인식하도록 훈련하는 데 도움을 줄 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "genome": {
    "meaning": "유전체, 생물이나 바이러스 등이 가진 유전 물질 전체",
    "example": "Researchers compared the genomes of two closely related species.",
    "exampleKo": "연구진은 서로 가까운 관계에 있는 두 종의 유전체를 비교했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유전체 염기서열 분석 (genome sequencing)",
        "example": "Genome sequencing can reveal differences in genetic material.",
        "exampleKo": "유전체 염기서열 분석을 통해 유전 물질의 차이를 확인할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "observatory": {
    "meaning": "관측소, 천문대, 천체나 자연 현상 등을 관측하는 시설",
    "example": "We visited the observatory to see Saturn through a telescope.",
    "exampleKo": "우리는 망원경으로 토성을 보려고 천문대를 방문했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기상 관측소 (weather observatory)",
        "example": "The weather observatory records atmospheric conditions throughout the year.",
        "exampleKo": "기상 관측소는 일 년 내내 대기 상태를 기록해요.",
        "exampleReviewed": true
      }
    ]
  },
  "microscope": {
    "meaning": "현미경, 작은 대상을 확대하여 관찰하는 기구",
    "example": "The student examined a leaf under the microscope.",
    "exampleKo": "학생은 현미경으로 나뭇잎을 관찰했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전자 현미경 (electron microscope)",
        "example": "An electron microscope can reveal structures too small for a conventional light microscope to resolve.",
        "exampleKo": "전자 현미경은 일반 광학 현미경으로 구분하기 어려운 작은 구조를 보여 줄 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "asteroid": {
    "meaning": "소행성, 주로 암석이나 금속으로 이루어져 태양 주위를 도는 작은 천체",
    "example": "An asteroid can orbit the Sun for millions of years.",
    "exampleKo": "소행성은 수백만 년 동안 태양 주위를 공전할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소행성대 (asteroid belt)",
        "example": "Many asteroids orbit the Sun between Mars and Jupiter.",
        "exampleKo": "많은 소행성이 화성과 목성 사이에서 태양 주위를 공전해요.",
        "exampleReviewed": true
      }
    ]
  },
  "observation": {
    "meaning": "관찰, 관측 (가산·불가산); 관찰을 통해 얻은 사실이나 의견",
    "example": "Three hours of observation revealed several patterns in the birds' behavior.",
    "exampleKo": "세 시간 동안 관찰한 결과 새들의 행동에서 몇 가지 패턴이 드러났어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관찰에 근거한 의견 (an observation)",
        "example": "She made an interesting observation about the data.",
        "exampleKo": "그녀는 데이터를 보고 흥미로운 점을 지적했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "measurement": {
    "meaning": "측정, 길이·양 등을 정해진 단위로 알아내는 과정; 측정값·치수 (가산)",
    "example": "The first measurement was incorrect, so we tried again.",
    "exampleKo": "첫 번째 측정값이 잘못되어 다시 측정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "측정의 불확도 (measurement uncertainty)",
        "example": "Every measurement has some degree of uncertainty.",
        "exampleKo": "모든 측정값에는 어느 정도의 불확도가 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "variable": {
    "meaning": "변수, 값이 달라질 수 있는 양·요소; 변하기 쉬운 (형용사)",
    "example": "Temperature was the only variable we changed in the experiment.",
    "exampleKo": "실험에서 우리가 바꾼 변수는 온도뿐이었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독립 변수 (independent variable)",
        "example": "In a controlled experiment, the researcher may deliberately change the independent variable.",
        "exampleKo": "통제 실험에서는 연구자가 독립 변수를 의도적으로 바꿀 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "변하기 쉬운 (형용사)",
        "example": "Weather conditions are highly variable in this region.",
        "exampleKo": "이 지역의 기상 조건은 변화가 심해요.",
        "exampleReviewed": true
      }
    ]
  },
  "parameter": {
    "meaning": "매개변수, 모형·함수 등의 성질을 정하는 값; 통계에서 모집단을 나타내는 수치; 한계·조건 (복수 parameters)",
    "example": "We adjusted one parameter to improve the model's accuracy.",
    "exampleKo": "모형의 정확도를 높이려고 매개변수 하나를 조정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "모집단 모수 (통계학)",
        "example": "The population mean is a parameter that can be estimated from a sample.",
        "exampleKo": "모평균은 표본으로 추정할 수 있는 모집단의 모수예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "조건·범위 (복수 parameters)",
        "example": "The team agreed on the parameters of the project before starting.",
        "exampleKo": "팀은 시작하기 전에 프로젝트의 범위와 조건에 합의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "replication": {
    "meaning": "복제, 동일하거나 유사한 사본을 만드는 과정; 반복 연구, 독립적인 자료 수집 등을 통해 기존 연구 결과를 재검증하는 과정 (분야별 정의 차이 있음)",
    "example": "Independent replication of the study produced similar results.",
    "exampleKo": "독립적으로 그 연구를 반복했을 때 비슷한 결과가 나왔어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "DNA 복제 (DNA replication)",
        "example": "DNA replication produces copies of genetic information before cell division.",
        "exampleKo": "DNA 복제는 세포 분열 전에 유전 정보의 복제본을 만들어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "연구 결과의 독립적 재검증",
        "example": "Replication with new data can help test whether a finding is robust.",
        "exampleKo": "새로운 자료를 이용한 반복 연구는 연구 결과가 견고한지 검증하는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "inference": {
    "meaning": "추론, 증거나 전제에서 결론을 이끌어 냄; 도출된 결론",
    "example": "Her inference was based on the evidence collected at the site.",
    "exampleKo": "그녀의 추론은 현장에서 수집한 증거를 바탕으로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통계적 추론 (statistical inference)",
        "example": "Statistical inference uses sample data to draw conclusions about a population.",
        "exampleKo": "통계적 추론은 표본 자료를 활용해 모집단에 관한 결론을 도출해요.",
        "exampleReviewed": true
      }
    ]
  },
  "interpretation": {
    "meaning": "해석, 의미·결과를 이해하고 설명하는 방식; 통역; 작품의 표현·해석",
    "example": "Different readers may offer a different interpretation of the poem.",
    "exampleKo": "독자마다 그 시를 다르게 해석할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결과의 해석 (interpretation of results)",
        "example": "The interpretation of the results depends on the assumptions of the model.",
        "exampleKo": "결과의 해석은 모형의 가정에 따라 달라져요.",
        "exampleReviewed": true
      }
    ]
  },
  "methodology": {
    "meaning": "방법론, 연구 방법을 선택·적용하는 원리와 체계 (method는 개별 방법)",
    "example": "The report explains the research methodology in detail.",
    "exampleKo": "그 보고서는 연구 방법론을 자세히 설명해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 방법론의 적절성",
        "example": "The reviewers questioned whether the methodology was appropriate for the research question.",
        "exampleKo": "심사자들은 연구 질문에 그 방법론이 적절한지 의문을 제기했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "procedure": {
    "meaning": "절차, 정해진 순서에 따른 수행 방식; 의료 처치·시술 (가산)",
    "example": "Follow the safety procedure before starting the machine.",
    "exampleKo": "기계를 작동하기 전에 안전 절차를 따르세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의료 시술 (medical procedure)",
        "example": "The nurse explained what to expect during the procedure.",
        "exampleKo": "간호사는 시술 중 어떤 일이 진행되는지 설명했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "protocol": {
    "meaning": "규약, 정해진 절차·지침의 체계; 통신 규약; 외교 의전",
    "example": "The laboratory updated its protocol for handling samples.",
    "exampleKo": "연구실은 시료 취급 규약을 개정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통신 규약 (communication protocol)",
        "example": "The devices use a common protocol to exchange data.",
        "exampleKo": "기기들은 공통 통신 규약을 사용하여 데이터를 교환해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "외교 의전",
        "example": "Diplomatic protocol determines the order of official introductions.",
        "exampleKo": "외교 의전은 공식 소개의 순서를 정해요.",
        "exampleReviewed": true
      }
    ]
  },
  "statistic": {
    "meaning": "통계 수치, 표본 자료로 계산한 수치 (가산; statistics는 통계 자료 또는 통계학)",
    "example": "One statistic in the report surprised the committee.",
    "exampleKo": "보고서의 한 통계 수치가 위원들을 놀라게 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "표본 통계량 (sample statistic)",
        "example": "The sample mean is a statistic used to estimate the population mean.",
        "exampleKo": "표본 평균은 모평균을 추정하는 데 사용하는 통계량이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "통계학 (statistics, 학문명 단수 취급)",
        "example": "Statistics is essential for interpreting research data.",
        "exampleKo": "통계학은 연구 자료를 해석하는 데 필수적이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "probability": {
    "meaning": "확률, 사건이 일어날 가능성을 0 이상 1 이하의 수로 나타낸 것; 일어날 가능성",
    "example": "The probability of rain increases in the afternoon.",
    "exampleKo": "오후에는 비가 올 확률이 높아져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "확률 계산",
        "example": "For a fair coin, the probability of getting heads is one half.",
        "exampleKo": "공정한 동전에서 앞면이 나올 확률은 2분의 1이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "algorithm": {
    "meaning": "알고리즘, 문제 해결이나 계산을 위한 명확한 단계별 절차",
    "example": "The new algorithm sorts the photos by date.",
    "exampleKo": "새 알고리즘은 사진을 날짜별로 정렬해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "탐색 알고리즘 (search algorithm)",
        "example": "A search algorithm can help locate a particular item in a collection.",
        "exampleKo": "탐색 알고리즘은 자료 모음에서 특정 항목을 찾는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "database": {
    "meaning": "데이터베이스, 체계적으로 정리되어 검색·관리가 가능한 데이터의 집합",
    "example": "The hospital stores patient appointments in a secure database.",
    "exampleKo": "병원은 환자 예약 정보를 보안이 강화된 데이터베이스에 저장해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "데이터베이스를 조회하다 (query a database)",
        "example": "The application queries the database to retrieve the user's order history.",
        "exampleKo": "앱은 사용자의 주문 내역을 가져오기 위해 데이터베이스를 조회해요.",
        "exampleReviewed": true
      }
    ]
  },
  "simulation": {
    "meaning": "모의실험, 시뮬레이션, 실제 또는 가상의 과정·체계를 모형으로 재현함",
    "example": "A computer simulation showed how the storm might move.",
    "exampleKo": "컴퓨터 모의실험으로 폭풍이 어떻게 이동할지 살펴봤어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "훈련용 시뮬레이션",
        "example": "Pilots use a flight simulation to practice handling emergencies.",
        "exampleKo": "조종사들은 비행 시뮬레이션을 이용해 비상 상황 대처를 연습해요.",
        "exampleReviewed": true
      }
    ]
  },
  "innovation": {
    "meaning": "혁신, 새로운 아이디어·방법의 도입과 실용화 (불가산); 새로운 제품·방법 (가산)",
    "example": "The company encourages innovation by supporting new ideas.",
    "exampleKo": "그 회사는 새로운 아이디어를 지원해 혁신을 장려해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기술 혁신 (technological innovation)",
        "example": "Technological innovation can improve the efficiency of public transportation.",
        "exampleKo": "기술 혁신은 대중교통의 효율을 높일 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "infrastructure": {
    "meaning": "기반 시설, 사회·조직·서비스가 작동하는 데 필요한 기본 구조와 설비 (불가산)",
    "example": "The city invested in infrastructure such as bridges and water pipes.",
    "exampleKo": "시는 교량과 수도관 같은 기반 시설에 투자했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "디지털 기반 시설 (digital infrastructure)",
        "example": "Reliable digital infrastructure is essential for online education.",
        "exampleKo": "안정적인 디지털 기반 시설은 온라인 교육에 필수적이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "emission": {
    "meaning": "배출, 방출, 빛·열·기체 등의 방출 과정; 배출물 (복수 emissions)",
    "example": "The new engine produces lower carbon dioxide emissions than the old one under the same test conditions.",
    "exampleKo": "같은 시험 조건에서 새 엔진은 기존 엔진보다 이산화탄소 배출량이 적어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "온실가스 배출 (greenhouse gas emissions)",
        "example": "The city aims to reduce greenhouse gas emissions from transportation.",
        "exampleKo": "시는 교통수단에서 발생하는 온실가스 배출량을 줄이는 것을 목표로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "pollutant": {
    "meaning": "오염 물질, 환경에 들어가 유해한 영향을 일으킬 수 있는 물질 (가산; pollution은 오염 현상)",
    "example": "The filter removes a harmful pollutant from the water.",
    "exampleKo": "그 필터는 물속의 유해한 오염 물질을 제거해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대기 오염 물질 (air pollutant)",
        "example": "Nitrogen dioxide is an air pollutant produced during combustion.",
        "exampleKo": "이산화질소는 연소 과정에서 발생하는 대기 오염 물질이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "contamination": {
    "meaning": "오염, 원하지 않는 물질·미생물 등이 섞여 순도나 안전성이 저하되는 현상 (불가산)",
    "example": "The factory closed the well after signs of water contamination appeared.",
    "exampleKo": "물 오염 징후가 나타나자 공장은 우물을 폐쇄했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교차 오염 (cross-contamination)",
        "example": "Separate cutting boards can help prevent cross-contamination in the kitchen.",
        "exampleKo": "도마를 따로 사용하면 주방에서 교차 오염을 예방하는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conservation": {
    "meaning": "보전, 보호, 자원을 신중하게 이용·관리함; 물리량의 보존",
    "example": "Wildlife conservation requires cooperation across borders.",
    "exampleKo": "야생동물 보존에는 국경을 넘는 협력이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "에너지 보존 (conservation of energy)",
        "example": "The law of conservation of energy states that energy cannot be created or destroyed.",
        "exampleKo": "에너지 보존 법칙에 따르면 에너지는 새로 생기거나 없어지지 않아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "천연자원 보전 (resource conservation)",
        "example": "Water conservation becomes especially important during a drought.",
        "exampleKo": "가뭄에는 물 자원 보전이 특히 중요해져요.",
        "exampleReviewed": true
      }
    ]
  },
  "degradation": {
    "meaning": "악화, 품질·기능의 저하; 물질의 분해 (불가산)",
    "example": "Soil degradation has reduced the farm's crop yields.",
    "exampleKo": "토양 악화로 농장의 작물 수확량이 줄었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생분해 과정 (biological degradation)",
        "example": "Biological degradation can break down some organic materials.",
        "exampleKo": "생물학적 분해 과정에서는 일부 유기 물질이 분해될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deforestation": {
    "meaning": "산림 파괴, 산림이 다른 토지 용도로 전환되거나 장기적으로 사라지는 현상 (모든 벌목을 뜻하지 않음; 불가산)",
    "example": "Deforestation threatens the habitats of many animals.",
    "exampleKo": "산림 파괴는 많은 동물의 서식지를 위협해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "산림 파괴의 영향",
        "example": "Deforestation can reduce biodiversity and disrupt local water cycles.",
        "exampleKo": "산림 파괴는 생물 다양성을 감소시키고 지역의 물 순환을 교란할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "erosion": {
    "meaning": "침식, 물·바람·얼음 등에 의해 암석이나 토양이 깎이고 이동하는 과정; 점진적 약화",
    "example": "Heavy rain caused erosion along the riverbank.",
    "exampleKo": "폭우로 강둑을 따라 토양 침식이 발생했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신뢰의 점진적 약화 (erosion of trust)",
        "example": "Repeated broken promises led to an erosion of trust.",
        "exampleKo": "반복된 약속 위반으로 신뢰가 점차 약해졌어요.",
        "exampleReviewed": true
      }
    ]
  },
  "precipitation": {
    "meaning": "강수, 대기에서 지표로 떨어지는 비·눈·우박 등; 강수량; 화학의 침전·석출 과정",
    "example": "The weather report predicts little precipitation this weekend.",
    "exampleKo": "일기예보에 따르면 이번 주말에는 강수량이 적을 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학적 침전 (precipitation)",
        "example": "Precipitation can occur when dissolved ions form an insoluble solid.",
        "exampleKo": "용액에 녹아 있는 이온들이 불용성 고체를 형성하면 침전이 일어날 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "강수에는 비뿐 아니라 눈도 포함",
        "example": "Snow accounts for much of the annual precipitation in this mountain region.",
        "exampleKo": "이 산악 지역의 연간 강수량 중 상당 부분은 눈이 차지해요.",
        "exampleReviewed": true
      }
    ]
  },
  "carbon": {
    "meaning": "탄소, 원자번호 6인 화학 원소 (C); 환경 문맥에서 탄소 배출의 약칭",
    "example": "Carbon is present in all living things.",
    "exampleKo": "탄소는 모든 생명체에 존재해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "탄소 순환 (carbon cycle)",
        "example": "The carbon cycle describes how carbon moves among the atmosphere, oceans, land, and living organisms.",
        "exampleKo": "탄소 순환은 탄소가 대기·해양·육지·생물 사이를 어떻게 이동하는지 설명해요.",
        "exampleReviewed": true
      }
    ]
  },
  "sustainability": {
    "meaning": "지속 가능성, 환경·사회·경제적 조건을 고려하여 장기적으로 유지할 수 있는 성질 (불가산)",
    "example": "The school discussed sustainability and ways to reduce waste.",
    "exampleKo": "학교에서는 지속 가능성과 쓰레기를 줄이는 방법을 논의했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "재정적 지속 가능성 (financial sustainability)",
        "example": "The organization needs a plan to ensure its financial sustainability.",
        "exampleKo": "그 단체는 재정적 지속 가능성을 확보할 계획이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "geology": {
    "meaning": "지질학, 지구의 물질·구조·역사와 이를 변화시키는 과정을 연구하는 학문; 특정 지역의 지질",
    "example": "She studied geology to learn how mountains form.",
    "exampleKo": "그녀는 산이 형성되는 과정을 배우려고 지질학을 공부했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지역의 지질 (the geology of)",
        "example": "The geology of the region includes layers of volcanic rock.",
        "exampleKo": "그 지역의 지질에는 화산암층이 포함돼 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tectonics": {
    "meaning": "지구조학, 지각·암석권의 구조와 변형·운동을 다루는 분야; plate tectonics는 판구조론",
    "example": "Plate tectonics helps explain why earthquakes occur.",
    "exampleKo": "판구조론은 지진이 발생하는 이유를 설명하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "판구조론 (plate tectonics)",
        "example": "Plate tectonics explains how large plates of the lithosphere move and interact.",
        "exampleKo": "판구조론은 암석권의 큰 판들이 어떻게 이동하고 상호작용하는지 설명해요.",
        "exampleReviewed": true
      }
    ]
  },
  "mineral": {
    "meaning": "광물, 자연적으로 형성된 고체로서 일반적으로 무기물이며 특정 화학 조성과 규칙적인 내부 구조를 갖는 물질; 영양학의 무기질",
    "example": "The museum displayed a rare mineral found deep underground.",
    "exampleKo": "박물관에는 지하 깊은 곳에서 발견된 희귀 광물이 전시돼 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영양소로서의 무기질",
        "example": "Iron is a mineral that the human body needs in small amounts.",
        "exampleKo": "철은 인체에 소량 필요한 무기질이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "sediment": {
    "meaning": "퇴적물, 물·바람 등으로 운반되어 쌓이거나 가라앉은 입자·물질 (주로 불가산)",
    "example": "The river carried sediment into the lake after the flood.",
    "exampleKo": "홍수 뒤 강물이 퇴적물을 호수로 실어 날랐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "호수의 퇴적물",
        "example": "Layers of sediment can preserve evidence of past environmental conditions.",
        "exampleKo": "퇴적물층은 과거 환경 상태의 증거를 보존할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "volcano": {
    "meaning": "화산, 마그마·기체 등이 지표로 나오는 통로와 그 주변 지형 (복수 volcanoes 또는 volcanos)",
    "example": "Scientists are monitoring the volcano for signs of activity.",
    "exampleKo": "과학자들은 화산 활동의 징후가 있는지 관찰하고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화산 분출 (volcanic eruption)",
        "example": "An active volcano can release gases even when it is not erupting.",
        "exampleKo": "활화산은 분출하지 않을 때도 기체를 방출할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "earthquake": {
    "meaning": "지진, 주로 단층에서 갑작스럽게 에너지가 방출되어 지면이 흔들리는 현상 (가산)",
    "example": "The earthquake damaged several old buildings in the town.",
    "exampleKo": "지진으로 그 마을의 오래된 건물 여러 채가 파손됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지진의 규모와 진도",
        "example": "An earthquake's magnitude measures its size, while shaking intensity can vary by location.",
        "exampleKo": "지진의 규모는 지진 자체의 크기를 나타내지만 흔들림의 진도는 장소에 따라 달라질 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "astronomy": {
    "meaning": "천문학, 천체와 우주 현상을 과학적으로 연구하는 학문 (astrology는 점성술)",
    "example": "His interest in astronomy began when he saw a meteor shower.",
    "exampleKo": "그는 유성우를 본 뒤 천문학에 관심을 갖게 됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관측 천문학 (observational astronomy)",
        "example": "Observational astronomy relies on data collected from telescopes and other instruments.",
        "exampleKo": "관측 천문학은 망원경과 기타 관측 기기에서 수집한 자료를 활용해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "천문학과 점성술 구별",
        "example": "Astronomy studies celestial objects using scientific methods, unlike astrology.",
        "exampleKo": "천문학은 점성술과 달리 과학적 방법으로 천체를 연구해요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit53High, item.word)) return;
    const p = audit53High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit54High = {
  "galaxy": {
    "meaning": "은하, 별·가스·먼지 등이 중력으로 묶인 거대한 천체 집단 (복수 galaxies)",
    "example": "Our solar system is part of the Milky Way galaxy.",
    "exampleKo": "우리 태양계는 우리은하에 속해 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "우리은하와 다른 은하",
        "example": "The Andromeda Galaxy is one of the nearest large galaxies to the Milky Way.",
        "exampleKo": "안드로메다은하는 우리은하에서 가장 가까운 대형 은하 중 하나예요.",
        "exampleReviewed": true
      }
    ]
  },
  "exoplanet": {
    "meaning": "외계 행성, 태양계 밖에 있는 행성 (extrasolar planet)",
    "example": "Astronomers discovered an exoplanet orbiting a distant star.",
    "exampleKo": "천문학자들은 먼 별 주위를 도는 외계 행성을 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "외계 행성 탐색",
        "example": "Astronomers can detect some exoplanets by observing changes in a star's brightness.",
        "exampleKo": "천문학자들은 별의 밝기 변화를 관측하여 일부 외계 행성을 발견할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "orbit": {
    "meaning": "궤도, 천체나 물체가 다른 천체 주위를 도는 경로; 공전하다 (동사)",
    "example": "The satellite entered a stable orbit around Earth.",
    "exampleKo": "위성이 지구 주위의 안정적인 궤도에 진입했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~주위를 공전하다 (orbit + 목적어)",
        "example": "Earth orbits the Sun once a year.",
        "exampleKo": "지구는 1년에 한 번 태양 주위를 공전해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "궤도에 진입하다 (enter orbit)",
        "example": "The spacecraft entered orbit after a successful launch.",
        "exampleKo": "우주선은 성공적으로 발사된 뒤 궤도에 진입했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "gravity": {
    "meaning": "중력, 질량을 가진 물체 사이에 작용하는 인력; 심각성, 중대함 (불가산)",
    "example": "Gravity keeps the Moon moving around Earth.",
    "exampleKo": "중력은 달이 지구 주위를 돌게 하는 힘이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상황의 심각성 (gravity of)",
        "example": "They did not fully understand the gravity of the situation.",
        "exampleKo": "그들은 상황의 심각성을 충분히 이해하지 못했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "중력과 무중력 상태",
        "example": "Astronauts in orbit appear weightless even though Earth's gravity still acts on them.",
        "exampleKo": "궤도를 도는 우주비행사는 지구의 중력이 여전히 작용하는데도 무중력 상태처럼 보여요.",
        "exampleReviewed": true
      }
    ]
  },
  "velocity": {
    "meaning": "속도, 위치의 시간에 따른 변화율로 크기와 방향을 갖는 벡터량 (speed는 속력)",
    "example": "The scientists measured the spacecraft's velocity during launch.",
    "exampleKo": "과학자들은 발사 중 우주선의 속도를 측정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "속도와 방향",
        "example": "Two cars traveling at the same speed in opposite directions have different velocities.",
        "exampleKo": "같은 속력으로 반대 방향으로 움직이는 두 자동차의 속도는 서로 달라요.",
        "exampleReviewed": true
      }
    ]
  },
  "acceleration": {
    "meaning": "가속도, 속도의 시간에 따른 변화율 (벡터량); 가속, 진행 속도의 증가",
    "example": "The sensors measured the car's acceleration as it left the starting line.",
    "exampleKo": "센서들은 자동차가 출발선을 떠날 때의 가속도를 측정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방향 변화와 가속도",
        "example": "An object moving in a circle at constant speed still has acceleration.",
        "exampleKo": "일정한 속력으로 원운동을 하는 물체에도 가속도가 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "friction": {
    "meaning": "마찰, 접촉한 표면 사이의 상대 운동이나 운동하려는 경향을 방해하는 힘; 사람 사이의 불화",
    "example": "Friction between the tires and the road helps the car stop.",
    "exampleKo": "타이어와 도로 사이의 마찰은 자동차가 멈추는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "불화, 마찰 (비유적)",
        "example": "Poor communication created friction between the two departments.",
        "exampleKo": "원활하지 않은 의사소통으로 두 부서 사이에 갈등이 생겼어요.",
        "exampleReviewed": true
      }
    ]
  },
  "momentum": {
    "meaning": "운동량, 고전역학에서 질량과 속도의 곱인 벡터량; 추진력, 기세",
    "example": "The moving ball lost momentum as it rolled across the grass.",
    "exampleKo": "공은 잔디 위를 구르면서 운동량이 줄었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "추진력을 얻다 (gain momentum)",
        "example": "The project began to gain momentum after several volunteers joined.",
        "exampleKo": "자원봉사자 몇 명이 참여하자 프로젝트에 추진력이 붙기 시작했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "운동량 보존",
        "example": "The total momentum of an isolated system remains constant.",
        "exampleKo": "고립계의 전체 운동량은 일정하게 유지돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "electromagnetism": {
    "meaning": "전자기 현상, 전기와 자기의 상호작용; 전자기학, 이를 연구하는 물리학 분야",
    "example": "We studied electromagnetism to understand how electric motors work.",
    "exampleKo": "우리는 전동기의 작동 원리를 이해하려고 전자기학을 공부했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전자기학의 응용",
        "example": "Electromagnetism underlies the operation of electric generators.",
        "exampleKo": "전자기학은 발전기의 작동 원리를 이해하는 기초가 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "frequency": {
    "meaning": "빈도, 발생 횟수; 진동수·주파수, 단위 시간당 반복 횟수 (Hz)",
    "example": "This sound has a higher frequency than the previous one.",
    "exampleKo": "이 소리는 앞의 소리보다 주파수가 높아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "발생 빈도 (frequency of)",
        "example": "The frequency of system errors decreased after the update.",
        "exampleKo": "업데이트 후 시스템 오류 발생 빈도가 줄었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "주파수의 단위 (hertz)",
        "example": "A frequency of 50 hertz means 50 cycles per second.",
        "exampleKo": "50헤르츠의 주파수는 초당 50회의 반복을 뜻해요.",
        "exampleReviewed": true
      }
    ]
  },
  "wavelength": {
    "meaning": "파장, 주기적인 파동에서 같은 위상에 있는 인접한 지점 사이의 거리; 비유적으로 생각의 방향",
    "example": "Blue light has a shorter wavelength than red light.",
    "exampleKo": "파란빛은 빨간빛보다 파장이 짧아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "같은 생각을 공유하다 (on the same wavelength)",
        "example": "We seem to be on the same wavelength about the design.",
        "exampleKo": "우리는 디자인에 관해 비슷한 생각을 하는 것 같아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "파장과 주파수의 관계",
        "example": "At the same wave speed, a longer wavelength corresponds to a lower frequency.",
        "exampleKo": "파동의 전파 속도가 같을 때 파장이 길수록 주파수는 낮아요.",
        "exampleReviewed": true
      }
    ]
  },
  "resonance": {
    "meaning": "공명, 외부에서 가해지는 주기적 자극이 계의 고유 진동수 부근일 때 큰 진폭의 응답이 나타나는 현상; 공감·울림",
    "example": "The engineer checked whether resonance was causing the vibration.",
    "exampleKo": "기술자는 공명 때문에 진동이 생기는지 확인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공명의 물리적 예",
        "example": "Resonance can occur when a swing is pushed repeatedly at the right frequency.",
        "exampleKo": "그네를 알맞은 주파수로 반복해서 밀면 공명이 일어날 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "optics": {
    "meaning": "광학, 빛의 성질·전파·물질과의 상호작용을 연구하는 분야 (학문명으로 단수 취급); 대중에게 비치는 인상 (비유적)",
    "example": "The course in optics covered lenses and the behavior of light.",
    "exampleKo": "그 광학 강의에서는 렌즈와 빛의 성질을 다뤘어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "광학 분야",
        "example": "Fiber optics uses light to transmit information through thin fibers.",
        "exampleKo": "광섬유 기술은 빛을 이용해 가느다란 섬유를 통해 정보를 전달해요.",
        "exampleReviewed": true
      }
    ]
  },
  "refraction": {
    "meaning": "굴절, 파동이 전파 속도가 다른 매질로 들어갈 때 진행 방향 등이 달라지는 현상 (일반적으로 비스듬히 입사할 때 방향 변화)",
    "example": "The straw looks bent in water because of refraction.",
    "exampleKo": "물속의 빨대가 휘어 보이는 것은 굴절 때문이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "굴절과 렌즈",
        "example": "A lens uses refraction to focus light.",
        "exampleKo": "렌즈는 굴절을 이용하여 빛을 모아요.",
        "exampleReviewed": true
      }
    ]
  },
  "conductivity": {
    "meaning": "전도도, 물질이 전류나 열을 얼마나 잘 전달하는지 나타내는 물리량 (electrical/thermal conductivity)",
    "example": "Copper is widely used in wires because of its high electrical conductivity.",
    "exampleKo": "구리는 전기 전도도가 높아서 전선에 널리 사용돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "열전도도 (thermal conductivity)",
        "example": "Materials with low thermal conductivity are often used for insulation.",
        "exampleKo": "열전도도가 낮은 재료는 흔히 단열에 사용돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "semiconductor": {
    "meaning": "반도체, 전기 전도 특성이 도체와 절연체의 중간 범위에 있으며 조건에 따라 조절될 수 있는 물질; 반도체 소자",
    "example": "The electrical conductivity of a semiconductor can be modified by adding small amounts of impurities.",
    "exampleKo": "반도체의 전기 전도도는 소량의 불순물을 첨가하여 조절할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반도체 재료",
        "example": "Silicon is a semiconductor commonly used in electronic devices.",
        "exampleKo": "실리콘은 전자 기기에 흔히 사용되는 반도체예요.",
        "exampleReviewed": true
      }
    ]
  },
  "alloy": {
    "meaning": "합금, 두 종류 이상의 원소로 이루어지고 적어도 하나가 금속인 금속성 물질; 합금하다 (동사)",
    "example": "Brass is an alloy made mainly from copper and zinc.",
    "exampleKo": "황동은 주로 구리와 아연으로 만든 합금이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "합금의 성질",
        "example": "An alloy can have different mechanical properties from its constituent metals.",
        "exampleKo": "합금은 구성 금속과 다른 기계적 성질을 가질 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "polymer": {
    "meaning": "고분자, 많은 반복 단위가 결합한 거대 분자 또는 그러한 물질 (중합체; 천연·합성 모두 포함)",
    "example": "This polymer is used to make lightweight packaging.",
    "exampleKo": "이 중합체는 가벼운 포장재를 만드는 데 쓰여요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "천연 고분자",
        "example": "Cellulose is a natural polymer found in plant cell walls.",
        "exampleKo": "셀룰로스는 식물의 세포벽에 존재하는 천연 고분자예요.",
        "exampleReviewed": true
      }
    ]
  },
  "crystal": {
    "meaning": "결정, 구성 입자가 규칙적으로 배열된 고체; 수정, 크리스털",
    "example": "A small salt crystal formed as the water evaporated.",
    "exampleKo": "물이 증발하면서 작은 소금 결정이 생겼어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결정 구조",
        "example": "The crystal structure determines many of the material's properties.",
        "exampleKo": "결정 구조는 그 물질의 여러 특성을 결정해요.",
        "exampleReviewed": true
      }
    ]
  },
  "equilibrium": {
    "meaning": "평형, 서로 반대되는 영향이나 과정이 균형을 이루어 거시적 상태가 일정하게 유지되는 상태; 균형",
    "example": "The object was in mechanical equilibrium because both the net force and net torque were zero.",
    "exampleKo": "물체에 작용하는 알짜힘과 알짜돌림힘이 모두 0이어서 역학적 평형 상태에 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 평형 (chemical equilibrium)",
        "example": "At chemical equilibrium, the forward and reverse reactions occur at equal rates.",
        "exampleKo": "화학 평형에서는 정반응과 역반응이 같은 속도로 일어나요.",
        "exampleReviewed": true
      },
      {
        "meaning": "시장 균형 (market equilibrium)",
        "example": "In a simple market model, equilibrium occurs where quantity supplied equals quantity demanded.",
        "exampleKo": "단순한 시장 모형에서 균형은 공급량과 수요량이 같은 지점에서 이루어져요.",
        "exampleReviewed": true
      }
    ]
  },
  "solubility": {
    "meaning": "용해도, 정해진 온도·압력에서 용매에 평형 상태로 녹을 수 있는 용질의 최대량을 나타내는 성질",
    "example": "The solubility of sugar in water increases as the water gets warmer.",
    "exampleKo": "물의 온도가 높아지면 설탕의 용해도가 증가해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기체의 용해도",
        "example": "The solubility of many gases in water decreases as the temperature rises.",
        "exampleKo": "물의 온도가 올라가면 많은 기체의 용해도가 낮아져요.",
        "exampleReviewed": true
      }
    ]
  },
  "acidity": {
    "meaning": "산성도, 산성을 나타내는 정도; 산 함량 (측정 맥락에 따라 pH 또는 적정 산도 등)",
    "example": "The scientist measured the acidity of the lake water.",
    "exampleKo": "과학자는 호수 물의 산성도를 측정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "산성도와 pH",
        "example": "In a given aqueous system, a lower pH generally indicates greater acidity.",
        "exampleKo": "주어진 수용액 계에서 pH가 낮을수록 일반적으로 산성이 강해요.",
        "exampleReviewed": true
      }
    ]
  },
  "alkalinity": {
    "meaning": "알칼리도, 물이 산을 중화할 수 있는 능력을 나타내는 양; 일반 문맥에서는 알칼리성",
    "example": "The test measures the alkalinity of the water sample.",
    "exampleKo": "그 검사는 물 시료의 알칼리도를 측정해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "알칼리도와 pH의 차이",
        "example": "Two water samples with the same pH can have different alkalinity.",
        "exampleKo": "pH가 같은 두 물 시료도 알칼리도가 서로 다를 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "isotope": {
    "meaning": "동위원소, 양성자 수는 같지만 중성자 수가 다른 같은 원소의 원자 종류",
    "example": "Carbon-14 is a radioactive isotope used to date once-living materials.",
    "exampleKo": "탄소-14는 과거에 살아 있던 생물에서 유래한 물질의 연대를 측정하는 데 사용되는 방사성 동위원소예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "안정 동위원소와 방사성 동위원소",
        "example": "Not every isotope of an element is radioactive.",
        "exampleKo": "한 원소의 모든 동위원소가 방사성을 띠는 것은 아니에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "동위원소의 중성자 수 차이",
        "example": "Carbon-12 and carbon-14 are isotopes with the same number of protons but different numbers of neutrons.",
        "exampleKo": "탄소-12와 탄소-14는 양성자 수가 같지만 중성자 수가 다른 동위원소예요.",
        "exampleReviewed": true
      }
    ]
  },
  "radioactivity": {
    "meaning": "방사능, 불안정한 원자핵이 자발적으로 붕괴하며 방사선을 방출하는 현상·성질 (radiation은 방사선 자체)",
    "example": "The team monitored radioactivity around the old facility.",
    "exampleKo": "연구팀은 오래된 시설 주변의 방사능을 관측했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방사능의 측정",
        "example": "Radioactivity can be quantified by the number of nuclear decays per second.",
        "exampleKo": "방사능의 세기는 초당 핵붕괴 횟수로 나타낼 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "방사능과 방사선의 구분",
        "example": "Radioactivity is a property of unstable nuclei, whereas radiation refers to emitted particles or energy.",
        "exampleKo": "방사능은 불안정한 원자핵의 성질인 반면 방사선은 방출되는 입자나 에너지를 가리켜요.",
        "exampleReviewed": true
      }
    ]
  },
  "fission": {
    "meaning": "분열; 핵분열, 원자핵이 더 작은 핵들로 나뉘는 과정; 생물의 분열",
    "example": "Nuclear fission releases energy when a heavy atomic nucleus splits.",
    "exampleKo": "핵분열은 무거운 원자핵이 쪼개질 때 에너지를 방출해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이분법 (binary fission)",
        "example": "Many bacteria reproduce by binary fission.",
        "exampleKo": "많은 세균은 이분법으로 증식해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "핵분열과 핵융합의 차이",
        "example": "Nuclear fission splits a nucleus, whereas fusion combines nuclei.",
        "exampleKo": "핵분열은 원자핵을 쪼개는 과정인 반면 핵융합은 원자핵을 결합하는 과정이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "fusion": {
    "meaning": "융합, 결합; 핵융합, 가벼운 원자핵들이 결합해 더 무거운 핵을 형성하는 과정",
    "example": "In the Sun, nuclear fusion converts hydrogen nuclei into helium and releases energy.",
    "exampleKo": "태양에서는 핵융합을 통해 수소 원자핵들이 헬륨으로 바뀌며 에너지가 방출돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서로 다른 양식의 융합 (fusion of)",
        "example": "The restaurant serves a fusion of Korean and Italian cuisine.",
        "exampleKo": "그 식당은 한국 요리와 이탈리아 요리를 융합한 음식을 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "thermodynamics": {
    "meaning": "열역학, 열·일·에너지·엔트로피 및 물질의 거시적 상태 사이의 관계를 연구하는 학문 (단수 취급)",
    "example": "Thermodynamics describes the relationships between heat, work, energy, and the state of a system.",
    "exampleKo": "열역학은 열·일·에너지와 계의 상태 사이의 관계를 설명해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "열역학 법칙",
        "example": "The first law of thermodynamics expresses the conservation of energy.",
        "exampleKo": "열역학 제1법칙은 에너지 보존을 나타내요.",
        "exampleReviewed": true
      }
    ]
  },
  "calculus": {
    "meaning": "미적분학, 함수의 변화율과 누적량을 미분·적분으로 다루는 수학 분야",
    "example": "Calculus helps us describe how a quantity changes over time.",
    "exampleKo": "미적분학은 어떤 양이 시간에 따라 어떻게 변하는지 설명하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "미분과 적분",
        "example": "Calculus provides methods for finding rates of change and accumulated quantities.",
        "exampleKo": "미적분학은 변화율과 누적량을 구하는 방법을 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "geometry": {
    "meaning": "기하학, 도형·공간·크기·위치 등의 성질을 연구하는 수학 분야; 물체의 기하학적 형상",
    "example": "We used geometry to calculate the area of the triangle.",
    "exampleKo": "우리는 삼각형의 넓이를 계산하려고 기하학을 이용했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공간 기하학",
        "example": "Solid geometry studies three-dimensional shapes such as spheres and cubes.",
        "exampleKo": "입체기하학은 구나 정육면체 같은 3차원 도형을 연구해요.",
        "exampleReviewed": true
      }
    ]
  },
  "theorem": {
    "meaning": "정리, 공리·정의·이미 증명된 명제 등으로부터 논리적으로 증명된 수학 명제",
    "example": "The teacher demonstrated the theorem with a simple diagram.",
    "exampleKo": "선생님은 간단한 그림으로 그 정리를 설명해 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정리를 증명하다 (prove a theorem)",
        "example": "A mathematician must provide a logical argument to prove a theorem.",
        "exampleKo": "수학자는 정리를 증명하기 위해 논리적인 논증을 제시해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "equation": {
    "meaning": "방정식, 등식, 두 수학적 표현이 같음을 나타내는 식; 화학 반응식; 비유적으로 여러 요소의 관계",
    "example": "Solve the equation to find the value of x.",
    "exampleKo": "x의 값을 구하려면 방정식을 푸세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 반응식 (chemical equation)",
        "example": "A balanced chemical equation has the same number of atoms of each element on both sides.",
        "exampleKo": "균형을 맞춘 화학 반응식은 양변에서 각 원소의 원자 수가 같아요.",
        "exampleReviewed": true
      }
    ]
  },
  "fraction": {
    "meaning": "분수, 분자와 0이 아닌 분모의 비로 표현한 수; 작은 부분 (a fraction of)",
    "example": "One half is a fraction representing one of two equal parts of a whole.",
    "exampleKo": "2분의 1은 전체를 똑같이 두 부분으로 나눈 것 중 한 부분을 나타내는 분수예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일부분, 극히 적은 양",
        "example": "The new process takes only a fraction of the time required by the old one.",
        "exampleKo": "새 공정은 기존 공정에 걸리는 시간의 극히 일부만 필요로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "integer": {
    "meaning": "정수, 0과 양의 정수 및 음의 정수를 모두 포함하는 수",
    "example": "Negative three is an integer, but one half is not.",
    "exampleKo": "마이너스 3은 정수이지만 2분의 1은 정수가 아니에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "음의 정수·0·양의 정수",
        "example": "Every integer is either negative, zero, or positive.",
        "exampleKo": "모든 정수는 음의 정수, 0, 양의 정수 중 하나예요.",
        "exampleReviewed": true
      }
    ]
  },
  "numerator": {
    "meaning": "분자, 분수에서 분모로 나누어지는 수 또는 식 (일반적인 표기에서 위쪽)",
    "example": "In the fraction three quarters, three is the numerator.",
    "exampleKo": "4분의 3이라는 분수에서 3은 분자예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "분자의 역할",
        "example": "In five eighths, the numerator shows that five of the eight equal parts are being counted.",
        "exampleKo": "8분의 5에서 분자는 똑같이 나뉜 여덟 부분 중 다섯 부분을 나타내요.",
        "exampleReviewed": true
      }
    ]
  },
  "denominator": {
    "meaning": "분모, 분수에서 분자를 나누는 0이 아닌 수 또는 식 (일반적인 표기에서 아래쪽)",
    "example": "The denominator of a fraction cannot be zero.",
    "exampleKo": "분수의 분모는 0이 될 수 없어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공통분모 (common denominator)",
        "example": "To add fractions with different denominators, first find a common denominator.",
        "exampleKo": "분모가 서로 다른 분수를 더하려면 먼저 공통분모를 구하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "polynomial": {
    "meaning": "다항식, 변수의 음이 아닌 정수 거듭제곱에 계수를 곱한 항들의 유한한 합",
    "example": "Our teacher showed us how to factor a polynomial.",
    "exampleKo": "선생님은 다항식을 인수분해하는 방법을 알려 주셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다항식의 차수",
        "example": "The polynomial x squared plus two x plus one has degree two.",
        "exampleKo": "다항식 x의 제곱 더하기 2x 더하기 1의 차수는 2예요.",
        "exampleReviewed": true
      }
    ]
  },
  "matrix": {
    "meaning": "행렬, 수나 식 등을 행과 열로 배열한 직사각형 형태 (복수 matrices 또는 matrixes); 바탕·기질",
    "example": "The program stores the numbers in a two-dimensional matrix.",
    "exampleKo": "그 프로그램은 수들을 2차원 행렬에 저장해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "행렬의 복수형 matrices",
        "example": "The program multiplies two matrices to transform the data.",
        "exampleKo": "그 프로그램은 데이터를 변환하기 위해 두 행렬을 곱해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "행과 열로 배열한 행렬",
        "example": "A matrix with two rows and three columns has six entries.",
        "exampleKo": "2행 3열 행렬에는 원소가 여섯 개 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "vector": {
    "meaning": "벡터, 기하학·물리학에서 크기와 방향으로 나타내는 양; 수학에서 벡터 공간의 원소; 질병 매개체",
    "example": "A vector has both magnitude and direction.",
    "exampleKo": "벡터에는 크기와 방향이 모두 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질병 매개체 (disease vector)",
        "example": "A mosquito can act as a vector for certain infectious diseases.",
        "exampleKo": "모기는 특정 감염병의 매개체 역할을 할 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "속도와 벡터",
        "example": "Velocity is a vector, while speed is a scalar.",
        "exampleKo": "속도는 벡터량이고 속력은 스칼라량이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "dimension": {
    "meaning": "차원, 공간이나 수학적 구조를 기술하는 독립적인 방향 또는 자유도의 수; 치수 (복수 dimensions); 측면",
    "example": "Length is one dimension of the rectangular box.",
    "exampleKo": "길이는 직육면체의 한 차원을 나타내요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "치수 (dimensions)",
        "example": "Check the dimensions of the desk before ordering it.",
        "exampleKo": "책상을 주문하기 전에 치수를 확인하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "coordinate": {
    "meaning": "좌표, 기준 체계에서 위치를 나타내는 수 (명사 /koʊˈɔːrdənət/); 조율하다, 조직하다 (동사 /koʊˈɔːrdəneɪt/)",
    "example": "Enter the coordinates of each point on the map.",
    "exampleKo": "지도에 각 지점의 좌표를 입력하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일정을 조율하다 (동사)",
        "example": "She coordinated the schedules of three different teams.",
        "exampleKo": "그녀는 서로 다른 세 팀의 일정을 조율했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "좌표의 순서쌍",
        "example": "The x-coordinate gives the horizontal position of a point in a Cartesian plane.",
        "exampleKo": "x좌표는 직교좌표평면에서 점의 가로 위치를 나타내요.",
        "exampleReviewed": true
      }
    ]
  },
  "perimeter": {
    "meaning": "둘레, 도형의 경계 전체 길이; 구역의 경계선",
    "example": "To find the perimeter of a rectangle, add the lengths of its four sides.",
    "exampleKo": "직사각형의 둘레를 구하려면 네 변의 길이를 더하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "구역의 경계 (perimeter of)",
        "example": "The fence runs along the perimeter of the garden.",
        "exampleKo": "울타리는 정원의 경계를 따라 설치되어 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "circumference": {
    "meaning": "원주, 원의 둘레 길이; 원형·곡선형 물체의 둘레",
    "example": "We measured the circumference of the circular table with a tape measure.",
    "exampleKo": "우리는 줄자로 원형 탁자의 둘레를 쟀어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원주와 지름의 관계",
        "example": "The circumference of a circle equals pi times its diameter.",
        "exampleKo": "원의 둘레는 원주율 파이에 지름을 곱한 값과 같아요.",
        "exampleReviewed": true
      }
    ]
  },
  "diameter": {
    "meaning": "지름, 원이나 구의 중심을 지나는 양 끝이 경계에 있는 선분의 길이 또는 그 선분",
    "example": "The diameter of this circle is twice its radius.",
    "exampleKo": "이 원의 지름은 반지름의 두 배예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지름으로 크기를 나타내다",
        "example": "The pipe has an inner diameter of five centimeters.",
        "exampleKo": "그 파이프의 안쪽 지름은 5센티미터예요.",
        "exampleReviewed": true
      }
    ]
  },
  "radius": {
    "meaning": "반지름, 원이나 구의 중심에서 경계까지의 거리 또는 선분 (복수 radii 또는 radiuses); 일정 거리의 범위",
    "example": "Draw a line segment from the center of the circle to its boundary to show a radius.",
    "exampleKo": "반지름을 나타내려면 원의 중심에서 원주까지 선분을 그으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일정 반경 이내 (within a radius of)",
        "example": "Several bus stops are within a radius of one kilometer from the hotel.",
        "exampleKo": "호텔을 중심으로 반경 1킬로미터 안에 버스 정류장이 여러 곳 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "model": {
    "meaning": "모형, 모델, 현상을 단순화한 표현·수학적 모형; 본보기·모델인 사람·제품 기종; 모형화하다 (동사)",
    "example": "The students built a model of the solar system out of clay.",
    "exampleKo": "학생들은 점토로 태양계 모형을 만들었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현상을 모형화하다 (동사)",
        "example": "Researchers modeled the spread of heat through the material.",
        "exampleKo": "연구진은 물질을 통한 열의 확산을 모형화했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "formula": {
    "meaning": "공식, 규칙이나 관계를 나타내는 수학·과학적 식; 제조법·배합식; 분유 (복수 formulas 또는 formulae)",
    "example": "I used the correct formula but made a mistake in the calculation.",
    "exampleKo": "공식은 올바르게 사용했지만 계산에서 실수했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학식 (chemical formula)",
        "example": "The chemical formula for carbon dioxide is CO2.",
        "exampleKo": "이산화탄소의 화학식은 CO2예요.",
        "exampleReviewed": true
      },
      {
        "meaning": "분유 (infant formula)",
        "example": "The store carries several types of infant formula.",
        "exampleKo": "그 가게는 여러 종류의 영아용 분유를 판매해요.",
        "exampleReviewed": true
      }
    ]
  },
  "proof": {
    "meaning": "증명, 명제가 참임을 논리적으로 입증함; 증거, 사실을 입증하는 근거 (가산·불가산); 교정쇄",
    "example": "The mathematician presented a proof of the theorem.",
    "exampleKo": "수학자는 그 정리의 증명을 제시했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신분 증명 (proof of identity)",
        "example": "Please bring proof of identity when collecting your ticket.",
        "exampleKo": "표를 수령할 때 신분을 증명할 수 있는 서류를 가져오세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "수학적 증명과 예시 구별",
        "example": "A few examples alone do not constitute a proof of a general theorem.",
        "exampleKo": "몇 가지 예시만으로는 일반적인 정리가 증명되었다고 볼 수 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "inquiry": {
    "meaning": "탐구, 질문, 문의; 공식 조사 (가산·불가산; 영국식 enquiry도 문의의 뜻으로 사용)",
    "example": "The science teacher encouraged inquiry rather than memorizing answers.",
    "exampleKo": "과학 선생님은 답을 외우기보다 탐구하는 태도를 장려하셨어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문의하다 (make an inquiry)",
        "example": "I made an inquiry about the course schedule.",
        "exampleKo": "강좌 일정에 관해 문의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "scholarship": {
    "meaning": "학문, 학술 연구 및 학식 (불가산); 장학금 (가산)",
    "example": "Her scholarship on Korean history has influenced many researchers.",
    "exampleKo": "한국사에 관한 그녀의 학문적 연구는 많은 연구자에게 영향을 주었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "장학금을 받다 (receive a scholarship)",
        "example": "She received a scholarship to study engineering at university.",
        "exampleKo": "그녀는 대학에서 공학을 공부할 수 있도록 장학금을 받았어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit54High, item.word)) return;
    const p = audit54High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit55High = {
  "discipline": {
    "meaning": "학문 분야; 규율, 자기 통제력; 훈육하다, 징계하다 (동사)",
    "example": "Psychology is a discipline that studies behavior and the mind.",
    "exampleKo": "심리학은 행동과 마음을 연구하는 학문 분야예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자기 절제 (self-discipline)",
        "example": "Learning a language independently requires self-discipline.",
        "exampleKo": "독학으로 언어를 배우려면 자기 절제력이 필요해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "징계하다 (동사)",
        "example": "The organization disciplined employees who violated its code of conduct.",
        "exampleKo": "그 조직은 행동 강령을 위반한 직원들을 징계했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "curriculum": {
    "meaning": "교육과정, 학교·강좌에서 가르치는 내용과 학습 계획 전체 (복수 curricula 또는 curriculums; syllabus는 개별 강좌의 계획)",
    "example": "The new curriculum includes more hands-on science activities.",
    "exampleKo": "새 교육과정에는 직접 해 보는 과학 활동이 더 많이 포함되어 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교육과정에 포함하다",
        "example": "Financial literacy should be included in the school curriculum.",
        "exampleKo": "금융 이해력 교육은 학교 교육과정에 포함되어야 해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "교육과정과 강의계획서 구분",
        "example": "The curriculum covers the entire program, while the syllabus outlines a particular course.",
        "exampleKo": "교육과정은 프로그램 전체를 다루고 강의계획서는 개별 강좌의 개요를 제시해요.",
        "exampleReviewed": true
      }
    ]
  },
  "pedagogy": {
    "meaning": "교수법, 가르치는 방법과 원리에 관한 이론 및 실천 (불가산)",
    "example": "The course explores pedagogy for teaching children to read.",
    "exampleKo": "그 강좌는 아이들에게 읽기를 가르치는 교육학적 방법을 탐구해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학습자 중심 교수법 (learner-centered pedagogy)",
        "example": "Learner-centered pedagogy encourages students to take an active role in learning.",
        "exampleKo": "학습자 중심 교수법은 학생들이 학습에 적극적인 역할을 하도록 장려해요.",
        "exampleReviewed": true
      }
    ]
  },
  "literacy": {
    "meaning": "문해력, 읽고 쓰는 능력; 특정 분야의 정보를 이해하고 활용하는 능력 (불가산)",
    "example": "Digital literacy helps people evaluate the reliability of information they find online.",
    "exampleKo": "디지털 문해력은 사람들이 온라인에서 찾은 정보의 신뢰성을 평가하도록 도와줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "금융 이해력 (financial literacy)",
        "example": "Financial literacy helps people make informed decisions about money.",
        "exampleKo": "금융 이해력은 사람들이 충분한 정보를 바탕으로 금전적 결정을 내리도록 도와줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "proficiency": {
    "meaning": "숙련도, 특정 기술을 능숙하게 수행하는 정도 (proficiency in)",
    "example": "Her proficiency in English improved after a year of daily practice.",
    "exampleKo": "1년 동안 매일 연습한 뒤 그녀의 영어 숙련도가 향상됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "언어 숙련도 (language proficiency)",
        "example": "The course is designed for learners with intermediate language proficiency.",
        "exampleKo": "그 강좌는 중급 언어 능력을 갖춘 학습자를 위해 설계됐어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "숙련도와 적성 구분",
        "example": "A high aptitude for music does not automatically translate into musical proficiency.",
        "exampleKo": "음악적 적성이 뛰어나다고 해서 저절로 음악적 숙련도가 높아지는 것은 아니에요.",
        "exampleReviewed": true
      }
    ]
  },
  "competence": {
    "meaning": "역량, 일을 적절히 수행할 수 있는 능력; 법적 권한·자격 (문맥에 따라)",
    "example": "The training aims to improve teachers' competence in using technology.",
    "exampleKo": "그 연수는 교사들의 기술 활용 역량을 높이는 것을 목표로 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "직무 역량 (professional competence)",
        "example": "Regular training helps employees maintain their professional competence.",
        "exampleKo": "정기적인 교육은 직원들이 직무 역량을 유지하는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "aptitude": {
    "meaning": "적성, 특정 활동을 배우거나 수행하는 데 유리한 소질 (aptitude for)",
    "example": "The test measures aptitude for solving mathematical problems.",
    "exampleKo": "그 검사는 수학 문제 해결에 대한 적성을 측정해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 소질이 있다 (have an aptitude for)",
        "example": "She has an aptitude for learning foreign languages.",
        "exampleKo": "그녀는 외국어를 배우는 데 소질이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assessment": {
    "meaning": "평가, 판단, 수준이나 상태를 파악하는 과정 또는 결과; 감정·산정",
    "example": "The final assessment includes a written test and a group project.",
    "exampleKo": "최종 평가에는 필기시험과 조별 과제가 포함돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "위험 평가 (risk assessment)",
        "example": "A risk assessment helps identify potential problems before a project begins.",
        "exampleKo": "위험 평가는 프로젝트를 시작하기 전에 잠재적 문제를 파악하는 데 도움을 줘요.",
        "exampleReviewed": true
      },
      {
        "meaning": "형성평가 (formative assessment)",
        "example": "Formative assessment helps teachers adjust instruction during learning.",
        "exampleKo": "형성평가는 학습 과정에서 교사가 수업을 조정하도록 도와줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "credential": {
    "meaning": "자격 증명, 자격을 입증하는 문서·정보; 자격·경력 (주로 복수 credentials)",
    "example": "Employers may ask applicants to provide proof of a professional credential.",
    "exampleKo": "고용주는 지원자에게 전문 자격 증빙을 요구할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "로그인 인증 정보 (login credentials)",
        "example": "Never share your login credentials with strangers.",
        "exampleKo": "낯선 사람에게 로그인 인증 정보를 알려 주지 마세요.",
        "exampleReviewed": true
      }
    ]
  },
  "enrollment": {
    "meaning": "등록, 입학·수강 신청; 등록자 수 (미국식 enrollment, 영국식 enrolment)",
    "example": "Enrollment in the evening course opens next Monday.",
    "exampleKo": "야간 강좌 등록은 다음 주 월요일에 시작돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "등록자 수 (student enrollment)",
        "example": "Student enrollment increased after the college introduced new programs.",
        "exampleKo": "대학이 새 교육 프로그램을 도입한 뒤 등록 학생 수가 증가했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "institution": {
    "meaning": "기관, 조직; 사회 제도; 확립된 관습",
    "example": "The research institution published its findings online.",
    "exampleKo": "그 연구 기관은 연구 결과를 온라인에 발표했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회 제도 (social institution)",
        "example": "Marriage is a social institution that takes different forms across cultures.",
        "exampleKo": "결혼은 문화에 따라 다양한 형태로 나타나는 사회 제도예요.",
        "exampleReviewed": true
      }
    ]
  },
  "academy": {
    "meaning": "학술원, 학술 단체; 특정 분야의 교육·훈련 기관",
    "example": "She joined an academy devoted to the study of ancient languages.",
    "exampleKo": "그녀는 고대 언어 연구에 전념하는 학술 기관에 가입했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문 훈련 기관 (training academy)",
        "example": "The police academy provides training for new officers.",
        "exampleKo": "경찰 교육기관은 신임 경찰관을 교육해요.",
        "exampleReviewed": true
      }
    ]
  },
  "seminar": {
    "meaning": "세미나, 발표·토론 중심의 학습 모임이나 전문 교육 행사",
    "example": "Students discussed climate policy during the afternoon seminar.",
    "exampleKo": "학생들은 오후 세미나에서 기후 정책을 토론했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 관한 세미나 (seminar on)",
        "example": "I attended a seminar on academic writing.",
        "exampleKo": "학술 글쓰기에 관한 세미나에 참석했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "lecture": {
    "meaning": "강의, 강연; 훈계 (명사); 강의하다, 훈계하다 (동사)",
    "example": "The professor gave a lecture on the history of medicine.",
    "exampleKo": "교수는 의학의 역사에 관한 강의를 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "훈계하다 (lecture someone about/on)",
        "example": "He lectured me about the importance of being punctual.",
        "exampleKo": "그는 제게 시간을 지키는 것이 얼마나 중요한지 훈계했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "dissertation": {
    "meaning": "학위 논문, 학위 취득을 위해 작성하는 연구 논문 (미국에서는 보통 박사학위 논문; 영국 등에서는 학부·석사 논문에도 사용)",
    "example": "She spent three years writing her doctoral dissertation.",
    "exampleKo": "그녀는 박사학위 논문을 쓰는 데 3년을 보냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "학위 논문을 제출하다 (submit a dissertation)",
        "example": "She submitted her dissertation after completing her research.",
        "exampleKo": "그녀는 연구를 마친 뒤 학위 논문을 제출했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "manuscript": {
    "meaning": "원고, 출판 전의 글; 필사본, 손으로 기록한 문서",
    "example": "The author sent the finished manuscript to the publisher.",
    "exampleKo": "작가는 완성한 원고를 출판사에 보냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고대 필사본 (ancient manuscript)",
        "example": "The library preserves a collection of ancient manuscripts.",
        "exampleKo": "그 도서관은 고대 필사본 모음을 보존하고 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "citation": {
    "meaning": "인용, 출처 표기; 표창·공적 기록; 미국에서 법규 위반 통지서 등",
    "example": "Every direct quotation in your report needs a citation.",
    "exampleKo": "보고서에서 직접 인용한 내용에는 모두 출처 표기가 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "본문 내 출처 표기 (in-text citation)",
        "example": "An in-text citation directs readers to the relevant source.",
        "exampleKo": "본문 내 출처 표기는 독자가 관련 자료를 찾도록 안내해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "법규 위반 통지서 (미국식)",
        "example": "The driver received a citation for illegal parking.",
        "exampleKo": "운전자는 불법 주차로 위반 통지서를 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bibliography": {
    "meaning": "참고 문헌 목록, 특정 주제에 관한 자료 목록 (reference list는 보통 본문에서 실제 인용한 자료를 나열하며 양식에 따라 구별)",
    "example": "Check the bibliography if you want to read the original studies.",
    "exampleKo": "원래 연구 논문을 읽고 싶다면 참고 문헌 목록을 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "참고 문헌 목록을 작성하다",
        "example": "The student compiled a bibliography of sources on medieval history.",
        "exampleKo": "학생은 중세 역사에 관한 자료의 참고 문헌 목록을 작성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "archive": {
    "meaning": "기록 보관소, 보존된 기록 자료 (명사, 복수 archives); 자료를 장기 보관하다 (동사)",
    "example": "The city archive preserves photographs from a century ago.",
    "exampleKo": "시립 기록 보관소에는 100년 전 사진들이 보존되어 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자료를 보관하다 (동사)",
        "example": "We archive old records to keep them accessible for future research.",
        "exampleKo": "향후 연구에서 이용할 수 있도록 오래된 기록을 보관해요.",
        "exampleReviewed": true
      }
    ]
  },
  "chronology": {
    "meaning": "연대순 배열, 사건의 시간적 순서; 연대표",
    "example": "The textbook includes a chronology of major historical events.",
    "exampleKo": "그 교과서에는 주요 역사적 사건의 연대표가 실려 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연대순을 재구성하다",
        "example": "The historian reconstructed the chronology of the events using letters and diaries.",
        "exampleKo": "역사학자는 편지와 일기를 활용해 사건의 시간적 순서를 재구성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "heritage": {
    "meaning": "유산, 이전 세대에서 물려받은 문화·역사·전통·자연유산 (주로 불가산)",
    "example": "The museum protects the region's cultural heritage.",
    "exampleKo": "그 박물관은 지역의 문화유산을 보호해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문화유산 보존 (heritage preservation)",
        "example": "Heritage preservation can help communities maintain a sense of identity.",
        "exampleKo": "유산 보존은 공동체가 정체성을 유지하는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "civilization": {
    "meaning": "문명, 특정 사회의 제도·문화·생활양식의 발전 형태; 문명 사회 (가산·불가산)",
    "example": "Ancient Egyptian civilization developed along the Nile River.",
    "exampleKo": "고대 이집트 문명은 나일강을 따라 발전했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고대 문명 (ancient civilization)",
        "example": "Archaeological discoveries provide insights into ancient civilizations.",
        "exampleKo": "고고학적 발견은 고대 문명을 이해하는 데 도움을 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "dynasty": {
    "meaning": "왕조, 여러 세대에 걸쳐 통치하는 가문 또는 그 통치 시대; 세습적으로 영향력을 유지하는 가문",
    "example": "The exhibition traces the development of art during the Joseon Dynasty.",
    "exampleKo": "그 전시는 조선 왕조 시대의 미술 발전 과정을 살펴봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "왕조의 통치 시기",
        "example": "The dynasty ruled the region for several centuries.",
        "exampleKo": "그 왕조는 수 세기 동안 그 지역을 통치했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "empire": {
    "meaning": "제국, 여러 영토·민족을 하나의 권력 아래 지배하는 정치체; 대규모 기업 조직",
    "example": "The empire expanded its territory through trade and military campaigns.",
    "exampleKo": "그 제국은 무역과 군사 원정을 통해 영토를 확장했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사업 제국 (business empire)",
        "example": "She built a business empire from a small family company.",
        "exampleKo": "그녀는 작은 가족 기업을 거대한 기업 조직으로 성장시켰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "revolution": {
    "meaning": "혁명, 정치·사회 체제의 근본적 변화; 기술·산업의 급격한 변화; 한 바퀴 회전",
    "example": "The industrial revolution transformed how goods were produced.",
    "exampleKo": "산업혁명은 물건을 생산하는 방식을 크게 바꾸었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "회전, 공전 (revolution around)",
        "example": "Earth completes one revolution around the Sun in about a year.",
        "exampleKo": "지구는 약 1년 동안 태양 주위를 한 바퀴 돌아요.",
        "exampleReviewed": true
      },
      {
        "meaning": "혁명과 개혁",
        "example": "A revolution can replace an existing political system, whereas reform changes aspects of that system.",
        "exampleKo": "혁명은 기존 정치 체제를 대체할 수 있지만 개혁은 그 체제의 여러 측면을 변화시켜요.",
        "exampleReviewed": true
      }
    ]
  },
  "reform": {
    "meaning": "개혁, 제도·관행을 개선하는 변화 (명사 /rɪˈfɔːrm/, /ˈriːfɔːrm/); 개혁하다, 개선하다 (동사 /rɪˈfɔːrm/)",
    "example": "The city announced a reform of its public transport system.",
    "exampleKo": "시는 대중교통 시스템의 개혁안을 발표했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "제도를 개혁하다 (동사)",
        "example": "The committee recommended reforming the admissions process.",
        "exampleKo": "위원회는 입학 절차를 개혁할 것을 권고했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "constitution": {
    "meaning": "헌법, 국가 통치 구조와 기본 원칙을 정하는 근본 규범; 조직의 정관; 체질·구성",
    "example": "The constitution protects basic rights such as freedom of expression.",
    "exampleKo": "헌법은 표현의 자유와 같은 기본권을 보호해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "단체의 정관 (constitution of an organization)",
        "example": "Members voted to amend the organization's constitution.",
        "exampleKo": "회원들은 단체의 정관을 개정하는 안건에 투표했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "legislation": {
    "meaning": "법률, 제정된 법규 전체; 입법 과정 (불가산; 개별 법률은 a law 또는 a piece of legislation)",
    "example": "The proposed legislation would require restaurants to provide allergen information.",
    "exampleKo": "제안된 법안은 식당에 알레르기 유발 물질 정보를 제공하도록 요구하는 내용을 담고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "법률을 제정하다 (pass legislation)",
        "example": "The legislature passed legislation to improve workplace safety.",
        "exampleKo": "입법부는 작업장 안전을 개선하는 법률을 통과시켰어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "불가산 명사 legislation",
        "example": "A new piece of legislation was introduced to address the issue.",
        "exampleKo": "그 문제를 해결하기 위한 새로운 법안이 발의됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "jurisdiction": {
    "meaning": "관할권, 법률적 권한이 미치는 범위; 관할 구역·법체계",
    "example": "The local court has jurisdiction over cases filed in this district.",
    "exampleKo": "지역 법원은 이 구역에서 제기된 사건에 대한 관할권이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 관할권에 속하다 (fall within jurisdiction)",
        "example": "The case falls within the jurisdiction of a regional court.",
        "exampleKo": "그 사건은 지역 법원의 관할권에 속해요.",
        "exampleReviewed": true
      }
    ]
  },
  "sovereignty": {
    "meaning": "주권, 국가나 정치 공동체의 최고 통치 권한과 대외적 독립성 (불가산)",
    "example": "The treaty recognizes the sovereignty of both countries.",
    "exampleKo": "그 조약은 두 나라의 주권을 인정해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "국민 주권 (popular sovereignty)",
        "example": "Popular sovereignty is the principle that political authority comes from the people.",
        "exampleKo": "국민 주권은 정치적 권력이 국민에게서 나온다는 원칙이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "democracy": {
    "meaning": "민주주의, 국민에게 정치 권력이 귀속되고 직접 또는 대표를 통해 행사하는 정치 원리·체제; 민주 국가",
    "example": "In a democracy, citizens can influence government through elections.",
    "exampleKo": "민주주의에서는 시민이 선거를 통해 정부에 영향을 미칠 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대의 민주주의 (representative democracy)",
        "example": "In a representative democracy, citizens elect people to make political decisions on their behalf.",
        "exampleKo": "대의 민주주의에서는 시민이 자신을 대신해 정치적 결정을 내릴 대표를 선출해요.",
        "exampleReviewed": true
      }
    ]
  },
  "citizenship": {
    "meaning": "시민권, 특정 국가의 시민으로서의 법적 지위와 권리·의무; 시민으로서의 자질과 참여",
    "example": "She applied for citizenship after living in the country for many years.",
    "exampleKo": "그녀는 그 나라에서 오랫동안 산 뒤 시민권을 신청했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시민권을 취득하다 (acquire citizenship)",
        "example": "The requirements for acquiring citizenship vary by country.",
        "exampleKo": "시민권 취득 요건은 국가마다 달라요.",
        "exampleReviewed": true
      }
    ]
  },
  "representation": {
    "meaning": "대표, 대변, 대표성; 묘사, 표현, 표상; 대리",
    "example": "The committee needs better representation of younger residents.",
    "exampleKo": "그 위원회에는 젊은 주민들의 의견을 대변할 사람이 더 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시각적 표현 (visual representation)",
        "example": "The diagram is a visual representation of the process.",
        "exampleKo": "그 도표는 해당 과정을 시각적으로 표현한 것이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "constituency": {
    "meaning": "선거구, 대표를 선출하는 지역 또는 유권자 집단; 특정 인물·조직을 지지하는 집단",
    "example": "The candidate visited schools across her constituency.",
    "exampleKo": "그 후보는 자신의 선거구에 있는 학교들을 방문했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지지층 (political constituency)",
        "example": "The organization has built a constituency among local business owners.",
        "exampleKo": "그 단체는 지역 사업주들 사이에서 지지층을 형성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "referendum": {
    "meaning": "국민투표·주민투표, 특정 정책·법안 등에 대해 유권자가 직접 투표하는 절차 (복수 referendums 또는 referenda; 효력은 제도에 따라 다름)",
    "example": "Voters will decide the proposed change in a national referendum.",
    "exampleKo": "유권자들은 국민투표에서 제안된 변경안을 결정할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "국민투표를 실시하다 (hold a referendum)",
        "example": "The country held a referendum on a proposed constitutional amendment.",
        "exampleKo": "그 나라는 헌법 개정안에 관한 국민투표를 실시했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "투표의 구속력은 제도에 따라 다름",
        "example": "The referendum was advisory rather than legally binding.",
        "exampleKo": "그 국민투표는 법적 구속력이 있는 것이 아니라 자문적 성격이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "coalition": {
    "meaning": "연합, 공동 목적을 위해 결성된 정당·단체·국가들의 협력체; 연립 정부",
    "example": "Three parties formed a coalition to support the new budget.",
    "exampleKo": "세 정당이 새 예산안을 지지하기 위해 연합했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연립 정부 (coalition government)",
        "example": "Several parties agreed to form a coalition government.",
        "exampleKo": "여러 정당이 연립 정부를 구성하기로 합의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "bureaucracy": {
    "meaning": "관료제, 규칙과 위계에 따라 운영되는 행정 조직 체계; 관료적 절차 (부정적 뉘앙스 가능)",
    "example": "Too much bureaucracy can delay a simple permit application.",
    "exampleKo": "지나치게 복잡한 관료적 절차는 간단한 허가 신청도 지연시킬 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관료적 절차를 줄이다",
        "example": "The new system aims to reduce unnecessary bureaucracy.",
        "exampleKo": "새 시스템은 불필요한 관료적 절차를 줄이는 것을 목표로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "administration": {
    "meaning": "행정, 관리·운영 (불가산); 행정부·경영진; 약물의 투여",
    "example": "The new administration introduced a plan to improve public housing.",
    "exampleKo": "새 행정부는 공공주택 개선 계획을 도입했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "약물 투여 (administration of medication)",
        "example": "The nurse documented the time of medication administration.",
        "exampleKo": "간호사는 약물 투여 시간을 기록했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "diplomacy": {
    "meaning": "외교, 국가 간 관계를 협의·관리하는 활동; 민감한 상황을 재치 있게 다루는 능력",
    "example": "The dispute was resolved through diplomacy rather than military force.",
    "exampleKo": "그 분쟁은 군사력이 아닌 외교로 해결됐어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "외교적 수완 (diplomacy in dealing with people)",
        "example": "Resolving disagreements at work often requires diplomacy.",
        "exampleKo": "직장에서 의견 충돌을 해결하려면 종종 외교적 수완이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "negotiation": {
    "meaning": "협상, 서로 다른 이해관계를 조율하여 합의를 모색하는 과정 (가산·불가산)",
    "example": "After weeks of negotiation, the two sides reached an agreement.",
    "exampleKo": "몇 주간의 협상 끝에 양측은 합의에 도달했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "협상 중인 (under negotiation)",
        "example": "The terms of the contract are still under negotiation.",
        "exampleKo": "계약 조건은 아직 협상 중이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "mediation": {
    "meaning": "조정, 중립적인 제삼자가 당사자의 자발적 합의를 돕는 절차 (arbitration은 제삼자가 분쟁에 대해 판단을 내리는 중재)",
    "example": "Both neighbors agreed to mediation over the noise dispute.",
    "exampleKo": "두 이웃은 소음 분쟁에 대해 조정을 받기로 합의했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조정을 통해 (through mediation)",
        "example": "The parties reached a mutually acceptable agreement through mediation.",
        "exampleKo": "당사자들은 조정을 통해 서로 받아들일 수 있는 합의에 도달했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "조정과 중재 구분",
        "example": "Mediation helps parties reach their own agreement, while arbitration involves a decision by an arbitrator.",
        "exampleKo": "조정은 당사자들이 스스로 합의하도록 돕고 중재는 중재인의 판단을 수반해요.",
        "exampleReviewed": true
      }
    ]
  },
  "sanction": {
    "meaning": "제재, 처벌; 공식 승인·인가 (명사); 제재를 가하다 또는 공식 승인하다 (동사; 문맥에 따라 상반된 뜻)",
    "example": "The organization imposed a sanction for repeated violations of its rules.",
    "exampleKo": "그 단체는 규칙을 반복해서 위반한 데 대해 제재를 부과했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공식 승인하다 (동사)",
        "example": "The board sanctioned the proposed changes to the rules.",
        "exampleKo": "이사회는 제안된 규정 변경안을 공식 승인했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경제 제재 (economic sanctions)",
        "example": "The governments discussed whether to lift the economic sanctions.",
        "exampleKo": "각국 정부는 경제 제재를 해제할지 논의했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "treaty": {
    "meaning": "조약, 국제법에 따라 국가 등 국제법 주체가 맺는 공식적인 합의 (가산)",
    "example": "The countries signed a treaty to protect the shared river.",
    "exampleKo": "그 나라들은 공동으로 이용하는 강을 보호하기 위한 조약에 서명했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조약을 비준하다 (ratify a treaty)",
        "example": "The countries completed the domestic procedures needed to ratify the treaty.",
        "exampleKo": "그 나라들은 조약 비준에 필요한 국내 절차를 완료했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "alliance": {
    "meaning": "동맹, 공동 목적을 위한 협력 관계나 연합체",
    "example": "The two companies formed an alliance to develop safer batteries.",
    "exampleKo": "두 회사는 더 안전한 배터리를 개발하기 위해 제휴를 맺었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전략적 제휴 (strategic alliance)",
        "example": "The firms formed a strategic alliance to share research resources.",
        "exampleKo": "기업들은 연구 자원을 공유하기 위해 전략적 제휴를 맺었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "federation": {
    "meaning": "연방, 중앙과 구성 지역 정부 사이에 헌법적으로 권한을 나누는 정치체; 단체들의 연맹",
    "example": "In a federation, power is divided between central and regional governments.",
    "exampleKo": "연방에서는 중앙정부와 지역정부가 권한을 나누어 가져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "스포츠 연맹 (sports federation)",
        "example": "The international federation sets the rules for the sport.",
        "exampleKo": "국제 연맹은 해당 스포츠의 규칙을 정해요.",
        "exampleReviewed": true
      }
    ]
  },
  "municipality": {
    "meaning": "지방자치단체, 시·읍 등 지방 행정 조직이나 관할 지역 (국가별 제도 차이 있음)",
    "example": "Our municipality collects food waste separately from other garbage.",
    "exampleKo": "우리 지방자치단체는 음식물 쓰레기를 다른 쓰레기와 분리 수거해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지방자치단체의 서비스",
        "example": "The municipality is responsible for maintaining local parks.",
        "exampleKo": "지방자치단체는 지역 공원을 관리할 책임이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "suffrage": {
    "meaning": "참정권 중 선거권, 공적 선거에서 투표할 권리 (불가산; 더 넓은 정치 참여권 전체와 구별)",
    "example": "The exhibition traces the history of women's suffrage in the country.",
    "exampleKo": "그 전시는 그 나라 여성 선거권의 역사를 살펴봐요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보통선거권 (universal suffrage)",
        "example": "Universal suffrage means that voting rights are generally extended to adult citizens without discrimination based on sex, race, or wealth.",
        "exampleKo": "보통선거권은 일반적으로 성별·인종·재산에 따른 차별 없이 성인 시민에게 투표권을 부여하는 것을 뜻해요.",
        "exampleReviewed": true
      }
    ]
  },
  "economics": {
    "meaning": "경제학, 희소한 자원의 배분과 생산·분배·소비 등을 연구하는 학문 (단수 취급; economy는 경제 자체)",
    "example": "She chose to study economics to understand how markets work.",
    "exampleKo": "그녀는 시장의 작동 원리를 이해하려고 경제학을 공부하기로 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경제학의 세부 분야",
        "example": "Behavioral economics studies how psychological factors influence economic decisions.",
        "exampleKo": "행동경제학은 심리적 요인이 경제적 결정에 어떤 영향을 미치는지 연구해요.",
        "exampleReviewed": true
      }
    ]
  },
  "inflation": {
    "meaning": "인플레이션, 경제 전반의 일반적인 물가 수준이 지속적으로 상승하는 현상; 팽창 (불가산)",
    "example": "High inflation has made groceries more expensive this year.",
    "exampleKo": "높은 물가 상승률 때문에 올해 식료품 가격이 더 비싸졌어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인플레이션과 구매력",
        "example": "If income stays the same, inflation reduces purchasing power.",
        "exampleKo": "소득이 그대로라면 인플레이션은 구매력을 떨어뜨려요.",
        "exampleReviewed": true
      },
      {
        "meaning": "물가 상승률이 낮아지는 것과 물가 하락 구분",
        "example": "A decline in inflation does not necessarily mean that prices are falling.",
        "exampleKo": "인플레이션율이 낮아진다고 반드시 물가가 하락하는 것은 아니에요.",
        "exampleReviewed": true
      }
    ]
  },
  "recession": {
    "meaning": "경기 침체, 경제 활동이 상당 기간 전반적으로 위축되는 현상 (정확한 판정 기준은 기관·국가마다 다름)",
    "example": "During a recession, businesses may cut spending and hiring.",
    "exampleKo": "경기 침체기에는 기업들이 지출과 채용을 줄일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경기 침체에 들어가다 (enter a recession)",
        "example": "An economy may enter a recession when production, employment, and spending decline broadly.",
        "exampleKo": "생산·고용·지출이 전반적으로 감소하면 경제가 경기 침체에 들어갈 수 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "경기 침체의 단순 판단 기준과 한계",
        "example": "Two consecutive quarters of falling real GDP are a common rule of thumb for a recession, not a universal definition.",
        "exampleKo": "실질 GDP가 두 분기 연속 감소하는 것은 흔히 쓰이는 경기 침체의 간이 판단 기준이지 보편적인 정의는 아니에요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit55High, item.word)) return;
    const p = audit55High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit56High = {
  "prosperity": {
    "meaning": "번영, 경제적 풍요와 성공을 누리는 상태 (불가산)",
    "example": "The port helped bring prosperity to the small coastal town.",
    "exampleKo": "그 항구는 작은 해안 마을의 번영에 기여했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경제적 번영 (economic prosperity)",
        "example": "Investment in education can contribute to long-term economic prosperity.",
        "exampleKo": "교육에 대한 투자는 장기적인 경제적 번영에 기여할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "revenue": {
    "meaning": "수익, 매출액, 정부 등의 세입 (비용을 차감하기 전의 수입; profit은 이익)",
    "example": "Ticket sales provide most of the museum's annual revenue.",
    "exampleKo": "입장권 판매는 박물관 연간 수입의 대부분을 차지해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "매출액과 이익 구분",
        "example": "Revenue increased, but profit fell because operating costs rose.",
        "exampleKo": "매출액은 늘었지만 운영 비용이 증가해 이익은 감소했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "expenditure": {
    "meaning": "지출, 비용의 지급 또는 그 금액 (가산·불가산); 에너지 소비",
    "example": "The report lists monthly expenditure on rent and utilities.",
    "exampleKo": "그 보고서에는 월세와 공과금에 대한 월별 지출이 나와 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 지출 (expenditure on)",
        "example": "Public expenditure on education increased last year.",
        "exampleKo": "지난해 교육에 대한 공공 지출이 증가했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "deficit": {
    "meaning": "적자, 수입보다 지출이 많을 때의 부족액; 결핍, 부족분",
    "example": "The city reduced its budget deficit by cutting unnecessary costs.",
    "exampleKo": "시는 불필요한 비용을 줄여 예산 적자를 축소했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "무역 적자 (trade deficit)",
        "example": "A trade deficit occurs when the value of imports exceeds the value of exports.",
        "exampleKo": "수입액이 수출액을 초과하면 무역 적자가 발생해요.",
        "exampleReviewed": true
      }
    ]
  },
  "surplus": {
    "meaning": "잉여, 필요량을 초과한 양; 흑자, 수입이 지출보다 많은 금액; 잉여의 (형용사)",
    "example": "A budget surplus allowed the school to buy new computers.",
    "exampleKo": "예산 흑자 덕분에 학교는 새 컴퓨터를 살 수 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잉여 재고 (surplus stock)",
        "example": "The retailer donated its surplus stock to a local charity.",
        "exampleKo": "소매업체는 남는 재고를 지역 자선단체에 기부했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "commodity": {
    "meaning": "상품, 거래되는 물품; 특히 원유·곡물·금속 등의 표준화된 원자재나 농산물",
    "example": "Coffee is an important agricultural commodity in many countries.",
    "exampleKo": "커피는 여러 나라에서 거래되는 중요한 농산물이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원자재 가격 (commodity prices)",
        "example": "Commodity prices can fluctuate with changes in global supply and demand.",
        "exampleKo": "원자재 가격은 세계 수요와 공급의 변화에 따라 변동할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "transaction": {
    "meaning": "거래, 상품·서비스·금전 등의 교환; 전산 처리 단위",
    "example": "Check the transaction details before confirming the payment.",
    "exampleKo": "결제를 확정하기 전에 거래 내역을 확인하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "거래를 완료하다 (complete a transaction)",
        "example": "The payment terminal displayed a message confirming that the transaction was complete.",
        "exampleKo": "결제 단말기에 거래가 완료됐다는 메시지가 표시됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "investment": {
    "meaning": "투자, 미래의 수익·편익을 기대하고 자원이나 자금을 투입하는 행위; 투자 자산",
    "example": "Buying equipment was a major investment for the small bakery.",
    "exampleKo": "장비 구입은 작은 빵집에 큰 투자였어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 투자 (investment in)",
        "example": "Investment in new equipment can improve production efficiency.",
        "exampleKo": "새로운 장비에 대한 투자는 생산 효율을 높일 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "portfolio": {
    "meaning": "포트폴리오, 투자 자산의 구성; 작품·성과 자료 모음; 담당 업무 영역",
    "example": "She reviewed her investment portfolio after the market fell.",
    "exampleKo": "그녀는 시장이 하락한 뒤 자신의 투자 포트폴리오를 점검했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작품 모음집 (design portfolio)",
        "example": "The designer included her best projects in her portfolio.",
        "exampleKo": "그 디자이너는 가장 뛰어난 프로젝트들을 포트폴리오에 담았어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "투자 자산의 구성",
        "example": "A diversified portfolio contains different types of investments.",
        "exampleKo": "분산된 포트폴리오는 여러 종류의 투자 자산으로 구성돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "equity": {
    "meaning": "자기자본, 자산에서 부채를 뺀 잔여 지분; 주식·소유 지분; 공정성",
    "example": "The founder invested more money to increase the company's equity.",
    "exampleKo": "창업자는 회사의 자기자본을 늘리려고 추가 자금을 투자했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공정성 (equity in)",
        "example": "The program promotes equity in access to education.",
        "exampleKo": "그 프로그램은 교육 기회의 공정성을 증진해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "자기자본의 회계적 의미",
        "example": "In accounting, equity equals assets minus liabilities.",
        "exampleKo": "회계에서 자기자본은 자산에서 부채를 뺀 금액이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "dividend": {
    "meaning": "배당금, 기업이 주주에게 지급하는 이익 등의 분배액; 수학의 피제수",
    "example": "The company paid a dividend to shareholders after a profitable year.",
    "exampleKo": "그 회사는 수익이 좋았던 한 해를 마친 뒤 주주들에게 배당금을 지급했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "배당금 지급 (pay a dividend)",
        "example": "The board decided not to pay a dividend this quarter.",
        "exampleKo": "이사회는 이번 분기에 배당금을 지급하지 않기로 결정했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "수학의 피제수",
        "example": "In twelve divided by three, twelve is the dividend.",
        "exampleKo": "12를 3으로 나누는 식에서 12는 피제수예요.",
        "exampleReviewed": true
      }
    ]
  },
  "monopoly": {
    "meaning": "독점, 특정 시장에서 단일 공급자가 지배하는 구조; 독점권, 독점 기업",
    "example": "A monopoly can leave consumers with fewer choices.",
    "exampleKo": "독점 기업이 시장을 지배하면 소비자들의 선택지가 줄어들 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독점권을 갖다 (have a monopoly on)",
        "example": "No company should have a monopoly on essential information.",
        "exampleKo": "어떤 회사도 필수적인 정보를 독점해서는 안 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "consumer": {
    "meaning": "소비자, 상품이나 서비스를 구매·이용하는 사람; 생태학의 소비자",
    "example": "Consumers should compare prices before making a purchase.",
    "exampleKo": "소비자는 물건을 사기 전에 가격을 비교하는 것이 좋아요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소비자 보호 (consumer protection)",
        "example": "Consumer protection laws aim to prevent unfair business practices.",
        "exampleKo": "소비자 보호법은 불공정한 영업 관행을 방지하는 데 목적이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "enterprise": {
    "meaning": "기업, 사업체; 어렵거나 중요한 사업·활동; 진취성",
    "example": "The enterprise expanded its operations into two new markets.",
    "exampleKo": "그 기업은 두 개의 새로운 시장으로 사업을 확장했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회적 기업 (social enterprise)",
        "example": "The social enterprise uses its profits to support local employment.",
        "exampleKo": "그 사회적 기업은 이익을 활용하여 지역 고용을 지원해요.",
        "exampleReviewed": true
      }
    ]
  },
  "entrepreneur": {
    "meaning": "기업가, 사업 기회를 발견하고 위험을 감수하여 사업을 시작·운영하는 사람",
    "example": "The young entrepreneur started a business from her garage.",
    "exampleKo": "그 젊은 기업가는 차고에서 사업을 시작했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기업가와 사업 기회",
        "example": "An entrepreneur often needs to identify an unmet customer need.",
        "exampleKo": "기업가는 흔히 아직 충족되지 않은 고객의 필요를 파악해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "labor": {
    "meaning": "노동, 일, 노동력 (불가산); 분만 과정; 힘들게 일하다 (동사; 영국식 labour)",
    "example": "The project requires skilled labor to install the equipment safely.",
    "exampleKo": "그 프로젝트에서 장비를 안전하게 설치하려면 숙련된 노동력이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "분만 중인 (in labor)",
        "example": "The nurse stayed with the patient while she was in labor.",
        "exampleKo": "간호사는 환자가 분만하는 동안 곁에 있었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "productivity": {
    "meaning": "생산성, 투입된 자원이나 노동에 비해 생산되는 산출량의 정도 (불가산)",
    "example": "Short breaks can improve productivity during a long workday.",
    "exampleKo": "긴 근무 시간 동안 짧게 쉬면 생산성이 높아질 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "노동 생산성 (labor productivity)",
        "example": "Labor productivity can be measured as output per hour worked.",
        "exampleKo": "노동 생산성은 노동 시간당 산출량으로 측정할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "incentive": {
    "meaning": "유인, 동기를 부여하는 보상이나 조건; 장려책 (가산; incentive to do)",
    "example": "The company offered an incentive for employees who completed the training.",
    "exampleKo": "회사는 교육을 마친 직원들에게 장려금을 제공했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 동기를 제공하다",
        "example": "Lower energy bills give households an incentive to conserve electricity.",
        "exampleKo": "전기요금 절감은 가정이 전기를 아낄 동기를 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "subsidy": {
    "meaning": "보조금, 정부·기관 등이 비용 부담을 줄이거나 활동을 지원하기 위해 제공하는 재정 지원 (복수 subsidies)",
    "example": "The government provided a subsidy to help farmers buy equipment.",
    "exampleKo": "정부는 농민들이 장비를 구입하도록 보조금을 지원했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "보조금을 받다 (receive a subsidy)",
        "example": "The transport operator received a subsidy to maintain rural bus services.",
        "exampleKo": "운송업체는 농촌 버스 운행을 유지하기 위한 보조금을 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "tariff": {
    "meaning": "관세, 주로 수입품에 부과하는 세금; 서비스 요금표·요율",
    "example": "A higher tariff may increase the price of imported goods.",
    "exampleKo": "관세가 높아지면 수입품 가격이 오를 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 관세를 부과하다 (impose a tariff on)",
        "example": "The country imposed a tariff on certain imported products.",
        "exampleKo": "그 나라는 특정 수입품에 관세를 부과했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "achieve": {
    "meaning": "달성하다, 노력하여 목표·성과를 이루다 (타동사; achieve a goal, achieve success)",
    "example": "She achieved her goal by practicing a little every day instead of cramming.",
    "exampleKo": "그녀는 벼락치기 대신 매일 조금씩 연습해 목표를 이루었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "목표 달성 (achieve an objective)",
        "example": "The team achieved its objective ahead of schedule.",
        "exampleKo": "팀은 예정된 일정보다 일찍 목표를 달성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "affect": {
    "meaning": "~에 영향을 미치다 (타동사, affect + 목적어; effect는 주로 영향·결과를 뜻하는 명사); 감동시키다",
    "example": "Using screens late at night can affect how easily you fall asleep.",
    "exampleKo": "늦은 밤에 화면을 보면 쉽게 잠드는 데 영향을 줄 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영향을 미치다 (affect + 목적어)",
        "example": "Changes in exchange rates can affect the cost of imported goods.",
        "exampleKo": "환율 변동은 수입품 가격에 영향을 줄 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "allow": {
    "meaning": "허락하다, 가능하게 하다 (타동사; allow A to do, allow doing); 고려하다 (allow for)",
    "example": "The pass allows visitors to enter the garden more than once on the same day.",
    "exampleKo": "이 이용권으로 방문객은 같은 날 정원에 여러 번 들어갈 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 고려하다 (allow for)",
        "example": "Allow for possible delays when planning your journey.",
        "exampleKo": "여행 일정을 계획할 때 지연 가능성을 고려하세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~가 …하도록 허용하다",
        "example": "The software allows users to customize their settings.",
        "exampleKo": "그 소프트웨어는 사용자가 설정을 직접 변경할 수 있게 해 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "appear": {
    "meaning": "나타나다, 모습을 드러내다 (자동사); ~처럼 보이다 (연결동사: appear + 형용사 / to do)",
    "example": "A rainbow appeared over the field after the afternoon shower.",
    "exampleKo": "오후에 소나기가 내린 뒤 들판 위로 무지개가 나타났습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~인 것처럼 보이다 (appear to do)",
        "example": "The results appear to support the original hypothesis.",
        "exampleKo": "그 결과는 처음의 가설을 뒷받침하는 것으로 보여요.",
        "exampleReviewed": true
      }
    ]
  },
  "avoid": {
    "meaning": "피하다, 회피하다 (타동사; avoid + 명사·동명사, 일반적으로 to부정사 불가)",
    "example": "We took a side street to avoid the traffic near the stadium.",
    "exampleKo": "경기장 근처의 교통 체증을 피하려고 골목길로 갔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 피하다 (avoid doing)",
        "example": "Try to avoid making the same mistake again.",
        "exampleKo": "같은 실수를 반복하지 않도록 하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "cause": {
    "meaning": "~의 원인이 되다, 초래하다 (타동사; cause A to do); 원인·대의명분 (명사)",
    "example": "Leaving the freezer door open can cause the food inside to thaw.",
    "exampleKo": "냉동실 문을 열어 두면 안에 있는 음식이 녹을 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~이 …하도록 만들다 (cause A to do)",
        "example": "The power outage caused the system to shut down.",
        "exampleKo": "정전으로 시스템이 종료됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "compare": {
    "meaning": "비교하다 (타동사; compare A with/to B); 비유하다 (compare A to B); 비교되다 (자동사)",
    "example": "The class compared two maps to see how the coastline had changed.",
    "exampleKo": "반 학생들은 해안선이 어떻게 달라졌는지 알아보려고 지도 두 장을 비교했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …에 비유하다 (compare A to B)",
        "example": "The teacher compared the human brain to a complex network.",
        "exampleKo": "선생님은 인간의 뇌를 복잡한 네트워크에 비유했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "consider": {
    "meaning": "고려하다, 숙고하다 (타동사; consider doing); ~을 …로 여기다 (consider A (to be) B)",
    "example": "Before choosing a college, consider the courses and the cost of living.",
    "exampleKo": "대학을 고르기 전에 전공 수업과 생활비를 고려하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 고려하다",
        "example": "We're considering moving the meeting to Friday.",
        "exampleKo": "회의를 금요일로 옮기는 것을 고려하고 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …로 여기다",
        "example": "Many researchers consider the evidence insufficient.",
        "exampleKo": "많은 연구자는 그 증거가 불충분하다고 여겨요.",
        "exampleReviewed": true
      }
    ]
  },
  "create": {
    "meaning": "창조하다, 만들다, 새로운 상황·기회를 만들어 내다 (타동사)",
    "example": "The students created a short video to explain how to sort household waste.",
    "exampleKo": "학생들은 가정 쓰레기 분리배출 방법을 설명하는 짧은 영상을 만들었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일자리를 창출하다 (create jobs)",
        "example": "The new facility is expected to create hundreds of jobs.",
        "exampleKo": "새 시설은 수백 개의 일자리를 창출할 것으로 예상돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "describe": {
    "meaning": "묘사하다, 설명하다 (타동사; describe A to B, describe A as B)",
    "example": "Use specific details to describe what you observed during the experiment.",
    "exampleKo": "실험 중 관찰한 내용을 묘사할 때는 구체적인 세부 정보를 사용하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …라고 묘사하다 (describe A as B)",
        "example": "The report describes the situation as a serious challenge.",
        "exampleKo": "보고서는 그 상황을 심각한 과제로 묘사해요.",
        "exampleReviewed": true
      }
    ]
  },
  "develop": {
    "meaning": "개발하다, 발전시키다, 형성하다 (타동사); 발전하다, 생기다 (자동사)",
    "example": "The team is developing a low-cost filter for communities without clean water.",
    "exampleKo": "그 팀은 깨끗한 물이 부족한 지역을 위해 저렴한 필터를 개발하고 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~이 생기다 (타동사 develop + 증상·질환)",
        "example": "She developed a cough a few days after the trip.",
        "exampleKo": "그녀는 여행 며칠 뒤 기침 증상이 생겼어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "발전하다 (자동사)",
        "example": "The town developed rapidly after the railway opened.",
        "exampleKo": "철도가 개통된 뒤 그 마을은 빠르게 발전했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "discover": {
    "meaning": "발견하다, 알아내다 (타동사; discover + 명사 / that / 의문사절; invent는 전에 없던 것을 발명하다)",
    "example": "Researchers discovered a new nesting site while tracking the birds.",
    "exampleKo": "연구진은 새들의 이동을 추적하다 새로운 번식지를 발견했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 사실을 알아내다 (discover that)",
        "example": "We discovered that the file had been saved in another folder.",
        "exampleKo": "파일이 다른 폴더에 저장되어 있다는 사실을 알아냈어요.",
        "exampleReviewed": true
      }
    ]
  },
  "encourage": {
    "meaning": "격려하다, 장려하다, 촉진하다 (타동사; encourage A to do)",
    "example": "Her coach encouraged her to try again after the first attempt failed.",
    "exampleKo": "첫 시도가 실패한 뒤 코치는 그녀에게 다시 도전하라고 격려했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "참여를 장려하다",
        "example": "The program encourages students to ask questions.",
        "exampleKo": "그 프로그램은 학생들이 질문하도록 장려해요.",
        "exampleReviewed": true
      }
    ]
  },
  "establish": {
    "meaning": "설립하다, 확립하다, 관계를 맺다; 사실을 입증하다 (타동사)",
    "example": "The town established a fund to help families after the flood.",
    "exampleKo": "마을은 홍수 피해를 입은 가족을 돕기 위한 기금을 마련했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사실·원인을 규명하다 (establish whether)",
        "example": "The investigators tried to establish whether the equipment had failed.",
        "exampleKo": "조사관들은 장비가 고장 났는지 규명하려고 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "exist": {
    "meaning": "존재하다, 실재하다, 생존하다 (자동사; 수동태로 쓰지 않음)",
    "example": "Several species of wild orchids exist only in this mountain region.",
    "exampleKo": "야생 난초 몇 종은 이 산악 지역에만 서식합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "존재 여부 (exist in)",
        "example": "Similar patterns exist in several unrelated languages.",
        "exampleKo": "비슷한 패턴이 서로 관련 없는 여러 언어에 존재해요.",
        "exampleReviewed": true
      }
    ]
  },
  "improve": {
    "meaning": "개선하다, 향상시키다 (타동사); 개선되다, 나아지다 (자동사)",
    "example": "Adding short breaks helped improve the students' focus during long lessons.",
    "exampleKo": "짧은 휴식 시간을 넣자 긴 수업 동안 학생들의 집중력이 향상되었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~보다 개선하다 (improve on)",
        "example": "The engineers improved on the original design.",
        "exampleKo": "기술자들은 기존 설계를 개선했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "향상되다 (자동사)",
        "example": "Her pronunciation improved with regular practice.",
        "exampleKo": "꾸준한 연습으로 그녀의 발음이 향상됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "include": {
    "meaning": "포함하다, 구성 요소로 넣다 (타동사; include는 일부·전체 포함 가능, consist of는 전체 구성 명시)",
    "example": "Please include the source of each photograph in your report.",
    "exampleKo": "보고서에 사진마다 출처를 표시하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~이 포함되다 (be included in)",
        "example": "Breakfast is included in the room rate.",
        "exampleKo": "객실 요금에 아침 식사가 포함되어 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "increase": {
    "meaning": "증가하다 (자동사), 증가시키다 (타동사); 증가 (명사 /ˈɪnkriːs/; 동사 /ɪnˈkriːs/)",
    "example": "The city planted shade trees to reduce the heat as summer temperatures increase.",
    "exampleKo": "여름 기온이 오르자 시는 더위를 줄이려고 그늘 나무를 심었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~만큼 증가하다 (increase by)",
        "example": "Sales increased by ten percent over the previous year.",
        "exampleKo": "매출이 전년보다 10% 증가했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~으로 증가하다 (increase to)",
        "example": "The number of participants increased to two hundred.",
        "exampleKo": "참가자 수가 200명으로 늘었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "influence": {
    "meaning": "~에 영향을 미치다 (타동사); 영향, 영향력 (명사: influence on)",
    "example": "Friends can influence the music we listen to and the hobbies we try.",
    "exampleKo": "친구들은 우리가 듣는 음악과 새로 해 보는 취미에 영향을 줄 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "영향을 받다 (be influenced by)",
        "example": "Consumer decisions are often influenced by online reviews.",
        "exampleKo": "소비자의 결정은 흔히 온라인 후기에 영향을 받아요.",
        "exampleReviewed": true
      }
    ]
  },
  "involve": {
    "meaning": "포함하다, 수반하다; ~을 참여시키다·관련시키다 (타동사; involve doing, involve A in B)",
    "example": "The project will involve students, teachers, and families from the neighborhood.",
    "exampleKo": "그 프로젝트에는 동네의 학생, 교사, 가족들이 참여할 예정입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 일을 수반하다 (involve doing)",
        "example": "The job involves working with people from different backgrounds.",
        "exampleKo": "그 일은 다양한 배경을 가진 사람들과 함께 일하는 것을 수반해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …에 참여시키다",
        "example": "The organizers involved local residents in the planning process.",
        "exampleKo": "주최 측은 지역 주민들을 계획 과정에 참여시켰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "manage": {
    "meaning": "관리하다, 운영하다 (타동사); 어려운 일을 해내다 (manage to do); 그럭저럭 해 나가다",
    "example": "She manages the community garden and keeps a schedule for watering.",
    "exampleKo": "그녀는 공동체 텃밭을 관리하며 물 주는 일정을 정리합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "어렵게 ~해내다 (manage to do)",
        "example": "We managed to finish the report before the deadline.",
        "exampleKo": "우리는 마감일 전에 간신히 보고서를 완성했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "offer": {
    "meaning": "제공하다, 제안하다 (타동사; offer A B / offer B to A / offer to do); 제안·제공 (명사)",
    "example": "The library offers free computer classes for adults on Saturday mornings.",
    "exampleKo": "도서관은 토요일 아침마다 성인을 위한 무료 컴퓨터 수업을 제공합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자발적으로 ~하겠다고 제안하다 (offer to do)",
        "example": "She offered to drive us to the station.",
        "exampleKo": "그녀는 우리를 역까지 태워 주겠다고 했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에게 …을 제공하다 (offer A B)",
        "example": "The company offered its employees flexible working hours.",
        "exampleKo": "회사는 직원들에게 유연한 근무 시간을 제공했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "produce": {
    "meaning": "생산하다, 만들어 내다, 결과를 낳다 (타동사 /prəˈduːs/); 농산물 (명사 /ˈproʊduːs/)",
    "example": "This farm produces enough vegetables to supply three local schools.",
    "exampleKo": "이 농장은 지역 학교 세 곳에 공급할 만큼의 채소를 생산합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "농산물 (명사, 불가산)",
        "example": "The market sells fresh local produce.",
        "exampleKo": "그 시장은 지역에서 생산된 신선한 농산물을 판매해요.",
        "exampleReviewed": true
      }
    ]
  },
  "protect": {
    "meaning": "보호하다, 지키다 (타동사; protect A from/against B)",
    "example": "A fence protects the young trees from animals and passing bicycles.",
    "exampleKo": "울타리는 어린 나무를 동물과 자전거로부터 보호합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로부터 보호하다 (protect A against B)",
        "example": "Regular backups help protect your files against data loss.",
        "exampleKo": "정기적인 백업은 데이터 손실로부터 파일을 보호하는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "provide": {
    "meaning": "제공하다, 공급하다 (타동사; provide A with B / provide B for A)",
    "example": "The guide provided each hiker with a map and an emergency contact number.",
    "exampleKo": "안내자는 등산객마다 지도와 비상 연락처를 제공했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 …을 제공하다 (provide A with B)",
        "example": "The course provides beginners with practical learning materials.",
        "exampleKo": "그 강좌는 초보자에게 실용적인 학습 자료를 제공해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …에게 제공하다 (provide B for A)",
        "example": "The organization provides meals for families in need.",
        "exampleKo": "그 단체는 도움이 필요한 가정에 식사를 제공해요.",
        "exampleReviewed": true
      }
    ]
  },
  "realize": {
    "meaning": "깨닫다, 알아차리다; 목표·꿈을 실현하다; 자산을 현금화하다 (타동사; 영국식 realise도 사용)",
    "example": "I realized I had taken the wrong bus when we reached the airport.",
    "exampleKo": "공항에 도착해서야 버스를 잘못 탔다는 것을 깨달았습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꿈을 실현하다 (realize a dream)",
        "example": "After years of training, she realized her dream of becoming a pilot.",
        "exampleKo": "수년간 훈련한 끝에 그녀는 조종사가 되겠다는 꿈을 실현했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "reduce": {
    "meaning": "줄이다, 감소시키다 (타동사; reduce A by 감소량 / to 결과값); 단순화하다",
    "example": "Using both sides of each sheet can reduce the amount of paper we waste.",
    "exampleKo": "종이의 양면을 모두 사용하면 낭비되는 종이를 줄일 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~만큼 줄이다 (reduce by)",
        "example": "The factory reduced energy consumption by fifteen percent.",
        "exampleKo": "공장은 에너지 소비량을 15% 줄였어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~으로 줄이다 (reduce to)",
        "example": "The new process reduced waiting time to five minutes.",
        "exampleKo": "새 절차는 대기 시간을 5분으로 줄였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "remain": {
    "meaning": "남아 있다, 계속 ~인 상태이다 (자동사·연결동사; remain + 형용사/명사); 남은 것 (복수 remains)",
    "example": "Only a few seats remain, so please reserve yours before Friday.",
    "exampleKo": "남은 자리가 몇 개뿐이니 금요일 전에 예약해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "계속 ~한 상태이다",
        "example": "The cause of the problem remains unclear.",
        "exampleKo": "문제의 원인은 여전히 불분명해요.",
        "exampleReviewed": true
      }
    ]
  },
  "require": {
    "meaning": "요구하다, 필요로 하다 (타동사; require A to do, require that A + 동사원형)",
    "example": "The application will require your address and a contact phone number.",
    "exampleKo": "신청서에는 주소와 연락 가능한 전화번호가 필요합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 …하도록 요구하다 (require A to do)",
        "example": "The policy requires employees to complete annual safety training.",
        "exampleKo": "그 방침은 직원들이 매년 안전 교육을 이수하도록 요구해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~이 …할 것을 요구하다 (require that)",
        "example": "The rules require that every participant sign a consent form.",
        "exampleKo": "규정에 따라 모든 참가자는 동의서에 서명해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "respond": {
    "meaning": "응답하다, 반응하다 (주로 자동사; respond to + 명사, respond that + 절; answer는 직접 목적어 가능)",
    "example": "The company responded to customers' questions within one business day.",
    "exampleKo": "회사는 영업일 기준 하루 안에 고객 문의에 답변했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 반응하다 (respond to)",
        "example": "The system responds quickly to changes in temperature.",
        "exampleKo": "그 시스템은 온도 변화에 빠르게 반응해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "응답하다 (respond that)",
        "example": "He responded that he needed more time.",
        "exampleKo": "그는 시간이 더 필요하다고 답했어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit56High, item.word)) return;
    const p = audit56High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit57High = {
  "solve": {
    "meaning": "해결하다, 문제·수수께끼의 답을 찾다 (타동사; solve a problem/equation)",
    "example": "The engineers solved the drainage problem by changing the slope of the path.",
    "exampleKo": "기술자들은 길의 경사를 바꾸어 배수 문제를 해결했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방정식을 풀다",
        "example": "The students learned how to solve a quadratic equation.",
        "exampleKo": "학생들은 이차방정식을 푸는 방법을 배웠어요.",
        "exampleReviewed": true
      }
    ]
  },
  "support": {
    "meaning": "지지하다, 지원하다, 부양하다; 받치다; 증거로 뒷받침하다 (타동사); 지지·지원 (명사)",
    "example": "Local businesses supported the festival by donating food and supplies.",
    "exampleKo": "지역 업체들은 음식과 물품을 기부해 축제를 지원했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주장을 뒷받침하다",
        "example": "The available evidence supports her conclusion.",
        "exampleKo": "확보된 증거는 그녀의 결론을 뒷받침해요.",
        "exampleReviewed": true
      }
    ]
  },
  "suggest": {
    "meaning": "제안하다 (suggest doing / suggest that + 주어 + 동사원형); 암시하다, 시사하다 (타동사)",
    "example": "The report suggests taking the train because it produces less pollution.",
    "exampleKo": "보고서는 오염을 덜 일으키므로 기차를 이용하라고 제안합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 결과가 ~을 시사하다 (suggest that)",
        "example": "The findings suggest that sleep quality may affect memory.",
        "exampleKo": "연구 결과는 수면의 질이 기억력에 영향을 줄 수 있음을 시사해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~하자고 제안하다 (suggest that)",
        "example": "She suggested that we postpone the meeting until Monday.",
        "exampleKo": "그녀는 회의를 월요일까지 미루자고 제안했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "suppose": {
    "meaning": "가정하다, 추측하다, ~라고 생각하다 (suppose that); suppose로 가정 상황 제시; be supposed to는 예정·의무",
    "example": "Suppose the power goes out; where can we find a flashlight?",
    "exampleKo": "정전이 된다고 가정해 봅시다. 손전등은 어디서 찾을 수 있을까요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기로 되어 있다 (be supposed to)",
        "example": "We're supposed to submit the assignment by Friday.",
        "exampleKo": "우리는 금요일까지 과제를 제출하기로 되어 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "survive": {
    "meaning": "살아남다, 생존하다 (자동사); ~을 견뎌 살아남다 (타동사); ~보다 오래 살다",
    "example": "Some desert plants survive for months with very little rain.",
    "exampleKo": "어떤 사막 식물은 비가 거의 오지 않아도 몇 달 동안 살아남습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 겪고 살아남다 (타동사)",
        "example": "The old building survived several severe storms.",
        "exampleKo": "그 오래된 건물은 여러 차례의 심한 폭풍을 견뎌 냈어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 의존하여 생존하다 (survive on)",
        "example": "Some plants can survive on very little water.",
        "exampleKo": "일부 식물은 아주 적은 물만으로도 살아남을 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accept": {
    "meaning": "받아들이다, 수락하다, 인정하다 (타동사; accept an offer / accept that); receive는 받는 행위 자체",
    "example": "The club accepts new members who can attend the weekly meetings.",
    "exampleKo": "그 동아리는 주간 모임에 참석할 수 있는 새 회원을 받습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사실을 인정하다 (accept that)",
        "example": "He finally accepted that the original plan would not work.",
        "exampleKo": "그는 마침내 원래 계획이 효과가 없을 것임을 인정했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "argue": {
    "meaning": "논쟁하다, 말다툼하다 (자동사; argue with A about B); 논거를 들어 주장하다 (argue that/for/against)",
    "example": "The neighbors argued about the fence until they agreed to share the repair cost.",
    "exampleKo": "이웃들은 수리비를 함께 부담하기로 할 때까지 울타리 문제로 논쟁했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라고 논증하다 (argue that)",
        "example": "The author argues that public transport should be more accessible.",
        "exampleKo": "저자는 대중교통을 더 쉽게 이용할 수 있어야 한다고 주장해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 지지·반대하는 논거를 제시하다",
        "example": "The article argues against introducing the new rule.",
        "exampleKo": "그 글은 새 규칙 도입에 반대하는 논거를 제시해요.",
        "exampleReviewed": true
      }
    ]
  },
  "attend": {
    "meaning": "참석하다, 출석하다 (타동사; attend a meeting); 주의를 기울이다, 처리하다 (attend to)",
    "example": "More than a hundred families attended the school's open house.",
    "exampleKo": "백 가구가 넘는 가족이 학교 공개 행사에 참석했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 돌보다·처리하다 (attend to)",
        "example": "The receptionist attended to several urgent requests.",
        "exampleKo": "안내 직원은 몇 가지 긴급한 요청을 처리했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "communicate": {
    "meaning": "의사소통하다 (자동사; communicate with); 정보·생각을 전달하다 (타동사; communicate A to B)",
    "example": "The team used clear signals to communicate during the noisy field exercise.",
    "exampleKo": "팀원들은 시끄러운 야외 훈련 중 명확한 신호로 의사소통했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 전달하다 (communicate A to B)",
        "example": "Managers should communicate changes clearly to their teams.",
        "exampleKo": "관리자는 변경 사항을 팀원들에게 명확하게 전달해야 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "contribute": {
    "meaning": "기여하다, 원인이 되다 (자동사; contribute to); 기부하다, 제공하다 (타동사; contribute A to B)",
    "example": "Each student contributed one idea to the class plan for reducing waste.",
    "exampleKo": "학생들은 쓰레기를 줄이기 위한 학급 계획에 각자 아이디어를 하나씩 보탰습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 기여하다·일조하다 (contribute to)",
        "example": "Regular exercise can contribute to better sleep.",
        "exampleKo": "규칙적인 운동은 수면의 질을 높이는 데 도움이 될 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "analyze": {
    "meaning": "분석하다, 구성 요소나 자료를 체계적으로 검토하다 (타동사; 영국식 analyse)",
    "example": "Researchers will analyze the survey results before publishing their report.",
    "exampleKo": "연구진은 보고서를 발표하기 전에 설문 결과를 분석할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자료를 분석하다",
        "example": "The researchers analyzed the data to identify patterns.",
        "exampleKo": "연구진은 패턴을 찾기 위해 데이터를 분석했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assess": {
    "meaning": "평가하다, 상태·위험·가치 등을 판단하다 (타동사; assess whether)",
    "example": "The doctor will assess the patient's condition before recommending treatment.",
    "exampleKo": "의사는 치료를 권하기 전에 환자의 상태를 평가할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "위험을 평가하다 (assess the risk)",
        "example": "The team assessed the risks before starting the project.",
        "exampleKo": "팀은 프로젝트를 시작하기 전에 위험 요소를 평가했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assume": {
    "meaning": "가정하다, 증거가 충분하지 않은 상태에서 사실로 여기다; 책임·역할을 맡다 (타동사)",
    "example": "We should not assume that everyone has access to the internet.",
    "exampleKo": "모든 사람이 인터넷을 이용할 수 있다고 가정해서는 안 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "책임을 맡다 (assume responsibility)",
        "example": "She assumed responsibility for managing the new department.",
        "exampleKo": "그녀는 새 부서를 관리할 책임을 맡았어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "가정하다와 증명하다 구별",
        "example": "The model assumes that demand remains constant.",
        "exampleKo": "그 모형은 수요가 일정하게 유지된다고 가정해요.",
        "exampleReviewed": true
      }
    ]
  },
  "claim": {
    "meaning": "주장하다 (claim that / claim to do); 권리·보상금을 청구하다; 목숨을 앗아 가다 (타동사); 주장·청구 (명사)",
    "example": "The manufacturer claims that the battery lasts up to twelve hours.",
    "exampleKo": "제조사는 그 배터리가 최대 12시간 지속된다고 주장해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "환급을 청구하다",
        "example": "Customers can claim a refund if the product is defective.",
        "exampleKo": "제품에 결함이 있으면 고객은 환불을 청구할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "clarify": {
    "meaning": "명확히 하다, 이해하기 쉽게 설명하다 (타동사; clarify a point / clarify what)",
    "example": "Could you clarify what you mean by 'urgent'?",
    "exampleKo": "'긴급하다'는 말씀이 정확히 어떤 뜻인지 설명해 주실 수 있나요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "오해를 해소하도록 명확히 설명하다",
        "example": "The manager clarified the purpose of the new policy.",
        "exampleKo": "관리자는 새 방침의 목적을 명확히 설명했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "conduct": {
    "meaning": "수행하다, 진행하다; 지휘하다; 열·전기를 전도하다 (타동사 /kənˈdʌkt/); 행동·행실 (명사 /ˈkɑːndʌkt/)",
    "example": "The university conducted a study on students' sleep habits.",
    "exampleKo": "그 대학은 학생들의 수면 습관에 관한 연구를 수행했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전기를 전도하다",
        "example": "Metals such as copper conduct electricity well.",
        "exampleKo": "구리와 같은 금속은 전기를 잘 전도해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "행실 (명사)",
        "example": "The school has a clear code of conduct for students.",
        "exampleKo": "학교에는 명확한 학생 행동 규범이 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "confirm": {
    "meaning": "확인하다, 사실임을 확증하다; 예약·일정을 확정하다 (타동사; confirm that)",
    "example": "Please confirm your reservation by replying to the email.",
    "exampleKo": "이메일에 답장해서 예약을 확인해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가설을 뒷받침하는 결과를 확인하다",
        "example": "Further tests confirmed that the material was resistant to heat.",
        "exampleKo": "추가 시험을 통해 그 재료가 열에 강하다는 사실을 확인했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "connect": {
    "meaning": "연결하다·연결되다 (타동사·자동사; connect A to/with B); 관련짓다",
    "example": "The bridge connects the two sides of the river.",
    "exampleKo": "그 다리는 강 양쪽을 이어 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 연결하다 (connect A to B)",
        "example": "Connect the device to a stable internet connection.",
        "exampleKo": "기기를 안정적인 인터넷에 연결하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "consist": {
    "meaning": "~로 구성되다 (자동사; consist of, 일반적으로 수동태로 쓰지 않음); 본질이 ~에 있다 (consist in)",
    "example": "The committee consists of five teachers and two parents.",
    "exampleKo": "그 위원회는 교사 다섯 명과 학부모 두 명으로 구성돼 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "본질이 ~에 있다 (consist in)",
        "example": "The difficulty consists in finding a solution that satisfies everyone.",
        "exampleKo": "어려움의 핵심은 모두가 만족할 해결책을 찾는 데 있어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~로 이루어지다 (consist of)",
        "example": "The course consists of six modules and a final project.",
        "exampleKo": "그 강좌는 여섯 개의 학습 단원과 최종 프로젝트로 이루어져 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "convince": {
    "meaning": "확신시키다, 납득시키다; 설득하다 (타동사; convince A of B / convince A that / convince A to do)",
    "example": "She used clear evidence to convince the team to change its plan.",
    "exampleKo": "그녀는 명확한 근거를 들어 팀이 계획을 바꾸도록 설득했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 …라는 확신을 주다",
        "example": "The evidence convinced the committee that the proposal was feasible.",
        "exampleKo": "그 증거는 위원회가 제안이 실행 가능하다고 확신하게 했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 납득시키다 (convince A of B)",
        "example": "The presentation convinced investors of the project's potential.",
        "exampleKo": "발표는 투자자들에게 프로젝트의 잠재력을 확신시켰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "demonstrate": {
    "meaning": "보여 주다, 시연하다, 증명·입증하다 (타동사; demonstrate how/that); 시위하다 (자동사)",
    "example": "The experiment demonstrates how heat affects the material.",
    "exampleKo": "그 실험은 열이 물질에 어떤 영향을 미치는지 보여 줘요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방법을 시연하다 (demonstrate how)",
        "example": "The instructor demonstrated how to use the safety equipment.",
        "exampleKo": "강사는 안전 장비 사용법을 시연했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "입증하다 (demonstrate that)",
        "example": "The experiment demonstrated that the coating reduced heat loss.",
        "exampleKo": "실험은 코팅이 열 손실을 줄였음을 입증했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "determine": {
    "meaning": "결정하다, 원인·사실을 알아내다; 영향을 주어 좌우하다 (타동사; determine whether)",
    "example": "The test results will help determine the cause of the problem.",
    "exampleKo": "검사 결과는 문제의 원인을 판단하는 데 도움이 될 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결과를 좌우하다",
        "example": "Several factors determine how quickly the material dries.",
        "exampleKo": "여러 요인이 재료가 마르는 속도를 좌우해요.",
        "exampleReviewed": true
      }
    ]
  },
  "distinguish": {
    "meaning": "구별하다 (타동사·자동사; distinguish A from B / distinguish between A and B); 두드러지게 하다",
    "example": "Young children sometimes struggle to distinguish fact from fiction.",
    "exampleKo": "어린아이들은 때로 사실과 허구를 구별하는 데 어려움을 겪어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 …을 구별하다",
        "example": "It is important to distinguish between correlation and causation.",
        "exampleKo": "상관관계와 인과관계를 구별하는 것이 중요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "distribute": {
    "meaning": "분배하다, 배포하다, 유통하다 (타동사; distribute A to/among B); 공간에 분포시키다",
    "example": "Volunteers distributed blankets to families affected by the flood.",
    "exampleKo": "자원봉사자들은 홍수 피해를 입은 가족들에게 담요를 나눠 줬어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "고르게 분포시키다",
        "example": "The heating system distributes warm air evenly throughout the building.",
        "exampleKo": "난방 시스템은 건물 전체에 따뜻한 공기를 고르게 공급해요.",
        "exampleReviewed": true
      }
    ]
  },
  "emphasize": {
    "meaning": "강조하다, 중요성을 부각하다 (타동사; emphasize A / emphasize that; 영국식 emphasise)",
    "example": "The instructor emphasized the importance of wearing safety glasses.",
    "exampleKo": "강사는 보안경 착용의 중요성을 강조했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 점을 강조하다",
        "example": "The report emphasizes that the results should be interpreted cautiously.",
        "exampleKo": "보고서는 결과를 신중하게 해석해야 한다는 점을 강조해요.",
        "exampleReviewed": true
      }
    ]
  },
  "enable": {
    "meaning": "가능하게 하다, 할 수 있도록 하다 (타동사; enable A to do); 기능을 활성화하다",
    "example": "The new software will enable staff to work from home securely.",
    "exampleKo": "새 소프트웨어를 사용하면 직원들이 집에서도 안전하게 일할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기능을 활성화하다",
        "example": "You can enable automatic updates in the settings menu.",
        "exampleKo": "설정 메뉴에서 자동 업데이트를 활성화할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ensure": {
    "meaning": "확실하게 하다, 어떤 결과가 이루어지도록 보장하다 (타동사; ensure that); assure는 사람을 안심시키다, insure는 보험에 가입시키다",
    "example": "Please check the address again to ensure the package reaches the right person.",
    "exampleKo": "소포가 올바른 사람에게 도착하도록 주소를 다시 확인해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하도록 확실히 하다",
        "example": "The team added a final check to ensure that the data was accurate.",
        "exampleKo": "팀은 데이터가 정확한지 확실히 하기 위해 최종 확인 절차를 추가했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "ensure와 assure 구분",
        "example": "We assured the customers that the issue would be resolved and took steps to ensure it would not recur.",
        "exampleKo": "우리는 고객에게 문제가 해결될 것이라고 안심시키고 문제가 반복되지 않도록 조치했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "evaluate": {
    "meaning": "평가하다, 기준에 따라 가치·효과를 판단하다 (타동사); 수학에서 식의 값을 구하다",
    "example": "The judges will evaluate each design based on safety and cost.",
    "exampleKo": "심사위원들은 안전성과 비용을 기준으로 각 설계를 평가할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "식의 값을 구하다 (수학)",
        "example": "Evaluate the expression when x equals three.",
        "exampleKo": "x가 3일 때 식의 값을 구하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "examine": {
    "meaning": "조사하다, 검토하다, 자세히 살피다; 진찰하다, 시험을 치르게 하다 (타동사)",
    "example": "The mechanic examined the engine to find the source of the noise.",
    "exampleKo": "정비사는 소음의 원인을 찾기 위해 엔진을 점검했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자료를 상세히 검토하다",
        "example": "The researchers examined whether the results could be replicated.",
        "exampleKo": "연구진은 연구 결과를 재현할 수 있는지 검토했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "expand": {
    "meaning": "확장하다, 확대하다 (타동사); 팽창하다, 확대되다 (자동사); 상세히 설명하다 (expand on)",
    "example": "The library plans to expand its collection of foreign-language books.",
    "exampleKo": "도서관은 외국어 도서 소장량을 늘릴 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대해 더 자세히 설명하다 (expand on)",
        "example": "Could you expand on the second point in your presentation?",
        "exampleKo": "발표의 두 번째 요점을 더 자세히 설명해 주시겠어요?",
        "exampleReviewed": true
      },
      {
        "meaning": "팽창하다 (자동사)",
        "example": "Most metals expand when heated.",
        "exampleKo": "대부분의 금속은 가열하면 팽창해요.",
        "exampleReviewed": true
      }
    ]
  },
  "explore": {
    "meaning": "탐험하다, 탐색하다, 가능성·문제를 탐구하다 (타동사)",
    "example": "The students explored different ways to reduce food waste.",
    "exampleKo": "학생들은 음식물 쓰레기를 줄이는 여러 방법을 탐구했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가능성을 탐색하다",
        "example": "The study explores the potential benefits of remote work.",
        "exampleKo": "그 연구는 원격 근무가 가져올 수 있는 잠재적 이점을 탐구해요.",
        "exampleReviewed": true
      }
    ]
  },
  "express": {
    "meaning": "표현하다, 나타내다 (타동사; express A in B); 급행의 (형용사)",
    "example": "He found it difficult to express his feelings in words.",
    "exampleKo": "그는 자기 감정을 말로 표현하기 어려워했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수식·수치로 나타내다",
        "example": "The results are expressed as percentages.",
        "exampleKo": "결과는 백분율로 표시돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "extend": {
    "meaning": "연장하다, 확대하다, 내밀다 (타동사); 이어지다, 뻗다 (자동사); extend A by/to",
    "example": "We asked the landlord to extend the lease for another year.",
    "exampleKo": "우리는 집주인에게 임대차 계약을 1년 더 연장해 달라고 요청했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~까지 뻗어 있다 (extend from A to B)",
        "example": "The park extends from the river to the hills.",
        "exampleKo": "공원은 강에서 언덕까지 이어져 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "gain": {
    "meaning": "얻다, 획득하다, 증가시키다 (타동사); 증가하다 (자동사); 이득 (명사)",
    "example": "She gained valuable experience while working at the hospital.",
    "exampleKo": "그녀는 병원에서 일하면서 귀중한 경험을 쌓았어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대한 통찰을 얻다 (gain insight into)",
        "example": "The interviews helped us gain insight into customers' needs.",
        "exampleKo": "인터뷰는 고객의 필요를 더 깊이 이해하는 데 도움이 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "identify": {
    "meaning": "식별하다, 신원을 확인하다, 문제·원인을 밝혀내다 (타동사); 공감하다·동일시하다 (identify with)",
    "example": "Police used security footage to identify the suspect.",
    "exampleKo": "경찰은 보안 카메라 영상을 이용해 용의자의 신원을 확인했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 공감하다 (identify with)",
        "example": "Many readers identify with the main character's struggles.",
        "exampleKo": "많은 독자는 주인공이 겪는 어려움에 공감해요.",
        "exampleReviewed": true
      }
    ]
  },
  "indicate": {
    "meaning": "나타내다, 표시하다, 시사하다 (타동사; indicate that); 방향 등을 가리키다",
    "example": "The warning light indicates that the battery is low.",
    "exampleKo": "경고등은 배터리 잔량이 부족하다는 것을 나타내요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 시사하다",
        "example": "The measurements indicate a gradual decline in temperature.",
        "exampleKo": "측정값은 온도가 점차 낮아지고 있음을 보여 줘요.",
        "exampleReviewed": true
      }
    ]
  },
  "interpret": {
    "meaning": "해석하다, 의미를 이해하다 (타동사; interpret A as B); 통역하다 (자동사·타동사)",
    "example": "Two experts may interpret the same data differently.",
    "exampleKo": "전문가 두 명이 같은 데이터를 다르게 해석할 수도 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 해석하다 (interpret A as B)",
        "example": "She interpreted his silence as a sign of disagreement.",
        "exampleKo": "그녀는 그의 침묵을 동의하지 않는다는 표시로 해석했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "통역하다",
        "example": "She interpreted for the visiting delegation during the meeting.",
        "exampleKo": "그녀는 회의 중 방문 대표단을 위해 통역했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "maintain": {
    "meaning": "유지하다, 관리·정비하다; 어떤 주장이 사실이라고 계속 주장하다 (타동사; maintain that)",
    "example": "The building staff maintain the elevators every month.",
    "exampleKo": "건물 관리 직원들은 매달 엘리베이터를 정비해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라고 계속 주장하다",
        "example": "The researcher maintains that the original conclusion is valid.",
        "exampleKo": "그 연구자는 기존 결론이 타당하다고 계속 주장해요.",
        "exampleReviewed": true
      }
    ]
  },
  "obtain": {
    "meaning": "얻다, 획득하다 (타동사; obtain A from B; get보다 격식 있는 표현)",
    "example": "You must obtain permission before entering the research area.",
    "exampleKo": "연구 구역에 들어가기 전에 허가를 받아야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자료를 확보하다 (obtain A from B)",
        "example": "We obtained the original records from the university archive.",
        "exampleKo": "우리는 대학 기록 보관소에서 원본 기록을 확보했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "perform": {
    "meaning": "수행하다, 실시하다 (타동사); 공연하다, 성과를 내다 (자동사·타동사)",
    "example": "The technician will perform a safety check before takeoff.",
    "exampleKo": "기술자가 이륙 전에 안전 점검을 수행할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "성과를 내다 (자동사)",
        "example": "The new model performed better than expected in the tests.",
        "exampleKo": "새 모델은 시험에서 예상보다 좋은 성능을 보였어요.",
        "exampleReviewed": true
      }
    ]
  },
  "persuade": {
    "meaning": "설득하다, 납득시켜 행동하게 하다 (타동사; persuade A to do / persuade A that / persuade A into doing)",
    "example": "She tried to persuade her friend to wear a helmet.",
    "exampleKo": "그녀는 친구에게 헬멧을 쓰라고 설득하려고 했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하지 않도록 설득하다",
        "example": "We persuaded them not to cancel the event.",
        "exampleKo": "우리는 그들에게 행사를 취소하지 말라고 설득했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "prevent": {
    "meaning": "막다, 예방하다 (타동사; prevent A from doing)",
    "example": "Washing your hands regularly helps prevent infection.",
    "exampleKo": "손을 규칙적으로 씻으면 감염을 예방하는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~가 …하는 것을 막다",
        "example": "The barrier prevents vehicles from entering the pedestrian zone.",
        "exampleKo": "그 차단 시설은 차량이 보행자 구역에 진입하는 것을 막아요.",
        "exampleReviewed": true
      }
    ]
  },
  "publish": {
    "meaning": "출판하다, 발행하다, 공개하다 (타동사; 연구 결과·기사·책 등을 공개)",
    "example": "The author plans to publish her first novel next spring.",
    "exampleKo": "작가는 내년 봄에 첫 소설을 출판할 계획이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 결과를 발표하다",
        "example": "The journal published the findings of the study.",
        "exampleKo": "그 학술지는 연구 결과를 발표했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "recognize": {
    "meaning": "알아보다, 식별하다; 인정하다, 중요성을 알아차리다 (타동사; recognize A as B / recognize that)",
    "example": "I didn't recognize my old teacher with his new haircut.",
    "exampleKo": "선생님이 머리를 새로 자르셔서 알아보지 못했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 인정하다",
        "example": "The organization recognizes volunteer work as valuable experience.",
        "exampleKo": "그 단체는 자원봉사 활동을 가치 있는 경험으로 인정해요.",
        "exampleReviewed": true
      }
    ]
  },
  "recommend": {
    "meaning": "추천하다, 권고하다 (타동사; recommend A to B / recommend doing / recommend that + 주어 + 동사원형)",
    "example": "The librarian can recommend a book for beginners.",
    "exampleKo": "사서가 초보자에게 알맞은 책을 추천해 줄 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 것을 권고하다 (recommend that)",
        "example": "The committee recommends that all staff receive additional training.",
        "exampleKo": "위원회는 모든 직원이 추가 교육을 받도록 권고해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~하는 것을 추천하다 (recommend doing)",
        "example": "I recommend reviewing the notes before taking the test.",
        "exampleKo": "시험을 보기 전에 필기 내용을 복습하는 것을 추천해요.",
        "exampleReviewed": true
      }
    ]
  },
  "reflect": {
    "meaning": "반영하다, 빛·열 등을 반사하다 (타동사); 숙고하다, 되돌아보다 (자동사; reflect on)",
    "example": "The survey results reflect what local residents need.",
    "exampleKo": "설문조사 결과는 지역 주민들이 필요로 하는 것을 반영해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 되돌아보다 (reflect on)",
        "example": "Take some time to reflect on what you learned from the experience.",
        "exampleKo": "그 경험에서 무엇을 배웠는지 되돌아볼 시간을 가지세요.",
        "exampleReviewed": true
      },
      {
        "meaning": "빛을 반사하다",
        "example": "The mirror reflects light toward the wall.",
        "exampleKo": "거울은 빛을 벽 쪽으로 반사해요.",
        "exampleReviewed": true
      }
    ]
  },
  "reject": {
    "meaning": "거절하다, 받아들이지 않다, 기각하다 (타동사); 물리치다·거부 반응을 일으키다",
    "example": "The company may reject applications submitted after the deadline.",
    "exampleKo": "회사는 마감일이 지나 제출된 지원서를 받아들이지 않을 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가설을 기각하다 (reject a hypothesis)",
        "example": "The evidence led the researchers to reject their initial hypothesis.",
        "exampleKo": "그 증거로 인해 연구진은 처음의 가설을 기각하게 됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "release": {
    "meaning": "풀어 주다, 방출하다, 공개·발표·출시하다 (타동사); 해방·방출·출시 (명사)",
    "example": "The agency will release the final report on Monday.",
    "exampleKo": "그 기관은 월요일에 최종 보고서를 발표할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "열을 방출하다",
        "example": "The chemical reaction releases heat.",
        "exampleKo": "그 화학 반응은 열을 방출해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "출시하다",
        "example": "The developer released a new version of the app.",
        "exampleKo": "개발자는 앱의 새 버전을 출시했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "represent": {
    "meaning": "대표하다, 대변하다, 나타내다, 상징하다 (타동사; represent A as B는 ~을 …로 묘사하다)",
    "example": "These figures represent the number of visitors each month.",
    "exampleKo": "이 수치들은 월별 방문객 수를 나타내요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 대표하다",
        "example": "Elected members represent the interests of their communities.",
        "exampleKo": "선출된 의원들은 지역 사회의 이익을 대변해요.",
        "exampleReviewed": true
      }
    ]
  },
  "reveal": {
    "meaning": "드러내다, 밝혀내다, 비밀을 공개하다 (타동사; reveal that / reveal A to B)",
    "example": "The test results revealed a problem with the water supply.",
    "exampleKo": "검사 결과는 급수 시설에 문제가 있음을 드러냈어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라는 사실을 밝혀내다",
        "example": "The analysis revealed that the original estimate was too low.",
        "exampleKo": "분석 결과 최초 추정치가 지나치게 낮았다는 사실이 드러났어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit57High, item.word)) return;
    const p = audit57High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit58High = {
  "select": {
    "meaning": "선택하다, 여러 후보 중 기준에 따라 고르다 (타동사; select A from B / select A for B); 엄선된 (형용사)",
    "example": "Please select a seat before completing your booking.",
    "exampleKo": "예약을 완료하기 전에 좌석을 선택해 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …에 선발하다 (select A for B)",
        "example": "The committee selected three candidates for the final interview.",
        "exampleKo": "위원회는 최종 면접에 참가할 후보자 세 명을 선발했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "separate": {
    "meaning": "분리하다, 구분하다 (타동사; separate A from B); 갈라지다 (자동사); 별개의 (형용사 /ˈsepərət/)",
    "example": "Separate the paper from the plastic before recycling.",
    "exampleKo": "재활용하기 전에 종이와 플라스틱을 분리하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "별개의, 분리된 (형용사)",
        "example": "Keep raw meat and cooked food in separate containers.",
        "exampleKo": "날고기와 조리된 음식은 별도의 용기에 보관하세요.",
        "exampleReviewed": true
      }
    ]
  },
  "strengthen": {
    "meaning": "강화하다, 튼튼하게 하다 (타동사); 강해지다 (자동사)",
    "example": "Regular exercise can strengthen the muscles around your knees.",
    "exampleKo": "규칙적으로 운동하면 무릎 주변 근육을 강화할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주장을 강화하다",
        "example": "Additional evidence strengthened the argument for changing the policy.",
        "exampleKo": "추가 증거는 정책을 변경해야 한다는 주장을 뒷받침했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "struggle": {
    "meaning": "고군분투하다, 어려움을 겪다 (자동사; struggle to do / struggle with / struggle against); 투쟁·고투 (명사)",
    "example": "Many students struggle to stay focused during long lectures.",
    "exampleKo": "많은 학생이 긴 강의 시간에 집중력을 유지하려고 애써요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 어려움을 겪다 (struggle with)",
        "example": "Some learners struggle with the pronunciation of unfamiliar sounds.",
        "exampleKo": "일부 학습자는 익숙하지 않은 소리를 발음하는 데 어려움을 겪어요.",
        "exampleReviewed": true
      }
    ]
  },
  "target": {
    "meaning": "목표로 삼다, 특정 대상을 겨냥하다 (타동사; target A / be targeted at A); 목표·표적 (명사)",
    "example": "The program targets people who are learning English for work.",
    "exampleKo": "이 프로그램은 업무를 위해 영어를 배우는 사람들을 대상으로 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 대상으로 하다 (be targeted at)",
        "example": "The course is targeted at adults returning to education.",
        "exampleKo": "그 강좌는 다시 학업을 시작하는 성인을 대상으로 해요.",
        "exampleReviewed": true
      }
    ]
  },
  "transform": {
    "meaning": "변화시키다, 형태·성질을 크게 바꾸다 (타동사; transform A into B); 변모하다 (자동사)",
    "example": "The renovation will transform the old factory into a library.",
    "exampleKo": "이번 리모델링으로 오래된 공장이 도서관으로 바뀔 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 크게 변화시키다",
        "example": "Digital technology has transformed the way people communicate.",
        "exampleKo": "디지털 기술은 사람들이 소통하는 방식을 크게 변화시켰어요.",
        "exampleReviewed": true
      }
    ]
  },
  "vary": {
    "meaning": "달라지다, 다양하다 (자동사; vary from A to B / vary with); 변화를 주다 (타동사)",
    "example": "Ticket prices vary depending on the day of the week.",
    "exampleKo": "입장권 가격은 요일에 따라 달라져요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 따라 달라지다 (vary with)",
        "example": "Energy consumption varies with outdoor temperature.",
        "exampleKo": "에너지 소비량은 외부 온도에 따라 달라져요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~부터 …까지 다양하다 (vary from A to B)",
        "example": "The duration of the sessions varies from thirty minutes to two hours.",
        "exampleKo": "수업 시간은 30분부터 두 시간까지 다양해요.",
        "exampleReviewed": true
      }
    ]
  },
  "advance": {
    "meaning": "진전시키다, 발전시키다 (타동사); 전진하다, 발전하다 (자동사); 진전·발전 (명사)",
    "example": "The team hopes to advance the project before the deadline.",
    "exampleKo": "팀은 마감일 전에 프로젝트를 진전시키기를 바라고 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지식의 발전에 기여하다",
        "example": "The discovery could advance our understanding of human memory.",
        "exampleKo": "그 발견은 인간의 기억에 대한 이해를 발전시킬 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "attract": {
    "meaning": "끌어들이다, 관심·매력을 불러일으키다 (타동사; attract A to B); 물리적으로 끌어당기다",
    "example": "The flower's bright color helps attract bees.",
    "exampleKo": "꽃의 선명한 색은 벌을 끌어들이는 데 도움이 돼요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관심을 끌다 (attract attention)",
        "example": "The unusual findings attracted considerable attention from researchers.",
        "exampleKo": "그 특이한 연구 결과는 연구자들의 상당한 관심을 끌었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "combine": {
    "meaning": "결합하다, 합치다 (타동사; combine A with B); 결합되다 (자동사)",
    "example": "Combine the flour and water until the dough is smooth.",
    "exampleKo": "반죽이 매끄러워질 때까지 밀가루와 물을 섞으세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 …을 결합하다",
        "example": "The program combines language instruction with practical work experience.",
        "exampleKo": "그 프로그램은 언어 교육과 실무 경험을 결합해요.",
        "exampleReviewed": true
      }
    ]
  },
  "depend": {
    "meaning": "의존하다, ~에 달려 있다 (자동사; depend on/upon A, depend on whether)",
    "example": "Many small shops depend on regular customers.",
    "exampleKo": "많은 작은 가게는 단골손님에게 의존해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~인지에 달려 있다",
        "example": "The final cost depends on whether additional repairs are needed.",
        "exampleKo": "최종 비용은 추가 수리가 필요한지에 달려 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "estimate": {
    "meaning": "추정하다, 어림잡아 계산하다 (타동사 /ˈestəmeɪt/; estimate that / estimate A at B); 추정치·견적 (명사 /ˈestəmət/)",
    "example": "We estimate that the repairs will cost about two million won.",
    "exampleKo": "수리 비용이 약 200만 원 들 것으로 추정해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~으로 추정하다 (estimate A at B)",
        "example": "Analysts estimated the total cost at five million dollars.",
        "exampleKo": "분석가들은 총비용을 500만 달러로 추정했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "견적, 추정치 (명사)",
        "example": "We received a written estimate for the repairs.",
        "exampleKo": "우리는 수리에 대한 서면 견적을 받았어요.",
        "exampleReviewed": true
      }
    ]
  },
  "generate": {
    "meaning": "생성하다, 발생시키다, 만들어 내다 (타동사; generate electricity/revenue/ideas)",
    "example": "The solar panels generate electricity during daylight hours.",
    "exampleKo": "태양광 패널은 낮 동안 전기를 생산해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수익을 창출하다",
        "example": "The new service generated additional revenue for the company.",
        "exampleKo": "새 서비스는 회사에 추가 수익을 창출했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ignore": {
    "meaning": "무시하다, 알면서도 주의를 기울이지 않다 (타동사); overlook은 간과하거나 눈감아 주다",
    "example": "Don't ignore the warning light on your car's dashboard.",
    "exampleKo": "자동차 계기판의 경고등을 무시하지 마세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "증거를 무시하다",
        "example": "We cannot ignore evidence that contradicts our hypothesis.",
        "exampleKo": "우리의 가설에 반하는 증거를 무시할 수는 없어요.",
        "exampleReviewed": true
      }
    ]
  },
  "imply": {
    "meaning": "암시하다, 직접 말하지 않고 뜻을 내포하다 (타동사; imply that); 논리적으로 함의하다 (infer는 근거로부터 추론하다)",
    "example": "Her silence seemed to imply that she disagreed.",
    "exampleKo": "그녀의 침묵은 동의하지 않는다는 뜻을 암시하는 듯했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "함의하다, 시사하다",
        "example": "The results imply that further investigation is necessary.",
        "exampleKo": "그 결과는 추가 조사가 필요하다는 점을 시사해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "imply와 infer 구분",
        "example": "The speaker implied that the plan was impractical, and the audience inferred that changes were needed.",
        "exampleKo": "발표자는 계획이 비현실적임을 암시했고 청중은 변화가 필요하다고 추론했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "occur": {
    "meaning": "발생하다, 일어나다 (자동사, 수동태 불가); 생각이 떠오르다 (occur to A)",
    "example": "Power outages can occur during severe storms.",
    "exampleKo": "심한 폭풍우가 치면 정전이 발생할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 생각이 떠오르다",
        "example": "It occurred to me that we could use a simpler method.",
        "exampleKo": "더 간단한 방법을 사용할 수 있다는 생각이 문득 들었어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~가 …할 생각이 떠오르다",
        "example": "It never occurred to her to check the original source.",
        "exampleKo": "그녀는 원래 출처를 확인할 생각을 전혀 하지 못했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "participate": {
    "meaning": "참여하다, 참가하다 (자동사; participate in + 활동)",
    "example": "Students can participate in the debate without joining the club.",
    "exampleKo": "학생들은 동아리에 가입하지 않아도 토론에 참여할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 적극적으로 참여하다",
        "example": "Everyone is encouraged to participate in the discussion.",
        "exampleKo": "모든 사람이 토론에 참여하도록 권장받아요.",
        "exampleReviewed": true
      }
    ]
  },
  "pursue": {
    "meaning": "추구하다, 목표를 향해 노력하다; 추적하다, 뒤쫓다; 연구·활동을 계속하다 (타동사)",
    "example": "After graduation, she decided to pursue a career in nursing.",
    "exampleKo": "그녀는 졸업 후 간호 분야에서 경력을 쌓기로 결심했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "추가 연구를 진행하다",
        "example": "The scientists decided to pursue further research on the topic.",
        "exampleKo": "과학자들은 그 주제에 대해 추가 연구를 진행하기로 했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "recover": {
    "meaning": "회복하다 (자동사; recover from); 되찾다, 복구하다 (타동사)",
    "example": "It took him several weeks to recover from the injury.",
    "exampleKo": "그는 부상에서 회복하는 데 몇 주가 걸렸어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잃어버린 자료를 복구하다",
        "example": "The technician managed to recover most of the deleted files.",
        "exampleKo": "기술자는 삭제된 파일 대부분을 복구하는 데 성공했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "refer": {
    "meaning": "언급하다, 가리키다, 참고하다 (자동사; refer to); 의뢰하다, 보내다 (타동사; refer A to B; referred/referring)",
    "example": "Please refer to the map on page twelve for the route.",
    "exampleKo": "경로는 12쪽의 지도를 참고하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문가에게 의뢰하다",
        "example": "The doctor referred the patient to a specialist.",
        "exampleKo": "의사는 환자를 전문의에게 의뢰했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …라고 부르다 (refer to A as B)",
        "example": "Researchers refer to this phenomenon as adaptation.",
        "exampleKo": "연구자들은 이 현상을 적응이라고 부릅니다.",
        "exampleReviewed": true
      }
    ]
  },
  "relate": {
    "meaning": "관련시키다, 연결하다 (타동사; relate A to B); 관련되다·공감하다 (자동사; relate to); 이야기하다",
    "example": "The report tries to relate sleep quality to daily stress.",
    "exampleKo": "그 보고서는 수면의 질과 일상 스트레스를 관련지어 설명하려 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 공감하다 (relate to)",
        "example": "Many readers can relate to the character's experiences.",
        "exampleKo": "많은 독자는 그 등장인물의 경험에 공감할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "replace": {
    "meaning": "교체하다, 대신하다 (타동사; replace A with B는 A를 B로 바꾸다)",
    "example": "We need to replace the broken battery before the trip.",
    "exampleKo": "여행 전에 고장 난 배터리를 교체해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 교체하다",
        "example": "The school replaced outdated computers with newer models.",
        "exampleKo": "학교는 오래된 컴퓨터를 더 새로운 모델로 교체했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "request": {
    "meaning": "요청하다 (타동사; request A / request that + 주어 + 동사원형); 요청 (명사; request for)",
    "example": "You can request a refund within seven days of purchase.",
    "exampleKo": "구매 후 7일 이내에 환불을 요청할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~해 줄 것을 요청하다",
        "example": "We request that all visitors sign in at reception.",
        "exampleKo": "모든 방문객은 안내 데스크에서 방문 기록을 작성해 주시기 바랍니다.",
        "exampleReviewed": true
      }
    ]
  },
  "retain": {
    "meaning": "유지하다, 보유하다, 잃지 않고 간직하다 (타동사); 고용·선임하다",
    "example": "The museum hopes to retain its original wooden windows.",
    "exampleKo": "그 박물관은 원래의 나무 창문을 그대로 보존하고 싶어 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 기억하다",
        "example": "Regular review helps learners retain new vocabulary.",
        "exampleKo": "꾸준한 복습은 학습자가 새로운 어휘를 기억하는 데 도움이 돼요.",
        "exampleReviewed": true
      }
    ]
  },
  "abrogate": {
    "meaning": "폐지하다, 법률·협정·권리 등을 공식적으로 폐기하거나 무효화하다 (격식체 타동사)",
    "example": "The new law will abrogate the outdated regulation.",
    "exampleKo": "새 법은 시대에 뒤떨어진 규정을 폐지할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조약을 폐기하다",
        "example": "The proposal sought to abrogate an outdated treaty.",
        "exampleKo": "그 제안은 시대에 뒤떨어진 조약을 폐기하려는 것이었어요.",
        "exampleReviewed": true
      }
    ]
  },
  "abstract": {
    "meaning": "추상화하다, 구체적 사례에서 일반적 특성을 도출하다; 추출하다 (동사 /æbˈstrækt/); 추상적인 (형용사), 초록 (명사 /ˈæbstrækt/)",
    "example": "The model abstracts essential features from a complex real-world process.",
    "exampleKo": "그 모형은 복잡한 현실의 과정에서 핵심 특성을 추상화해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "구체적 사례에서 일반 원리를 추출하다",
        "example": "Researchers abstract general principles from individual cases.",
        "exampleKo": "연구자들은 개별 사례에서 일반 원리를 추출해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "논문의 초록 (명사)",
        "example": "The abstract summarizes the purpose and main findings of the paper.",
        "exampleKo": "초록은 논문의 목적과 주요 연구 결과를 요약해요.",
        "exampleReviewed": true
      }
    ]
  },
  "accelerate": {
    "meaning": "가속하다, 속도·진행을 빠르게 하다 (타동사); 속도가 빨라지다, 가속하다 (자동사)",
    "example": "Adding another delivery truck could accelerate the process.",
    "exampleKo": "배송 트럭을 한 대 더 투입하면 작업 속도를 높일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "속도가 빨라지다 (자동사)",
        "example": "The vehicle accelerated smoothly after turning onto the highway.",
        "exampleKo": "차량은 고속도로에 진입한 뒤 부드럽게 가속했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accommodate": {
    "meaning": "수용하다, 숙박시키다; 요구·상황에 맞추어 조정하다 (타동사); accommodate oneself to는 ~에 적응하다",
    "example": "The hall can accommodate up to three hundred guests.",
    "exampleKo": "그 홀은 손님을 최대 300명까지 수용할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "필요에 맞추다",
        "example": "The schedule was adjusted to accommodate different working hours.",
        "exampleKo": "서로 다른 근무 시간에 맞추어 일정이 조정됐어요.",
        "exampleReviewed": true
      }
    ]
  },
  "accumulate": {
    "meaning": "축적하다, 모으다 (타동사); 쌓이다, 누적되다 (자동사)",
    "example": "Dust can accumulate behind furniture that is rarely moved.",
    "exampleKo": "거의 움직이지 않는 가구 뒤에는 먼지가 쌓일 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "증거를 축적하다",
        "example": "Researchers accumulated evidence over several years.",
        "exampleKo": "연구자들은 수년에 걸쳐 증거를 축적했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "acknowledge": {
    "meaning": "인정하다, 사실·존재를 받아들이다; 수령을 확인하다, 감사의 뜻을 표하다 (타동사; acknowledge that)",
    "example": "The company finally acknowledged its mistake in the report.",
    "exampleKo": "회사는 마침내 보고서에서 자신들의 실수를 인정했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "한계를 인정하다",
        "example": "The authors acknowledged that their study had several limitations.",
        "exampleKo": "저자들은 연구에 몇 가지 한계가 있음을 인정했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "acquire": {
    "meaning": "획득하다, 습득하다, 자산·기업을 인수하다 (타동사)",
    "example": "She hopes to acquire basic coding skills this year.",
    "exampleKo": "그녀는 올해 기본적인 코딩 기술을 습득하고 싶어 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기업을 인수하다",
        "example": "The larger firm acquired a small software company.",
        "exampleKo": "더 큰 기업이 소규모 소프트웨어 회사를 인수했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "adapt": {
    "meaning": "적응하다 (자동사; adapt to); 맞게 조정하다, 개작하다 (타동사; adapt A for B / adapt A from B)",
    "example": "We must adapt the lessons to meet each student's needs.",
    "exampleKo": "학생마다 필요한 것이 다르므로 수업을 그에 맞게 조정해야 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "새 환경에 적응하다",
        "example": "Employees need time to adapt to new procedures.",
        "exampleKo": "직원들이 새 절차에 적응하려면 시간이 필요해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …에서 각색하다 (adapt A from B)",
        "example": "The screenplay was adapted from a short story.",
        "exampleKo": "그 영화 대본은 단편 소설을 각색한 것이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "advocate": {
    "meaning": "옹호하다, 공개적으로 지지·주창하다 (타동사 /ˈædvəkeɪt/; advocate doing); 옹호자 (명사 /ˈædvəkət/)",
    "example": "The organization advocates better access to public libraries.",
    "exampleKo": "그 단체는 공공도서관의 접근성 개선을 옹호해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 것을 주창하다",
        "example": "The researchers advocate using more transparent evaluation methods.",
        "exampleKo": "연구자들은 더 투명한 평가 방법을 사용할 것을 주창해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "옹호자 (명사)",
        "example": "She is a strong advocate for equal access to education.",
        "exampleKo": "그녀는 교육 기회의 평등을 강력히 옹호하는 사람이에요.",
        "exampleReviewed": true
      }
    ]
  },
  "aggregate": {
    "meaning": "모으다, 취합·집계하다 (타동사 /ˈæɡrɪɡeɪt/); 집계되다 (자동사); 총합·집합체 (명사), 총계의 (형용사 /ˈæɡrɪɡət/)",
    "example": "The researcher will aggregate survey results from five schools.",
    "exampleKo": "연구자는 다섯 학교의 설문 결과를 취합할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전체로, 총합으로 (in the aggregate)",
        "example": "In the aggregate, household spending increased slightly.",
        "exampleKo": "전체적으로 가계 지출이 소폭 증가했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "alleviate": {
    "meaning": "완화하다, 통증·고통·부담·문제의 정도를 줄이다 (타동사; 완전한 제거를 뜻하지 않음)",
    "example": "A cold compress may help alleviate the swelling.",
    "exampleKo": "냉찜질은 부기를 완화하는 데 도움이 될 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부담을 완화하다",
        "example": "Better public transport could alleviate traffic congestion.",
        "exampleKo": "더 나은 대중교통은 교통 혼잡을 완화할 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "amplify": {
    "meaning": "증폭하다, 신호·소리의 크기를 높이다; 효과·영향을 확대하다 (타동사)",
    "example": "An amplifier can amplify weak audio signals before they reach the speakers.",
    "exampleKo": "증폭기는 약한 오디오 신호가 스피커에 전달되기 전에 증폭할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신호를 증폭하다",
        "example": "The circuit amplifies weak electrical signals.",
        "exampleKo": "그 회로는 약한 전기 신호를 증폭해요.",
        "exampleReviewed": true
      }
    ]
  },
  "anticipate": {
    "meaning": "예상하다, 기대하다, 미리 대비하다 (타동사; anticipate + 명사/동명사/that절)",
    "example": "We anticipate heavy traffic near the stadium tonight.",
    "exampleKo": "우리는 오늘 밤 경기장 근처에 교통 체증이 심할 것으로 예상해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 것으로 예상하다 (anticipate doing)",
        "example": "We anticipate receiving the results by the end of the week.",
        "exampleKo": "이번 주가 끝나기 전에 결과를 받을 것으로 예상해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 미리 예상하고 대비하다",
        "example": "The team anticipated possible delays and prepared an alternative plan.",
        "exampleKo": "팀은 지연 가능성을 예상하고 대체 계획을 준비했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "articulate": {
    "meaning": "생각·감정을 명확히 표현하다, 또렷하게 발음하다 (동사 /ɑːrˈtɪkjəleɪt/); 표현이 명확한 (형용사 /ɑːrˈtɪkjələt/)",
    "example": "She struggled to articulate why the decision felt unfair.",
    "exampleKo": "그녀는 그 결정이 왜 불공평하게 느껴지는지 분명히 표현하기 어려워했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "입장을 명확히 표현하다",
        "example": "She articulated her concerns without blaming anyone.",
        "exampleKo": "그녀는 누구도 탓하지 않으면서 자신의 우려를 명확히 표현했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "ascertain": {
    "meaning": "확인하다, 조사하여 사실을 확실히 알아내다 (격식체 타동사; ascertain whether/why)",
    "example": "The technician checked the wiring to ascertain the cause of the failure.",
    "exampleKo": "기술자는 고장 원인을 확인하기 위해 배선을 점검했어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~인지 확인하다",
        "example": "We contacted the supplier to ascertain whether the item was available.",
        "exampleKo": "상품을 구할 수 있는지 확인하려고 공급업체에 연락했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assign": {
    "meaning": "할당하다, 배정하다, 임무를 맡기다 (타동사; assign A to B / assign B A)",
    "example": "The teacher will assign a different task to each group.",
    "exampleKo": "선생님은 각 조에 서로 다른 과제를 배정할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "변수에 값을 할당하다",
        "example": "The program assigns an initial value to each variable.",
        "exampleKo": "프로그램은 각 변수에 초깃값을 할당해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에게 …을 맡기다 (assign B A)",
        "example": "The manager assigned each employee a specific task.",
        "exampleKo": "관리자는 직원마다 구체적인 업무를 맡겼어요.",
        "exampleReviewed": true
      }
    ]
  },
  "assimilate": {
    "meaning": "동화되다·동화시키다 (자동사·타동사; assimilate into); 정보·지식을 흡수하여 이해하다 (타동사)",
    "example": "New students need time to assimilate into the school community.",
    "exampleKo": "신입생들이 학교 공동체에 동화되려면 시간이 필요해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 흡수하고 이해하다",
        "example": "Learners need time to assimilate unfamiliar concepts.",
        "exampleKo": "학습자는 낯선 개념을 충분히 이해하고 자기 것으로 만드는 데 시간이 필요해요.",
        "exampleReviewed": true
      }
    ]
  },
  "attain": {
    "meaning": "달성하다, 목표·수준·상태에 도달하다 (격식체 타동사)",
    "example": "With steady practice, she was able to attain her goal.",
    "exampleKo": "꾸준히 연습한 끝에 그녀는 목표를 달성할 수 있었어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일정 수준에 도달하다",
        "example": "The material attains its maximum strength after cooling.",
        "exampleKo": "그 재료는 냉각 후 최대 강도에 도달해요.",
        "exampleReviewed": true
      }
    ]
  },
  "authenticate": {
    "meaning": "진위를 확인하다, 신원·자격을 검증하다 (타동사; authorize는 권한을 부여하다)",
    "example": "The system uses a security key to authenticate users before allowing access.",
    "exampleKo": "그 시스템은 접근을 허용하기 전에 보안 키를 사용해 사용자 신원을 인증해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문서의 진위를 확인하다",
        "example": "Experts examined the document to authenticate it.",
        "exampleKo": "전문가들은 문서의 진위를 확인하기 위해 조사했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "인증과 권한 부여의 구별",
        "example": "A system may authenticate a user without authorizing access to every resource.",
        "exampleKo": "시스템이 사용자 신원을 인증하더라도 모든 자원에 대한 접근 권한을 부여하는 것은 아닐 수 있어요.",
        "exampleReviewed": true
      }
    ]
  },
  "authorize": {
    "meaning": "공식 승인하다, 권한을 부여하다 (타동사; authorize A to do; 영국식 authorise)",
    "example": "Only a manager can authorize a refund above this amount.",
    "exampleKo": "이 금액을 초과하는 환불은 관리자만 승인할 권한이 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 …할 권한을 부여하다",
        "example": "The board authorized the manager to sign the agreement.",
        "exampleKo": "이사회는 관리자에게 계약서에 서명할 권한을 부여했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "automate": {
    "meaning": "자동화하다, 작업을 자동으로 수행하도록 시스템을 구축하다 (타동사)",
    "example": "The team wants to automate the daily backup process.",
    "exampleKo": "팀은 매일 하는 백업 작업을 자동화하려 해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반복 업무를 자동화하다",
        "example": "The company automated routine data entry to reduce manual work.",
        "exampleKo": "회사는 수작업을 줄이기 위해 반복적인 데이터 입력을 자동화했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "categorize": {
    "meaning": "범주화하다, 특징이나 유형에 따라 분류하다 (타동사; categorize A as B / by 기준)",
    "example": "The app lets you categorize expenses by type.",
    "exampleKo": "이 앱에서는 지출을 유형별로 분류할 수 있어요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 분류하다",
        "example": "The researchers categorized the responses as positive, neutral, or negative.",
        "exampleKo": "연구자들은 응답을 긍정·중립·부정으로 분류했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "characterize": {
    "meaning": "특징짓다, 특성을 이루다; ~의 특징을 묘사하다 (타동사; characterize A as B / be characterized by)",
    "example": "Warm colors and natural wood characterize the café's interior.",
    "exampleKo": "따뜻한 색감과 천연 목재는 그 카페 실내의 특징이에요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 특징으로 하다 (be characterized by)",
        "example": "The region is characterized by hot, dry summers.",
        "exampleKo": "그 지역은 덥고 건조한 여름이 특징이에요.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 …라고 묘사하다 (characterize A as B)",
        "example": "The report characterizes the decline as temporary.",
        "exampleKo": "보고서는 그 감소를 일시적인 현상으로 묘사해요.",
        "exampleReviewed": true
      }
    ]
  },
  "classify": {
    "meaning": "분류하다, 체계적인 기준에 따라 구분하다 (타동사; classify A as B / into groups); 기밀로 지정하다",
    "example": "Scientists classify the samples according to their size and shape.",
    "exampleKo": "과학자들은 표본을 크기와 모양에 따라 분류해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 분류하다",
        "example": "Biologists classify organisms into groups based on shared characteristics.",
        "exampleKo": "생물학자들은 공통 특성에 따라 생물을 여러 집단으로 분류해요.",
        "exampleReviewed": true
      },
      {
        "meaning": "기밀로 지정하다",
        "example": "The agency classified the document as confidential.",
        "exampleKo": "그 기관은 해당 문서를 기밀로 분류했어요.",
        "exampleReviewed": true
      }
    ]
  },
  "coincide": {
    "meaning": "동시에 일어나다, 시간·장소가 겹치다; 의견·내용이 일치하다 (자동사; coincide with)",
    "example": "The festival dates coincide with our school vacation.",
    "exampleKo": "축제 날짜가 우리 학교 방학 기간과 일치해요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 결과가 일치하다",
        "example": "Our findings coincide with those of an earlier study.",
        "exampleKo": "우리의 연구 결과는 이전 연구의 결과와 일치해요.",
        "exampleReviewed": true
      }
    ]
  },
  "collaborate": {
    "meaning": "협력하다, 공동으로 작업하다 (자동사; collaborate with A on B)",
    "example": "Two local schools will collaborate on the science project.",
    "exampleKo": "지역의 두 학교가 그 과학 프로젝트에서 협력할 거예요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 …에 협력하다",
        "example": "The university collaborated with local hospitals on the research project.",
        "exampleKo": "대학은 그 연구 프로젝트에서 지역 병원들과 협력했어요.",
        "exampleReviewed": true
      },
      {
        "meaning": "분야 간 공동 작업 (collaborate across)",
        "example": "Scientists from different fields collaborated to solve the problem.",
        "exampleKo": "서로 다른 분야의 과학자들이 문제를 해결하기 위해 협력했어요.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit58High, item.word)) return;
    const p = audit58High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit59High = {
  "compile": {
    "meaning": "편집·편찬하다, 자료를 모아 정리하다 (타동사; compile A from B); (컴퓨터) 컴파일하다",
    "example": "The researchers compiled a database from several national surveys.",
    "exampleKo": "연구자들은 여러 전국 단위 설문 조사 자료를 모아 데이터베이스를 구축했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "소스 코드를 컴파일하다",
        "example": "The compiler compiles the source code into machine code.",
        "exampleKo": "컴파일러는 소스 코드를 기계어로 변환한다.",
        "exampleReviewed": true
      }
    ]
  },
  "complement": {
    "meaning": "보완하다, 서로 어울려 완성도를 높이다 (타동사); 보완하는 것 (명사); compliment는 칭찬하다/칭찬",
    "example": "The interviews complement the statistical analysis by providing personal perspectives.",
    "exampleKo": "인터뷰는 개인의 관점을 제공해 통계 분석을 보완한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서로 잘 어울리다",
        "example": "The two colors complement each other.",
        "exampleKo": "두 색은 서로 잘 어울린다.",
        "exampleReviewed": true
      },
      {
        "meaning": "칭찬과 보완의 구분",
        "example": "She complimented the designer on a color scheme that complemented the furniture.",
        "exampleKo": "그녀는 가구와 잘 어울리는 색상 조합을 만든 디자이너를 칭찬했다.",
        "exampleReviewed": true
      }
    ]
  },
  "comprehend": {
    "meaning": "충분히 이해하다, 파악하다 (타동사; comprehend + 명사/의문절/that절); understand보다 격식 있는 표현",
    "example": "It is difficult to comprehend the scale of the disaster from photographs alone.",
    "exampleKo": "사진만으로는 재난의 규모를 충분히 파악하기 어렵다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "어떻게 또는 왜 그런지 이해하다",
        "example": "The students struggled to comprehend how the system worked.",
        "exampleKo": "학생들은 그 시스템이 어떻게 작동하는지 이해하는 데 어려움을 겪었다.",
        "exampleReviewed": true
      }
    ]
  },
  "comprise": {
    "meaning": "~로 구성되다, ~을 포함하다 (타동사; 전체 comprise 부분; consist of와 유사)",
    "example": "The study comprises three experiments and a follow-up survey.",
    "exampleKo": "그 연구는 세 가지 실험과 후속 설문 조사로 구성된다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전체와 부분의 방향 (constitute와 대비)",
        "example": "The committee comprises ten members, five of whom are teachers.",
        "exampleKo": "위원회는 열 명으로 구성되며 그중 다섯 명은 교사다.",
        "exampleReviewed": true
      }
    ]
  },
  "conceive": {
    "meaning": "생각해 내다, 구상하다 (타동사); 상상하다 (conceive of A as B); 임신하다 (자동사·타동사)",
    "example": "The architect conceived a design that would reduce energy consumption.",
    "exampleKo": "건축가는 에너지 소비를 줄일 설계를 구상했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …로 생각하다",
        "example": "We can conceive of language as a system of shared conventions.",
        "exampleKo": "언어를 사회적으로 공유된 관습의 체계로 생각할 수 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "임신하다",
        "example": "They had been trying to conceive for over a year.",
        "exampleKo": "그들은 1년 넘게 임신을 시도해 왔다.",
        "exampleReviewed": true
      }
    ]
  },
  "conclude": {
    "meaning": "결론짓다 (타동사; conclude that/from); 끝내다, 끝나다 (타동사·자동사); 협정 등을 체결하다",
    "example": "The authors concluded that the evidence was insufficient to support the claim.",
    "exampleKo": "저자들은 그 주장을 뒷받침할 증거가 부족하다고 결론지었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 끝나다 (conclude with)",
        "example": "The lecture concluded with a discussion of future research.",
        "exampleKo": "강의는 향후 연구에 관한 토론으로 끝났다.",
        "exampleReviewed": true
      },
      {
        "meaning": "협정을 체결하다",
        "example": "The two countries concluded a trade agreement.",
        "exampleKo": "두 나라는 무역 협정을 체결했다.",
        "exampleReviewed": true
      }
    ]
  },
  "condense": {
    "meaning": "압축하다, 요약하다 (타동사; condense A into B); 응결하다·응결시키다 (자동사·타동사)",
    "example": "The editor condensed the lengthy report into a two-page summary.",
    "exampleKo": "편집자는 긴 보고서를 두 쪽짜리 요약문으로 압축했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "응결하다 (condense into)",
        "example": "Water vapor condenses into droplets as it cools.",
        "exampleKo": "수증기는 식으면서 물방울로 응결된다.",
        "exampleReviewed": true
      }
    ]
  },
  "confer": {
    "meaning": "수여하다 (타동사; confer A on/upon B); 협의하다 (자동사; confer with A about B)",
    "example": "The university conferred an honorary degree on the scientist.",
    "exampleKo": "대학은 그 과학자에게 명예 학위를 수여했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 …에 관해 협의하다",
        "example": "The engineers conferred with the safety team about the proposed changes.",
        "exampleKo": "기술자들은 제안된 변경 사항에 대해 안전팀과 협의했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "혜택·권리를 부여하다",
        "example": "The new law confers additional rights on tenants.",
        "exampleKo": "새 법은 임차인에게 추가적인 권리를 부여한다.",
        "exampleReviewed": true
      }
    ]
  },
  "configure": {
    "meaning": "설정하다, 구성하다 (타동사; configure A for B / configure A to do)",
    "example": "The technician configured the network to restrict unauthorized access.",
    "exampleKo": "기술자는 무단 접근을 제한하도록 네트워크를 설정했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "특정 목적에 맞게 설정하다",
        "example": "The software can be configured for individual users.",
        "exampleKo": "그 소프트웨어는 사용자별로 설정할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "conform": {
    "meaning": "규칙·기준에 따르다, 부합하다 (자동사; conform to); 집단 규범에 순응하다",
    "example": "All laboratory equipment must conform to national safety standards.",
    "exampleKo": "모든 실험실 장비는 국가 안전 기준에 부합해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회적 규범에 순응하다",
        "example": "Teenagers may feel pressure to conform to their peers' expectations.",
        "exampleKo": "청소년은 또래의 기대에 맞춰 행동해야 한다는 압박을 느낄 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "confront": {
    "meaning": "직면하다, 맞서다 (타동사; confront A); ~에게 …을 제시하며 추궁하다 (confront A with B)",
    "example": "The city must confront the growing problem of water scarcity.",
    "exampleKo": "그 도시는 심각해지는 물 부족 문제에 맞서야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 직면하다 (be confronted with)",
        "example": "Researchers were confronted with conflicting results.",
        "exampleKo": "연구자들은 서로 상충하는 결과에 직면했다.",
        "exampleReviewed": true
      }
    ]
  },
  "consolidate": {
    "meaning": "통합하다, 공고히 하다 (주로 타동사; consolidate A into B); 통합되다 (자동사)",
    "example": "The agency consolidated several databases into a single system.",
    "exampleKo": "그 기관은 여러 데이터베이스를 하나의 시스템으로 통합했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지식·입지를 공고히 하다",
        "example": "Regular practice helps students consolidate what they have learned.",
        "exampleKo": "꾸준한 연습은 학생들이 배운 내용을 확실히 익히도록 돕는다.",
        "exampleReviewed": true
      }
    ]
  },
  "constitute": {
    "meaning": "~을 구성하다, ~에 해당하다 (타동사; 부분 constitute 전체); 설립하다 (격식)",
    "example": "Renewable sources constitute a growing share of the country's electricity supply.",
    "exampleKo": "재생 에너지원은 그 나라 전력 공급에서 점점 더 큰 비중을 차지한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 해당하다",
        "example": "The disclosure of private records may constitute a breach of confidentiality.",
        "exampleKo": "개인 기록의 공개는 비밀 유지 의무 위반에 해당할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "constrain": {
    "meaning": "제약하다, 제한하다 (타동사; constrain A / constrain A to B); be constrained by ~에 의해 제약되다",
    "example": "Limited funding constrained the scope of the study.",
    "exampleKo": "제한된 연구비 때문에 연구 범위가 제약되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 의해 제한되다",
        "example": "The model is constrained by the assumptions on which it is based.",
        "exampleKo": "그 모형은 바탕이 되는 가정에 의해 제약된다.",
        "exampleReviewed": true
      }
    ]
  },
  "construct": {
    "meaning": "건설하다, 구축하다 (타동사; construct A from B); 구성 개념 (명사, /ˈkɑːnstrʌkt/)",
    "example": "The team constructed a model to explain the observed changes.",
    "exampleKo": "연구팀은 관찰된 변화를 설명하기 위한 모형을 구축했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "논증을 구성하다",
        "example": "Students must construct an argument based on reliable evidence.",
        "exampleKo": "학생들은 신뢰할 수 있는 증거를 바탕으로 논증을 구성해야 한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "이론적 구성 개념 (명사)",
        "example": "Motivation is a psychological construct that cannot be observed directly.",
        "exampleKo": "동기는 직접 관찰할 수 없는 심리학적 구성 개념이다.",
        "exampleReviewed": true
      }
    ]
  },
  "contemplate": {
    "meaning": "숙고하다, 고려하다 (타동사; contemplate + 명사/동명사/의문절); 응시하다",
    "example": "The council is contemplating introducing stricter environmental regulations.",
    "exampleKo": "의회는 더 엄격한 환경 규제를 도입할 것을 고려하고 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가능성을 숙고하다",
        "example": "She contemplated whether the benefits outweighed the risks.",
        "exampleKo": "그녀는 이점이 위험보다 큰지 숙고했다.",
        "exampleReviewed": true
      }
    ]
  },
  "contradict": {
    "meaning": "~와 모순되다, ~을 부정·반박하다 (타동사; contradict A); 서로 모순되다 (contradict each other)",
    "example": "The new findings contradict the widely accepted theory.",
    "exampleKo": "새로운 연구 결과는 널리 받아들여진 이론과 모순된다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "진술을 반박하다",
        "example": "The witness's account contradicted his earlier statement.",
        "exampleKo": "목격자의 설명은 그의 이전 진술과 상충했다.",
        "exampleReviewed": true
      }
    ]
  },
  "correlate": {
    "meaning": "상관관계가 있다 (자동사; correlate with); 상관관계를 분석하다 (타동사; correlate A with B); 인과관계를 뜻하지 않음",
    "example": "Higher temperatures correlate with increased electricity consumption.",
    "exampleKo": "더 높은 기온은 전력 소비 증가와 상관관계가 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "변수 사이의 상관관계를 분석하다",
        "example": "Researchers correlated sleep duration with test performance.",
        "exampleKo": "연구자들은 수면 시간과 시험 성적 사이의 상관관계를 분석했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "상관과 인과의 구분",
        "example": "Two variables can correlate without one causing the other.",
        "exampleKo": "두 변수는 한쪽이 다른 쪽의 원인이 아니더라도 상관관계를 보일 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "deduce": {
    "meaning": "근거·전제로부터 추론하다, 연역하다 (타동사; deduce A from B / deduce that)",
    "example": "From the pattern of the footprints, the investigators deduced that two people had entered.",
    "exampleKo": "조사관들은 발자국의 형태를 통해 두 사람이 들어왔다고 추론했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전제에서 결론을 도출하다",
        "example": "Students were asked to deduce the conclusion from the given premises.",
        "exampleKo": "학생들은 주어진 전제에서 결론을 연역적으로 도출하라는 요청을 받았다.",
        "exampleReviewed": true
      }
    ]
  },
  "define": {
    "meaning": "정의하다, 규정하다, 경계를 설정하다 (타동사; define A as B / define A in terms of B)",
    "example": "The study defines social mobility as movement between socioeconomic groups.",
    "exampleKo": "그 연구는 사회 이동성을 사회경제적 집단 간 이동으로 정의한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "범위를 규정하다",
        "example": "The agreement clearly defines the responsibilities of each party.",
        "exampleKo": "그 합의서는 각 당사자의 책임을 명확히 규정한다.",
        "exampleReviewed": true
      }
    ]
  },
  "derive": {
    "meaning": "얻다, 도출하다 (타동사; derive A from B); 유래하다 (자동사; derive from)",
    "example": "The researchers derived a mathematical equation from the experimental data.",
    "exampleKo": "연구자들은 실험 자료에서 수학 방정식을 도출했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 유래하다",
        "example": "The English word derives from Latin.",
        "exampleKo": "그 영어 단어는 라틴어에서 유래한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에서 이익·즐거움을 얻다",
        "example": "Many participants derived satisfaction from helping others.",
        "exampleKo": "많은 참가자가 다른 사람들을 돕는 일에서 만족감을 얻었다.",
        "exampleReviewed": true
      }
    ]
  },
  "designate": {
    "meaning": "지정하다, 지명하다 (타동사; designate A as B / designate A for B / designate A to do)",
    "example": "The government designated the wetland as a protected area.",
    "exampleKo": "정부는 그 습지를 보호 구역으로 지정했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "특정 용도로 지정하다",
        "example": "Several rooms were designated for emergency use.",
        "exampleKo": "몇 개의 방이 비상용으로 지정되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "detect": {
    "meaning": "감지하다, 발견하다, 탐지하다 (타동사; detect A); 감지되지 않다 (go undetected)",
    "example": "The instrument can detect extremely small changes in air pressure.",
    "exampleKo": "그 기기는 기압의 극히 작은 변화를 감지할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문제·질환을 발견하다",
        "example": "Early screening can help doctors detect the disease before symptoms appear.",
        "exampleKo": "조기 검진은 증상이 나타나기 전에 의사가 질병을 발견하도록 돕는다.",
        "exampleReviewed": true
      }
    ]
  },
  "differentiate": {
    "meaning": "구별하다 (자동사·타동사; differentiate between A and B / differentiate A from B); (수학) 미분하다",
    "example": "Students must differentiate between evidence and opinion.",
    "exampleKo": "학생들은 증거와 의견을 구별해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …와 구별하다",
        "example": "The species is differentiated from related species by its distinctive markings.",
        "exampleKo": "그 종은 독특한 무늬로 근연종과 구별된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "세포가 분화하다",
        "example": "Stem cells can differentiate into specialized cell types.",
        "exampleKo": "줄기세포는 특수한 기능을 가진 세포 유형으로 분화할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "discriminate": {
    "meaning": "차별하다 (자동사; discriminate against A); 식별·구별하다 (자동사; discriminate between A and B)",
    "example": "Employers must not discriminate against applicants on the basis of age.",
    "exampleKo": "고용주는 나이를 이유로 지원자를 차별해서는 안 된다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~ 사이를 식별하다",
        "example": "The device can discriminate between speech and background noise.",
        "exampleKo": "그 장치는 음성과 배경 소음을 구별할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "elaborate": {
    "meaning": "상세히 설명하다 (자동사; elaborate on/upon); 상세히 발전시키다 (타동사); 정교한 (형용사 /ɪˈlæbərət/)",
    "example": "Could you elaborate on the limitations of your research method?",
    "exampleKo": "연구 방법의 한계에 대해 좀 더 자세히 설명해 주시겠어요?",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정교한, 복잡한 (형용사)",
        "example": "The researchers developed an elaborate system for tracking changes.",
        "exampleKo": "연구자들은 변화를 추적하기 위한 정교한 시스템을 개발했다.",
        "exampleReviewed": true
      }
    ]
  },
  "eliminate": {
    "meaning": "제거하다, 없애다, 탈락시키다 (타동사; eliminate A from B); 가능성을 배제하다",
    "example": "The researchers repeated the test to eliminate potential sources of error.",
    "exampleKo": "연구자들은 잠재적 오류 원인을 제거하기 위해 실험을 반복했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경쟁에서 탈락시키다",
        "example": "Two teams were eliminated from the tournament in the first round.",
        "exampleKo": "두 팀은 대회 첫 라운드에서 탈락했다.",
        "exampleReviewed": true
      }
    ]
  },
  "encompass": {
    "meaning": "포괄하다, 아우르다, 포함하다 (타동사; encompass A)",
    "example": "The course encompasses history, politics, and economic theory.",
    "exampleKo": "그 강좌는 역사, 정치, 경제 이론을 아우른다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "범위에 포함하다",
        "example": "The conservation plan encompasses several distinct ecosystems.",
        "exampleKo": "그 보전 계획은 서로 다른 여러 생태계를 포함한다.",
        "exampleReviewed": true
      }
    ]
  },
  "enhance": {
    "meaning": "향상시키다, 강화하다, 가치를 높이다 (타동사; enhance A); improve와 유사하나 기존 특성의 증진을 강조할 때 자주 사용",
    "example": "Visual aids can enhance students' understanding of complex concepts.",
    "exampleKo": "시각 자료는 학생들이 복잡한 개념을 더 잘 이해하도록 도울 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존 특성을 강화하다",
        "example": "The coating enhances the material's resistance to corrosion.",
        "exampleKo": "그 코팅은 소재의 부식 저항성을 높인다.",
        "exampleReviewed": true
      }
    ]
  },
  "enumerate": {
    "meaning": "하나씩 열거하다, 항목별로 세다 (타동사; enumerate A)",
    "example": "The report enumerates the main causes of urban air pollution.",
    "exampleKo": "그 보고서는 도시 대기 오염의 주요 원인을 하나씩 열거한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수량을 세어 기록하다",
        "example": "Survey workers enumerated the households in each district.",
        "exampleKo": "조사원들은 각 구역의 가구 수를 세어 기록했다.",
        "exampleReviewed": true
      }
    ]
  },
  "exaggerate": {
    "meaning": "과장하다, 실제보다 크게 말하다 (자동사·타동사; exaggerate A)",
    "example": "The headline exaggerated the significance of the preliminary findings.",
    "exampleKo": "그 기사 제목은 예비 연구 결과의 중요성을 과장했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 효과를 과장하다",
        "example": "It would be misleading to exaggerate the benefits of the treatment.",
        "exampleKo": "그 치료법의 효과를 과장하면 오해를 불러일으킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "exemplify": {
    "meaning": "~의 전형적인 사례가 되다, 예시하다 (타동사; exemplify A; be exemplified by)",
    "example": "This case exemplifies the difficulties of applying theory to practice.",
    "exampleKo": "이 사례는 이론을 실제에 적용하는 어려움을 잘 보여 준다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 의해 예증되다",
        "example": "The trend is exemplified by the rapid growth of renewable energy investment.",
        "exampleKo": "그 추세는 재생 에너지 투자의 급속한 증가에서 잘 드러난다.",
        "exampleReviewed": true
      }
    ]
  },
  "exclude": {
    "meaning": "제외하다, 배제하다 (타동사; exclude A from B); 가능성을 배제하다",
    "example": "The study excluded participants who had incomplete medical records.",
    "exampleKo": "그 연구는 의료 기록이 불완전한 참가자를 제외했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가능성을 배제하다",
        "example": "The evidence does not exclude the possibility of measurement error.",
        "exampleKo": "그 증거만으로는 측정 오류의 가능성을 배제할 수 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "exhibit": {
    "meaning": "전시하다, 드러내다, 특성을 보이다 (타동사; exhibit A); 전시품·전시회 (명사)",
    "example": "The material exhibits unusual properties at low temperatures.",
    "exampleKo": "그 소재는 낮은 온도에서 특이한 성질을 보인다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "작품을 전시하다",
        "example": "The museum will exhibit works by several contemporary artists.",
        "exampleKo": "박물관은 현대 예술가 여러 명의 작품을 전시할 예정이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "전시품 (명사)",
        "example": "Visitors examined an exhibit of early scientific instruments.",
        "exampleKo": "관람객들은 초기 과학 기기 전시품들을 살펴보았다.",
        "exampleReviewed": true
      }
    ]
  },
  "facilitate": {
    "meaning": "촉진하다, 용이하게 하다 (타동사; facilitate + 명사/동명사); help A (to) do와 달리 보통 사람 목적어 + to부정사를 쓰지 않음",
    "example": "The new platform facilitates communication between researchers in different countries.",
    "exampleKo": "새 플랫폼은 여러 나라 연구자들 간의 소통을 촉진한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "절차를 수월하게 하다",
        "example": "Standardized forms facilitate collecting and comparing data.",
        "exampleKo": "표준화된 양식은 자료 수집과 비교를 수월하게 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "formulate": {
    "meaning": "체계적으로 세우다, 수립하다, 명확히 표현하다 (타동사; formulate A)",
    "example": "The team formulated a hypothesis based on earlier observations.",
    "exampleKo": "연구팀은 앞선 관찰을 바탕으로 가설을 세웠다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정책·전략을 수립하다",
        "example": "Officials are formulating a strategy to reduce traffic congestion.",
        "exampleKo": "관계자들은 교통 혼잡을 줄이기 위한 전략을 수립하고 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "postulate": {
    "meaning": "가정하다, 전제로 상정하다 (타동사; postulate that / postulate A); 공준·기본 가정 (명사 /ˈpɑːstʃələt/)",
    "example": "The theory postulates that changes in temperature influence the reaction rate.",
    "exampleKo": "그 이론은 온도 변화가 반응 속도에 영향을 준다고 가정한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공준, 기본 전제 (명사)",
        "example": "The proof relies on a fundamental postulate of geometry.",
        "exampleKo": "그 증명은 기하학의 기본 공준에 의존한다.",
        "exampleReviewed": true
      }
    ]
  },
  "illustrate": {
    "meaning": "예를 들어 설명하다, 명확히 보여 주다; 삽화를 넣다 (타동사; illustrate A with B / illustrate how)",
    "example": "The graph illustrates how household spending changes with income.",
    "exampleKo": "그 그래프는 소득에 따라 가계 지출이 어떻게 변하는지 보여 준다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사례로 설명하다",
        "example": "The author illustrates the concept with examples from everyday life.",
        "exampleKo": "저자는 일상생활의 사례로 그 개념을 설명한다.",
        "exampleReviewed": true
      }
    ]
  },
  "implement": {
    "meaning": "실행하다, 시행하다, 구현하다 (타동사; implement A); 도구·기구 (명사, /ˈɪmpləmənt/)",
    "example": "The school implemented a new policy to reduce food waste.",
    "exampleKo": "학교는 음식물 쓰레기를 줄이기 위한 새 정책을 시행했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "알고리즘을 구현하다",
        "example": "The developers implemented the algorithm in Python.",
        "exampleKo": "개발자들은 그 알고리즘을 파이썬으로 구현했다.",
        "exampleReviewed": true
      }
    ]
  },
  "incorporate": {
    "meaning": "포함시키다, 통합하다 (타동사; incorporate A into B); 법인으로 설립하다 (자동사·타동사)",
    "example": "The revised plan incorporates feedback from local residents.",
    "exampleKo": "수정된 계획은 지역 주민의 의견을 반영한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 …에 포함시키다",
        "example": "The teacher incorporated real-world examples into the lesson.",
        "exampleKo": "교사는 실제 사례를 수업에 포함시켰다.",
        "exampleReviewed": true
      }
    ]
  },
  "infer": {
    "meaning": "근거로부터 추론하다 (타동사; infer A from B / infer that; inferred, inferring); imply는 암시·함의하다",
    "example": "From the available evidence, we can infer that the population declined.",
    "exampleKo": "입수 가능한 증거로부터 개체 수가 감소했다고 추론할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "imply와 infer 구별",
        "example": "The report implied that demand was falling, and investors inferred that prices might decline.",
        "exampleKo": "보고서는 수요가 감소하고 있음을 시사했고 투자자들은 가격이 하락할 수 있다고 추론했다.",
        "exampleReviewed": true
      }
    ]
  },
  "integrate": {
    "meaning": "통합하다, 융합하다 (자동사·타동사; integrate A into/with B); 사회에 융화되다 (integrate into)",
    "example": "The project integrates satellite data with ground-based observations.",
    "exampleKo": "그 프로젝트는 위성 자료와 지상 관측 자료를 통합한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 융화되다",
        "example": "New students need time to integrate into the school community.",
        "exampleKo": "신입생은 학교 공동체에 융화될 시간이 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "hypothesize": {
    "meaning": "가설을 세우다 (자동사·타동사; hypothesize that); 잠정적 설명을 제시하다",
    "example": "The scientists hypothesized that the decline was linked to habitat loss.",
    "exampleKo": "과학자들은 개체 수 감소가 서식지 손실과 관련 있다는 가설을 세웠다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가설을 검증 가능한 형태로 제시하다",
        "example": "The researchers hypothesized that increased light exposure would accelerate plant growth.",
        "exampleKo": "연구자들은 빛에 더 많이 노출되면 식물의 성장이 빨라질 것이라는 가설을 세웠다.",
        "exampleReviewed": true
      }
    ]
  },
  "justify": {
    "meaning": "정당화하다, 타당한 이유를 제시하다 (타동사; justify + 명사/동명사); be justified in doing",
    "example": "The potential benefits do not justify the cost of the project.",
    "exampleKo": "잠재적 이점만으로는 그 프로젝트의 비용을 정당화할 수 없다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 타당한 이유가 있다",
        "example": "The investigators were justified in questioning the reliability of the data.",
        "exampleKo": "조사관들이 자료의 신뢰성에 의문을 제기한 데에는 타당한 이유가 있었다.",
        "exampleReviewed": true
      }
    ]
  },
  "manipulate": {
    "meaning": "능숙하게 다루다, 조작하다 (타동사); 사람·정보를 의도대로 통제하다 (부정적 의미 가능)",
    "example": "The researchers manipulated the temperature while keeping other variables constant.",
    "exampleKo": "연구자들은 다른 변수는 일정하게 유지하면서 온도를 조작했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정보를 왜곡하여 조작하다",
        "example": "The company was accused of manipulating financial records.",
        "exampleKo": "그 회사는 재무 기록을 조작했다는 혐의를 받았다.",
        "exampleReviewed": true
      },
      {
        "meaning": "기구를 능숙하게 다루다",
        "example": "The surgeon manipulated the instrument with great precision.",
        "exampleKo": "외과 의사는 그 기구를 매우 정밀하게 조작했다.",
        "exampleReviewed": true
      }
    ]
  },
  "mediate": {
    "meaning": "중재하다 (자동사·타동사; mediate between A and B / mediate a dispute); (연구) 매개하다",
    "example": "An independent organization mediated between the two parties.",
    "exampleKo": "독립 기관이 양측 사이에서 중재했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "변수 사이의 관계를 매개하다",
        "example": "Sleep quality may mediate the relationship between stress and academic performance.",
        "exampleKo": "수면의 질은 스트레스와 학업 성취도 사이의 관계를 매개할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "modify": {
    "meaning": "수정하다, 일부 변경하다 (타동사); (문법) 수식하다",
    "example": "The engineers modified the design to improve energy efficiency.",
    "exampleKo": "기술자들은 에너지 효율을 높이기 위해 설계를 수정했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문법적으로 수식하다",
        "example": "In this sentence, the adverb modifies the verb.",
        "exampleKo": "이 문장에서 부사는 동사를 수식한다.",
        "exampleReviewed": true
      }
    ]
  },
  "monitor": {
    "meaning": "지속적으로 관찰하다, 감시하다, 점검하다 (타동사); 감시 장치·모니터 (명사)",
    "example": "Scientists monitor air quality throughout the year.",
    "exampleKo": "과학자들은 연중 대기 질을 지속적으로 관찰한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "변화·진행 상황을 점검하다",
        "example": "Teachers monitor students' progress through regular assessments.",
        "exampleKo": "교사들은 정기 평가를 통해 학생들의 학습 진도를 점검한다.",
        "exampleReviewed": true
      }
    ]
  },
  "negotiate": {
    "meaning": "협상하다 (자동사·타동사; negotiate with A over/about B / negotiate an agreement); 어려운 길을 통과하다 (타동사)",
    "example": "The union negotiated with management over working conditions.",
    "exampleKo": "노동조합은 근무 조건을 놓고 경영진과 협상했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "협상을 통해 합의를 이끌어 내다",
        "example": "The two sides negotiated a new contract.",
        "exampleKo": "양측은 협상을 통해 새 계약을 체결했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "어려운 길을 통과하다",
        "example": "The driver carefully negotiated the sharp bend.",
        "exampleKo": "운전자는 급커브를 조심스럽게 통과했다.",
        "exampleReviewed": true
      }
    ]
  },
  "omit": {
    "meaning": "생략하다, 빠뜨리다 (타동사; omit A from B / omit to do는 ~하는 것을 빠뜨리다; omitted, omitting)",
    "example": "The editor omitted irrelevant details from the final version of the report.",
    "exampleKo": "편집자는 보고서 최종본에서 관련 없는 세부 내용을 생략했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것을 빠뜨리다",
        "example": "The author omitted to mention an important limitation of the study.",
        "exampleKo": "저자는 연구의 중요한 한계를 언급하는 것을 빠뜨렸다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit59High, item.word)) return;
    const p = audit59High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit60High = {
  "perceive": {
    "meaning": "인식하다, 감지하다, ~라고 여기다 (타동사; perceive A as B / perceive that)",
    "example": "Many residents perceive the new policy as a threat to their livelihoods.",
    "exampleKo": "많은 주민은 새 정책을 생계에 대한 위협으로 인식한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "감각을 통해 감지하다",
        "example": "Humans perceive subtle differences in sound and color.",
        "exampleKo": "인간은 소리와 색의 미묘한 차이를 감지한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~임을 알아차리다",
        "example": "She perceived that the tone of the discussion had changed.",
        "exampleKo": "그녀는 토론의 분위기가 달라졌음을 알아차렸다.",
        "exampleReviewed": true
      }
    ]
  },
  "predict": {
    "meaning": "예측하다, 예견하다 (타동사; predict + 명사/that절/의문절; predict A to do는 주로 수동태에서 쓰임)",
    "example": "The model predicts how rising temperatures will affect crop yields.",
    "exampleKo": "그 모형은 기온 상승이 작물 수확량에 어떤 영향을 줄지 예측한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 것으로 예측되다",
        "example": "Demand for electricity is predicted to increase over the next decade.",
        "exampleKo": "전력 수요는 향후 10년 동안 증가할 것으로 예측된다.",
        "exampleReviewed": true
      }
    ]
  },
  "presume": {
    "meaning": "추정하다, 사실이라고 잠정적으로 여기다 (타동사; presume that / presume A to be); 주제넘게 ~하다 (presume to do)",
    "example": "The investigators presumed that the two events were related, but further evidence was needed.",
    "exampleKo": "조사관들은 두 사건이 관련 있다고 추정했지만 추가 증거가 필요했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라고 추정되다",
        "example": "A person is presumed innocent until proven guilty.",
        "exampleKo": "유죄가 입증될 때까지 사람은 무죄로 추정된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "주제넘게 ~하다",
        "example": "I would not presume to speak on behalf of everyone here.",
        "exampleKo": "제가 감히 여기 있는 모든 사람을 대신해 말하지는 않겠습니다.",
        "exampleReviewed": true
      }
    ]
  },
  "proceed": {
    "meaning": "진행하다, 계속하다, 나아가다 (자동사; proceed with A / proceed to B / proceed to do)",
    "example": "The researchers proceeded with the experiment after obtaining approval.",
    "exampleKo": "연구자들은 승인을 받은 뒤 실험을 진행했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다음 행동으로 넘어가다 (proceed to do)",
        "example": "The speaker explained the theory and then proceeded to discuss its limitations.",
        "exampleKo": "발표자는 이론을 설명한 다음 그 한계를 논의했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "장소로 이동하다 (proceed to)",
        "example": "Passengers should proceed to the departure gate.",
        "exampleKo": "승객은 탑승구로 이동해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "promote": {
    "meaning": "촉진하다, 증진하다, 홍보하다, 승진시키다 (타동사; promote A / promote A to B)",
    "example": "Regular physical activity promotes cardiovascular health.",
    "exampleKo": "규칙적인 신체 활동은 심혈관 건강을 증진한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 승진시키다",
        "example": "She was promoted to department manager.",
        "exampleKo": "그녀는 부서장으로 승진했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "제품·행사를 홍보하다",
        "example": "The museum launched a campaign to promote its new exhibition.",
        "exampleKo": "박물관은 새 전시회를 홍보하기 위해 캠페인을 시작했다.",
        "exampleReviewed": true
      }
    ]
  },
  "propose": {
    "meaning": "제안하다, 제시하다 (타동사; propose + 명사/동명사/that절); ~할 작정이다 (propose to do); 청혼하다 (자동사; propose to A)",
    "example": "The committee proposed introducing a new system for evaluating research.",
    "exampleKo": "위원회는 연구를 평가하는 새로운 체계의 도입을 제안했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "제안의 that절 (동사원형 또는 should)",
        "example": "The report proposes that the government invest more in public transport.",
        "exampleKo": "그 보고서는 정부가 대중교통에 더 투자할 것을 제안한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "청혼하다",
        "example": "He proposed to his partner during their trip.",
        "exampleKo": "그는 여행 중 연인에게 청혼했다.",
        "exampleReviewed": true
      }
    ]
  },
  "qualify": {
    "meaning": "자격을 갖추다 (자동사; qualify for/as); 자격을 부여하다 (타동사; qualify A for/to do); 진술에 단서를 달다",
    "example": "Applicants must meet certain requirements to qualify for financial assistance.",
    "exampleKo": "신청자는 재정 지원을 받을 자격을 갖추려면 일정한 요건을 충족해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자격을 갖추게 하다",
        "example": "The training qualifies graduates to work as laboratory technicians.",
        "exampleKo": "그 교육 과정은 수료생이 실험실 기술자로 일할 자격을 갖추게 한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "주장에 단서를 달다",
        "example": "The author qualified her conclusions by acknowledging the limitations of the data.",
        "exampleKo": "저자는 자료의 한계를 인정함으로써 자신의 결론에 단서를 달았다.",
        "exampleReviewed": true
      }
    ]
  },
  "quantify": {
    "meaning": "수량화하다, 수치로 나타내다 (타동사; quantify A); qualify와 구별",
    "example": "It is difficult to quantify the long-term benefits of preventive healthcare.",
    "exampleKo": "예방 의료의 장기적 이점을 수치화하기는 어렵다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정량적으로 측정하다",
        "example": "The researchers quantified the reduction in emissions using data from monitoring stations.",
        "exampleKo": "연구자들은 관측소 자료를 이용해 배출량 감소 폭을 정량화했다.",
        "exampleReviewed": true
      }
    ]
  },
  "reconcile": {
    "meaning": "조화시키다, 조정하다 (타동사; reconcile A with B); 화해시키다·화해하다 (reconcile with); 받아들이게 하다 (reconcile oneself to)",
    "example": "The government must reconcile economic growth with environmental protection.",
    "exampleKo": "정부는 경제 성장과 환경 보호를 조화시켜야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화해하다",
        "example": "After years of disagreement, the brothers finally reconciled.",
        "exampleKo": "수년간 의견 충돌을 겪은 형제는 마침내 화해했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "현실을 받아들이다",
        "example": "She gradually reconciled herself to the fact that the project would not continue.",
        "exampleKo": "그녀는 프로젝트가 계속되지 않으리라는 사실을 서서히 받아들였다.",
        "exampleReviewed": true
      }
    ]
  },
  "refine": {
    "meaning": "개선하다, 다듬다, 정교하게 만들다; 정제하다 (타동사)",
    "example": "The team refined its research methods after reviewing the initial results.",
    "exampleKo": "연구팀은 초기 결과를 검토한 뒤 연구 방법을 개선했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "불순물을 제거하여 정제하다",
        "example": "Crude oil is refined into a range of useful products.",
        "exampleKo": "원유는 정제되어 여러 유용한 제품으로 만들어진다.",
        "exampleReviewed": true
      }
    ]
  },
  "reinforce": {
    "meaning": "강화하다, 보강하다, 확고하게 하다 (타동사; reinforce A with B)",
    "example": "The findings reinforce the argument that early intervention is important.",
    "exampleKo": "그 연구 결과는 조기 개입이 중요하다는 주장을 뒷받침한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "구조물을 보강하다",
        "example": "Engineers reinforced the bridge with additional steel supports.",
        "exampleKo": "기술자들은 추가 철제 지지대로 다리를 보강했다.",
        "exampleReviewed": true
      }
    ]
  },
  "render": {
    "meaning": "~하게 만들다 (타동사; render A + 형용사); 제공하다, 번역하다, 표현·렌더링하다",
    "example": "The unexpected error rendered the data unusable.",
    "exampleKo": "예상치 못한 오류로 인해 그 자료는 사용할 수 없게 되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 제공하다 (render assistance/services)",
        "example": "Volunteers rendered assistance to families affected by the flood.",
        "exampleKo": "자원봉사자들은 홍수 피해를 입은 가족들에게 도움을 제공했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~로 번역하다 (render A into B)",
        "example": "The poem was rendered into English without losing its original imagery.",
        "exampleKo": "그 시는 원래의 심상을 잃지 않고 영어로 번역되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "resolve": {
    "meaning": "해결하다, 해소하다 (타동사); 결심하다 (resolve to do / that절); 분해·분별하다",
    "example": "The two departments worked together to resolve the conflict.",
    "exampleKo": "두 부서는 갈등을 해결하기 위해 협력했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기로 결심하다",
        "example": "She resolved to check every source before publishing the article.",
        "exampleKo": "그녀는 기사를 게재하기 전에 모든 출처를 확인하기로 결심했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "분별하다 (광학·영상)",
        "example": "The telescope can resolve distant stars that appear as a single point to the naked eye.",
        "exampleKo": "그 망원경은 맨눈에는 하나의 점처럼 보이는 먼 별들을 구별할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "revise": {
    "meaning": "수정하다, 개정하다, 재검토하다 (타동사); (영국 영어) 시험공부를 위해 복습하다 (자동사·타동사)",
    "example": "The authors revised the manuscript in response to the reviewers' comments.",
    "exampleKo": "저자들은 심사위원들의 의견을 반영해 원고를 수정했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시험을 위해 복습하다 (영국 영어)",
        "example": "She spent the weekend revising for her history exam.",
        "exampleKo": "그녀는 주말을 역사 시험 대비 복습에 보냈다.",
        "exampleReviewed": true
      }
    ]
  },
  "specify": {
    "meaning": "명시하다, 구체적으로 지정하다 (타동사; specify A / specify that / 의문절)",
    "example": "The instructions specify how each measurement should be recorded.",
    "exampleKo": "지침에는 각 측정값을 어떻게 기록해야 하는지 명시되어 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조건·요건을 명시하다",
        "example": "The contract specifies that payment must be made within thirty days.",
        "exampleKo": "계약서에는 30일 이내에 대금을 지급해야 한다고 명시되어 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "stimulate": {
    "meaning": "자극하다, 촉진하다, 활성화하다 (타동사; stimulate A / stimulate A to do)",
    "example": "Open-ended questions stimulate critical thinking in the classroom.",
    "exampleKo": "개방형 질문은 교실에서 비판적 사고를 촉진한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생리적 반응을 자극하다",
        "example": "Bright light stimulates certain cells in the retina.",
        "exampleKo": "밝은 빛은 망막의 특정 세포를 자극한다.",
        "exampleReviewed": true
      }
    ]
  },
  "substantiate": {
    "meaning": "증거로 뒷받침하다, 입증하다 (타동사; substantiate a claim with evidence); prove보다 증거 제시를 강조",
    "example": "The journalist could not substantiate the allegation with reliable evidence.",
    "exampleKo": "그 기자는 신뢰할 만한 증거로 그 의혹을 뒷받침하지 못했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 결과로 주장을 뒷받침하다",
        "example": "Further experiments are needed to substantiate the initial findings.",
        "exampleKo": "초기 연구 결과를 뒷받침하려면 추가 실험이 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "substitute": {
    "meaning": "대신 사용하다, 대체하다 (자동사·타동사; substitute A for B = B 대신 A 사용); 대체물·대리인 (명사)",
    "example": "You can substitute olive oil for butter in this recipe.",
    "exampleKo": "이 조리법에서는 버터 대신 올리브유를 사용할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 대신하다 (substitute for)",
        "example": "Online simulations cannot fully substitute for hands-on experience.",
        "exampleKo": "온라인 시뮬레이션은 직접 체험을 완전히 대신할 수 없다.",
        "exampleReviewed": true
      },
      {
        "meaning": "대체물 (명사)",
        "example": "There is no substitute for careful observation in scientific research.",
        "exampleKo": "과학 연구에서 주의 깊은 관찰을 대신할 것은 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "summarize": {
    "meaning": "요약하다, 핵심 내용을 간추리다 (자동사·타동사; summarize A / summarize A in B)",
    "example": "The final section summarizes the main findings of the study.",
    "exampleKo": "마지막 부분은 연구의 주요 결과를 요약한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "짧은 형태로 정리하다",
        "example": "Try to summarize the argument in a single sentence.",
        "exampleKo": "그 논증을 한 문장으로 요약해 보세요.",
        "exampleReviewed": true
      }
    ]
  },
  "synthesize": {
    "meaning": "종합하다, 통합하다, 합성하다 (타동사; synthesize A from B)",
    "example": "The review synthesizes findings from several independent studies.",
    "exampleKo": "그 문헌 검토는 여러 독립 연구의 결과를 종합한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 물질을 합성하다",
        "example": "The laboratory synthesized the compound from readily available materials.",
        "exampleKo": "실험실은 쉽게 구할 수 있는 물질로 그 화합물을 합성했다.",
        "exampleReviewed": true
      }
    ]
  },
  "theorize": {
    "meaning": "이론을 세우다, 이론적으로 추측하다 (자동사·타동사; theorize about A / theorize that)",
    "example": "Scientists theorize that the structure formed under extreme pressure.",
    "exampleKo": "과학자들은 그 구조가 극심한 압력 아래 형성되었다는 이론을 제시한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 관해 이론을 세우다",
        "example": "Scholars have long theorized about the origins of language.",
        "exampleKo": "학자들은 오랫동안 언어의 기원에 관한 이론을 세워 왔다.",
        "exampleReviewed": true
      }
    ]
  },
  "transmit": {
    "meaning": "전달하다, 전송하다, 전파하다, 전염시키다 (자동사·타동사; transmit A to B / from A to B; transmitted, transmitting)",
    "example": "The satellite transmits data to a ground station every hour.",
    "exampleKo": "그 위성은 매시간 지상 관측소에 자료를 전송한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질병을 전파하다",
        "example": "Some insects can transmit diseases to humans.",
        "exampleKo": "일부 곤충은 인간에게 질병을 전파할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "validate": {
    "meaning": "타당성·유효성을 확인하다, 승인하다 (타동사); 감정·경험의 정당성을 인정하다; verify는 사실·정확성 확인에 초점",
    "example": "The team validated the model against an independent set of observations.",
    "exampleKo": "연구팀은 독립적인 관측 자료와 비교하여 모형의 타당성을 검증했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "감정을 인정하다",
        "example": "A good listener can validate someone's feelings without necessarily agreeing with their opinion.",
        "exampleKo": "좋은 청자는 상대의 의견에 반드시 동의하지 않더라도 그 감정을 인정할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "verify": {
    "meaning": "사실인지, 정확한지 확인하다, 검증하다 (타동사; verify A / verify that / 의문절)",
    "example": "The editor verified the figures against the original source.",
    "exampleKo": "편집자는 원래 출처와 대조하여 수치가 정확한지 확인했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신원·사실을 확인하다",
        "example": "The system verifies that the user has entered a valid email address.",
        "exampleKo": "시스템은 사용자가 유효한 이메일 주소를 입력했는지 확인한다.",
        "exampleReviewed": true
      }
    ]
  },
  "withstand": {
    "meaning": "견디다, 저항하다, 버티다 (타동사; withstand A; 과거·과거분사 withstood)",
    "example": "The building was designed to withstand strong winds and earthquakes.",
    "exampleKo": "그 건물은 강풍과 지진을 견디도록 설계되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "검토·비판을 견디다",
        "example": "A sound scientific theory must withstand rigorous scrutiny.",
        "exampleKo": "타당한 과학 이론은 엄격한 검토를 견뎌야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "acclimate": {
    "meaning": "새 환경에 적응하다·적응시키다 (자동사·타동사; acclimate to A / acclimate A to B); 영국 영어 acclimatize",
    "example": "Athletes need several days to acclimate to the high altitude.",
    "exampleKo": "운동선수들은 높은 고도에 적응하는 데 며칠이 필요하다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "환경에 적응시키다",
        "example": "Gardeners gradually acclimate seedlings to outdoor conditions.",
        "exampleKo": "정원사들은 어린 모종을 실외 환경에 서서히 적응시킨다.",
        "exampleReviewed": true
      }
    ]
  },
  "admonish": {
    "meaning": "훈계하다, 꾸짖다, 주의를 주다 (타동사; admonish A for doing / admonish A to do)",
    "example": "The teacher admonished the students for copying their assignments.",
    "exampleKo": "교사는 과제를 베낀 학생들을 꾸짖었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하라고 엄하게 주의를 주다",
        "example": "The judge admonished the witness to answer the questions truthfully.",
        "exampleKo": "판사는 증인에게 질문에 사실대로 답하라고 엄하게 주의를 주었다.",
        "exampleReviewed": true
      }
    ]
  },
  "amend": {
    "meaning": "수정하다, 개정하다 (타동사; amend a law/contract); revise와 유사하나 공식 문서·법률에 자주 쓰임",
    "example": "The legislature amended the law to strengthen consumer protection.",
    "exampleKo": "입법부는 소비자 보호를 강화하기 위해 법률을 개정했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문서의 일부를 수정하다",
        "example": "Both parties agreed to amend the original agreement.",
        "exampleKo": "양측은 기존 합의서를 수정하기로 했다.",
        "exampleReviewed": true
      }
    ]
  },
  "anecdote": {
    "meaning": "일화, 실제 경험에 관한 짧은 이야기 (가산명사; an anecdote about A); anecdotal evidence는 일화적 증거",
    "example": "The speaker opened her lecture with an anecdote about her first experiment.",
    "exampleKo": "발표자는 첫 실험에 관한 일화로 강의를 시작했다.",
    "exampleReviewed": true,
    "partOfSpeech": "noun",
    "addSenses": [
      {
        "meaning": "개인적 일화와 체계적 증거의 차이",
        "example": "A single anecdote cannot establish whether a treatment is effective.",
        "exampleKo": "일화 하나만으로는 치료법이 효과적인지 입증할 수 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "appraise": {
    "meaning": "평가하다, 감정하다 (타동사; appraise A / appraise A at B); apprise A of B는 A에게 B를 알리다",
    "example": "An independent expert was hired to appraise the property.",
    "exampleKo": "그 부동산을 감정하기 위해 독립적인 전문가가 고용되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가치를 산정하다",
        "example": "The painting was appraised at two million dollars.",
        "exampleKo": "그 그림은 200만 달러의 가치가 있다고 감정되었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "성과를 평가하다",
        "example": "Managers appraise employees' performance against agreed objectives.",
        "exampleKo": "관리자들은 합의된 목표를 기준으로 직원의 성과를 평가한다.",
        "exampleReviewed": true
      }
    ]
  },
  "arbitrate": {
    "meaning": "분쟁을 중재·판정하다 (자동사·타동사; arbitrate between A and B / arbitrate a dispute); mediate는 합의 촉진에 중점",
    "example": "An independent panel was appointed to arbitrate the dispute.",
    "exampleKo": "분쟁을 중재하고 판정할 독립 위원회가 임명되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "양측 사이의 분쟁을 중재하다",
        "example": "The organization was asked to arbitrate between the two companies.",
        "exampleKo": "그 기관은 두 회사 사이의 분쟁을 중재해 달라는 요청을 받았다.",
        "exampleReviewed": true
      }
    ]
  },
  "assail": {
    "meaning": "맹렬히 공격하다, 신랄하게 비판하다 (타동사); 의심·두려움 등이 엄습하다 (be assailed by)",
    "example": "Critics assailed the proposal as impractical and unnecessarily expensive.",
    "exampleKo": "비평가들은 그 제안이 비현실적이고 불필요하게 비싸다고 맹렬히 비판했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "의심 등에 사로잡히다",
        "example": "She was assailed by doubts about the accuracy of her results.",
        "exampleKo": "그녀는 자신의 결과가 정확한지에 대한 의심에 사로잡혔다.",
        "exampleReviewed": true
      }
    ]
  },
  "bolster": {
    "meaning": "강화하다, 뒷받침하다 (타동사; bolster confidence/support/a claim); 받침 쿠션 (명사)",
    "example": "The additional evidence bolstered the researchers' argument.",
    "exampleKo": "추가 증거는 연구자들의 주장을 뒷받침했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신뢰·자신감을 높이다",
        "example": "Positive feedback helped bolster the students' confidence.",
        "exampleKo": "긍정적인 피드백은 학생들의 자신감을 높이는 데 도움이 되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "broach": {
    "meaning": "민감하거나 어려운 화제를 꺼내다 (타동사; broach a subject/topic with A); brooch는 브로치 (명사)",
    "example": "The manager hesitated to broach the subject of budget cuts.",
    "exampleKo": "관리자는 예산 삭감이라는 화제를 꺼내기를 주저했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 화제를 꺼내다",
        "example": "She decided to broach the issue with her supervisor in private.",
        "exampleKo": "그녀는 상사와 단둘이 있을 때 그 문제를 꺼내기로 했다.",
        "exampleReviewed": true
      }
    ]
  },
  "circumvent": {
    "meaning": "규칙·장애물 등을 우회하거나 교묘하게 피하다 (타동사; circumvent A); avoid보다 우회 수단을 강조",
    "example": "Some companies attempted to circumvent the regulations through legal loopholes.",
    "exampleKo": "일부 기업은 법적 허점을 이용해 규제를 우회하려 했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "장애물을 우회하다",
        "example": "The engineers designed a new route to circumvent the damaged section of the pipeline.",
        "exampleKo": "기술자들은 손상된 배관 구간을 우회하기 위해 새 경로를 설계했다.",
        "exampleReviewed": true
      }
    ]
  },
  "coalesce": {
    "meaning": "하나로 합쳐지다, 결집하다 (주로 자동사; coalesce into A / around A); 합치다 (타동사 용법도 가능)",
    "example": "Small droplets coalesce into larger drops as they collide.",
    "exampleKo": "작은 물방울들은 충돌하면서 더 큰 물방울로 합쳐진다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공통 목표를 중심으로 결집하다",
        "example": "Several community groups coalesced around a common goal.",
        "exampleKo": "여러 지역 사회 단체가 공통 목표를 중심으로 결집했다.",
        "exampleReviewed": true
      }
    ]
  },
  "corroborate": {
    "meaning": "독립적인 증거로 진술·주장을 뒷받침하다 (타동사; corroborate A); substantiate와 유사",
    "example": "The second witness's account corroborated the first witness's testimony.",
    "exampleKo": "두 번째 목격자의 설명은 첫 번째 목격자의 증언을 뒷받침했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 결과를 추가 증거로 확인하다",
        "example": "Independent observations corroborated the findings of the original study.",
        "exampleKo": "독립적인 관측 결과가 기존 연구의 결과를 뒷받침했다.",
        "exampleReviewed": true
      }
    ]
  },
  "deem": {
    "meaning": "~라고 여기다, 판단하다 (타동사; deem A + 형용사/명사 / deem A to be B; 격식)",
    "example": "The committee deemed the proposal too costly to implement.",
    "exampleKo": "위원회는 그 제안이 실행하기에 비용이 너무 많이 든다고 판단했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라고 판단되다 (be deemed)",
        "example": "Any information deemed irrelevant will be excluded from the analysis.",
        "exampleKo": "관련성이 없다고 판단되는 정보는 분석에서 제외된다.",
        "exampleReviewed": true
      }
    ]
  },
  "denote": {
    "meaning": "나타내다, 의미하다, 지칭하다 (타동사; denote A); connote는 함축·연상시키다",
    "example": "In the equation, t denotes time measured in seconds.",
    "exampleKo": "그 방정식에서 t는 초 단위로 측정한 시간을 나타낸다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "직접 의미와 함축 의미의 차이",
        "example": "The word home denotes a place of residence but may connote warmth and security.",
        "exampleKo": "home은 거주하는 장소를 뜻하지만 따뜻함과 안정감을 연상시킬 수도 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "deplete": {
    "meaning": "자원·공급량 등을 고갈시키다, 크게 감소시키다 (타동사; deplete A / be depleted of A)",
    "example": "Overfishing has depleted fish stocks in several coastal regions.",
    "exampleKo": "남획으로 여러 연안 지역의 어족 자원이 크게 감소했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "저장량을 소진하다",
        "example": "Intense exercise can deplete the body's glycogen stores.",
        "exampleKo": "격렬한 운동은 체내 글리코겐 저장량을 감소시킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "deprecate": {
    "meaning": "못마땅해하다, 비판하다 (타동사, 격식); (컴퓨터) 기존 기능의 사용을 권장하지 않다; depreciate는 가치가 떨어지다·절하하다",
    "example": "The author deprecated the tendency to dismiss evidence that challenged established beliefs.",
    "exampleKo": "저자는 기존 신념에 반하는 증거를 묵살하는 경향을 비판했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기능 사용을 더 이상 권장하지 않다",
        "example": "The old interface has been deprecated in favor of a more secure alternative.",
        "exampleKo": "기존 인터페이스는 더 안전한 대안이 도입되면서 사용이 권장되지 않게 되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "deviate": {
    "meaning": "경로·기준·계획에서 벗어나다 (자동사; deviate from A)",
    "example": "The observed results deviated significantly from the predicted values.",
    "exampleKo": "관측 결과는 예측값에서 크게 벗어났다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정해진 절차에서 벗어나다",
        "example": "Researchers should not deviate from the approved protocol without good reason.",
        "exampleKo": "연구자들은 타당한 이유 없이 승인된 절차에서 벗어나서는 안 된다.",
        "exampleReviewed": true
      }
    ]
  },
  "diminish": {
    "meaning": "감소하다·감소시키다, 약화되다·약화시키다 (자동사·타동사)",
    "example": "Public interest in the issue gradually diminished over time.",
    "exampleKo": "그 문제에 대한 대중의 관심은 시간이 지나면서 점차 줄어들었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가치·중요성을 떨어뜨리다",
        "example": "These limitations do not diminish the significance of the discovery.",
        "exampleKo": "이러한 한계가 그 발견의 중요성을 떨어뜨리지는 않는다.",
        "exampleReviewed": true
      }
    ]
  },
  "disclose": {
    "meaning": "공개하다, 밝히다 (타동사; disclose A to B / disclose that); 비공개 정보를 드러내다",
    "example": "Researchers must disclose any potential conflicts of interest.",
    "exampleKo": "연구자들은 잠재적 이해 충돌을 모두 공개해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 정보를 공개하다",
        "example": "The company refused to disclose the details of the agreement to the public.",
        "exampleKo": "회사는 합의의 세부 내용을 대중에게 공개하기를 거부했다.",
        "exampleReviewed": true
      }
    ]
  },
  "dispel": {
    "meaning": "의심·오해·두려움 등을 없애다, 떨쳐 버리다 (타동사; dispel A; dispelled, dispelling)",
    "example": "The new evidence helped dispel doubts about the accuracy of the measurements.",
    "exampleKo": "새로운 증거는 측정의 정확성에 대한 의심을 없애는 데 도움이 되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "오해를 해소하다",
        "example": "Public education campaigns can help dispel common misconceptions about mental health.",
        "exampleKo": "대중 교육 캠페인은 정신 건강에 관한 흔한 오해를 해소하는 데 도움이 될 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "disseminate": {
    "meaning": "정보·지식·연구 결과 등을 널리 보급하다, 전파하다 (타동사; disseminate A to/among B)",
    "example": "The organization disseminates reliable health information to local communities.",
    "exampleKo": "그 기관은 지역 사회에 신뢰할 수 있는 건강 정보를 널리 보급한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연구 성과를 확산하다",
        "example": "Open-access journals help disseminate research findings to a wider audience.",
        "exampleKo": "오픈 액세스 학술지는 연구 결과를 더 폭넓은 독자층에 알리는 데 도움이 된다.",
        "exampleReviewed": true
      }
    ]
  },
  "distort": {
    "meaning": "형태·소리 등을 변형하다, 사실·의미를 왜곡하다 (타동사; distort A)",
    "example": "Selective reporting can distort public understanding of scientific research.",
    "exampleKo": "선택적인 보도는 과학 연구에 대한 대중의 이해를 왜곡할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "물리적 형태를 왜곡하다",
        "example": "The curved mirror distorts the reflected image.",
        "exampleKo": "곡면 거울은 반사된 상을 왜곡한다.",
        "exampleReviewed": true
      }
    ]
  },
  "divulge": {
    "meaning": "비밀·기밀 정보를 누설하다, 밝히다 (타동사; divulge A to B); disclose와 유사하나 비밀 공개에 초점",
    "example": "Employees are prohibited from divulging confidential information to outsiders.",
    "exampleKo": "직원들은 외부인에게 기밀 정보를 누설하는 것이 금지되어 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "비밀을 밝히다",
        "example": "The witness refused to divulge the identity of the source.",
        "exampleKo": "증인은 정보 제공자의 신원을 밝히기를 거부했다.",
        "exampleReviewed": true
      }
    ]
  },
  "elicit": {
    "meaning": "반응·정보·답변을 이끌어 내다 (타동사; elicit A from B); illicit은 불법적인 (형용사)",
    "example": "The interviewer asked open-ended questions to elicit detailed responses.",
    "exampleKo": "면접관은 자세한 답변을 이끌어 내기 위해 개방형 질문을 했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "반응을 유발하다",
        "example": "The unexpected announcement elicited a strong reaction from the audience.",
        "exampleKo": "예상치 못한 발표는 청중의 강한 반응을 이끌어 냈다.",
        "exampleReviewed": true
      }
    ]
  },
  "embody": {
    "meaning": "구현하다, 구체적으로 나타내다, 체현하다 (타동사; embody A); 포함하다 (격식)",
    "example": "The design embodies the principles of simplicity and sustainability.",
    "exampleKo": "그 디자인은 단순성과 지속 가능성의 원칙을 구현한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가치·이념의 전형이 되다",
        "example": "The character embodies the courage and resilience admired by the community.",
        "exampleKo": "그 인물은 공동체가 높이 평가하는 용기와 회복력을 체현한다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit60High, item.word)) return;
    const p = audit60High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    // anecdote is a countable noun; preserve its existing list position.
    if (p.partOfSpeech) item.partOfSpeech = p.partOfSpeech;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit61High = {
  "entail": {
    "meaning": "수반하다, 필연적으로 포함하다 (타동사; entail + 명사/동명사); involve보다 필연적 결과를 강조",
    "example": "The transition to renewable energy entails significant changes in infrastructure.",
    "exampleKo": "재생 에너지로의 전환은 기반 시설의 상당한 변화를 수반한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 일을 수반하다",
        "example": "Conducting the study entails collecting data from several regions.",
        "exampleKo": "그 연구를 수행하려면 여러 지역에서 자료를 수집해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "equate": {
    "meaning": "동일시하다, 동등하다고 여기다 (타동사; equate A with B); 동등하다 (자동사; equate to)",
    "example": "It is misleading to equate economic growth with social progress.",
    "exampleKo": "경제 성장과 사회 발전을 동일시하면 오해를 낳을 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수치상 ~에 해당하다",
        "example": "A reduction of ten percent equates to a saving of two million dollars.",
        "exampleKo": "10퍼센트의 감소는 200만 달러 절감에 해당한다.",
        "exampleReviewed": true
      }
    ]
  },
  "evoke": {
    "meaning": "기억·감정·이미지를 불러일으키다 (타동사; evoke A); evoke는 감정·연상을, elicit은 반응·답변을 이끌어 내는 데 자주 사용",
    "example": "The photographs evoke memories of the town before its redevelopment.",
    "exampleKo": "그 사진들은 재개발 이전 마을에 대한 기억을 불러일으킨다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "특정 감정을 불러일으키다",
        "example": "The novel evokes a sense of isolation through its descriptions of the landscape.",
        "exampleKo": "그 소설은 풍경 묘사를 통해 고립감을 불러일으킨다.",
        "exampleReviewed": true
      }
    ]
  },
  "exacerbate": {
    "meaning": "이미 존재하는 문제·갈등·증상을 악화시키다 (타동사; exacerbate A); aggravate와 유사",
    "example": "Prolonged drought can exacerbate existing water shortages.",
    "exampleKo": "장기간의 가뭄은 기존의 물 부족을 악화시킬 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회적 문제를 심화시키다",
        "example": "Unequal access to education may exacerbate social inequality.",
        "exampleKo": "교육 기회의 불평등은 사회적 불평등을 심화시킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "extrapolate": {
    "meaning": "관측 범위 밖의 값을 외삽하다, 제한된 자료로 더 넓은 범위를 추정하다 (자동사·타동사; extrapolate from A / extrapolate A from B)",
    "example": "Researchers should be cautious when extrapolating from a small sample to an entire population.",
    "exampleKo": "연구자들은 소규모 표본에서 전체 모집단으로 결과를 확대 추정할 때 신중해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관측 범위 밖의 값을 추정하다",
        "example": "The team extrapolated future demand from historical consumption data.",
        "exampleKo": "연구팀은 과거 소비 자료를 바탕으로 미래 수요를 추정했다.",
        "exampleReviewed": true
      }
    ]
  },
  "foster": {
    "meaning": "성장·협력 등을 촉진하다, 조성하다; 아이를 위탁 양육하다 (타동사); 위탁 양육의 (형용사, 명사 앞)",
    "example": "Collaborative projects can foster a sense of responsibility among students.",
    "exampleKo": "협동 프로젝트는 학생들 사이에 책임감을 길러 줄 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "창의성을 기르다",
        "example": "The school fosters creativity by encouraging students to explore their own ideas.",
        "exampleKo": "학교는 학생들이 자신의 생각을 탐구하도록 장려하여 창의성을 기른다.",
        "exampleReviewed": true
      },
      {
        "meaning": "위탁 양육하다",
        "example": "The couple fostered two children while a permanent home was being arranged.",
        "exampleKo": "그 부부는 아이들이 장기적으로 지낼 가정을 알아보는 동안 두 아이를 위탁 양육했다.",
        "exampleReviewed": true
      }
    ]
  },
  "impede": {
    "meaning": "진행·이동·발전을 방해하다, 지연시키다 (타동사; impede A); hinder와 유사",
    "example": "A lack of reliable data may impede the development of effective policies.",
    "exampleKo": "신뢰할 수 있는 자료가 부족하면 효과적인 정책 개발이 지연될 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이동을 방해하다",
        "example": "Fallen trees impeded access to the village.",
        "exampleKo": "쓰러진 나무들이 마을로 가는 길을 막았다.",
        "exampleReviewed": true
      }
    ]
  },
  "inhibit": {
    "meaning": "억제하다, 저해하다 (타동사; inhibit A / inhibit A from doing); 심리적으로 행동을 위축시키다",
    "example": "Low temperatures inhibit the growth of certain bacteria.",
    "exampleKo": "낮은 온도는 특정 세균의 성장을 억제한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하지 못하게 위축시키다",
        "example": "Fear of criticism can inhibit students from expressing their opinions.",
        "exampleKo": "비판받을 것이라는 두려움은 학생들이 의견을 표현하는 것을 위축시킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "instigate": {
    "meaning": "일을 일으키다, 부추기다, 시작하게 하다 (타동사; instigate a conflict/investigation); 갈등 등 부정적 사건에 자주 쓰임",
    "example": "The false accusations instigated a dispute between the two groups.",
    "exampleKo": "거짓 비난은 두 집단 사이의 분쟁을 일으켰다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "공식 절차를 개시하다",
        "example": "The agency instigated an investigation into the reported violations.",
        "exampleKo": "그 기관은 신고된 위반 행위에 대한 조사에 착수했다.",
        "exampleReviewed": true
      }
    ]
  },
  "invoke": {
    "meaning": "법·권한·원칙 등을 원용하다, 근거로 내세우다; 도움을 간청하다; (컴퓨터) 호출하다 (타동사)",
    "example": "The lawyer invoked a constitutional principle to support her argument.",
    "exampleKo": "변호사는 자신의 논거를 뒷받침하기 위해 헌법상의 원칙을 원용했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "권한을 발동하다",
        "example": "The government invoked emergency powers during the crisis.",
        "exampleKo": "정부는 위기 상황에서 비상 권한을 발동했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "함수를 호출하다",
        "example": "The program invokes a function whenever a new request arrives.",
        "exampleKo": "그 프로그램은 새 요청이 들어올 때마다 함수를 호출한다.",
        "exampleReviewed": true
      }
    ]
  },
  "mitigate": {
    "meaning": "위험·피해·심각성을 완화하다, 줄이다 (타동사; mitigate A); 완전히 제거한다는 뜻은 아님",
    "example": "Urban trees can help mitigate the effects of extreme heat.",
    "exampleKo": "도시의 나무는 극심한 더위의 영향을 완화하는 데 도움이 될 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "위험을 줄이다",
        "example": "The company introduced safeguards to mitigate the risk of data loss.",
        "exampleKo": "회사는 자료 손실 위험을 줄이기 위한 안전장치를 도입했다.",
        "exampleReviewed": true
      }
    ]
  },
  "negate": {
    "meaning": "효과·가치 등을 무효화하다, 상쇄하다; 명제·주장을 부정하다 (타동사)",
    "example": "Poor insulation can negate the benefits of an efficient heating system.",
    "exampleKo": "단열이 제대로 되지 않으면 효율적인 난방 시스템의 이점이 상쇄될 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "논리적 명제를 부정하다",
        "example": "To negate the statement 'All birds can fly,' it is enough to show that at least one bird cannot fly.",
        "exampleKo": "‘모든 새는 날 수 있다’라는 명제를 부정하려면 날지 못하는 새가 적어도 하나 있음을 보이면 된다.",
        "exampleReviewed": true
      }
    ]
  },
  "obscure": {
    "meaning": "가리다, 불분명하게 만들다 (타동사; obscure A); 잘 알려지지 않은, 모호한 (형용사)",
    "example": "Excessive technical detail can obscure the main point of an argument.",
    "exampleKo": "지나치게 많은 전문적 세부 사항은 논증의 핵심을 흐릴 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시야를 가리다",
        "example": "Thick clouds obscured the mountain peaks.",
        "exampleKo": "두꺼운 구름이 산봉우리들을 가렸다.",
        "exampleReviewed": true
      },
      {
        "meaning": "잘 알려지지 않은 (형용사)",
        "example": "The researcher discovered a reference to an obscure historical figure.",
        "exampleKo": "연구자는 잘 알려지지 않은 역사적 인물에 대한 언급을 발견했다.",
        "exampleReviewed": true
      }
    ]
  },
  "perpetuate": {
    "meaning": "계속되게 하다, 지속시키다 (타동사; perpetuate A); 불평등·고정관념 등 부정적 현상에 자주 쓰임",
    "example": "Misleading media coverage can perpetuate harmful stereotypes.",
    "exampleKo": "오해를 불러일으키는 언론 보도는 해로운 고정관념을 지속시킬 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존 악순환을 지속시키다",
        "example": "Limited access to education can perpetuate cycles of poverty.",
        "exampleKo": "교육 기회의 제한은 빈곤의 악순환을 지속시킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "portray": {
    "meaning": "묘사하다, 그려 내다; 배역을 연기하다 (타동사; portray A as B)",
    "example": "The documentary portrays the community as resilient in the face of adversity.",
    "exampleKo": "그 다큐멘터리는 그 공동체를 역경 속에서도 회복력이 강한 곳으로 묘사한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인물을 연기하다",
        "example": "The actor portrays a scientist struggling to gain recognition for her discoveries.",
        "exampleKo": "그 배우는 자신의 발견을 인정받기 위해 애쓰는 과학자를 연기한다.",
        "exampleReviewed": true
      }
    ]
  },
  "prevail": {
    "meaning": "우세하다, 이기다; 널리 존재하다 (자동사; prevail over A / prevail in A); 설득하다 (prevail on/upon A to do)",
    "example": "Despite strong opposition, the argument for greater transparency ultimately prevailed.",
    "exampleKo": "강한 반대에도 불구하고 더 높은 투명성을 요구하는 주장이 결국 관철되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "널리 존재하다",
        "example": "Dry conditions prevail in the region throughout the summer.",
        "exampleKo": "그 지역에서는 여름 내내 건조한 기후가 지속된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~하도록 설득하다 (격식)",
        "example": "The organizers prevailed upon the expert to give a public lecture.",
        "exampleKo": "주최 측은 그 전문가를 설득하여 공개 강연을 하게 했다.",
        "exampleReviewed": true
      }
    ]
  },
  "prohibit": {
    "meaning": "금지하다, 못하게 하다 (타동사; prohibit A / prohibit A from doing); 법·규정에 자주 사용",
    "example": "The regulations prohibit companies from discharging untreated waste into rivers.",
    "exampleKo": "그 규정은 기업이 처리하지 않은 폐기물을 강에 배출하는 것을 금지한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "행위를 금지하다",
        "example": "The museum prohibits photography in certain exhibition rooms.",
        "exampleKo": "박물관은 일부 전시실에서 사진 촬영을 금지한다.",
        "exampleReviewed": true
      }
    ]
  },
  "proliferate": {
    "meaning": "빠르게 늘어나다, 증식하다 (주로 자동사; proliferate rapidly)",
    "example": "Online sources of information have proliferated over the past two decades.",
    "exampleKo": "지난 20년 동안 온라인 정보원이 급격히 늘어났다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "세포 등이 증식하다",
        "example": "Under favorable conditions, these cells proliferate rapidly.",
        "exampleKo": "유리한 조건에서 이 세포들은 빠르게 증식한다.",
        "exampleReviewed": true
      }
    ]
  },
  "reiterate": {
    "meaning": "강조하거나 분명히 하기 위해 되풀이하다 (타동사; reiterate A / reiterate that)",
    "example": "The report reiterates the need for independent verification of the results.",
    "exampleKo": "그 보고서는 결과를 독립적으로 검증할 필요성을 거듭 강조한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~라고 다시 강조하다",
        "example": "The chair reiterated that all participants had the right to withdraw.",
        "exampleKo": "의장은 모든 참가자가 참여를 철회할 권리가 있다고 다시 강조했다.",
        "exampleReviewed": true
      }
    ]
  },
  "scrutinize": {
    "meaning": "면밀히 조사하다, 세심하게 검토하다 (타동사; scrutinize A); examine보다 세부 검토를 강조",
    "example": "Reviewers scrutinized the methodology before accepting the paper for publication.",
    "exampleKo": "심사위원들은 논문의 게재를 승인하기 전에 연구 방법을 면밀히 검토했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자료의 신뢰성을 따져 보다",
        "example": "Readers should scrutinize the evidence behind extraordinary claims.",
        "exampleKo": "독자는 이례적인 주장을 뒷받침하는 증거를 면밀히 검토해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "supersede": {
    "meaning": "기존의 것을 대신하여 효력을 잃게 하다, 대체하다 (타동사; supersede A); replace보다 공식 규정·기술의 교체에 자주 사용",
    "example": "The updated guidelines supersede all previous versions of the document.",
    "exampleKo": "개정된 지침은 이전의 모든 문서 버전을 대체한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "새 기술로 대체되다",
        "example": "The older system was gradually superseded by a more efficient technology.",
        "exampleKo": "기존 시스템은 점차 더 효율적인 기술로 대체되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "undermine": {
    "meaning": "신뢰·권위·기반 등을 약화시키다; 아래를 침식시키다 (타동사; undermine A)",
    "example": "Inconsistent results may undermine confidence in the proposed theory.",
    "exampleKo": "일관되지 않은 결과는 제안된 이론에 대한 신뢰를 약화시킬 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "구조물의 아래를 침식시키다",
        "example": "Floodwater undermined the foundations of the bridge.",
        "exampleKo": "홍수가 다리의 기초 아래를 침식시켰다.",
        "exampleReviewed": true
      }
    ]
  },
  "underpin": {
    "meaning": "이론·제도 등의 토대를 이루다, 뒷받침하다; 구조물의 기초를 보강하다 (타동사; underpin A; underpinned, underpinning)",
    "example": "Several assumptions underpin the economic model.",
    "exampleKo": "여러 가정이 그 경제 모형의 토대를 이룬다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "원리·가치가 토대가 되다",
        "example": "The policy is underpinned by the principle of equal access to education.",
        "exampleKo": "그 정책은 교육 기회의 평등이라는 원칙에 기반한다.",
        "exampleReviewed": true
      }
    ]
  },
  "uphold": {
    "meaning": "원칙·권리·판결을 지키다, 유지하다, 인정하다 (타동사; uphold A; upheld–upheld)",
    "example": "Universities must uphold standards of academic integrity.",
    "exampleKo": "대학은 학문적 진실성의 기준을 지켜야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "판결을 유지하다",
        "example": "The appeals court upheld the lower court's ruling.",
        "exampleKo": "항소 법원은 하급심의 판결을 유지했다.",
        "exampleReviewed": true
      }
    ]
  },
  "aware": {
    "meaning": "알고 있는, 인식하고 있는 (형용사; 주로 서술적 be aware of A / be aware that); 명사 앞에서는 environmentally aware 등 제한적 결합",
    "example": "Many shoppers are aware that reusable bags help reduce plastic waste.",
    "exampleKo": "많은 소비자는 재사용 가방이 플라스틱 쓰레기를 줄이는 데 도움이 된다는 것을 알고 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 인식하고 있다 (aware of)",
        "example": "Participants must be aware of the risks associated with the procedure.",
        "exampleKo": "참가자들은 그 절차에 따르는 위험을 알고 있어야 한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "환경 등에 대한 인식이 높은 (수식어와 결합하여 한정적 용법)",
        "example": "The campaign is aimed at environmentally aware consumers.",
        "exampleKo": "그 캠페인은 환경에 대한 인식이 높은 소비자를 대상으로 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "basic": {
    "meaning": "기본적인, 기초적인, 필수적인 (형용사; 한정·서술 모두 가능; basic to A는 A의 토대가 되는)",
    "example": "The course teaches basic first-aid skills that can help in an emergency.",
    "exampleKo": "이 수업에서는 응급 상황에 도움이 되는 기본 응급처치 기술을 가르칩니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~의 기본이 되는",
        "example": "Trust is basic to any successful partnership.",
        "exampleKo": "신뢰는 모든 성공적인 협력 관계의 기본이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "가장 단순한 형태의",
        "example": "The equipment is quite basic, but it is adequate for the experiment.",
        "exampleKo": "그 장비는 상당히 기본적인 수준이지만 실험에는 충분하다.",
        "exampleReviewed": true
      }
    ]
  },
  "certain": {
    "meaning": "확실한, 확신하는 (서술적 be certain of/about/that); 특정한, 어떤 (한정적 certain + 명사)",
    "example": "Certain plants attract bees, while others are pollinated by the wind.",
    "exampleKo": "어떤 식물은 벌을 끌어들이고 다른 식물은 바람을 통해 수분됩니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~을 확신하다 (certain that)",
        "example": "We cannot be certain that the results apply to every population.",
        "exampleKo": "그 결과가 모든 모집단에 적용된다고 확신할 수는 없다.",
        "exampleReviewed": true
      },
      {
        "meaning": "확실한 결과를 뜻하다",
        "example": "It is almost certain that demand will continue to grow.",
        "exampleKo": "수요가 계속 증가할 것은 거의 확실하다.",
        "exampleReviewed": true
      }
    ]
  },
  "common": {
    "meaning": "흔한, 일반적인; 공통의, 공동의 (형용사; common among/to; have A in common은 공통점을 지니다)",
    "example": "It is common for the trail to be muddy after several days of rain.",
    "exampleKo": "비가 며칠 내린 뒤 산책로가 진흙탕이 되는 것은 흔한 일입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "여러 집단에 공통적인 (common to)",
        "example": "The two languages share features common to many languages in the region.",
        "exampleKo": "두 언어는 그 지역의 여러 언어에 공통적인 특징을 공유한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~ 사이에서 흔한 (common among)",
        "example": "Sleep difficulties are common among shift workers.",
        "exampleKo": "수면 문제는 교대 근무자들 사이에서 흔하다.",
        "exampleReviewed": true
      }
    ]
  },
  "complex": {
    "meaning": "복잡한, 여러 요소가 얽힌 (형용사); 복합 시설·복합체 (명사); complicated는 이해·처리가 어려운 측면을 강조",
    "example": "The problem looked complex, but the diagram helped us understand each step.",
    "exampleKo": "그 문제는 복잡해 보였지만 도표 덕분에 각 단계를 이해할 수 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "복합적인 요인",
        "example": "Poverty is shaped by a complex interaction of social and economic factors.",
        "exampleKo": "빈곤은 사회적·경제적 요인들의 복잡한 상호작용에 의해 형성된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "복합 시설 (명사)",
        "example": "The university is building a new research complex.",
        "exampleKo": "대학은 새로운 연구 시설 단지를 건설하고 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "confident": {
    "meaning": "자신 있는, 확신하는 (형용사; confident of/about A / confident that; 한정적 a confident speaker)",
    "example": "After several rehearsals, he felt confident enough to give the speech.",
    "exampleKo": "여러 차례 연습한 뒤 그는 자신 있게 연설할 수 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결과를 확신하다",
        "example": "The researchers are confident that the findings can be replicated.",
        "exampleKo": "연구자들은 그 결과가 재현될 수 있다고 확신한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 자신이 있다",
        "example": "She is confident of her ability to lead the team.",
        "exampleKo": "그녀는 팀을 이끌 자신의 능력을 확신한다.",
        "exampleReviewed": true
      }
    ]
  },
  "creative": {
    "meaning": "창의적인, 독창적인, 창작의 (형용사; 한정·서술 모두 가능)",
    "example": "The students found a creative way to reuse the boxes from the delivery.",
    "exampleKo": "학생들은 배달 상자를 재사용할 창의적인 방법을 찾아냈습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "창의적인 접근법",
        "example": "The problem requires a creative approach rather than a routine solution.",
        "exampleKo": "그 문제는 일상적인 해결책보다는 창의적인 접근법을 요구한다.",
        "exampleReviewed": true
      }
    ]
  },
  "current": {
    "meaning": "현재의, 현행의 (주로 한정적); 최신 상태인, 유통되는 (서술적); 흐름·해류·전류 (명사)",
    "example": "The current schedule lists the bus times for weekdays and weekends.",
    "exampleKo": "현재 시간표에는 평일과 주말의 버스 시간이 나와 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "최신 상태인",
        "example": "The information on the website is no longer current.",
        "exampleKo": "웹사이트의 정보는 더 이상 최신 상태가 아니다.",
        "exampleReviewed": true
      },
      {
        "meaning": "전류 (명사)",
        "example": "An electric current flows through the circuit.",
        "exampleKo": "전류가 회로를 흐른다.",
        "exampleReviewed": true
      }
    ]
  },
  "effective": {
    "meaning": "효과적인, 실효성 있는 (형용사; effective in doing / effective against A); 발효되는 (effective from); efficient는 자원·시간 효율에 초점",
    "example": "The new study plan was effective because it included regular review sessions.",
    "exampleKo": "새 학습 계획은 정기적인 복습 시간을 포함해 효과적이었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 데 효과적인",
        "example": "The intervention was effective in reducing absenteeism.",
        "exampleKo": "그 개입 조치는 결석률을 줄이는 데 효과적이었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~부터 효력이 있는",
        "example": "The revised regulations will be effective from the beginning of next month.",
        "exampleKo": "개정 규정은 다음 달 초부터 효력이 발생한다.",
        "exampleReviewed": true
      }
    ]
  },
  "essential": {
    "meaning": "필수적인, 꼭 필요한; 본질적인, 핵심적인 (형용사; essential to/for A / It is essential that + 동사원형 또는 should)",
    "example": "Clean water is essential for the health of people, animals, and plants.",
    "exampleKo": "깨끗한 물은 사람과 동물, 식물의 건강에 필수적입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것이 필수적이다",
        "example": "It is essential that every participant give informed consent.",
        "exampleKo": "모든 참가자가 충분한 설명을 듣고 동의하는 것이 필수적이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "핵심적 특징",
        "example": "The model captures the essential features of the process.",
        "exampleKo": "그 모형은 과정의 핵심적인 특징을 포착한다.",
        "exampleReviewed": true
      }
    ]
  },
  "excellent": {
    "meaning": "뛰어난, 매우 훌륭한 (형용사; 한정·서술 모두 가능; excellent at doing)",
    "example": "Her excellent notes helped the whole group prepare for the history test.",
    "exampleKo": "그녀가 정리한 훌륭한 노트 덕분에 모둠 전체가 역사 시험을 준비할 수 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 매우 능숙한",
        "example": "She is excellent at explaining difficult concepts in simple terms.",
        "exampleKo": "그녀는 어려운 개념을 쉬운 말로 설명하는 데 매우 능숙하다.",
        "exampleReviewed": true
      }
    ]
  },
  "global": {
    "meaning": "세계적인, 전 세계에 걸친; 전체적인, 포괄적인 (형용사; 주로 한정적이나 서술적도 가능)",
    "example": "The class discussed how global warming affects weather in different regions.",
    "exampleKo": "반 학생들은 지구 온난화가 여러 지역의 날씨에 미치는 영향을 토론했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전체적인 관점에서",
        "example": "The researchers adopted a global perspective on migration patterns.",
        "exampleKo": "연구자들은 이주 양상에 대해 세계적 관점을 취했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "전체 시스템에 적용되는",
        "example": "The software allows users to change global settings that apply to all projects.",
        "exampleKo": "그 소프트웨어에서는 모든 프로젝트에 적용되는 전체 설정을 변경할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "individual": {
    "meaning": "개별의, 각자의; 개인의 (형용사; 주로 한정적); 개인, 개체 (가산명사)",
    "example": "Each individual learner can choose a reading pace that feels comfortable.",
    "exampleKo": "학습자 각자는 자신에게 편한 독서 속도를 선택할 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "개별 차이",
        "example": "Teachers should take individual differences into account when designing lessons.",
        "exampleKo": "교사는 수업을 설계할 때 개인차를 고려해야 한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "개인 (명사)",
        "example": "Each individual has the right to express an opinion.",
        "exampleKo": "각 개인은 의견을 표현할 권리가 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "likely": {
    "meaning": "~할 가능성이 큰 (형용사; be likely to do / It is likely that; 한정적 a likely outcome); 아마도 (부사, 특히 미국 영어)",
    "example": "Dark clouds make it likely that we will need to move the game indoors.",
    "exampleKo": "먹구름을 보니 경기를 실내로 옮겨야 할 가능성이 큽니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~할 가능성이 크다",
        "example": "Species with limited habitats are more likely to be affected by climate change.",
        "exampleKo": "서식지가 제한된 종은 기후 변화의 영향을 받을 가능성이 더 크다.",
        "exampleReviewed": true
      },
      {
        "meaning": "가능성이 높은 결과 (한정적)",
        "example": "The report describes the most likely outcome of the proposed reform.",
        "exampleKo": "그 보고서는 제안된 개혁의 가장 가능성 높은 결과를 설명한다.",
        "exampleReviewed": true
      }
    ]
  },
  "major": {
    "meaning": "주요한, 중요한, 큰 (형용사; 주로 한정적); 전공 (명사); 전공하다 (미국 영어 동사; major in)",
    "example": "The new bridge represents a major improvement in transport links between the towns.",
    "exampleKo": "새 다리는 두 마을을 잇는 교통 연결망이 크게 개선되었음을 보여 준다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "중요한 요인",
        "example": "Access to clean water is a major factor in public health.",
        "exampleKo": "깨끗한 물을 이용할 수 있는지는 공중 보건의 주요 요인이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~을 전공하다",
        "example": "She majored in environmental science at university.",
        "exampleKo": "그녀는 대학에서 환경과학을 전공했다.",
        "exampleReviewed": true
      }
    ]
  },
  "modern": {
    "meaning": "현대의, 현대적인, 최신식의 (형용사; 한정·서술 모두 가능)",
    "example": "The modern library has quiet study rooms and a small recording booth.",
    "exampleKo": "현대식 도서관에는 조용한 학습실과 작은 녹음 부스가 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "현대의 학문·기술",
        "example": "Modern genetics has transformed our understanding of inheritance.",
        "exampleKo": "현대 유전학은 유전에 대한 우리의 이해를 크게 변화시켰다.",
        "exampleReviewed": true
      }
    ]
  },
  "natural": {
    "meaning": "자연의, 천연의; 당연한, 자연스러운; 타고난 (형용사; It is natural for A to do / that)",
    "example": "The park uses natural materials to build paths that blend into the forest.",
    "exampleKo": "공원은 숲과 어우러지는 산책로를 만들 때 천연 재료를 사용합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것이 자연스럽다",
        "example": "It is natural for people to feel anxious before an important examination.",
        "exampleKo": "중요한 시험을 앞두고 불안을 느끼는 것은 자연스러운 일이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "타고난 능력",
        "example": "She has a natural talent for recognizing patterns.",
        "exampleKo": "그녀는 규칙성을 알아보는 데 타고난 재능이 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "ordinary": {
    "meaning": "평범한, 보통의, 특별하지 않은 (형용사; 한정·서술 모두 가능; out of the ordinary는 이례적인)",
    "example": "An ordinary walk home became memorable when we saw a family of foxes.",
    "exampleKo": "평범한 귀갓길 산책은 여우 가족을 본 뒤 기억에 남는 일이 되었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "평범한 사람·일상",
        "example": "The study examines how ordinary citizens respond to changes in public policy.",
        "exampleKo": "그 연구는 일반 시민들이 공공 정책의 변화에 어떻게 반응하는지 살펴본다.",
        "exampleReviewed": true
      }
    ]
  },
  "personal": {
    "meaning": "개인적인, 개인의, 사적인 (형용사; 주로 한정적); 자신과 직접 관련된 (서술적); private와 달리 반드시 비공개라는 뜻은 아님",
    "example": "Keep personal information private when you post photos online.",
    "exampleKo": "온라인에 사진을 올릴 때 개인정보를 비공개로 유지하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "개인적인 경험",
        "example": "Personal experience can influence how people interpret new information.",
        "exampleKo": "개인적 경험은 사람들이 새로운 정보를 해석하는 방식에 영향을 줄 수 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "개인적인 문제로 받아들이다",
        "example": "The disagreement was about the proposal, not a personal criticism of its author.",
        "exampleKo": "그 의견 차이는 제안에 관한 것이지 제안자에 대한 개인적 비판이 아니었다.",
        "exampleReviewed": true
      }
    ]
  },
  "physical": {
    "meaning": "신체의, 물리적인, 물질적인 (형용사; mental 또는 virtual과 대비); 신체 접촉을 수반하는",
    "example": "Regular physical activity can improve sleep and lower stress.",
    "exampleKo": "규칙적인 신체 활동은 수면을 개선하고 스트레스를 줄일 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "물리적 특성",
        "example": "The physical properties of the material change under high pressure.",
        "exampleKo": "그 소재의 물리적 특성은 높은 압력에서 변한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "물리적으로 존재하는",
        "example": "The company stores both digital and physical copies of important records.",
        "exampleKo": "회사는 중요한 기록을 디지털 사본과 실물 사본으로 모두 보관한다.",
        "exampleReviewed": true
      }
    ]
  },
  "positive": {
    "meaning": "긍정적인, 낙관적인; 양의, 양성인; 확신하는 (형용사; positive about A / positive that / test positive for A)",
    "example": "The teacher gave positive feedback that helped him revise his essay.",
    "exampleKo": "선생님은 그가 글을 고치는 데 도움이 되는 긍정적인 조언을 해 주셨습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 양성 반응을 보이다",
        "example": "Several samples tested positive for the contaminant.",
        "exampleKo": "여러 표본에서 해당 오염 물질이 검출되었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "양의 상관관계",
        "example": "The study found a positive correlation between income and life satisfaction.",
        "exampleKo": "그 연구는 소득과 삶의 만족도 사이에 양의 상관관계가 있음을 발견했다.",
        "exampleReviewed": true
      }
    ]
  },
  "practical": {
    "meaning": "실용적인, 현실적인, 실제적인 (형용사; 한정·서술 모두 가능); 이론적 theoretical과 대비",
    "example": "The guide gave practical advice for packing light on a weeklong trip.",
    "exampleKo": "안내서는 일주일 여행에서 짐을 가볍게 꾸리는 실용적인 조언을 제공했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실제로 적용할 수 있는",
        "example": "The findings have practical implications for classroom teaching.",
        "exampleKo": "그 연구 결과는 교실 수업에 실질적인 시사점을 제공한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "현실적으로 실행 가능한",
        "example": "The proposed solution is not practical given the available resources.",
        "exampleKo": "가용 자원을 고려할 때 제안된 해결책은 현실적이지 않다.",
        "exampleReviewed": true
      }
    ]
  },
  "private": {
    "meaning": "사적인, 비공개의; 민간의, 사립의 (형용사; 한정·서술 모두 가능; keep A private)",
    "example": "The counselor offered a private room where students could talk freely.",
    "exampleKo": "상담 선생님은 학생들이 편하게 이야기할 수 있는 개인 상담실을 제공했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "민간 부문의",
        "example": "The project was funded by both public and private institutions.",
        "exampleKo": "그 프로젝트는 공공 기관과 민간 기관 양쪽의 자금을 지원받았다.",
        "exampleReviewed": true
      },
      {
        "meaning": "비공개인",
        "example": "The participants' medical records must remain private.",
        "exampleKo": "참가자들의 의료 기록은 비공개로 유지되어야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "recent": {
    "meaning": "최근의, 얼마 전의 (형용사; 주로 한정적이나 서술적도 가능); current는 현재 상태, recent는 가까운 과거를 가리킴",
    "example": "A recent report shows that more families are using the new bike path.",
    "exampleKo": "최근 보고서에 따르면 더 많은 가족이 새 자전거 도로를 이용하고 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "최근의 변화",
        "example": "Recent advances in technology have made remote monitoring more reliable.",
        "exampleKo": "최근 기술 발전으로 원격 모니터링의 신뢰성이 높아졌다.",
        "exampleReviewed": true
      }
    ]
  },
  "serious": {
    "meaning": "심각한, 중대한; 진지한, 진심인 (형용사; serious about A/doing; 한정·서술 모두 가능)",
    "example": "The serious injury kept the player off the field for several weeks.",
    "exampleKo": "심각한 부상 때문에 그 선수는 몇 주 동안 경기에 나서지 못했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 진지하게 임하다",
        "example": "The city is serious about reducing air pollution.",
        "exampleKo": "그 도시는 대기 오염을 줄이는 일에 진지하게 임하고 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "중대한 문제",
        "example": "The report identifies serious limitations in the original study.",
        "exampleKo": "그 보고서는 기존 연구의 중대한 한계를 지적한다.",
        "exampleReviewed": true
      }
    ]
  },
  "similar": {
    "meaning": "비슷한, 유사한 (형용사; similar to A / similar in A; 한정·서술 모두 가능); 동일한 identical과 구별",
    "example": "The two recipes are similar, but one uses yogurt instead of cream.",
    "exampleKo": "두 조리법은 비슷하지만 하나는 크림 대신 요구르트를 사용합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 유사하다",
        "example": "The results are similar to those reported in earlier studies.",
        "exampleKo": "그 결과는 이전 연구에서 보고된 결과와 유사하다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~의 측면에서 유사하다",
        "example": "The two samples are similar in composition but differ in size.",
        "exampleKo": "두 표본은 구성 성분이 유사하지만 크기가 다르다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit61High, item.word)) return;
    const p = audit61High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit62High = {
  "specific": {
    "meaning": "구체적인, 명확히 특정된; 특정 대상에만 해당하는 (형용사; 한정·서술 모두 가능; specific to A; specific about A)",
    "example": "Please give a specific example to support your opinion in the essay.",
    "exampleKo": "글에서 의견을 뒷받침할 구체적인 예를 들어 주세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 특유한, ~에만 해당하는",
        "example": "The findings may be specific to the population studied.",
        "exampleKo": "그 연구 결과는 조사 대상 집단에만 해당할 수 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "구체적으로 밝히는",
        "example": "Please be more specific about the changes you are proposing.",
        "exampleKo": "제안하는 변경 사항을 좀 더 구체적으로 말씀해 주세요.",
        "exampleReviewed": true
      }
    ]
  },
  "successful": {
    "meaning": "성공한, 성공적인 (형용사; 한정·서술 모두 가능; successful in doing / successful at doing)",
    "example": "The successful fundraiser paid for new books in the school library.",
    "exampleKo": "성공적인 모금 행사로 학교 도서관에 새 책을 마련할 수 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 데 성공한",
        "example": "The intervention was successful in reducing the number of preventable accidents.",
        "exampleKo": "그 개입 조치는 예방 가능한 사고의 수를 줄이는 데 성공했다.",
        "exampleReviewed": true
      }
    ]
  },
  "traditional": {
    "meaning": "전통적인, 관습에 따른; 기존에 널리 쓰이던 (형용사; 한정·서술 모두 가능; conventional과 유사하나 전통의 계승을 강조할 수 있음)",
    "example": "The family served a traditional meal made from recipes passed down for generations.",
    "exampleKo": "그 가족은 여러 세대에 걸쳐 전해진 조리법으로 전통 음식을 차렸습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존의 방식",
        "example": "The researchers compared the new technique with traditional methods of data collection.",
        "exampleKo": "연구자들은 새로운 기법을 기존의 자료 수집 방법과 비교했다.",
        "exampleReviewed": true
      }
    ]
  },
  "valuable": {
    "meaning": "가치 있는, 유용한, 귀중한 (형용사; 한정·서술 모두 가능; valuable to A / for A; invaluable는 매우 귀중한)",
    "example": "The experience was valuable because it taught us how to work as a team.",
    "exampleKo": "팀으로 일하는 법을 배웠기에 그 경험은 값졌습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 유용한",
        "example": "The feedback was valuable to the research team.",
        "exampleKo": "그 피드백은 연구팀에 매우 유용했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "경제적 가치가 높은",
        "example": "The museum keeps its most valuable artifacts in a secure room.",
        "exampleKo": "박물관은 가장 귀중한 유물들을 보안 시설이 갖춰진 방에 보관한다.",
        "exampleReviewed": true
      }
    ]
  },
  "accurate": {
    "meaning": "정확한, 사실과 일치하는 (형용사; 한정·서술 모두 가능; accurate to within A); precise는 정밀함·세밀함에 초점",
    "example": "Accurate measurements are essential for reliable scientific conclusions.",
    "exampleKo": "정확한 측정은 신뢰할 수 있는 과학적 결론에 필수적이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정확도와 정밀도의 차이",
        "example": "The readings were precise but not accurate because the instrument was incorrectly calibrated.",
        "exampleKo": "기기가 잘못 보정되어 측정값들은 서로 일관되고 정밀했지만 실제 값과는 맞지 않았다.",
        "exampleReviewed": true
      }
    ]
  },
  "additional": {
    "meaning": "추가적인, 더해지는 (형용사; 주로 명사 앞; additional to A도 가능); further와 유사",
    "example": "Additional evidence is needed before a firm conclusion can be drawn.",
    "exampleKo": "확실한 결론을 내리려면 추가 증거가 필요하다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기존에 더해지는 양",
        "example": "The project requires an additional two weeks to complete.",
        "exampleKo": "그 프로젝트를 완료하려면 2주가 더 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "appropriate": {
    "meaning": "적절한, 상황·목적에 맞는 (형용사; appropriate for/to A / It is appropriate to do); (동사 /əˈproʊpriˌeɪt/) 전용하다, 무단으로 가져다 쓰다",
    "example": "Researchers must choose an appropriate method for the type of data they collect.",
    "exampleKo": "연구자들은 수집하는 자료의 유형에 적합한 방법을 선택해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하기에 적절하다",
        "example": "It is appropriate to report the limitations of the study alongside its findings.",
        "exampleKo": "연구 결과와 함께 연구의 한계를 보고하는 것이 적절하다.",
        "exampleReviewed": true
      },
      {
        "meaning": "예산을 배정하다 (동사)",
        "example": "The legislature appropriated funds for public infrastructure.",
        "exampleKo": "입법부는 공공 기반 시설에 사용할 예산을 배정했다.",
        "exampleReviewed": true
      }
    ]
  },
  "beneficial": {
    "meaning": "유익한, 이로운 (형용사; 한정·서술 모두 가능; beneficial to/for A); advantageous는 유리한 조건에 초점",
    "example": "Regular exercise can be beneficial to both physical and mental health.",
    "exampleKo": "규칙적인 운동은 신체적·정신적 건강에 모두 이로울 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "긍정적인 효과를 주는",
        "example": "The new policy had a beneficial effect on local air quality.",
        "exampleKo": "새 정책은 지역의 대기 질에 긍정적인 영향을 미쳤다.",
        "exampleReviewed": true
      }
    ]
  },
  "broad": {
    "meaning": "넓은, 폭넓은, 광범위한; 대략적인, 개괄적인 (형용사; 한정·서술 모두 가능)",
    "example": "The survey covered a broad range of social and economic issues.",
    "exampleKo": "그 설문 조사는 광범위한 사회적·경제적 문제를 다루었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "개괄적인 관점에서",
        "example": "In broad terms, the policy aims to reduce regional inequality.",
        "exampleKo": "개괄적으로 말하면 그 정책은 지역 간 불평등을 줄이는 것을 목표로 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "capable": {
    "meaning": "유능한, 능력 있는; ~할 수 있는 (형용사; a capable person / be capable of doing; able은 보통 able to do)",
    "example": "The system is capable of processing large amounts of data in real time.",
    "exampleKo": "그 시스템은 대량의 자료를 실시간으로 처리할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "능력 있는 사람",
        "example": "A capable leader listens to different viewpoints before making decisions.",
        "exampleKo": "유능한 지도자는 결정을 내리기 전에 다양한 관점을 듣는다.",
        "exampleReviewed": true
      }
    ]
  },
  "chief": {
    "meaning": "가장 중요한, 주된 (형용사; 주로 한정적); 우두머리, 책임자 (가산명사)",
    "example": "The chief obstacle to implementing the policy is a lack of funding.",
    "exampleKo": "그 정책을 시행하는 데 가장 큰 장애물은 자금 부족이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "책임자 (명사)",
        "example": "The chief of the research division approved the proposal.",
        "exampleKo": "연구 부서의 책임자가 그 제안을 승인했다.",
        "exampleReviewed": true
      }
    ]
  },
  "civil": {
    "meaning": "시민의, 민간의; 민사의 (형용사; 주로 한정적); 예의 바른 (서술·한정); civil law는 형법과 대비되는 민사법 또는 대륙법 체계를 뜻할 수 있음",
    "example": "Freedom of expression is one of the civil liberties protected by many constitutions.",
    "exampleKo": "표현의 자유는 많은 헌법이 보호하는 시민적 자유 중 하나이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "민사상의",
        "example": "The dispute was resolved through civil proceedings rather than a criminal trial.",
        "exampleKo": "그 분쟁은 형사 재판이 아니라 민사 절차를 통해 해결되었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "예의 바른",
        "example": "Despite their disagreement, both speakers remained civil throughout the debate.",
        "exampleKo": "의견 차이에도 불구하고 두 발표자는 토론 내내 예의를 지켰다.",
        "exampleReviewed": true
      }
    ]
  },
  "commercial": {
    "meaning": "상업의, 상업적인, 수익을 목적으로 하는 (형용사; 한정·서술 가능); 광고 방송 (가산명사)",
    "example": "The technology has potential applications in both academic research and commercial production.",
    "exampleKo": "그 기술은 학술 연구와 상업적 생산 양쪽에 적용될 가능성이 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "상업적으로 이용할 수 있는",
        "example": "The device is not yet available for commercial use.",
        "exampleKo": "그 장치는 아직 상업적 용도로 이용할 수 없다.",
        "exampleReviewed": true
      },
      {
        "meaning": "광고 (명사)",
        "example": "The television program was interrupted by a commercial.",
        "exampleKo": "텔레비전 프로그램은 광고 때문에 잠시 중단되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "competitive": {
    "meaning": "경쟁이 치열한; 경쟁력 있는; 경쟁심이 강한 (형용사; competitive with A / competitive in A; 한정·서술 가능)",
    "example": "Small businesses often struggle to remain competitive in global markets.",
    "exampleKo": "중소기업은 세계 시장에서 경쟁력을 유지하는 데 어려움을 겪곤 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "경쟁이 치열한",
        "example": "Admission to the program is highly competitive.",
        "exampleKo": "그 과정에 입학하기 위한 경쟁은 매우 치열하다.",
        "exampleReviewed": true
      }
    ]
  },
  "considerable": {
    "meaning": "상당한, 꽤 큰 (형용사; 주로 한정적이나 서술적도 가능); considerate는 사려 깊은",
    "example": "The project requires a considerable amount of time and financial resources.",
    "exampleKo": "그 프로젝트는 상당한 시간과 재정 자원을 필요로 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서술적 용법: 상당하다",
        "example": "The cost of repairing the damaged infrastructure was considerable.",
        "exampleKo": "손상된 기반 시설을 복구하는 비용은 상당했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "considerable과 considerate 구별",
        "example": "Her considerate approach saved the team a considerable amount of stress.",
        "exampleKo": "그녀의 배려 깊은 접근 방식 덕분에 팀은 상당한 스트레스를 덜 수 있었다.",
        "exampleReviewed": true
      }
    ]
  },
  "constant": {
    "meaning": "끊임없는, 지속적인; 일정한, 변하지 않는 (형용사; remain constant); 상수 (명사)",
    "example": "The researchers kept the temperature constant throughout the experiment.",
    "exampleKo": "연구자들은 실험 내내 온도를 일정하게 유지했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "끊임없는",
        "example": "Constant interruptions make it difficult to concentrate.",
        "exampleKo": "끊임없이 방해를 받으면 집중하기 어렵다.",
        "exampleReviewed": true
      },
      {
        "meaning": "상수 (명사)",
        "example": "In this equation, k represents a constant.",
        "exampleKo": "이 방정식에서 k는 상수를 나타낸다.",
        "exampleReviewed": true
      }
    ]
  },
  "cultural": {
    "meaning": "문화의, 문화적인 (형용사; 주로 한정적); cultural differences / cultural heritage",
    "example": "Cultural differences can influence the way people interpret gestures.",
    "exampleKo": "문화적 차이는 사람들이 몸짓을 해석하는 방식에 영향을 미칠 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "문화유산의",
        "example": "The restoration project aims to preserve the city's cultural heritage.",
        "exampleKo": "그 복원 사업은 도시의 문화유산을 보존하는 것을 목표로 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "deliberate": {
    "meaning": "의도적인, 고의의; 신중하고 느긋한 (형용사 /dɪˈlɪbərət/); 숙고하다 (동사 /dɪˈlɪbəˌreɪt/; deliberate on/over)",
    "example": "The omission of the final paragraph was deliberate, not accidental.",
    "exampleKo": "마지막 문단을 생략한 것은 우연이 아니라 의도적이었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신중한",
        "example": "She adopted a slow, deliberate approach to solving the problem.",
        "exampleKo": "그녀는 문제를 해결하기 위해 느리지만 신중한 접근 방식을 택했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "숙고하다 (동사)",
        "example": "The committee deliberated over the proposed changes before voting.",
        "exampleKo": "위원회는 표결에 앞서 제안된 변경 사항을 숙고했다.",
        "exampleReviewed": true
      }
    ]
  },
  "dependent": {
    "meaning": "의존하는, ~에 달려 있는 (형용사; be dependent on A; 한정적 dependent variable); 부양가족 (명사, 미국 영어)",
    "example": "The success of the intervention is dependent on the availability of trained staff.",
    "exampleKo": "그 개입 조치의 성공 여부는 훈련된 인력을 확보할 수 있는지에 달려 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "종속 변수",
        "example": "In this experiment, plant growth is the dependent variable.",
        "exampleKo": "이 실험에서 식물의 성장은 종속 변수이다.",
        "exampleReviewed": true
      }
    ]
  },
  "direct": {
    "meaning": "직접적인, 직행의, 솔직한 (형용사; 한정·서술 가능); 지휘하다, 안내하다, 향하게 하다 (동사; direct A to/toward B)",
    "example": "The study found no direct link between the two variables.",
    "exampleKo": "그 연구는 두 변수 사이의 직접적인 관련성을 발견하지 못했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "직설적인",
        "example": "Her response was direct but not disrespectful.",
        "exampleKo": "그녀의 답변은 직설적이었지만 무례하지는 않았다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~으로 안내하다 (동사)",
        "example": "The receptionist directed visitors to the main hall.",
        "exampleKo": "접수 담당자는 방문객들을 중앙 홀로 안내했다.",
        "exampleReviewed": true
      }
    ]
  },
  "distinct": {
    "meaning": "뚜렷이 구별되는, 별개의; 명확한, 뚜렷한 (형용사; distinct from A; 한정·서술 가능); distinctive는 독특하여 식별되는",
    "example": "The two theories are conceptually distinct from each other.",
    "exampleKo": "두 이론은 개념적으로 서로 구별된다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "뚜렷한 차이",
        "example": "There is a distinct difference between correlation and causation.",
        "exampleKo": "상관관계와 인과관계 사이에는 뚜렷한 차이가 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "distinct와 distinctive 구별",
        "example": "The two species are distinct, and each has a distinctive pattern of markings.",
        "exampleKo": "두 종은 서로 별개이며 각각 독특한 무늬를 지닌다.",
        "exampleReviewed": true
      }
    ]
  },
  "domestic": {
    "meaning": "국내의, 자국의; 가정의, 가사와 관련된; 길들여진 (형용사; 주로 한정적; international 또는 wild와 대비)",
    "example": "Domestic demand increased even as exports declined.",
    "exampleKo": "수출이 감소하는 상황에서도 국내 수요는 증가했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가정의",
        "example": "The study examines how technology has changed domestic responsibilities.",
        "exampleKo": "그 연구는 기술이 가정 내 역할을 어떻게 변화시켰는지 살펴본다.",
        "exampleReviewed": true
      },
      {
        "meaning": "길들여진",
        "example": "Domestic animals differ from their wild ancestors in many ways.",
        "exampleKo": "가축은 야생 조상과 여러 면에서 다르다.",
        "exampleReviewed": true
      }
    ]
  },
  "dramatic": {
    "meaning": "극적인, 급격한, 인상적인; 연극의 (형용사; 한정·서술 가능)",
    "example": "The introduction of the vaccine led to a dramatic decline in infection rates.",
    "exampleKo": "백신 도입으로 감염률이 급격히 감소했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연극과 관련된",
        "example": "Students analyzed the dramatic structure of the play.",
        "exampleKo": "학생들은 그 연극의 극적 구성을 분석했다.",
        "exampleReviewed": true
      }
    ]
  },
  "educational": {
    "meaning": "교육의, 교육적인, 교육에 도움이 되는 (형용사; 한정적 educational policy / 서술적 The visit was educational.)",
    "example": "Educational opportunities vary considerably across regions.",
    "exampleKo": "교육 기회는 지역에 따라 상당히 다르다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "교육적인 경험",
        "example": "The visit to the observatory was both enjoyable and educational.",
        "exampleKo": "천문대 방문은 즐겁고 교육적이기도 했다.",
        "exampleReviewed": true
      }
    ]
  },
  "efficient": {
    "meaning": "효율적인, 시간·자원 낭비가 적은 (형용사; efficient at/in doing); effective는 목표 달성 여부에 초점",
    "example": "The new system is more efficient because it processes the same data using less energy.",
    "exampleKo": "새 시스템은 더 적은 에너지로 같은 자료를 처리하기 때문에 효율적이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "효과와 효율의 구분",
        "example": "A method may be effective without being efficient if it achieves the goal at a high cost.",
        "exampleKo": "목표를 달성하더라도 비용이 많이 든다면 그 방법은 효과적이지만 효율적이지 않을 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "enormous": {
    "meaning": "막대한, 거대한, 엄청난 (형용사; 한정·서술 가능; enormous amount/impact)",
    "example": "The construction project required an enormous amount of concrete.",
    "exampleKo": "그 건설 사업에는 막대한 양의 콘크리트가 필요했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "막대한 영향",
        "example": "The potential benefits of the discovery are enormous.",
        "exampleKo": "그 발견의 잠재적 이점은 막대하다.",
        "exampleReviewed": true
      }
    ]
  },
  "financial": {
    "meaning": "재정의, 금융의, 금전적인 (형용사; 주로 한정적; financial resources/markets/support); economic은 경제 전반에 관한",
    "example": "Financial constraints prevented the team from expanding the study.",
    "exampleKo": "재정적 제약으로 연구팀은 연구 범위를 확대하지 못했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "금융 시장",
        "example": "Changes in interest rates can affect financial markets.",
        "exampleKo": "금리 변화는 금융 시장에 영향을 줄 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "former": {
    "meaning": "이전의, 과거의 (형용사; 주로 명사 앞, former president); 앞서 언급한 두 가지 중 전자 (the former, the latter와 대비)",
    "example": "The former industrial site has been converted into a public park.",
    "exampleKo": "이전의 산업 부지는 공원으로 바뀌었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전자 (the former)",
        "example": "The study compared interviews and surveys; the former provided more detailed responses.",
        "exampleKo": "그 연구는 인터뷰와 설문 조사를 비교했는데, 전자가 더 상세한 응답을 제공했다.",
        "exampleReviewed": true
      }
    ]
  },
  "formal": {
    "meaning": "공식적인, 격식을 갖춘; 형식적인, 정규의 (형용사; 한정·서술 가능; informal과 대비)",
    "example": "The experiment did not begin until the researchers received formal approval.",
    "exampleKo": "연구자들이 공식 승인을 받은 뒤에야 실험이 시작되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정규 교육",
        "example": "Some skills are acquired outside formal education.",
        "exampleKo": "일부 기술은 정규 교육 밖에서 습득된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "격식을 갖춘",
        "example": "The language used in the letter was too formal for a close friend.",
        "exampleKo": "그 편지의 문체는 가까운 친구에게 보내기에는 지나치게 격식이 있었다.",
        "exampleReviewed": true
      }
    ]
  },
  "frequent": {
    "meaning": "빈번한, 잦은 (형용사 /ˈfriːkwənt/; 한정·서술 가능); 자주 방문하다 (동사 /friˈkwent/)",
    "example": "Frequent exposure to loud noise can damage hearing.",
    "exampleKo": "큰 소음에 자주 노출되면 청력이 손상될 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "잦아지다",
        "example": "As the drought continued, water shortages became more frequent.",
        "exampleKo": "가뭄이 계속되면서 물 부족 현상이 더 빈번해졌다.",
        "exampleReviewed": true
      },
      {
        "meaning": "자주 방문하다 (동사)",
        "example": "Local writers frequented the cafe near the university.",
        "exampleKo": "지역 작가들은 대학 근처의 카페에 자주 드나들었다.",
        "exampleReviewed": true
      }
    ]
  },
  "fundamental": {
    "meaning": "근본적인, 핵심적인, 기초적인 (형용사; fundamental to A); 기본 원리 (명사, 주로 복수 fundamentals)",
    "example": "Trust is fundamental to the effective functioning of democratic institutions.",
    "exampleKo": "신뢰는 민주적 제도의 효과적인 작동에 근본적으로 중요하다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "근본적인 차이",
        "example": "The two approaches differ in their fundamental assumptions.",
        "exampleKo": "두 접근법은 근본적인 가정에서 차이가 난다.",
        "exampleReviewed": true
      }
    ]
  },
  "initial": {
    "meaning": "초기의, 최초의 (형용사; 주로 명사 앞; initial stage/reaction); 머리글자 (명사), 머리글자로 서명하다 (동사)",
    "example": "The initial results were promising, but larger studies were necessary.",
    "exampleKo": "초기 결과는 유망했지만 더 큰 규모의 연구가 필요했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "머리글자 (명사)",
        "example": "Each participant was identified by a code rather than their initials.",
        "exampleKo": "각 참가자는 이름의 머리글자가 아니라 코드로 식별되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "limited": {
    "meaning": "제한된, 한정된 (형용사; 한정·서술 가능; limited to A); limited resources/knowledge",
    "example": "The findings are based on a limited number of observations.",
    "exampleKo": "그 연구 결과는 제한된 수의 관측에 근거한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 국한된",
        "example": "Access to the database is limited to authorized personnel.",
        "exampleKo": "데이터베이스 접근은 권한이 있는 인원으로 제한된다.",
        "exampleReviewed": true
      }
    ]
  },
  "overall": {
    "meaning": "전반적인, 전체적인 (형용사; 주로 명사 앞); 전반적으로, 모두 합쳐 (부사)",
    "example": "The overall performance of the system improved after the update.",
    "exampleKo": "업데이트 이후 시스템의 전반적인 성능이 향상되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전반적으로 (부사)",
        "example": "Overall, the evidence supports the proposed explanation.",
        "exampleKo": "전반적으로 증거는 제안된 설명을 뒷받침한다.",
        "exampleReviewed": true
      }
    ]
  },
  "particular": {
    "meaning": "특정한, 특별한 (형용사; 주로 한정적); 까다로운, 세심한 (서술적 be particular about A); in particular는 특히",
    "example": "The study focuses on a particular aspect of language development.",
    "exampleKo": "그 연구는 언어 발달의 특정 측면에 초점을 맞춘다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 까다로운",
        "example": "The editor is particular about the accuracy of citations.",
        "exampleKo": "편집자는 인용의 정확성에 매우 까다롭다.",
        "exampleReviewed": true
      },
      {
        "meaning": "특히 (in particular)",
        "example": "The policy benefits several groups, young children in particular.",
        "exampleKo": "그 정책은 여러 집단, 특히 어린아이들에게 이롭다.",
        "exampleReviewed": true
      }
    ]
  },
  "political": {
    "meaning": "정치의, 정치적인, 정치와 관련된 (형용사; 주로 한정적이나 서술적도 가능)",
    "example": "Political institutions can influence the distribution of public resources.",
    "exampleKo": "정치 제도는 공공 자원의 배분에 영향을 미칠 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정치적 동기에 따른",
        "example": "The decision was political rather than purely economic.",
        "exampleKo": "그 결정은 순전히 경제적이기보다는 정치적인 것이었다.",
        "exampleReviewed": true
      }
    ]
  },
  "professional": {
    "meaning": "전문적인, 직업상의; 전문가다운 (형용사; 한정·서술 가능); 전문가, 전문직 종사자 (가산명사)",
    "example": "Professional training helps teachers respond to diverse learning needs.",
    "exampleKo": "전문적인 직무 교육은 교사가 다양한 학습 요구에 대응하도록 돕는다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문가다운",
        "example": "Her response to the complaint was calm and professional.",
        "exampleKo": "민원에 대한 그녀의 대응은 침착하고 전문가다웠다.",
        "exampleReviewed": true
      },
      {
        "meaning": "전문직 종사자 (명사)",
        "example": "The report was reviewed by healthcare professionals.",
        "exampleKo": "그 보고서는 보건 의료 전문가들의 검토를 받았다.",
        "exampleReviewed": true
      }
    ]
  },
  "proper": {
    "meaning": "적절한, 올바른, 제대로 된 (형용사; 한정·서술 가능; proper for A); 명사 뒤에서는 엄밀한 의미의, 본체의",
    "example": "Proper calibration is necessary to ensure accurate measurements.",
    "exampleKo": "정확한 측정값을 확보하려면 올바른 보정이 필요하다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "엄밀한 범위의 (명사 뒤)",
        "example": "The survey covered the city proper but excluded the surrounding suburbs.",
        "exampleKo": "그 조사는 도시 본체를 대상으로 했지만 주변 교외 지역은 제외했다.",
        "exampleReviewed": true
      }
    ]
  },
  "relevant": {
    "meaning": "관련 있는, 적절한 (형용사; relevant to A; 한정·서술 가능); irrelevant는 관련 없는",
    "example": "Only evidence relevant to the research question was included in the analysis.",
    "exampleKo": "연구 질문과 관련 있는 증거만 분석에 포함되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관련 자료",
        "example": "Students should consult relevant sources before forming a conclusion.",
        "exampleKo": "학생들은 결론을 내리기 전에 관련 자료를 참고해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "reliable": {
    "meaning": "믿을 만한, 일관되게 신뢰할 수 있는 (형용사; 한정·서술 가능); 연구에서 reliable은 측정의 일관성, valid는 측정의 타당성에 초점",
    "example": "The researchers used a reliable method to collect temperature data.",
    "exampleKo": "연구자들은 신뢰할 수 있는 방법을 사용해 온도 자료를 수집했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신뢰도와 타당도의 구분",
        "example": "A measurement can be reliable without being valid if it consistently measures the wrong thing.",
        "exampleKo": "측정이 잘못된 대상을 일관되게 측정한다면 신뢰도는 높아도 타당도는 낮을 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "remarkable": {
    "meaning": "주목할 만한, 놀라운, 두드러진 (형용사; 한정·서술 가능; remarkable for A)",
    "example": "The study revealed a remarkable improvement in reading comprehension.",
    "exampleKo": "그 연구는 독해력에서 주목할 만한 향상을 보여 주었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~로 주목할 만하다",
        "example": "The discovery is remarkable for its implications for evolutionary biology.",
        "exampleKo": "그 발견은 진화생물학에 시사하는 바가 크다는 점에서 주목할 만하다.",
        "exampleReviewed": true
      }
    ]
  },
  "significant": {
    "meaning": "중요한, 의미 있는, 상당한; 통계적으로 유의한 (형용사; 한정·서술 가능); statistically significant는 효과 크기와 구별",
    "example": "The policy led to a significant reduction in energy consumption.",
    "exampleKo": "그 정책으로 에너지 소비가 상당히 감소했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통계적으로 유의한",
        "example": "The difference between the groups was statistically significant, but the effect was small.",
        "exampleKo": "두 집단의 차이는 통계적으로 유의했지만 효과 크기는 작았다.",
        "exampleReviewed": true
      }
    ]
  },
  "slight": {
    "meaning": "약간의, 경미한, 미미한; 가냘픈 (형용사; 한정·서술 가능); 무시하거나 홀대하다 (동사)",
    "example": "A slight change in temperature can affect the results of the experiment.",
    "exampleKo": "온도의 미세한 변화가 실험 결과에 영향을 줄 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "미미한",
        "example": "The difference between the two measurements was slight.",
        "exampleKo": "두 측정값의 차이는 미미했다.",
        "exampleReviewed": true
      }
    ]
  },
  "sufficient": {
    "meaning": "충분한, 필요한 정도를 충족하는 (형용사; sufficient for A / sufficient to do); enough와 유사한 격식 표현",
    "example": "The available data are not sufficient to support a causal conclusion.",
    "exampleKo": "현재 확보된 자료만으로는 인과관계에 관한 결론을 뒷받침하기에 충분하지 않다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 충분한",
        "example": "The sample size was sufficient for the planned analysis.",
        "exampleKo": "표본 크기는 계획된 분석에 충분했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "충분조건",
        "example": "Being divisible by four is a sufficient condition for being even.",
        "exampleKo": "4로 나누어떨어지는 것은 짝수이기 위한 충분조건이다.",
        "exampleReviewed": true
      }
    ]
  },
  "technical": {
    "meaning": "기술의, 전문적인, 전문 지식이 필요한; 엄밀한 의미에서의 (형용사; technical term/detail)",
    "example": "The manual explains the technical requirements for installing the equipment.",
    "exampleKo": "설명서는 장비 설치에 필요한 기술적 요건을 설명한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전문 용어의",
        "example": "The word has a technical meaning in statistics that differs from its everyday use.",
        "exampleKo": "그 단어는 통계학에서 일상적인 용법과 다른 전문적 의미를 지닌다.",
        "exampleReviewed": true
      }
    ]
  },
  "temporary": {
    "meaning": "일시적인, 임시의 (형용사; 한정·서술 가능; permanent와 대비)",
    "example": "The construction work caused temporary disruptions to public transport.",
    "exampleKo": "공사로 인해 대중교통 운행에 일시적인 차질이 발생했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "일시적이다",
        "example": "The increase in demand was temporary rather than permanent.",
        "exampleKo": "수요 증가는 영구적이지 않고 일시적이었다.",
        "exampleReviewed": true
      }
    ]
  },
  "theoretical": {
    "meaning": "이론적인, 이론상의 (형용사; theoretical framework/limit; practical 또는 empirical과 대비)",
    "example": "The theoretical framework provides a basis for interpreting the findings.",
    "exampleKo": "그 이론적 틀은 연구 결과를 해석하기 위한 토대를 제공한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "이론상의 가능성",
        "example": "The solution is a theoretical possibility, but implementing it remains difficult.",
        "exampleKo": "그 해결책은 이론상 가능하지만 실제로 구현하기는 여전히 어렵다.",
        "exampleReviewed": true
      }
    ]
  },
  "unique": {
    "meaning": "유일한, 독특한, 특유한 (형용사; unique to A; 한정·서술 가능); 엄밀한 유일성에는 very/비교급을 피함",
    "example": "The island is home to several species unique to the region.",
    "exampleKo": "그 섬에는 해당 지역에만 서식하는 여러 종이 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독특한 특징",
        "example": "Each language has a unique combination of grammatical features.",
        "exampleKo": "각 언어는 독특한 문법적 특징의 조합을 지닌다.",
        "exampleReviewed": true
      }
    ]
  },
  "urban": {
    "meaning": "도시의, 도시 지역과 관련된 (형용사; 주로 한정적; rural과 대비)",
    "example": "Urban development can increase pressure on local water resources.",
    "exampleKo": "도시 개발은 지역 수자원에 대한 부담을 높일 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "도시와 농촌의 대비",
        "example": "The study compares access to healthcare in urban and rural communities.",
        "exampleKo": "그 연구는 도시와 농촌 지역의 의료 서비스 접근성을 비교한다.",
        "exampleReviewed": true
      }
    ]
  },
  "widespread": {
    "meaning": "널리 퍼진, 광범위한 (형용사; 한정·서술 가능; widespread among/in/across A)",
    "example": "There is widespread concern about the loss of biodiversity.",
    "exampleKo": "생물 다양성 감소에 대한 우려가 널리 퍼져 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "널리 존재하는",
        "example": "The use of mobile payment systems is widespread among younger consumers.",
        "exampleKo": "모바일 결제 시스템 사용은 젊은 소비자들 사이에서 널리 보급되어 있다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit62High, item.word)) return;
    const p = audit62High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit63High = {
  "academic": {
    "meaning": "학문적인, 학업의, 대학·연구와 관련된 (형용사; 한정·서술 가능); 순전히 이론적인, 실질적 영향이 없는; 대학 연구자·교원 (명사)",
    "example": "The university encourages students to maintain high standards of academic integrity.",
    "exampleKo": "대학은 학생들에게 높은 수준의 학문적 정직성을 유지하도록 장려한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실질적 영향이 없는, 이론상의",
        "example": "The question became largely academic once the project was canceled.",
        "exampleKo": "프로젝트가 취소되자 그 문제는 실질적인 의미를 거의 잃었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "대학 연구자 (명사)",
        "example": "Several academics contributed to the report on education policy.",
        "exampleKo": "여러 대학 연구자가 교육 정책 보고서 작성에 참여했다.",
        "exampleReviewed": true
      }
    ]
  },
  "adaptive": {
    "meaning": "적응의, 적응을 돕는, 변화에 맞춰 조정되는 (형용사; adaptive behavior/system); adaptable은 적응할 능력이 있는",
    "example": "The software uses adaptive learning techniques to adjust the difficulty of exercises.",
    "exampleKo": "그 소프트웨어는 적응형 학습 기법으로 연습 문제의 난도를 조절한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생물의 적응에 도움이 되는",
        "example": "Thick fur can be an adaptive trait in cold environments.",
        "exampleKo": "두꺼운 털은 추운 환경에서 적응에 도움이 되는 형질일 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "analogous": {
    "meaning": "유사한, 대응 관계에 있는 (형용사; analogous to A; 한정·서술 가능); identical과 달리 동일함을 뜻하지 않음",
    "example": "The role of the heart in the circulatory system is analogous to that of a pump.",
    "exampleKo": "순환계에서 심장의 역할은 펌프의 역할과 유사하다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생물학: 기능은 유사하지만 진화적 기원이 다른",
        "example": "Bird wings and insect wings are analogous structures that evolved independently.",
        "exampleKo": "새의 날개와 곤충의 날개는 독립적으로 진화한 상사 구조이다.",
        "exampleReviewed": true
      }
    ]
  },
  "analytical": {
    "meaning": "분석적인, 분석에 관한 (형용사; analytical skills/method); analytic도 분석적인 뜻으로 쓰임",
    "example": "Analytical skills help students evaluate arguments rather than simply memorize facts.",
    "exampleKo": "분석 능력은 학생들이 사실을 단순히 암기하기보다 논증을 평가하도록 돕는다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "분석 방법의",
        "example": "The researchers used analytical techniques to identify the substances in the sample.",
        "exampleKo": "연구자들은 분석 기법을 이용해 표본에 포함된 물질을 확인했다.",
        "exampleReviewed": true
      }
    ]
  },
  "anomalous": {
    "meaning": "정상적·예상된 양상에서 벗어난, 이례적인 (형용사; 한정·서술 가능); 반드시 잘못되었다는 뜻은 아님",
    "example": "The team investigated an anomalous reading before excluding it from the dataset.",
    "exampleKo": "연구팀은 이례적인 측정값을 자료 집합에서 제외하기 전에 조사했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "예상과 다른",
        "example": "The observed pattern was anomalous given the prevailing theory.",
        "exampleKo": "지배적인 이론에 비추어 볼 때 관찰된 양상은 이례적이었다.",
        "exampleReviewed": true
      }
    ]
  },
  "applicable": {
    "meaning": "적용할 수 있는, 해당되는 (형용사; applicable to A; where applicable); relevant는 관련성, applicable은 실제 적용 가능성에 초점",
    "example": "The findings may not be applicable to populations outside the study.",
    "exampleKo": "그 결과는 연구 대상 밖의 집단에 적용되지 않을 수도 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "해당되는 경우",
        "example": "Applicants should provide supporting documents where applicable.",
        "exampleKo": "신청자는 해당되는 경우 증빙 서류를 제출해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "arbitrary": {
    "meaning": "자의적인, 뚜렷한 근거나 원칙 없이 정해진; 임의의 (형용사; 한정·서술 가능); random은 무작위성에 초점",
    "example": "The cutoff point should be based on evidence rather than an arbitrary decision.",
    "exampleKo": "기준점은 자의적인 결정이 아니라 증거를 바탕으로 정해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "수학: 임의로 택한",
        "example": "Let x be an arbitrary real number greater than zero.",
        "exampleKo": "x를 0보다 큰 임의의 실수라고 하자.",
        "exampleReviewed": true
      }
    ]
  },
  "artificial": {
    "meaning": "인공의, 인위적인; 부자연스러운, 꾸며 낸 (형용사; 한정·서술 가능); synthetic은 합성·제조 방식에 초점",
    "example": "The plants were grown under artificial light to control their exposure.",
    "exampleKo": "식물은 빛에 노출되는 정도를 조절하기 위해 인공 조명 아래에서 재배되었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "부자연스러운",
        "example": "The dialogue sounded artificial because the characters rarely spoke like real people.",
        "exampleKo": "등장인물들의 말투가 실제 사람들과 달라 대화가 부자연스럽게 들렸다.",
        "exampleReviewed": true
      }
    ]
  },
  "authentic": {
    "meaning": "진짜의, 진품인; 진정성 있는, 실제 상황을 충실히 반영하는 (형용사; 한정·서술 가능); genuine과 유사",
    "example": "Experts examined the manuscript to determine whether it was authentic.",
    "exampleKo": "전문가들은 그 원고가 진본인지 확인하기 위해 조사했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실제 상황을 반영하는",
        "example": "Authentic materials such as menus and news articles make language lessons more meaningful.",
        "exampleKo": "메뉴와 뉴스 기사 같은 실제 자료는 언어 수업을 더 의미 있게 만든다.",
        "exampleReviewed": true
      }
    ]
  },
  "autonomous": {
    "meaning": "자율적인, 자치의, 독립적으로 작동하는 (형용사; 한정·서술 가능); autonomous from A도 가능",
    "example": "An autonomous vehicle uses sensors and software to navigate without continuous human control.",
    "exampleKo": "자율주행 차량은 센서와 소프트웨어를 이용해 지속적인 사람의 조작 없이 이동한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "자치권이 있는",
        "example": "The region has an autonomous government with authority over local affairs.",
        "exampleKo": "그 지역에는 지역 사무에 관한 권한을 가진 자치 정부가 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "coherent": {
    "meaning": "논리적으로 연결된, 조리 있는, 일관성 있는 (형용사; 한정·서술 가능); consistent는 모순 없이 일정함에 초점",
    "example": "A coherent argument connects its claims to relevant evidence.",
    "exampleKo": "조리 있는 논증은 주장과 관련 증거를 연결한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전체적으로 통일된",
        "example": "The editor combined the separate sections into a coherent narrative.",
        "exampleKo": "편집자는 별개의 부분들을 하나의 일관된 이야기로 통합했다.",
        "exampleReviewed": true
      }
    ]
  },
  "cognitive": {
    "meaning": "인지의, 지각·기억·사고 등 정신적 정보 처리와 관련된 (형용사; 주로 한정적 cognitive development/bias)",
    "example": "Sleep plays an important role in cognitive functions such as memory and attention.",
    "exampleKo": "수면은 기억과 주의력 같은 인지 기능에 중요한 역할을 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인지적 편향",
        "example": "Confirmation bias is a cognitive bias that can influence how people evaluate evidence.",
        "exampleKo": "확증 편향은 사람들이 증거를 평가하는 방식에 영향을 미칠 수 있는 인지 편향이다.",
        "exampleReviewed": true
      }
    ]
  },
  "compatible": {
    "meaning": "양립할 수 있는, 호환되는, 잘 맞는 (형용사; compatible with A; 한정·서술 가능)",
    "example": "The new software is compatible with several operating systems.",
    "exampleKo": "새 소프트웨어는 여러 운영체제와 호환된다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서로 모순되지 않는",
        "example": "The findings are compatible with more than one theoretical explanation.",
        "exampleKo": "그 연구 결과는 둘 이상의 이론적 설명과 양립할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "comprehensive": {
    "meaning": "포괄적인, 종합적인, 필요한 범위를 폭넓게 포함하는 (형용사; 한정·서술 가능); comprehensible은 이해할 수 있는",
    "example": "The report provides a comprehensive overview of the causes of water pollution.",
    "exampleKo": "그 보고서는 수질 오염 원인을 종합적으로 개괄한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "폭넓고 충분한 범위",
        "example": "The survey was comprehensive in scope but did not cover every individual case.",
        "exampleKo": "그 설문 조사는 범위가 포괄적이었지만 모든 개별 사례를 다루지는 않았다.",
        "exampleReviewed": true
      }
    ]
  },
  "conclusive": {
    "meaning": "결론을 확정할 수 있는, 결정적인 (형용사; 한정·서술 가능); convincing은 설득력 있는, definitive는 최종적·권위 있는",
    "example": "The experiment produced promising results, but the evidence was not conclusive.",
    "exampleKo": "그 실험은 유망한 결과를 냈지만 증거는 결정적이지 않았다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결정적 증거",
        "example": "Further investigation is needed to obtain conclusive evidence of a causal relationship.",
        "exampleKo": "인과관계를 확정할 결정적 증거를 얻으려면 추가 조사가 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "conditional": {
    "meaning": "조건부의, 조건에 달린 (형용사; conditional on/upon A); 조건문·조건법 표현 (명사)",
    "example": "Funding is conditional on the research team receiving ethical approval.",
    "exampleKo": "연구비 지원은 연구팀이 윤리 심사 승인을 받는 것을 조건으로 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조건부 확률",
        "example": "Conditional probability measures the probability of an event given that another event has occurred.",
        "exampleKo": "조건부 확률은 다른 사건이 발생했다는 조건 아래 어떤 사건이 일어날 확률을 측정한다.",
        "exampleReviewed": true
      }
    ]
  },
  "consecutive": {
    "meaning": "중간에 끊기지 않고 연속하는 (형용사; 주로 명사 앞); successive는 차례로 이어지는 뜻, continuous는 중단 없이 계속되는 뜻",
    "example": "The patient recorded her temperature for seven consecutive days.",
    "exampleKo": "환자는 7일 연속 체온을 기록했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연속된 수",
        "example": "The sum of three consecutive integers is divisible by three.",
        "exampleKo": "연속된 세 정수의 합은 3으로 나누어떨어진다.",
        "exampleReviewed": true
      }
    ]
  },
  "consistent": {
    "meaning": "일관된, 변함없는; ~와 부합하는 (형용사; consistent with A / consistent in doing)",
    "example": "The results were consistent with the predictions of the model.",
    "exampleKo": "그 결과는 모형의 예측과 일치했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꾸준한",
        "example": "Students who are consistent in their study habits often make steady progress.",
        "exampleKo": "학습 습관을 꾸준히 유지하는 학생들은 흔히 지속적인 발전을 보인다.",
        "exampleReviewed": true
      }
    ]
  },
  "contemporary": {
    "meaning": "현대의, 동시대의 (형용사; contemporary with A); 동시대 사람 (가산명사)",
    "example": "Contemporary research examines how digital media influence social interaction.",
    "exampleKo": "현대 연구는 디지털 매체가 사회적 상호작용에 미치는 영향을 살펴본다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~와 같은 시대의",
        "example": "The two manuscripts are believed to be contemporary with each other.",
        "exampleKo": "두 원고는 같은 시대에 작성된 것으로 여겨진다.",
        "exampleReviewed": true
      },
      {
        "meaning": "동시대 사람 (명사)",
        "example": "The scientist exchanged letters with several of her contemporaries.",
        "exampleKo": "그 과학자는 동시대 사람 몇 명과 편지를 주고받았다.",
        "exampleReviewed": true
      }
    ]
  },
  "conventional": {
    "meaning": "관습적인, 통상적인, 기존 방식의 (형용사; 한정·서술 가능); traditional은 전통의 계승을 강조할 수 있음",
    "example": "The new technique uses less energy than conventional manufacturing methods.",
    "exampleKo": "그 새로운 기법은 기존 제조 방식보다 에너지를 덜 사용한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통념",
        "example": "The findings challenge conventional assumptions about learning and memory.",
        "exampleKo": "그 연구 결과는 학습과 기억에 관한 통상적인 가정에 이의를 제기한다.",
        "exampleReviewed": true
      }
    ]
  },
  "corresponding": {
    "meaning": "상응하는, 해당하는, 대응하는 (형용사; corresponding to A; 명사 앞 또는 뒤에서 수식)",
    "example": "Match each graph with its corresponding equation.",
    "exampleKo": "각 그래프를 그에 대응하는 방정식과 연결하세요.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 대응하는",
        "example": "The table lists the values corresponding to each experimental condition.",
        "exampleKo": "표는 각 실험 조건에 해당하는 값을 열거한다.",
        "exampleReviewed": true
      }
    ]
  },
  "credible": {
    "meaning": "믿을 만한, 신빙성 있는 (형용사; 한정·서술 가능); credulous는 쉽게 믿는, reliable은 지속적 신뢰성에 초점",
    "example": "A credible source should provide evidence that readers can independently check.",
    "exampleKo": "신빙성 있는 출처는 독자가 독립적으로 확인할 수 있는 증거를 제공해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "믿을 만한 설명",
        "example": "The researchers could not find a credible explanation for the discrepancy.",
        "exampleKo": "연구자들은 그 불일치에 대한 신빙성 있는 설명을 찾지 못했다.",
        "exampleReviewed": true
      }
    ]
  },
  "critical": {
    "meaning": "비판적인; 매우 중요한, 결정적인; 위중한 (형용사; critical of A / critical to/for A); 비판적 사고는 근거를 평가하는 사고",
    "example": "Critical thinking involves evaluating the quality of evidence before accepting a claim.",
    "exampleKo": "비판적 사고는 주장을 받아들이기 전에 증거의 질을 평가하는 것을 포함한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 비판적인",
        "example": "Several reviewers were critical of the study's sampling method.",
        "exampleKo": "여러 심사위원이 연구의 표본 추출 방법에 비판적이었다.",
        "exampleReviewed": true
      },
      {
        "meaning": "~에 매우 중요한",
        "example": "Access to clean water is critical to public health.",
        "exampleKo": "깨끗한 물을 이용할 수 있는 것은 공중 보건에 매우 중요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "cumulative": {
    "meaning": "누적되는, 누적된, 축적에 의한 (형용사; cumulative effect/total; 한정·서술 가능)",
    "example": "The cumulative effects of small daily choices can be substantial.",
    "exampleKo": "매일의 작은 선택들이 누적된 효과는 상당할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "누적 합계",
        "example": "The graph shows the cumulative number of participants enrolled in the study.",
        "exampleKo": "그래프는 연구에 등록한 참가자의 누적 인원수를 보여 준다.",
        "exampleReviewed": true
      }
    ]
  },
  "deductive": {
    "meaning": "연역적인, 전제에서 논리적으로 필연적인 결론을 도출하는 (형용사; deductive reasoning); 타당한 연역에서는 참인 전제가 거짓 결론을 허용하지 않음",
    "example": "In deductive reasoning, a valid argument guarantees the conclusion if its premises are true.",
    "exampleKo": "연역적 추론에서 타당한 논증은 전제가 참일 경우 결론의 참을 보장한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연역적 논증",
        "example": "The proof is deductive because its conclusion follows logically from the stated premises.",
        "exampleKo": "그 증명은 결론이 명시된 전제에서 논리적으로 따라 나오므로 연역적이다.",
        "exampleReviewed": true
      }
    ]
  },
  "definitive": {
    "meaning": "최종적인, 결정적인, 가장 권위 있는 (형용사; 한정·서술 가능); definite는 명확한·확실한, conclusive는 결론을 확정하는",
    "example": "The study offers useful insights but does not provide a definitive answer.",
    "exampleKo": "그 연구는 유용한 통찰을 제공하지만 확정적인 답을 제시하지는 않는다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "권위 있는",
        "example": "The book became a definitive reference on the history of the region.",
        "exampleKo": "그 책은 지역 역사에 관한 권위 있는 참고 문헌이 되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "descriptive": {
    "meaning": "묘사하는, 서술적인, 기술(記述)의 (형용사; descriptive of A); technical의 기술(技術)과 구별; prescriptive는 규범을 제시하는",
    "example": "Descriptive statistics summarize the main features of a dataset.",
    "exampleKo": "기술 통계는 자료 집합의 주요 특징을 요약한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실제 사용을 기술하는",
        "example": "A descriptive grammar explains how people use a language rather than prescribing how they should use it.",
        "exampleKo": "기술 문법은 사람들이 언어를 어떻게 사용해야 하는지 규정하기보다 실제로 어떻게 사용하는지 설명한다.",
        "exampleReviewed": true
      }
    ]
  },
  "deterministic": {
    "meaning": "결정론적인, 주어진 초기 조건과 규칙에 따라 결과가 정해지는 (형용사; deterministic model); 반드시 쉽게 예측 가능하다는 뜻은 아님",
    "example": "A deterministic model produces the same output whenever it receives the same input under the same conditions.",
    "exampleKo": "결정론적 모형은 같은 조건에서 같은 입력을 받으면 같은 출력을 낸다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "결정론과 예측 가능성의 차이",
        "example": "A deterministic system can be difficult to predict when it is highly sensitive to initial conditions.",
        "exampleKo": "결정론적 시스템도 초기 조건에 매우 민감하면 예측하기 어려울 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "differential": {
    "meaning": "차등적인, 서로 다른 정도로 나타나는; 미분의 (형용사; 주로 한정적); 차이·격차, 미분량 (명사)",
    "example": "The policy had differential effects on households at different income levels.",
    "exampleKo": "그 정책은 소득 수준이 다른 가구들에 서로 다른 영향을 미쳤다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "미분의",
        "example": "A differential equation describes a relationship involving a function and its derivatives.",
        "exampleKo": "미분방정식은 함수와 그 도함수가 포함된 관계를 나타낸다.",
        "exampleReviewed": true
      }
    ]
  },
  "discrete": {
    "meaning": "별개의, 서로 분리된, 이산적인 (형용사; 한정·서술 가능); discreet는 신중한·분별 있는; continuous와 대비",
    "example": "The number of students in a class is a discrete variable.",
    "exampleKo": "한 학급의 학생 수는 이산 변수이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "서로 분리된 단위",
        "example": "The process consists of three discrete stages.",
        "exampleKo": "그 과정은 서로 구분되는 세 단계로 이루어진다.",
        "exampleReviewed": true
      }
    ]
  },
  "empirical": {
    "meaning": "관찰·실험·경험적 자료에 근거한, 실증적인 (형용사; empirical evidence/data); theoretical과 대비되지만 양립 가능",
    "example": "The hypothesis must be evaluated against empirical evidence.",
    "exampleKo": "그 가설은 관찰·실험에 근거한 증거와 대조해 평가해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실증 연구",
        "example": "Empirical research can help refine a theoretical model.",
        "exampleKo": "실증 연구는 이론적 모형을 개선하는 데 도움이 될 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "equivalent": {
    "meaning": "가치·기능·의미 등이 동등한, 등가의 (형용사; equivalent to A); 동등한 것 (명사); identical과 달리 모든 속성이 같을 필요는 없음",
    "example": "One kilometer is equivalent to one thousand meters.",
    "exampleKo": "1킬로미터는 1,000미터와 같다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "동등한 표현 (명사)",
        "example": "There is no exact English equivalent for some expressions in Korean.",
        "exampleKo": "일부 한국어 표현에는 정확히 대응하는 영어 표현이 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "explicit": {
    "meaning": "명시적인, 분명하게 표현된 (형용사; explicit about A); 노골적인; implicit와 대비",
    "example": "The instructions were explicit about how the data should be stored.",
    "exampleKo": "지침에는 자료를 어떻게 저장해야 하는지 명확하게 명시되어 있었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "명시된 가정",
        "example": "Every assumption used in the analysis should be made explicit.",
        "exampleKo": "분석에 사용된 모든 가정은 명시해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "factual": {
    "meaning": "사실에 근거한, 사실상의 (형용사; 한정·서술 가능); 실제 사실과 일치하는지 확인할 수 있는 내용에 사용",
    "example": "The article distinguishes factual claims from personal opinions.",
    "exampleKo": "그 기사는 사실에 관한 주장과 개인적인 의견을 구분한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사실관계상의",
        "example": "The editor corrected several factual errors in the manuscript.",
        "exampleKo": "편집자는 원고의 사실관계 오류 몇 가지를 수정했다.",
        "exampleReviewed": true
      }
    ]
  },
  "feasible": {
    "meaning": "실현 가능한, 실제로 실행할 수 있는 (형용사; feasible to do; technically/economically feasible); possible보다 현실적 실행 가능성에 초점",
    "example": "The proposal is technically feasible but would require substantial funding.",
    "exampleKo": "그 제안은 기술적으로 실행 가능하지만 상당한 자금이 필요할 것이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~하는 것이 현실적으로 가능하다",
        "example": "It may not be feasible to interview every member of the population.",
        "exampleKo": "모집단의 모든 구성원을 인터뷰하는 것은 현실적으로 어려울 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "generalized": {
    "meaning": "일반화된, 광범위한, 특정 대상에 국한되지 않는 (형용사; 주로 한정적); generalized model/anxiety",
    "example": "The generalized model can be applied to several related situations.",
    "exampleKo": "일반화된 모형은 여러 관련 상황에 적용할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "광범위한",
        "example": "The patient reported generalized pain rather than pain in a single area.",
        "exampleKo": "환자는 특정 부위가 아닌 전반적인 통증을 호소했다.",
        "exampleReviewed": true
      }
    ]
  },
  "hypothetical": {
    "meaning": "가설상의, 가정적인, 실제 사실로 확정되지 않은 (형용사; 한정·서술 가능)",
    "example": "The students considered a hypothetical situation in which resources were unlimited.",
    "exampleKo": "학생들은 자원이 무제한이라는 가상의 상황을 고려했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "가정적인 질문",
        "example": "The question is hypothetical, so no actual incident needs to have occurred.",
        "exampleKo": "그 질문은 가정적이므로 실제 사건이 일어났을 필요는 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "implicit": {
    "meaning": "암묵적인, 명시되지 않았지만 내포된 (형용사; implicit in A); 절대적인, 전적인 (implicit trust); explicit와 대비",
    "example": "Several assumptions are implicit in the author's argument.",
    "exampleKo": "저자의 논증에는 여러 가정이 암묵적으로 내포되어 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "전적인 신뢰",
        "example": "The team placed implicit trust in its leader.",
        "exampleKo": "팀은 지도자에게 전적인 신뢰를 두었다.",
        "exampleReviewed": true
      }
    ]
  },
  "incompatible": {
    "meaning": "양립할 수 없는, 호환되지 않는 (형용사; incompatible with A; 한정·서술 가능)",
    "example": "The two explanations are incompatible with each other under the stated assumptions.",
    "exampleKo": "명시된 가정 아래에서는 두 설명이 서로 양립할 수 없다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "호환되지 않는",
        "example": "The device is incompatible with older versions of the software.",
        "exampleKo": "그 장치는 이전 버전의 소프트웨어와 호환되지 않는다.",
        "exampleReviewed": true
      }
    ]
  },
  "inductive": {
    "meaning": "귀납적인, 개별 관찰로부터 일반적 결론을 추론하는 (형용사; inductive reasoning); 결론은 전제에 의해 뒷받침되지만 일반적으로 필연적으로 보장되지는 않음",
    "example": "Inductive reasoning uses observed patterns to support broader generalizations.",
    "exampleKo": "귀납적 추론은 관찰된 규칙성을 이용해 더 일반적인 결론을 뒷받침한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "귀납적 논증의 한계",
        "example": "An inductive argument can be strong even though new evidence might overturn its conclusion.",
        "exampleKo": "새 증거가 결론을 뒤집을 가능성이 있더라도 귀납적 논증은 강력할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "inherent": {
    "meaning": "본래 내재하는, 고유하게 따르는 (형용사; inherent in A); intrinsic과 유사",
    "example": "Uncertainty is inherent in many forms of scientific measurement.",
    "exampleKo": "불확실성은 여러 형태의 과학적 측정에 본래 내재한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "내재적 위험",
        "example": "The researchers discussed the inherent risks of relying on self-reported data.",
        "exampleKo": "연구자들은 자기 보고 자료에 의존할 때 본래 따르는 위험을 논의했다.",
        "exampleReviewed": true
      }
    ]
  },
  "innovative": {
    "meaning": "혁신적인, 새로운 아이디어나 방식을 도입하는 (형용사; 한정·서술 가능); inventive는 창의적 발명 능력에 초점",
    "example": "The team developed an innovative method for recycling industrial waste.",
    "exampleKo": "연구팀은 산업 폐기물을 재활용하는 혁신적인 방법을 개발했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "혁신적인 접근",
        "example": "The approach is innovative because it combines techniques from previously separate fields.",
        "exampleKo": "그 접근법은 기존에 별개였던 분야의 기법들을 결합한다는 점에서 혁신적이다.",
        "exampleReviewed": true
      }
    ]
  },
  "integral": {
    "meaning": "필수적인, 전체를 이루는 중요한 구성 부분인 (형용사; integral to A / an integral part of A); 적분 (명사, 수학)",
    "example": "Peer review is an integral part of academic publishing.",
    "exampleKo": "동료 심사는 학술 출판의 필수적인 구성 요소이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에 필수적인",
        "example": "Clear communication is integral to effective teamwork.",
        "exampleKo": "명확한 의사소통은 효과적인 팀워크에 필수적이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "적분 (명사)",
        "example": "The definite integral of a nonnegative function gives the area under its graph over an interval.",
        "exampleKo": "음이 아닌 함수의 정적분은 주어진 구간에서 그래프 아래의 넓이를 나타낸다.",
        "exampleReviewed": true
      }
    ]
  },
  "intellectual": {
    "meaning": "지적인, 지성·사고 활동에 관한 (형용사; 주로 한정적); 지식인 (가산명사); intelligent는 지능이 높은",
    "example": "The course aims to promote intellectual curiosity and independent thinking.",
    "exampleKo": "그 강좌는 지적 호기심과 독립적 사고를 기르는 것을 목표로 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지식인 (명사)",
        "example": "Several intellectuals took part in the public debate.",
        "exampleKo": "여러 지식인이 공개 토론에 참여했다.",
        "exampleReviewed": true
      }
    ]
  },
  "interpretive": {
    "meaning": "해석적인, 의미를 해석하는 데 관한 (형용사; 주로 한정적; interpretative도 쓰임)",
    "example": "The study adopts an interpretive approach to understanding participants' experiences.",
    "exampleKo": "그 연구는 참가자들의 경험을 이해하기 위해 해석적 접근법을 채택한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "해석상의 차이",
        "example": "Different interpretive frameworks can lead to different readings of the same text.",
        "exampleKo": "서로 다른 해석의 틀은 같은 글에 대해 서로 다른 해석을 낳을 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "intrinsic": {
    "meaning": "본질적인, 대상 자체에 내재된 (형용사; intrinsic to A); extrinsic은 외부에서 비롯된",
    "example": "The intrinsic properties of a material help determine how it behaves under pressure.",
    "exampleKo": "소재의 본질적인 특성은 압력을 받을 때 어떻게 반응할지 결정하는 데 영향을 준다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "내재적 동기",
        "example": "Intrinsic motivation arises from interest in or enjoyment of the activity itself.",
        "exampleKo": "내재적 동기는 활동 자체에 대한 흥미나 즐거움에서 비롯된다.",
        "exampleReviewed": true
      }
    ]
  },
  "logical": {
    "meaning": "논리적인, 논리에 맞는; 합리적으로 예상되는 (형용사; 한정·서술 가능; logical consequence)",
    "example": "The conclusion does not follow from the premises, so the argument contains a logical error.",
    "exampleKo": "결론이 전제로부터 도출되지 않으므로 그 논증에는 논리적 오류가 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "합리적인 다음 단계",
        "example": "Given the available evidence, repeating the experiment is a logical next step.",
        "exampleKo": "현재 확보된 증거를 고려하면 실험을 반복하는 것이 합리적인 다음 단계이다.",
        "exampleReviewed": true
      }
    ]
  },
  "methodical": {
    "meaning": "체계적인, 순서와 절차에 따라 꼼꼼히 진행하는 (형용사; 한정·서술 가능); methodological은 연구 방법론에 관한",
    "example": "A methodical approach helped the technician identify the source of the error.",
    "exampleKo": "체계적인 접근 방식 덕분에 기술자는 오류의 원인을 찾아낼 수 있었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "꼼꼼하고 질서 정연한",
        "example": "She was methodical in recording each observation.",
        "exampleKo": "그녀는 각각의 관찰 결과를 꼼꼼하고 체계적으로 기록했다.",
        "exampleReviewed": true
      }
    ]
  },
  "methodological": {
    "meaning": "방법론적인, 연구·분석 방법의 설계와 평가에 관한 (형용사; 주로 한정적); methodical은 질서 정연한",
    "example": "The reviewers identified several methodological weaknesses in the study.",
    "exampleKo": "심사위원들은 연구에서 몇 가지 방법론적 약점을 지적했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "방법론적 차이",
        "example": "Methodological differences may explain why the two studies reached different conclusions.",
        "exampleKo": "방법론적 차이는 두 연구가 서로 다른 결론에 도달한 이유를 설명할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "objective": {
    "meaning": "객관적인, 개인적 감정이나 편견에 치우치지 않는 (형용사; 한정·서술 가능); 목표 (가산명사); subjective와 대비",
    "example": "The researchers used predefined criteria to make the assessment as objective as possible.",
    "exampleKo": "연구자들은 평가를 최대한 객관적으로 수행하기 위해 사전에 정한 기준을 사용했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "목표 (명사)",
        "example": "The main objective of the project is to reduce water consumption.",
        "exampleKo": "그 프로젝트의 주된 목표는 물 소비를 줄이는 것이다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit63High, item.word)) return;
    const p = audit63High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  const audit64High = {
  "observational": {
    "meaning": "관찰의, 관찰에 근거한 (형용사; 주로 한정적); observational study는 연구자가 노출·처치를 배정하지 않고 관찰하는 연구",
    "example": "The researchers conducted an observational study of children's reading habits.",
    "exampleKo": "연구자들은 아동의 독서 습관에 관한 관찰 연구를 수행했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "관찰 연구와 인과 추론",
        "example": "An observational study can identify associations, but causal conclusions require additional assumptions and evidence.",
        "exampleKo": "관찰 연구는 관련성을 확인할 수 있지만 인과적 결론에는 추가 가정과 증거가 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "operational": {
    "meaning": "운영상의, 작동 중인·사용 가능한 (형용사; 한정·서술 가능); 연구에서 operational definition은 측정·관찰 절차로 정한 조작적 정의",
    "example": "The new monitoring system will be fully operational by the end of the month.",
    "exampleKo": "새 관측 시스템은 이달 말까지 완전히 가동될 예정이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "조작적 정의",
        "example": "The researchers used an operational definition of academic achievement based on test scores.",
        "exampleKo": "연구자들은 시험 점수를 기준으로 학업 성취도의 조작적 정의를 사용했다.",
        "exampleReviewed": true
      }
    ]
  },
  "original": {
    "meaning": "원래의, 최초의; 독창적인 (형용사; 한정·서술 가능); 원본·원작 (가산명사)",
    "example": "The revised model retains the main assumptions of the original theory.",
    "exampleKo": "수정된 모형은 원래 이론의 주요 가정을 유지한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독창적인",
        "example": "Her essay presents an original interpretation of the novel.",
        "exampleKo": "그녀의 글은 소설에 대한 독창적인 해석을 제시한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "원본 (명사)",
        "example": "The museum displays a copy while the original is being restored.",
        "exampleKo": "박물관은 원본이 복원되는 동안 복제품을 전시한다.",
        "exampleReviewed": true
      }
    ]
  },
  "paradoxical": {
    "meaning": "역설적인, 겉보기에는 모순되거나 상식에 어긋나는 (형용사; 한정·서술 가능); contradictory는 실제로 양립하지 않는 진술 등에 사용",
    "example": "It may seem paradoxical that taking a short break can improve productivity.",
    "exampleKo": "짧게 휴식을 취하면 생산성이 높아질 수 있다는 점은 역설적으로 보일 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "겉보기와 다른 결과",
        "example": "The study produced a paradoxical finding: adding more choices sometimes reduced satisfaction.",
        "exampleKo": "그 연구는 선택지를 늘리면 때로 만족도가 낮아진다는 역설적인 결과를 내놓았다.",
        "exampleReviewed": true
      }
    ]
  },
  "parallel": {
    "meaning": "평행한; 병행하는, 유사한 (형용사; parallel to/with A); 유사점·평행선 (명사), ~와 유사하다 (동사)",
    "example": "In Euclidean geometry, two distinct parallel lines in the same plane never intersect.",
    "exampleKo": "유클리드 기하학에서 같은 평면에 있는 서로 다른 두 평행선은 만나지 않는다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "병행하는",
        "example": "The two teams conducted parallel experiments using different samples.",
        "exampleKo": "두 연구팀은 서로 다른 표본으로 실험을 병행했다.",
        "exampleReviewed": true
      },
      {
        "meaning": "유사점 (명사)",
        "example": "The author draws a parallel between the two historical events.",
        "exampleKo": "저자는 두 역사적 사건의 유사점을 제시한다.",
        "exampleReviewed": true
      }
    ]
  },
  "perceptual": {
    "meaning": "지각의, 감각 정보를 해석하는 과정과 관련된 (형용사; 주로 한정적); cognitive는 기억·추론 등 더 넓은 인지 과정에도 사용",
    "example": "The experiment examined perceptual differences in the way people recognize faces.",
    "exampleKo": "그 실험은 사람들이 얼굴을 인식하는 방식의 지각적 차이를 조사했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "지각적 착각",
        "example": "The illustration demonstrates how perceptual illusions can arise from surrounding visual cues.",
        "exampleKo": "그 그림은 주변 시각 단서에서 지각적 착각이 어떻게 생길 수 있는지 보여 준다.",
        "exampleReviewed": true
      }
    ]
  },
  "plausible": {
    "meaning": "그럴듯한, 이치에 맞아 사실일 수 있는 (형용사; 한정·서술 가능; plausible explanation); probable는 실제로 일어날 가능성이 높다는 판단에 초점",
    "example": "The researchers proposed a plausible explanation for the unexpected results.",
    "exampleKo": "연구자들은 예상 밖의 결과에 대해 그럴듯한 설명을 제시했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "그럴듯함과 입증의 차이",
        "example": "Although the hypothesis is plausible, it has not yet been tested.",
        "exampleKo": "그 가설은 그럴듯하지만 아직 검증되지 않았다.",
        "exampleReviewed": true
      }
    ]
  },
  "precise": {
    "meaning": "정확히 명시된, 정밀한, 세밀한 (형용사; 한정·서술 가능); 측정에서 precision은 반복 측정값 사이의 일치 정도, accuracy는 실제 값과의 근접성",
    "example": "The instructions give precise measurements for each ingredient.",
    "exampleKo": "설명서는 각 재료의 양을 정확히 명시한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "측정의 정밀도",
        "example": "The measurements were precise but inaccurate because the scale was poorly calibrated.",
        "exampleKo": "저울이 잘못 보정되어 측정값들은 정밀했지만 정확하지 않았다.",
        "exampleReviewed": true
      }
    ]
  },
  "predictable": {
    "meaning": "예측할 수 있는, 예상대로인; 뻔한 (형용사; 한정·서술 가능); predictable은 반드시 바람직하다는 뜻은 아님",
    "example": "The seasonal changes in daylight are relatively predictable.",
    "exampleKo": "계절에 따른 일조 시간의 변화는 비교적 예측할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "뻔한",
        "example": "The film was enjoyable, although its ending was rather predictable.",
        "exampleKo": "그 영화는 결말이 다소 뻔했지만 재미있었다.",
        "exampleReviewed": true
      }
    ]
  },
  "preliminary": {
    "meaning": "예비의, 사전의, 본격적인 단계에 앞서는 (형용사; 주로 명사 앞이나 서술적도 가능); 예비 단계·예선 (명사)",
    "example": "Preliminary findings suggest that the new teaching method may improve reading skills.",
    "exampleKo": "예비 연구 결과는 새 교수법이 독해력을 향상시킬 가능성을 시사한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "아직 확정되지 않은",
        "example": "These results are preliminary and should not be treated as final.",
        "exampleKo": "이 결과는 예비 결과이므로 최종 결과로 취급해서는 안 된다.",
        "exampleReviewed": true
      }
    ]
  },
  "probable": {
    "meaning": "일어날 가능성이 높은, 개연성이 있는 (형용사; a probable cause / It is probable that); 사람 주어에는 보통 likely to do가 자연스러움",
    "example": "The investigators identified overheating as the probable cause of the failure.",
    "exampleKo": "조사관들은 과열을 고장의 유력한 원인으로 지목했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~일 가능성이 높다",
        "example": "It is probable that the actual cost will exceed the initial estimate.",
        "exampleKo": "실제 비용이 최초 추정치를 초과할 가능성이 높다.",
        "exampleReviewed": true
      }
    ]
  },
  "procedural": {
    "meaning": "절차상의, 절차와 관련된 (형용사; 주로 한정적); procedural knowledge는 방법을 아는 지식",
    "example": "The committee identified several procedural errors in the review process.",
    "exampleKo": "위원회는 심사 과정에서 여러 절차상 오류를 발견했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "절차적 지식",
        "example": "Learning to ride a bicycle involves acquiring procedural knowledge.",
        "exampleKo": "자전거 타기를 배우는 데에는 절차적 지식의 습득이 포함된다.",
        "exampleReviewed": true
      }
    ]
  },
  "qualitative": {
    "meaning": "질적인, 질적 특성·의미를 다루는 (형용사; qualitative research/data); quantitative와 대비되나 질적 연구도 수치 자료를 보조적으로 활용할 수 있음",
    "example": "The researchers used qualitative interviews to explore patients' experiences.",
    "exampleKo": "연구자들은 환자의 경험을 탐색하기 위해 질적 면접을 활용했다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "질적 차이",
        "example": "The reform produced a qualitative change in the way services were delivered.",
        "exampleKo": "그 개혁은 서비스 제공 방식에 질적인 변화를 가져왔다.",
        "exampleReviewed": true
      }
    ]
  },
  "quantitative": {
    "meaning": "양적인, 정량적인, 수량으로 측정·분석하는 (형용사; quantitative data/analysis); qualitative와 대비",
    "example": "The report combines quantitative data on employment with interviews about working conditions.",
    "exampleKo": "그 보고서는 고용에 관한 정량적 자료와 근무 조건에 관한 면접 내용을 결합한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "정량 분석",
        "example": "Quantitative analysis can reveal patterns in large numerical datasets.",
        "exampleKo": "정량 분석은 대규모 수치 자료에 나타나는 규칙성을 밝혀낼 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "rational": {
    "meaning": "합리적인, 이성적인 (형용사; 한정·서술 가능); 수학에서 rational number는 정수의 비로 나타낼 수 있는 수",
    "example": "A rational decision takes relevant evidence and potential costs into account.",
    "exampleKo": "합리적인 결정은 관련 증거와 잠재적 비용을 고려한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "유리수",
        "example": "Every rational number can be expressed as a ratio of two integers with a nonzero denominator.",
        "exampleKo": "모든 유리수는 분모가 0이 아닌 두 정수의 비로 나타낼 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "recurrent": {
    "meaning": "반복되는, 재발하는 (형용사; 주로 명사 앞이나 서술적도 가능); recurring과 유사, continuous는 중단 없이 지속되는",
    "example": "Recurrent power outages disrupted the laboratory's work.",
    "exampleKo": "반복되는 정전으로 실험실의 업무에 차질이 생겼다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "재발하는",
        "example": "The patient sought medical advice for recurrent headaches.",
        "exampleKo": "환자는 반복되는 두통 때문에 의료 상담을 받았다.",
        "exampleReviewed": true
      }
    ]
  },
  "representative": {
    "meaning": "대표적인, 전형적인, 전체 특성을 잘 반영하는 (형용사; representative of A); 대표자 (가산명사)",
    "example": "The sample should be representative of the population the researchers wish to study.",
    "exampleKo": "표본은 연구자들이 조사하려는 모집단의 특성을 잘 반영해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "대표자 (명사)",
        "example": "Each department sent a representative to the meeting.",
        "exampleKo": "각 부서는 회의에 대표자 한 명을 보냈다.",
        "exampleReviewed": true
      }
    ]
  },
  "reproducible": {
    "meaning": "재현할 수 있는, 다시 만들어 낼 수 있는 (형용사; 한정·서술 가능); 연구 분야별 용어 차이가 있으나 계산 연구에서는 동일 자료·방법으로 결과를 재현하는 뜻에 자주 사용",
    "example": "The analysis is reproducible because the authors provide the original data and code.",
    "exampleKo": "저자들이 원자료와 코드를 제공하므로 그 분석을 재현할 수 있다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "재현성과 독립 반복 연구",
        "example": "A reproducible analysis does not by itself show that a new study with independent data will replicate the finding.",
        "exampleKo": "재현 가능한 분석이라고 해서 독립적인 새 자료로 수행한 연구에서도 같은 결과가 확인된다는 뜻은 아니다.",
        "exampleReviewed": true
      }
    ]
  },
  "rigorous": {
    "meaning": "엄밀한, 철저한, 엄격한 (형용사; 한정·서술 가능); vigorous는 활발한·힘찬",
    "example": "The conclusions are based on a rigorous evaluation of the available evidence.",
    "exampleKo": "그 결론은 확보된 증거에 대한 엄밀한 평가에 근거한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "엄밀한 검증",
        "example": "The proposed method must undergo rigorous testing before it is widely adopted.",
        "exampleKo": "제안된 방법은 널리 채택되기 전에 철저한 검증을 거쳐야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "scientific": {
    "meaning": "과학의, 과학적인, 과학적 방법에 근거한 (형용사; 한정·서술 가능)",
    "example": "Scientific explanations should be evaluated against relevant evidence.",
    "exampleKo": "과학적 설명은 관련 증거에 비추어 평가해야 한다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "과학적 방법",
        "example": "Scientific research requires transparent methods and careful interpretation of results.",
        "exampleKo": "과학 연구에는 투명한 방법과 신중한 결과 해석이 필요하다.",
        "exampleReviewed": true
      }
    ]
  },
  "statistical": {
    "meaning": "통계의, 통계적인 (형용사; 주로 한정적); statistical significance는 효과 크기나 실질적 중요성과 구별",
    "example": "The statistical analysis controlled for age and location before comparing the survey results.",
    "exampleKo": "통계 분석에서는 설문 결과를 비교하기 전에 나이와 지역의 영향을 통제했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "통계적으로 유의한 결과",
        "example": "Statistical significance does not necessarily imply practical importance.",
        "exampleKo": "통계적 유의성이 반드시 실질적 중요성을 뜻하는 것은 아니다.",
        "exampleReviewed": true
      }
    ]
  },
  "structural": {
    "meaning": "구조의, 구조적인 (형용사; 주로 한정적); 물리적 구조뿐 아니라 사회·경제 체계의 구조에도 사용",
    "example": "Inspectors found structural damage in the bridge supports after the heavy storm.",
    "exampleKo": "점검관들은 큰 폭풍이 지나간 뒤 다리 지지대에서 구조적 손상을 발견했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "사회 구조에 관련된",
        "example": "The report examines structural barriers to equal access to education.",
        "exampleKo": "그 보고서는 교육에 대한 평등한 접근을 가로막는 구조적 장벽을 살펴본다.",
        "exampleReviewed": true
      }
    ]
  },
  "subjective": {
    "meaning": "주관적인, 개인의 경험·판단에 의존하는 (형용사; 한정·서술 가능); objective와 대비; 주관적이라고 반드시 틀린 것은 아님",
    "example": "The evaluation of artistic merit is partly subjective because reviewers may value different qualities.",
    "exampleKo": "예술적 가치에 대한 평가는 심사위원들이 서로 다른 특성을 중시할 수 있으므로 부분적으로 주관적이다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "주관적 경험",
        "example": "Pain intensity is often assessed using patients' subjective reports.",
        "exampleKo": "통증의 강도는 흔히 환자의 주관적 보고를 이용해 평가한다.",
        "exampleReviewed": true
      }
    ]
  },
  "subsequent": {
    "meaning": "후속의, 그 뒤에 일어나는 (형용사; 주로 명사 앞; subsequent to A는 A 이후의); consequent는 결과로 생기는",
    "example": "Subsequent tests confirmed that the new filter removed more particles from the water.",
    "exampleKo": "후속 검사에서 새 필터가 물속의 입자를 더 많이 제거한다는 사실이 확인되었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~이후의",
        "example": "Events subsequent to the initial survey were recorded separately.",
        "exampleKo": "최초 설문 조사 이후에 발생한 사건은 별도로 기록되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "substantial": {
    "meaning": "상당한, 규모·정도가 큰; 실질적인, 견고한 (형용사; 한정·서술 가능); substantive는 내용·본질에 관한",
    "example": "The charity received substantial donations, allowing it to reopen the neighborhood clinic.",
    "exampleKo": "그 자선 단체는 상당한 기부금을 받아 동네 진료소를 다시 열 수 있었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "실질적인, 의미 있는",
        "example": "The committee made substantial changes rather than merely correcting typographical errors.",
        "exampleKo": "위원회는 단순히 오탈자를 수정하는 데 그치지 않고 실질적인 변경을 했다.",
        "exampleReviewed": true
      }
    ]
  },
  "systematic": {
    "meaning": "체계적인, 계획과 일정한 방법에 따른 (형용사; 한정·서술 가능); systemic은 체계 전체에 관련된",
    "example": "The team took a systematic approach, checking each machine against the same safety list.",
    "exampleKo": "팀은 같은 안전 점검표에 따라 기계를 하나씩 확인하는 체계적인 접근법을 택했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "체계적 문헌 고찰",
        "example": "A systematic review uses predefined methods to identify and evaluate relevant studies.",
        "exampleKo": "체계적 문헌 고찰은 관련 연구를 찾아 평가하기 위해 사전에 정한 방법을 사용한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "체계적 오차",
        "example": "A faulty instrument may introduce a systematic error into the measurements.",
        "exampleKo": "결함이 있는 기기는 측정에 계통 오차를 발생시킬 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "valid": {
    "meaning": "유효한, 효력이 있는 (valid for/until); 타당한, 정당한 (형용사; 한정·서술 가능); 논리에서 valid는 전제가 참이면 결론이 참이어야 함을 뜻함",
    "example": "Your ticket is valid for any train that leaves before midnight.",
    "exampleKo": "이 표는 자정 전에 출발하는 모든 열차에서 유효합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "측정의 타당성",
        "example": "The questionnaire must be valid for the purpose for which it is used.",
        "exampleKo": "그 설문지는 사용 목적에 비추어 타당해야 한다.",
        "exampleReviewed": true
      },
      {
        "meaning": "논리적으로 타당한",
        "example": "A deductive argument can be valid even when one of its premises is false.",
        "exampleKo": "연역 논증은 전제 중 하나가 거짓이더라도 논리적으로 타당할 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "verifiable": {
    "meaning": "검증할 수 있는, 사실 여부를 확인할 수 있는 (형용사; 한정·서술 가능); verified는 이미 검증된",
    "example": "The article relies on verifiable records rather than anonymous online claims.",
    "exampleKo": "그 기사는 익명의 온라인 주장 대신 검증 가능한 기록을 근거로 삼습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독립적으로 확인할 수 있는",
        "example": "The report should include independently verifiable sources for its main claims.",
        "exampleKo": "그 보고서는 주요 주장을 독립적으로 확인할 수 있는 출처를 포함해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "versatile": {
    "meaning": "다재다능한 (사람); 여러 용도로 사용할 수 있는, 다용도의 (사물) (형용사; 한정·서술 가능)",
    "example": "A versatile camera lens let the photographer capture both portraits and wide landscapes.",
    "exampleKo": "다용도 카메라 렌즈 덕분에 사진작가는 인물 사진과 넓은 풍경을 모두 촬영할 수 있었다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "다재다능한 사람",
        "example": "She is a versatile researcher who works across several disciplines.",
        "exampleKo": "그녀는 여러 학문 분야에서 활동하는 다재다능한 연구자이다.",
        "exampleReviewed": true
      }
    ]
  },
  "visible": {
    "meaning": "눈에 보이는, 가시적인; 뚜렷한 (형용사; visible to A / visible from A; 한정·서술 가능)",
    "example": "The lighthouse remained visible from the boat even after the coastline disappeared in the fog.",
    "exampleKo": "해안선이 안개에 가려진 뒤에도 배에서는 등대가 보였습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에게 보이는",
        "example": "The bacteria are not visible to the naked eye.",
        "exampleKo": "그 세균은 맨눈으로 볼 수 없다.",
        "exampleReviewed": true
      }
    ]
  },
  "abstracted": {
    "meaning": "추상화된, 구체적 세부에서 분리·추출된 (형용사·과거분사; abstracted from A); 딴생각에 잠긴, 멍한 (형용사)",
    "example": "The abstracted diagram shows the main stages without including every technical detail.",
    "exampleKo": "추상화된 도표는 모든 기술적 세부 사항을 담지 않고 주요 단계를 보여 줍니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "~에서 추상화된",
        "example": "The model contains features abstracted from observations of real systems.",
        "exampleKo": "그 모형에는 실제 시스템의 관찰에서 추상화한 특징이 포함되어 있다.",
        "exampleReviewed": true
      },
      {
        "meaning": "딴생각에 잠긴",
        "example": "He gave an abstracted smile and returned to his thoughts.",
        "exampleKo": "그는 딴생각에 잠긴 듯 미소를 짓고 다시 생각에 빠졌다.",
        "exampleReviewed": true
      }
    ]
  },
  "ambiguous": {
    "meaning": "모호한, 둘 이상의 해석이 가능한 (형용사; 한정·서술 가능); vague는 세부나 경계가 불명확한 데 초점",
    "example": "The directions were ambiguous, so we called the museum to confirm which entrance to use.",
    "exampleKo": "안내가 모호해서 어느 입구를 이용해야 하는지 박물관에 전화해 확인했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "둘 이상의 해석이 가능한",
        "example": "The sentence is ambiguous because the pronoun could refer to either person.",
        "exampleKo": "그 문장은 대명사가 두 사람 중 누구든 가리킬 수 있어 모호하다.",
        "exampleReviewed": true
      }
    ]
  },
  "approximate": {
    "meaning": "대략적인, 근사한 (형용사 /əˈprɑːksəmət/; 주로 한정적); 근사하다, 대략 계산하다 (동사 /əˈprɑːksəˌmeɪt/)",
    "example": "The map gives an approximate travel time, but traffic may add another twenty minutes.",
    "exampleKo": "지도에는 대략적인 이동 시간이 표시되어 있지만 교통 상황에 따라 20분 더 걸릴 수 있습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "근사값",
        "example": "The approximate value of pi is 3.14.",
        "exampleKo": "원주율의 근삿값은 3.14이다.",
        "exampleReviewed": true
      },
      {
        "meaning": "근사하다 (동사)",
        "example": "The simplified model approximates the behavior of the real system.",
        "exampleKo": "단순화된 모형은 실제 시스템의 거동을 근사한다.",
        "exampleReviewed": true
      }
    ]
  },
  "assertive": {
    "meaning": "자기 의견·요구를 자신 있게 분명히 표현하는, 단호한 (형용사; 한정·서술 가능; assertive about A); aggressive와 달리 타인을 공격한다는 뜻은 아님",
    "example": "Her assertive response made it clear that the team needed more time to finish the work safely.",
    "exampleKo": "그녀는 단호하게 답하며 팀이 안전하게 일을 마치려면 시간이 더 필요하다고 분명히 밝혔습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "적절하게 자기주장을 하는",
        "example": "Assertive communication allows people to express their needs without disregarding others.",
        "exampleKo": "자기주장을 분명히 하는 의사소통은 타인을 무시하지 않고 자신의 요구를 표현할 수 있게 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "authoritative": {
    "meaning": "권위 있는, 전문성과 신뢰성을 갖춘; 권위가 느껴지는 (형용사; 한정·서술 가능); authoritarian은 복종을 강조하는 권위주의적 태도",
    "example": "The guide is an authoritative source because its recommendations are based on years of field research.",
    "exampleKo": "그 안내서는 수년간의 현장 연구를 바탕으로 권고 사항을 제시하므로 신뢰할 만한 자료입니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "권위 있는 목소리",
        "example": "The lecturer spoke in an authoritative tone without discouraging questions.",
        "exampleKo": "강연자는 질문을 막지 않으면서도 권위 있는 어조로 말했다.",
        "exampleReviewed": true
      }
    ]
  },
  "autocratic": {
    "meaning": "독단적인, 전제적인 (형용사; autocratic leadership/rule); 한 사람에게 의사 결정 권력이 집중되고 참여가 제한되는 방식에 초점; authoritarian과 의미가 겹침",
    "example": "The autocratic director made every decision alone and discouraged staff from questioning the plan.",
    "exampleKo": "독재적인 책임자는 모든 결정을 혼자 내리고 직원들이 계획에 의문을 제기하지 못하게 했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "독단적 지도 방식",
        "example": "Autocratic leadership concentrates decision-making authority in the leader rather than the group.",
        "exampleKo": "독단적 지도 방식은 의사 결정 권한을 집단보다 지도자에게 집중시킨다.",
        "exampleReviewed": true
      }
    ]
  },
  "authoritarian": {
    "meaning": "권위주의적인, 권위에 대한 복종을 강조하고 자유·참여를 제한하는 (형용사; 한정·서술 가능); autocratic은 권력 집중에 특히 초점",
    "example": "The novel portrays an authoritarian government that monitors public speech and restricts the press.",
    "exampleKo": "그 소설은 대중의 발언을 감시하고 언론을 제한하는 권위주의 정부를 그립니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "권위주의적 양육",
        "example": "An authoritarian parenting style emphasizes obedience and may leave little room for discussion.",
        "exampleKo": "권위주의적 양육 방식은 복종을 강조하며 토론의 여지를 거의 주지 않을 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "bilateral": {
    "meaning": "양자 간의, 두 당사자에 관련된; 양측의 (형용사; 주로 한정적); unilateral은 일방의, multilateral은 다자간의",
    "example": "The two countries signed a bilateral agreement to share research on clean energy.",
    "exampleKo": "두 나라는 청정에너지 연구를 공유하기 위한 양자 협정을 체결했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "신체 양측의",
        "example": "The examination revealed bilateral hearing loss.",
        "exampleKo": "검사에서 양쪽 귀의 청력 손실이 확인되었다.",
        "exampleReviewed": true
      }
    ]
  },
  "biological": {
    "meaning": "생물학의, 생물학적인; 생물학적 혈연에 따른 (형용사; 주로 한정적)",
    "example": "The researchers studied biological changes in the plants after weeks without rain.",
    "exampleKo": "연구진은 몇 주 동안 비가 내리지 않은 뒤 식물에 나타난 생물학적 변화를 연구했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생물학적 혈연",
        "example": "The study compared similarities between adopted children and their biological parents.",
        "exampleKo": "그 연구는 입양된 아이와 생물학적 부모 사이의 유사점을 비교했다.",
        "exampleReviewed": true
      }
    ]
  },
  "biomedical": {
    "meaning": "생의학의, 생물학·의학을 연결하는 (형용사; 주로 한정적; biomedical research/engineering)",
    "example": "The biomedical team designed a safer device to monitor a patient's heart rhythm.",
    "exampleKo": "생의학 연구팀은 환자의 심장 박동을 관찰할 더 안전한 기기를 설계했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "생의학 연구",
        "example": "Biomedical research can help clarify the mechanisms underlying disease.",
        "exampleKo": "생의학 연구는 질병의 기저 기전을 밝히는 데 도움이 될 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "chemical": {
    "meaning": "화학의, 화학적인 (형용사; 주로 한정적); 화학 물질 (가산명사, chemicals); 천연인지 인공인지와는 별개의 개념",
    "example": "A chemical reaction released heat when the two liquids were mixed.",
    "exampleKo": "두 액체를 섞자 화학 반응으로 열이 발생했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "화학 물질 (명사)",
        "example": "The laboratory stores hazardous chemicals in a secure cabinet.",
        "exampleKo": "실험실은 위험한 화학 물질을 안전한 보관함에 보관한다.",
        "exampleReviewed": true
      }
    ]
  },
  "chronological": {
    "meaning": "시간 순서의, 연대순의 (형용사; 주로 한정적); chronological order/age",
    "example": "The historian arranged the letters in chronological order to trace how the events unfolded.",
    "exampleKo": "역사학자는 사건의 전개를 추적하기 위해 편지들을 연대순으로 정리했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "연대순으로",
        "example": "A chronological account presents events in the order in which they occurred.",
        "exampleKo": "연대순 서술은 사건을 발생한 순서대로 제시한다.",
        "exampleReviewed": true
      }
    ]
  },
  "civic": {
    "meaning": "시민의, 시민 사회·도시 공동체와 관련된 (형용사; 주로 한정적; civic duty/engagement); civil은 시민의 외에 민사·예의 바른 뜻도 있음",
    "example": "The students joined a civic project that helped residents make the local park more accessible.",
    "exampleKo": "학생들은 주민들이 동네 공원을 더 편리하게 이용하도록 돕는 시민 프로젝트에 참여했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "시민 참여",
        "example": "Civic engagement includes activities such as volunteering and participating in local decision-making.",
        "exampleKo": "시민 참여에는 자원봉사나 지역 의사 결정에 참여하는 활동 등이 포함된다.",
        "exampleReviewed": true
      }
    ]
  },
  "colonial": {
    "meaning": "식민지의, 식민 통치와 관련된; 식민 시대 양식의 (형용사; 주로 한정적)",
    "example": "The museum examines how colonial rule changed the region's language, economy, and borders.",
    "exampleKo": "박물관은 식민 통치가 그 지역의 언어, 경제, 국경을 어떻게 바꾸었는지 살펴봅니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "식민 시대의",
        "example": "The historian examined colonial records to understand changes in land ownership.",
        "exampleKo": "역사학자는 토지 소유권의 변화를 이해하기 위해 식민 시대 기록을 조사했다.",
        "exampleReviewed": true
      }
    ]
  },
  "constitutional": {
    "meaning": "헌법의; 헌법에 부합하는 (형용사; 한정·서술 가능); 체질상의 (형용사, 의학 등)",
    "example": "The court reviewed whether the new law was constitutional before it could take effect.",
    "exampleKo": "법원은 새 법이 시행되기 전에 헌법에 부합하는지 심리했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "헌법상의 권리",
        "example": "Constitutional rights are interpreted within the legal framework of each country.",
        "exampleKo": "헌법상의 권리는 각 나라의 법적 체계 안에서 해석된다.",
        "exampleReviewed": true
      }
    ]
  },
  "controversial": {
    "meaning": "논란이 되는, 의견이 크게 엇갈리는 (형용사; 한정·서술 가능; controversial among A); 반드시 잘못된 것은 아님",
    "example": "The proposal remained controversial because residents disagreed about its cost and long-term effects.",
    "exampleKo": "주민들이 비용과 장기적인 영향에 대해 의견이 엇갈려 그 제안은 계속 논란이 되었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "논쟁의 대상인",
        "example": "The interpretation remains controversial among historians.",
        "exampleKo": "그 해석은 역사학자들 사이에서 여전히 논란이 되고 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "corporate": {
    "meaning": "기업의, 법인의; 단체 전체의 (형용사; 주로 한정적; corporate governance/responsibility)",
    "example": "The company published a corporate policy explaining how it would reduce waste across its offices.",
    "exampleKo": "그 회사는 모든 사무실에서 폐기물을 줄이는 방법을 설명하는 기업 정책을 발표했습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "기업 지배 구조",
        "example": "Corporate governance concerns how companies are directed and controlled.",
        "exampleKo": "기업 지배 구조는 기업을 어떻게 지휘하고 통제하는지에 관한 개념이다.",
        "exampleReviewed": true
      }
    ]
  },
  "democratic": {
    "meaning": "민주적인, 민주주의에 관한 (형용사; 한정·서술 가능); 정치적으로 시민 참여·경쟁적 선거 등과 관련되며 구체적 제도는 다양함",
    "example": "The club used a democratic process, giving every member a chance to vote on the venue.",
    "exampleKo": "그 동아리는 모든 회원에게 장소 투표 기회를 주는 민주적인 절차를 따랐습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "민주주의 제도",
        "example": "Democratic institutions should provide mechanisms for public participation and accountability.",
        "exampleKo": "민주주의 제도는 시민 참여와 책임성을 확보할 장치를 제공해야 한다.",
        "exampleReviewed": true
      }
    ]
  },
  "demographic": {
    "meaning": "인구 통계의, 인구 구조에 관한 (형용사; 주로 한정적); 특정 인구 집단 (가산명사), 인구 통계 자료 (복수 demographics)",
    "example": "The report compares demographic changes in the city by age group and neighborhood.",
    "exampleKo": "그 보고서는 연령대와 동네별로 도시의 인구 통계 변화를 비교합니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "인구 구조 변화",
        "example": "Demographic shifts such as population aging can affect demand for healthcare.",
        "exampleKo": "인구 고령화 같은 인구 구조 변화는 의료 서비스 수요에 영향을 미칠 수 있다.",
        "exampleReviewed": true
      }
    ]
  },
  "derivative": {
    "meaning": "파생된, 다른 것에서 나온; 독창성이 부족한 (형용사; derivative of A); 도함수·파생상품·파생어 (명사)",
    "example": "The artist created a derivative work that acknowledged the original design while adding a new perspective.",
    "exampleKo": "그 예술가는 원작 디자인을 밝히면서 새로운 관점을 더한 파생 작품을 만들었습니다.",
    "exampleReviewed": true,
    "addSenses": [
      {
        "meaning": "도함수 (명사)",
        "example": "The derivative of a differentiable function gives its instantaneous rate of change.",
        "exampleKo": "미분 가능한 함수의 도함수는 그 함수의 순간 변화율을 나타낸다.",
        "exampleReviewed": true
      },
      {
        "meaning": "금융 파생상품 (명사)",
        "example": "A financial derivative derives its value from an underlying asset, rate, or index.",
        "exampleKo": "금융 파생상품의 가치는 기초 자산, 금리 또는 지수 등에서 비롯된다.",
        "exampleReviewed": true
      },
      {
        "meaning": "독창성이 부족한",
        "example": "Critics found the film derivative because it closely imitated earlier works.",
        "exampleKo": "비평가들은 그 영화가 이전 작품을 지나치게 모방해 독창성이 부족하다고 평가했다.",
        "exampleReviewed": true
      }
    ]
  }
};
  result.forEach(function (item) {
    if (item.level !== "고등" || !Object.prototype.hasOwnProperty.call(audit64High, item.word)) return;
    const p = audit64High[item.word];
    item.meaning = p.meaning;
    item.example = p.example; item.exampleKo = p.exampleKo; item.exampleReviewed = true;
    if (p.addSenses) item.otherSenses.push(...p.addSenses);
  });
  window.WORDS = result;
}());
