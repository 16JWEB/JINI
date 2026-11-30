/* Original JINI comparison/deep prompts. Each row: type, English/Korean prompt, hint, expressions, IL core (EN/KO), IM continuation (EN/KO), IH continuation (EN/KO). Full IM = IL + IM continuation; full IH = IL + IM + IH continuations. Reviewed for prompt coverage and progressive expression difficulty; not official score guarantees. */
window.JINI_OPIC_COMPARISON_GROUPS = [
  [
    "movies",
    "영화 보기",
    [
      [
        "묘사 비교",
        "Let's talk about movies. How is watching a film at home different from watching it at a theater? Tell me what you enjoy about both places and which you prefer.",
        "영화에 대해 이야기해 봅시다. 집에서 영화를 보는 것과 영화관에서 보는 것은 어떻게 다른가요? 두 장소에서 각각 어떤 점을 즐기고 어느 쪽을 선호하는지 말해 주세요.",
        "화면·편의성·선호와 이유",
        "big screen: 큰 화면|pause the movie: 영화를 잠시 멈추다|depending on: ~에 따라",
        "The theater has a big screen, but home is more comfortable. I prefer watching movies at home.",
        "영화관에는 큰 화면이 있지만 집이 더 편해요. 저는 집에서 영화 보는 것을 선호해요.",
        "I can pause the movie whenever I want and make my own snacks. For an action movie, though, I sometimes go to the theater.",
        "원할 때 영화를 멈추고 간식을 직접 준비할 수 있어요. 하지만 액션 영화는 가끔 극장에 가서 봐요.",
        "Last month, I watched a science fiction movie at the theater, and the sound made it much more exciting. I choose the place depending on the kind of movie rather than sticking to one option.",
        "지난달 영화관에서 SF 영화를 봤는데 음향 덕분에 훨씬 흥미진진했어요. 한 가지 방식만 고집하지 않고 영화 종류에 따라 장소를 선택해요."
      ],
      [
        "변화",
        "How has your movie-watching routine changed since you were younger? Explain the biggest difference and why it happened.",
        "어렸을 때와 비교해 영화 감상 습관이 어떻게 변했나요? 가장 큰 차이와 이유를 설명하세요.",
        "예전의 관람 방식 → 현재 → 변화 이유",
        "used to: ~하곤 했다|plan around: ~에 맞춰 계획하다|watchlist: 감상 목록",
        "I used to go to the theater often. These days, I watch movies on my TV. It's easier to watch them after work.",
        "예전에는 영화관에 자주 갔어요. 요즘은 TV로 영화를 봐요. 퇴근 후에 보기 더 편해요.",
        "Streaming services make it easy to find a movie after work. I don't need to plan my evening around showtimes anymore.",
        "스트리밍 서비스 덕분에 퇴근 후 영화 찾기가 쉬워요. 더 이상 상영 시간에 맞춰 저녁 일정을 짤 필요가 없어요.",
        "The downside is that I sometimes spend more time choosing a movie than actually watching one. To avoid that, I've started keeping a short watchlist.",
        "단점은 가끔 영화를 보는 시간보다 고르는 시간이 더 길다는 거예요. 이를 피하려고 짧은 감상 목록을 만들기 시작했어요."
      ],
      [
        "의견",
        "Some people read movie reviews before watching a film, while others avoid them. What do you think? Give an example.",
        "어떤 사람은 영화 관람 전 후기를 읽고 어떤 사람은 피합니다. 어떻게 생각하나요? 예를 들어 주세요.",
        "두 입장 → 본인 선택 → 사례",
        "check the rating: 평점을 확인하다|avoid spoilers: 스포일러를 피하다|by mistake: 실수로",
        "I like reading short reviews. They help me choose a good movie. For example, I found a funny movie through a review last week.",
        "짧은 후기를 읽는 것을 좋아해요. 좋은 영화를 고르는 데 도움이 돼요. 예를 들어 지난주에 후기를 통해 재미있는 영화를 찾았어요.",
        "I usually check the rating and the general story, but I avoid spoilers. Once I read the ending by mistake, and the movie was less exciting.",
        "보통 평점과 대략적인 줄거리를 확인하지만 스포일러는 피해요. 한 번 실수로 결말을 읽었는데 영화가 덜 흥미로웠어요.",
        "A review can be useful when I'm spending money on a ticket, but it can also create expectations that affect my experience. For mystery films in particular, I'd rather go in with as little information as possible.",
        "티켓에 돈을 쓸 때 후기는 유용하지만 경험에 영향을 주는 기대감을 만들기도 해요. 특히 미스터리 영화는 가능한 한 정보 없이 보는 편이 좋아요."
      ],
      [
        "선호 비교",
        "Think about comedies and thrillers. How are your experiences of watching them different? Which would you recommend to a friend?",
        "코미디와 스릴러 영화를 떠올려 보세요. 감상 경험은 어떻게 다르며 친구에게 어느 쪽을 추천하겠나요?",
        "감정·관람 상황·추천 이유",
        "after a long day: 긴 하루를 보낸 뒤|concentrate on: ~에 집중하다|lighthearted: 가벼운 분위기의",
        "Comedies make me laugh. Thrillers are exciting but sometimes stressful. I recommend comedies because they're fun to watch with friends.",
        "코미디는 저를 웃게 해요. 스릴러는 흥미롭지만 가끔 긴장돼요. 친구와 함께 보면 재미있어서 코미디를 추천해요.",
        "A comedy is easy to enjoy together after a long day. I save thrillers for when I can concentrate on the story.",
        "코미디는 긴 하루 뒤 함께 즐기기 쉬워요. 스릴러는 이야기에 집중할 수 있을 때 봐요.",
        "With thrillers, I enjoy guessing what will happen next, but not everyone likes that feeling of suspense. If I were choosing for a group, I'd pick something lighthearted that most people could enjoy.",
        "스릴러는 다음에 일어날 일을 추측하는 재미가 있지만 모두가 긴장감을 좋아하는 건 아니에요. 여러 사람을 위해 고른다면 대부분 즐길 수 있는 가벼운 영화를 선택할 거예요."
      ]
    ]
  ],
  [
    "music",
    "음악 감상",
    [
      [
        "변화",
        "How has the way you listen to music changed over time? Compare the devices or services you used before with what you use now.",
        "시간이 지나면서 음악을 듣는 방식이 어떻게 변했나요? 예전 기기나 서비스와 현재 사용하는 것을 비교하세요.",
        "기기·곡 찾기·편의성",
        "download songs: 곡을 내려받다|playlist: 재생 목록|skip tracks: 곡을 건너뛰다",
        "I used to download songs to my computer. Now I listen to music on my phone.",
        "예전에는 컴퓨터에 곡을 내려받았어요. 지금은 휴대전화로 음악을 들어요.",
        "I use playlists for commuting and exercise. It's much easier to discover new songs because the app recommends them.",
        "출퇴근과 운동용 재생 목록을 사용해요. 앱이 곡을 추천해 줘서 새 노래를 찾기 훨씬 쉬워요.",
        "However, I sometimes miss listening to an entire album without skipping tracks. Although technology has made music more accessible, I've had to remind myself to listen more attentively.",
        "하지만 가끔 곡을 건너뛰지 않고 앨범 전체를 듣던 때가 그리워요. 기술 덕분에 음악 접근성이 좋아졌지만 더 집중해서 듣도록 스스로 노력해야 했어요."
      ],
      [
        "선호 비교",
        "Compare listening to music alone and listening with other people. When do you prefer each situation?",
        "혼자 음악 듣기와 다른 사람과 함께 듣기를 비교하세요. 각각 언제 선호하나요?",
        "상황별 선호와 예시",
        "on my way to work: 출근길에|come over: 놀러 오다|on my own: 혼자서",
        "I listen to music alone on my way to work. When my friends come over, we listen to music together.",
        "출근길에는 혼자 음악을 들어요. 친구들이 놀러 오면 함께 음악을 들어요.",
        "When I'm alone, I can choose any song without worrying about others. At a party, music helps everyone relax and talk.",
        "혼자라면 다른 사람을 신경 쓰지 않고 아무 곡이나 고를 수 있어요. 파티에서는 음악이 모두를 편하게 하고 대화를 돕죠.",
        "A friend once introduced me to a band I would never have found on my own. That is one reason I enjoy sharing music, even though my everyday listening habits are quite personal.",
        "친구가 혼자였다면 발견하지 못했을 밴드를 소개해 준 적이 있어요. 평소 음악 습관은 개인적이지만 음악 공유를 즐기는 이유 중 하나예요."
      ],
      [
        "묘사 비교",
        "How is a live concert different from listening to a recorded performance? Describe the differences and your preference.",
        "라이브 콘서트와 녹음된 공연을 듣는 것은 어떻게 다른가요? 차이와 선호를 설명하세요.",
        "분위기·음질·비용",
        "recorded music: 녹음된 음악|the energy of the crowd: 관중의 에너지|worthwhile: 할 만한 가치가 있는",
        "A live concert is exciting because there are many fans. Recorded music is easy to enjoy at home. I usually prefer listening at home.",
        "라이브 콘서트는 팬이 많아 신나요. 녹음된 음악은 집에서 편하게 즐길 수 있어요. 저는 보통 집에서 듣는 것을 선호해요.",
        "At a concert, I can see the singer and feel the energy of the crowd. But recorded music is cheaper, and I can listen whenever I like.",
        "콘서트에서는 가수를 보고 관중의 에너지를 느낄 수 있어요. 하지만 녹음 음악은 더 저렴하고 원할 때 들을 수 있어요.",
        "I usually wouldn't go to a concert because of the cost and travel time. For an artist I really admire, however, the shared atmosphere makes the extra effort worthwhile.",
        "보통은 비용과 이동 시간 때문에 콘서트에 가지는 않을 거예요. 그러나 정말 좋아하는 가수라면 함께하는 분위기 덕분에 추가 노력이 가치 있어요."
      ],
      [
        "의견",
        "Do you think music helps people work or study, or does it distract them? Explain your opinion using your own experience.",
        "음악이 일이나 공부에 도움이 된다고 생각하나요, 아니면 방해가 되나요? 자신의 경험으로 의견을 설명하세요.",
        "조건에 따라 의견과 경험",
        "lyrics: 가사|turn off: 끄다|instrumental music: 연주 음악",
        "Quiet music helps me relax, but songs with lyrics make it hard to study. I listen to quiet music when I take a break.",
        "조용한 음악은 마음을 편하게 하지만 가사가 있는 노래는 공부하기 어렵게 해요. 쉴 때 조용한 음악을 들어요.",
        "When I write something, I usually turn the music off. During simple tasks like cleaning, I enjoy upbeat songs.",
        "글을 쓸 때는 보통 음악을 꺼요. 청소 같은 단순한 일을 할 때는 신나는 노래를 즐겨요.",
        "For me, the key is matching the music to the task. Instrumental music can help with repetitive work, but if I'm learning new vocabulary, silence is generally more effective.",
        "제게 중요한 건 작업에 맞는 음악을 선택하는 거예요. 연주 음악은 반복 작업에 도움이 되지만 새 단어를 배울 때는 보통 조용한 환경이 더 효과적이에요."
      ]
    ]
  ],
  [
    "home",
    "거주지",
    [
      [
        "변화",
        "Compare the home you live in now with a home you lived in before. How has your living environment changed?",
        "현재 집과 예전에 살던 집을 비교하세요. 주거 환경은 어떻게 변했나요?",
        "크기·위치·생활 변화",
        "closer to: ~에 더 가까운|more space for: ~을 위한 더 많은 공간|natural light: 자연광",
        "My old home was small and dark. My current apartment is brighter and closer to the subway.",
        "예전 집은 작고 어두웠어요. 지금 아파트는 더 밝고 지하철에 가까워요.",
        "I have more space for a desk and a sofa now. I can get to work faster, so I have more time in the evening.",
        "이제 책상과 소파를 놓을 공간이 더 있어요. 출근이 빨라져 저녁 시간이 더 많아졌어요.",
        "I used to think size was the most important thing when choosing a home. After moving, I realized that natural light and convenient transportation affect my daily mood just as much.",
        "예전에는 집을 고를 때 크기가 가장 중요하다고 생각했어요. 이사한 뒤 자연광과 편리한 교통도 일상의 기분에 그만큼 영향을 준다는 걸 깨달았어요."
      ],
      [
        "선호 비교",
        "Compare living alone with living with family or roommates. What are the benefits and challenges of each?",
        "혼자 살기와 가족 또는 룸메이트와 살기를 비교하세요. 각각 장점과 어려움은 무엇인가요?",
        "자유·비용·가사 분담",
        "have my own schedule: 나만의 일정으로 지내다|pay the bills: 공과금을 내다|divide responsibilities: 책임을 나누다",
        "Living alone is quiet, but it can be lonely. Living with family is fun, and we can help each other. Sometimes it's hard to get time alone.",
        "혼자 살면 조용하지만 외로울 수 있어요. 가족과 살면 즐겁고 서로 도울 수 있어요. 가끔 혼자만의 시간을 갖기 어려워요.",
        "I like having my own schedule when I live alone. On the other hand, I have to do all the cleaning and pay all the bills myself.",
        "혼자 살 때 제 일정대로 지내는 게 좋아요. 반면 청소를 전부 하고 공과금도 혼자 내야 해요.",
        "Sharing a home can make life more affordable, provided everyone agrees on how to divide responsibilities. I'd rather live alone for now, but I understand why others value the company.",
        "책임 분담에 모두 동의한다면 함께 사는 것이 생활비를 줄일 수 있어요. 지금은 혼자 사는 편이 좋지만 다른 사람이 함께 있는 것을 중요하게 여기는 이유도 이해해요."
      ],
      [
        "묘사 비교",
        "Think about a busy city neighborhood and a quiet residential neighborhood. Compare the two places and tell me where you would rather live.",
        "번화한 도심과 조용한 주거 지역을 비교하고 어느 곳에 살고 싶은지 말하세요.",
        "교통·소음·생활 편의",
        "within walking distance: 도보 거리|traffic noise: 교통 소음|a balance between: ~ 사이의 균형",
        "The city has many shops and buses. A quiet neighborhood is better for sleeping. I prefer a quiet place.",
        "도시에는 가게와 버스가 많아요. 조용한 동네가 잠자기에는 더 좋아요. 조용한 곳을 선호해요.",
        "I want a park and a grocery store within walking distance. I don't mind taking the subway to the city when I need to shop.",
        "공원과 식료품점이 걸어갈 거리에 있으면 좋겠어요. 쇼핑할 때 지하철을 타고 도시에 가는 건 괜찮아요.",
        "When I lived near a busy road, traffic noise bothered me at night even though the location was convenient. My ideal neighborhood would offer a balance between easy access to services and a peaceful place to come home to.",
        "큰 도로 근처에 살았을 때 위치는 편리했지만 밤에 교통 소음이 신경 쓰였어요. 이상적인 동네는 시설 접근성과 편안히 돌아올 집 사이의 균형을 갖춘 곳이에요."
      ],
      [
        "의견",
        "What is more important when choosing a home: its size or its location? Explain your view and give an example.",
        "집을 고를 때 크기와 위치 중 어느 것이 더 중요한가요? 의견과 사례를 말하세요.",
        "중요한 기준 → 이유 → 사례",
        "near my workplace: 직장 근처에|short commute: 짧은 통근|in exchange for: ~을 대가로",
        "Location is more important to me. I want to live near my workplace. For example, I can walk to work from my current apartment.",
        "저에게는 위치가 더 중요해요. 직장 근처에 살고 싶어요. 예를 들어 지금 아파트에서는 걸어서 출근할 수 있어요.",
        "My apartment is not very big, but I have a short commute. That gives me more time to exercise or cook in the evening.",
        "제 아파트는 그리 크지 않지만 통근 시간이 짧아요. 덕분에 저녁에 운동하거나 요리할 시간이 더 생겨요.",
        "Of course, a family with children might need extra bedrooms and storage, so the answer depends on the household. For my current lifestyle, I'm willing to give up some space in exchange for a shorter commute.",
        "물론 자녀가 있는 가족은 침실과 수납공간이 더 필요할 수 있으므로 가구마다 답이 달라요. 현재 제 생활 방식에서는 통근 시간을 줄이기 위해 공간을 조금 포기할 수 있어요."
      ]
    ]
  ],
  [
    "travel",
    "국내 여행",
    [
      [
        "묘사 비교",
        "Compare traveling by train with traveling by car. What are the advantages of each, and when would you choose one over the other?",
        "기차 여행과 자동차 여행을 비교하세요. 각각의 장점은 무엇이며 언제 어느 쪽을 선택하나요?",
        "편의성·자유도·목적지",
        "worry about traffic: 교통 체증을 걱정하다|along the way: 가는 길에|flexible schedule: 유연한 일정",
        "Trains are fast and comfortable. I take the train to big cities. I drive when I want to visit small towns.",
        "기차는 빠르고 편해요. 큰 도시에는 기차를 타요. 작은 마을을 방문하고 싶을 때는 운전해요.",
        "On a train, I can read or rest without worrying about traffic. When I drive, I can stop wherever I want along the way.",
        "기차에서는 교통 체증을 걱정하지 않고 책을 읽거나 쉴 수 있어요. 운전할 때는 가는 길에 원하는 곳에 들를 수 있어요.",
        "On a recent trip, my family rented a car because the places we wanted to visit were far from stations. It took more planning to find parking, but having a flexible schedule was worth it.",
        "최근 여행에서 가고 싶은 곳들이 역에서 멀어 가족과 차를 빌렸어요. 주차장을 찾는 데 더 많은 계획이 필요했지만 유연한 일정은 그만한 가치가 있었어요."
      ],
      [
        "변화",
        "How has technology changed the way you prepare for a trip? Compare your old routine with the way you plan today.",
        "기술이 여행 준비 방식을 어떻게 변화시켰나요? 예전 준비 방식과 오늘날 방식을 비교하세요.",
        "예약·지도·정보 확인",
        "ask for directions: 길을 묻다|in advance: 미리|offline maps: 오프라인 지도",
        "Before, I used paper maps and asked people for directions. Now I plan trips on my phone.",
        "예전에는 종이 지도를 쓰고 길을 물었어요. 지금은 휴대전화로 여행을 계획해요.",
        "I compare hotel prices and check bus schedules in advance. I also save places I want to visit on a map.",
        "호텔 가격을 비교하고 버스 시간을 미리 확인해요. 방문하고 싶은 장소를 지도에 저장하기도 해요.",
        "This makes planning much more efficient, but I try not to depend entirely on my phone. I download offline maps in case I lose my internet connection somewhere unfamiliar.",
        "이 덕분에 계획이 훨씬 효율적이지만 휴대전화에 완전히 의존하지는 않으려고 해요. 낯선 곳에서 인터넷 연결이 끊길 경우에 대비해 오프라인 지도를 내려받아요."
      ],
      [
        "선호 비교",
        "Some travelers prefer a detailed itinerary, while others prefer to decide as they go. Which approach suits you better, and why?",
        "어떤 여행자는 자세한 일정을 선호하고 다른 사람은 즉흥적으로 결정합니다. 어느 방식이 더 잘 맞고 왜 그런가요?",
        "계획형·즉흥형 장단점",
        "save time: 시간을 아끼다|leave some free time: 여유 시간을 남기다|fixed schedule: 고정된 일정",
        "I like planning my trips. It helps me save time and avoid problems.",
        "저는 여행을 계획하는 걸 좋아해요. 시간을 아끼고 문제를 피하는 데 도움이 돼요.",
        "I book my hotel and transportation before leaving. But I leave some free time to explore cafes or shops I find along the way.",
        "출발 전에 숙소와 교통편을 예약해요. 하지만 가는 길에 발견한 카페나 가게를 둘러볼 여유도 남겨요.",
        "A completely fixed schedule can be stressful if something goes wrong, so I plan only the things that require reservations. That approach gives me enough structure without making the trip feel like work.",
        "완전히 고정된 일정은 문제가 생기면 스트레스가 될 수 있어 예약이 필요한 것만 계획해요. 이렇게 하면 여행이 일처럼 느껴지지 않으면서도 충분한 틀을 갖출 수 있어요."
      ],
      [
        "의견",
        "Compare a short weekend trip with a longer vacation. What can people gain from each kind of travel?",
        "짧은 주말 여행과 긴 휴가를 비교하세요. 각각의 여행에서 무엇을 얻을 수 있나요?",
        "휴식·비용·경험의 깊이",
        "recharge: 재충전하다|without rushing: 서두르지 않고|get to know: ~을 알게 되다",
        "A weekend trip is easy to plan and usually costs less. A long vacation gives me more time to relax.",
        "주말 여행은 계획하기 쉽고 보통 비용이 적게 들어요. 긴 휴가는 쉴 시간이 더 많아요.",
        "When work is busy, a short trip helps me recharge. With a longer vacation, I can explore several places without rushing.",
        "업무가 바쁠 때 짧은 여행은 재충전에 도움이 돼요. 긴 휴가에는 서두르지 않고 여러 장소를 둘러볼 수 있어요.",
        "I once spent a whole week in one city instead of visiting a different destination every day. I got to know the local neighborhood much better, which made the trip feel more meaningful.",
        "한 번은 매일 다른 목적지에 가는 대신 한 도시에서 일주일을 보냈어요. 동네를 훨씬 잘 알게 되어 여행이 더 의미 있게 느껴졌어요."
      ]
    ]
  ],
  [
    "shopping",
    "쇼핑",
    [
      [
        "변화",
        "Think back to when you first started buying things online. How has your shopping routine changed since then? Tell me how you choose and purchase products today.",
        "처음 온라인으로 물건을 사기 시작했을 때를 떠올려 보세요. 그때 이후 쇼핑 습관은 어떻게 달라졌나요? 오늘날 제품을 어떻게 고르고 구매하는지 말해 주세요.",
        "과거·현재·예외 상황",
        "order online: 온라인으로 주문하다|compare prices: 가격을 비교하다|place an order: 주문하다",
        "I used to buy clothes at a mall. Now I order many things online.",
        "예전에는 쇼핑몰에서 옷을 샀어요. 지금은 많은 물건을 온라인으로 주문해요.",
        "I can compare prices and read reviews before buying. However, I still go to a store when I need to try on shoes.",
        "구매 전에 가격을 비교하고 후기를 읽을 수 있어요. 하지만 신발을 직접 신어 봐야 할 때는 매장에 가요.",
        "Online shopping saves time, but I've noticed how easily I buy things I don't really need. I now wait a day before placing an order for something expensive.",
        "온라인 쇼핑은 시간을 아껴 주지만 정말 필요하지 않은 물건을 얼마나 쉽게 사는지도 알게 됐어요. 이제 비싼 물건은 하루 기다린 후 주문해요."
      ],
      [
        "선호 비교",
        "Compare shopping at a large department store with shopping at a small local shop. What is appealing about each?",
        "대형 백화점과 작은 동네 가게에서 쇼핑하는 것을 비교하세요. 각각 어떤 점이 매력적인가요?",
        "선택 폭·서비스·분위기",
        "compare several items: 여러 상품을 비교하다|small shop: 작은 가게|personal connection: 개인적인 관계",
        "A department store has many brands. A small shop is quieter, and the service can be friendly.",
        "백화점에는 브랜드가 많아요. 작은 가게는 더 조용하고 서비스가 친절할 수 있어요.",
        "I go to a department store when I want to compare several items. For everyday things, I like visiting small shops near home.",
        "여러 상품을 비교하고 싶을 때 백화점에 가요. 일상용품은 집 근처 작은 가게에 가는 걸 좋아해요.",
        "At a small shop, the owner sometimes remembers what I bought before and gives useful suggestions. That personal connection can make shopping more enjoyable than simply looking for the lowest price.",
        "작은 가게에서는 주인이 전에 산 것을 기억하고 유용한 제안을 해 주기도 해요. 그런 개인적인 관계는 단순히 최저가를 찾는 것보다 쇼핑을 더 즐겁게 만들 수 있어요."
      ],
      [
        "의견",
        "Do you think it is better to buy fewer expensive products or more inexpensive products? Explain your opinion with an example.",
        "비싼 제품을 적게 사는 것과 저렴한 제품을 많이 사는 것 중 무엇이 더 좋다고 생각하나요? 예를 들어 설명하세요.",
        "가격·품질·사용 빈도",
        "last longer: 더 오래 쓰다|initial price: 초기 가격|brand name: 브랜드 이름",
        "I prefer buying fewer good products because they usually last longer. I still wear a jacket I bought years ago.",
        "좋은 제품을 적게 사는 것을 선호해요. 보통 더 오래 쓰기 때문이에요. 몇 년 전에 산 재킷도 아직 입어요.",
        "A good winter coat can last for years. For simple items like socks, I don't spend much money.",
        "좋은 겨울 코트는 몇 년 동안 입을 수 있어요. 양말처럼 단순한 물건에는 돈을 많이 쓰지 않아요.",
        "I think the real question is how often an item will be used. A higher initial price can be reasonable for something durable, but paying extra for a brand name alone doesn't always make sense.",
        "진짜 중요한 건 물건을 얼마나 자주 사용할지라고 생각해요. 오래가는 물건은 초기 가격이 높은 것이 합리적일 수 있지만 브랜드 이름만으로 더 지불하는 게 항상 타당하지는 않아요."
      ],
      [
        "묘사 비교",
        "Compare paying with cash and paying with a card or mobile phone. How do the two methods affect the way you spend money?",
        "현금 결제와 카드 또는 휴대전화 결제를 비교하세요. 두 방식은 소비에 어떤 영향을 주나요?",
        "편의성·지출 관리·선호",
        "pay by card: 카드로 결제하다|stick to my budget: 예산을 지키다|add up: 쌓이다",
        "Cash helps me see how much money I spend. Cards are more convenient, but I sometimes spend more with them.",
        "현금은 돈을 얼마나 쓰는지 확인하기 좋아요. 카드는 더 편리하지만 가끔 카드로 더 많이 써요.",
        "I usually pay by card because my banking app shows my monthly spending. When I pay in cash, seeing money leave my wallet helps me stick to my budget.",
        "은행 앱에서 월 지출을 확인할 수 있어서 보통 카드로 결제해요. 현금으로 낼 때는 지갑에서 돈이 나가는 것을 보면 예산을 지키는 데 도움이 돼요.",
        "Contactless payment is so quick that small purchases can add up without me noticing. To keep that convenience without losing control, I check my transaction history regularly and set a monthly budget.",
        "비접촉 결제는 너무 빨라 작은 지출이 모르는 사이 쌓일 수 있어요. 편리함을 유지하면서 통제력을 잃지 않기 위해 거래 내역을 정기적으로 확인하고 월 예산을 정해요."
      ]
    ]
  ],
  [
    "food",
    "음식",
    [
      [
        "묘사 비교",
        "Compare eating at home with eating at a restaurant. What do you like about each?",
        "집에서 식사하는 것과 외식하는 것을 비교하세요. 각각 어떤 점이 좋나요?",
        "비용과 편리함, 선호 이유를 말하세요.",
        "eating out: 외식|simple meals: 간단한 식사|control over the ingredients: 재료를 직접 조절할 수 있음",
        "Cooking at home is cheaper. Eating out is easier when I'm tired.",
        "집에서 요리하면 더 저렴해요. 피곤할 때는 외식이 더 편해요.",
        "I cook simple meals on weekdays. On weekends, I enjoy trying dishes that I can't make myself.",
        "평일에는 간단한 음식을 요리해요. 주말에는 직접 만들기 어려운 음식을 먹어 봐요.",
        "I also find that eating at home gives me more control over the ingredients. A restaurant is more enjoyable when I'm celebrating something or meeting friends.",
        "집에서 먹으면 재료를 더 잘 조절할 수 있어요. 축하할 일이 있거나 친구를 만날 때는 식당이 더 즐거워요."
      ],
      [
        "변화",
        "How have your eating habits changed since you were younger? Tell me what you ate then and what you eat now.",
        "어렸을 때와 비교해 식습관은 어떻게 변했나요? 과거와 현재 먹는 것을 말하세요.",
        "과거 음식과 현재 선택 이유를 연결하세요.",
        "used to eat: 먹곤 했다|prepare lunch: 점심을 준비하다|avoid buying snacks: 간식 사는 것을 피하다",
        "I used to eat instant noodles often. Now I try to eat more vegetables.",
        "예전에는 라면을 자주 먹었어요. 지금은 채소를 더 먹으려고 해요.",
        "I also prepare lunch at home because it helps me avoid buying snacks. I feel less tired in the afternoon.",
        "간식을 사 먹지 않도록 집에서 점심도 준비해요. 오후에 덜 피곤해요.",
        "The biggest change is that I think about how a meal will make me feel later, rather than choosing food only because it tastes good.",
        "가장 큰 변화는 단지 맛있다는 이유로 음식을 고르기보다 식사 후 기분이 어떨지 생각한다는 거예요."
      ],
      [
        "선호 비교",
        "Compare a quick meal with a meal that takes a long time to prepare. When do you choose each?",
        "간단한 식사와 준비 시간이 긴 식사를 비교하고 각각 언제 선택하나요?",
        "바쁜 날과 여유로운 날의 차이를 설명하세요.",
        "when I'm busy: 바쁠 때|from scratch: 처음부터 직접|watch the clock: 시간을 신경 쓰다",
        "I make quick meals when I'm busy. On Sundays, I enjoy cooking something special.",
        "바쁠 때는 간단한 음식을 만들어요. 일요일에는 특별한 요리를 즐겨요.",
        "For example, I make sandwiches after work, but I sometimes spend an hour making soup on the weekend.",
        "예를 들어 퇴근 후 샌드위치를 만들지만 주말에는 가끔 한 시간 동안 국을 끓여요.",
        "Preparing a meal from scratch can be relaxing when I'm not watching the clock. On workdays, however, convenience matters more than trying a complicated recipe.",
        "시간에 쫓기지 않을 때 처음부터 요리하는 것은 편안해요. 근무일에는 복잡한 요리법을 시도하기보다 편리함이 더 중요해요."
      ],
      [
        "의견",
        "Do you think food delivery makes people's lives better? Discuss both the convenience and a disadvantage.",
        "음식 배달이 사람들의 삶을 개선한다고 생각하나요? 편리함과 단점을 이야기하세요.",
        "장점과 단점, 균형 잡힌 의견을 제시하세요.",
        "save time: 시간을 아끼다|delivery fees: 배달비|packaging: 포장재",
        "Food delivery is convenient when I'm busy. It helps me save time, but it can cost more than cooking.",
        "음식 배달은 바쁠 때 편리해요. 시간을 아끼는 데 도움이 되지만 요리하는 것보다 비용이 더 들 수 있어요.",
        "I order food when I get home late. I try not to do it every day because the delivery fees add up.",
        "늦게 귀가할 때 음식을 주문해요. 배달비가 쌓이기 때문에 매일 주문하지는 않으려 해요.",
        "Another concern is the amount of packaging thrown away after a single meal. I think delivery is useful, but picking up food nearby is sometimes a better choice.",
        "또 다른 걱정은 한 끼 식사 후 버려지는 포장재의 양이에요. 배달은 유용하지만 가끔 근처에서 포장해 오는 편이 더 좋아요."
      ]
    ]
  ],
  [
    "exercise",
    "운동",
    [
      [
        "묘사 비교",
        "Compare exercising outdoors with working out at a gym. Which environment works better for you?",
        "야외 운동과 헬스장 운동을 비교하세요. 어느 환경이 더 잘 맞나요?",
        "날씨·시설·개인 선호",
        "fresh air: 신선한 공기|strength-training equipment: 근력 운동 기구|clear my mind: 머리를 식히다",
        "I prefer walking outside because I enjoy fresh air. A gym is useful on rainy days.",
        "신선한 공기를 즐기기 때문에 밖에서 걷는 것을 더 좋아해요. 헬스장은 비 오는 날 유용해요.",
        "At a gym, I can use equipment and follow a regular workout. Outside, I enjoy changing my route.",
        "헬스장에서는 기구를 쓰고 규칙적으로 운동할 수 있어요. 밖에서는 경로를 바꾸는 재미가 있어요.",
        "My preference depends on what I want to achieve. A gym gives me access to more strength-training equipment, but a walk outdoors often does more to clear my mind.",
        "선호는 목표에 따라 달라져요. 헬스장에서는 더 많은 근력 운동 기구를 이용할 수 있지만 머리를 식히는 데에는 야외 산책이 더 도움이 될 때가 많아요."
      ],
      [
        "변화",
        "How has your attitude toward exercise changed over the years? Describe what motivated the change.",
        "시간이 지나면서 운동에 대한 태도가 어떻게 변했나요? 변화 계기를 설명하세요.",
        "과거 습관, 계기, 현재 목표",
        "several times a week: 일주일에 몇 번|look forward to: ~을 기대하다|consistency: 꾸준함",
        "I didn't exercise much before. I started walking because I felt tired after work. Now I walk several times a week.",
        "예전에는 운동을 많이 하지 않았어요. 퇴근 후 피곤해서 걷기 시작했어요. 지금은 일주일에 몇 번 걸어요.",
        "At first, I only walked for ten minutes at a time. It slowly became a habit, and now I look forward to my evening walks.",
        "처음에는 한 번에 10분만 걸었어요. 점차 습관이 되었고 이제는 저녁 산책이 기대돼요.",
        "I used to focus on immediate results and gave up when I didn't see them. Now I care more about consistency and feeling better in everyday life.",
        "예전에는 즉각적인 결과에 집중해 변화가 없으면 포기했어요. 지금은 꾸준함과 일상에서 더 좋은 컨디션을 중요하게 생각해요."
      ],
      [
        "선호 비교",
        "Compare exercising alone with exercising with a partner. What are the benefits of each?",
        "혼자 운동하기와 동반자와 운동하기를 비교하세요. 각각의 장점은 무엇인가요?",
        "시간 조절과 동기 부여를 비교하세요.",
        "whenever I want: 원할 때 언제든지|encourage: 격려하다|adapt the workout: 운동을 조절하다",
        "I can exercise whenever I want when I'm alone. A partner makes exercise more fun.",
        "혼자면 원할 때 운동할 수 있어요. 동반자가 있으면 운동이 더 재미있어요.",
        "My friend encourages me when I feel lazy. However, our schedules don't always match, so I also exercise by myself.",
        "친구는 제가 게으름을 피울 때 격려해 줘요. 하지만 일정이 항상 맞지는 않아 혼자 운동도 해요.",
        "I think a partner is especially helpful when learning a new activity, while exercising alone gives me the flexibility to adapt the workout to how I feel that day.",
        "새 활동을 배울 때 동반자가 특히 도움이 되고 혼자 운동하면 그날 컨디션에 맞춰 운동을 조절할 수 있어요."
      ],
      [
        "의견",
        "Is a short daily workout better than a long workout once a week? Explain your opinion.",
        "매일 짧게 운동하는 것과 일주일에 한 번 길게 운동하는 것 중 무엇이 더 좋다고 생각하나요?",
        "지속 가능성과 생활 패턴을 설명하세요.",
        "fit into my schedule: 일정에 맞추다|maintain: 유지하다|occasionally: 가끔",
        "I prefer short workouts every day. They are easier to fit into my schedule.",
        "매일 짧게 운동하는 것을 선호해요. 일정에 맞추기 더 쉬워요.",
        "I usually walk for twenty minutes after dinner. When I try to exercise for a long time on Sunday, I sometimes feel too tired.",
        "보통 저녁 식사 후 20분 걸어요. 일요일에 오래 운동하려 하면 가끔 너무 피곤해요.",
        "For me, the best routine is one I can maintain for months. I still enjoy longer activities occasionally, but I don't want them to replace my everyday habits.",
        "제게 최고의 운동은 몇 달간 유지할 수 있는 습관이에요. 가끔 긴 운동도 즐기지만 일상적인 습관을 대신하게 하고 싶지는 않아요."
      ]
    ]
  ],
  [
    "friends",
    "친구",
    [
      [
        "변화",
        "How has the way you keep in touch with friends changed since you were in school?",
        "학생 때와 비교해 친구들과 연락하는 방식이 어떻게 바뀌었나요?",
        "연락 방법·만남 빈도·이유",
        "text each other: 서로 문자하다|group chat: 단체 채팅|stay connected: 연락을 유지하다",
        "At school, I saw my friends every day. Now we mostly text each other.",
        "학교에서는 친구를 매일 봤어요. 지금은 주로 문자해요.",
        "We have a group chat and arrange dinner when everyone is free. It's harder to meet because we all work.",
        "단체 채팅방에서 모두 시간이 될 때 저녁 약속을 잡아요. 모두 일해서 만나기 더 어려워요.",
        "Although we meet less often, I think our conversations have become more meaningful because we make a conscious effort to stay connected.",
        "만남은 줄었지만 의식적으로 연락을 유지하려 노력해서 대화가 더 의미 있어졌다고 생각해요."
      ],
      [
        "선호 비교",
        "Compare meeting a friend in person with talking by video call. When is each more useful?",
        "친구와 직접 만나는 것과 영상 통화하는 것을 비교하세요. 각각 언제 유용한가요?",
        "거리·시간·대화의 질",
        "in person: 직접|meet over coffee: 커피를 마시며 만나다|body language: 몸짓",
        "Meeting in person feels more natural. Video calls are convenient when my friend lives far away.",
        "직접 만나는 게 더 자연스러워요. 친구가 멀리 살 때 영상 통화는 편리해요.",
        "I use video calls with friends who live in another city. When we have something important to discuss, I prefer to meet over coffee.",
        "다른 도시에 사는 친구와 영상 통화를 해요. 중요한 이야기가 있을 때는 커피를 마시며 만나고 싶어요.",
        "Technology helps me maintain relationships that might otherwise fade, but it doesn't fully replace sharing an activity or noticing someone's body language in person.",
        "기술은 그렇지 않았다면 소원해질 관계를 유지해 주지만 함께 활동하거나 직접 몸짓을 알아차리는 것을 완전히 대신하지는 못해요."
      ],
      [
        "묘사 비교",
        "Compare a small gathering with a large party. What do you enjoy about each kind of event?",
        "소규모 모임과 큰 파티를 비교하세요. 각각 어떤 점을 즐기나요?",
        "분위기·대화·선호",
        "small gathering: 소규모 모임|meet new people: 새로운 사람을 만나다|reconnect with: ~와 다시 가까워지다",
        "Small gatherings are quiet and comfortable. Large parties are exciting.",
        "작은 모임은 조용하고 편해요. 큰 파티는 신나요.",
        "At a small gathering, I can talk with everyone. At a big party, I enjoy meeting new people, but it can be noisy.",
        "작은 모임에서는 모두와 이야기할 수 있어요. 큰 파티에서는 새 사람을 만나지만 시끄러울 수 있어요.",
        "I tend to choose a small dinner when I want to reconnect with old friends. For special occasions, a larger event creates a sense of celebration that a quiet meeting cannot offer.",
        "오랜 친구와 다시 가까워지고 싶으면 작은 저녁 모임을 선택해요. 특별한 날에는 큰 행사가 조용한 만남에서는 얻기 어려운 축제 분위기를 만들어 줘요."
      ],
      [
        "의견",
        "Do you think it is more important to have many friends or a few close friends? Give reasons and an example.",
        "친구가 많은 것과 친한 친구가 몇 명 있는 것 중 무엇이 더 중요하다고 생각하나요? 이유와 사례를 말하세요.",
        "관계의 깊이와 넓이를 설명하세요.",
        "close friends: 친한 친구|count on: 의지하다|broaden my perspective: 관점을 넓히다",
        "I prefer having a few close friends. I can talk to them about my problems. One of my friends always listens when I'm worried.",
        "친한 친구 몇 명이 있는 것을 선호해요. 고민을 이야기할 수 있어요. 친구 한 명은 제가 걱정할 때 항상 이야기를 들어 줘요.",
        "When I had a difficult week, that friend called me to check how I was doing. Knowing I can count on someone means a lot to me.",
        "힘든 한 주를 보냈을 때 그 친구가 전화해서 안부를 물어봤어요. 의지할 사람이 있다는 것은 제게 큰 의미가 있어요.",
        "At the same time, meeting new people can broaden my perspective and introduce me to different interests. I value close friendships most, but I still try to be open to new connections.",
        "동시에 새로운 사람을 만나면 관점이 넓어지고 다른 관심사를 접할 수 있어요. 친밀한 우정을 가장 중요하게 생각하지만 새 관계에도 마음을 열려고 해요."
      ]
    ]
  ],
  [
    "work",
    "직장",
    [
      [
        "묘사 비교",
        "Compare working from home with working in an office. What are the advantages and disadvantages of each?",
        "재택근무와 사무실 근무를 비교하세요. 각각의 장단점은 무엇인가요?",
        "통근·협업·집중 환경",
        "working at home: 재택근무|concentrate on: ~에 집중하다|regardless of: ~와 상관없이",
        "Working at home saves time, but I sometimes feel lonely. In an office, I can talk to my coworkers easily, but it can be noisy.",
        "재택근무는 시간을 아끼지만 가끔 외로워요. 사무실에서는 동료와 쉽게 이야기할 수 있지만 시끄러울 수 있어요.",
        "I can concentrate on writing at home, but I prefer the office when I need to discuss a project with my team.",
        "집에서는 글쓰기에 집중할 수 있지만 팀과 프로젝트를 논의할 때는 사무실을 선호해요.",
        "A mixture of the two arrangements would suit me best. The main challenge is making sure everyone receives the same information, regardless of where they are working.",
        "두 방식을 섞는 것이 제게 가장 잘 맞아요. 핵심 어려움은 어디에서 일하든 모두 같은 정보를 받도록 하는 것이에요."
      ],
      [
        "변화",
        "How has the use of technology at work changed in recent years? Give an example of a task that is different now.",
        "최근 직장에서 기술 사용이 어떻게 변했나요? 달라진 업무 사례를 들어 주세요.",
        "과거 업무 방식과 현재 도구 비교",
        "share files: 파일을 공유하다|shared folder: 공유 폴더|reduce confusion: 혼란을 줄이다",
        "We used to print many documents. Now we share files online. For example, we send reports through a shared folder.",
        "예전에는 많은 문서를 인쇄했어요. 지금은 온라인으로 파일을 공유해요. 예를 들어 공유 폴더를 통해 보고서를 보내요.",
        "My team can edit the same document and leave comments. It saves time because we don't need to send many emails.",
        "팀이 같은 문서를 편집하고 댓글을 남길 수 있어요. 이메일을 많이 보내지 않아도 돼 시간을 아껴요.",
        "One difficulty is that people sometimes miss important updates among many notifications. We've started using clear file names and keeping decisions in one place to reduce confusion.",
        "한 가지 어려움은 많은 알림 속에서 중요한 업데이트를 놓칠 수 있다는 거예요. 혼란을 줄이기 위해 명확한 파일명을 쓰고 결정을 한 곳에 정리하기 시작했어요."
      ],
      [
        "선호 비교",
        "Compare working on a task independently with working as part of a team. Which do you prefer for different tasks?",
        "혼자 업무하기와 팀으로 업무하기를 비교하세요. 업무에 따라 어떤 방식을 선호하나요?",
        "집중 작업과 협업의 차이",
        "by myself: 혼자서|first draft: 초안|defined responsibilities: 명확한 책임",
        "I like working alone when I need to focus. A team helps when a project is big.",
        "집중해야 할 때 혼자 일하는 걸 좋아해요. 큰 프로젝트는 팀이 도움이 돼요.",
        "For reports, I prefer to write a first draft by myself. Then I ask coworkers for feedback and improve it.",
        "보고서는 초안을 혼자 쓰고 싶어요. 그다음 동료에게 의견을 받아 개선해요.",
        "A team can produce more creative ideas, provided people have clearly defined responsibilities. Without that structure, meetings can consume more time than the actual work.",
        "책임이 명확하면 팀은 더 창의적인 아이디어를 낼 수 있어요. 그런 구조가 없으면 회의가 실제 업무보다 더 많은 시간을 잡아먹을 수 있어요."
      ],
      [
        "의견",
        "What matters more in a job: a high salary or a good work-life balance? Explain your opinion.",
        "직장에서 높은 급여와 좋은 일과 삶의 균형 중 무엇이 더 중요한가요? 의견을 설명하세요.",
        "현재 기준과 구체적 이유",
        "free time: 여유 시간|live comfortably: 편하게 살다|sustainable workload: 지속 가능한 업무량",
        "A good salary is important, but I also need free time. I prefer a balanced life because I want time for my family.",
        "좋은 급여도 중요하지만 여유 시간도 필요해요. 가족과 함께할 시간을 원해서 균형 잡힌 삶을 선호해요.",
        "If I work late every day, I don't have time to exercise or see friends. I want enough money to live comfortably without losing all my evenings.",
        "매일 늦게 일하면 운동하거나 친구를 만날 시간이 없어요. 저녁 시간을 모두 잃지 않고 편하게 살 정도의 돈을 원해요.",
        "My priorities could change if I had a specific financial goal, but over the long term, I believe a sustainable workload helps people perform better and enjoy life outside work.",
        "특정 경제적 목표가 있다면 우선순위가 바뀔 수 있지만 장기적으로 지속 가능한 업무량이 업무 성과와 직장 밖 삶을 즐기는 데 도움이 된다고 생각해요."
      ]
    ]
  ],
  [
    "vacation",
    "집에서 보내는 휴가",
    [
      [
        "묘사 비교",
        "Compare spending your vacation at home with traveling somewhere. What do you enjoy about each?",
        "집에서 휴가 보내기와 여행 가기를 비교하세요. 각각 어떤 점을 즐기나요?",
        "휴식·비용·새로운 경험",
        "days off: 쉬는 날|try local food: 지역 음식을 먹어 보다|feel exhausted: 지치다",
        "At home, I can sleep and relax. Traveling is fun because I see new places.",
        "집에서는 잠을 자고 쉴 수 있어요. 여행은 새 장소를 봐서 재미있어요.",
        "I stay home when I'm tired from work. When I have several days off, I like going to another city and trying local food.",
        "업무로 지쳤을 때는 집에 있어요. 며칠 쉴 때는 다른 도시에 가서 지역 음식을 먹는 것을 좋아해요.",
        "I sometimes combine both approaches by taking a short trip and leaving the final day for resting at home. That way I don't return to work feeling exhausted.",
        "가끔 짧은 여행 후 마지막 날은 집에서 쉬는 두 방식을 결합해요. 그러면 지친 채 출근하지 않아요."
      ],
      [
        "변화",
        "How has the way you spend your days off changed as you have grown older?",
        "나이가 들면서 쉬는 날을 보내는 방식은 어떻게 달라졌나요?",
        "예전 활동과 현재 휴식 비교",
        "go out: 외출하다|leave some time: 시간을 남겨 두다|genuine rest: 진정한 휴식",
        "I used to go out all day on my days off. Now I enjoy staying home more.",
        "예전에는 쉬는 날 하루 종일 밖에 나갔어요. 지금은 집에 있는 걸 더 즐겨요.",
        "I still meet friends, but I leave some time to read or take a walk. A quiet day helps me prepare for work.",
        "여전히 친구를 만나지만 독서나 산책할 시간도 남겨 둬요. 조용한 하루는 업무 준비에 도움이 돼요.",
        "I used to feel that an unplanned day was wasted. I've come to appreciate that genuine rest can be just as valuable as filling my calendar with activities.",
        "예전에는 계획 없는 날을 낭비라고 생각했어요. 진짜 휴식도 일정표를 활동으로 채우는 것만큼 가치 있다는 걸 알게 됐어요."
      ],
      [
        "선호 비교",
        "Imagine you've got a free Saturday with no plans. How would you decide between spending the day alone and visiting friends or family? Explain when each choice works for you.",
        "아무 계획 없는 토요일이 생겼다고 생각해 보세요. 혼자 하루를 보내는 것과 친구나 가족을 만나는 것 중 어떻게 결정하겠나요? 각각 언제 적합한지 설명해 주세요.",
        "혼자만의 시간과 교류의 장점",
        "have more energy: 기운이 더 있다|feel connected: 유대감을 느끼다|recharge: 재충전하다",
        "I like being alone when I'm tired. I meet my family when I have more energy.",
        "피곤할 때 혼자 있는 걸 좋아해요. 기운이 더 있을 때 가족을 만나요.",
        "When I'm alone, I can wake up late and do whatever I want. Spending time with my family makes me feel connected.",
        "혼자라면 늦게 일어나 원하는 일을 할 수 있어요. 가족과 보내면 유대감을 느껴요.",
        "After a busy week of interacting with people at work, I often need a quiet morning to recharge. Later in the day, I enjoy sharing a meal with someone close to me.",
        "직장에서 사람들과 소통하는 바쁜 한 주 뒤에는 재충전할 조용한 아침이 필요할 때가 많아요. 오후에는 가까운 사람과 식사를 즐겨요."
      ],
      [
        "의견",
        "Do you think people should plan activities for every day of a vacation? Explain your view.",
        "휴가의 매일 활동을 계획해야 한다고 생각하나요? 의견을 설명하세요.",
        "계획의 장점과 여유의 필요성",
        "feel rushed: 쫓기는 기분이 들다|require reservations: 예약이 필요하다|leave open time: 여유 시간을 남기다",
        "I don't think every day needs a plan. I like having free time on vacation.",
        "매일 계획이 필요하다고 생각하지 않아요. 휴가에는 자유 시간을 좋아해요.",
        "I plan one activity and decide the rest later. That way, I don't feel rushed when I wake up late or change my mind.",
        "활동 하나를 계획하고 나머지는 나중에 결정해요. 늦잠을 자거나 마음이 바뀌어도 쫓기는 기분이 들지 않아요.",
        "Planning can be useful for popular attractions that require reservations, but leaving open time allows unexpected experiences. For me, that balance makes a vacation feel like a real break.",
        "예약이 필요한 인기 명소에는 계획이 유용하지만 여유 시간을 남기면 예상치 못한 경험을 할 수 있어요. 제게 그 균형은 휴가를 진정한 휴식으로 만들어 줘요."
      ]
    ]
  ]
];
