(function () {
  "use strict";

  const groups = [
    `사원|sawon|Nhân viên
동료|dongnyo|Đồng nghiệp
상사|sangsa|Cấp trên
사장|sajang|Giám đốc
부장|bujang|Trưởng phòng
팀장|timjang|Trưởng nhóm
부서|buseo|Phòng ban
업무|eommu|Công việc
직무|jingmu|Nhiệm vụ công việc
근무|geunmu|Ca làm việc
회의|hoeui|Cuộc họp
회의록|hoeuirok|Biên bản họp
발표|balpyo|Bài thuyết trình
보고서|bogoseo|Báo cáo
서류|seoryu|Giấy tờ
문서|munseo|Tài liệu
계약|gyeyak|Hợp đồng
계약서|gyeyakseo|Văn bản hợp đồng
신청서|sincheongseo|Đơn đăng ký
이력서|iryeokseo|Sơ yếu lý lịch
면접|myeonjeop|Phỏng vấn
채용|chaeyong|Tuyển dụng
승진|seungjin|Thăng chức
월급|wolgeup|Lương tháng
수당|sudang|Phụ cấp
야근|yageun|Làm thêm buổi tối
초과근무|chogwageunmu|Làm thêm giờ
출장|chuljang|Chuyến công tác
명함|myeongham|Danh thiếp
사무용품|samuyongpum|Đồ dùng văn phòng`,
    `냄비|naembi|Nồi
프라이팬|peuraipaen|Chảo
국자|gukja|Muôi múc canh
도마|doma|Thớt
식칼|sikkal|Dao làm bếp
접시|jeopsi|Đĩa
그릇|geureut|Bát; tô
젓가락|jeotgarak|Đũa
숟가락|sutgarak|Thìa
포크|pokeu|Nĩa
나이프|naipeu|Dao ăn
냅킨|naepkin|Khăn ăn
앞치마|apchima|Tạp dề
조리법|joribeop|Cách nấu ăn
양념|yangnyeom|Gia vị
소금|sogeum|Muối
후추|huchu|Tiêu
식초|sikcho|Giấm
간장|ganjang|Nước tương
된장|doenjang|Tương đậu nành
고추장|gochujang|Tương ớt Hàn Quốc
참기름|chamgireum|Dầu mè
식용유|sigyongyu|Dầu ăn
밀가루|milgaru|Bột mì
버터|beoteo|Bơ
꿀|kkul|Mật ong
두부|dubu|Đậu phụ
요구르트|yogureuteu|Sữa chua
견과류|gyeongwaryu|Các loại hạt
건포도|geonpodo|Nho khô`,
    `청소기|cheongsogi|Máy hút bụi
세제|seje|Chất tẩy rửa
빨래|ppallae|Quần áo cần giặt
건조대|geonjodae|Giá phơi đồ
수납장|sunapjang|Tủ đựng đồ
서랍|seorap|Ngăn kéo
전구|jeongu|Bóng đèn
콘센트|konsenteu|Ổ cắm điện
스위치|seuwichi|Công tắc
환풍기|hwanpunggi|Quạt thông gió
수도꼭지|sudokkokji|Vòi nước
배수구|baesugu|Lỗ thoát nước
싱크대|singkeudae|Bồn rửa bát
가스레인지|gaseureinji|Bếp ga
전자레인지|jeonjareinji|Lò vi sóng
에어컨|eeokeon|Máy điều hòa
보일러|boilleo|Nồi hơi
난방|nanbang|Hệ thống sưởi
방충망|bangchungmang|Lưới chống côn trùng
커튼|keoteun|Rèm cửa
카펫|kapet|Thảm trải sàn
현관|hyeongwan|Lối vào nhà
베란다|beranda|Ban công
천장|cheonjang|Trần nhà
벽지|byeokji|Giấy dán tường
페인트|peinteu|Sơn
공구|gonggu|Dụng cụ
망치|mangchi|Búa
드라이버|deuraibeo|Tua vít
못|mot|Đinh`,
    `숙박|sukbak|Việc lưu trú
숙소|sukso|Chỗ ở
체크인|chekeuin|Nhận phòng
체크아웃|chekeuaut|Trả phòng
여정|yeojeong|Hành trình
환승|hwanseung|Chuyển tuyến
승강장|seunggangjang|Sân ga
정차|jeongcha|Việc dừng lại
노선|noseon|Tuyến đường
교통편|gyotongpyeon|Phương tiện đi lại
편도|pyeondo|Vé một chiều
왕복|wangbok|Khứ hồi
통근|tonggeun|Việc đi làm hằng ngày
정체|jeongche|Tình trạng ùn tắc
주행|juhaeng|Việc lái xe
운전면허|unjeonmyeonheo|Bằng lái xe
주유소|juyuso|Trạm xăng
주차|jucha|Việc đỗ xe
주차료|jucharyo|Phí đỗ xe
렌터카|renteoka|Xe thuê
항공권|hanggonggwon|Vé máy bay
탑승권|tapseunggwon|Thẻ lên máy bay
탑승구|tapseunggu|Cửa lên máy bay
수하물|suhamul|Hành lý ký gửi
기내|ginae|Trên máy bay
비자|bija|Thị thực
국경|gukgyeong|Biên giới
여행자보험|yeohaengjaboheom|Bảo hiểm du lịch
여행가방|yeohaenggabang|Va-li du lịch
승객|seunggaek|Hành khách`,
    `폭풍|pokpung|Bão
태풍|taepung|Bão nhiệt đới
장마|jangma|Mùa mưa
가뭄|gamum|Hạn hán
홍수|hongsu|Lũ lụt
눈보라|nunbora|Bão tuyết
우박|ubak|Mưa đá
천둥|cheondung|Sấm
번개|beongae|Tia chớp
이슬|iseul|Sương đọng
서리|seori|Sương giá
기온|gion|Nhiệt độ không khí
습도|seupdo|Độ ẩm
기압|giap|Áp suất khí quyển
일기예보|ilgiyebo|Dự báo thời tiết
일출|ilchul|Bình minh
일몰|ilmol|Hoàng hôn
파도|pado|Sóng
해안|haean|Bờ biển
절벽|jeolbyeok|Vách đá
계곡|gyegok|Thung lũng
폭포|pokpo|Thác nước
연못|yeonmot|Ao
호수|hosu|Hồ
사막|samak|Sa mạc
초원|chowon|Đồng cỏ
화산|hwasan|Núi lửa
지진|jijin|Động đất
산사태|sansatae|Sạt lở đất
산불|sanbul|Cháy rừng`,
    `증상|jeungsang|Triệu chứng
진찰|jinchal|Việc khám bệnh
검사|geomsa|Xét nghiệm
혈압|hyeorap|Huyết áp
체온|cheon|Thân nhiệt
맥박|maekbak|Mạch
처방|cheobang|Đơn thuốc; việc kê đơn
복용|bogyong|Việc uống thuốc
부작용|bujagyong|Tác dụng phụ
알레르기|allereugi|Dị ứng
예방접종|yebangjeopjong|Tiêm chủng
영양|yeongyang|Dinh dưỡng
영양소|yeongyangso|Chất dinh dưỡng
단백질|danbaekjil|Chất đạm
탄수화물|tansuhwamul|Tinh bột
지방|jibang|Chất béo
비타민|bitamin|Vitamin
칼로리|kallori|Calo
운동량|undongnyang|Lượng vận động
스트레칭|seuteureching|Động tác giãn cơ
체력|cheryeok|Thể lực
피로|piro|Sự mệt mỏi
스트레스|seuteureseu|Căng thẳng
불면증|bulmyeonjeung|Chứng mất ngủ
두통|dutong|Đau đầu
소화|sohwa|Tiêu hóa
소화불량|sohwabullyang|Chứng khó tiêu
재채기|jaechaegi|Cơn hắt hơi
콧물|konmul|Nước mũi
근육통|geunyuktong|Đau cơ`,
    `기쁨|gippeum|Niềm vui
슬픔|seulpeum|Nỗi buồn
분노|bunno|Cơn giận
불안|buran|Sự lo âu
긴장|ginjang|Sự căng thẳng
안도|ando|Sự nhẹ nhõm
실망|silmang|Sự thất vọng
만족|manjok|Sự hài lòng
자신감|jasingam|Sự tự tin
용기|yonggi|Lòng can đảm
인내심|innaesim|Sự kiên nhẫn
성격|seonggyeok|Tính cách
태도|taedo|Thái độ
친절|chinjeol|Sự tử tế
예의|yeui|Phép lịch sự
배려|baeryeo|Sự quan tâm
존중|jonjung|Sự tôn trọng
신뢰|silloe|Sự tin tưởng
책임|chaegim|Trách nhiệm
습관|seupgwan|Thói quen
관심|gwansim|Sự quan tâm
취향|chwihyang|Sở thích
추억|chueok|Kỷ niệm
목표|mokpyo|Mục tiêu
노력|noryeok|Sự nỗ lực
성공|seonggong|Thành công
실패|silpae|Thất bại
선택|seontaek|Sự lựa chọn
기대|gidae|Sự mong đợi
후회|huhoe|Sự hối tiếc`,
    `강의|gangui|Bài giảng
강사|gangsa|Giảng viên
수강생|sugangsaeng|Học viên
학기|hakgi|Học kỳ
학점|hakjeom|Tín chỉ
시험지|siheomji|Đề thi
성적|seongjeok|Điểm số
점수|jeomsu|Điểm
합격|hapgyeok|Đỗ; trúng tuyển
불합격|bulhapgyeok|Trượt; không trúng tuyển
장학금|janghakgeum|Học bổng
등록금|deungnokgeum|Học phí
졸업|joreop|Tốt nghiệp
입학|iphak|Nhập học
전공|jeongong|Chuyên ngành
교재|gyojae|Giáo trình
참고서|chamgoseo|Sách tham khảo
연습문제|yeonseupmunje|Bài tập luyện
과제|gwaje|Bài tập
연구|yeongu|Nghiên cứu
실험|silheom|Thí nghiệm
관찰|gwanchal|Sự quan sát
토론|toron|Thảo luận
작품|jakpum|Tác phẩm
전시회|jeonsihoe|Triển lãm
공연|gongyeon|Buổi biểu diễn
무대|mudae|Sân khấu
관객|gwangaek|Khán giả
연주|yeonju|Buổi biểu diễn nhạc
악기|akgi|Nhạc cụ`,
    `노트북|noteubuk|Máy tính xách tay
데스크톱|deseukeutop|Máy tính để bàn
모니터|moniteo|Màn hình
마우스|mauseu|Chuột máy tính
프린터|peurinteo|Máy in
복사기|boksagi|Máy photocopy
스캐너|seukaeneo|Máy quét
파일|pail|Tệp
폴더|poldeo|Thư mục
첨부파일|cheombupail|Tệp đính kèm
계정|gyejeong|Tài khoản
사용자명|sayongjamyeong|Tên người dùng
인증|injeung|Xác thực
알림|allim|Thông báo
앱|aep|Ứng dụng
소프트웨어|sopeuteuweeo|Phần mềm
업데이트|eopdeiteu|Bản cập nhật
다운로드|daunrodeu|Tải xuống
업로드|eoprodeu|Tải lên
연결|yeongyeol|Kết nối
와이파이|waipai|Wi-Fi
데이터|deiteo|Dữ liệu
저장공간|jeojanggonggan|Dung lượng lưu trữ
검색어|geomsaekeo|Từ khóa tìm kiếm
웹사이트|wepsaiteu|Trang web
댓글|daetgeul|Bình luận
게시물|gesimul|Bài đăng
구독|gudok|Đăng ký theo dõi
방송|bangsong|Chương trình phát sóng
영상|yeongsang|Video`,
    `주민|jumin|Cư dân
이웃|iut|Hàng xóm
시민|simin|Người dân
지역|jiyeok|Khu vực
동네|dongne|Khu phố
행정|haengjeong|Hành chính
민원|minwon|Đơn kiến nghị
구청|gucheong|Văn phòng quận
시청|sicheong|Tòa thị chính
주민센터|jumin senteo|Trung tâm hành chính phường
복지|bokji|Phúc lợi
지원금|jiwongeum|Tiền trợ cấp
보험|boheom|Bảo hiểm
세금|segeum|Thuế
법률|beomnyul|Pháp luật
규칙|gyuchik|Quy tắc
안전|anjeon|Sự an toàn
위험|wiheom|Nguy hiểm
사고|sago|Tai nạn
신고|singo|Khai báo
구조|gujo|Cứu hộ
대피|daepi|Sơ tán
소방|sobang|Cứu hỏa
접수|jeopsu|Tiếp nhận
안내|annae|Hướng dẫn
문의|munui|Câu hỏi; việc hỏi
운영|unyeong|Hoạt động; vận hành
영업시간|yeongeopsigan|Giờ mở cửa
시설|siseol|Cơ sở vật chất
분실물|bunsilmul|Đồ thất lạc`
  ];

  const rowEntries = groups.reduce(function (allRows, group, groupIndex) {
    return allRows.concat(group.split("\n").map(function (row, rowIndex) {
      return { row: row.trim(), groupIndex: groupIndex, rowIndex: rowIndex };
    }));
  }, []);
  const rows = rowEntries.map(function (entry) { return entry.row; });
  // Individually written Korean examples and Vietnamese translations (batches 01–06).
  const curatedExamples = {
    "사원": ["우리 회사에 새로운 사원이 들어왔어요.","Công ty chúng tôi có nhân viên mới."],
    "동료": ["점심시간에 동료와 함께 식당에 갔어요.","Giờ nghỉ trưa, tôi đi ăn ở nhà hàng cùng đồng nghiệp."],
    "상사": ["일정이 바뀌어서 상사에게 먼저 보고했어요.","Lịch trình thay đổi nên tôi báo cáo với cấp trên trước."],
    "사장": ["사장이 직원들과 직접 이야기를 나눴어요.","Giám đốc đã trực tiếp trò chuyện với các nhân viên."],
    "부장": ["부장님이 다음 달 업무 계획을 설명해 주셨어요.","Trưởng phòng đã giải thích kế hoạch công việc tháng sau cho chúng tôi."],
    "팀장": ["모르는 부분은 팀장에게 물어보세요.","Nếu có phần nào chưa hiểu, hãy hỏi trưởng nhóm."],
    "부서": ["저는 지난달에 다른 부서로 옮겼어요.","Tháng trước tôi chuyển sang phòng ban khác."],
    "업무": ["오늘 업무를 모두 마치고 퇴근했어요.","Hôm nay tôi hoàn thành mọi công việc rồi tan làm."],
    "직무": ["지원하기 전에 어떤 직무인지 확인하세요.","Trước khi ứng tuyển, hãy tìm hiểu vị trí công việc đó có nhiệm vụ gì."],
    "근무": ["오늘은 오전 아홉 시부터 오후 여섯 시까지 근무해요.","Hôm nay tôi làm việc từ chín giờ sáng đến sáu giờ chiều."],
    "회의": ["오후 두 시에 회의가 있어요.","Hai giờ chiều có cuộc họp."],
    "회의록": ["회의가 끝나면 회의록을 이메일로 보내 주세요.","Sau khi cuộc họp kết thúc, hãy gửi biên bản họp qua email."],
    "발표": ["내일 수업에서 한국의 음식 문화에 대해 발표할 거예요.","Ngày mai tôi sẽ thuyết trình về văn hóa ẩm thực Hàn Quốc trong lớp."],
    "보고서": ["이번 달 매출 보고서를 작성하고 있어요.","Tôi đang viết báo cáo doanh thu tháng này."],
    "서류": ["비자를 신청하려면 어떤 서류가 필요해요?","Cần những giấy tờ gì để xin thị thực?"],
    "문서": ["중요한 문서는 따로 저장해 두세요.","Hãy lưu riêng những tài liệu quan trọng."],
    "계약": ["다음 주에 새 집의 임대 계약을 할 예정이에요.","Tuần sau tôi dự định ký hợp đồng thuê nhà mới."],
    "계약서": ["계약서에 서명하기 전에 내용을 꼼꼼히 읽었어요.","Tôi đọc kỹ nội dung hợp đồng trước khi ký."],
    "신청서": ["신청서에 이름과 전화번호를 적어 주세요.","Vui lòng ghi họ tên và số điện thoại vào đơn đăng ký."],
    "이력서": ["구직 사이트에 이력서를 올렸어요.","Tôi đã đăng hồ sơ xin việc lên trang web tìm việc."],
    "면접": ["첫 면접이라서 조금 긴장돼요.","Vì là buổi phỏng vấn đầu tiên nên tôi hơi hồi hộp."],
    "채용": ["이 회사는 다음 달에 신입 직원을 채용해요.","Công ty này sẽ tuyển nhân viên mới vào tháng sau."],
    "승진": ["친구가 팀장으로 승진해서 축하해 줬어요.","Bạn tôi được thăng chức lên trưởng nhóm nên tôi đã chúc mừng."],
    "월급": ["월급이 들어오면 부모님께 생활비를 보내요.","Khi nhận lương tháng, tôi gửi tiền sinh hoạt cho bố mẹ."],
    "수당": ["휴일에 일하면 수당을 받을 수 있나요?","Nếu làm việc vào ngày nghỉ thì có được nhận phụ cấp không?"],
    "야근": ["오늘은 야근을 해야 해서 집에 늦게 갈 것 같아요.","Hôm nay tôi phải làm thêm buổi tối nên có lẽ sẽ về nhà muộn."],
    "초과근무": ["이번 주에는 초과근무를 두 시간 했어요.","Tuần này tôi đã làm thêm hai giờ ngoài giờ làm việc."],
    "출장": ["다음 주에 부산으로 출장을 가요.","Tuần sau tôi đi công tác ở Busan."],
    "명함": ["처음 만난 거래처 직원과 명함을 교환했어요.","Tôi đã trao đổi danh thiếp với nhân viên công ty đối tác mà tôi mới gặp lần đầu."],
    "사무용품": ["복사용지가 부족해서 사무용품을 주문했어요.","Vì sắp hết giấy in nên tôi đã đặt mua đồ dùng văn phòng."],
    "냄비": ["냄비에 물을 붓고 끓여 주세요.","Hãy đổ nước vào nồi rồi đun sôi."],
    "프라이팬": ["프라이팬에 기름을 조금 두르고 달걀을 부쳤어요.","Tôi cho một ít dầu vào chảo rồi chiên trứng."],
    "국자": ["국자로 미역국을 그릇에 담았어요.","Tôi dùng muôi múc canh rong biển vào bát."],
    "도마": ["채소를 썰기 전에 도마를 깨끗이 씻으세요.","Hãy rửa sạch thớt trước khi thái rau."],
    "식칼": ["식칼이 너무 날카로우니까 손을 조심하세요.","Dao làm bếp rất sắc nên hãy cẩn thận kẻo đứt tay."],
    "접시": ["다 구운 만두를 접시에 올렸어요.","Tôi đặt những chiếc bánh mandu đã áp chảo xong lên đĩa."],
    "그릇": ["이 그릇에 밥을 담아 주세요.","Vui lòng xới cơm vào bát này."],
    "젓가락": ["한국에서는 밥을 먹을 때 숟가락과 젓가락을 많이 써요.","Ở Hàn Quốc, người ta thường dùng thìa và đũa khi ăn cơm."],
    "숟가락": ["국을 먹으려고 숟가락을 가져왔어요.","Tôi lấy thìa để ăn canh."],
    "포크": ["샐러드를 포크로 먹었어요.","Tôi ăn salad bằng nĩa."],
    "나이프": ["스테이크가 커서 나이프로 잘라 먹었어요.","Miếng bít tết to nên tôi dùng dao cắt ra để ăn."],
    "냅킨": ["소스가 입에 묻어서 냅킨으로 닦았어요.","Nước xốt dính vào miệng nên tôi lau bằng khăn ăn."],
    "앞치마": ["옷에 음식이 튀지 않도록 앞치마를 입었어요.","Tôi đeo tạp dề để thức ăn không bắn lên quần áo."],
    "조리법": ["처음 만드는 음식이라 조리법을 찾아봤어요.","Vì lần đầu nấu món này nên tôi tìm cách chế biến."],
    "양념": ["고기에 양념을 골고루 바른 뒤 냉장고에 넣었어요.","Tôi ướp đều gia vị lên thịt rồi cho vào tủ lạnh."],
    "소금": ["국이 싱거우면 소금을 조금 넣으세요.","Nếu canh nhạt, hãy cho thêm một ít muối."],
    "후추": ["수프에 후추를 뿌리면 향이 더 좋아져요.","Rắc tiêu vào súp sẽ làm món ăn thơm hơn."],
    "식초": ["오이무침에 식초를 넣었더니 새콤해졌어요.","Tôi cho giấm vào món dưa leo trộn nên món ăn có vị chua dịu."],
    "간장": ["만두를 간장에 찍어 먹어요.","Tôi chấm bánh mandu vào nước tương để ăn."],
    "된장": ["저녁에는 된장을 넣고 찌개를 끓였어요.","Buổi tối tôi dùng tương đậu nành để nấu món canh hầm."],
    // Batch 02: cooking, household, and travel.
    "고추장": ["비빔밥에 고추장을 조금 넣고 비벼 먹어요.","Tôi cho một ít tương ớt Hàn Quốc vào cơm trộn rồi trộn đều để ăn."],
    "참기름": ["나물을 무칠 때 참기름을 넣으면 고소해요.","Khi trộn rau, cho thêm dầu mè sẽ có vị thơm béo."],
    "식용유": ["튀김을 만들려고 냄비에 식용유를 부었어요.","Tôi đổ dầu ăn vào nồi để làm món chiên."],
    "밀가루": ["밀가루에 물을 넣고 반죽을 만들어요.","Cho nước vào bột mì rồi nhào thành khối bột."],
    "버터": ["따뜻한 빵에 버터를 발라 먹었어요.","Tôi phết bơ lên bánh mì còn ấm rồi ăn."],
    "꿀": ["목이 아플 때는 따뜻한 물에 꿀을 타서 마셔요.","Khi đau họng, tôi pha mật ong với nước ấm để uống."],
    "두부": ["두부를 먹기 좋은 크기로 잘라 주세요.","Hãy cắt đậu phụ thành những miếng vừa ăn."],
    "요구르트": ["아침에 과일과 요구르트를 먹어요.","Buổi sáng tôi ăn trái cây và sữa chua."],
    "견과류": ["출출할 때 견과류를 한 줌 먹어요.","Khi hơi đói, tôi ăn một nắm các loại hạt."],
    "건포도": ["이 빵에는 건포도가 많이 들어 있어요.","Trong chiếc bánh mì này có nhiều nho khô."],
    "청소기": ["주말마다 청소기로 거실 바닥을 청소해요.","Cuối tuần nào tôi cũng dùng máy hút bụi để làm sạch sàn phòng khách."],
    "세제": ["설거지할 때 세제를 너무 많이 쓰지 마세요.","Khi rửa bát, đừng dùng quá nhiều nước rửa chén."],
    "빨래": ["날씨가 좋아서 밀린 빨래를 했어요.","Trời đẹp nên tôi giặt hết số quần áo đã để dồn lại."],
    "건조대": ["젖은 옷을 건조대에 널었어요.","Tôi phơi quần áo ướt lên giá phơi đồ."],
    "수납장": ["사용하지 않는 물건은 수납장에 넣어 두었어요.","Tôi cất những món đồ không dùng đến vào tủ đựng đồ."],
    "서랍": ["열쇠는 책상 맨 위 서랍에 있어요.","Chìa khóa ở trong ngăn kéo trên cùng của bàn."],
    "전구": ["화장실 전구가 나가서 새것으로 바꿨어요.","Bóng đèn trong nhà vệ sinh bị hỏng nên tôi đã thay bóng mới."],
    "콘센트": ["휴대폰을 충전할 수 있는 콘센트가 있나요?","Có ổ cắm điện nào để sạc điện thoại không?"],
    "스위치": ["방을 나갈 때 전등 스위치를 꺼 주세요.","Khi ra khỏi phòng, vui lòng tắt công tắc đèn."],
    "환풍기": ["샤워한 뒤에는 환풍기를 켜 두세요.","Sau khi tắm, hãy bật quạt thông gió một lúc."],
    "수도꼭지": ["물을 다 쓰면 수도꼭지를 꼭 잠그세요.","Dùng nước xong nhớ khóa vòi nước thật kỹ."],
    "배수구": ["머리카락 때문에 욕실 배수구가 막혔어요.","Lỗ thoát nước trong phòng tắm bị tắc vì tóc."],
    "싱크대": ["싱크대에 컵과 접시가 쌓여 있어요.","Cốc và đĩa đang chất đống trong bồn rửa bát."],
    "가스레인지": ["요리가 끝나면 가스레인지의 불을 꺼야 해요.","Nấu ăn xong phải tắt lửa trên bếp ga."],
    "전자레인지": ["남은 밥을 전자레인지에 데웠어요.","Tôi hâm nóng cơm còn thừa bằng lò vi sóng."],
    "에어컨": ["방이 너무 더우니 에어컨을 켜도 될까요?","Phòng nóng quá, tôi bật máy điều hòa được không?"],
    "보일러": ["보일러가 고장 나서 온수가 나오지 않아요.","Nồi hơi bị hỏng nên không có nước nóng."],
    "난방": ["겨울에는 난방을 틀어도 방이 추울 때가 있어요.","Vào mùa đông, đôi khi phòng vẫn lạnh dù đã bật hệ thống sưởi."],
    "방충망": ["방충망에 구멍이 생겨서 모기가 들어왔어요.","Lưới chống côn trùng bị thủng nên muỗi bay vào."],
    "커튼": ["아침에 커튼을 열면 햇빛이 들어와요.","Buổi sáng, khi mở rèm cửa, ánh nắng chiếu vào phòng."],
    "카펫": ["카펫에 커피를 쏟아서 얼룩이 생겼어요.","Tôi làm đổ cà phê lên thảm nên để lại vết bẩn."],
    "현관": ["현관에 신발을 가지런히 놓아 주세요.","Vui lòng xếp giày dép gọn gàng ở lối vào nhà."],
    "베란다": ["베란다에서 작은 화분을 키우고 있어요.","Tôi đang trồng vài chậu cây nhỏ ngoài ban công."],
    "천장": ["천장에 물이 새는 흔적이 보여요.","Tôi thấy dấu vết nước rò rỉ trên trần nhà."],
    "벽지": ["이사하기 전에 낡은 벽지를 새로 붙였어요.","Trước khi chuyển nhà, tôi thay giấy dán tường cũ bằng giấy mới."],
    "페인트": ["벽에 묻은 페인트가 아직 마르지 않았어요.","Lớp sơn trên tường vẫn chưa khô."],
    "공구": ["선반을 조립하려면 어떤 공구가 필요해요?","Cần những dụng cụ nào để lắp ráp kệ?"],
    "망치": ["액자를 걸려고 망치로 못을 박았어요.","Tôi dùng búa đóng đinh để treo khung ảnh."],
    "드라이버": ["드라이버로 느슨해진 나사를 조였어요.","Tôi dùng tua vít siết chặt con ốc bị lỏng."],
    "못": ["벽에서 튀어나온 못에 옷이 걸렸어요.","Áo của tôi mắc vào chiếc đinh nhô ra khỏi tường."],
    "숙박": ["호텔 숙박 비용에 아침 식사가 포함되나요?","Chi phí lưu trú tại khách sạn có bao gồm bữa sáng không?"],
    "숙소": ["바다가 보이는 숙소를 예약했어요.","Tôi đã đặt chỗ ở có tầm nhìn ra biển."],
    "체크인": ["호텔 체크인은 오후 세 시부터 가능해요.","Có thể nhận phòng khách sạn từ ba giờ chiều."],
    "체크아웃": ["체크아웃 전에 짐을 다시 확인했어요.","Tôi kiểm tra lại hành lý trước khi trả phòng."],
    "여정": ["이번 여행은 서울에서 제주까지 이어지는 긴 여정이에요.","Chuyến đi lần này là một hành trình dài từ Seoul đến Jeju."],
    "환승": ["서울역에서 다른 지하철 노선으로 환승해야 해요.","Tôi phải chuyển sang tuyến tàu điện ngầm khác tại ga Seoul."],
    "승강장": ["부산행 기차는 어느 승강장에서 타나요?","Tàu đi Busan đón khách ở sân ga nào?"],
    "정차": ["이 버스는 공항 터미널 앞에 정차해요.","Xe buýt này dừng trước nhà ga sân bay."],
    "노선": ["버스를 타기 전에 노선도를 확인했어요.","Tôi xem sơ đồ tuyến đường trước khi lên xe buýt."],
    "교통편": ["밤늦게 도착하면 숙소까지 갈 교통편이 있나요?","Nếu đến vào đêm muộn, có phương tiện nào để đi đến chỗ ở không?"],
    // Batch 03: transportation, travel, nature and weather.
    "편도": ["서울에서 부산까지 편도 표 한 장 주세요.","Cho tôi một vé một chiều từ Seoul đến Busan."],
    "왕복": ["제주도 왕복 항공권을 미리 예약했어요.","Tôi đã đặt trước vé máy bay khứ hồi đi Jeju."],
    "통근": ["매일 지하철로 통근하는 데 한 시간 정도 걸려요.","Mỗi ngày tôi mất khoảng một tiếng đi làm bằng tàu điện ngầm."],
    "정체": ["출근 시간에는 도로 정체가 심해요.","Vào giờ đi làm buổi sáng, đường sá ùn tắc nghiêm trọng."],
    "주행": ["고속도로에서 주행할 때는 안전거리를 유지하세요.","Khi lái xe trên đường cao tốc, hãy giữ khoảng cách an toàn."],
    "운전면허": ["한국에서 운전하려면 어떤 운전면허가 필요해요?","Cần loại bằng lái xe nào để lái xe ở Hàn Quốc?"],
    "주유소": ["기름이 거의 떨어져서 가까운 주유소에 들렀어요.","Xe gần hết xăng nên tôi ghé vào trạm xăng gần đó."],
    "주차": ["건물 뒤편에 무료로 주차할 수 있어요.","Có thể đỗ xe miễn phí phía sau tòa nhà."],
    "주차료": ["이곳은 한 시간에 주차료가 얼마예요?","Phí đỗ xe ở đây là bao nhiêu tiền một giờ?"],
    "렌터카": ["섬을 편하게 둘러보려고 렌터카를 빌렸어요.","Tôi thuê xe để thuận tiện tham quan quanh đảo."],
    "항공권": ["휴가 날짜가 정해지면 항공권부터 살 거예요.","Khi chốt được ngày nghỉ, tôi sẽ mua vé máy bay trước."],
    "탑승권": ["비행기에 타기 전에 여권과 탑승권을 보여 주세요.","Vui lòng xuất trình hộ chiếu và thẻ lên máy bay trước khi lên máy bay."],
    "탑승구": ["전광판을 보니 탑승구가 바뀌었어요.","Tôi nhìn bảng điện tử và thấy cửa lên máy bay đã thay đổi."],
    "수하물": ["수하물을 맡기기 전에 무게를 확인했어요.","Tôi kiểm tra cân nặng của hành lý trước khi ký gửi."],
    "기내": ["기내에서는 휴대폰을 비행기 모드로 설정해 주세요.","Trên máy bay, vui lòng chuyển điện thoại sang chế độ máy bay."],
    "비자": ["한국에 가기 위해 관광 비자를 신청했어요.","Tôi đã xin thị thực du lịch để đến Hàn Quốc."],
    "국경": ["버스를 타고 두 나라의 국경을 넘었어요.","Tôi đi xe buýt qua biên giới giữa hai nước."],
    "여행자보험": ["해외여행을 떠나기 전에 여행자보험에 가입했어요.","Tôi mua bảo hiểm du lịch trước khi đi nước ngoài."],
    "여행가방": ["여행가방에 옷과 세면도구를 챙겨 넣었어요.","Tôi xếp quần áo và đồ vệ sinh cá nhân vào va li du lịch."],
    "승객": ["버스가 완전히 멈춘 뒤에 승객들이 내렸어요.","Sau khi xe buýt dừng hẳn, hành khách mới xuống xe."],
    "폭풍": ["밤사이 폭풍이 몰아쳐서 나뭇가지가 부러졌어요.","Một trận bão ập đến trong đêm làm gãy cành cây."],
    "태풍": ["태풍이 다가오고 있어서 배 운항이 취소됐어요.","Do bão nhiệt đới đang đến gần nên các chuyến tàu bị hủy."],
    "장마": ["장마가 시작되면 우산을 자주 챙겨야 해요.","Khi mùa mưa bắt đầu, cần thường xuyên mang theo ô."],
    "가뭄": ["오랫동안 가뭄이 계속되어 농작물이 말라 가고 있어요.","Hạn hán kéo dài khiến cây trồng dần khô héo."],
    "홍수": ["폭우로 홍수가 나서 마을의 도로가 물에 잠겼어요.","Mưa lớn gây lũ lụt khiến các con đường trong làng bị ngập."],
    "눈보라": ["눈보라 때문에 앞이 잘 보이지 않았어요.","Vì bão tuyết nên tôi không nhìn rõ phía trước."],
    "우박": ["갑자기 우박이 쏟아져서 건물 안으로 들어갔어요.","Mưa đá bất ngờ trút xuống nên tôi chạy vào trong tòa nhà."],
    "천둥": ["멀리서 천둥소리가 들리기 시작했어요.","Tôi bắt đầu nghe thấy tiếng sấm từ xa."],
    "번개": ["창밖에서 번개가 번쩍였어요.","Tia chớp lóe lên bên ngoài cửa sổ."],
    "이슬": ["아침에 풀잎마다 이슬이 맺혀 있었어요.","Buổi sáng, những giọt sương đọng trên từng ngọn cỏ."],
    "서리": ["추운 날 아침에는 자동차 유리에 서리가 내려요.","Vào những buổi sáng lạnh, sương giá đọng trên kính ô tô."],
    "기온": ["오늘은 어제보다 기온이 많이 떨어졌어요.","Hôm nay nhiệt độ không khí giảm nhiều so với hôm qua."],
    "습도": ["비가 온 뒤에는 실내 습도가 높아졌어요.","Sau cơn mưa, độ ẩm trong nhà tăng lên."],
    "기압": ["기압이 낮아지면서 날씨가 흐려졌어요.","Khi áp suất khí quyển giảm, trời trở nên nhiều mây."],
    "일기예보": ["외출하기 전에 일기예보를 확인하는 습관이 있어요.","Tôi có thói quen xem dự báo thời tiết trước khi ra ngoài."],
    "일출": ["새벽에 산에 올라 일출을 봤어요.","Tôi leo núi lúc rạng sáng để ngắm mặt trời mọc."],
    "일몰": ["해변에서 친구와 함께 일몰을 감상했어요.","Tôi ngắm hoàng hôn cùng bạn trên bãi biển."],
    "파도": ["바람이 강해서 파도가 높게 일었어요.","Gió mạnh khiến sóng dâng cao."],
    "해안": ["우리는 해안을 따라 천천히 걸었어요.","Chúng tôi thong thả đi bộ dọc theo bờ biển."],
    "절벽": ["안전을 위해 절벽 가장자리에는 가까이 가지 마세요.","Để đảm bảo an toàn, đừng đến gần mép vách đá."],
    "계곡": ["더운 여름에 가족과 함께 계곡으로 놀러 갔어요.","Vào mùa hè nóng nực, tôi cùng gia đình đi chơi ở thung lũng có suối."],
    "폭포": ["폭포 근처에 가니 물소리가 크게 들렸어요.","Khi đến gần thác nước, tôi nghe tiếng nước chảy rất lớn."],
    "연못": ["공원 연못에서 오리들이 헤엄치고 있어요.","Những con vịt đang bơi trong ao ở công viên."],
    "호수": ["잔잔한 호수에 산의 모습이 비쳤어요.","Hình ảnh ngọn núi phản chiếu trên mặt hồ phẳng lặng."],
    "사막": ["사막은 낮과 밤의 기온 차가 큰 곳이 많아요.","Nhiều nơi trong sa mạc có chênh lệch nhiệt độ ngày đêm lớn."],
    "초원": ["넓은 초원에서 양들이 풀을 뜯고 있었어요.","Đàn cừu đang gặm cỏ trên đồng cỏ rộng lớn."],
    "화산": ["이 섬에는 오래전에 활동했던 화산이 있어요.","Trên hòn đảo này có một ngọn núi lửa từng hoạt động từ lâu."],
    "지진": ["지진으로 건물이 흔들려서 사람들이 놀랐어요.","Tòa nhà rung chuyển do động đất khiến mọi người hoảng sợ."],
    "산사태": ["며칠 동안 비가 내려 산사태가 발생했어요.","Mưa kéo dài nhiều ngày đã gây ra sạt lở đất."],
    "산불": ["건조한 날씨에는 작은 불씨도 큰 산불로 이어질 수 있어요.","Khi thời tiết khô hanh, ngay cả một tia lửa nhỏ cũng có thể dẫn đến cháy rừng lớn."],
    // Batch 04: health, emotions and interpersonal qualities.
    "증상": ["언제부터 이런 증상이 나타났어요?","Những triệu chứng này xuất hiện từ khi nào?"],
    "진찰": ["열이 계속 나서 병원에 가서 진찰을 받았어요.","Vì sốt liên tục nên tôi đến bệnh viện khám."],
    "검사": ["검사 결과는 내일 나온대요.","Nghe nói ngày mai sẽ có kết quả xét nghiệm."],
    "혈압": ["간호사가 진료 전에 제 혈압을 쟀어요.","Y tá đo huyết áp cho tôi trước khi khám."],
    "체온": ["아이가 열이 나는 것 같아서 체온을 재 봤어요.","Tôi thấy con có vẻ bị sốt nên đã đo thân nhiệt."],
    "맥박": ["의사가 제 손목을 잡고 맥박을 확인했어요.","Bác sĩ cầm cổ tay tôi để kiểm tra mạch."],
    "처방": ["의사의 처방에 따라 약을 먹고 있어요.","Tôi đang uống thuốc theo đơn của bác sĩ."],
    "복용": ["이 약의 복용 방법을 약사에게 물어봤어요.","Tôi hỏi dược sĩ cách uống loại thuốc này."],
    "부작용": ["약을 먹은 뒤 부작용이 의심되면 의사와 상담하세요.","Nếu nghi ngờ có tác dụng phụ sau khi uống thuốc, hãy hỏi ý kiến bác sĩ."],
    "알레르기": ["저는 땅콩 알레르기가 있어서 음식을 주문할 때 꼭 확인해요.","Tôi bị dị ứng với đậu phộng nên luôn kiểm tra khi gọi món."],
    "예방접종": ["다음 주에 독감 예방접종을 받기로 했어요.","Tôi đã hẹn tiêm vắc xin phòng cúm vào tuần sau."],
    "영양": ["성장기 아이들에게는 균형 잡힌 영양 섭취가 중요해요.","Việc bổ sung dinh dưỡng cân đối rất quan trọng đối với trẻ đang lớn."],
    "영양소": ["다양한 음식을 먹으면 여러 가지 영양소를 섭취할 수 있어요.","Ăn nhiều loại thực phẩm giúp cơ thể hấp thu nhiều chất dinh dưỡng khác nhau."],
    "단백질": ["달걀과 두부에는 단백질이 들어 있어요.","Trứng và đậu phụ có chứa chất đạm."],
    "탄수화물": ["밥과 빵은 탄수화물이 많은 음식이에요.","Cơm và bánh mì là những thực phẩm giàu carbohydrate."],
    "지방": ["아보카도에는 지방이 많이 들어 있어요.","Quả bơ chứa nhiều chất béo."],
    "비타민": ["귤은 비타민 C가 풍부한 과일이에요.","Quýt là loại trái cây giàu vitamin C."],
    "칼로리": ["간식을 고를 때 포장지에 적힌 칼로리를 확인해요.","Khi chọn đồ ăn vặt, tôi xem lượng calo ghi trên bao bì."],
    "운동량": ["지난달보다 운동량을 조금 늘렸어요.","Tôi đã tăng mức độ vận động một chút so với tháng trước."],
    "스트레칭": ["오래 앉아 있다가 일어나서 가볍게 스트레칭을 했어요.","Sau khi ngồi lâu, tôi đứng dậy và giãn cơ nhẹ nhàng."],
    "체력": ["요즘 꾸준히 걷다 보니 체력이 좋아졌어요.","Dạo này nhờ đi bộ đều đặn mà thể lực của tôi đã tốt hơn."],
    "피로": ["며칠 동안 잠을 제대로 못 자서 피로가 쌓였어요.","Tôi ngủ không đủ trong vài ngày nên ngày càng mệt mỏi."],
    "스트레스": ["음악을 들으면 스트레스가 조금 풀려요.","Nghe nhạc giúp tôi giảm bớt căng thẳng."],
    "불면증": ["불면증 때문에 밤에 잠들기가 어려워요.","Vì bị chứng mất ngủ nên tôi khó chìm vào giấc ngủ ban đêm."],
    "두통": ["어제부터 두통이 심해서 집중하기가 어려워요.","Từ hôm qua tôi bị đau đầu dữ dội nên khó tập trung."],
    "소화": ["저녁을 너무 많이 먹어서 소화가 잘 안 돼요.","Tôi ăn quá nhiều vào bữa tối nên khó tiêu hóa."],
    "소화불량": ["소화불량이 자주 생겨서 병원에 가 봤어요.","Tôi thường xuyên bị khó tiêu nên đã đến bệnh viện khám."],
    "재채기": ["먼지가 많은 방에 들어가자 재채기가 나왔어요.","Vừa bước vào căn phòng nhiều bụi, tôi đã hắt hơi."],
    "콧물": ["감기에 걸려서 콧물이 계속 나요.","Tôi bị cảm nên nước mũi chảy liên tục."],
    "근육통": ["오랜만에 등산을 했더니 다리에 근육통이 생겼어요.","Lâu rồi mới leo núi nên tôi bị đau cơ ở chân."],
    "기쁨": ["합격 소식을 듣고 가족과 함께 기쁨을 나눴어요.","Khi nghe tin thi đỗ, tôi chia sẻ niềm vui với gia đình."],
    "슬픔": ["친구와 헤어지는 날에는 슬픔을 감추기 어려웠어요.","Vào ngày chia tay bạn, tôi khó giấu được nỗi buồn."],
    "분노": ["억울한 일을 겪었지만 분노를 가라앉히려고 노력했어요.","Dù gặp chuyện oan ức, tôi cố gắng kiềm chế cơn giận."],
    "불안": ["결과를 기다리는 동안 불안이 점점 커졌어요.","Trong lúc chờ kết quả, tôi ngày càng lo âu."],
    "긴장": ["사람들 앞에서 발표할 때는 긴장이 돼요.","Tôi cảm thấy căng thẳng khi thuyết trình trước mọi người."],
    "안도": ["잃어버린 지갑을 찾고 나서 안도의 한숨을 쉬었어요.","Sau khi tìm lại được chiếc ví bị mất, tôi thở phào nhẹ nhõm."],
    "실망": ["기대했던 여행이 취소돼서 실망이 컸어요.","Tôi rất thất vọng vì chuyến du lịch mong đợi đã bị hủy."],
    "만족": ["새로 산 의자가 편해서 아주 만족해요.","Tôi rất hài lòng vì chiếc ghế mới mua rất thoải mái."],
    "자신감": ["한국어로 주문하는 연습을 하면서 자신감이 생겼어요.","Nhờ luyện gọi món bằng tiếng Hàn, tôi dần có thêm tự tin."],
    "용기": ["용기를 내서 처음 보는 사람에게 말을 걸었어요.","Tôi lấy hết can đảm để bắt chuyện với người mới gặp."],
    "인내심": ["어린아이에게 새로운 것을 가르치려면 인내심이 필요해요.","Cần có sự kiên nhẫn khi dạy trẻ nhỏ điều mới."],
    "성격": ["제 동생은 밝고 활발한 성격이에요.","Em tôi có tính cách vui vẻ và năng động."],
    "태도": ["실수를 인정하고 고치려는 태도가 중요해요.","Thái độ biết thừa nhận và sửa chữa sai lầm rất quan trọng."],
    "친절": ["낯선 도시에서 만난 사람들의 친절이 오래 기억에 남았어요.","Tôi nhớ mãi sự tử tế của những người đã gặp ở thành phố xa lạ."],
    "예의": ["처음 만난 사람에게 정중하게 인사하는 것은 기본적인 예의예요.","Chào hỏi lịch sự người mới gặp là phép lịch sự cơ bản."],
    "배려": ["버스에서 자리를 양보하는 작은 배려가 고마웠어요.","Tôi biết ơn sự quan tâm nhỏ bé khi được nhường chỗ trên xe buýt."],
    "존중": ["서로 생각이 달라도 상대방의 의견을 존중해야 해요.","Dù suy nghĩ khác nhau, chúng ta vẫn nên tôn trọng ý kiến của nhau."],
    "신뢰": ["약속을 잘 지키는 사람은 다른 사람의 신뢰를 얻어요.","Người giữ lời hứa sẽ có được sự tin tưởng của người khác."],
    "책임": ["반려동물을 키우는 데에는 책임이 따릅니다.","Nuôi thú cưng đi kèm với trách nhiệm."],
    "습관": ["자기 전에 책을 읽는 습관이 있어요.","Tôi có thói quen đọc sách trước khi đi ngủ."],
    // Batch 05: feelings, education, arts and digital devices.
    "관심": ["한국 음식에 관심이 많아서 요리 수업을 듣고 있어요.","Tôi rất quan tâm đến ẩm thực Hàn Quốc nên đang theo học một lớp nấu ăn."],
    "취향": ["친구와 저는 음악 취향이 비슷해요.","Tôi và bạn có gu âm nhạc khá giống nhau."],
    "추억": ["이 사진을 보면 어린 시절의 추억이 떠올라요.","Mỗi khi nhìn bức ảnh này, tôi lại nhớ về những kỷ niệm thời thơ ấu."],
    "목표": ["올해 제 목표는 한국어로 일상 대화를 할 수 있게 되는 거예요.","Mục tiêu của tôi trong năm nay là có thể trò chuyện hằng ngày bằng tiếng Hàn."],
    "노력": ["매일 조금씩 공부한 노력이 좋은 결과로 이어졌어요.","Những nỗ lực học tập từng chút mỗi ngày đã mang lại kết quả tốt."],
    "성공": ["오랜 준비 끝에 첫 가게를 여는 데 성공했어요.","Sau một thời gian dài chuẩn bị, tôi đã mở được cửa hàng đầu tiên của mình."],
    "실패": ["이번 실패를 통해 무엇을 고쳐야 하는지 알게 됐어요.","Qua thất bại lần này, tôi đã hiểu mình cần cải thiện điều gì."],
    "선택": ["여러 가지 방법 중에서 자신에게 맞는 것을 선택하세요.","Hãy chọn phương pháp phù hợp với mình trong số nhiều phương pháp khác nhau."],
    "기대": ["다음 주에 갈 여행이 정말 기대돼요.","Tôi rất mong chờ chuyến du lịch vào tuần sau."],
    "후회": ["바쁘다는 이유로 가족에게 자주 연락하지 않은 것을 후회해요.","Tôi hối tiếc vì đã không thường xuyên liên lạc với gia đình chỉ vì bận rộn."],
    "강의": ["오늘 강의에서는 한국의 전통문화에 대해 배웠어요.","Trong bài giảng hôm nay, tôi đã học về văn hóa truyền thống của Hàn Quốc."],
    "강사": ["강사가 어려운 문법을 쉬운 예문으로 설명해 줬어요.","Giảng viên đã giải thích ngữ pháp khó bằng những câu ví dụ dễ hiểu."],
    "수강생": ["이 한국어 수업에는 베트남에서 온 수강생이 많아요.","Lớp tiếng Hàn này có nhiều học viên đến từ Việt Nam."],
    "학기": ["이번 학기에는 아침 수업이 세 개나 있어요.","Học kỳ này tôi có tới ba lớp học buổi sáng."],
    "학점": ["졸업하려면 이번 학기에 여섯 학점을 더 이수해야 해요.","Để tốt nghiệp, tôi phải hoàn thành thêm sáu tín chỉ trong học kỳ này."],
    "시험지": ["시험을 시작하기 전에 시험지에 이름을 적으세요.","Hãy ghi tên vào đề thi trước khi bắt đầu làm bài."],
    "성적": ["지난 학기보다 성적이 많이 올랐어요.","Kết quả học tập của tôi đã cải thiện đáng kể so với học kỳ trước."],
    "점수": ["이번 한국어 시험에서는 지난번보다 높은 점수를 받았어요.","Trong kỳ thi tiếng Hàn lần này, tôi đạt điểm cao hơn lần trước."],
    "합격": ["친구가 운전면허 시험에 합격했다는 소식을 들었어요.","Tôi nghe tin bạn mình đã thi đỗ kỳ thi bằng lái xe."],
    "불합격": ["첫 시험에서는 불합격했지만 다음 시험을 다시 준비하고 있어요.","Tôi đã thi trượt lần đầu nhưng đang chuẩn bị lại cho kỳ thi tiếp theo."],
    "장학금": ["동생이 장학금을 받아서 학비 부담을 줄일 수 있었어요.","Em tôi nhận được học bổng nên có thể giảm bớt gánh nặng học phí."],
    "등록금": ["다음 학기 등록금은 이달 말까지 내야 해요.","Phải đóng học phí của học kỳ tới trước cuối tháng này."],
    "졸업": ["대학교를 졸업한 뒤 한국에서 일하고 싶어요.","Sau khi tốt nghiệp đại học, tôi muốn làm việc ở Hàn Quốc."],
    "입학": ["우리 아이는 내년에 초등학교에 입학해요.","Con tôi sẽ vào học tiểu học vào năm sau."],
    "전공": ["대학교에서 어떤 전공을 선택했어요?","Bạn đã chọn chuyên ngành nào ở trường đại học?"],
    "교재": ["수업에 필요한 교재를 미리 준비했어요.","Tôi đã chuẩn bị trước giáo trình cần thiết cho buổi học."],
    "참고서": ["이 참고서는 문법 설명이 자세해서 혼자 공부하기 좋아요.","Cuốn sách tham khảo này giải thích ngữ pháp chi tiết nên rất phù hợp để tự học."],
    "연습문제": ["오늘 배운 내용을 복습하려고 연습문제를 풀었어요.","Tôi làm bài tập luyện để ôn lại nội dung đã học hôm nay."],
    "과제": ["이번 주 금요일까지 과제를 제출해야 해요.","Tôi phải nộp bài tập trước hoặc vào thứ Sáu tuần này."],
    "연구": ["그 교수님은 한국어를 배우는 외국인들의 학습 방법을 연구해요.","Vị giáo sư ấy nghiên cứu phương pháp học tiếng Hàn của người nước ngoài."],
    "실험": ["과학 시간에 물의 온도에 따른 변화를 알아보는 실험을 했어요.","Trong giờ khoa học, chúng tôi làm thí nghiệm tìm hiểu sự thay đổi của nước theo nhiệt độ."],
    "관찰": ["아이들은 화분에 심은 씨앗이 자라는 모습을 관찰했어요.","Các em nhỏ quan sát quá trình hạt giống gieo trong chậu nảy mầm và phát triển."],
    "토론": ["수업 시간에 환경 보호를 주제로 토론을 했어요.","Trong giờ học, chúng tôi thảo luận về chủ đề bảo vệ môi trường."],
    "작품": ["미술관에서 제가 좋아하는 화가의 작품을 봤어요.","Tại bảo tàng mỹ thuật, tôi đã xem tác phẩm của họa sĩ mình yêu thích."],
    "전시회": ["주말에 친구와 사진 전시회에 다녀왔어요.","Cuối tuần tôi cùng bạn đi xem triển lãm ảnh."],
    "공연": ["공연이 시작되기 전에 휴대폰을 무음으로 바꿨어요.","Tôi chuyển điện thoại sang chế độ im lặng trước khi buổi biểu diễn bắt đầu."],
    "무대": ["가수가 무대에 올라오자 사람들이 박수를 쳤어요.","Khi ca sĩ bước lên sân khấu, mọi người vỗ tay."],
    "관객": ["영화가 끝나고 관객들이 하나둘 극장을 나갔어요.","Sau khi phim kết thúc, khán giả lần lượt rời rạp."],
    "연주": ["동생의 피아노 연주를 듣고 감동했어요.","Tôi rất xúc động khi nghe em mình chơi đàn piano."],
    "악기": ["어렸을 때부터 여러 가지 악기를 배우고 싶었어요.","Từ nhỏ tôi đã muốn học chơi nhiều loại nhạc cụ."],
    "노트북": ["카페에 노트북을 가져가서 과제를 했어요.","Tôi mang máy tính xách tay đến quán cà phê để làm bài tập."],
    "데스크톱": ["집에서는 큰 화면을 사용할 수 있는 데스크톱으로 작업해요.","Ở nhà tôi làm việc bằng máy tính để bàn có thể dùng màn hình lớn."],
    "모니터": ["모니터가 너무 밝아서 밝기를 조금 낮췄어요.","Màn hình quá sáng nên tôi đã giảm độ sáng một chút."],
    "마우스": ["무선 마우스의 배터리가 다 된 것 같아요.","Có vẻ chuột không dây đã hết pin."],
    "프린터": ["프린터에 종이가 없어서 문서를 출력하지 못했어요.","Máy in hết giấy nên tôi không in được tài liệu."],
    "복사기": ["회의 자료를 열 부 준비하려고 복사기를 사용했어요.","Tôi dùng máy photocopy để chuẩn bị mười bản tài liệu cho cuộc họp."],
    "스캐너": ["종이로 된 계약서를 스캐너로 읽어 파일로 저장했어요.","Tôi dùng máy quét để số hóa bản hợp đồng giấy rồi lưu thành tệp."],
    "파일": ["중요한 파일을 실수로 삭제하지 않도록 조심하세요.","Hãy cẩn thận để không vô tình xóa những tệp quan trọng."],
    "폴더": ["여행 사진을 날짜별로 폴더에 정리했어요.","Tôi sắp xếp ảnh du lịch vào các thư mục theo ngày."],
    "첨부파일": ["이메일을 보내기 전에 첨부파일이 맞는지 확인했어요.","Trước khi gửi email, tôi kiểm tra xem tệp đính kèm có đúng không."],
    // Batch 06: digital services and community life.
    "계정": ["새 휴대폰에서 기존 계정으로 로그인했어요.","Tôi đã đăng nhập bằng tài khoản cũ trên điện thoại mới."],
    "사용자명": ["로그인 화면에 사용자명과 비밀번호를 입력하세요.","Hãy nhập tên người dùng và mật khẩu trên màn hình đăng nhập."],
    "인증": ["본인 인증을 위해 문자로 받은 번호를 입력했어요.","Tôi nhập mã nhận được qua tin nhắn để xác thực danh tính."],
    "알림": ["수업 중에는 휴대폰 알림을 꺼 두는 편이에요.","Trong giờ học, tôi thường tắt thông báo trên điện thoại."],
    "앱": ["버스 도착 시간을 알려 주는 앱을 설치했어요.","Tôi đã cài ứng dụng thông báo giờ xe buýt đến."],
    "소프트웨어": ["사진을 편집할 수 있는 무료 소프트웨어를 찾고 있어요.","Tôi đang tìm phần mềm miễn phí để chỉnh sửa ảnh."],
    "업데이트": ["업데이트가 끝나면 컴퓨터를 다시 시작해 주세요.","Vui lòng khởi động lại máy tính sau khi cập nhật xong."],
    "다운로드": ["인터넷이 느려서 파일을 다운로드하는 데 오래 걸렸어요.","Mạng chậm nên tôi mất nhiều thời gian để tải tệp xuống."],
    "업로드": ["여행 사진을 가족과 공유하려고 업로드했어요.","Tôi đã tải ảnh du lịch lên để chia sẻ với gia đình."],
    "연결": ["블루투스 연결이 끊겨서 이어폰에서 소리가 나지 않아요.","Kết nối Bluetooth bị ngắt nên tai nghe không phát ra âm thanh."],
    "와이파이": ["이 카페에서는 와이파이를 무료로 사용할 수 있어요.","Ở quán cà phê này, bạn có thể sử dụng Wi-Fi miễn phí."],
    "데이터": ["휴대폰을 바꾸기 전에 중요한 데이터를 백업했어요.","Tôi đã sao lưu dữ liệu quan trọng trước khi đổi điện thoại."],
    "저장공간": ["사진이 너무 많아서 휴대폰의 저장공간이 부족해요.","Điện thoại có quá nhiều ảnh nên không đủ dung lượng lưu trữ."],
    "검색어": ["원하는 정보가 나오지 않으면 검색어를 바꿔 보세요.","Nếu không tìm được thông tin mong muốn, hãy thử đổi từ khóa tìm kiếm."],
    "웹사이트": ["자세한 신청 방법은 학교 웹사이트에서 확인할 수 있어요.","Bạn có thể xem cách đăng ký chi tiết trên trang web của trường."],
    "댓글": ["친구가 올린 사진에 축하 댓글을 남겼어요.","Tôi để lại bình luận chúc mừng dưới bức ảnh bạn mình đăng."],
    "게시물": ["이 게시물은 친구들에게만 공개하고 싶어요.","Tôi chỉ muốn cho bạn bè xem bài đăng này."],
    "구독": ["한국어를 배우려고 교육 채널을 구독했어요.","Tôi đã đăng ký theo dõi một kênh giáo dục để học tiếng Hàn."],
    "방송": ["오늘 저녁에 축구 경기 생방송을 볼 거예요.","Tối nay tôi sẽ xem chương trình truyền hình trực tiếp trận bóng đá."],
    "영상": ["이 영상에는 한국어 자막이 있어요.","Video này có phụ đề tiếng Hàn."],
    "주민": ["아파트 주민들이 함께 주변을 청소했어요.","Các cư dân chung cư đã cùng nhau dọn dẹp khu vực xung quanh."],
    "이웃": ["옆집에 새로 이사 온 이웃에게 인사를 했어요.","Tôi đã chào người hàng xóm mới chuyển đến nhà bên cạnh."],
    "시민": ["많은 시민이 주말에 시내 공원을 찾았어요.","Nhiều người dân đến công viên trong thành phố vào cuối tuần."],
    "지역": ["이 지역은 대중교통이 편리하고 식당도 많아요.","Khu vực này có giao thông công cộng thuận tiện và nhiều nhà hàng."],
    "동네": ["퇴근하고 동네를 한 바퀴 산책했어요.","Sau khi tan làm, tôi đi dạo một vòng quanh khu phố."],
    "행정": ["외국인에게 필요한 행정 절차를 안내해 주는 곳이 있어요.","Có nơi hướng dẫn các thủ tục hành chính cần thiết cho người nước ngoài."],
    "민원": ["밤마다 소음이 심해서 구청에 민원을 넣었어요.","Vì tiếng ồn lớn mỗi đêm nên tôi đã gửi phản ánh đến văn phòng quận."],
    "구청": ["여권을 신청하러 가까운 구청에 갔어요.","Tôi đến văn phòng quận gần nhà để xin cấp hộ chiếu."],
    "시청": ["시청 앞 광장에서 지역 축제가 열렸어요.","Lễ hội địa phương được tổ chức tại quảng trường trước tòa thị chính."],
    "주민센터": ["이사한 뒤 전입신고를 하러 주민센터에 갔어요.","Sau khi chuyển nhà, tôi đến trung tâm hành chính phường để khai báo nơi ở mới."],
    "복지": ["이 기관은 노인 복지 프로그램을 운영하고 있어요.","Cơ quan này đang triển khai chương trình phúc lợi dành cho người cao tuổi."],
    "지원금": ["지원금을 신청하려면 어떤 서류가 필요한지 알아봤어요.","Tôi tìm hiểu xem cần những giấy tờ gì để xin tiền trợ cấp."],
    "보험": ["병원에 가기 전에 보험 적용 여부를 확인했어요.","Trước khi đến bệnh viện, tôi kiểm tra xem bảo hiểm có chi trả hay không."],
    "세금": ["물건을 살 때 가격에 세금이 포함되어 있는지 확인하세요.","Khi mua hàng, hãy kiểm tra xem giá đã bao gồm thuế chưa."],
    "법률": ["계약 문제로 전문가에게 법률 상담을 받았어요.","Tôi đã được chuyên gia tư vấn pháp luật về vấn đề hợp đồng."],
    "규칙": ["도서관에서는 조용히 해야 한다는 규칙이 있어요.","Thư viện có quy định phải giữ yên lặng."],
    "안전": ["공사장에서는 안전을 위해 헬멧을 써야 해요.","Ở công trường, phải đội mũ bảo hộ để đảm bảo an toàn."],
    "위험": ["비가 많이 오는 날에는 미끄러질 위험이 있어요.","Vào những ngày mưa lớn, có nguy cơ bị trượt ngã."],
    "사고": ["앞에서 교통사고가 나서 버스가 늦게 도착했어요.","Vì có tai nạn giao thông ở phía trước nên xe buýt đến muộn."],
    "신고": ["길에서 지갑을 주워 경찰에 신고했어요.","Tôi nhặt được ví trên đường và trình báo với cảnh sát."],
    "구조": ["구조 대원들이 물에 빠진 사람을 구했어요.","Các nhân viên cứu hộ đã cứu người bị rơi xuống nước."],
    "대피": ["화재 경보가 울리자 사람들이 건물 밖으로 대피했어요.","Khi chuông báo cháy vang lên, mọi người sơ tán ra ngoài tòa nhà."],
    "소방": ["학교에서 소방 안전 교육을 받았어요.","Tôi đã được học về an toàn phòng cháy chữa cháy tại trường."],
    "접수": ["병원에 도착하면 먼저 접수를 하세요.","Khi đến bệnh viện, hãy đăng ký khám trước."],
    "안내": ["직원이 처음 방문한 손님에게 이용 방법을 안내했어요.","Nhân viên hướng dẫn cách sử dụng dịch vụ cho khách lần đầu đến."],
    "문의": ["예약을 변경할 수 있는지 호텔에 문의했어요.","Tôi hỏi khách sạn xem có thể đổi lịch đặt phòng không."],
    "운영": ["이 수영장은 주말에도 정상적으로 운영돼요.","Hồ bơi này vẫn hoạt động bình thường vào cuối tuần."],
    "영업시간": ["가게에 가기 전에 영업시간을 확인했어요.","Tôi kiểm tra giờ mở cửa trước khi đến cửa hàng."],
    "시설": ["이 공원에는 어린이들이 놀 수 있는 시설이 잘 갖춰져 있어요.","Công viên này có đầy đủ cơ sở vui chơi cho trẻ em."],
    "분실물": ["지하철에서 가방을 잃어버려 분실물 센터에 연락했어요.","Tôi làm mất túi trên tàu điện ngầm nên đã liên hệ với trung tâm đồ thất lạc."]
  };
  const exampleTemplates = [
    [
      ["회의 자료를 검토하다가 '{word}' 관련 기준을 표시해 팀원들과 공유했어요.", "Khi xem lại tài liệu họp, tôi đánh dấu tiêu chí liên quan đến '{meaning}' rồi chia sẻ với cả nhóm."],
      ["새 업무를 맡기 전에 '{word}'와 관련된 절차를 동료와 함께 확인했어요.", "Trước khi nhận nhiệm vụ mới, tôi cùng đồng nghiệp kiểm tra thủ tục liên quan đến '{meaning}'."],
      ["마감일이 다가와 '{word}'의 변경 사항을 확인하고 필요한 자료를 다시 정리했어요.", "Hạn chót đang đến gần nên tôi kiểm tra thay đổi về '{meaning}' và sắp xếp lại tài liệu cần thiết."]
    ],
    [
      ["재료를 손질한 뒤 '{word}'{objectParticle} 넣고 불을 약하게 줄였어요.", "Sau khi sơ chế nguyên liệu, tôi cho '{meaning}' vào rồi hạ lửa nhỏ."],
      ["요리 순서를 확인하려고 조리대 위에 '{word}'{objectParticle} 꺼내 놓았어요.", "Để kiểm tra thứ tự nấu, tôi lấy '{meaning}' ra và đặt lên bàn bếp."],
      ["새 조리법을 따라 하면서 '{word}'의 양을 조금씩 조절했어요.", "Khi làm theo công thức mới, tôi điều chỉnh lượng '{meaning}' từng chút một."]
    ],
    [
      ["청소를 마친 뒤 '{word}'{objectParticle} 원래 자리에 정리하고 주변도 닦았어요.", "Sau khi dọn dẹp xong, tôi cất '{meaning}' về chỗ cũ rồi lau cả khu vực xung quanh."],
      ["오래 사용한 '{word}'의 상태를 살펴보고 수리가 필요한지 확인했어요.", "Tôi kiểm tra tình trạng của '{meaning}' đã dùng lâu và xem có cần sửa chữa không."],
      ["이사 전날 필요한 물건을 목록과 대조하며 '{word}'{objectParticle} 빠뜨리지 않았는지 확인했어요.", "Ngày trước khi chuyển nhà, tôi đối chiếu đồ cần thiết với danh sách để chắc rằng không bỏ sót '{meaning}'."]
    ],
    [
      ["출발하기 전 예약 내역에서 '{word}' 정보를 다시 확인하고 일정표에 적었어요.", "Trước khi khởi hành, tôi kiểm tra lại thông tin về '{meaning}' trong đặt chỗ rồi ghi vào lịch trình."],
      ["여행 동선을 짜면서 '{word}'{objectParticle} 미리 포함해 이동 시간을 계산했어요.", "Khi lên lộ trình chuyến đi, tôi đưa '{meaning}' vào trước và tính thời gian di chuyển."],
      ["낯선 곳에 도착한 뒤 '{word}' 관련 안내를 확인하고 다음 목적지로 이동했어요.", "Sau khi đến nơi xa lạ, tôi xem hướng dẫn liên quan đến '{meaning}' rồi đi đến điểm tiếp theo."]
    ],
    [
      ["자연 다큐멘터리를 보며 '{word}'의 생태계 속 역할과 특징을 알게 됐어요.", "Khi xem phim tài liệu thiên nhiên, tôi hiểu được vai trò và đặc điểm của '{meaning}' trong hệ sinh thái."],
      ["수업에서 '{word}'의 특징을 배운 뒤 주변에서 비슷한 사례를 찾아봤어요.", "Sau khi học đặc điểm của '{meaning}' trong lớp, tôi tìm những trường hợp tương tự xung quanh."],
      ["산책로에서 '{word}'의 변화를 관찰하고 날씨와 어떤 관계가 있는지 기록했어요.", "Trên đường đi dạo, tôi quan sát thay đổi của '{meaning}' và ghi lại mối liên hệ với thời tiết."]
    ],
    [
      ["진료를 받으며 '{word}' 증상이 언제부터 나타났는지 의사에게 자세히 설명했어요.", "Trong buổi khám, tôi giải thích chi tiết với bác sĩ triệu chứng '{meaning}' bắt đầu từ khi nào."],
      ["건강 기록을 남기려고 매일 '{word}' 상태와 달라진 점을 함께 적고 있어요.", "Để lưu hồ sơ sức khỏe, mỗi ngày tôi ghi lại tình trạng '{meaning}' cùng những thay đổi."],
      ["병원에서 '{word}' 관련 설명을 들은 뒤 복용 방법과 주의사항을 메모했어요.", "Sau khi nghe giải thích về '{meaning}' ở bệnh viện, tôi ghi lại cách dùng và những điều cần lưu ý."]
    ],
    [
      ["친구와 속마음을 나누면서 '{word}'{objectParticle} 느끼게 된 이유도 차분히 설명했어요.", "Khi tâm sự với bạn, tôi cũng bình tĩnh giải thích lý do khiến mình cảm thấy '{meaning}'."],
      ["그 일을 겪고 나서 '{word}'의 중요성을 깨달았어요.", "Chỉ sau khi trải qua chuyện đó, tôi mới nhận ra tầm quan trọng của '{meaning}'."],
      ["서로 다른 경험을 떠올리며 '{word}'에 관한 생각을 구체적인 예와 함께 나눴어요.", "Nhớ lại những trải nghiệm khác nhau, chúng tôi chia sẻ suy nghĩ về '{meaning}' cùng các ví dụ cụ thể."]
    ],
    [
      ["수업이 끝난 뒤 노트를 다시 읽으며 '{word}'의 핵심 내용을 정리했어요.", "Sau giờ học, tôi đọc lại ghi chép và hệ thống nội dung chính về '{meaning}'."],
      ["과제에 쓸 근거를 찾으려고 도서관에서 '{word}' 관련 자료를 여러 권 비교했어요.", "Để tìm luận cứ cho bài tập, tôi so sánh nhiều tài liệu về '{meaning}' ở thư viện."],
      ["선생님께 '{word}'{objectParticle} 다른 개념과 비교하는 방법을 질문했어요.", "Tôi hỏi giáo viên cách so sánh '{meaning}' với khái niệm khác."]
    ],
    [
      ["파일을 보내기 전에 설정 화면에서 '{word}'{objectParticle} 확인하고 필요한 항목을 바꿨어요.", "Trước khi gửi tệp, tôi kiểm tra '{meaning}' trong phần cài đặt và thay đổi mục cần thiết."],
      ["필요한 정보를 찾으려고 '{word}' 기능을 이용해 결과를 조건별로 좁혔어요.", "Để tìm thông tin cần thiết, tôi dùng chức năng '{meaning}' và lọc kết quả theo điều kiện."],
      ["새 기기를 연결한 뒤 '{word}'{objectParticle} 시험해 보고 오류가 없는지 살펴봤어요.", "Sau khi kết nối thiết bị mới, tôi thử '{meaning}' và kiểm tra xem có lỗi không."]
    ],
    [
      ["주민센터를 방문해 '{word}' 관련 안내를 받고 준비해야 할 서류를 확인했어요.", "Tôi đến trung tâm hành chính, nhận hướng dẫn về '{meaning}' và kiểm tra giấy tờ cần chuẩn bị."],
      ["신청을 마치기 전에 담당자에게 '{word}' 절차와 예상 처리 기간을 물어봤어요.", "Trước khi hoàn tất đăng ký, tôi hỏi nhân viên phụ trách về thủ tục '{meaning}' và thời gian xử lý dự kiến."],
      ["지역 주민들이 놓치지 않도록 '{word}' 정보를 게시판과 온라인에 함께 공지했어요.", "Để người dân trong khu vực không bỏ lỡ, tôi đăng thông tin về '{meaning}' cả trên bảng tin lẫn trực tuyến."]
    ]
  ];
  const existing = Array.isArray(window.KOREAN_WORDS) ? window.KOREAN_WORDS : [];
  const normalize = function (value) { return value.normalize("NFC").replace(/\s+/g, "").toLowerCase(); };
  const existingWords = new Set(existing.map(function (item) { return normalize(item.word); }));

  if (rows.length !== 300 || groups.some(function (group) { return group.split("\n").length !== 30; })) {
    throw new Error("Expected 300 new Korean vocabulary entries in 10 groups of 30.");
  }

  const additions = rows.map(function (row, index) {
    const parts = row.split("|");
    if (parts.length !== 3 || parts.some(function (part) { return !part.trim(); })) {
      throw new Error("Invalid Korean vocabulary row: " + row);
    }
    const word = parts[0].trim();
    const ipa = parts[1].trim();
    const meaning = parts[2].trim();
    const normalizedWord = normalize(word);
    if (existingWords.has(normalizedWord)) throw new Error("Duplicate Korean vocabulary word: " + word);
    existingWords.add(normalizedWord);
    const entry = rowEntries[index];
    const template = exampleTemplates[entry.groupIndex][entry.rowIndex % 3];
    const curatedExample = curatedExamples[word];
    const finalSyllable = word.charCodeAt(word.length - 1);
    const hasFinalConsonant = finalSyllable >= 0xac00 && finalSyllable <= 0xd7a3 && (finalSyllable - 0xac00) % 28 !== 0;
    const objectParticle = hasFinalConsonant ? "을" : "를";
    return {
      level: "기초",
      word: word,
      ipa: ipa,
      meaning: meaning,
      example: curatedExample ? curatedExample[0] : template[0].replace(/\{word\}/g, word).replace(/\{objectParticle\}/g, objectParticle),
      exampleKo: curatedExample ? curatedExample[1] : template[1].replace(/\{meaning\}/g, meaning),
      exampleReviewed: Boolean(curatedExample)
    };
  });

  if (additions.filter(function (item) { return item.exampleReviewed; }).length !== Object.keys(curatedExamples).length ||
      Object.values(curatedExamples).some(function (pair) { return !Array.isArray(pair) || pair.length !== 2 || pair.some(function (value) { return typeof value !== "string" || !value.trim(); }); })) {
    throw new Error("Invalid individually reviewed Korean vocabulary examples.");
  }

  if (new Set(additions.map(function (item) { return item.example; })).size !== 300 ||
      additions.some(function (item) { return /[가-힣]/.test(item.meaning) || /[가-힣]/.test(item.exampleKo); })) {
    throw new Error("Korean vocabulary examples must be unique and Vietnamese translations must not contain Korean text.");
  }

  window.KOREAN_WORDS = existing.concat(additions);
}());
