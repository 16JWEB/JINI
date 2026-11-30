/* JINI OPIc shared source of truth. Original practice, not official exam content.
   Stable studyId and examId preserve legacy saved records; related prompt variants are deliberately retained. */
(function(){
  "use strict";
  const records=[
  {
    "id": "intro",
    "studyId": "intro",
    "examId": "basic-intro",
    "source": "basic",
    "topic": "자기소개",
    "category": "자기소개",
    "type": "자기소개",
    "en": "Tell me a little about yourself.",
    "ko": "자기소개를 간단히 해 주세요.",
    "hint": "이름과 사는 곳 → 현재 하는 일 → 여가에 좋아하는 것 순서로 말해 보세요.",
    "expressions": [
      "I'm based in ~: ~에 살고 있어요",
      "in my free time: 여가 시간에",
      "get into ~: ~에 관심을 갖게 되다"
    ],
    "foundation": {
      "text": "I'm Jini, and I live in Seoul. I like taking walks after work.",
      "ko": "저는 지니이고 서울에 살아요. 퇴근 후에는 산책하는 걸 좋아해요."
    },
    "answers": {
      "il": {
        "text": "I'm Jini. I live in Seoul and work at a small company. I like walking after work because it helps me relax.",
        "ko": "저는 지니예요. 서울에 살고 작은 회사에서 일해요. 퇴근 후 산책하면 마음이 편해져서 좋아해요."
      },
      "im": {
        "text": "Hi, I'm Jini, and I'm based in Seoul. I work at a small company. In my free time, I like walking around my neighborhood. It's a nice way to clear my head.",
        "ko": "안녕하세요. 저는 지니이고 서울에 살아요. 작은 회사에서 일해요. 여가 시간에는 동네를 산책하는 걸 좋아해요. 기분을 전환하기 좋은 방법이에요."
      },
      "ih": {
        "text": "Hi, I'm Jini, and I've lived in Seoul for about three years. I work at a small company, so my weekdays can get pretty busy. After work, I usually take a walk or watch a show at home. Lately, I've been getting into cooking, even though I'm still learning the basics. I'd love to get better at English so I can feel more comfortable when I travel.",
        "ko": "안녕하세요. 저는 지니이고 서울에 약 3년 동안 살았어요. 작은 회사에서 일해서 평일에는 꽤 바빠요. 퇴근 후에는 보통 산책하거나 집에서 프로그램을 봐요. 요즘 요리에 관심이 생겼는데 아직 기초를 배우고 있어요. 여행할 때 더 편안하게 느끼도록 영어 실력을 키우고 싶어요."
      }
    }
  },
  {
    "id": "routine",
    "studyId": "routine",
    "examId": "basic-routine",
    "source": "basic",
    "topic": "자기소개 · 일상",
    "category": "일상",
    "type": "일상",
    "en": "What does a typical weekday look like for you?",
    "ko": "평소 평일 하루를 어떻게 보내나요?",
    "hint": "일어나는 시간 → 출근이나 공부 → 저녁 일과 → 하루에 대한 느낌을 덧붙여 보세요.",
    "expressions": [
      "get up: 일어나다",
      "head to work: 출근하다",
      "wind down: 긴장을 풀고 쉬다"
    ],
    "foundation": {
      "text": "I usually get up at seven. After work, I have dinner and relax at home.",
      "ko": "저는 보통 일곱 시에 일어나요. 퇴근 후에는 저녁을 먹고 집에서 쉬어요."
    },
    "answers": {
      "il": {
        "text": "I get up at seven and eat breakfast. Then I go to work. After dinner, I watch TV and rest.",
        "ko": "7시에 일어나 아침을 먹어요. 그다음 출근해요. 저녁 식사 후 TV를 보고 쉬어요."
      },
      "im": {
        "text": "On weekdays, I get up around seven and have a quick breakfast. Then I take the subway to work. I usually get home around seven in the evening. After dinner, I watch a show to wind down.",
        "ko": "평일에는 7시쯤 일어나 간단히 아침을 먹어요. 지하철로 출근해요. 보통 저녁 7시쯤 집에 도착해요. 저녁 식사 후 프로그램을 보며 긴장을 풀어요."
      },
      "ih": {
        "text": "My weekdays are pretty predictable, but I like having a routine. I get up around seven and make coffee before heading to work. The commute takes about forty minutes, so I listen to music on the subway. Once I get home, I make something simple for dinner. If I still have some energy, I'll go for a short walk before bed.",
        "ko": "평일은 꽤 일정하지만 규칙적인 생활을 좋아해요. 7시쯤 일어나 출근 전에 커피를 만들어요. 출퇴근에 약 40분 걸려서 지하철에서 음악을 들어요. 집에 도착하면 간단한 음식을 만들어요. 기운이 남아 있으면 자기 전에 짧게 산책해요."
      }
    }
  },
  {
    "id": "workplace",
    "studyId": "workplace",
    "examId": "basic-workplace",
    "source": "basic",
    "topic": "직장",
    "category": "직장",
    "type": "묘사",
    "en": "Tell me about the place where you work.",
    "ko": "일하는 곳에 대해 이야기해 주세요.",
    "hint": "직장 위치와 규모 → 맡은 일 → 동료나 분위기 중 좋은 점을 말해 보세요.",
    "expressions": [
      "be in charge of ~: ~을 담당하다",
      "coworker: 직장 동료",
      "get along with ~: ~와 잘 지내다"
    ],
    "foundation": {
      "text": "I work in a small office near a subway station. My coworkers are friendly.",
      "ko": "저는 지하철역 근처의 작은 사무실에서 일해요. 동료들이 친절해요."
    },
    "answers": {
      "il": {
        "text": "I work in a small office near the subway. I help customers. My coworkers are friendly, and I like working with them.",
        "ko": "지하철 근처 작은 사무실에서 일해요. 고객을 도와줘요. 동료들이 친절해서 함께 일하는 걸 좋아해요."
      },
      "im": {
        "text": "My office is in downtown Seoul, close to a subway station. There are about twenty people on our team. I help customers with their orders. The work gets busy, but my coworkers are easy to talk to.",
        "ko": "사무실은 서울 도심의 지하철역 근처에 있어요. 팀에는 약 20명이 있어요. 고객의 주문을 도와줘요. 일은 바쁘지만 동료들과 이야기하기 편해요."
      },
      "ih": {
        "text": "I work for a small company in downtown Seoul. Our office isn't fancy, but it gets a lot of natural light. I'm mainly in charge of helping customers with their orders. What I like most is that people are willing to help each other. For example, when I first joined, a coworker sat with me every afternoon until I got used to the system.",
        "ko": "서울 도심의 작은 회사에서 일해요. 사무실이 화려하지는 않지만 자연광이 많이 들어와요. 주로 고객의 주문을 돕는 일을 맡아요. 사람들이 서로 기꺼이 돕는 점을 가장 좋아해요. 예를 들어 처음 입사했을 때 동료가 시스템에 익숙해질 때까지 매일 오후 옆에서 도와줬어요."
      }
    }
  },
  {
    "id": "work-break",
    "studyId": "work-break",
    "examId": "basic-work-break",
    "source": "basic",
    "topic": "직장 · 점심시간",
    "category": "직장",
    "type": "일상",
    "en": "How do you usually spend your lunch break at work?",
    "ko": "직장에서 점심시간을 보통 어떻게 보내나요?",
    "hint": "함께 먹는 사람 → 자주 먹는 메뉴 → 식후 활동과 그 이유를 연결해 보세요.",
    "expressions": [
      "grab lunch: 간단히 점심을 먹다",
      "step outside: 잠깐 밖으로 나가다",
      "recharge: 기운을 되찾다"
    ],
    "foundation": {
      "text": "I usually eat lunch with my coworkers. We sometimes take a short walk afterward.",
      "ko": "저는 보통 동료들과 점심을 먹어요. 식사 후에는 가끔 짧게 산책해요."
    },
    "answers": {
      "il": {
        "text": "I eat lunch with my coworkers. We go to a restaurant near the office. After lunch, we sometimes walk outside.",
        "ko": "동료들과 점심을 먹어요. 사무실 근처 식당에 가요. 점심 후에는 가끔 밖에서 산책해요."
      },
      "im": {
        "text": "I normally grab lunch with two people from my team. We go to a little Korean restaurant near the office. If the weather is nice, we walk around the block afterward. That short break helps me recharge.",
        "ko": "보통 팀원 두 명과 점심을 먹어요. 사무실 근처 작은 한식당에 가요. 날씨가 좋으면 식사 후 주변을 걸어요. 그 짧은 휴식이 재충전에 도움이 돼요."
      },
      "ih": {
        "text": "I try to step outside during lunch because I spend most of my day at a desk. A couple of coworkers usually join me, and we take turns picking a restaurant. There's a small noodle place we keep going back to because the service is so quick. After we eat, we grab coffee and walk back slowly. It's a simple routine, but it makes the afternoon feel a lot more manageable.",
        "ko": "하루 대부분을 책상에서 보내서 점심시간에는 밖에 나가려고 해요. 동료 두어 명이 보통 함께하고 돌아가며 식당을 골라요. 서비스가 빨라서 계속 가는 작은 국숫집이 있어요. 식사 후 커피를 사서 천천히 돌아와요. 간단한 일상이지만 오후를 훨씬 수월하게 만들어 줘요."
      }
    }
  },
  {
    "id": "weekend",
    "studyId": "weekend",
    "examId": "basic-weekend",
    "source": "basic",
    "topic": "주말",
    "category": "일상",
    "type": "일상",
    "en": "What do you usually do on weekends?",
    "ko": "주말에는 보통 무엇을 하나요?",
    "hint": "토요일과 일요일의 활동 → 누구와 하는지 → 주말에 중요하게 생각하는 것을 말해 보세요.",
    "expressions": [
      "sleep in: 늦잠 자다",
      "catch up with friends: 친구들과 밀린 이야기를 나누다",
      "take it easy: 느긋하게 쉬다"
    ],
    "foundation": {
      "text": "I like to sleep in on Saturdays. I usually meet a friend for coffee later in the day.",
      "ko": "저는 토요일에 늦잠 자는 걸 좋아해요. 보통 오후에는 친구를 만나 커피를 마셔요."
    },
    "answers": {
      "il": {
        "text": "I sleep late on Saturdays. I meet a friend for coffee in the afternoon. On Sundays, I clean my home and rest.",
        "ko": "토요일에는 늦잠을 자요. 오후에 친구를 만나 커피를 마셔요. 일요일에는 집을 청소하고 쉬어요."
      },
      "im": {
        "text": "My weekends are usually pretty relaxed. On Saturdays, I sleep in and catch up with friends. I save Sunday afternoon for laundry and grocery shopping. That way, I feel ready for Monday.",
        "ko": "주말에는 보통 여유롭게 지내요. 토요일에는 늦잠을 자고 친구들의 근황을 들어요. 일요일 오후는 빨래와 장보기에 써요. 그러면 월요일을 준비한 느낌이 들어요."
      },
      "ih": {
        "text": "I used to fill my weekends with plans, but these days I prefer to take it easy. On Saturday, I might meet a friend for brunch or check out a new cafe. I don't set an alarm unless I really have to. Sunday is usually my reset day, so I do laundry and get groceries. Leaving a little free time makes the whole weekend feel longer.",
        "ko": "예전에는 주말 일정을 꽉 채웠지만 요즘은 여유롭게 보내는 걸 좋아해요. 토요일에는 친구를 만나 브런치를 먹거나 새 카페에 가기도 해요. 꼭 필요하지 않으면 알람을 맞추지 않아요. 일요일은 재정비하는 날이라 빨래하고 장을 봐요. 여유 시간을 남겨 두면 주말이 더 길게 느껴져요."
      }
    }
  },
  {
    "id": "last-weekend",
    "studyId": "last-weekend",
    "examId": "basic-last-weekend",
    "source": "basic",
    "topic": "주말 · 경험",
    "category": "일상",
    "type": "과거 경험",
    "en": "Tell me about something you did last weekend.",
    "ko": "지난 주말에 했던 일 하나를 이야기해 주세요.",
    "hint": "언제·어디서·누구와 → 구체적인 일 → 기억에 남는 순간과 느낌을 과거형으로 말해 보세요.",
    "expressions": [
      "head out: 밖으로 나가다",
      "end up ~ing: 결국 ~하게 되다",
      "worth it: 그럴 만한 가치가 있는"
    ],
    "foundation": {
      "text": "I went to the park with a friend last weekend. We had sandwiches by the river.",
      "ko": "지난 주말에는 친구와 공원에 갔어요. 강가에서 샌드위치를 먹었어요."
    },
    "answers": {
      "il": {
        "text": "Last weekend, I went to a park with a friend. We ate sandwiches by the river. We talked for a long time and had fun.",
        "ko": "지난 주말 친구와 공원에 갔어요. 강가에서 샌드위치를 먹었어요. 오랫동안 이야기하며 즐거운 시간을 보냈어요."
      },
      "im": {
        "text": "Last Saturday, a friend and I went to a park by the river. We brought sandwiches and found a spot under a tree. We ended up talking for almost three hours. It was just what I needed after a busy week.",
        "ko": "지난 토요일 친구와 강가 공원에 갔어요. 샌드위치를 가져가 나무 아래 자리를 잡았어요. 결국 거의 세 시간 동안 이야기했어요. 바쁜 한 주를 보낸 뒤 딱 필요한 시간이었어요."
      },
      "ih": {
        "text": "Last weekend, I headed out to a riverside park with a friend I hadn't seen in a while. We planned to rent bikes, but the rental place had a long line. Instead, we bought sandwiches and sat under a tree near the water. We ended up talking so much that we barely noticed the time. The weather was perfect, and honestly, the change of plans worked out better than we'd expected.",
        "ko": "지난 주말 오랫동안 못 만난 친구와 강가 공원에 갔어요. 자전거를 빌리려고 했지만 대여소에 줄이 길었어요. 대신 샌드위치를 사서 물가의 나무 아래 앉았어요. 이야기하다 보니 시간이 가는 줄도 몰랐어요. 날씨도 완벽했고, 솔직히 계획을 바꾼 게 예상보다 더 좋았어요."
      }
    }
  },
  {
    "id": "hobby",
    "studyId": "hobby",
    "examId": "basic-hobby",
    "source": "basic",
    "topic": "취미",
    "category": "취미",
    "type": "일상",
    "en": "What do you enjoy doing in your free time?",
    "ko": "여가 시간에 무엇을 즐겨 하나요?",
    "hint": "취미 → 시작한 계기 → 하는 방법이나 빈도 → 좋아하는 이유를 말해 보세요.",
    "expressions": [
      "be into ~: ~을 좋아하다",
      "try out: 해 보다",
      "from scratch: 처음부터 직접"
    ],
    "foundation": {
      "text": "I like cooking in my free time. I usually try a new recipe on Sundays.",
      "ko": "저는 여가 시간에 요리하는 걸 좋아해요. 보통 일요일마다 새로운 요리법을 시도해요."
    },
    "answers": {
      "il": {
        "text": "I like cooking in my free time. I make easy dishes like pasta. I try a new recipe on Sundays because cooking is fun.",
        "ko": "여가 시간에 요리하는 걸 좋아해요. 파스타 같은 쉬운 음식을 만들어요. 요리가 재미있어서 일요일에 새로운 요리법을 시도해요."
      },
      "im": {
        "text": "I've been into cooking lately. I started with easy dishes like pasta and fried rice. Now I try out a new recipe almost every Sunday. It's satisfying to make something tasty from scratch.",
        "ko": "요즘 요리에 빠져 있어요. 파스타와 볶음밥 같은 쉬운 음식으로 시작했어요. 이제 거의 매주 일요일 새 요리법을 시도해요. 처음부터 직접 맛있는 음식을 만들면 뿌듯해요."
      },
      "ih": {
        "text": "Cooking has become my favorite way to spend a quiet evening. I got into it after I realized how much I was spending on takeout. At first, I followed every recipe exactly, but now I'm more comfortable changing things around. Last week, I made a tomato sauce from scratch, and it turned out surprisingly well. Even when a dish doesn't work out, I usually learn something I can use next time.",
        "ko": "요리는 조용한 저녁을 보내는 가장 좋아하는 방법이 됐어요. 포장 음식에 돈을 많이 쓰는 걸 깨닫고 시작했어요. 처음에는 요리법을 정확히 따랐지만 이제는 조금씩 바꾸는 게 편해요. 지난주 토마토소스를 처음부터 만들었는데 예상보다 잘됐어요. 음식이 잘되지 않아도 대개 다음에 활용할 것을 배워요."
      }
    }
  },
  {
    "id": "music",
    "studyId": "music",
    "examId": "basic-music",
    "source": "basic",
    "topic": "취미 · 음악",
    "category": "음악 감상",
    "type": "일상",
    "en": "What kind of music do you like, and when do you listen to it?",
    "ko": "어떤 음악을 좋아하고, 언제 듣나요?",
    "hint": "음악 종류 → 듣는 상황 → 구체적인 습관 → 기분에 미치는 영향을 말해 보세요.",
    "expressions": [
      "put on music: 음악을 틀다",
      "on repeat: 반복해서",
      "sing along: 노래를 따라 부르다"
    ],
    "foundation": {
      "text": "I like pop music. I listen to it on the subway to work.",
      "ko": "저는 팝 음악을 좋아해요. 출근하는 지하철에서 팝 음악을 들어요."
    },
    "answers": {
      "il": {
        "text": "I like pop music. I listen to it on the subway. Fast songs make me feel happy and give me energy.",
        "ko": "팝 음악을 좋아해요. 지하철에서 들어요. 빠른 노래는 기분을 좋게 하고 활력을 줘요."
      },
      "im": {
        "text": "I mostly listen to pop, especially songs with a catchy chorus. I put on my headphones as soon as I get on the subway. Sometimes I play the same song on repeat for days. It makes my commute feel shorter.",
        "ko": "주로 팝 음악, 특히 귀에 잘 들어오는 후렴구가 있는 노래를 들어요. 지하철에 타자마자 헤드폰을 써요. 가끔 며칠 동안 같은 노래를 반복해서 들어요. 출퇴근 시간이 짧게 느껴져요."
      },
      "ih": {
        "text": "My taste in music changes with my mood, but I always come back to pop. On my way to work, I like upbeat songs that help me wake up. When I'm cooking at home, I usually put on something slower and sing along. A friend recently sent me a playlist, and I've found a few artists I'd never heard of. Sharing music like that is a fun way to stay connected even when we're both busy.",
        "ko": "음악 취향은 기분에 따라 달라지지만 결국 팝으로 돌아와요. 출근길에는 잠을 깨워 주는 신나는 노래를 좋아해요. 집에서 요리할 때는 느린 곡을 틀고 따라 부르는 편이에요. 최근 친구가 재생 목록을 보내 줘서 처음 듣는 가수들을 발견했어요. 바쁠 때도 음악을 공유하면 재미있게 연락을 유지할 수 있어요."
      }
    }
  },
  {
    "id": "favorite-food",
    "studyId": "favorite-food",
    "examId": "basic-favorite-food",
    "source": "basic",
    "topic": "음식",
    "category": "음식",
    "type": "묘사",
    "en": "What's a food you really enjoy? Why do you like it?",
    "ko": "정말 좋아하는 음식은 무엇이고, 왜 좋아하나요?",
    "hint": "음식 이름 → 맛과 재료 → 먹는 상황 → 개인적인 추억을 더해 보세요.",
    "expressions": [
      "comfort food: 먹으면 마음이 편해지는 음식",
      "hit the spot: 딱 먹고 싶던 맛이다",
      "rich broth: 진한 국물"
    ],
    "foundation": {
      "text": "I really like kimchi stew. It's warm and spicy, and it goes well with rice.",
      "ko": "저는 김치찌개를 정말 좋아해요. 따뜻하고 매콤하며 밥과 잘 어울려요."
    },
    "answers": {
      "il": {
        "text": "I love kimchi stew. It is hot and spicy, and I eat it with rice. I often have it on cold days.",
        "ko": "김치찌개를 정말 좋아해요. 따뜻하고 매콤해서 밥과 함께 먹어요. 추운 날 자주 먹어요."
      },
      "im": {
        "text": "Kimchi stew is my go-to comfort food. I love the spicy broth and soft tofu. I usually have it with a bowl of rice on a cold day. It reminds me of dinners at my parents' house.",
        "ko": "김치찌개는 제가 즐겨 먹는 위로 음식이에요. 매콤한 국물과 부드러운 두부가 좋아요. 추운 날 보통 밥 한 그릇과 함께 먹어요. 부모님 댁에서 먹던 저녁이 떠올라요."
      },
      "ih": {
        "text": "If I had to pick one comfort food, I'd go with kimchi stew. The rich broth and a little bit of sourness from the kimchi really hit the spot. My dad used to make a big pot on weekends, and the whole kitchen would smell amazing. I make it at home now, although mine never tastes quite like his. Whenever I've had a rough day, a bowl of it makes me feel a little better.",
        "ko": "위로가 되는 음식 하나를 고르라면 김치찌개를 선택할 거예요. 진한 국물과 김치의 약간 신맛이 딱 좋아요. 아버지가 주말마다 큰 냄비에 끓이셨고 부엌에는 맛있는 냄새가 가득했어요. 이제 집에서 직접 만들지만 아버지의 맛과는 조금 달라요. 힘든 날에는 한 그릇 먹으면 기분이 조금 좋아져요."
      }
    }
  },
  {
    "id": "restaurant",
    "studyId": "restaurant",
    "examId": "basic-restaurant",
    "source": "basic",
    "topic": "음식 · 외식",
    "category": "음식",
    "type": "묘사",
    "en": "Tell me about a restaurant you like to go to.",
    "ko": "즐겨 가는 식당에 대해 이야기해 주세요.",
    "hint": "식당 위치와 종류 → 자주 시키는 음식 → 서비스나 분위기 → 추천 이유를 말해 보세요.",
    "expressions": [
      "around the corner: 길모퉁이를 돌면 있는",
      "regular: 단골손님",
      "reasonably priced: 가격이 적당한"
    ],
    "foundation": {
      "text": "There's a small noodle place near my home. The food is delicious, and the owner is kind.",
      "ko": "집 근처에 작은 국숫집이 있어요. 음식도 맛있고 사장님도 친절하세요."
    },
    "answers": {
      "il": {
        "text": "I like a small noodle shop near my home. I usually order noodles and dumplings. The food is good and not expensive.",
        "ko": "집 근처 작은 국숫집을 좋아해요. 보통 국수와 만두를 주문해요. 음식은 맛있고 비싸지 않아요."
      },
      "im": {
        "text": "My favorite restaurant is a little noodle shop around the corner. I usually order the spicy noodles and a side of dumplings. Everything is reasonably priced. The owner even remembers my order now.",
        "ko": "제가 가장 좋아하는 식당은 모퉁이에 있는 작은 국숫집이에요. 보통 매운 국수와 만두를 주문해요. 모든 음식이 합리적인 가격이에요. 이제 사장님은 제 주문을 기억하기도 해요."
      },
      "ih": {
        "text": "There's a tiny noodle shop about five minutes from my apartment that I visit all the time. It only has six tables, so it gets packed around dinner. I usually go a little early and order spicy noodles with dumplings. The owner recognizes the regulars and always makes time for a quick chat. The food is great, but that friendly atmosphere is what keeps me coming back.",
        "ko": "아파트에서 약 5분 거리에 자주 가는 아주 작은 국숫집이 있어요. 테이블이 여섯 개뿐이라 저녁에는 꽉 차요. 보통 조금 일찍 가서 매운 국수와 만두를 주문해요. 사장님은 단골손님을 알아보고 항상 잠깐씩 대화하세요. 음식도 훌륭하지만 친근한 분위기 때문에 계속 가게 돼요."
      }
    }
  },
  {
    "id": "travel",
    "studyId": "travel",
    "examId": "basic-travel",
    "source": "basic",
    "topic": "여행",
    "category": "국내 여행",
    "type": "과거 경험",
    "en": "Tell me about a trip you really enjoyed.",
    "ko": "즐거웠던 여행에 대해 이야기해 주세요.",
    "hint": "여행지·시기·동행 → 한두 가지 활동 → 가장 좋았던 장면 → 소감을 말해 보세요.",
    "expressions": [
      "get away: 일상에서 벗어나 여행하다",
      "explore: 둘러보다",
      "stand out: 특히 기억에 남다"
    ],
    "foundation": {
      "text": "I went to Busan with my family last year. We walked on the beach and ate seafood.",
      "ko": "작년에 가족과 부산에 갔어요. 해변을 걷고 해산물을 먹었어요."
    },
    "answers": {
      "il": {
        "text": "Last year, I went to Busan with my family. We walked on the beach and ate seafood. I enjoyed the trip a lot.",
        "ko": "작년에 가족과 부산에 갔어요. 해변을 걷고 해산물을 먹었어요. 여행이 정말 즐거웠어요."
      },
      "im": {
        "text": "One trip I really enjoyed was a weekend in Busan last fall. My family and I stayed near the beach. We ate seafood and explored a local market. Watching the sunset together was the best part.",
        "ko": "정말 즐거웠던 여행 중 하나는 지난가을 부산 주말여행이에요. 가족과 해변 근처에 묵었어요. 해산물을 먹고 지역 시장을 둘러봤어요. 함께 일몰을 본 것이 가장 좋았어요."
      },
      "ih": {
        "text": "Last fall, my family and I took a short trip to Busan to get away for the weekend. We stayed in a small hotel within walking distance of the beach. During the day, we explored a market and tried way more food than we'd planned to. What really stands out is sitting on the sand and watching the sky turn orange. Nobody was checking their phone, and we just talked until it got dark. I'd happily go back for another weekend like that.",
        "ko": "지난가을 가족과 주말에 잠시 일상을 벗어나 부산으로 여행을 갔어요. 해변까지 걸어갈 수 있는 작은 호텔에 묵었어요. 낮에는 시장을 둘러보고 계획보다 훨씬 많은 음식을 맛봤어요. 가장 기억나는 순간은 모래 위에 앉아 하늘이 주황색으로 변하는 걸 지켜본 일이에요. 아무도 휴대폰을 보지 않고 어두워질 때까지 이야기했어요. 그런 주말을 다시 보내고 싶어요."
      }
    }
  },
  {
    "id": "travel-problem",
    "studyId": "travel-problem",
    "examId": "basic-travel-problem",
    "source": "basic",
    "topic": "여행 · 돌발 상황",
    "category": "국내 여행",
    "type": "문제 해결",
    "en": "Have you ever had a problem while traveling? What happened?",
    "ko": "여행 중 문제가 생긴 적이 있나요? 어떤 일이 있었나요?",
    "hint": "여행 상황 → 생긴 문제 → 해결을 위해 한 일 → 결과와 배운 점을 이야기해 보세요.",
    "expressions": [
      "miss a train: 기차를 놓치다",
      "figure out: 알아내다, 해결하다",
      "leave extra time: 시간을 넉넉히 잡다"
    ],
    "foundation": {
      "text": "I once missed a train during a trip. I asked for help and took the next one.",
      "ko": "여행 중 기차를 놓친 적이 있어요. 도움을 요청하고 다음 기차를 탔어요."
    },
    "answers": {
      "il": {
        "text": "I missed a train on a trip last summer. A station worker helped me. I changed my ticket and took the next train.",
        "ko": "지난여름 여행 중 기차를 놓쳤어요. 역 직원이 도와줬어요. 표를 바꾸고 다음 기차를 탔어요."
      },
      "im": {
        "text": "I missed my train on a trip last summer. I had gone to the wrong platform by mistake. A station employee helped me change my ticket. I arrived an hour late, but the rest of the trip went well.",
        "ko": "지난여름 여행 중 기차를 놓쳤어요. 실수로 다른 승강장에 갔었어요. 역 직원이 표를 변경하도록 도와줬어요. 한 시간 늦게 도착했지만 나머지 여행은 잘됐어요."
      },
      "ih": {
        "text": "On a trip last summer, I mixed up the platform numbers and missed my train. I felt pretty stressed because my friend was already waiting at our destination. I found a station employee and asked how to change my ticket. Luckily, there was another train an hour later, and I was able to get a seat. I called my friend, grabbed a coffee, and waited near the correct platform this time. Since then, I've made a point of leaving extra time at unfamiliar stations.",
        "ko": "지난여름 여행 중 승강장 번호를 혼동해서 기차를 놓쳤어요. 친구가 목적지에서 이미 기다리고 있어서 꽤 스트레스를 받았어요. 역 직원을 찾아 표를 바꾸는 방법을 물었어요. 다행히 한 시간 뒤 다른 기차가 있었고 좌석을 구할 수 있었어요. 친구에게 전화하고 커피를 사서 이번에는 올바른 승강장 근처에서 기다렸어요. 그 뒤로 낯선 역에서는 시간을 여유 있게 잡으려고 해요."
      }
    }
  },
  {
    "id": "home",
    "studyId": "home",
    "examId": "basic-home",
    "source": "basic",
    "topic": "집",
    "category": "거주지",
    "type": "묘사",
    "en": "Describe the home you live in.",
    "ko": "현재 살고 있는 집을 설명해 주세요.",
    "hint": "집의 형태와 위치 → 방이나 공간 구성 → 가장 좋아하는 공간과 이유를 말해 보세요.",
    "expressions": [
      "cozy: 아늑한",
      "living room: 거실",
      "get plenty of sunlight: 햇빛이 잘 들다"
    ],
    "foundation": {
      "text": "I live in a small apartment in Seoul. My favorite spot is the sofa by the window.",
      "ko": "저는 서울의 작은 아파트에 살아요. 가장 좋아하는 곳은 창가에 있는 소파예요."
    },
    "answers": {
      "il": {
        "text": "I live in a small apartment in Seoul. My living room has a sofa by the window. I like sitting there and drinking coffee.",
        "ko": "서울의 작은 아파트에 살아요. 거실에는 창가 소파가 있어요. 거기에 앉아 커피를 마시는 것을 좋아해요."
      },
      "im": {
        "text": "I live in a small apartment with one bedroom. The living room gets plenty of sunlight in the afternoon. I put a sofa right by the window. That's where I like to read or have coffee.",
        "ko": "침실 하나가 있는 작은 아파트에 살아요. 오후에 거실에 햇빛이 많이 들어와요. 창가에 소파를 놓았어요. 그곳에서 책을 읽거나 커피를 마시는 걸 좋아해요."
      },
      "ih": {
        "text": "My apartment is on a quiet street about ten minutes from the subway. It has one bedroom and a small kitchen that opens into the living room. The best thing about it is the afternoon sunlight, which makes the whole place feel cozy. When I moved in, I added a few plants and a secondhand sofa by the window. It's become my favorite spot to have coffee on slow mornings.",
        "ko": "아파트는 지하철에서 약 10분 떨어진 조용한 거리에 있어요. 침실 하나와 거실로 이어지는 작은 주방이 있어요. 가장 좋은 점은 오후 햇빛으로 집 전체가 아늑해진다는 거예요. 이사 왔을 때 식물 몇 개와 중고 소파를 창가에 놓았어요. 여유로운 아침에 커피를 마시는 가장 좋아하는 장소가 됐어요."
      }
    }
  },
  {
    "id": "neighborhood",
    "studyId": "neighborhood",
    "examId": "basic-neighborhood",
    "source": "basic",
    "topic": "집 · 동네",
    "category": "거주지",
    "type": "묘사",
    "en": "What do you like about your neighborhood?",
    "ko": "살고 있는 동네에서 어떤 점이 마음에 드나요?",
    "hint": "동네 분위기 → 자주 가는 장소 → 편리한 점 → 나에게 좋은 이유를 말해 보세요.",
    "expressions": [
      "within walking distance: 걸어서 갈 수 있는 거리에",
      "get around: 이동하다",
      "a sense of community: 이웃 간의 유대감"
    ],
    "foundation": {
      "text": "My neighborhood is quiet and convenient. There's a nice park just a few minutes away.",
      "ko": "저희 동네는 조용하고 편리해요. 몇 분만 걸으면 좋은 공원이 있어요."
    },
    "answers": {
      "il": {
        "text": "My neighborhood is quiet and convenient. There is a park and a store near my home. I often walk to the park after dinner.",
        "ko": "저희 동네는 조용하고 편리해요. 집 근처에 공원과 가게가 있어요. 저녁 식사 후 공원까지 자주 걸어요."
      },
      "im": {
        "text": "What I like most about my neighborhood is how easy it is to get around. The subway, a grocery store, and a park are all within walking distance. I also love the small bakery on my street. The bread is fresh every morning.",
        "ko": "동네에서 가장 좋은 점은 이동하기 편하다는 거예요. 지하철역, 식료품점, 공원이 모두 걸어갈 거리에 있어요. 제가 사는 거리의 작은 빵집도 좋아해요. 매일 아침 빵이 신선해요."
      },
      "ih": {
        "text": "My neighborhood gives me a good balance between convenience and quiet. I can walk to the subway in ten minutes, but my street doesn't get much traffic at night. There's also a small park where I often see the same people walking their dogs. Over time, we've started saying hello to each other. Those little interactions give the area a sense of community that I didn't expect when I first moved here.",
        "ko": "저희 동네는 편리함과 조용함의 균형이 좋아요. 지하철역까지 10분 걸리지만 밤에는 제가 사는 길에 차량이 많지 않아요. 작은 공원도 있는데 개를 산책시키는 같은 사람들을 자주 봐요. 시간이 지나면서 서로 인사를 하기 시작했어요. 그런 작은 교류가 처음 이사 왔을 때 예상하지 못했던 공동체 느낌을 줘요."
      }
    }
  },
  {
    "id": "friend",
    "studyId": "friend",
    "examId": "basic-friend",
    "source": "basic",
    "topic": "친구",
    "category": "친구",
    "type": "묘사",
    "en": "Tell me about a close friend of yours.",
    "ko": "친한 친구 한 명에 대해 이야기해 주세요.",
    "hint": "어떻게 만났는지 → 친구의 성격 → 함께 하는 활동 → 고마웠던 순간을 말해 보세요.",
    "expressions": [
      "keep in touch: 연락하며 지내다",
      "down-to-earth: 소탈한",
      "count on: 의지하다"
    ],
    "foundation": {
      "text": "My close friend Mina is funny and kind. We met in college and still talk every week.",
      "ko": "제 친한 친구 미나는 재미있고 친절해요. 대학에서 만났고 지금도 매주 연락해요."
    },
    "answers": {
      "il": {
        "text": "My close friend is Mina. We met in college. She is kind and funny, and we talk every week.",
        "ko": "친한 친구는 미나예요. 대학에서 만났어요. 친절하고 재미있어서 매주 이야기해요."
      },
      "im": {
        "text": "One of my closest friends is Mina, who I met in college. She's really down-to-earth and easy to talk to. We usually meet for dinner once or twice a month. Even when we're busy, we keep in touch by text.",
        "ko": "가장 친한 친구 중 한 명은 대학에서 만난 미나예요. 소탈하고 이야기하기 편해요. 보통 한 달에 한두 번 저녁을 함께 먹어요. 바쁠 때도 문자로 연락해요."
      },
      "ih": {
        "text": "Mina and I became friends in college after we worked on a group project together. We have pretty different personalities, but we share the same sense of humor. She's the person I call when I need an honest opinion. When I was nervous about a job interview, she spent an entire evening helping me practice. We don't get to meet as often now, but I know I can always count on her.",
        "ko": "미나와 저는 대학에서 조별 과제를 함께 하며 친구가 됐어요. 성격은 꽤 다르지만 유머 감각이 비슷해요. 솔직한 의견이 필요할 때 연락하는 사람이에요. 제가 면접 때문에 긴장했을 때 미나는 저녁 내내 연습을 도와줬어요. 이제 자주 만나지는 못하지만 언제든 의지할 수 있다는 걸 알아요."
      }
    }
  },
  {
    "id": "meet-friends",
    "studyId": "meet-friends",
    "examId": "basic-meet-friends",
    "source": "basic",
    "topic": "친구 · 약속",
    "category": "친구",
    "type": "일상",
    "en": "What do you usually do when you get together with friends?",
    "ko": "친구들과 만나면 보통 무엇을 하나요?",
    "hint": "만나는 장소 → 주로 하는 활동 → 최근의 구체적인 예 → 좋은 점을 이야기해 보세요.",
    "expressions": [
      "get together: 모이다",
      "catch up: 근황을 나누다",
      "lose track of time: 시간 가는 줄 모르다"
    ],
    "foundation": {
      "text": "My friends and I usually have dinner together. We like trying new places in our neighborhood.",
      "ko": "저와 친구들은 보통 함께 저녁을 먹어요. 동네의 새로운 식당에 가 보는 걸 좋아해요."
    },
    "answers": {
      "il": {
        "text": "My friends and I usually have dinner together. We try new restaurants near home. After dinner, we talk at a cafe.",
        "ko": "친구들과 보통 저녁을 함께 먹어요. 집 근처 새 식당에 가 봐요. 저녁 후 카페에서 이야기해요."
      },
      "im": {
        "text": "When my friends and I get together, we normally start with dinner. We take turns picking a place so we don't always eat the same thing. Afterward, we find a quiet cafe and catch up. We often lose track of time once we start talking.",
        "ko": "친구들과 만나면 보통 저녁 식사부터 해요. 늘 같은 음식을 먹지 않도록 돌아가며 장소를 골라요. 이후 조용한 카페를 찾아 근황을 나눠요. 대화를 시작하면 시간 가는 줄 모를 때가 많아요."
      },
      "ih": {
        "text": "Getting together with my friends usually means good food and a long conversation. Since we all work different hours, we try to plan dinner at least a week ahead. Last time, one friend picked a taco place none of us had tried before. We ordered a few dishes to share and ended up staying until the restaurant was about to close. I like that we can have a great time without doing anything elaborate.",
        "ko": "친구들과 만나면 보통 맛있는 음식과 긴 대화가 함께해요. 모두 근무 시간이 달라 적어도 일주일 전에 저녁 약속을 잡으려고 해요. 지난번에는 친구 한 명이 아무도 가 본 적 없는 타코 식당을 골랐어요. 여러 음식을 주문해 나눠 먹고 식당이 문을 닫을 때까지 머물렀어요. 특별한 일을 하지 않아도 즐거운 시간을 보낼 수 있다는 게 좋아요."
      }
    }
  },
  {
    "id": "exercise",
    "studyId": "exercise",
    "examId": "basic-exercise",
    "source": "basic",
    "topic": "운동",
    "category": "걷기",
    "type": "일상",
    "en": "What do you do to stay active?",
    "ko": "몸을 움직이고 건강을 유지하기 위해 어떤 활동을 하나요?",
    "hint": "운동 종류 → 장소와 빈도 → 시작한 이유 → 몸이나 기분의 변화를 말해 보세요.",
    "expressions": [
      "stay active: 꾸준히 몸을 움직이다",
      "at my own pace: 내 속도에 맞춰",
      "build a habit: 습관을 들이다"
    ],
    "foundation": {
      "text": "I walk for about thirty minutes after dinner. It helps me feel less stressed.",
      "ko": "저는 저녁 식사 후에 약 30분간 걸어요. 스트레스를 덜 받는 데 도움이 돼요."
    },
    "answers": {
      "il": {
        "text": "I walk for about thirty minutes after dinner. I usually walk near my home. It helps me feel less stressed.",
        "ko": "저녁 식사 후 약 30분 동안 걸어요. 보통 집 근처에서 걸어요. 스트레스를 줄이는 데 도움이 돼요."
      },
      "im": {
        "text": "I try to walk around my neighborhood every evening. I started because I was sitting too much at work. I don't worry about speed, so I just go at my own pace. It's become a relaxing part of my day.",
        "ko": "매일 저녁 동네를 걸으려고 해요. 직장에서 너무 오래 앉아 있어서 시작했어요. 속도는 신경 쓰지 않고 제 속도로 걸어요. 하루 중 편안한 시간이 됐어요."
      },
      "ih": {
        "text": "I'm not a big gym person, so walking is my main way to stay active. A few months ago, I noticed I felt stiff after sitting at my desk all day. I started with ten-minute walks after dinner and slowly made them longer. Now I usually walk for half an hour, and I sometimes take a longer route through the park. The biggest change is that I sleep better and feel more relaxed in the evening.",
        "ko": "헬스장에 자주 가는 편은 아니라 걷기가 주된 운동이에요. 몇 달 전 하루 종일 책상에 앉아 있으면 몸이 뻣뻣하다는 걸 느꼈어요. 저녁 식사 후 10분씩 걷기 시작해서 조금씩 늘렸어요. 이제는 보통 30분 정도 걷고 가끔 공원을 지나는 더 긴 길을 택해요. 가장 큰 변화는 잠을 더 잘 자고 저녁에 더 편안하다는 거예요."
      }
    }
  },
  {
    "id": "exercise-memory",
    "studyId": "exercise-memory",
    "examId": "basic-exercise-memory",
    "source": "basic",
    "topic": "운동 · 경험",
    "category": "등산",
    "type": "과거 경험",
    "en": "Tell me about a memorable time you exercised outdoors.",
    "ko": "야외에서 운동했던 기억에 남는 경험을 이야기해 주세요.",
    "hint": "언제·어디서·누구와 → 힘들거나 재미있던 순간 → 끝난 뒤 느낌을 말해 보세요.",
    "expressions": [
      "go hiking: 등산하다",
      "out of breath: 숨이 찬",
      "make it to the top: 정상까지 올라가다"
    ],
    "foundation": {
      "text": "I went hiking with a friend last spring. The climb was hard, but the view was amazing.",
      "ko": "지난봄에 친구와 등산을 갔어요. 올라가는 길은 힘들었지만 경치가 정말 멋졌어요."
    },
    "answers": {
      "il": {
        "text": "Last spring, I went hiking with a friend. The hike was hard, so we took a few breaks. The view at the top was beautiful.",
        "ko": "지난봄 친구와 등산했어요. 힘들어서 몇 번 쉬었어요. 정상의 경치가 아름다웠어요."
      },
      "im": {
        "text": "Last spring, a friend invited me on a short hike. I was out of breath after the first twenty minutes. We took a few breaks and finally made it to the top. Looking out over the city made the climb worth it.",
        "ko": "지난봄 친구가 짧은 등산에 초대했어요. 처음 20분이 지나니 숨이 찼어요. 몇 번 쉬고 마침내 정상에 도착했어요. 도시를 내려다보니 힘들게 오른 보람이 있었어요."
      },
      "ih": {
        "text": "A hike I took last spring really sticks in my memory. My friend said the trail was easy, but I was out of breath almost right away. She slowed down and told me there was no rush, which helped me relax. We stopped for water a few times before finally reaching the top. The city looked tiny from up there, and the cool breeze felt wonderful. I was sore the next day, but I was also proud that I'd finished.",
        "ko": "지난봄 등산이 기억에 남아요. 친구는 쉬운 길이라고 했지만 거의 바로 숨이 찼어요. 친구가 속도를 줄이고 서두를 필요 없다고 말해 줘서 마음이 편해졌어요. 물을 마시려고 몇 번 멈춘 뒤 마침내 정상에 도착했어요. 위에서 보니 도시가 작게 보였고 시원한 바람이 좋았어요. 다음 날 몸은 쑤셨지만 끝까지 해낸 것이 자랑스러웠어요."
      }
    }
  },
  {
    "id": "shopping",
    "studyId": "shopping",
    "examId": "basic-shopping",
    "source": "basic",
    "topic": "쇼핑",
    "category": "쇼핑",
    "type": "일상",
    "en": "Where do you usually shop for clothes?",
    "ko": "옷은 보통 어디에서 사나요?",
    "hint": "온라인 또는 매장 → 선택하는 이유 → 살 때 확인하는 것 → 나만의 습관을 말해 보세요.",
    "expressions": [
      "try on: 입어 보다",
      "fit well: 몸에 잘 맞다",
      "browse: 둘러보다"
    ],
    "foundation": {
      "text": "I usually buy clothes at a mall near my home. I like trying things on before I buy them.",
      "ko": "저는 보통 집 근처 쇼핑몰에서 옷을 사요. 사기 전에 직접 입어 보는 걸 좋아해요."
    },
    "answers": {
      "il": {
        "text": "I buy clothes at a mall near my home. I try them on before I buy them. I like simple and comfortable clothes.",
        "ko": "집 근처 쇼핑몰에서 옷을 사요. 사기 전에 입어 봐요. 단순하고 편한 옷을 좋아해요."
      },
      "im": {
        "text": "I browse online, but I usually buy clothes in stores. It's easier to check whether something fits well. There's a mall near my home with a few brands I like. I tend to buy simple pieces that I can wear to work.",
        "ko": "온라인으로 둘러보지만 보통 매장에서 옷을 사요. 옷이 잘 맞는지 확인하기 더 쉬워요. 집 근처 쇼핑몰에 좋아하는 브랜드가 몇 개 있어요. 출근할 때 입을 수 있는 단순한 옷을 사는 편이에요."
      },
      "ih": {
        "text": "I do a lot of browsing online, but I still prefer buying clothes in person. Sizes can vary so much that I don't trust the label alone. I usually go to a mall near my home and try on a few things before deciding. A while ago, I bought a jacket online that looked great in the photos but felt uncomfortable around the shoulders. Returning it was such a hassle that now I make the extra trip to the store.",
        "ko": "온라인으로 많이 둘러보지만 여전히 직접 옷을 사는 걸 선호해요. 사이즈 차이가 커서 표시만 믿지 않아요. 보통 집 근처 쇼핑몰에 가서 몇 가지를 입어 본 뒤 결정해요. 얼마 전 온라인에서 사진은 훌륭했지만 어깨가 불편한 재킷을 샀어요. 반품이 너무 번거로워서 이제는 시간을 더 들여 매장에 가요."
      }
    }
  },
  {
    "id": "shopping-problem",
    "studyId": "shopping-problem",
    "examId": "basic-shopping-problem",
    "source": "basic",
    "topic": "쇼핑 · 교환 경험",
    "category": "쇼핑",
    "type": "문제 해결",
    "en": "Tell me about a time you returned or exchanged something you bought.",
    "ko": "산 물건을 반품하거나 교환했던 경험을 이야기해 주세요.",
    "hint": "산 물건 → 문제가 된 점 → 직원에게 요청한 내용 → 처리 결과와 느낌을 말해 보세요.",
    "expressions": [
      "receipt: 영수증",
      "exchange A for B: A를 B로 교환하다",
      "a size up: 한 치수 더 큰 것"
    ],
    "foundation": {
      "text": "I bought a pair of shoes that were too small. I took them back and got a bigger size.",
      "ko": "너무 작은 신발을 한 켤레 샀어요. 가게에 다시 가져가서 더 큰 사이즈로 바꿨어요."
    },
    "answers": {
      "il": {
        "text": "I bought shoes that were too small. I took the receipt to the store. The worker helped me get a bigger pair.",
        "ko": "너무 작은 신발을 샀어요. 영수증을 가게에 가져갔어요. 직원이 더 큰 신발로 바꿀 수 있도록 도와줬어요."
      },
      "im": {
        "text": "I once bought sneakers that felt fine in the store but were too tight at home. The next day, I went back with the receipt. I asked if I could exchange them for a size up. The employee was helpful, and the new pair fit much better.",
        "ko": "매장에서는 괜찮았지만 집에서는 너무 꽉 끼는 운동화를 산 적이 있어요. 다음 날 영수증을 가지고 돌아갔어요. 한 사이즈 큰 것으로 교환할 수 있는지 물었어요. 직원이 친절했고 새 신발은 훨씬 잘 맞았어요."
      },
      "ih": {
        "text": "A few months ago, I bought sneakers in a bit of a hurry. They seemed fine when I tried them on, but after wearing them around my apartment, I could feel my toes pressing against the front. I kept the box and receipt, so I went back to the store the next morning. I explained the problem and asked to try a size up. The employee brought out two sizes and let me walk around for a while. I left with a comfortable pair and learned to take my time when trying on shoes.",
        "ko": "몇 달 전 서둘러 운동화를 샀어요. 입어 볼 때는 괜찮아 보였지만 집 안에서 신어 보니 발가락이 앞부분에 눌렸어요. 상자와 영수증을 보관해서 다음 날 아침 매장에 돌아갔어요. 문제를 설명하고 한 사이즈 큰 신발을 신어 보고 싶다고 했어요. 직원이 두 가지 사이즈를 가져와 잠시 걸어 보게 해 줬어요. 편한 신발을 가지고 나왔고 신발을 신어 볼 때 여유를 가져야 한다는 걸 배웠어요."
      }
    }
  },
  {
    "id": "mock-intro",
    "studyId": "mock-intro",
    "examId": "intro",
    "source": "mock",
    "topic": "자기소개",
    "category": "자기소개",
    "type": "자기소개",
    "en": "Let’s begin with an introduction. Tell me about yourself and what you enjoy doing in your free time.",
    "ko": "자기소개와 여가 활동을 이야기해 보세요.",
    "hint": "일과 거주지, 여가 활동을 짧게 연결하세요.",
    "expressions": [
      "in my free time: 여가 시간에",
      "after work: 퇴근 후",
      "feel comfortable: 편안하게 느끼다"
    ],
    "foundation": {
      "text": "I live in Seoul, and I work at an office. In my free time, I enjoy walking and watching movies.",
      "ko": "저는 서울에 살고 사무실에서 일해요. 여가 시간에는 산책과 영화 보기를 즐겨요."
    },
    "answers": {
      "il": {
        "text": "I live in Seoul, and I work at an office. In my free time, I enjoy walking and watching movies.",
        "ko": "저는 서울에 살고 사무실에서 일해요. 여가 시간에는 산책과 영화 보기를 즐겨요."
      },
      "im": {
        "text": "Hi, I live in Seoul and work at a small office. After work, I often go for a walk to relax. On weekends, I like watching movies with my friends. I'm studying English because I want to talk to people when I travel.",
        "ko": "안녕하세요. 저는 서울에 살고 작은 사무실에서 일해요. 퇴근 후에는 쉬려고 자주 산책해요. 주말에는 친구들과 영화를 보는 것을 좋아해요. 여행할 때 사람들과 이야기하고 싶어서 영어를 공부하고 있어요."
      },
      "ih": {
        "text": "Hi, I live in Seoul and work at a small office. My weekdays are usually busy, so I try to keep my evenings simple. I enjoy taking walks after dinner and watching movies with friends on weekends. Recently, I've been trying to improve my English because I want to feel more comfortable when traveling.",
        "ko": "저는 서울에 살고 작은 사무실에서 일해요. 평일에는 바쁘게 지내서 저녁만큼은 단순하게 보내려 해요. 저녁 식사 후 산책하거나 주말에 친구들과 영화를 보는 걸 좋아해요. 최근에는 여행할 때 더 편하게 소통하고 싶어서 영어를 공부하고 있어요."
      }
    }
  },
  {
    "id": "mock-home",
    "studyId": "mock-home",
    "examId": "home",
    "source": "mock",
    "topic": "거주지 묘사",
    "category": "거주지",
    "type": "묘사",
    "en": "Describe the place where you live. What does it look like, and which part do you like best?",
    "ko": "살고 있는 집의 모습과 가장 좋아하는 공간을 묘사해 보세요.",
    "hint": "집의 구조 → 가장 좋아하는 공간 → 이유 순서로 답하세요.",
    "expressions": [
      "get sunlight: 햇빛이 들다",
      "next to the window: 창문 옆에",
      "relax after work: 퇴근 후 쉬다"
    ],
    "foundation": {
      "text": "I live in a small apartment. It has a bedroom and a living room. I like the living room because it is bright.",
      "ko": "저는 작은 아파트에 살아요. 침실과 거실이 있어요. 거실이 밝아서 가장 좋아해요."
    },
    "answers": {
      "il": {
        "text": "I live in a small apartment. It has a bedroom and a living room. I like the living room because it is bright.",
        "ko": "저는 작은 아파트에 살아요. 침실과 거실이 있어요. 거실이 밝아서 가장 좋아해요."
      },
      "im": {
        "text": "I live in a small apartment near a subway station. It has one bedroom, a kitchen, and a living room. My favorite place is the living room because it gets a lot of sunlight. I usually sit by the window and drink coffee.",
        "ko": "저는 지하철역 근처 작은 아파트에 살아요. 침실 하나와 주방, 거실이 있어요. 햇빛이 많이 들어오는 거실을 가장 좋아해요. 보통 창가에 앉아 커피를 마셔요."
      },
      "ih": {
        "text": "I live in a small but comfortable apartment near a subway station. The living room is my favorite part because it gets plenty of sunlight in the afternoon. I put a soft chair next to the window, and I often sit there with a cup of coffee. It's a quiet spot where I can relax after work.",
        "ko": "저는 지하철역 근처의 작지만 편안한 아파트에 살아요. 오후에 햇빛이 잘 드는 거실을 가장 좋아해요. 창가에 푹신한 의자를 두었고 커피를 마시며 자주 앉아 있어요. 퇴근 후 쉬기 좋은 조용한 공간이에요."
      }
    }
  },
  {
    "id": "mock-neighborhood",
    "studyId": "mock-neighborhood",
    "examId": "neighborhood",
    "source": "mock",
    "topic": "동네 설명",
    "category": "거주지",
    "type": "묘사",
    "en": "Tell me about your neighborhood. What places do you visit often, and why?",
    "ko": "동네와 자주 가는 장소 및 이유를 말해 보세요.",
    "hint": "동네 분위기와 주변 시설, 자주 방문하는 이유를 말하세요.",
    "expressions": [
      "within walking distance: 걸어갈 거리",
      "clear my mind: 머리를 식히다",
      "grocery store: 식료품점"
    ],
    "foundation": {
      "text": "My neighborhood is quiet. There is a park near my home. I go there to take walks.",
      "ko": "저희 동네는 조용해요. 집 근처에 공원이 있어요. 산책하러 그곳에 가요."
    },
    "answers": {
      "il": {
        "text": "My neighborhood is quiet. There is a park near my home. I go there to take walks.",
        "ko": "저희 동네는 조용해요. 집 근처에 공원이 있어요. 산책하러 그곳에 가요."
      },
      "im": {
        "text": "My neighborhood is quiet and convenient. There are a few cafés, a grocery store, and a park near my home. I go to the park most often because I like walking after dinner. It's a good place to relax.",
        "ko": "저희 동네는 조용하고 편리해요. 집 근처에 카페 몇 곳과 식료품점, 공원이 있어요. 저녁 식사 후 걷는 걸 좋아해서 공원에 가장 자주 가요. 쉬기 좋은 곳이에요."
      },
      "ih": {
        "text": "My neighborhood is fairly quiet, but it has everything I need. There's a grocery store, a café, and a small park within walking distance. I visit the park most often because walking there helps me clear my mind. I also like that I can get to the subway without taking a bus.",
        "ko": "저희 동네는 꽤 조용하지만 필요한 시설은 다 있어요. 걸어갈 수 있는 거리에 식료품점, 카페, 작은 공원이 있어요. 산책하면 머리가 맑아져서 공원에 가장 자주 가요. 버스를 타지 않고 지하철역까지 갈 수 있는 점도 좋아요."
      }
    }
  },
  {
    "id": "mock-weekend",
    "studyId": "mock-weekend",
    "examId": "weekend",
    "source": "mock",
    "topic": "주말 일상",
    "category": "일상",
    "type": "일상",
    "en": "What do you normally do on weekends? Walk me through a typical Saturday.",
    "ko": "보통 토요일에 무엇을 하는지 순서대로 설명해 보세요.",
    "hint": "아침, 오후, 저녁에 하는 활동을 시간 순서로 연결하세요.",
    "expressions": [
      "sleep in: 늦잠 자다",
      "in the afternoon: 오후에",
      "slow down: 여유를 갖다"
    ],
    "foundation": {
      "text": "On Saturdays, I get up late. I have lunch and meet a friend. In the evening, I watch TV at home.",
      "ko": "토요일에는 늦게 일어나요. 점심을 먹고 친구를 만나요. 저녁에는 집에서 TV를 봐요."
    },
    "answers": {
      "il": {
        "text": "On Saturdays, I get up late. I have lunch and meet a friend. In the evening, I watch TV at home.",
        "ko": "토요일에는 늦게 일어나요. 점심을 먹고 친구를 만나요. 저녁에는 집에서 TV를 봐요."
      },
      "im": {
        "text": "On Saturdays, I usually get up around nine and have breakfast at home. Then I clean my apartment and meet a friend for lunch. In the evening, I watch a movie or a TV show. I enjoy Saturdays because I don't have to hurry.",
        "ko": "토요일에는 보통 9시쯤 일어나 집에서 아침을 먹어요. 그리고 집을 청소하고 친구를 만나 점심을 먹어요. 저녁에는 영화나 TV 프로그램을 봐요. 서두르지 않아도 되어서 토요일이 좋아요."
      },
      "ih": {
        "text": "Saturday is the day when I can finally slow down. I usually sleep in a little, make a simple breakfast, and clean my apartment. In the afternoon, I might meet a friend for lunch or coffee. If I don't have plans, I stay home and watch a movie. I like having a relaxed routine because my weekdays are so busy.",
        "ko": "토요일은 여유를 가질 수 있는 날이에요. 보통 조금 늦게 일어나 간단히 아침을 먹고 집을 청소해요. 오후에는 친구와 점심이나 커피를 먹기도 해요. 약속이 없으면 집에서 영화를 봐요. 평일이 바쁘기 때문에 여유로운 일상이 좋아요."
      }
    }
  },
  {
    "id": "mock-memorable-weekend",
    "studyId": "mock-memorable-weekend",
    "examId": "memorable-weekend",
    "source": "mock",
    "topic": "과거 경험",
    "category": "일상",
    "type": "과거 경험",
    "en": "Think about a weekend you remember well. Where did you go, and what happened?",
    "ko": "기억에 남는 주말의 장소와 일을 이야기해 보세요.",
    "hint": "언제 누구와 어디에 갔는지와 기억에 남는 순간을 말하세요.",
    "expressions": [
      "rent bikes: 자전거를 빌리다",
      "along the water: 물가를 따라",
      "a nice break: 좋은 휴식"
    ],
    "foundation": {
      "text": "Last weekend, I went to a lake with my friend. We walked around and took pictures. It was fun.",
      "ko": "지난 주말 친구와 호수에 갔어요. 주변을 걷고 사진을 찍었어요. 재미있었어요."
    },
    "answers": {
      "il": {
        "text": "Last weekend, I went to a lake with my friend. We walked around and took pictures. It was fun.",
        "ko": "지난 주말 친구와 호수에 갔어요. 주변을 걷고 사진을 찍었어요. 재미있었어요."
      },
      "im": {
        "text": "Last spring, I went to a lake with a friend. We rented bikes and rode around the lake because the weather was nice. After that, we had coffee at a café with a beautiful view. I felt really relaxed that day.",
        "ko": "지난봄 친구와 호수에 갔어요. 날씨가 좋아 자전거를 빌려 호수 주변을 달렸어요. 그 후 전망이 아름다운 카페에서 커피를 마셨어요. 그날 정말 마음이 편했어요."
      },
      "ih": {
        "text": "One weekend last spring, a friend and I visited a lake outside the city. The weather was perfect, so we rented bikes and rode along the water. We stopped at a small café with a great view and stayed there longer than we planned. I still remember how peaceful everything felt. It was a nice break from our usual routines.",
        "ko": "지난봄 어느 주말에 친구와 도시 밖의 호수에 갔어요. 날씨가 좋아서 자전거를 빌려 물가를 따라 달렸어요. 전망이 좋은 작은 카페에 들러 예상보다 오래 머물렀어요. 그때의 평화로운 느낌이 아직도 기억나요. 평소 생활에서 벗어난 좋은 휴식이었어요."
      }
    }
  },
  {
    "id": "mock-hobby",
    "studyId": "mock-hobby",
    "examId": "hobby",
    "source": "mock",
    "topic": "취미",
    "category": "취미",
    "type": "일상",
    "en": "What hobby do you enjoy these days? Explain how you started and why you like it.",
    "ko": "요즘 즐기는 취미와 시작한 계기, 좋아하는 이유를 말해 보세요.",
    "hint": "취미를 시작한 계기와 현재 즐기는 방법을 설명하세요.",
    "expressions": [
      "be into cooking: 요리에 빠지다",
      "try a new recipe: 새 요리법을 시도하다",
      "unwind: 긴장을 풀다"
    ],
    "foundation": {
      "text": "I enjoy cooking. I started last year. I like making simple dishes at home.",
      "ko": "저는 요리를 즐겨요. 작년에 시작했어요. 집에서 간단한 음식을 만드는 걸 좋아해요."
    },
    "answers": {
      "il": {
        "text": "I enjoy cooking. I started last year. I like making simple dishes at home.",
        "ko": "저는 요리를 즐겨요. 작년에 시작했어요. 집에서 간단한 음식을 만드는 걸 좋아해요."
      },
      "im": {
        "text": "These days, I enjoy cooking at home. I started last year because eating out was expensive. I usually look for easy recipes online and make dinner on Sundays. I feel proud when the food tastes good.",
        "ko": "요즘 집에서 요리하는 것을 즐겨요. 외식비가 비싸서 작년에 시작했어요. 보통 온라인에서 쉬운 요리법을 찾아 일요일에 저녁을 만들어요. 음식이 맛있으면 뿌듯해요."
      },
      "ih": {
        "text": "Lately, I've been really into cooking. I started because eating out all the time was getting expensive, but now I actually enjoy the process. On Sunday evenings, I choose a new recipe and buy the ingredients I need. Not everything turns out well, of course, but it's satisfying when I make something delicious. It also helps me unwind.",
        "ko": "요즘 요리에 푹 빠져 있어요. 외식 비용이 많이 들어서 시작했지만 이제는 요리 과정 자체가 즐거워요. 일요일 저녁마다 새로운 레시피를 고르고 재료를 사요. 항상 성공하는 것은 아니지만 맛있는 음식을 만들면 뿌듯해요. 긴장을 푸는 데도 도움이 돼요."
      }
    }
  },
  {
    "id": "mock-music",
    "studyId": "mock-music",
    "examId": "music",
    "source": "mock",
    "topic": "취향과 경험",
    "category": "음악 감상",
    "type": "과거 경험",
    "en": "What kind of music do you like? Tell me when you listen to it and describe a memorable song or performance.",
    "ko": "좋아하는 음악, 듣는 때, 기억에 남는 곡이나 공연을 설명해 보세요.",
    "hint": "좋아하는 음악, 듣는 시간, 공연 경험을 이어서 말하세요.",
    "expressions": [
      "strong beat: 강한 비트",
      "sing along: 따라 부르다",
      "stick with me: 기억에 남다"
    ],
    "foundation": {
      "text": "I like pop music. I listen to it on the bus. My favorite songs make me feel happy.",
      "ko": "저는 팝 음악을 좋아해요. 버스에서 음악을 들어요. 좋아하는 노래를 들으면 기분이 좋아요."
    },
    "answers": {
      "il": {
        "text": "I like pop music. I listen to it on the bus. My favorite songs make me feel happy.",
        "ko": "저는 팝 음악을 좋아해요. 버스에서 음악을 들어요. 좋아하는 노래를 들으면 기분이 좋아요."
      },
      "im": {
        "text": "I like pop music, especially songs with a strong beat. I listen to music on the bus and when I exercise. Last year, I went to a concert with a friend. Everyone sang together, and I had a great time.",
        "ko": "저는 팝 음악, 특히 비트가 강한 노래를 좋아해요. 버스에 있을 때와 운동할 때 음악을 들어요. 작년에 친구와 콘서트에 갔어요. 모두 함께 노래했고 정말 즐거웠어요."
      },
      "ih": {
        "text": "I listen to a lot of pop music, especially when I'm commuting or exercising. I like songs with a strong beat because they give me energy. Last year, I went to a small live concert with a friend, and the singer sounded even better in person. The crowd sang along to the final song, and that moment really stuck with me. Ever since then, I've wanted to go to more live shows.",
        "ko": "저는 특히 출퇴근하거나 운동할 때 팝 음악을 많이 들어요. 비트가 강한 노래는 활력을 줘서 좋아해요. 작년에 친구와 작은 라이브 공연에 갔는데 가수의 실제 목소리가 더 좋았어요. 마지막 곡을 관객들이 함께 부른 순간이 특히 기억에 남아요. 그 뒤로 공연에 더 가고 싶어졌어요."
      }
    }
  },
  {
    "id": "mock-travel",
    "studyId": "mock-travel",
    "examId": "travel",
    "source": "mock",
    "topic": "여행 경험",
    "category": "국내 여행",
    "type": "과거 경험",
    "en": "Tell me about a trip you enjoyed. Where did you go, who went with you, and what did you do?",
    "ko": "좋았던 여행의 장소, 동행, 활동을 이야기해 보세요.",
    "hint": "여행지·동행·한 일·기억에 남는 순간을 말하세요.",
    "expressions": [
      "stay near the beach: 해변 근처에 묵다",
      "local market: 지역 시장",
      "feel refreshed: 상쾌하다"
    ],
    "foundation": {
      "text": "I traveled to Busan with my family. We went to the beach and ate seafood. I had a great time.",
      "ko": "가족과 부산에 여행 갔어요. 해변에 가고 해산물을 먹었어요. 정말 즐거웠어요."
    },
    "answers": {
      "il": {
        "text": "I traveled to Busan with my family. We went to the beach and ate seafood. I had a great time.",
        "ko": "가족과 부산에 여행 갔어요. 해변에 가고 해산물을 먹었어요. 정말 즐거웠어요."
      },
      "im": {
        "text": "Last summer, I went to Busan with my family for a weekend. We stayed near the beach and took a walk there in the morning. We also visited a market and ate fresh seafood. I really enjoyed watching the sunset with my family.",
        "ko": "지난여름 가족과 주말에 부산에 갔어요. 해변 근처에 묵고 아침에는 그곳에서 산책했어요. 시장에도 가서 신선한 해산물을 먹었어요. 가족과 일몰을 보는 것이 정말 좋았어요."
      },
      "ih": {
        "text": "One of my favorite trips was a weekend in Busan with my family. We stayed near the beach, so we could walk along the water early in the morning. We also visited a local market and tried several kinds of seafood. My favorite memory is watching the sunset while talking with my family. The trip wasn't very long, but I came home feeling refreshed.",
        "ko": "제가 가장 좋아하는 여행 중 하나는 가족과 함께한 부산 주말여행이에요. 해변 근처에 묵어서 아침 일찍 물가를 따라 걸을 수 있었어요. 지역 시장에서 다양한 해산물도 먹었어요. 가장 기억에 남는 순간은 가족과 이야기하며 일몰을 본 것이에요. 짧은 여행이었지만 기분 전환이 됐어요."
      }
    }
  },
  {
    "id": "mock-travel-change",
    "studyId": "mock-travel-change",
    "examId": "travel-change",
    "source": "mock",
    "topic": "과거와 현재 비교",
    "category": "국내 여행",
    "type": "비교",
    "en": "How has the way you travel changed since you were younger? Compare your past and present travel habits.",
    "ko": "어릴 때와 지금의 여행 방식이 어떻게 달라졌는지 비교해 보세요.",
    "hint": "과거 여행 방식과 현재 방식, 바뀐 이유를 비교하세요.",
    "expressions": [
      "when I was younger: 어렸을 때",
      "these days: 요즘",
      "instead of: ~ 대신"
    ],
    "foundation": {
      "text": "When I was younger, I traveled with my parents. Now I plan trips with my friends. I like choosing places myself.",
      "ko": "어릴 때는 부모님과 여행했어요. 지금은 친구들과 여행 계획을 세워요. 직접 장소를 고르는 게 좋아요."
    },
    "answers": {
      "il": {
        "text": "When I was younger, I traveled with my parents. Now I plan trips with my friends. I like choosing places myself.",
        "ko": "어릴 때는 부모님과 여행했어요. 지금은 친구들과 여행 계획을 세워요. 직접 장소를 고르는 게 좋아요."
      },
      "im": {
        "text": "When I was young, my parents planned our trips and chose the hotels. Now I usually travel with friends and book everything myself. I like taking my time instead of visiting many places in one day. Traveling is more enjoyable for me now.",
        "ko": "어렸을 때는 부모님이 여행 계획을 세우고 숙소를 골랐어요. 지금은 보통 친구들과 여행하며 직접 예약해요. 하루에 많은 장소를 방문하기보다 여유롭게 다니는 것을 좋아해요. 지금은 여행이 더 즐거워요."
      },
      "ih": {
        "text": "When I was younger, my parents planned almost every part of our family trips. I just packed my bag and followed along. These days, I usually organize trips myself, from booking hotels to choosing restaurants. It's more work, but I enjoy having the freedom to explore places that interest me. I also prefer slower trips now, with time to relax instead of rushing from one attraction to another.",
        "ko": "어릴 때는 부모님이 가족 여행의 거의 모든 일정을 정해 주셨어요. 저는 가방만 싸서 따라갔죠. 요즘은 숙소 예약부터 식당 선택까지 직접 계획해요. 일이 많지만 관심 있는 곳을 자유롭게 둘러볼 수 있어 좋아요. 이제는 관광지를 바쁘게 돌아다니기보다 여유롭게 쉬는 여행을 선호해요."
      }
    }
  },
  {
    "id": "mock-travel-problem",
    "studyId": "mock-travel-problem",
    "examId": "travel-problem",
    "source": "mock",
    "topic": "돌발 경험",
    "category": "국내 여행",
    "type": "문제 해결",
    "en": "Describe a problem you experienced during a trip. What went wrong, how did you handle it, and what happened in the end?",
    "ko": "여행 중 문제, 해결 방법, 결과를 순서대로 말해 보세요.",
    "hint": "문제 발생 → 도움 요청 → 결과를 과거형으로 설명하세요.",
    "expressions": [
      "miss a train: 기차를 놓치다",
      "change a ticket: 표를 변경하다",
      "double-check: 재확인하다"
    ],
    "foundation": {
      "text": "I missed a train during a trip. I asked a station worker for help. I took the next train.",
      "ko": "여행 중 기차를 놓쳤어요. 역 직원에게 도움을 요청했어요. 다음 기차를 탔어요."
    },
    "answers": {
      "il": {
        "text": "I missed a train during a trip. I asked a station worker for help. I took the next train.",
        "ko": "여행 중 기차를 놓쳤어요. 역 직원에게 도움을 요청했어요. 다음 기차를 탔어요."
      },
      "im": {
        "text": "Last summer, I went to the wrong platform and missed my train. I was worried because I had plans for the afternoon. I asked a station worker to help me change my ticket. I took the next train and arrived a little late.",
        "ko": "지난여름 승강장을 잘못 찾아 기차를 놓쳤어요. 오후에 일정이 있어서 걱정됐어요. 역 직원에게 표 변경을 도와 달라고 했어요. 다음 기차를 타고 조금 늦게 도착했어요."
      },
      "ih": {
        "text": "During a trip last summer, I went to the wrong platform and missed my train. At first, I panicked because I had already made plans for the afternoon. I found a station employee, explained what happened, and asked about the next departure. Luckily, I could change my ticket for a small fee. I arrived late, but everything else went smoothly. Since then, I always double-check platform numbers.",
        "ko": "지난여름 여행에서 승강장을 잘못 찾아 기차를 놓쳤어요. 오후 계획이 이미 있어서 처음에는 당황했어요. 역 직원을 찾아 상황을 설명하고 다음 열차를 물어봤어요. 다행히 적은 수수료를 내고 표를 바꿀 수 있었어요. 늦게 도착했지만 나머지 일정은 잘 진행됐어요. 그 뒤로는 승강장 번호를 꼭 다시 확인해요."
      }
    }
  },
  {
    "id": "mock-roleplay-info",
    "studyId": "mock-roleplay-info",
    "examId": "roleplay-info",
    "source": "mock",
    "topic": "롤플레이 · 정보 문의",
    "category": "박물관",
    "type": "롤플레이",
    "en": "You are planning to visit a museum with a friend. Call the museum and ask three questions about visiting.",
    "ko": "친구와 박물관에 가려고 합니다. 전화로 방문 관련 질문 세 가지를 해 보세요.",
    "hint": "정중한 인사 후 운영시간, 가격, 예약에 대해 질문하세요.",
    "expressions": [
      "opening hours: 운영시간",
      "admission: 입장료",
      "in advance: 미리"
    ],
    "foundation": {
      "text": "Hello, what time do you open? How much is a ticket? Do I need a reservation? Thank you.",
      "ko": "안녕하세요, 몇 시에 여나요? 입장권은 얼마인가요? 예약해야 하나요? 감사합니다."
    },
    "answers": {
      "il": {
        "text": "Hello, what time do you open? How much is a ticket? Do I need a reservation? Thank you.",
        "ko": "안녕하세요, 몇 시에 여나요? 입장권은 얼마인가요? 예약해야 하나요? 감사합니다."
      },
      "im": {
        "text": "Hello, I'm planning to visit your museum with a friend this Saturday. What time do you open on weekends? How much are tickets for two adults? Also, do we need to book online before we visit? Thank you for your help.",
        "ko": "안녕하세요. 이번 토요일 친구와 박물관을 방문하려고 해요. 주말에는 몇 시에 문을 여나요? 성인 두 명의 입장료는 얼마인가요? 그리고 방문 전에 온라인으로 예약해야 하나요? 도와주셔서 감사합니다."
      },
      "ih": {
        "text": "Hello, I'm planning to visit your museum this Saturday with a friend, and I have a few questions. First, what time do you open and close on weekends? Also, how much is admission for two adults? Finally, do we need to book tickets in advance, or can we buy them at the entrance? Thank you for your help.",
        "ko": "안녕하세요, 이번 토요일에 친구와 박물관에 가려고 해서 몇 가지 질문이 있어요. 먼저 주말 개관 및 폐관 시간이 어떻게 되나요? 성인 두 명의 입장료도 궁금해요. 마지막으로 미리 예약해야 하나요, 아니면 현장에서 살 수 있나요? 도와주셔서 감사합니다."
      }
    }
  },
  {
    "id": "mock-roleplay-change",
    "studyId": "mock-roleplay-change",
    "examId": "roleplay-change",
    "source": "mock",
    "topic": "롤플레이 · 일정 변경",
    "category": "박물관",
    "type": "롤플레이",
    "en": "You booked two tickets for Saturday, but your friend cannot come that day. Call the museum, explain the situation, and ask to change your visit to Sunday.",
    "ko": "토요일 표 두 장을 예약했지만 친구가 못 옵니다. 상황을 설명하고 일요일 변경을 요청해 보세요.",
    "hint": "예약 내용을 말하고 사정을 설명한 뒤 날짜 변경을 요청하세요.",
    "expressions": [
      "move a reservation: 예약을 변경하다",
      "short notice: 촉박한 통보",
      "change fee: 변경 수수료"
    ],
    "foundation": {
      "text": "Hello, I booked two tickets for Saturday. My friend is busy that day. Can I change them to Sunday?",
      "ko": "안녕하세요, 토요일 표 두 장을 예약했어요. 친구가 그날 바빠요. 일요일로 변경할 수 있을까요?"
    },
    "answers": {
      "il": {
        "text": "Hello, I booked two tickets for Saturday. My friend is busy that day. Can I change them to Sunday?",
        "ko": "안녕하세요, 토요일 표 두 장을 예약했어요. 친구가 그날 바빠요. 일요일로 변경할 수 있을까요?"
      },
      "im": {
        "text": "Hello, I booked two tickets for this Saturday, but my friend can't come that day. Could we change our reservation to Sunday afternoon? Please let me know if there is a fee. I have my booking number with me. Thank you.",
        "ko": "안녕하세요. 이번 토요일 표 두 장을 예약했는데 친구가 그날 올 수 없어요. 예약을 일요일 오후로 바꿀 수 있을까요? 수수료가 있다면 알려 주세요. 예약 번호를 가지고 있어요. 감사합니다."
      },
      "ih": {
        "text": "Hello, I booked two museum tickets for this Saturday, but my friend just told me they can't make it. I'm sorry for the short notice. Would it be possible to move our reservation to Sunday afternoon instead? If there's a fee to change the tickets, please let me know. I can give you my reservation number if you need it.",
        "ko": "안녕하세요, 이번 토요일 박물관 표 두 장을 예약했는데 친구가 올 수 없다고 하네요. 갑자기 연락드려 죄송해요. 대신 일요일 오후로 예약을 옮길 수 있을까요? 변경 수수료가 있다면 알려 주세요. 필요하시면 예약 번호를 말씀드릴게요."
      }
    }
  },
  {
    "id": "mock-roleplay-solution",
    "studyId": "mock-roleplay-solution",
    "examId": "roleplay-solution",
    "source": "mock",
    "topic": "롤플레이 · 문제 해결",
    "category": "박물관",
    "type": "롤플레이",
    "en": "You arrive at the museum, but the staff cannot find your reservation. Explain the problem and suggest two ways to solve it.",
    "ko": "박물관에 도착했는데 예약을 찾지 못합니다. 문제를 설명하고 해결 방법 두 가지를 제안해 보세요.",
    "hint": "확인 가능한 증거를 설명하고 두 가지 해결책을 제안하세요.",
    "expressions": [
      "confirmation email: 예약 확인 이메일",
      "receipt: 영수증",
      "issue new tickets: 새 표를 발급하다"
    ],
    "foundation": {
      "text": "Hi, I booked tickets online, but you can't find my reservation. I have an email. Can you check again?",
      "ko": "안녕하세요, 온라인으로 표를 예약했는데 예약을 찾지 못하시네요. 이메일이 있어요. 다시 확인해 주실 수 있나요?"
    },
    "answers": {
      "il": {
        "text": "Hi, I booked tickets online, but you can't find my reservation. I have an email. Can you check again?",
        "ko": "안녕하세요, 온라인으로 표를 예약했는데 예약을 찾지 못하시네요. 이메일이 있어요. 다시 확인해 주실 수 있나요?"
      },
      "im": {
        "text": "Excuse me, I booked two tickets online, but you can't find my reservation. Could you check my booking number or email address again? If you still can't find it, could you give me new tickets after checking my receipt? I'd appreciate your help.",
        "ko": "실례합니다. 온라인으로 표 두 장을 예약했는데 예약을 찾지 못하시네요. 예약 번호나 이메일 주소로 다시 확인해 주시겠어요? 그래도 찾을 수 없다면 영수증을 확인한 후 새 표를 발급해 주실 수 있을까요? 도와주시면 감사하겠습니다."
      },
      "ih": {
        "text": "Excuse me, I booked two tickets online yesterday, but my reservation doesn't seem to be in your system. I have the confirmation email and the payment receipt on my phone. Could you try searching by my email address or reservation number? If that doesn't work, would it be possible to issue new tickets after checking the receipt? I'd really appreciate your help.",
        "ko": "실례합니다. 어제 온라인으로 표 두 장을 예약했는데 시스템에 예약이 없는 것 같아요. 휴대폰에 확인 이메일과 결제 영수증이 있어요. 이메일 주소나 예약 번호로 검색해 주시겠어요? 그래도 안 된다면 영수증 확인 후 새 표를 발급해 주실 수 있나요? 도와주시면 감사하겠습니다."
      }
    }
  },
  {
    "id": "mock-comparison",
    "studyId": "mock-comparison",
    "examId": "comparison",
    "source": "mock",
    "topic": "비교 설명",
    "category": "쇼핑",
    "type": "비교",
    "en": "Compare shopping online with shopping in a physical store. Which do you prefer and why?",
    "ko": "온라인 쇼핑과 매장 쇼핑을 비교하고 선호하는 방식을 설명해 보세요.",
    "hint": "온라인과 오프라인의 장단점, 선호와 이유를 말하세요.",
    "expressions": [
      "compare prices: 가격을 비교하다",
      "try on: 입어 보다",
      "make a return: 반품하다"
    ],
    "foundation": {
      "text": "Online shopping is easy and fast. But I like stores because I can try clothes on. I prefer shopping in stores.",
      "ko": "온라인 쇼핑은 쉽고 빨라요. 하지만 매장에서는 옷을 입어 볼 수 있어서 좋아요. 저는 매장 쇼핑을 더 좋아해요."
    },
    "answers": {
      "il": {
        "text": "Online shopping is easy and fast. But I like stores because I can try clothes on. I prefer shopping in stores.",
        "ko": "온라인 쇼핑은 쉽고 빨라요. 하지만 매장에서는 옷을 입어 볼 수 있어서 좋아요. 저는 매장 쇼핑을 더 좋아해요."
      },
      "im": {
        "text": "Shopping online is convenient because I can compare prices at home. However, I prefer going to a store when I buy clothes or shoes. I can try them on and check the size before I pay. So I use both methods depending on what I need.",
        "ko": "온라인 쇼핑은 집에서 가격을 비교할 수 있어서 편리해요. 하지만 옷이나 신발을 살 때는 매장에 가는 것을 선호해요. 결제 전에 입어 보고 사이즈를 확인할 수 있어요. 그래서 필요한 물건에 따라 두 방법을 모두 이용해요."
      },
      "ih": {
        "text": "Online shopping is convenient because I can compare prices and order things without leaving home. However, when I buy clothes or shoes, I prefer going to a physical store. I can check the fit and the material before paying, which saves me the trouble of making returns. So I shop online for everyday items, but I usually visit stores for things that need to fit well.",
        "ko": "온라인 쇼핑은 집에서 가격을 비교하고 주문할 수 있어 편리해요. 하지만 옷이나 신발을 살 때는 오프라인 매장을 선호해요. 구매 전에 착용감과 소재를 확인할 수 있어서 반품하는 번거로움을 줄여 주거든요. 그래서 생필품은 온라인으로, 사이즈가 중요한 물건은 매장에서 사는 편이에요."
      }
    }
  },
  {
    "id": "mock-unexpected",
    "studyId": "mock-unexpected",
    "examId": "unexpected",
    "source": "mock",
    "topic": "돌발 상황 · 의견",
    "category": "일상",
    "type": "의견",
    "en": "Some people prefer spending their free time alone, while others enjoy being with friends. What do you think? Give reasons and an example.",
    "ko": "혼자 보내는 시간과 친구와 보내는 시간 중 무엇을 선호하는지 이유와 사례를 들어 말해 보세요.",
    "hint": "자신의 선호와 이유, 구체적인 사례를 덧붙이세요.",
    "expressions": [
      "on the other hand: 반면에",
      "recharge: 재충전하다",
      "lift my mood: 기분을 좋게 하다"
    ],
    "foundation": {
      "text": "I like spending time with friends. We talk and eat good food together. But I also need quiet time at home.",
      "ko": "저는 친구들과 보내는 시간을 좋아해요. 함께 이야기하고 맛있는 음식을 먹어요. 하지만 집에서 조용히 쉴 시간도 필요해요."
    },
    "answers": {
      "il": {
        "text": "I like spending time with friends. We talk and eat good food together. But I also need quiet time at home.",
        "ko": "저는 친구들과 보내는 시간을 좋아해요. 함께 이야기하고 맛있는 음식을 먹어요. 하지만 집에서 조용히 쉴 시간도 필요해요."
      },
      "im": {
        "text": "I enjoy spending time with friends because we can talk and laugh together. For example, last weekend we had dinner and talked for two hours. But after a busy week, I sometimes want to stay home alone. I think both kinds of free time are important.",
        "ko": "친구들과 이야기하고 함께 웃을 수 있어서 같이 시간을 보내는 것을 좋아해요. 예를 들어 지난 주말에는 저녁을 먹으며 두 시간 동안 이야기했어요. 하지만 바쁜 한 주 뒤에는 가끔 혼자 집에 있고 싶어요. 두 가지 여가 시간 모두 중요하다고 생각해요."
      },
      "ih": {
        "text": "I think both are important, but it depends on how I'm feeling. After a stressful workweek, I sometimes need a quiet evening alone to recharge. On the other hand, meeting friends helps me feel connected and gives me a chance to laugh. For example, last weekend we had dinner together and talked for hours, which really lifted my mood. I try to make room for both kinds of free time.",
        "ko": "둘 다 중요하지만 그때그때 기분에 따라 달라요. 힘든 한 주를 보낸 뒤에는 혼자 조용한 저녁을 보내며 충전하고 싶을 때가 있어요. 반면 친구들을 만나면 유대감을 느끼고 웃을 기회가 생겨요. 예를 들어 지난 주말에 친구들과 저녁을 먹으며 몇 시간이나 이야기했더니 기분이 좋아졌어요. 두 가지 시간을 모두 가지려고 해요."
      }
    }
  },
  {
    "id": "mock-movie-1",
    "studyId": "mock-movie-1",
    "examId": "movie-1",
    "source": "mock",
    "topic": "영화 보기",
    "category": "영화 보기",
    "type": "묘사",
    "en": "What kind of movies do you like, and where do you usually watch them?",
    "ko": "어떤 종류의 영화를 좋아하고 보통 어디에서 보나요?",
    "hint": "장르와 관람 장소, 선택하는 이유를 말하세요.",
    "expressions": [
      "comedy movie: 코미디 영화",
      "big screen: 큰 화면",
      "make a difference: 차이를 만들다"
    ],
    "foundation": {
      "text": "I like comedy movies. I usually watch them at home.",
      "ko": "저는 코미디 영화를 좋아해요. 보통 집에서 봐요."
    },
    "answers": {
      "il": {
        "text": "I like comedy movies. I usually watch them at home.",
        "ko": "저는 코미디 영화를 좋아해요. 보통 집에서 봐요."
      },
      "im": {
        "text": "I usually watch comedy movies at home on weekends. They make me laugh and help me relax after a busy week. But when a new action movie comes out, I like going to the cinema. I enjoy the big screen and loud sound.",
        "ko": "보통 주말에 집에서 코미디 영화를 봐요. 웃게 해 주고 바쁜 한 주 뒤 긴장을 풀도록 도와줘요. 하지만 새 액션 영화가 나오면 극장에 가는 걸 좋아해요. 큰 화면과 큰 소리가 좋아요."
      },
      "ih": {
        "text": "I tend to watch comedies at home because I can relax without worrying about the time. For a big action movie, though, I prefer the cinema. The sound and the huge screen make a real difference.",
        "ko": "시간에 구애받지 않고 쉴 수 있어서 집에서 코미디를 보는 편이에요. 하지만 대형 액션 영화는 극장을 선호해요. 음향과 큰 화면이 정말 큰 차이를 만들어요."
      }
    }
  },
  {
    "id": "mock-movie-2",
    "studyId": "mock-movie-2",
    "examId": "movie-2",
    "source": "mock",
    "topic": "영화 보기",
    "category": "영화 보기",
    "type": "일상",
    "en": "Walk me through what you normally do when you go to see a movie.",
    "ko": "영화를 보러 갈 때 보통 하는 일을 순서대로 설명하세요.",
    "hint": "예약부터 관람 후 활동까지 순서대로 답하세요.",
    "expressions": [
      "check showtimes: 상영 시간을 확인하다",
      "book a seat: 좌석을 예약하다",
      "talk about the ending: 결말을 이야기하다"
    ],
    "foundation": {
      "text": "I buy a ticket online. I get popcorn and find my seat.",
      "ko": "온라인으로 표를 사요. 팝콘을 사고 제자리를 찾아요."
    },
    "answers": {
      "il": {
        "text": "I buy a ticket online. I get popcorn and find my seat.",
        "ko": "온라인으로 표를 사요. 팝콘을 사고 제자리를 찾아요."
      },
      "im": {
        "text": "First, I check the movie times on my phone and book a seat online. I usually arrive about twenty minutes early to buy popcorn. After the movie, I sometimes have dinner with my friends. We talk about the movie together.",
        "ko": "먼저 휴대폰으로 상영 시간을 확인하고 온라인으로 좌석을 예약해요. 보통 팝콘을 사려고 20분 정도 일찍 도착해요. 영화가 끝나면 가끔 친구들과 저녁을 먹어요. 함께 영화 이야기를 해요."
      },
      "ih": {
        "text": "I normally check the showtimes on my phone and book a seat near the middle. I arrive a little early to get a drink, and after the movie, my friends and I usually talk about the ending over dinner.",
        "ko": "보통 휴대폰으로 상영 시간을 확인하고 가운데 근처 좌석을 예약해요. 음료를 사려고 조금 일찍 도착하고 영화가 끝나면 친구들과 저녁을 먹으며 결말에 대해 이야기해요."
      }
    }
  },
  {
    "id": "mock-movie-3",
    "studyId": "mock-movie-3",
    "examId": "movie-3",
    "source": "mock",
    "topic": "영화 보기",
    "category": "영화 보기",
    "type": "과거 경험",
    "en": "Tell me about a movie that surprised you. What made it memorable?",
    "ko": "놀라웠던 영화와 기억에 남는 이유를 이야기하세요.",
    "hint": "영화를 보게 된 계기와 놀라웠던 장면을 설명하세요.",
    "expressions": [
      "mystery film: 미스터리 영화",
      "figure out: 알아내다",
      "miss a clue: 단서를 놓치다"
    ],
    "foundation": {
      "text": "I watched a movie with a surprising ending. I talked about it with my friend.",
      "ko": "결말이 놀라운 영화를 봤어요. 친구와 그 영화에 대해 이야기했어요."
    },
    "answers": {
      "il": {
        "text": "I watched a movie with a surprising ending. I talked about it with my friend.",
        "ko": "결말이 놀라운 영화를 봤어요. 친구와 그 영화에 대해 이야기했어요."
      },
      "im": {
        "text": "A friend recommended a mystery movie to me last month. I thought I knew what would happen, but the ending was very different. I was so surprised that I watched some parts again at home. My friend and I talked about the story for a long time.",
        "ko": "지난달 친구가 미스터리 영화를 추천했어요. 어떤 일이 일어날지 안다고 생각했지만 결말이 아주 달랐어요. 너무 놀라서 집에서 일부 장면을 다시 봤어요. 친구와 오랫동안 줄거리에 대해 이야기했어요."
      },
      "ih": {
        "text": "A friend once recommended a mystery film that I knew nothing about. I thought I had figured out the story halfway through, but the ending completely changed my understanding of it. We spent the whole ride home discussing the clues we had missed.",
        "ko": "친구가 제가 전혀 모르는 미스터리 영화를 추천했어요. 중간쯤 줄거리를 다 파악했다고 생각했지만 결말이 이해를 완전히 바꿨어요. 집에 오는 내내 놓친 단서에 대해 이야기했어요."
      }
    }
  },
  {
    "id": "mock-cafe-1",
    "studyId": "mock-cafe-1",
    "examId": "cafe-1",
    "source": "mock",
    "topic": "카페 가기",
    "category": "카페 가기",
    "type": "묘사",
    "en": "Describe a café you like to visit. What is special about it?",
    "ko": "좋아하는 카페의 모습과 특별한 점을 설명하세요.",
    "hint": "카페 위치, 인테리어, 좋아하는 이유를 말하세요.",
    "expressions": [
      "side street: 골목",
      "overlook a garden: 정원이 내려다보이다",
      "without distractions: 방해 없이"
    ],
    "foundation": {
      "text": "There is a small café near my home. It is quiet and has good coffee.",
      "ko": "집 근처에 작은 카페가 있어요. 조용하고 커피가 맛있어요."
    },
    "answers": {
      "il": {
        "text": "There is a small café near my home. It is quiet and has good coffee.",
        "ko": "집 근처에 작은 카페가 있어요. 조용하고 커피가 맛있어요."
      },
      "im": {
        "text": "My favorite café is on a quiet street near my home. It has wooden tables and a large window. I like sitting by the window because I can see a small garden. The coffee is good, and I can read there without much noise.",
        "ko": "제가 좋아하는 카페는 집 근처 조용한 거리에 있어요. 나무 테이블과 큰 창문이 있어요. 작은 정원이 보여서 창가에 앉는 것을 좋아해요. 커피가 맛있고 소음이 적어서 책을 읽을 수 있어요."
      },
      "ih": {
        "text": "My favorite café is tucked away on a side street. It has wooden tables and a large window overlooking a garden. Unlike the busy cafés near the station, it is quiet enough for me to read a book without distractions.",
        "ko": "제가 좋아하는 카페는 골목에 숨어 있어요. 나무 테이블과 정원이 보이는 큰 창이 있어요. 역 근처의 붐비는 카페와 달리 방해받지 않고 책을 읽을 만큼 조용해요."
      }
    }
  },
  {
    "id": "mock-cafe-2",
    "studyId": "mock-cafe-2",
    "examId": "cafe-2",
    "source": "mock",
    "topic": "카페 가기",
    "category": "카페 가기",
    "type": "일상",
    "en": "When you go to a café, what do you usually order and do?",
    "ko": "카페에 가면 보통 무엇을 주문하고 무엇을 하나요?",
    "hint": "주문 메뉴와 혼자 또는 친구와 하는 일을 설명하세요.",
    "expressions": [
      "order an iced latte: 아이스 라테를 주문하다",
      "catch up on reading: 밀린 독서를 하다",
      "put away: 치워 두다"
    ],
    "foundation": {
      "text": "I order an iced latte. I sit by the window and read.",
      "ko": "아이스 라테를 주문해요. 창가에 앉아 책을 읽어요."
    },
    "answers": {
      "il": {
        "text": "I order an iced latte. I sit by the window and read.",
        "ko": "아이스 라테를 주문해요. 창가에 앉아 책을 읽어요."
      },
      "im": {
        "text": "I usually order an iced latte and find a seat by the window. When I go alone, I read a book or listen to music. If I meet friends there, we talk about our week. I usually stay for about an hour.",
        "ko": "보통 아이스 라테를 주문하고 창가 자리를 찾아요. 혼자 가면 책을 읽거나 음악을 들어요. 친구들을 만나면 한 주 동안 있었던 일을 이야기해요. 보통 한 시간 정도 머물러요."
      },
      "ih": {
        "text": "I usually order an iced latte and look for a table near the window. If I'm alone, I catch up on reading. When I'm with friends, we put our phones away and spend an hour talking about what's been going on in our lives.",
        "ko": "보통 아이스 라테를 주문하고 창가 자리를 찾아요. 혼자라면 밀린 독서를 해요. 친구와 함께라면 휴대폰을 내려놓고 한 시간쯤 근황을 이야기해요."
      }
    }
  },
  {
    "id": "mock-cafe-3",
    "studyId": "mock-cafe-3",
    "examId": "cafe-3",
    "source": "mock",
    "topic": "카페 가기",
    "category": "카페 가기",
    "type": "문제 해결",
    "en": "Describe a time when something went wrong at a café. How did you handle it?",
    "ko": "카페에서 문제가 생긴 경험과 해결 방법을 말하세요.",
    "hint": "잘못된 음료와 직원에게 요청한 해결 방법을 말하세요.",
    "expressions": [
      "decaf coffee: 디카페인 커피",
      "show the receipt: 영수증을 보여 주다",
      "double-check: 다시 확인하다"
    ],
    "foundation": {
      "text": "Once I got the wrong drink. I told the staff, and they changed it.",
      "ko": "한 번은 잘못된 음료를 받았어요. 직원에게 말했고 바꿔 주었어요."
    },
    "answers": {
      "il": {
        "text": "Once I got the wrong drink. I told the staff, and they changed it.",
        "ko": "한 번은 잘못된 음료를 받았어요. 직원에게 말했고 바꿔 주었어요."
      },
      "im": {
        "text": "Last month, I ordered a decaf coffee, but I wasn't sure if I got the right drink. I showed my receipt to the staff and asked them to check it. They apologized and made me a new coffee. I was happy with the service.",
        "ko": "지난달 디카페인 커피를 주문했지만 맞는 음료를 받았는지 확신이 없었어요. 직원에게 영수증을 보여 주고 확인해 달라고 했어요. 직원은 사과하고 새 커피를 만들어 주었어요. 서비스에 만족했어요."
      },
      "ih": {
        "text": "Last month, I ordered a decaf coffee late in the afternoon, but the cup wasn't marked as decaf. I politely showed the receipt to the barista and asked them to double-check. They apologized and made a fresh drink, so I was able to enjoy it without worrying about staying awake.",
        "ko": "지난달 늦은 오후에 디카페인 커피를 주문했는데 컵에 표시가 없었어요. 직원에게 정중하게 영수증을 보여 주며 다시 확인해 달라고 했어요. 사과하고 새 음료를 만들어 주어 잠을 못 잘 걱정 없이 마셨어요."
      }
    }
  },
  {
    "id": "mock-music-new-1",
    "studyId": "mock-music-new-1",
    "examId": "music-new-1",
    "source": "mock",
    "topic": "음악 감상",
    "category": "음악 감상",
    "type": "묘사",
    "en": "What kind of music do you listen to? Describe your favorite style or artist.",
    "ko": "어떤 음악을 듣는지, 좋아하는 음악 스타일이나 가수를 설명하세요.",
    "hint": "좋아하는 음악 스타일과 상황별 선호를 설명하세요.",
    "expressions": [
      "upbeat songs: 신나는 노래",
      "stay motivated: 동기를 유지하다",
      "settle down: 진정하다"
    ],
    "foundation": {
      "text": "I like pop music. I enjoy songs with a fast beat.",
      "ko": "저는 팝 음악을 좋아해요. 빠른 비트의 노래를 즐겨요."
    },
    "answers": {
      "il": {
        "text": "I like pop music. I enjoy songs with a fast beat.",
        "ko": "저는 팝 음악을 좋아해요. 빠른 비트의 노래를 즐겨요."
      },
      "im": {
        "text": "I mostly listen to pop music with a fast beat. I also enjoy quiet guitar music at night. Fast songs give me energy when I exercise, and slow songs help me relax. I usually choose music depending on my mood.",
        "ko": "주로 비트가 빠른 팝 음악을 들어요. 밤에는 조용한 기타 음악도 즐겨요. 빠른 노래는 운동할 때 힘을 주고 느린 노래는 긴장을 풀어 줘요. 보통 기분에 따라 음악을 골라요."
      },
      "ih": {
        "text": "I listen to a mixture of pop and acoustic music. Upbeat songs help me stay motivated when I'm exercising, while softer guitar music helps me settle down at night. I care more about the mood of a song than the popularity of the artist.",
        "ko": "팝과 어쿠스틱 음악을 섞어 들어요. 신나는 노래는 운동할 때 동기를 유지하게 해 주고 부드러운 기타 음악은 밤에 진정하도록 도와줘요. 가수의 인기보다 곡의 분위기를 더 중요하게 생각해요."
      }
    }
  },
  {
    "id": "mock-music-new-2",
    "studyId": "mock-music-new-2",
    "examId": "music-new-2",
    "source": "mock",
    "topic": "음악 감상",
    "category": "음악 감상",
    "type": "일상",
    "en": "How do you find new music, and when do you listen to it?",
    "ko": "새로운 음악을 어떻게 찾고 언제 듣나요?",
    "hint": "새 음악을 찾고 저장하는 방법과 듣는 시간을 말하세요.",
    "expressions": [
      "recommended playlist: 추천 재생 목록",
      "save a song: 노래를 저장하다",
      "morning commute: 아침 출근길"
    ],
    "foundation": {
      "text": "I find songs on a music app. I listen on the bus.",
      "ko": "음악 앱에서 노래를 찾아요. 버스에서 들어요."
    },
    "answers": {
      "il": {
        "text": "I find songs on a music app. I listen on the bus.",
        "ko": "음악 앱에서 노래를 찾아요. 버스에서 들어요."
      },
      "im": {
        "text": "I use a music app to find new songs. When the app recommends a song I like, I add it to my playlist. I often listen to music on my way to work. It makes the trip feel much shorter.",
        "ko": "음악 앱으로 새로운 노래를 찾아요. 앱이 마음에 드는 노래를 추천하면 재생 목록에 추가해요. 출근길에 음악을 자주 들어요. 이동 시간이 훨씬 짧게 느껴져요."
      },
      "ih": {
        "text": "I often discover songs through playlists recommended by my music app. If I hear something I like, I save it to a separate playlist. My morning commute is when I listen most, since music makes the trip feel shorter.",
        "ko": "음악 앱이 추천하는 재생 목록에서 노래를 자주 발견해요. 마음에 드는 곡을 들으면 별도 목록에 저장해요. 음악 덕분에 이동 시간이 짧게 느껴져 아침 이동 중에 가장 많이 들어요."
      }
    }
  },
  {
    "id": "mock-music-new-3",
    "studyId": "mock-music-new-3",
    "examId": "music-new-3",
    "source": "mock",
    "topic": "음악 감상",
    "category": "음악 감상",
    "type": "과거 경험",
    "en": "Tell me about a song connected to a particular memory.",
    "ko": "특별한 기억과 연결된 노래를 이야기하세요.",
    "hint": "노래와 연결된 장소, 사람, 감정을 설명하세요.",
    "expressions": [
      "road trip: 자동차 여행",
      "along the coast: 해안을 따라",
      "remind me of: ~을 떠올리게 하다"
    ],
    "foundation": {
      "text": "One song reminds me of a summer trip. We played it in the car.",
      "ko": "한 노래가 여름 여행을 떠올리게 해요. 차에서 그 노래를 틀었어요."
    },
    "answers": {
      "il": {
        "text": "One song reminds me of a summer trip. We played it in the car.",
        "ko": "한 노래가 여름 여행을 떠올리게 해요. 차에서 그 노래를 틀었어요."
      },
      "im": {
        "text": "A few years ago, I went on a summer trip with my friends. We played the same song many times while driving along the coast. We sang together and enjoyed the view of the sea. Whenever I hear that song, I think about that happy weekend.",
        "ko": "몇 년 전 친구들과 여름 여행을 갔어요. 해안을 따라 운전하면서 같은 노래를 여러 번 틀었어요. 함께 노래하고 바다 풍경을 즐겼어요. 그 노래를 들을 때마다 행복했던 주말이 떠올라요."
      },
      "ih": {
        "text": "There's a song my friends and I played repeatedly on a road trip a few years ago. We were driving along the coast with the windows open. Whenever I hear that song now, I remember the sea breeze and how carefree we felt that weekend.",
        "ko": "몇 년 전 친구들과 자동차 여행에서 반복해서 틀었던 노래가 있어요. 창문을 열고 해안을 따라 달렸어요. 지금도 그 노래를 들으면 바닷바람과 그 주말의 홀가분한 기분이 떠올라요."
      }
    }
  },
  {
    "id": "mock-cook-1",
    "studyId": "mock-cook-1",
    "examId": "cook-1",
    "source": "mock",
    "topic": "요리",
    "category": "요리",
    "type": "묘사",
    "en": "What dishes do you like to cook? Describe your kitchen or ingredients.",
    "ko": "어떤 음식을 요리하기 좋아하는지, 주방이나 재료를 설명하세요.",
    "hint": "즐겨 만드는 요리와 주방, 자주 쓰는 재료를 설명하세요.",
    "expressions": [
      "basic ingredients: 기본 재료",
      "leftover rice: 남은 밥",
      "on hand: 갖춰 둔"
    ],
    "foundation": {
      "text": "I like cooking fried rice. I use eggs and vegetables.",
      "ko": "볶음밥을 만드는 걸 좋아해요. 달걀과 채소를 사용해요."
    },
    "answers": {
      "il": {
        "text": "I like cooking fried rice. I use eggs and vegetables.",
        "ko": "볶음밥을 만드는 걸 좋아해요. 달걀과 채소를 사용해요."
      },
      "im": {
        "text": "I like making fried rice because it is easy and quick. My kitchen is small, but I have a good frying pan. I usually use eggs, onions, and leftover rice. I can make dinner without buying many ingredients.",
        "ko": "쉽고 빠르게 만들 수 있어서 볶음밥 만드는 것을 좋아해요. 주방은 작지만 좋은 프라이팬이 있어요. 보통 달걀, 양파, 남은 밥을 사용해요. 재료를 많이 사지 않고 저녁을 만들 수 있어요."
      },
      "ih": {
        "text": "I enjoy making simple meals such as fried rice and pasta. My kitchen is quite small, so I keep a few basic ingredients on hand rather than buying lots of equipment. Eggs, onions and leftover rice are usually enough for a quick dinner.",
        "ko": "볶음밥이나 파스타처럼 간단한 음식을 만드는 걸 좋아해요. 주방이 꽤 작아서 장비를 많이 사기보다 기본 재료 몇 가지를 갖춰 둬요. 달걀, 양파, 남은 밥이면 간단한 저녁을 만들기에 충분해요."
      }
    }
  },
  {
    "id": "mock-cook-2",
    "studyId": "mock-cook-2",
    "examId": "cook-2",
    "source": "mock",
    "topic": "요리",
    "category": "요리",
    "type": "일상",
    "en": "Explain how you prepare a meal you often make, from start to finish.",
    "ko": "자주 만드는 음식을 처음부터 끝까지 어떻게 준비하는지 설명하세요.",
    "hint": "재료 손질부터 완성까지 순서대로 설명하세요.",
    "expressions": [
      "chop vegetables: 채소를 썰다",
      "scramble an egg: 달걀을 저어 익히다",
      "a splash of: 소량의"
    ],
    "foundation": {
      "text": "I cut vegetables and heat a pan. I add rice and an egg, then mix everything.",
      "ko": "채소를 썰고 팬을 데워요. 밥과 달걀을 넣고 섞어요."
    },
    "answers": {
      "il": {
        "text": "I cut vegetables and heat a pan. I add rice and an egg, then mix everything.",
        "ko": "채소를 썰고 팬을 데워요. 밥과 달걀을 넣고 섞어요."
      },
      "im": {
        "text": "First, I cut some vegetables and heat a little oil in a pan. I cook the vegetables, add rice, and mix everything well. Then I add an egg and a little soy sauce. It takes about fifteen minutes to make fried rice.",
        "ko": "먼저 채소를 썰고 팬에 기름을 조금 두르고 데워요. 채소를 익히고 밥을 넣어 잘 섞어요. 그다음 달걀과 간장을 조금 넣어요. 볶음밥을 만드는 데 약 15분이 걸려요."
      },
      "ih": {
        "text": "For fried rice, I chop whatever vegetables I have and fry them in a little oil. Then I add cold rice and break up any lumps. I move the rice to one side, scramble an egg, and finish with a splash of soy sauce. The whole meal takes about fifteen minutes.",
        "ko": "볶음밥을 만들 때는 있는 채소를 썰어 기름에 볶아요. 찬 밥을 넣고 뭉친 부분을 풀어요. 밥을 한쪽으로 옮겨 달걀을 익히고 간장을 조금 넣어 마무리해요. 전체 과정은 약 15분 걸려요."
      }
    }
  },
  {
    "id": "mock-cook-3",
    "studyId": "mock-cook-3",
    "examId": "cook-3",
    "source": "mock",
    "topic": "요리",
    "category": "요리",
    "type": "문제 해결",
    "en": "Have you ever made a dish that did not turn out as planned? What happened?",
    "ko": "요리가 계획대로 되지 않았던 경험을 이야기하세요.",
    "hint": "요리 실수, 해결 방법, 배운 점을 말하세요.",
    "expressions": [
      "too salty: 너무 짠",
      "add seasoning: 양념을 넣다",
      "little by little: 조금씩"
    ],
    "foundation": {
      "text": "I put too much salt in my soup. I added more water, and it tasted better.",
      "ko": "국에 소금을 너무 많이 넣었어요. 물을 더 넣자 맛이 좋아졌어요."
    },
    "answers": {
      "il": {
        "text": "I put too much salt in my soup. I added more water, and it tasted better.",
        "ko": "국에 소금을 너무 많이 넣었어요. 물을 더 넣자 맛이 좋아졌어요."
      },
      "im": {
        "text": "One day, I tried making soup for dinner, but I added too much salt. The soup tasted terrible at first. I added more water and vegetables, and it got better. Now I always taste my food before adding more salt.",
        "ko": "어느 날 저녁으로 국을 끓였는데 소금을 너무 많이 넣었어요. 처음에는 맛이 형편없었어요. 물과 채소를 더 넣자 맛이 좋아졌어요. 이제는 소금을 더 넣기 전에 항상 맛을 봐요."
      },
      "ih": {
        "text": "When I first tried making soup, I kept adding seasoning without tasting it. By the time I served it, it was far too salty. I added water and some extra vegetables to save it. That experience taught me to taste my food little by little instead of following measurements blindly.",
        "ko": "처음 국을 끓일 때 맛을 보지 않고 양념을 계속 넣었어요. 내놓을 때는 너무 짰어요. 물과 채소를 더 넣어 살렸어요. 그 경험으로 양을 무작정 따르기보다 조금씩 맛을 보는 법을 배웠어요."
      }
    }
  },
  {
    "id": "mock-walk-1",
    "studyId": "mock-walk-1",
    "examId": "walk-1",
    "source": "mock",
    "topic": "걷기",
    "category": "걷기",
    "type": "묘사",
    "en": "Describe the route you like to walk along. What can you see there?",
    "ko": "즐겨 걷는 길과 그곳에서 볼 수 있는 것을 설명하세요.",
    "hint": "산책로의 위치, 볼거리, 좋아하는 구간을 설명하세요.",
    "expressions": [
      "walking path: 산책로",
      "lined with trees: 나무가 늘어선",
      "change with the seasons: 계절에 따라 변하다"
    ],
    "foundation": {
      "text": "I walk in a park near my house. There are trees and benches.",
      "ko": "집 근처 공원에서 걸어요. 나무와 벤치가 있어요."
    },
    "answers": {
      "il": {
        "text": "I walk in a park near my house. There are trees and benches.",
        "ko": "집 근처 공원에서 걸어요. 나무와 벤치가 있어요."
      },
      "im": {
        "text": "I like walking along a stream near my neighborhood. There are many trees, benches, and a small bridge. I often stop near the bridge to look at the water. The route is peaceful, especially in the evening.",
        "ko": "동네 근처 개울을 따라 걷는 것을 좋아해요. 나무와 벤치가 많고 작은 다리도 있어요. 다리 근처에서 물을 보려고 자주 멈춰요. 특히 저녁에는 산책로가 평화로워요."
      },
      "ih": {
        "text": "There's a walking path along a stream near my neighborhood. It is lined with trees, and there are benches where people can stop and rest. I particularly like the stretch near the bridge because the view changes with the seasons.",
        "ko": "동네 근처 개울을 따라 산책로가 있어요. 나무가 늘어서 있고 사람들이 쉬어 갈 벤치도 있어요. 특히 계절에 따라 풍경이 달라지는 다리 근처 구간을 좋아해요."
      }
    }
  },
  {
    "id": "mock-walk-2",
    "studyId": "mock-walk-2",
    "examId": "walk-2",
    "source": "mock",
    "topic": "걷기",
    "category": "걷기",
    "type": "일상",
    "en": "How often do you go for walks, and how do you fit them into your day?",
    "ko": "얼마나 자주 걷고 하루 일정에 어떻게 넣나요?",
    "hint": "빈도와 시간, 날씨에 따른 습관을 말하세요.",
    "expressions": [
      "most evenings: 대부분의 저녁",
      "take a longer route: 더 긴 길로 가다",
      "fit into my day: 하루 일정에 넣다"
    ],
    "foundation": {
      "text": "I walk after dinner three times a week. I walk for thirty minutes.",
      "ko": "일주일에 세 번 저녁 식사 후 걸어요. 30분 걸어요."
    },
    "answers": {
      "il": {
        "text": "I walk after dinner three times a week. I walk for thirty minutes.",
        "ko": "일주일에 세 번 저녁 식사 후 걸어요. 30분 걸어요."
      },
      "im": {
        "text": "I try to walk about three or four times a week. I usually go outside after dinner and walk for thirty minutes. When the weather is nice, I take a longer route. Walking helps me relax and sleep better at night.",
        "ko": "일주일에 세 번이나 네 번 정도 걸으려고 해요. 보통 저녁 식사 후 밖에 나가 30분 동안 걸어요. 날씨가 좋으면 더 긴 길로 가요. 걷기는 긴장을 풀고 밤에 더 잘 자도록 도와줘요."
      },
      "ih": {
        "text": "I try to go for a walk most evenings, even if I only have twenty minutes. I usually leave after dinner and take a longer route when the weather is nice. It has become a useful way to separate my busy day from my free time.",
        "ko": "20분밖에 없어도 대부분의 저녁에 산책하려고 해요. 보통 저녁 식사 후 나가고 날씨가 좋으면 더 긴 길로 걸어요. 바쁜 하루와 여가 시간을 구분하는 좋은 방법이 되었어요."
      }
    }
  },
  {
    "id": "mock-walk-3",
    "studyId": "mock-walk-3",
    "examId": "walk-3",
    "source": "mock",
    "topic": "걷기",
    "category": "걷기",
    "type": "과거 경험",
    "en": "Tell me about a walk you remember because something unexpected happened.",
    "ko": "예상하지 못한 일이 일어나 기억에 남는 산책을 이야기하세요.",
    "hint": "예상치 못한 날씨 변화와 도움을 받은 일을 이야기하세요.",
    "expressions": [
      "sudden shower: 갑작스러운 소나기",
      "take shelter: 비를 피하다",
      "share an umbrella: 우산을 함께 쓰다"
    ],
    "foundation": {
      "text": "It started raining during my walk. I waited under a roof and went home.",
      "ko": "산책 중 비가 내리기 시작했어요. 지붕 아래에서 기다렸다가 집에 갔어요."
    },
    "answers": {
      "il": {
        "text": "It started raining during my walk. I waited under a roof and went home.",
        "ko": "산책 중 비가 내리기 시작했어요. 지붕 아래에서 기다렸다가 집에 갔어요."
      },
      "im": {
        "text": "One evening, I was walking in the park when it suddenly started raining. I didn't have an umbrella, so I waited near a convenience store. Another person offered to share their umbrella with me. I was surprised and very thankful.",
        "ko": "어느 저녁 공원을 걷고 있는데 갑자기 비가 오기 시작했어요. 우산이 없어서 편의점 근처에서 기다렸어요. 다른 사람이 우산을 함께 쓰자고 했어요. 놀랐고 정말 고마웠어요."
      },
      "ih": {
        "text": "One evening, a sudden shower caught me halfway around the park. I had left my umbrella at home, so I took shelter near a convenience store. Another walker offered to share their umbrella, and we chatted on the way back. It was a small act of kindness that made my day.",
        "ko": "어느 저녁 공원을 절반쯤 돌았을 때 갑자기 소나기가 내렸어요. 우산을 집에 두고 와서 편의점 근처로 비를 피했어요. 다른 산책객이 우산을 함께 쓰자고 해서 돌아오는 길에 대화했어요. 하루를 기분 좋게 만든 작은 친절이었어요."
      }
    }
  },
  {
    "id": "mock-domestic-1",
    "studyId": "mock-domestic-1",
    "examId": "domestic-1",
    "source": "mock",
    "topic": "국내 여행",
    "category": "국내 여행",
    "type": "묘사",
    "en": "Describe a place in your country that you enjoy visiting.",
    "ko": "국내에서 즐겨 방문하는 장소를 설명하세요.",
    "hint": "여행지의 특징, 즐길 거리와 추천 이유를 설명하세요.",
    "expressions": [
      "traditional streets: 전통 거리",
      "local dishes: 지역 음식",
      "short break: 짧은 휴식"
    ],
    "foundation": {
      "text": "I like visiting Jeonju. It has old houses and delicious food.",
      "ko": "전주에 가는 걸 좋아해요. 오래된 집과 맛있는 음식이 있어요."
    },
    "answers": {
      "il": {
        "text": "I like visiting Jeonju. It has old houses and delicious food.",
        "ko": "전주에 가는 걸 좋아해요. 오래된 집과 맛있는 음식이 있어요."
      },
      "im": {
        "text": "I enjoy visiting Jeonju because it has beautiful traditional houses and good food. I like walking around the old streets and trying local dishes. There are also many small cafés where I can take a break. It's a great place for a short weekend trip.",
        "ko": "아름다운 전통 가옥과 맛있는 음식이 있어서 전주에 가는 것을 좋아해요. 오래된 거리를 걷고 지역 음식을 맛보는 게 좋아요. 잠시 쉴 수 있는 작은 카페도 많아요. 짧은 주말여행에 좋은 곳이에요."
      },
      "ih": {
        "text": "I enjoy visiting Jeonju because the traditional streets have a different atmosphere from the city where I live. I can walk between old houses, try local dishes and stop at small cafés. It is a good destination for a short break without a complicated itinerary.",
        "ko": "전주는 제가 사는 도시와 전통 거리의 분위기가 달라 방문하는 걸 좋아해요. 오래된 집 사이를 걷고 현지 음식을 먹고 작은 카페에 들를 수 있어요. 복잡한 일정 없이 짧게 쉬기 좋은 여행지예요."
      }
    }
  },
  {
    "id": "mock-domestic-2",
    "studyId": "mock-domestic-2",
    "examId": "domestic-2",
    "source": "mock",
    "topic": "국내 여행",
    "category": "국내 여행",
    "type": "일상",
    "en": "What do you usually do to prepare for a domestic trip?",
    "ko": "국내 여행을 준비할 때 보통 무엇을 하나요?",
    "hint": "교통, 숙소, 여행 일정 준비 과정을 설명하세요.",
    "expressions": [
      "compare transport options: 교통수단을 비교하다",
      "book accommodation: 숙소를 예약하다",
      "leave free time: 여유 시간을 남기다"
    ],
    "foundation": {
      "text": "I check the weather and book a hotel. I pack a small bag.",
      "ko": "날씨를 확인하고 숙소를 예약해요. 작은 가방을 싸요."
    },
    "answers": {
      "il": {
        "text": "I check the weather and book a hotel. I pack a small bag.",
        "ko": "날씨를 확인하고 숙소를 예약해요. 작은 가방을 싸요."
      },
      "im": {
        "text": "Before a trip, I check the weather and decide how to get there. Then I book a hotel near a bus or train station. I also look for good restaurants and places to visit. I try not to make my schedule too busy.",
        "ko": "여행 전에 날씨를 확인하고 어떻게 갈지 결정해요. 그다음 버스나 기차역 근처 숙소를 예약해요. 맛있는 식당과 방문할 장소도 찾아요. 일정을 너무 빡빡하게 만들지 않으려고 해요."
      },
      "ih": {
        "text": "Before a domestic trip, I compare transport options and check whether the places I want to visit are open. I book accommodation near public transport, then make a short list of restaurants. I leave some free time in my schedule so I can explore without rushing.",
        "ko": "국내 여행 전 교통수단을 비교하고 가려는 장소의 운영 여부를 확인해요. 대중교통 근처 숙소를 예약하고 식당 목록을 간단히 만들어요. 서두르지 않고 둘러볼 수 있도록 일정에 여유도 남겨 둬요."
      }
    }
  },
  {
    "id": "mock-domestic-3",
    "studyId": "mock-domestic-3",
    "examId": "domestic-3",
    "source": "mock",
    "topic": "국내 여행",
    "category": "국내 여행",
    "type": "문제 해결",
    "en": "Describe a domestic trip that did not go as you expected. How did you adapt?",
    "ko": "예상대로 진행되지 않은 국내 여행과 대처 방법을 설명하세요.",
    "hint": "날씨로 바뀐 계획과 대체 활동, 결과를 이야기하세요.",
    "expressions": [
      "strong winds: 강한 바람",
      "indoor activities: 실내 활동",
      "backup plan: 대안 계획"
    ],
    "foundation": {
      "text": "It rained on my trip. I visited a museum instead of the beach.",
      "ko": "여행 중 비가 왔어요. 해변 대신 박물관을 방문했어요."
    },
    "answers": {
      "il": {
        "text": "It rained on my trip. I visited a museum instead of the beach.",
        "ko": "여행 중 비가 왔어요. 해변 대신 박물관을 방문했어요."
      },
      "im": {
        "text": "Last year, I went to the coast for a weekend. The weather was bad, so I couldn't spend much time at the beach. Instead, I found a local museum and visited it with my friend. We had a great time, even though our plans changed.",
        "ko": "작년에 주말 동안 해안으로 여행을 갔어요. 날씨가 좋지 않아 해변에서 많은 시간을 보낼 수 없었어요. 대신 지역 박물관을 찾아 친구와 방문했어요. 계획은 바뀌었지만 즐거운 시간을 보냈어요."
      },
      "ih": {
        "text": "On a weekend trip to the coast, strong winds made it impossible to spend the afternoon outdoors. Rather than waiting at the hotel, I looked up indoor activities and found a local museum. It ended up being the highlight of the trip, and I learned to keep a backup plan when traveling.",
        "ko": "해안으로 주말여행을 갔는데 강한 바람 때문에 오후에 밖에서 시간을 보낼 수 없었어요. 호텔에서 기다리는 대신 실내 활동을 검색해 지역 박물관을 찾았어요. 결국 여행에서 가장 좋았던 일이 되었고 여행 시 대안 계획을 준비하는 법을 배웠어요."
      }
    }
  },
  {
    "id": "mock-staycation-1",
    "studyId": "mock-staycation-1",
    "examId": "staycation-1",
    "source": "mock",
    "topic": "집에서 보내는 휴가",
    "category": "집에서 보내는 휴가",
    "type": "묘사",
    "en": "Describe the kind of vacation you enjoy spending at home.",
    "ko": "집에서 어떤 휴가를 보내기 좋아하는지 설명하세요.",
    "hint": "휴가에 하는 일과 집에서 쉬는 이유를 설명하세요.",
    "expressions": [
      "fixed schedule: 정해진 일정",
      "sleep late: 늦게 일어나다",
      "crowded tourist spots: 붐비는 관광지"
    ],
    "foundation": {
      "text": "I sleep late and watch movies. I enjoy the quiet time.",
      "ko": "늦게 일어나고 영화를 봐요. 조용한 시간을 즐겨요."
    },
    "answers": {
      "il": {
        "text": "I sleep late and watch movies. I enjoy the quiet time.",
        "ko": "늦게 일어나고 영화를 봐요. 조용한 시간을 즐겨요."
      },
      "im": {
        "text": "When I spend my vacation at home, I like sleeping late and making a nice breakfast. I watch movies, read books, and sometimes go for a walk. I don't have to follow a busy schedule. That's why I feel relaxed at home.",
        "ko": "집에서 휴가를 보낼 때 늦게 일어나 맛있는 아침을 만드는 것을 좋아해요. 영화를 보고 책을 읽으며 가끔 산책해요. 바쁜 일정을 따를 필요가 없어요. 그래서 집에서 마음이 편해요."
      },
      "ih": {
        "text": "For me, an ideal vacation at home means having no alarm clock or fixed schedule. I make a nice breakfast, watch a film I've been meaning to see, and sometimes take a short walk. It gives me time to enjoy my own space instead of dealing with crowded tourist spots.",
        "ko": "저에게 이상적인 집에서의 휴가는 알람이나 정해진 일정이 없는 것이에요. 맛있는 아침을 만들고 보고 싶었던 영화를 보며 가끔 산책해요. 붐비는 관광지 대신 제 공간을 즐길 시간을 줘요."
      }
    }
  },
  {
    "id": "mock-staycation-2",
    "studyId": "mock-staycation-2",
    "examId": "staycation-2",
    "source": "mock",
    "topic": "집에서 보내는 휴가",
    "category": "집에서 보내는 휴가",
    "type": "일상",
    "en": "How do you make a day off at home feel different from an ordinary day?",
    "ko": "집에서 쉬는 날을 평소와 다르게 보내려면 어떻게 하나요?",
    "hint": "평소와 다르게 보내는 휴일 습관을 말하세요.",
    "expressions": [
      "put messages on silent: 메시지를 무음으로 하다",
      "chores: 집안일",
      "slow down: 여유를 갖다"
    ],
    "foundation": {
      "text": "I don't check work messages. I order good food and relax.",
      "ko": "업무 메시지를 확인하지 않아요. 맛있는 음식을 주문하고 쉬어요."
    },
    "answers": {
      "il": {
        "text": "I don't check work messages. I order good food and relax.",
        "ko": "업무 메시지를 확인하지 않아요. 맛있는 음식을 주문하고 쉬어요."
      },
      "im": {
        "text": "On a day off, I turn off work notifications and try not to do too much housework. I order something special for lunch and spend time on my hobbies. In the evening, I watch a movie without worrying about the time. It feels different from a normal workday.",
        "ko": "쉬는 날에는 업무 알림을 끄고 집안일을 너무 많이 하지 않으려고 해요. 점심에는 특별한 음식을 주문하고 취미에 시간을 써요. 저녁에는 시간 걱정 없이 영화를 봐요. 평소 근무일과 다르게 느껴져요."
      },
      "ih": {
        "text": "I put my work messages on silent and make an effort not to fill the day with chores. I might order something special for lunch or spend the afternoon working on a hobby. The important thing is to give myself permission to slow down.",
        "ko": "업무 메시지를 무음으로 하고 집안일로 하루를 채우지 않으려고 해요. 점심에 특별한 음식을 주문하거나 오후에 취미를 즐겨요. 중요한 것은 스스로 느긋하게 지내도록 허락하는 것이에요."
      }
    }
  },
  {
    "id": "mock-staycation-3",
    "studyId": "mock-staycation-3",
    "examId": "staycation-3",
    "source": "mock",
    "topic": "집에서 보내는 휴가",
    "category": "집에서 보내는 휴가",
    "type": "과거 경험",
    "en": "Tell me about a memorable vacation you spent at home rather than traveling.",
    "ko": "여행하지 않고 집에서 보낸 기억에 남는 휴가를 이야기하세요.",
    "hint": "집에서 보낸 휴가의 활동과 휴식 후 감정을 말하세요.",
    "expressions": [
      "stock the fridge: 냉장고를 채우다",
      "finish a book: 책을 끝까지 읽다",
      "feel refreshed: 상쾌하다"
    ],
    "foundation": {
      "text": "Last summer I stayed home for three days. I cooked and watched a new series.",
      "ko": "지난여름 사흘 동안 집에 있었어요. 요리하고 새 드라마를 봤어요."
    },
    "answers": {
      "il": {
        "text": "Last summer I stayed home for three days. I cooked and watched a new series.",
        "ko": "지난여름 사흘 동안 집에 있었어요. 요리하고 새 드라마를 봤어요."
      },
      "im": {
        "text": "Last summer, I had three days off and decided to stay home because it was very hot. I tried a new recipe, watched a TV series, and finished a book. I also took short walks in the evening. I felt refreshed after the vacation.",
        "ko": "지난여름 사흘 휴가를 받았는데 날씨가 너무 더워 집에 있기로 했어요. 새로운 요리법을 시도하고 드라마를 보고 책 한 권을 끝냈어요. 저녁에는 짧게 산책도 했어요. 휴가 후 상쾌한 기분이 들었어요."
      },
      "ih": {
        "text": "Last summer I had a few days off but decided not to travel because the weather was so hot. I stocked the fridge, tried a new recipe, and finally finished a book I'd started months earlier. I was surprised by how refreshed I felt afterward, even though I had barely left my neighborhood.",
        "ko": "지난여름 며칠 휴가가 있었지만 너무 더워 여행하지 않기로 했어요. 냉장고를 채우고 새 요리법을 시도하고 몇 달 전 시작한 책도 끝냈어요. 동네를 거의 벗어나지 않았는데도 이후 얼마나 상쾌했는지 놀랐어요."
      }
    }
  },
  {
    "id": "mock-unexpected-weather",
    "studyId": "mock-unexpected-weather",
    "examId": "unexpected-weather",
    "source": "mock",
    "topic": "돌발 · 날씨",
    "category": "날씨",
    "type": "돌발",
    "en": "How does the weather affect your daily plans? Tell me about a recent example.",
    "ko": "날씨가 일상 계획에 어떤 영향을 주는지 최근 사례를 말하세요.",
    "hint": "평소 날씨의 영향과 최근 계획을 바꾼 경험을 설명하세요.",
    "expressions": [
      "weather forecast: 일기 예보",
      "heavy rain: 폭우",
      "switch to: ~로 바꾸다"
    ],
    "foundation": {
      "text": "I check the weather every morning. Last Saturday it rained, so I stayed home.",
      "ko": "매일 아침 날씨를 확인해요. 지난 토요일에는 비가 와서 집에 있었어요."
    },
    "answers": {
      "il": {
        "text": "I check the weather every morning. Last Saturday it rained, so I stayed home.",
        "ko": "매일 아침 날씨를 확인해요. 지난 토요일에는 비가 와서 집에 있었어요."
      },
      "im": {
        "text": "I usually check the weather before I leave home because it affects my plans. Last Saturday, I planned to go to an outdoor market with a friend. It was going to rain heavily, so we went to a shopping center instead. We had lunch and enjoyed our day.",
        "ko": "날씨가 계획에 영향을 주기 때문에 보통 집에서 나가기 전에 확인해요. 지난 토요일 친구와 야외 시장에 가려고 했어요. 비가 많이 올 예정이라 대신 쇼핑몰에 갔어요. 점심을 먹고 즐거운 하루를 보냈어요."
      },
      "ih": {
        "text": "The weather affects how I get around and what I do after work. Last Saturday, I had planned to meet a friend at an outdoor market, but heavy rain was forecast. We switched to a nearby shopping center, and it turned out to be just as enjoyable.",
        "ko": "날씨는 이동 방법과 퇴근 후 활동에 영향을 줘요. 지난 토요일 친구와 야외 시장에 가려고 했지만 폭우가 예보되었어요. 근처 쇼핑몰로 계획을 바꾸었고 그만큼 즐거웠어요."
      }
    }
  }
];
  const legacyIds=["intro","home","neighborhood","weekend","memorable-weekend","hobby","music","travel","travel-change","travel-problem","roleplay-info","roleplay-change","roleplay-solution","comparison","unexpected"];
  const surveyPacks=[
  {
    "topic": "영화 보기",
    "slots": [
      [
        "movie-1"
      ],
      [
        "movie-2"
      ],
      [
        "movie-3"
      ]
    ]
  },
  {
    "topic": "카페 가기",
    "slots": [
      [
        "cafe-1"
      ],
      [
        "cafe-2"
      ],
      [
        "cafe-3"
      ]
    ]
  },
  {
    "topic": "음악 감상",
    "slots": [
      [
        "music-new-1"
      ],
      [
        "music-new-2",
        "basic-music"
      ],
      [
        "music-new-3"
      ]
    ]
  },
  {
    "topic": "요리",
    "slots": [
      [
        "cook-1"
      ],
      [
        "cook-2"
      ],
      [
        "cook-3"
      ]
    ]
  },
  {
    "topic": "걷기",
    "slots": [
      [
        "walk-1"
      ],
      [
        "walk-2",
        "basic-exercise"
      ],
      [
        "walk-3"
      ]
    ]
  },
  {
    "topic": "국내 여행",
    "slots": [
      [
        "domestic-1"
      ],
      [
        "domestic-2"
      ],
      [
        "domestic-3",
        "basic-travel-problem"
      ]
    ]
  },
  {
    "topic": "집에서 보내는 휴가",
    "slots": [
      [
        "staycation-1"
      ],
      [
        "staycation-2"
      ],
      [
        "staycation-3"
      ]
    ]
  },
  {
    "topic": "쇼핑",
    "slots": [
      [
        "basic-shopping"
      ],
      [
        "basic-shopping-problem"
      ],
      [
        "comparison"
      ]
    ]
  }
];
  // Interview-style practice wording; preserve canonical exam prompts for saved mock sessions.
  const interviewPrompts = {
  "intro": [
    "Let's start the interview. Please tell me a little about yourself. Where do you live, and what do you like to do in your free time?",
    "인터뷰를 시작하겠습니다. 자기소개를 간단히 해 주세요. 어디에 살고 여가 시간에는 무엇을 하기 좋아하나요?"
  ],
  "routine": [
    "I'd like to hear about your daily routine. What is a typical weekday like for you? Tell me what you usually do from morning to evening.",
    "일상에 대해 듣고 싶습니다. 평소 평일 하루는 어떤가요? 아침부터 저녁까지 보통 하는 일을 이야기해 주세요."
  ],
  "workplace": [
    "Let's talk about your workplace. Where do you work, and what is your office like? Tell me about your work and the people you work with.",
    "직장에 대해 이야기해 봅시다. 어디에서 일하고 사무실은 어떤가요? 하는 일과 함께 일하는 사람들에 대해 말해 주세요."
  ],
  "work-break": [
    "Think about your lunch break on a typical workday. What do you usually do during that time? Where do you go, and who do you spend it with?",
    "평소 근무일의 점심시간을 떠올려 보세요. 보통 무엇을 하나요? 어디에 가고 누구와 시간을 보내나요?"
  ],
  "weekend": [
    "Now tell me about your weekends. What do you normally do on Saturdays and Sundays? Walk me through your usual weekend.",
    "이제 주말에 대해 이야기해 주세요. 토요일과 일요일에는 보통 무엇을 하나요? 평소 주말을 순서대로 설명해 주세요."
  ],
  "last-weekend": [
    "Think back to last weekend. Tell me about something you did. Where did you go, who were you with, and how did you spend your time?",
    "지난 주말을 떠올려 보세요. 했던 일을 이야기해 주세요. 어디에 갔고 누구와 함께했으며 어떻게 시간을 보냈나요?"
  ],
  "hobby": [
    "I'd like to know about your hobbies. What do you enjoy doing in your free time? Tell me how you usually spend time on that hobby and why you like it.",
    "취미에 대해 알고 싶습니다. 여가 시간에 무엇을 즐겨 하나요? 그 취미를 보통 어떻게 즐기고 왜 좋아하는지 말해 주세요."
  ],
  "music": [
    "Let's talk about music. What kind of music do you enjoy listening to? When and where do you usually listen to it?",
    "음악에 대해 이야기해 봅시다. 어떤 음악을 즐겨 듣나요? 보통 언제 어디에서 음악을 듣나요?"
  ],
  "favorite-food": [
    "Tell me about one of your favorite foods. What does it taste like, and when do you usually eat it? Why do you enjoy it so much?",
    "가장 좋아하는 음식 중 하나를 이야기해 주세요. 어떤 맛이고 보통 언제 먹나요? 왜 그렇게 좋아하나요?"
  ],
  "restaurant": [
    "Think of a restaurant you visit often. Where is it, and what kind of food do you order there? Tell me what you like about the restaurant.",
    "자주 방문하는 식당을 떠올려 보세요. 어디에 있고 어떤 음식을 주문하나요? 그 식당의 마음에 드는 점을 말해 주세요."
  ],
  "travel": [
    "I'd like to hear about a trip you enjoyed. Where did you go, and who did you travel with? Tell me about the things you did during the trip.",
    "즐거웠던 여행에 대해 듣고 싶습니다. 어디에 갔고 누구와 여행했나요? 여행 중 했던 일을 이야기해 주세요."
  ],
  "travel-problem": [
    "Have you ever had a problem while traveling? Tell me about a specific time when something went wrong. What happened, and how did you deal with it?",
    "여행 중 문제가 생긴 적이 있나요? 문제가 생겼던 구체적인 경험을 이야기해 주세요. 무슨 일이 있었고 어떻게 대처했나요?"
  ],
  "home": [
    "Let's talk about your home. What kind of place do you live in? Describe your home and tell me which part of it you like best.",
    "집에 대해 이야기해 봅시다. 어떤 곳에 살고 있나요? 집을 묘사하고 가장 좋아하는 공간을 이야기해 주세요."
  ],
  "neighborhood": [
    "Tell me about the neighborhood where you live. What is it like? What kinds of places can you find there, and what do you like about the area?",
    "살고 있는 동네에 대해 이야기해 주세요. 어떤 곳인가요? 어떤 시설이 있고 동네의 어떤 점을 좋아하나요?"
  ],
  "friend": [
    "I'd like you to tell me about a close friend. How did you meet this person? Describe what your friend is like and how you keep in touch.",
    "친한 친구에 대해 이야기해 주세요. 어떻게 만나게 되었나요? 친구의 성격과 어떻게 연락을 주고받는지 설명해 주세요."
  ],
  "meet-friends": [
    "When you get together with your friends, what do you normally do? Tell me where you usually meet and how you spend your time together.",
    "친구들과 만날 때 보통 무엇을 하나요? 주로 어디에서 만나고 함께 어떻게 시간을 보내는지 이야기해 주세요."
  ],
  "exercise": [
    "Let's talk about staying active. What kind of exercise do you usually do? When do you do it, and how does it help you?",
    "운동에 대해 이야기해 봅시다. 보통 어떤 운동을 하나요? 언제 하고 어떤 도움이 되나요?"
  ],
  "exercise-memory": [
    "Tell me about a memorable time when you exercised outdoors. Where did you go, and what happened? Describe how you felt about the experience.",
    "야외에서 운동했던 기억에 남는 경험을 이야기해 주세요. 어디에 갔고 무슨 일이 있었나요? 그 경험에 대한 느낌을 설명해 주세요."
  ],
  "shopping": [
    "Now I'd like to ask you about shopping for clothes. Where do you usually shop? Tell me how you choose clothes and what kinds of clothes you like to buy.",
    "이제 의류 쇼핑에 대해 묻겠습니다. 보통 어디에서 쇼핑하나요? 옷을 어떻게 고르고 어떤 종류의 옷을 사기 좋아하는지 말해 주세요."
  ],
  "shopping-problem": [
    "Think of a time when you had to return or exchange something you bought. What was the problem with the item? Tell me what you did to solve the problem.",
    "구매한 물건을 반품하거나 교환해야 했던 때를 떠올려 보세요. 물건에 어떤 문제가 있었나요? 문제를 해결하기 위해 한 일을 이야기해 주세요."
  ]
};
  // Role-play sets share the same records, study IDs, and exam IDs as all other questions.
  const roleplaySets=[{id:"museum",category:"박물관",title:"박물관 입장 및 예약",surveyTopics:["박물관"],examIds:["roleplay-info","roleplay-change","roleplay-solution"]}];
  const roleplayTypes=["정보 문의","문제 해결","관련 경험"];
  for(const group of (window.JINI_OPIC_ROLEPLAY_SCENARIOS || [])){
    const [id,category,title,surveyTopics,items]=group;
    const examIds=[];
    items.forEach((row,i)=>{
      const [en,ko,hint,expressions,il,ilKo,im,imKo,ih,ihKo]=row;
      const examId="rp-"+id+"-"+(i+1);
      examIds.push(examId);
      records.push({id:examId,studyId:examId,examId,source:"roleplay",topic:title+" · "+roleplayTypes[i],category,type:i===2?"과거 경험":"롤플레이",roleplaySet:id,roleplayType:roleplayTypes[i],en,ko,hint,expressions:expressions.split("|"),foundation:{text:il,ko:ilKo},answers:{il:{text:il,ko:ilKo},im:{text:im,ko:imKo},ih:{text:ih,ko:ihKo}}});
    });
    roleplaySets.push({id,category,title,surveyTopics,examIds});
  }
  roleplaySets[0].examIds.forEach((id,i)=>{
    const q=records.find(r=>r.examId===id);
    if(q){q.roleplaySet="museum";q.roleplayType=i===0?"정보 문의":"문제 해결";}
  });
  // Store complete answers for each level, not isolated continuation fragments.
  const comparisonIds=[];
  for(const [groupId,category,items] of (window.JINI_OPIC_COMPARISON_GROUPS || [])){
    items.forEach((row,i)=>{
      const [type,en,ko,hint,expressions,il,ilKo,im,imKo,ih,ihKo]=row;
      const examId="cmp-"+groupId+"-"+(i+1);
      const basic={text:il,ko:ilKo};
      const intermediate={text:il+" "+im,ko:ilKo+" "+imKo};
      const advanced={text:intermediate.text+" "+ih,ko:intermediate.ko+" "+ihKo};
      records.push({id:examId,studyId:examId,examId,source:"comparison",topic:category+" · "+type,category,type,practiceGroup:"comparison",foundation:basic,en,ko,hint,expressions:expressions.split("|"),answers:{il:basic,im:intermediate,ih:advanced}});
      comparisonIds.push(examId);
    });
  }
  // Retain previously authored comparison questions and their saved IDs.
  for(const id of ["travel-change","comparison","unexpected"]){
    const q=records.find(r=>r.examId===id);
    if(q){q.practiceGroup="comparison";comparisonIds.push(id);}
  }
  // Unexpected topics use the same stable record structure as comparison practice.
  const unexpectedIds=[];
  for(const [groupId,category,items] of (window.JINI_OPIC_UNEXPECTED_GROUPS || [])){
    items.forEach((row,i)=>{
      const [type,en,ko,hint,expressions,il,ilKo,im,imKo,ih,ihKo]=row;
      const examId="unx-"+groupId+"-"+(i+1);
      const basic={text:il,ko:ilKo};
      const intermediate={text:il+" "+im,ko:ilKo+" "+imKo};
      const advanced={text:intermediate.text+" "+ih,ko:intermediate.ko+" "+ihKo};
      records.push({id:examId,studyId:examId,examId,source:"unexpected",topic:category+" · "+type,category,type,practiceGroup:"unexpected",foundation:basic,en,ko,hint,expressions:expressions.split("|"),answers:{il:basic,im:intermediate,ih:advanced}});
      unexpectedIds.push(examId);
    });
  }
  // Keep the original weather question available, with its original ID and content.
  if(records.some(q=>q.examId==="unexpected-weather"))unexpectedIds.push("unexpected-weather");
  const studyQuestions=records.map(q=>({id:q.studyId,examId:q.examId,category:q.category,type:q.type,practiceGroup:q.practiceGroup,roleplaySet:q.roleplaySet,roleplayType:q.roleplayType,topic:q.topic,en:interviewPrompts[q.studyId]?.[0] || q.en,ko:interviewPrompts[q.studyId]?.[1] || q.ko,hint:q.hint,expressions:q.expressions,foundation:q.foundation,answers:{basic:q.foundation.text,ilExpanded:q.answers.il.text,intermediate:q.answers.im.text,ih:q.answers.ih.text},answerTranslations:{il:q.answers.il.ko,im:q.answers.im.ko,ih:q.answers.ih.ko}}));
  const examQuestions=records.map(q=>({id:q.examId,studyId:q.studyId,topic:q.topic,category:q.category,type:q.type,practiceGroup:q.practiceGroup,roleplaySet:q.roleplaySet,roleplayType:q.roleplayType,prompt:q.en,meaning:q.ko,...q.answers}));
  const examById=new Map(examQuestions.map(q=>[q.id,q]));
  window.JINI_OPIC_BANK={records,studyQuestions,examQuestions,legacyIds,surveyPacks,examById,roleplaySets,comparisonIds,unexpectedIds};
}());
