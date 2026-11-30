/* Original conversational examples for JINI. Levels are practice guides, not score predictions. */
(function () {
  "use strict";
  function question(id, topic, en, ko, hint, expressions, sentenceKo, chunks, basic, intermediate, ih) {
    return { id, topic, en, ko, hint, expressions, sentenceKo, chunks,
      answers: { basic, intermediate, ih } };
  }
  window.JINI_OPIC_QUESTIONS = [
    question("intro", "자기소개", "Tell me a little about yourself.", "자기소개를 간단히 해 주세요.",
      "이름과 사는 곳 → 현재 하는 일 → 여가에 좋아하는 것 순서로 말해 보세요.",
      ["I'm based in ~: ~에 살고 있어요", "in my free time: 여가 시간에", "get into ~: ~에 관심을 갖게 되다"],
      "저는 서울에 살고, 작은 회사에서 일해요.", ["I live", "in Seoul,", "and I work", "at a small company."],
      "I'm Jini, and I live in Seoul. I like taking walks after work.",
      "Hi, I'm Jini, and I'm based in Seoul. I work at a small company. In my free time, I like walking around my neighborhood. It's a nice way to clear my head.",
      "Hi, I'm Jini, and I've lived in Seoul for about three years. I work at a small company, so my weekdays can get pretty busy. After work, I usually take a walk or watch a show at home. Lately, I've been getting into cooking, even though I'm still learning the basics. I'd love to get better at English so I can feel more comfortable when I travel."),
    question("routine", "자기소개 · 일상", "What does a typical weekday look like for you?", "평소 평일 하루를 어떻게 보내나요?",
      "일어나는 시간 → 출근이나 공부 → 저녁 일과 → 하루에 대한 느낌을 덧붙여 보세요.",
      ["get up: 일어나다", "head to work: 출근하다", "wind down: 긴장을 풀고 쉬다"],
      "저는 보통 7시에 일어나서 집에서 아침을 먹어요.", ["I usually", "get up at seven", "and have breakfast", "at home."],
      "I usually get up at seven. After work, I have dinner and relax at home.",
      "On weekdays, I get up around seven and have a quick breakfast. Then I take the subway to work. I usually get home around seven in the evening. After dinner, I watch a show to wind down.",
      "My weekdays are pretty predictable, but I like having a routine. I get up around seven and make coffee before heading to work. The commute takes about forty minutes, so I listen to music on the subway. Once I get home, I make something simple for dinner. If I still have some energy, I'll go for a short walk before bed."),
    question("workplace", "직장", "Tell me about the place where you work.", "일하는 곳에 대해 이야기해 주세요.",
      "직장 위치와 규모 → 맡은 일 → 동료나 분위기 중 좋은 점을 말해 보세요.",
      ["be in charge of ~: ~을 담당하다", "coworker: 직장 동료", "get along with ~: ~와 잘 지내다"],
      "우리 사무실은 지하철역 근처에 있어요.", ["Our office", "is near", "a subway station."],
      "I work in a small office near a subway station. My coworkers are friendly.",
      "My office is in downtown Seoul, close to a subway station. There are about twenty people on our team. I help customers with their orders. The work gets busy, but my coworkers are easy to talk to.",
      "I work for a small company in downtown Seoul. Our office isn't fancy, but it gets a lot of natural light. I'm mainly in charge of helping customers with their orders. What I like most is that people are willing to help each other. For example, when I first joined, a coworker sat with me every afternoon until I got used to the system."),
    question("work-break", "직장 · 점심시간", "How do you usually spend your lunch break at work?", "직장에서 점심시간을 보통 어떻게 보내나요?",
      "함께 먹는 사람 → 자주 먹는 메뉴 → 식후 활동과 그 이유를 연결해 보세요.",
      ["grab lunch: 간단히 점심을 먹다", "step outside: 잠깐 밖으로 나가다", "recharge: 기운을 되찾다"],
      "저는 동료들과 점심을 먹고 잠깐 산책해요.", ["I have lunch", "with my coworkers", "and take", "a short walk."],
      "I usually eat lunch with my coworkers. We sometimes take a short walk afterward.",
      "I normally grab lunch with two people from my team. We go to a little Korean restaurant near the office. If the weather is nice, we walk around the block afterward. That short break helps me recharge.",
      "I try to step outside during lunch because I spend most of my day at a desk. A couple of coworkers usually join me, and we take turns picking a restaurant. There's a small noodle place we keep going back to because the service is so quick. After we eat, we grab coffee and walk back slowly. It's a simple routine, but it makes the afternoon feel a lot more manageable."),
    question("weekend", "주말", "What do you usually do on weekends?", "주말에는 보통 무엇을 하나요?",
      "토요일과 일요일의 활동 → 누구와 하는지 → 주말에 중요하게 생각하는 것을 말해 보세요.",
      ["sleep in: 늦잠 자다", "catch up with friends: 친구들과 밀린 이야기를 나누다", "take it easy: 느긋하게 쉬다"],
      "토요일에는 늦잠을 자고 친구들을 만나요.", ["On Saturdays,", "I sleep in", "and meet up", "with friends."],
      "I like to sleep in on Saturdays. I usually meet a friend for coffee later in the day.",
      "My weekends are usually pretty relaxed. On Saturdays, I sleep in and catch up with friends. I save Sunday afternoon for laundry and grocery shopping. That way, I feel ready for Monday.",
      "I used to fill my weekends with plans, but these days I prefer to take it easy. On Saturday, I might meet a friend for brunch or check out a new cafe. I don't set an alarm unless I really have to. Sunday is usually my reset day, so I do laundry and get groceries. Leaving a little free time makes the whole weekend feel longer."),
    question("last-weekend", "주말 · 경험", "Tell me about something you did last weekend.", "지난 주말에 했던 일 하나를 이야기해 주세요.",
      "언제·어디서·누구와 → 구체적인 일 → 기억에 남는 순간과 느낌을 과거형으로 말해 보세요.",
      ["head out: 밖으로 나가다", "end up ~ing: 결국 ~하게 되다", "worth it: 그럴 만한 가치가 있는"],
      "지난 주말에 친구와 공원에 갔어요.", ["Last weekend,", "I went", "to the park", "with a friend."],
      "I went to the park with a friend last weekend. We had sandwiches by the river.",
      "Last Saturday, a friend and I went to a park by the river. We brought sandwiches and found a spot under a tree. We ended up talking for almost three hours. It was just what I needed after a busy week.",
      "Last weekend, I headed out to a riverside park with a friend I hadn't seen in a while. We planned to rent bikes, but the rental place had a long line. Instead, we bought sandwiches and sat under a tree near the water. We ended up talking so much that we barely noticed the time. The weather was perfect, and honestly, the change of plans worked out better than we'd expected."),
    question("hobby", "취미", "What do you enjoy doing in your free time?", "여가 시간에 무엇을 즐겨 하나요?",
      "취미 → 시작한 계기 → 하는 방법이나 빈도 → 좋아하는 이유를 말해 보세요.",
      ["be into ~: ~을 좋아하다", "try out: 해 보다", "from scratch: 처음부터 직접"],
      "저는 여가 시간에 새로운 요리를 해 보는 걸 좋아해요.", ["I like", "trying new recipes", "in my free time."],
      "I like cooking in my free time. I usually try a new recipe on Sundays.",
      "I've been into cooking lately. I started with easy dishes like pasta and fried rice. Now I try out a new recipe almost every Sunday. It's satisfying to make something tasty from scratch.",
      "Cooking has become my favorite way to spend a quiet evening. I got into it after I realized how much I was spending on takeout. At first, I followed every recipe exactly, but now I'm more comfortable changing things around. Last week, I made a tomato sauce from scratch, and it turned out surprisingly well. Even when a dish doesn't work out, I usually learn something I can use next time."),
    question("music", "취미 · 음악", "What kind of music do you like, and when do you listen to it?", "어떤 음악을 좋아하고, 언제 듣나요?",
      "음악 종류 → 듣는 상황 → 구체적인 습관 → 기분에 미치는 영향을 말해 보세요.",
      ["put on music: 음악을 틀다", "on repeat: 반복해서", "sing along: 노래를 따라 부르다"],
      "저는 출근길에 팝 음악을 들어요.", ["I listen", "to pop music", "on my way", "to work."],
      "I like pop music. I listen to it on the subway to work.",
      "I mostly listen to pop, especially songs with a catchy chorus. I put on my headphones as soon as I get on the subway. Sometimes I play the same song on repeat for days. It makes my commute feel shorter.",
      "My taste in music changes with my mood, but I always come back to pop. On my way to work, I like upbeat songs that help me wake up. When I'm cooking at home, I usually put on something slower and sing along. A friend recently sent me a playlist, and I've found a few artists I'd never heard of. Sharing music like that is a fun way to stay connected even when we're both busy."),
    question("favorite-food", "음식", "What's a food you really enjoy? Why do you like it?", "정말 좋아하는 음식은 무엇이고, 왜 좋아하나요?",
      "음식 이름 → 맛과 재료 → 먹는 상황 → 개인적인 추억을 더해 보세요.",
      ["comfort food: 먹으면 마음이 편해지는 음식", "hit the spot: 딱 먹고 싶던 맛이다", "rich broth: 진한 국물"],
      "김치찌개는 제가 가장 좋아하는 음식 중 하나예요.", ["Kimchi stew", "is one of", "my favorite foods."],
      "I really like kimchi stew. It's warm and spicy, and it goes well with rice.",
      "Kimchi stew is my go-to comfort food. I love the spicy broth and soft tofu. I usually have it with a bowl of rice on a cold day. It reminds me of dinners at my parents' house.",
      "If I had to pick one comfort food, I'd go with kimchi stew. The rich broth and a little bit of sourness from the kimchi really hit the spot. My dad used to make a big pot on weekends, and the whole kitchen would smell amazing. I make it at home now, although mine never tastes quite like his. Whenever I've had a rough day, a bowl of it makes me feel a little better."),
    question("restaurant", "음식 · 외식", "Tell me about a restaurant you like to go to.", "즐겨 가는 식당에 대해 이야기해 주세요.",
      "식당 위치와 종류 → 자주 시키는 음식 → 서비스나 분위기 → 추천 이유를 말해 보세요.",
      ["around the corner: 길모퉁이를 돌면 있는", "regular: 단골손님", "reasonably priced: 가격이 적당한"],
      "우리 집 근처에 작은 국숫집이 있어요.", ["There's", "a small noodle place", "near my home."],
      "There's a small noodle place near my home. The food is delicious, and the owner is kind.",
      "My favorite restaurant is a little noodle shop around the corner. I usually order the spicy noodles and a side of dumplings. Everything is reasonably priced. The owner even remembers my order now.",
      "There's a tiny noodle shop about five minutes from my apartment that I visit all the time. It only has six tables, so it gets packed around dinner. I usually go a little early and order spicy noodles with dumplings. The owner recognizes the regulars and always makes time for a quick chat. The food is great, but that friendly atmosphere is what keeps me coming back."),
    question("travel", "여행", "Tell me about a trip you really enjoyed.", "즐거웠던 여행에 대해 이야기해 주세요.",
      "여행지·시기·동행 → 한두 가지 활동 → 가장 좋았던 장면 → 소감을 말해 보세요.",
      ["get away: 일상에서 벗어나 여행하다", "explore: 둘러보다", "stand out: 특히 기억에 남다"],
      "저는 작년에 가족과 부산에 갔어요.", ["I went", "to Busan", "with my family", "last year."],
      "I went to Busan with my family last year. We walked on the beach and ate seafood.",
      "One trip I really enjoyed was a weekend in Busan last fall. My family and I stayed near the beach. We ate seafood and explored a local market. Watching the sunset together was the best part.",
      "Last fall, my family and I took a short trip to Busan to get away for the weekend. We stayed in a small hotel within walking distance of the beach. During the day, we explored a market and tried way more food than we'd planned to. What really stands out is sitting on the sand and watching the sky turn orange. Nobody was checking their phone, and we just talked until it got dark. I'd happily go back for another weekend like that."),
    question("travel-problem", "여행 · 돌발 상황", "Have you ever had a problem while traveling? What happened?", "여행 중 문제가 생긴 적이 있나요? 어떤 일이 있었나요?",
      "여행 상황 → 생긴 문제 → 해결을 위해 한 일 → 결과와 배운 점을 이야기해 보세요.",
      ["miss a train: 기차를 놓치다", "figure out: 알아내다, 해결하다", "leave extra time: 시간을 넉넉히 잡다"],
      "저는 기차를 놓쳐서 다음 기차를 탔어요.", ["I missed my train,", "so I took", "the next one."],
      "I once missed a train during a trip. I asked for help and took the next one.",
      "I missed my train on a trip last summer. I had gone to the wrong platform by mistake. A station employee helped me change my ticket. I arrived an hour late, but the rest of the trip went well.",
      "On a trip last summer, I mixed up the platform numbers and missed my train. I felt pretty stressed because my friend was already waiting at our destination. I found a station employee and asked how to change my ticket. Luckily, there was another train an hour later, and I was able to get a seat. I called my friend, grabbed a coffee, and waited near the correct platform this time. Since then, I've made a point of leaving extra time at unfamiliar stations."),
    question("home", "집", "Describe the home you live in.", "현재 살고 있는 집을 설명해 주세요.",
      "집의 형태와 위치 → 방이나 공간 구성 → 가장 좋아하는 공간과 이유를 말해 보세요.",
      ["cozy: 아늑한", "living room: 거실", "get plenty of sunlight: 햇빛이 잘 들다"],
      "우리 집은 작지만 햇빛이 잘 들어요.", ["My apartment", "is small,", "but it gets", "plenty of sunlight."],
      "I live in a small apartment in Seoul. My favorite spot is the sofa by the window.",
      "I live in a small apartment with one bedroom. The living room gets plenty of sunlight in the afternoon. I put a sofa right by the window. That's where I like to read or have coffee.",
      "My apartment is on a quiet street about ten minutes from the subway. It has one bedroom and a small kitchen that opens into the living room. The best thing about it is the afternoon sunlight, which makes the whole place feel cozy. When I moved in, I added a few plants and a secondhand sofa by the window. It's become my favorite spot to have coffee on slow mornings."),
    question("neighborhood", "집 · 동네", "What do you like about your neighborhood?", "살고 있는 동네에서 어떤 점이 마음에 드나요?",
      "동네 분위기 → 자주 가는 장소 → 편리한 점 → 나에게 좋은 이유를 말해 보세요.",
      ["within walking distance: 걸어서 갈 수 있는 거리에", "get around: 이동하다", "a sense of community: 이웃 간의 유대감"],
      "동네에는 조용한 공원과 좋은 빵집이 있어요.", ["My neighborhood has", "a quiet park", "and a nice bakery."],
      "My neighborhood is quiet and convenient. There's a nice park just a few minutes away.",
      "What I like most about my neighborhood is how easy it is to get around. The subway, a grocery store, and a park are all within walking distance. I also love the small bakery on my street. The bread is fresh every morning.",
      "My neighborhood gives me a good balance between convenience and quiet. I can walk to the subway in ten minutes, but my street doesn't get much traffic at night. There's also a small park where I often see the same people walking their dogs. Over time, we've started saying hello to each other. Those little interactions give the area a sense of community that I didn't expect when I first moved here."),
    question("friend", "친구", "Tell me about a close friend of yours.", "친한 친구 한 명에 대해 이야기해 주세요.",
      "어떻게 만났는지 → 친구의 성격 → 함께 하는 활동 → 고마웠던 순간을 말해 보세요.",
      ["keep in touch: 연락하며 지내다", "down-to-earth: 소탈한", "count on: 의지하다"],
      "제 친구는 제가 힘들 때 항상 이야기를 들어 줘요.", ["My friend", "always listens", "when I'm having", "a hard time."],
      "My close friend Mina is funny and kind. We met in college and still talk every week.",
      "One of my closest friends is Mina, who I met in college. She's really down-to-earth and easy to talk to. We usually meet for dinner once or twice a month. Even when we're busy, we keep in touch by text.",
      "Mina and I became friends in college after we worked on a group project together. We have pretty different personalities, but we share the same sense of humor. She's the person I call when I need an honest opinion. When I was nervous about a job interview, she spent an entire evening helping me practice. We don't get to meet as often now, but I know I can always count on her."),
    question("meet-friends", "친구 · 약속", "What do you usually do when you get together with friends?", "친구들과 만나면 보통 무엇을 하나요?",
      "만나는 장소 → 주로 하는 활동 → 최근의 구체적인 예 → 좋은 점을 이야기해 보세요.",
      ["get together: 모이다", "catch up: 근황을 나누다", "lose track of time: 시간 가는 줄 모르다"],
      "친구들과 만나면 보통 저녁을 먹고 이야기를 나눠요.", ["When I meet my friends,", "we usually have dinner", "and catch up."],
      "My friends and I usually have dinner together. We like trying new places in our neighborhood.",
      "When my friends and I get together, we normally start with dinner. We take turns picking a place so we don't always eat the same thing. Afterward, we find a quiet cafe and catch up. We often lose track of time once we start talking.",
      "Getting together with my friends usually means good food and a long conversation. Since we all work different hours, we try to plan dinner at least a week ahead. Last time, one friend picked a taco place none of us had tried before. We ordered a few dishes to share and ended up staying until the restaurant was about to close. I like that we can have a great time without doing anything elaborate."),
    question("exercise", "운동", "What do you do to stay active?", "몸을 움직이고 건강을 유지하기 위해 어떤 활동을 하나요?",
      "운동 종류 → 장소와 빈도 → 시작한 이유 → 몸이나 기분의 변화를 말해 보세요.",
      ["stay active: 꾸준히 몸을 움직이다", "at my own pace: 내 속도에 맞춰", "build a habit: 습관을 들이다"],
      "저는 저녁 식사 후에 30분 정도 걸어요.", ["I walk", "for about thirty minutes", "after dinner."],
      "I walk for about thirty minutes after dinner. It helps me feel less stressed.",
      "I try to walk around my neighborhood every evening. I started because I was sitting too much at work. I don't worry about speed, so I just go at my own pace. It's become a relaxing part of my day.",
      "I'm not a big gym person, so walking is my main way to stay active. A few months ago, I noticed I felt stiff after sitting at my desk all day. I started with ten-minute walks after dinner and slowly made them longer. Now I usually walk for half an hour, and I sometimes take a longer route through the park. The biggest change is that I sleep better and feel more relaxed in the evening."),
    question("exercise-memory", "운동 · 경험", "Tell me about a memorable time you exercised outdoors.", "야외에서 운동했던 기억에 남는 경험을 이야기해 주세요.",
      "언제·어디서·누구와 → 힘들거나 재미있던 순간 → 끝난 뒤 느낌을 말해 보세요.",
      ["go hiking: 등산하다", "out of breath: 숨이 찬", "make it to the top: 정상까지 올라가다"],
      "저는 친구와 등산을 했고 경치가 정말 좋았어요.", ["I went hiking", "with a friend,", "and the view", "was amazing."],
      "I went hiking with a friend last spring. The climb was hard, but the view was amazing.",
      "Last spring, a friend invited me on a short hike. I was out of breath after the first twenty minutes. We took a few breaks and finally made it to the top. Looking out over the city made the climb worth it.",
      "A hike I took last spring really sticks in my memory. My friend said the trail was easy, but I was out of breath almost right away. She slowed down and told me there was no rush, which helped me relax. We stopped for water a few times before finally reaching the top. The city looked tiny from up there, and the cool breeze felt wonderful. I was sore the next day, but I was also proud that I'd finished."),
    question("shopping", "쇼핑", "Where do you usually shop for clothes?", "옷은 보통 어디에서 사나요?",
      "온라인 또는 매장 → 선택하는 이유 → 살 때 확인하는 것 → 나만의 습관을 말해 보세요.",
      ["try on: 입어 보다", "fit well: 몸에 잘 맞다", "browse: 둘러보다"],
      "저는 옷을 사기 전에 입어 보는 걸 좋아해요.", ["I like", "to try on clothes", "before I buy them."],
      "I usually buy clothes at a mall near my home. I like trying things on before I buy them.",
      "I browse online, but I usually buy clothes in stores. It's easier to check whether something fits well. There's a mall near my home with a few brands I like. I tend to buy simple pieces that I can wear to work.",
      "I do a lot of browsing online, but I still prefer buying clothes in person. Sizes can vary so much that I don't trust the label alone. I usually go to a mall near my home and try on a few things before deciding. A while ago, I bought a jacket online that looked great in the photos but felt uncomfortable around the shoulders. Returning it was such a hassle that now I make the extra trip to the store."),
    question("shopping-problem", "쇼핑 · 교환 경험", "Tell me about a time you returned or exchanged something you bought.", "산 물건을 반품하거나 교환했던 경험을 이야기해 주세요.",
      "산 물건 → 문제가 된 점 → 직원에게 요청한 내용 → 처리 결과와 느낌을 말해 보세요.",
      ["receipt: 영수증", "exchange A for B: A를 B로 교환하다", "a size up: 한 치수 더 큰 것"],
      "신발이 너무 작아서 더 큰 사이즈로 교환했어요.", ["The shoes were too small,", "so I exchanged them", "for a bigger size."],
      "I bought a pair of shoes that were too small. I took them back and got a bigger size.",
      "I once bought sneakers that felt fine in the store but were too tight at home. The next day, I went back with the receipt. I asked if I could exchange them for a size up. The employee was helpful, and the new pair fit much better.",
      "A few months ago, I bought sneakers in a bit of a hurry. They seemed fine when I tried them on, but after wearing them around my apartment, I could feel my toes pressing against the front. I kept the box and receipt, so I went back to the store the next morning. I explained the problem and asked to try a size up. The employee brought out two sizes and let me walk around for a while. I left with a comfortable pair and learned to take my time when trying on shoes.")
  ];

  // Expanded IL practice and Korean translations for the existing intermediate and IH examples.
  const levelDetails = {
  "intro": [
    "I'm Jini. I live in Seoul and work at a small company. I like walking after work because it helps me relax.",
    "저는 지니예요. 서울에 살고 작은 회사에서 일해요. 퇴근 후 산책하면 마음이 편해져서 좋아해요.",
    "안녕하세요. 저는 지니이고 서울에 살아요. 작은 회사에서 일해요. 여가 시간에는 동네를 산책하는 걸 좋아해요. 기분을 전환하기 좋은 방법이에요.",
    "안녕하세요. 저는 지니이고 서울에 약 3년 동안 살았어요. 작은 회사에서 일해서 평일에는 꽤 바빠요. 퇴근 후에는 보통 산책하거나 집에서 프로그램을 봐요. 요즘 요리에 관심이 생겼는데 아직 기초를 배우고 있어요. 여행할 때 더 편안하게 느끼도록 영어 실력을 키우고 싶어요."
  ],
  "routine": [
    "I get up at seven and eat breakfast. Then I go to work. After dinner, I watch TV and rest.",
    "7시에 일어나 아침을 먹어요. 그다음 출근해요. 저녁 식사 후 TV를 보고 쉬어요.",
    "평일에는 7시쯤 일어나 간단히 아침을 먹어요. 지하철로 출근해요. 보통 저녁 7시쯤 집에 도착해요. 저녁 식사 후 프로그램을 보며 긴장을 풀어요.",
    "평일은 꽤 일정하지만 규칙적인 생활을 좋아해요. 7시쯤 일어나 출근 전에 커피를 만들어요. 출퇴근에 약 40분 걸려서 지하철에서 음악을 들어요. 집에 도착하면 간단한 음식을 만들어요. 기운이 남아 있으면 자기 전에 짧게 산책해요."
  ],
  "workplace": [
    "I work in a small office near the subway. I help customers. My coworkers are friendly, and I like working with them.",
    "지하철 근처 작은 사무실에서 일해요. 고객을 도와줘요. 동료들이 친절해서 함께 일하는 걸 좋아해요.",
    "사무실은 서울 도심의 지하철역 근처에 있어요. 팀에는 약 20명이 있어요. 고객의 주문을 도와줘요. 일은 바쁘지만 동료들과 이야기하기 편해요.",
    "서울 도심의 작은 회사에서 일해요. 사무실이 화려하지는 않지만 자연광이 많이 들어와요. 주로 고객의 주문을 돕는 일을 맡아요. 사람들이 서로 기꺼이 돕는 점을 가장 좋아해요. 예를 들어 처음 입사했을 때 동료가 시스템에 익숙해질 때까지 매일 오후 옆에서 도와줬어요."
  ],
  "work-break": [
    "I eat lunch with my coworkers. We go to a restaurant near the office. After lunch, we sometimes walk outside.",
    "동료들과 점심을 먹어요. 사무실 근처 식당에 가요. 점심 후에는 가끔 밖에서 산책해요.",
    "보통 팀원 두 명과 점심을 먹어요. 사무실 근처 작은 한식당에 가요. 날씨가 좋으면 식사 후 주변을 걸어요. 그 짧은 휴식이 재충전에 도움이 돼요.",
    "하루 대부분을 책상에서 보내서 점심시간에는 밖에 나가려고 해요. 동료 두어 명이 보통 함께하고 돌아가며 식당을 골라요. 서비스가 빨라서 계속 가는 작은 국숫집이 있어요. 식사 후 커피를 사서 천천히 돌아와요. 간단한 일상이지만 오후를 훨씬 수월하게 만들어 줘요."
  ],
  "weekend": [
    "I sleep late on Saturdays. I meet a friend for coffee in the afternoon. On Sundays, I clean my home and rest.",
    "토요일에는 늦잠을 자요. 오후에 친구를 만나 커피를 마셔요. 일요일에는 집을 청소하고 쉬어요.",
    "주말에는 보통 여유롭게 지내요. 토요일에는 늦잠을 자고 친구들의 근황을 들어요. 일요일 오후는 빨래와 장보기에 써요. 그러면 월요일을 준비한 느낌이 들어요.",
    "예전에는 주말 일정을 꽉 채웠지만 요즘은 여유롭게 보내는 걸 좋아해요. 토요일에는 친구를 만나 브런치를 먹거나 새 카페에 가기도 해요. 꼭 필요하지 않으면 알람을 맞추지 않아요. 일요일은 재정비하는 날이라 빨래하고 장을 봐요. 여유 시간을 남겨 두면 주말이 더 길게 느껴져요."
  ],
  "last-weekend": [
    "Last weekend, I went to a park with a friend. We ate sandwiches by the river. We talked for a long time and had fun.",
    "지난 주말 친구와 공원에 갔어요. 강가에서 샌드위치를 먹었어요. 오랫동안 이야기하며 즐거운 시간을 보냈어요.",
    "지난 토요일 친구와 강가 공원에 갔어요. 샌드위치를 가져가 나무 아래 자리를 잡았어요. 결국 거의 세 시간 동안 이야기했어요. 바쁜 한 주를 보낸 뒤 딱 필요한 시간이었어요.",
    "지난 주말 오랫동안 못 만난 친구와 강가 공원에 갔어요. 자전거를 빌리려고 했지만 대여소에 줄이 길었어요. 대신 샌드위치를 사서 물가의 나무 아래 앉았어요. 이야기하다 보니 시간이 가는 줄도 몰랐어요. 날씨도 완벽했고, 솔직히 계획을 바꾼 게 예상보다 더 좋았어요."
  ],
  "hobby": [
    "I like cooking in my free time. I make easy dishes like pasta. I try a new recipe on Sundays because cooking is fun.",
    "여가 시간에 요리하는 걸 좋아해요. 파스타 같은 쉬운 음식을 만들어요. 요리가 재미있어서 일요일에 새로운 요리법을 시도해요.",
    "요즘 요리에 빠져 있어요. 파스타와 볶음밥 같은 쉬운 음식으로 시작했어요. 이제 거의 매주 일요일 새 요리법을 시도해요. 처음부터 직접 맛있는 음식을 만들면 뿌듯해요.",
    "요리는 조용한 저녁을 보내는 가장 좋아하는 방법이 됐어요. 포장 음식에 돈을 많이 쓰는 걸 깨닫고 시작했어요. 처음에는 요리법을 정확히 따랐지만 이제는 조금씩 바꾸는 게 편해요. 지난주 토마토소스를 처음부터 만들었는데 예상보다 잘됐어요. 음식이 잘되지 않아도 대개 다음에 활용할 것을 배워요."
  ],
  "music": [
    "I like pop music. I listen to it on the subway. Fast songs make me feel happy and give me energy.",
    "팝 음악을 좋아해요. 지하철에서 들어요. 빠른 노래는 기분을 좋게 하고 활력을 줘요.",
    "주로 팝 음악, 특히 귀에 잘 들어오는 후렴구가 있는 노래를 들어요. 지하철에 타자마자 헤드폰을 써요. 가끔 며칠 동안 같은 노래를 반복해서 들어요. 출퇴근 시간이 짧게 느껴져요.",
    "음악 취향은 기분에 따라 달라지지만 결국 팝으로 돌아와요. 출근길에는 잠을 깨워 주는 신나는 노래를 좋아해요. 집에서 요리할 때는 느린 곡을 틀고 따라 부르는 편이에요. 최근 친구가 재생 목록을 보내 줘서 처음 듣는 가수들을 발견했어요. 바쁠 때도 음악을 공유하면 재미있게 연락을 유지할 수 있어요."
  ],
  "favorite-food": [
    "I love kimchi stew. It is hot and spicy, and I eat it with rice. I often have it on cold days.",
    "김치찌개를 정말 좋아해요. 따뜻하고 매콤해서 밥과 함께 먹어요. 추운 날 자주 먹어요.",
    "김치찌개는 제가 즐겨 먹는 위로 음식이에요. 매콤한 국물과 부드러운 두부가 좋아요. 추운 날 보통 밥 한 그릇과 함께 먹어요. 부모님 댁에서 먹던 저녁이 떠올라요.",
    "위로가 되는 음식 하나를 고르라면 김치찌개를 선택할 거예요. 진한 국물과 김치의 약간 신맛이 딱 좋아요. 아버지가 주말마다 큰 냄비에 끓이셨고 부엌에는 맛있는 냄새가 가득했어요. 이제 집에서 직접 만들지만 아버지의 맛과는 조금 달라요. 힘든 날에는 한 그릇 먹으면 기분이 조금 좋아져요."
  ],
  "restaurant": [
    "I like a small noodle shop near my home. I usually order noodles and dumplings. The food is good and not expensive.",
    "집 근처 작은 국숫집을 좋아해요. 보통 국수와 만두를 주문해요. 음식은 맛있고 비싸지 않아요.",
    "제가 가장 좋아하는 식당은 모퉁이에 있는 작은 국숫집이에요. 보통 매운 국수와 만두를 주문해요. 모든 음식이 합리적인 가격이에요. 이제 사장님은 제 주문을 기억하기도 해요.",
    "아파트에서 약 5분 거리에 자주 가는 아주 작은 국숫집이 있어요. 테이블이 여섯 개뿐이라 저녁에는 꽉 차요. 보통 조금 일찍 가서 매운 국수와 만두를 주문해요. 사장님은 단골손님을 알아보고 항상 잠깐씩 대화하세요. 음식도 훌륭하지만 친근한 분위기 때문에 계속 가게 돼요."
  ],
  "travel": [
    "Last year, I went to Busan with my family. We walked on the beach and ate seafood. I enjoyed the trip a lot.",
    "작년에 가족과 부산에 갔어요. 해변을 걷고 해산물을 먹었어요. 여행이 정말 즐거웠어요.",
    "정말 즐거웠던 여행 중 하나는 지난가을 부산 주말여행이에요. 가족과 해변 근처에 묵었어요. 해산물을 먹고 지역 시장을 둘러봤어요. 함께 일몰을 본 것이 가장 좋았어요.",
    "지난가을 가족과 주말에 잠시 일상을 벗어나 부산으로 여행을 갔어요. 해변까지 걸어갈 수 있는 작은 호텔에 묵었어요. 낮에는 시장을 둘러보고 계획보다 훨씬 많은 음식을 맛봤어요. 가장 기억나는 순간은 모래 위에 앉아 하늘이 주황색으로 변하는 걸 지켜본 일이에요. 아무도 휴대폰을 보지 않고 어두워질 때까지 이야기했어요. 그런 주말을 다시 보내고 싶어요."
  ],
  "travel-problem": [
    "I missed a train on a trip last summer. A station worker helped me. I changed my ticket and took the next train.",
    "지난여름 여행 중 기차를 놓쳤어요. 역 직원이 도와줬어요. 표를 바꾸고 다음 기차를 탔어요.",
    "지난여름 여행 중 기차를 놓쳤어요. 실수로 다른 승강장에 갔었어요. 역 직원이 표를 변경하도록 도와줬어요. 한 시간 늦게 도착했지만 나머지 여행은 잘됐어요.",
    "지난여름 여행 중 승강장 번호를 혼동해서 기차를 놓쳤어요. 친구가 목적지에서 이미 기다리고 있어서 꽤 스트레스를 받았어요. 역 직원을 찾아 표를 바꾸는 방법을 물었어요. 다행히 한 시간 뒤 다른 기차가 있었고 좌석을 구할 수 있었어요. 친구에게 전화하고 커피를 사서 이번에는 올바른 승강장 근처에서 기다렸어요. 그 뒤로 낯선 역에서는 시간을 여유 있게 잡으려고 해요."
  ],
  "home": [
    "I live in a small apartment in Seoul. My living room has a sofa by the window. I like sitting there and drinking coffee.",
    "서울의 작은 아파트에 살아요. 거실에는 창가 소파가 있어요. 거기에 앉아 커피를 마시는 것을 좋아해요.",
    "침실 하나가 있는 작은 아파트에 살아요. 오후에 거실에 햇빛이 많이 들어와요. 창가에 소파를 놓았어요. 그곳에서 책을 읽거나 커피를 마시는 걸 좋아해요.",
    "아파트는 지하철에서 약 10분 떨어진 조용한 거리에 있어요. 침실 하나와 거실로 이어지는 작은 주방이 있어요. 가장 좋은 점은 오후 햇빛으로 집 전체가 아늑해진다는 거예요. 이사 왔을 때 식물 몇 개와 중고 소파를 창가에 놓았어요. 여유로운 아침에 커피를 마시는 가장 좋아하는 장소가 됐어요."
  ],
  "neighborhood": [
    "My neighborhood is quiet and convenient. There is a park and a store near my home. I often walk to the park after dinner.",
    "저희 동네는 조용하고 편리해요. 집 근처에 공원과 가게가 있어요. 저녁 식사 후 공원까지 자주 걸어요.",
    "동네에서 가장 좋은 점은 이동하기 편하다는 거예요. 지하철역, 식료품점, 공원이 모두 걸어갈 거리에 있어요. 제가 사는 거리의 작은 빵집도 좋아해요. 매일 아침 빵이 신선해요.",
    "저희 동네는 편리함과 조용함의 균형이 좋아요. 지하철역까지 10분 걸리지만 밤에는 제가 사는 길에 차량이 많지 않아요. 작은 공원도 있는데 개를 산책시키는 같은 사람들을 자주 봐요. 시간이 지나면서 서로 인사를 하기 시작했어요. 그런 작은 교류가 처음 이사 왔을 때 예상하지 못했던 공동체 느낌을 줘요."
  ],
  "friend": [
    "My close friend is Mina. We met in college. She is kind and funny, and we talk every week.",
    "친한 친구는 미나예요. 대학에서 만났어요. 친절하고 재미있어서 매주 이야기해요.",
    "가장 친한 친구 중 한 명은 대학에서 만난 미나예요. 소탈하고 이야기하기 편해요. 보통 한 달에 한두 번 저녁을 함께 먹어요. 바쁠 때도 문자로 연락해요.",
    "미나와 저는 대학에서 조별 과제를 함께 하며 친구가 됐어요. 성격은 꽤 다르지만 유머 감각이 비슷해요. 솔직한 의견이 필요할 때 연락하는 사람이에요. 제가 면접 때문에 긴장했을 때 미나는 저녁 내내 연습을 도와줬어요. 이제 자주 만나지는 못하지만 언제든 의지할 수 있다는 걸 알아요."
  ],
  "meet-friends": [
    "My friends and I usually have dinner together. We try new restaurants near home. After dinner, we talk at a cafe.",
    "친구들과 보통 저녁을 함께 먹어요. 집 근처 새 식당에 가 봐요. 저녁 후 카페에서 이야기해요.",
    "친구들과 만나면 보통 저녁 식사부터 해요. 늘 같은 음식을 먹지 않도록 돌아가며 장소를 골라요. 이후 조용한 카페를 찾아 근황을 나눠요. 대화를 시작하면 시간 가는 줄 모를 때가 많아요.",
    "친구들과 만나면 보통 맛있는 음식과 긴 대화가 함께해요. 모두 근무 시간이 달라 적어도 일주일 전에 저녁 약속을 잡으려고 해요. 지난번에는 친구 한 명이 아무도 가 본 적 없는 타코 식당을 골랐어요. 여러 음식을 주문해 나눠 먹고 식당이 문을 닫을 때까지 머물렀어요. 특별한 일을 하지 않아도 즐거운 시간을 보낼 수 있다는 게 좋아요."
  ],
  "exercise": [
    "I walk for about thirty minutes after dinner. I usually walk near my home. It helps me feel less stressed.",
    "저녁 식사 후 약 30분 동안 걸어요. 보통 집 근처에서 걸어요. 스트레스를 줄이는 데 도움이 돼요.",
    "매일 저녁 동네를 걸으려고 해요. 직장에서 너무 오래 앉아 있어서 시작했어요. 속도는 신경 쓰지 않고 제 속도로 걸어요. 하루 중 편안한 시간이 됐어요.",
    "헬스장에 자주 가는 편은 아니라 걷기가 주된 운동이에요. 몇 달 전 하루 종일 책상에 앉아 있으면 몸이 뻣뻣하다는 걸 느꼈어요. 저녁 식사 후 10분씩 걷기 시작해서 조금씩 늘렸어요. 이제는 보통 30분 정도 걷고 가끔 공원을 지나는 더 긴 길을 택해요. 가장 큰 변화는 잠을 더 잘 자고 저녁에 더 편안하다는 거예요."
  ],
  "exercise-memory": [
    "Last spring, I went hiking with a friend. The hike was hard, so we took a few breaks. The view at the top was beautiful.",
    "지난봄 친구와 등산했어요. 힘들어서 몇 번 쉬었어요. 정상의 경치가 아름다웠어요.",
    "지난봄 친구가 짧은 등산에 초대했어요. 처음 20분이 지나니 숨이 찼어요. 몇 번 쉬고 마침내 정상에 도착했어요. 도시를 내려다보니 힘들게 오른 보람이 있었어요.",
    "지난봄 등산이 기억에 남아요. 친구는 쉬운 길이라고 했지만 거의 바로 숨이 찼어요. 친구가 속도를 줄이고 서두를 필요 없다고 말해 줘서 마음이 편해졌어요. 물을 마시려고 몇 번 멈춘 뒤 마침내 정상에 도착했어요. 위에서 보니 도시가 작게 보였고 시원한 바람이 좋았어요. 다음 날 몸은 쑤셨지만 끝까지 해낸 것이 자랑스러웠어요."
  ],
  "shopping": [
    "I buy clothes at a mall near my home. I try them on before I buy them. I like simple and comfortable clothes.",
    "집 근처 쇼핑몰에서 옷을 사요. 사기 전에 입어 봐요. 단순하고 편한 옷을 좋아해요.",
    "온라인으로 둘러보지만 보통 매장에서 옷을 사요. 옷이 잘 맞는지 확인하기 더 쉬워요. 집 근처 쇼핑몰에 좋아하는 브랜드가 몇 개 있어요. 출근할 때 입을 수 있는 단순한 옷을 사는 편이에요.",
    "온라인으로 많이 둘러보지만 여전히 직접 옷을 사는 걸 선호해요. 사이즈 차이가 커서 표시만 믿지 않아요. 보통 집 근처 쇼핑몰에 가서 몇 가지를 입어 본 뒤 결정해요. 얼마 전 온라인에서 사진은 훌륭했지만 어깨가 불편한 재킷을 샀어요. 반품이 너무 번거로워서 이제는 시간을 더 들여 매장에 가요."
  ],
  "shopping-problem": [
    "I bought shoes that were too small. I took the receipt to the store. The worker helped me get a bigger pair.",
    "너무 작은 신발을 샀어요. 영수증을 가게에 가져갔어요. 직원이 더 큰 신발로 바꿀 수 있도록 도와줬어요.",
    "매장에서는 괜찮았지만 집에서는 너무 꽉 끼는 운동화를 산 적이 있어요. 다음 날 영수증을 가지고 돌아갔어요. 한 사이즈 큰 것으로 교환할 수 있는지 물었어요. 직원이 친절했고 새 신발은 훨씬 잘 맞았어요.",
    "몇 달 전 서둘러 운동화를 샀어요. 입어 볼 때는 괜찮아 보였지만 집 안에서 신어 보니 발가락이 앞부분에 눌렸어요. 상자와 영수증을 보관해서 다음 날 아침 매장에 돌아갔어요. 문제를 설명하고 한 사이즈 큰 신발을 신어 보고 싶다고 했어요. 직원이 두 가지 사이즈를 가져와 잠시 걸어 보게 해 줬어요. 편한 신발을 가지고 나왔고 신발을 신어 볼 때 여유를 가져야 한다는 걸 배웠어요."
  ]
};
  window.JINI_OPIC_QUESTIONS.forEach(q=>{const a=levelDetails[q.id];if(a){q.answers.ilExpanded=a[0];q.answerTranslations={il:a[1],im:a[2],ih:a[3]};}});
}());
