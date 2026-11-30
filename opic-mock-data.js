/* JINI original, unofficial OPIc-style practice prompts. Not actual exam questions. */
(function () {
  "use strict";
  const rows = [["intro","자기소개","Let’s begin with an introduction. Tell me about yourself and what you enjoy doing in your free time.","자기소개와 여가 활동을 이야기해 보세요.","I live in Seoul, and I work at an office. In my free time, I enjoy walking and watching movies.","저는 서울에 살고 사무실에서 일해요. 여가 시간에는 산책과 영화 보기를 즐겨요.","Hi, I live in Seoul and work at a small office. My weekdays are usually busy, so I try to keep my evenings simple. I enjoy taking walks after dinner and watching movies with friends on weekends. Recently, I've been trying to improve my English because I want to feel more comfortable when traveling.","저는 서울에 살고 작은 사무실에서 일해요. 평일에는 바쁘게 지내서 저녁만큼은 단순하게 보내려 해요. 저녁 식사 후 산책하거나 주말에 친구들과 영화를 보는 걸 좋아해요. 최근에는 여행할 때 더 편하게 소통하고 싶어서 영어를 공부하고 있어요."],["home","거주지 묘사","Describe the place where you live. What does it look like, and which part do you like best?","살고 있는 집의 모습과 가장 좋아하는 공간을 묘사해 보세요.","I live in a small apartment. It has a bedroom and a living room. I like the living room because it is bright.","저는 작은 아파트에 살아요. 침실과 거실이 있어요. 거실이 밝아서 가장 좋아해요.","I live in a small but comfortable apartment near a subway station. The living room is my favorite part because it gets plenty of sunlight in the afternoon. I put a soft chair next to the window, and I often sit there with a cup of coffee. It's a quiet spot where I can relax after work.","저는 지하철역 근처의 작지만 편안한 아파트에 살아요. 오후에 햇빛이 잘 드는 거실을 가장 좋아해요. 창가에 푹신한 의자를 두었고 커피를 마시며 자주 앉아 있어요. 퇴근 후 쉬기 좋은 조용한 공간이에요."],["neighborhood","동네 설명","Tell me about your neighborhood. What places do you visit often, and why?","동네와 자주 가는 장소 및 이유를 말해 보세요.","My neighborhood is quiet. There is a park near my home. I go there to take walks.","저희 동네는 조용해요. 집 근처에 공원이 있어요. 산책하러 그곳에 가요.","My neighborhood is fairly quiet, but it has everything I need. There's a grocery store, a café, and a small park within walking distance. I visit the park most often because walking there helps me clear my mind. I also like that I can get to the subway without taking a bus.","저희 동네는 꽤 조용하지만 필요한 시설은 다 있어요. 걸어갈 수 있는 거리에 식료품점, 카페, 작은 공원이 있어요. 산책하면 머리가 맑아져서 공원에 가장 자주 가요. 버스를 타지 않고 지하철역까지 갈 수 있는 점도 좋아요."],["weekend","주말 일상","What do you normally do on weekends? Walk me through a typical Saturday.","보통 토요일에 무엇을 하는지 순서대로 설명해 보세요.","On Saturdays, I get up late. I have lunch and meet a friend. In the evening, I watch TV at home.","토요일에는 늦게 일어나요. 점심을 먹고 친구를 만나요. 저녁에는 집에서 TV를 봐요.","Saturday is the day when I can finally slow down. I usually sleep in a little, make a simple breakfast, and clean my apartment. In the afternoon, I might meet a friend for lunch or coffee. If I don't have plans, I stay home and watch a movie. I like having a relaxed routine because my weekdays are so busy.","토요일은 여유를 가질 수 있는 날이에요. 보통 조금 늦게 일어나 간단히 아침을 먹고 집을 청소해요. 오후에는 친구와 점심이나 커피를 먹기도 해요. 약속이 없으면 집에서 영화를 봐요. 평일이 바쁘기 때문에 여유로운 일상이 좋아요."],["memorable-weekend","과거 경험","Think about a weekend you remember well. Where did you go, and what happened?","기억에 남는 주말의 장소와 일을 이야기해 보세요.","Last weekend, I went to a lake with my friend. We walked around and took pictures. It was fun.","지난 주말 친구와 호수에 갔어요. 주변을 걷고 사진을 찍었어요. 재미있었어요.","One weekend last spring, a friend and I visited a lake outside the city. The weather was perfect, so we rented bikes and rode along the water. We stopped at a small café with a great view and stayed there longer than we planned. I still remember how peaceful everything felt. It was a nice break from our usual routines.","지난봄 어느 주말에 친구와 도시 밖의 호수에 갔어요. 날씨가 좋아서 자전거를 빌려 물가를 따라 달렸어요. 전망이 좋은 작은 카페에 들러 예상보다 오래 머물렀어요. 그때의 평화로운 느낌이 아직도 기억나요. 평소 생활에서 벗어난 좋은 휴식이었어요."],["hobby","취미","What hobby do you enjoy these days? Explain how you started and why you like it.","요즘 즐기는 취미와 시작한 계기, 좋아하는 이유를 말해 보세요.","I enjoy cooking. I started last year. I like making simple dishes at home.","저는 요리를 즐겨요. 작년에 시작했어요. 집에서 간단한 음식을 만드는 걸 좋아해요.","Lately, I've been really into cooking. I started because eating out all the time was getting expensive, but now I actually enjoy the process. On Sunday evenings, I choose a new recipe and buy the ingredients I need. Not everything turns out well, of course, but it's satisfying when I make something delicious. It also helps me unwind.","요즘 요리에 푹 빠져 있어요. 외식 비용이 많이 들어서 시작했지만 이제는 요리 과정 자체가 즐거워요. 일요일 저녁마다 새로운 레시피를 고르고 재료를 사요. 항상 성공하는 것은 아니지만 맛있는 음식을 만들면 뿌듯해요. 긴장을 푸는 데도 도움이 돼요."],["music","취향과 경험","What kind of music do you like? Tell me when you listen to it and describe a memorable song or performance.","좋아하는 음악, 듣는 때, 기억에 남는 곡이나 공연을 설명해 보세요.","I like pop music. I listen to it on the bus. My favorite songs make me feel happy.","저는 팝 음악을 좋아해요. 버스에서 음악을 들어요. 좋아하는 노래를 들으면 기분이 좋아요.","I listen to a lot of pop music, especially when I'm commuting or exercising. I like songs with a strong beat because they give me energy. Last year, I went to a small live concert with a friend, and the singer sounded even better in person. The crowd sang along to the final song, and that moment really stuck with me. Ever since then, I've wanted to go to more live shows.","저는 특히 출퇴근하거나 운동할 때 팝 음악을 많이 들어요. 비트가 강한 노래는 활력을 줘서 좋아해요. 작년에 친구와 작은 라이브 공연에 갔는데 가수의 실제 목소리가 더 좋았어요. 마지막 곡을 관객들이 함께 부른 순간이 특히 기억에 남아요. 그 뒤로 공연에 더 가고 싶어졌어요."],["travel","여행 경험","Tell me about a trip you enjoyed. Where did you go, who went with you, and what did you do?","좋았던 여행의 장소, 동행, 활동을 이야기해 보세요.","I traveled to Busan with my family. We went to the beach and ate seafood. I had a great time.","가족과 부산에 여행 갔어요. 해변에 가고 해산물을 먹었어요. 정말 즐거웠어요.","One of my favorite trips was a weekend in Busan with my family. We stayed near the beach, so we could walk along the water early in the morning. We also visited a local market and tried several kinds of seafood. My favorite memory is watching the sunset while talking with my family. The trip wasn't very long, but I came home feeling refreshed.","제가 가장 좋아하는 여행 중 하나는 가족과 함께한 부산 주말여행이에요. 해변 근처에 묵어서 아침 일찍 물가를 따라 걸을 수 있었어요. 지역 시장에서 다양한 해산물도 먹었어요. 가장 기억에 남는 순간은 가족과 이야기하며 일몰을 본 것이에요. 짧은 여행이었지만 기분 전환이 됐어요."],["travel-change","과거와 현재 비교","How has the way you travel changed since you were younger? Compare your past and present travel habits.","어릴 때와 지금의 여행 방식이 어떻게 달라졌는지 비교해 보세요.","When I was younger, I traveled with my parents. Now I plan trips with my friends. I like choosing places myself.","어릴 때는 부모님과 여행했어요. 지금은 친구들과 여행 계획을 세워요. 직접 장소를 고르는 게 좋아요.","When I was younger, my parents planned almost every part of our family trips. I just packed my bag and followed along. These days, I usually organize trips myself, from booking hotels to choosing restaurants. It's more work, but I enjoy having the freedom to explore places that interest me. I also prefer slower trips now, with time to relax instead of rushing from one attraction to another.","어릴 때는 부모님이 가족 여행의 거의 모든 일정을 정해 주셨어요. 저는 가방만 싸서 따라갔죠. 요즘은 숙소 예약부터 식당 선택까지 직접 계획해요. 일이 많지만 관심 있는 곳을 자유롭게 둘러볼 수 있어 좋아요. 이제는 관광지를 바쁘게 돌아다니기보다 여유롭게 쉬는 여행을 선호해요."],["travel-problem","돌발 경험","Describe a problem you experienced during a trip. What went wrong, how did you handle it, and what happened in the end?","여행 중 문제, 해결 방법, 결과를 순서대로 말해 보세요.","I missed a train during a trip. I asked a station worker for help. I took the next train.","여행 중 기차를 놓쳤어요. 역 직원에게 도움을 요청했어요. 다음 기차를 탔어요.","During a trip last summer, I went to the wrong platform and missed my train. At first, I panicked because I had already made plans for the afternoon. I found a station employee, explained what happened, and asked about the next departure. Luckily, I could change my ticket for a small fee. I arrived late, but everything else went smoothly. Since then, I always double-check platform numbers.","지난여름 여행에서 승강장을 잘못 찾아 기차를 놓쳤어요. 오후 계획이 이미 있어서 처음에는 당황했어요. 역 직원을 찾아 상황을 설명하고 다음 열차를 물어봤어요. 다행히 적은 수수료를 내고 표를 바꿀 수 있었어요. 늦게 도착했지만 나머지 일정은 잘 진행됐어요. 그 뒤로는 승강장 번호를 꼭 다시 확인해요."],["roleplay-info","롤플레이 · 정보 문의","You are planning to visit a museum with a friend. Call the museum and ask three questions about visiting.","친구와 박물관에 가려고 합니다. 전화로 방문 관련 질문 세 가지를 해 보세요.","Hello, what time do you open? How much is a ticket? Do I need a reservation? Thank you.","안녕하세요, 몇 시에 여나요? 입장권은 얼마인가요? 예약해야 하나요? 감사합니다.","Hello, I'm planning to visit your museum this Saturday with a friend, and I have a few questions. First, what time do you open and close on weekends? Also, how much is admission for two adults? Finally, do we need to book tickets in advance, or can we buy them at the entrance? Thank you for your help.","안녕하세요, 이번 토요일에 친구와 박물관에 가려고 해서 몇 가지 질문이 있어요. 먼저 주말 개관 및 폐관 시간이 어떻게 되나요? 성인 두 명의 입장료도 궁금해요. 마지막으로 미리 예약해야 하나요, 아니면 현장에서 살 수 있나요? 도와주셔서 감사합니다."],["roleplay-change","롤플레이 · 일정 변경","You booked two tickets for Saturday, but your friend cannot come that day. Call the museum, explain the situation, and ask to change your visit to Sunday.","토요일 표 두 장을 예약했지만 친구가 못 옵니다. 상황을 설명하고 일요일 변경을 요청해 보세요.","Hello, I booked two tickets for Saturday. My friend is busy that day. Can I change them to Sunday?","안녕하세요, 토요일 표 두 장을 예약했어요. 친구가 그날 바빠요. 일요일로 변경할 수 있을까요?","Hello, I booked two museum tickets for this Saturday, but my friend just told me they can't make it. I'm sorry for the short notice. Would it be possible to move our reservation to Sunday afternoon instead? If there's a fee to change the tickets, please let me know. I can give you my reservation number if you need it.","안녕하세요, 이번 토요일 박물관 표 두 장을 예약했는데 친구가 올 수 없다고 하네요. 갑자기 연락드려 죄송해요. 대신 일요일 오후로 예약을 옮길 수 있을까요? 변경 수수료가 있다면 알려 주세요. 필요하시면 예약 번호를 말씀드릴게요."],["roleplay-solution","롤플레이 · 문제 해결","You arrive at the museum, but the staff cannot find your reservation. Explain the problem and suggest two ways to solve it.","박물관에 도착했는데 예약을 찾지 못합니다. 문제를 설명하고 해결 방법 두 가지를 제안해 보세요.","Hi, I booked tickets online, but you can't find my reservation. I have an email. Can you check again?","안녕하세요, 온라인으로 표를 예약했는데 예약을 찾지 못하시네요. 이메일이 있어요. 다시 확인해 주실 수 있나요?","Excuse me, I booked two tickets online yesterday, but my reservation doesn't seem to be in your system. I have the confirmation email and the payment receipt on my phone. Could you try searching by my email address or reservation number? If that doesn't work, would it be possible to issue new tickets after checking the receipt? I'd really appreciate your help.","실례합니다. 어제 온라인으로 표 두 장을 예약했는데 시스템에 예약이 없는 것 같아요. 휴대폰에 확인 이메일과 결제 영수증이 있어요. 이메일 주소나 예약 번호로 검색해 주시겠어요? 그래도 안 된다면 영수증 확인 후 새 표를 발급해 주실 수 있나요? 도와주시면 감사하겠습니다."],["comparison","비교 설명","Compare shopping online with shopping in a physical store. Which do you prefer and why?","온라인 쇼핑과 매장 쇼핑을 비교하고 선호하는 방식을 설명해 보세요.","Online shopping is easy and fast. But I like stores because I can try clothes on. I prefer shopping in stores.","온라인 쇼핑은 쉽고 빨라요. 하지만 매장에서는 옷을 입어 볼 수 있어서 좋아요. 저는 매장 쇼핑을 더 좋아해요.","Online shopping is convenient because I can compare prices and order things without leaving home. However, when I buy clothes or shoes, I prefer going to a physical store. I can check the fit and the material before paying, which saves me the trouble of making returns. So I shop online for everyday items, but I usually visit stores for things that need to fit well.","온라인 쇼핑은 집에서 가격을 비교하고 주문할 수 있어 편리해요. 하지만 옷이나 신발을 살 때는 오프라인 매장을 선호해요. 구매 전에 착용감과 소재를 확인할 수 있어서 반품하는 번거로움을 줄여 주거든요. 그래서 생필품은 온라인으로, 사이즈가 중요한 물건은 매장에서 사는 편이에요."],["unexpected","돌발 상황 · 의견","Some people prefer spending their free time alone, while others enjoy being with friends. What do you think? Give reasons and an example.","혼자 보내는 시간과 친구와 보내는 시간 중 무엇을 선호하는지 이유와 사례를 들어 말해 보세요.","I like spending time with friends. We talk and eat good food together. But I also need quiet time at home.","저는 친구들과 보내는 시간을 좋아해요. 함께 이야기하고 맛있는 음식을 먹어요. 하지만 집에서 조용히 쉴 시간도 필요해요.","I think both are important, but it depends on how I'm feeling. After a stressful workweek, I sometimes need a quiet evening alone to recharge. On the other hand, meeting friends helps me feel connected and gives me a chance to laugh. For example, last weekend we had dinner together and talked for hours, which really lifted my mood. I try to make room for both kinds of free time.","둘 다 중요하지만 그때그때 기분에 따라 달라요. 힘든 한 주를 보낸 뒤에는 혼자 조용한 저녁을 보내며 충전하고 싶을 때가 있어요. 반면 친구들을 만나면 유대감을 느끼고 웃을 기회가 생겨요. 예를 들어 지난 주말에 친구들과 저녁을 먹으며 몇 시간이나 이야기했더니 기분이 좋아졌어요. 두 가지 시간을 모두 가지려고 해요."]];
  window.JINI_OPIC_MOCK_QUESTIONS = rows.map(function (row, index) {
    return { id: row[0], topic: row[1], prompt: row[2], meaning: row[3],
      il: { text: row[4], ko: row[5] },
      ih: { text: row[6], ko: row[7] },
      number: index + 1 };
  });

  // Original survey-topic clusters: description, routine, and past experience.
  const topicPacks = [
  [
    "영화 보기",
    "movie",
    [
      [
        "What kind of movies do you like, and where do you usually watch them?",
        "어떤 종류의 영화를 좋아하고 보통 어디에서 보나요?",
        "I like comedy movies. I usually watch them at home.",
        "저는 코미디 영화를 좋아해요. 보통 집에서 봐요.",
        "I tend to watch comedies at home because I can relax without worrying about the time. For a big action movie, though, I prefer the cinema. The sound and the huge screen make a real difference.",
        "시간에 구애받지 않고 쉴 수 있어서 집에서 코미디를 보는 편이에요. 하지만 대형 액션 영화는 극장을 선호해요. 음향과 큰 화면이 정말 큰 차이를 만들어요."
      ],
      [
        "Walk me through what you normally do when you go to see a movie.",
        "영화를 보러 갈 때 보통 하는 일을 순서대로 설명하세요.",
        "I buy a ticket online. I get popcorn and find my seat.",
        "온라인으로 표를 사요. 팝콘을 사고 제자리를 찾아요.",
        "I normally check the showtimes on my phone and book a seat near the middle. I arrive a little early to get a drink, and after the movie, my friends and I usually talk about the ending over dinner.",
        "보통 휴대폰으로 상영 시간을 확인하고 가운데 근처 좌석을 예약해요. 음료를 사려고 조금 일찍 도착하고 영화가 끝나면 친구들과 저녁을 먹으며 결말에 대해 이야기해요."
      ],
      [
        "Tell me about a movie that surprised you. What made it memorable?",
        "놀라웠던 영화와 기억에 남는 이유를 이야기하세요.",
        "I watched a movie with a surprising ending. I talked about it with my friend.",
        "결말이 놀라운 영화를 봤어요. 친구와 그 영화에 대해 이야기했어요.",
        "A friend once recommended a mystery film that I knew nothing about. I thought I had figured out the story halfway through, but the ending completely changed my understanding of it. We spent the whole ride home discussing the clues we had missed.",
        "친구가 제가 전혀 모르는 미스터리 영화를 추천했어요. 중간쯤 줄거리를 다 파악했다고 생각했지만 결말이 이해를 완전히 바꿨어요. 집에 오는 내내 놓친 단서에 대해 이야기했어요."
      ]
    ]
  ],
  [
    "카페 가기",
    "cafe",
    [
      [
        "Describe a café you like to visit. What is special about it?",
        "좋아하는 카페의 모습과 특별한 점을 설명하세요.",
        "There is a small café near my home. It is quiet and has good coffee.",
        "집 근처에 작은 카페가 있어요. 조용하고 커피가 맛있어요.",
        "My favorite café is tucked away on a side street. It has wooden tables and a large window overlooking a garden. Unlike the busy cafés near the station, it is quiet enough for me to read a book without distractions.",
        "제가 좋아하는 카페는 골목에 숨어 있어요. 나무 테이블과 정원이 보이는 큰 창이 있어요. 역 근처의 붐비는 카페와 달리 방해받지 않고 책을 읽을 만큼 조용해요."
      ],
      [
        "When you go to a café, what do you usually order and do?",
        "카페에 가면 보통 무엇을 주문하고 무엇을 하나요?",
        "I order an iced latte. I sit by the window and read.",
        "아이스 라테를 주문해요. 창가에 앉아 책을 읽어요.",
        "I usually order an iced latte and look for a table near the window. If I'm alone, I catch up on reading. When I'm with friends, we put our phones away and spend an hour talking about what's been going on in our lives.",
        "보통 아이스 라테를 주문하고 창가 자리를 찾아요. 혼자라면 밀린 독서를 해요. 친구와 함께라면 휴대폰을 내려놓고 한 시간쯤 근황을 이야기해요."
      ],
      [
        "Describe a time when something went wrong at a café. How did you handle it?",
        "카페에서 문제가 생긴 경험과 해결 방법을 말하세요.",
        "Once I got the wrong drink. I told the staff, and they changed it.",
        "한 번은 잘못된 음료를 받았어요. 직원에게 말했고 바꿔 주었어요.",
        "Last month, I ordered a decaf coffee late in the afternoon, but the cup wasn't marked as decaf. I politely showed the receipt to the barista and asked them to double-check. They apologized and made a fresh drink, so I was able to enjoy it without worrying about staying awake.",
        "지난달 늦은 오후에 디카페인 커피를 주문했는데 컵에 표시가 없었어요. 직원에게 정중하게 영수증을 보여 주며 다시 확인해 달라고 했어요. 사과하고 새 음료를 만들어 주어 잠을 못 잘 걱정 없이 마셨어요."
      ]
    ]
  ],
  [
    "음악 감상",
    "music-new",
    [
      [
        "What kind of music do you listen to? Describe your favorite style or artist.",
        "어떤 음악을 듣는지, 좋아하는 음악 스타일이나 가수를 설명하세요.",
        "I like pop music. I enjoy songs with a fast beat.",
        "저는 팝 음악을 좋아해요. 빠른 비트의 노래를 즐겨요.",
        "I listen to a mixture of pop and acoustic music. Upbeat songs help me stay motivated when I'm exercising, while softer guitar music helps me settle down at night. I care more about the mood of a song than the popularity of the artist.",
        "팝과 어쿠스틱 음악을 섞어 들어요. 신나는 노래는 운동할 때 동기를 유지하게 해 주고 부드러운 기타 음악은 밤에 진정하도록 도와줘요. 가수의 인기보다 곡의 분위기를 더 중요하게 생각해요."
      ],
      [
        "How do you find new music, and when do you listen to it?",
        "새로운 음악을 어떻게 찾고 언제 듣나요?",
        "I find songs on a music app. I listen on the bus.",
        "음악 앱에서 노래를 찾아요. 버스에서 들어요.",
        "I often discover songs through playlists recommended by my music app. If I hear something I like, I save it to a separate playlist. My morning commute is when I listen most, since music makes the trip feel shorter.",
        "음악 앱이 추천하는 재생 목록에서 노래를 자주 발견해요. 마음에 드는 곡을 들으면 별도 목록에 저장해요. 음악 덕분에 이동 시간이 짧게 느껴져 아침 이동 중에 가장 많이 들어요."
      ],
      [
        "Tell me about a song connected to a particular memory.",
        "특별한 기억과 연결된 노래를 이야기하세요.",
        "One song reminds me of a summer trip. We played it in the car.",
        "한 노래가 여름 여행을 떠올리게 해요. 차에서 그 노래를 틀었어요.",
        "There's a song my friends and I played repeatedly on a road trip a few years ago. We were driving along the coast with the windows open. Whenever I hear that song now, I remember the sea breeze and how carefree we felt that weekend.",
        "몇 년 전 친구들과 자동차 여행에서 반복해서 틀었던 노래가 있어요. 창문을 열고 해안을 따라 달렸어요. 지금도 그 노래를 들으면 바닷바람과 그 주말의 홀가분한 기분이 떠올라요."
      ]
    ]
  ],
  [
    "요리",
    "cook",
    [
      [
        "What dishes do you like to cook? Describe your kitchen or ingredients.",
        "어떤 음식을 요리하기 좋아하는지, 주방이나 재료를 설명하세요.",
        "I like cooking fried rice. I use eggs and vegetables.",
        "볶음밥을 만드는 걸 좋아해요. 달걀과 채소를 사용해요.",
        "I enjoy making simple meals such as fried rice and pasta. My kitchen is quite small, so I keep a few basic ingredients on hand rather than buying lots of equipment. Eggs, onions and leftover rice are usually enough for a quick dinner.",
        "볶음밥이나 파스타처럼 간단한 음식을 만드는 걸 좋아해요. 주방이 꽤 작아서 장비를 많이 사기보다 기본 재료 몇 가지를 갖춰 둬요. 달걀, 양파, 남은 밥이면 간단한 저녁을 만들기에 충분해요."
      ],
      [
        "Explain how you prepare a meal you often make, from start to finish.",
        "자주 만드는 음식을 처음부터 끝까지 어떻게 준비하는지 설명하세요.",
        "I cut vegetables and heat a pan. I add rice and an egg, then mix everything.",
        "채소를 썰고 팬을 데워요. 밥과 달걀을 넣고 섞어요.",
        "For fried rice, I chop whatever vegetables I have and fry them in a little oil. Then I add cold rice and break up any lumps. I move the rice to one side, scramble an egg, and finish with a splash of soy sauce. The whole meal takes about fifteen minutes.",
        "볶음밥을 만들 때는 있는 채소를 썰어 기름에 볶아요. 찬 밥을 넣고 뭉친 부분을 풀어요. 밥을 한쪽으로 옮겨 달걀을 익히고 간장을 조금 넣어 마무리해요. 전체 과정은 약 15분 걸려요."
      ],
      [
        "Have you ever made a dish that did not turn out as planned? What happened?",
        "요리가 계획대로 되지 않았던 경험을 이야기하세요.",
        "I put too much salt in my soup. I added more water, and it tasted better.",
        "국에 소금을 너무 많이 넣었어요. 물을 더 넣자 맛이 좋아졌어요.",
        "When I first tried making soup, I kept adding seasoning without tasting it. By the time I served it, it was far too salty. I added water and some extra vegetables to save it. That experience taught me to taste my food little by little instead of following measurements blindly.",
        "처음 국을 끓일 때 맛을 보지 않고 양념을 계속 넣었어요. 내놓을 때는 너무 짰어요. 물과 채소를 더 넣어 살렸어요. 그 경험으로 양을 무작정 따르기보다 조금씩 맛을 보는 법을 배웠어요."
      ]
    ]
  ],
  [
    "걷기",
    "walk",
    [
      [
        "Describe the route you like to walk along. What can you see there?",
        "즐겨 걷는 길과 그곳에서 볼 수 있는 것을 설명하세요.",
        "I walk in a park near my house. There are trees and benches.",
        "집 근처 공원에서 걸어요. 나무와 벤치가 있어요.",
        "There's a walking path along a stream near my neighborhood. It is lined with trees, and there are benches where people can stop and rest. I particularly like the stretch near the bridge because the view changes with the seasons.",
        "동네 근처 개울을 따라 산책로가 있어요. 나무가 늘어서 있고 사람들이 쉬어 갈 벤치도 있어요. 특히 계절에 따라 풍경이 달라지는 다리 근처 구간을 좋아해요."
      ],
      [
        "How often do you go for walks, and how do you fit them into your day?",
        "얼마나 자주 걷고 하루 일정에 어떻게 넣나요?",
        "I walk after dinner three times a week. I walk for thirty minutes.",
        "일주일에 세 번 저녁 식사 후 걸어요. 30분 걸어요.",
        "I try to go for a walk most evenings, even if I only have twenty minutes. I usually leave after dinner and take a longer route when the weather is nice. It has become a useful way to separate my busy day from my free time.",
        "20분밖에 없어도 대부분의 저녁에 산책하려고 해요. 보통 저녁 식사 후 나가고 날씨가 좋으면 더 긴 길로 걸어요. 바쁜 하루와 여가 시간을 구분하는 좋은 방법이 되었어요."
      ],
      [
        "Tell me about a walk you remember because something unexpected happened.",
        "예상하지 못한 일이 일어나 기억에 남는 산책을 이야기하세요.",
        "It started raining during my walk. I waited under a roof and went home.",
        "산책 중 비가 내리기 시작했어요. 지붕 아래에서 기다렸다가 집에 갔어요.",
        "One evening, a sudden shower caught me halfway around the park. I had left my umbrella at home, so I took shelter near a convenience store. Another walker offered to share their umbrella, and we chatted on the way back. It was a small act of kindness that made my day.",
        "어느 저녁 공원을 절반쯤 돌았을 때 갑자기 소나기가 내렸어요. 우산을 집에 두고 와서 편의점 근처로 비를 피했어요. 다른 산책객이 우산을 함께 쓰자고 해서 돌아오는 길에 대화했어요. 하루를 기분 좋게 만든 작은 친절이었어요."
      ]
    ]
  ],
  [
    "국내 여행",
    "domestic",
    [
      [
        "Describe a place in your country that you enjoy visiting.",
        "국내에서 즐겨 방문하는 장소를 설명하세요.",
        "I like visiting Jeonju. It has old houses and delicious food.",
        "전주에 가는 걸 좋아해요. 오래된 집과 맛있는 음식이 있어요.",
        "I enjoy visiting Jeonju because the traditional streets have a different atmosphere from the city where I live. I can walk between old houses, try local dishes and stop at small cafés. It is a good destination for a short break without a complicated itinerary.",
        "전주는 제가 사는 도시와 전통 거리의 분위기가 달라 방문하는 걸 좋아해요. 오래된 집 사이를 걷고 현지 음식을 먹고 작은 카페에 들를 수 있어요. 복잡한 일정 없이 짧게 쉬기 좋은 여행지예요."
      ],
      [
        "What do you usually do to prepare for a domestic trip?",
        "국내 여행을 준비할 때 보통 무엇을 하나요?",
        "I check the weather and book a hotel. I pack a small bag.",
        "날씨를 확인하고 숙소를 예약해요. 작은 가방을 싸요.",
        "Before a domestic trip, I compare transport options and check whether the places I want to visit are open. I book accommodation near public transport, then make a short list of restaurants. I leave some free time in my schedule so I can explore without rushing.",
        "국내 여행 전 교통수단을 비교하고 가려는 장소의 운영 여부를 확인해요. 대중교통 근처 숙소를 예약하고 식당 목록을 간단히 만들어요. 서두르지 않고 둘러볼 수 있도록 일정에 여유도 남겨 둬요."
      ],
      [
        "Describe a domestic trip that did not go as you expected. How did you adapt?",
        "예상대로 진행되지 않은 국내 여행과 대처 방법을 설명하세요.",
        "It rained on my trip. I visited a museum instead of the beach.",
        "여행 중 비가 왔어요. 해변 대신 박물관을 방문했어요.",
        "On a weekend trip to the coast, strong winds made it impossible to spend the afternoon outdoors. Rather than waiting at the hotel, I looked up indoor activities and found a local museum. It ended up being the highlight of the trip, and I learned to keep a backup plan when traveling.",
        "해안으로 주말여행을 갔는데 강한 바람 때문에 오후에 밖에서 시간을 보낼 수 없었어요. 호텔에서 기다리는 대신 실내 활동을 검색해 지역 박물관을 찾았어요. 결국 여행에서 가장 좋았던 일이 되었고 여행 시 대안 계획을 준비하는 법을 배웠어요."
      ]
    ]
  ],
  [
    "집에서 보내는 휴가",
    "staycation",
    [
      [
        "Describe the kind of vacation you enjoy spending at home.",
        "집에서 어떤 휴가를 보내기 좋아하는지 설명하세요.",
        "I sleep late and watch movies. I enjoy the quiet time.",
        "늦게 일어나고 영화를 봐요. 조용한 시간을 즐겨요.",
        "For me, an ideal vacation at home means having no alarm clock or fixed schedule. I make a nice breakfast, watch a film I've been meaning to see, and sometimes take a short walk. It gives me time to enjoy my own space instead of dealing with crowded tourist spots.",
        "저에게 이상적인 집에서의 휴가는 알람이나 정해진 일정이 없는 것이에요. 맛있는 아침을 만들고 보고 싶었던 영화를 보며 가끔 산책해요. 붐비는 관광지 대신 제 공간을 즐길 시간을 줘요."
      ],
      [
        "How do you make a day off at home feel different from an ordinary day?",
        "집에서 쉬는 날을 평소와 다르게 보내려면 어떻게 하나요?",
        "I don't check work messages. I order good food and relax.",
        "업무 메시지를 확인하지 않아요. 맛있는 음식을 주문하고 쉬어요.",
        "I put my work messages on silent and make an effort not to fill the day with chores. I might order something special for lunch or spend the afternoon working on a hobby. The important thing is to give myself permission to slow down.",
        "업무 메시지를 무음으로 하고 집안일로 하루를 채우지 않으려고 해요. 점심에 특별한 음식을 주문하거나 오후에 취미를 즐겨요. 중요한 것은 스스로 느긋하게 지내도록 허락하는 것이에요."
      ],
      [
        "Tell me about a memorable vacation you spent at home rather than traveling.",
        "여행하지 않고 집에서 보낸 기억에 남는 휴가를 이야기하세요.",
        "Last summer I stayed home for three days. I cooked and watched a new series.",
        "지난여름 사흘 동안 집에 있었어요. 요리하고 새 드라마를 봤어요.",
        "Last summer I had a few days off but decided not to travel because the weather was so hot. I stocked the fridge, tried a new recipe, and finally finished a book I'd started months earlier. I was surprised by how refreshed I felt afterward, even though I had barely left my neighborhood.",
        "지난여름 며칠 휴가가 있었지만 너무 더워 여행하지 않기로 했어요. 냉장고를 채우고 새 요리법을 시도하고 몇 달 전 시작한 책도 끝냈어요. 동네를 거의 벗어나지 않았는데도 이후 얼마나 상쾌했는지 놀랐어요."
      ]
    ]
  ]
];
  window.JINI_OPIC_SURVEY_PACKS = topicPacks.map(([topic,id,items]) => ({topic,questions:items.map((v,i)=>({id:id+"-"+(i+1),topic,prompt:v[0],meaning:v[1],il:{text:v[2],ko:v[3]},ih:{text:v[4],ko:v[5]}}))}));
  const extra = ["unexpected-weather","돌발 · 날씨","How does the weather affect your daily plans? Tell me about a recent example.","날씨가 일상 계획에 어떤 영향을 주는지 최근 사례를 말하세요.","I check the weather every morning. Last Saturday it rained, so I stayed home.","매일 아침 날씨를 확인해요. 지난 토요일에는 비가 와서 집에 있었어요.","The weather affects how I get around and what I do after work. Last Saturday, I had planned to meet a friend at an outdoor market, but heavy rain was forecast. We switched to a nearby shopping center, and it turned out to be just as enjoyable.","날씨는 이동 방법과 퇴근 후 활동에 영향을 줘요. 지난 토요일 친구와 야외 시장에 가려고 했지만 폭우가 예보되었어요. 근처 쇼핑몰로 계획을 바꾸었고 그만큼 즐거웠어요."];
  window.JINI_OPIC_SURVEY_UNEXPECTED = {id:extra[0],topic:extra[1],prompt:extra[2],meaning:extra[3],il:{text:extra[4],ko:extra[5]},ih:{text:extra[6],ko:extra[7]}};

  // Independently authored IM practice answers (not official grade guarantees).
  const imAnswers = {
  "intro": [
    "Hi, I live in Seoul and work at a small office. After work, I often go for a walk to relax. On weekends, I like watching movies with my friends. I'm studying English because I want to talk to people when I travel.",
    "안녕하세요. 저는 서울에 살고 작은 사무실에서 일해요. 퇴근 후에는 쉬려고 자주 산책해요. 주말에는 친구들과 영화를 보는 것을 좋아해요. 여행할 때 사람들과 이야기하고 싶어서 영어를 공부하고 있어요."
  ],
  "home": [
    "I live in a small apartment near a subway station. It has one bedroom, a kitchen, and a living room. My favorite place is the living room because it gets a lot of sunlight. I usually sit by the window and drink coffee.",
    "저는 지하철역 근처 작은 아파트에 살아요. 침실 하나와 주방, 거실이 있어요. 햇빛이 많이 들어오는 거실을 가장 좋아해요. 보통 창가에 앉아 커피를 마셔요."
  ],
  "neighborhood": [
    "My neighborhood is quiet and convenient. There are a few cafés, a grocery store, and a park near my home. I go to the park most often because I like walking after dinner. It's a good place to relax.",
    "저희 동네는 조용하고 편리해요. 집 근처에 카페 몇 곳과 식료품점, 공원이 있어요. 저녁 식사 후 걷는 걸 좋아해서 공원에 가장 자주 가요. 쉬기 좋은 곳이에요."
  ],
  "weekend": [
    "On Saturdays, I usually get up around nine and have breakfast at home. Then I clean my apartment and meet a friend for lunch. In the evening, I watch a movie or a TV show. I enjoy Saturdays because I don't have to hurry.",
    "토요일에는 보통 9시쯤 일어나 집에서 아침을 먹어요. 그리고 집을 청소하고 친구를 만나 점심을 먹어요. 저녁에는 영화나 TV 프로그램을 봐요. 서두르지 않아도 되어서 토요일이 좋아요."
  ],
  "memorable-weekend": [
    "Last spring, I went to a lake with a friend. We rented bikes and rode around the lake because the weather was nice. After that, we had coffee at a café with a beautiful view. I felt really relaxed that day.",
    "지난봄 친구와 호수에 갔어요. 날씨가 좋아 자전거를 빌려 호수 주변을 달렸어요. 그 후 전망이 아름다운 카페에서 커피를 마셨어요. 그날 정말 마음이 편했어요."
  ],
  "hobby": [
    "These days, I enjoy cooking at home. I started last year because eating out was expensive. I usually look for easy recipes online and make dinner on Sundays. I feel proud when the food tastes good.",
    "요즘 집에서 요리하는 것을 즐겨요. 외식비가 비싸서 작년에 시작했어요. 보통 온라인에서 쉬운 요리법을 찾아 일요일에 저녁을 만들어요. 음식이 맛있으면 뿌듯해요."
  ],
  "music": [
    "I like pop music, especially songs with a strong beat. I listen to music on the bus and when I exercise. Last year, I went to a concert with a friend. Everyone sang together, and I had a great time.",
    "저는 팝 음악, 특히 비트가 강한 노래를 좋아해요. 버스에 있을 때와 운동할 때 음악을 들어요. 작년에 친구와 콘서트에 갔어요. 모두 함께 노래했고 정말 즐거웠어요."
  ],
  "travel": [
    "Last summer, I went to Busan with my family for a weekend. We stayed near the beach and took a walk there in the morning. We also visited a market and ate fresh seafood. I really enjoyed watching the sunset with my family.",
    "지난여름 가족과 주말에 부산에 갔어요. 해변 근처에 묵고 아침에는 그곳에서 산책했어요. 시장에도 가서 신선한 해산물을 먹었어요. 가족과 일몰을 보는 것이 정말 좋았어요."
  ],
  "travel-change": [
    "When I was young, my parents planned our trips and chose the hotels. Now I usually travel with friends and book everything myself. I like taking my time instead of visiting many places in one day. Traveling is more enjoyable for me now.",
    "어렸을 때는 부모님이 여행 계획을 세우고 숙소를 골랐어요. 지금은 보통 친구들과 여행하며 직접 예약해요. 하루에 많은 장소를 방문하기보다 여유롭게 다니는 것을 좋아해요. 지금은 여행이 더 즐거워요."
  ],
  "travel-problem": [
    "Last summer, I went to the wrong platform and missed my train. I was worried because I had plans for the afternoon. I asked a station worker to help me change my ticket. I took the next train and arrived a little late.",
    "지난여름 승강장을 잘못 찾아 기차를 놓쳤어요. 오후에 일정이 있어서 걱정됐어요. 역 직원에게 표 변경을 도와 달라고 했어요. 다음 기차를 타고 조금 늦게 도착했어요."
  ],
  "roleplay-info": [
    "Hello, I'm planning to visit your museum with a friend this Saturday. What time do you open on weekends? How much are tickets for two adults? Also, do we need to book online before we visit? Thank you for your help.",
    "안녕하세요. 이번 토요일 친구와 박물관을 방문하려고 해요. 주말에는 몇 시에 문을 여나요? 성인 두 명의 입장료는 얼마인가요? 그리고 방문 전에 온라인으로 예약해야 하나요? 도와주셔서 감사합니다."
  ],
  "roleplay-change": [
    "Hello, I booked two tickets for this Saturday, but my friend can't come that day. Could we change our reservation to Sunday afternoon? Please let me know if there is a fee. I have my booking number with me. Thank you.",
    "안녕하세요. 이번 토요일 표 두 장을 예약했는데 친구가 그날 올 수 없어요. 예약을 일요일 오후로 바꿀 수 있을까요? 수수료가 있다면 알려 주세요. 예약 번호를 가지고 있어요. 감사합니다."
  ],
  "roleplay-solution": [
    "Excuse me, I booked two tickets online, but you can't find my reservation. Could you check my booking number or email address again? If you still can't find it, could you give me new tickets after checking my receipt? I'd appreciate your help.",
    "실례합니다. 온라인으로 표 두 장을 예약했는데 예약을 찾지 못하시네요. 예약 번호나 이메일 주소로 다시 확인해 주시겠어요? 그래도 찾을 수 없다면 영수증을 확인한 후 새 표를 발급해 주실 수 있을까요? 도와주시면 감사하겠습니다."
  ],
  "comparison": [
    "Shopping online is convenient because I can compare prices at home. However, I prefer going to a store when I buy clothes or shoes. I can try them on and check the size before I pay. So I use both methods depending on what I need.",
    "온라인 쇼핑은 집에서 가격을 비교할 수 있어서 편리해요. 하지만 옷이나 신발을 살 때는 매장에 가는 것을 선호해요. 결제 전에 입어 보고 사이즈를 확인할 수 있어요. 그래서 필요한 물건에 따라 두 방법을 모두 이용해요."
  ],
  "unexpected": [
    "I enjoy spending time with friends because we can talk and laugh together. For example, last weekend we had dinner and talked for two hours. But after a busy week, I sometimes want to stay home alone. I think both kinds of free time are important.",
    "친구들과 이야기하고 함께 웃을 수 있어서 같이 시간을 보내는 것을 좋아해요. 예를 들어 지난 주말에는 저녁을 먹으며 두 시간 동안 이야기했어요. 하지만 바쁜 한 주 뒤에는 가끔 혼자 집에 있고 싶어요. 두 가지 여가 시간 모두 중요하다고 생각해요."
  ],
  "movie-1": [
    "I usually watch comedy movies at home on weekends. They make me laugh and help me relax after a busy week. But when a new action movie comes out, I like going to the cinema. I enjoy the big screen and loud sound.",
    "보통 주말에 집에서 코미디 영화를 봐요. 웃게 해 주고 바쁜 한 주 뒤 긴장을 풀도록 도와줘요. 하지만 새 액션 영화가 나오면 극장에 가는 걸 좋아해요. 큰 화면과 큰 소리가 좋아요."
  ],
  "movie-2": [
    "First, I check the movie times on my phone and book a seat online. I usually arrive about twenty minutes early to buy popcorn. After the movie, I sometimes have dinner with my friends. We talk about the movie together.",
    "먼저 휴대폰으로 상영 시간을 확인하고 온라인으로 좌석을 예약해요. 보통 팝콘을 사려고 20분 정도 일찍 도착해요. 영화가 끝나면 가끔 친구들과 저녁을 먹어요. 함께 영화 이야기를 해요."
  ],
  "movie-3": [
    "A friend recommended a mystery movie to me last month. I thought I knew what would happen, but the ending was very different. I was so surprised that I watched some parts again at home. My friend and I talked about the story for a long time.",
    "지난달 친구가 미스터리 영화를 추천했어요. 어떤 일이 일어날지 안다고 생각했지만 결말이 아주 달랐어요. 너무 놀라서 집에서 일부 장면을 다시 봤어요. 친구와 오랫동안 줄거리에 대해 이야기했어요."
  ],
  "cafe-1": [
    "My favorite café is on a quiet street near my home. It has wooden tables and a large window. I like sitting by the window because I can see a small garden. The coffee is good, and I can read there without much noise.",
    "제가 좋아하는 카페는 집 근처 조용한 거리에 있어요. 나무 테이블과 큰 창문이 있어요. 작은 정원이 보여서 창가에 앉는 것을 좋아해요. 커피가 맛있고 소음이 적어서 책을 읽을 수 있어요."
  ],
  "cafe-2": [
    "I usually order an iced latte and find a seat by the window. When I go alone, I read a book or listen to music. If I meet friends there, we talk about our week. I usually stay for about an hour.",
    "보통 아이스 라테를 주문하고 창가 자리를 찾아요. 혼자 가면 책을 읽거나 음악을 들어요. 친구들을 만나면 한 주 동안 있었던 일을 이야기해요. 보통 한 시간 정도 머물러요."
  ],
  "cafe-3": [
    "Last month, I ordered a decaf coffee, but I wasn't sure if I got the right drink. I showed my receipt to the staff and asked them to check it. They apologized and made me a new coffee. I was happy with the service.",
    "지난달 디카페인 커피를 주문했지만 맞는 음료를 받았는지 확신이 없었어요. 직원에게 영수증을 보여 주고 확인해 달라고 했어요. 직원은 사과하고 새 커피를 만들어 주었어요. 서비스에 만족했어요."
  ],
  "music-new-1": [
    "I mostly listen to pop music with a fast beat. I also enjoy quiet guitar music at night. Fast songs give me energy when I exercise, and slow songs help me relax. I usually choose music depending on my mood.",
    "주로 비트가 빠른 팝 음악을 들어요. 밤에는 조용한 기타 음악도 즐겨요. 빠른 노래는 운동할 때 힘을 주고 느린 노래는 긴장을 풀어 줘요. 보통 기분에 따라 음악을 골라요."
  ],
  "music-new-2": [
    "I use a music app to find new songs. When the app recommends a song I like, I add it to my playlist. I often listen to music on my way to work. It makes the trip feel much shorter.",
    "음악 앱으로 새로운 노래를 찾아요. 앱이 마음에 드는 노래를 추천하면 재생 목록에 추가해요. 출근길에 음악을 자주 들어요. 이동 시간이 훨씬 짧게 느껴져요."
  ],
  "music-new-3": [
    "A few years ago, I went on a summer trip with my friends. We played the same song many times while driving along the coast. We sang together and enjoyed the view of the sea. Whenever I hear that song, I think about that happy weekend.",
    "몇 년 전 친구들과 여름 여행을 갔어요. 해안을 따라 운전하면서 같은 노래를 여러 번 틀었어요. 함께 노래하고 바다 풍경을 즐겼어요. 그 노래를 들을 때마다 행복했던 주말이 떠올라요."
  ],
  "cook-1": [
    "I like making fried rice because it is easy and quick. My kitchen is small, but I have a good frying pan. I usually use eggs, onions, and leftover rice. I can make dinner without buying many ingredients.",
    "쉽고 빠르게 만들 수 있어서 볶음밥 만드는 것을 좋아해요. 주방은 작지만 좋은 프라이팬이 있어요. 보통 달걀, 양파, 남은 밥을 사용해요. 재료를 많이 사지 않고 저녁을 만들 수 있어요."
  ],
  "cook-2": [
    "First, I cut some vegetables and heat a little oil in a pan. I cook the vegetables, add rice, and mix everything well. Then I add an egg and a little soy sauce. It takes about fifteen minutes to make fried rice.",
    "먼저 채소를 썰고 팬에 기름을 조금 두르고 데워요. 채소를 익히고 밥을 넣어 잘 섞어요. 그다음 달걀과 간장을 조금 넣어요. 볶음밥을 만드는 데 약 15분이 걸려요."
  ],
  "cook-3": [
    "One day, I tried making soup for dinner, but I added too much salt. The soup tasted terrible at first. I added more water and vegetables, and it got better. Now I always taste my food before adding more salt.",
    "어느 날 저녁으로 국을 끓였는데 소금을 너무 많이 넣었어요. 처음에는 맛이 형편없었어요. 물과 채소를 더 넣자 맛이 좋아졌어요. 이제는 소금을 더 넣기 전에 항상 맛을 봐요."
  ],
  "walk-1": [
    "I like walking along a stream near my neighborhood. There are many trees, benches, and a small bridge. I often stop near the bridge to look at the water. The route is peaceful, especially in the evening.",
    "동네 근처 개울을 따라 걷는 것을 좋아해요. 나무와 벤치가 많고 작은 다리도 있어요. 다리 근처에서 물을 보려고 자주 멈춰요. 특히 저녁에는 산책로가 평화로워요."
  ],
  "walk-2": [
    "I try to walk about three or four times a week. I usually go outside after dinner and walk for thirty minutes. When the weather is nice, I take a longer route. Walking helps me relax and sleep better at night.",
    "일주일에 세 번이나 네 번 정도 걸으려고 해요. 보통 저녁 식사 후 밖에 나가 30분 동안 걸어요. 날씨가 좋으면 더 긴 길로 가요. 걷기는 긴장을 풀고 밤에 더 잘 자도록 도와줘요."
  ],
  "walk-3": [
    "One evening, I was walking in the park when it suddenly started raining. I didn't have an umbrella, so I waited near a convenience store. Another person offered to share their umbrella with me. I was surprised and very thankful.",
    "어느 저녁 공원을 걷고 있는데 갑자기 비가 오기 시작했어요. 우산이 없어서 편의점 근처에서 기다렸어요. 다른 사람이 우산을 함께 쓰자고 했어요. 놀랐고 정말 고마웠어요."
  ],
  "domestic-1": [
    "I enjoy visiting Jeonju because it has beautiful traditional houses and good food. I like walking around the old streets and trying local dishes. There are also many small cafés where I can take a break. It's a great place for a short weekend trip.",
    "아름다운 전통 가옥과 맛있는 음식이 있어서 전주에 가는 것을 좋아해요. 오래된 거리를 걷고 지역 음식을 맛보는 게 좋아요. 잠시 쉴 수 있는 작은 카페도 많아요. 짧은 주말여행에 좋은 곳이에요."
  ],
  "domestic-2": [
    "Before a trip, I check the weather and decide how to get there. Then I book a hotel near a bus or train station. I also look for good restaurants and places to visit. I try not to make my schedule too busy.",
    "여행 전에 날씨를 확인하고 어떻게 갈지 결정해요. 그다음 버스나 기차역 근처 숙소를 예약해요. 맛있는 식당과 방문할 장소도 찾아요. 일정을 너무 빡빡하게 만들지 않으려고 해요."
  ],
  "domestic-3": [
    "Last year, I went to the coast for a weekend. The weather was bad, so I couldn't spend much time at the beach. Instead, I found a local museum and visited it with my friend. We had a great time, even though our plans changed.",
    "작년에 주말 동안 해안으로 여행을 갔어요. 날씨가 좋지 않아 해변에서 많은 시간을 보낼 수 없었어요. 대신 지역 박물관을 찾아 친구와 방문했어요. 계획은 바뀌었지만 즐거운 시간을 보냈어요."
  ],
  "staycation-1": [
    "When I spend my vacation at home, I like sleeping late and making a nice breakfast. I watch movies, read books, and sometimes go for a walk. I don't have to follow a busy schedule. That's why I feel relaxed at home.",
    "집에서 휴가를 보낼 때 늦게 일어나 맛있는 아침을 만드는 것을 좋아해요. 영화를 보고 책을 읽으며 가끔 산책해요. 바쁜 일정을 따를 필요가 없어요. 그래서 집에서 마음이 편해요."
  ],
  "staycation-2": [
    "On a day off, I turn off work notifications and try not to do too much housework. I order something special for lunch and spend time on my hobbies. In the evening, I watch a movie without worrying about the time. It feels different from a normal workday.",
    "쉬는 날에는 업무 알림을 끄고 집안일을 너무 많이 하지 않으려고 해요. 점심에는 특별한 음식을 주문하고 취미에 시간을 써요. 저녁에는 시간 걱정 없이 영화를 봐요. 평소 근무일과 다르게 느껴져요."
  ],
  "staycation-3": [
    "Last summer, I had three days off and decided to stay home because it was very hot. I tried a new recipe, watched a TV series, and finished a book. I also took short walks in the evening. I felt refreshed after the vacation.",
    "지난여름 사흘 휴가를 받았는데 날씨가 너무 더워 집에 있기로 했어요. 새로운 요리법을 시도하고 드라마를 보고 책 한 권을 끝냈어요. 저녁에는 짧게 산책도 했어요. 휴가 후 상쾌한 기분이 들었어요."
  ],
  "unexpected-weather": [
    "I usually check the weather before I leave home because it affects my plans. Last Saturday, I planned to go to an outdoor market with a friend. It was going to rain heavily, so we went to a shopping center instead. We had lunch and enjoyed our day.",
    "날씨가 계획에 영향을 주기 때문에 보통 집에서 나가기 전에 확인해요. 지난 토요일 친구와 야외 시장에 가려고 했어요. 비가 많이 올 예정이라 대신 쇼핑몰에 갔어요. 점심을 먹고 즐거운 하루를 보냈어요."
  ]
};
  const allQuestions = [...window.JINI_OPIC_MOCK_QUESTIONS,...window.JINI_OPIC_SURVEY_PACKS.flatMap(p=>p.questions),window.JINI_OPIC_SURVEY_UNEXPECTED];
  allQuestions.forEach(q=>{const a=imAnswers[q.id];if(a)q.im={text:a[0],ko:a[1]};});
}());
