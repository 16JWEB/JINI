(function () {
  "use strict";

  const categories = {
    housing: `관리비 고지서를 어디에서 확인할 수 있나요?|Tôi có thể xem hóa đơn phí quản lý ở đâu?
계약 갱신 조건을 미리 알려 주세요.|Vui lòng báo trước cho tôi điều kiện gia hạn hợp đồng.
보증금 반환 일정이 어떻게 되나요?|Lịch hoàn trả tiền đặt cọc thế nào?
수도 요금이 평소보다 많이 나왔어요.|Tiền nước tháng này cao hơn bình thường.
난방이 작동하지 않아 점검을 부탁드려요.|Hệ thống sưởi không hoạt động, mong anh chị kiểm tra giúp.
세탁기에서 이상한 소리가 나요.|Máy giặt phát ra tiếng lạ.
벽에 작은 누수 자국이 보여요.|Tôi thấy một vết thấm nước nhỏ trên tường.
오늘은 집에 사람이 없으니 내일 와 주세요.|Hôm nay không có ai ở nhà, vui lòng đến vào ngày mai.
수리 전에 예상 비용을 알려 주세요.|Vui lòng báo chi phí dự kiến trước khi sửa.
현관 열쇠를 하나 더 만들고 싶어요.|Tôi muốn làm thêm một chìa khóa cửa ra vào.
관리비에 수도 요금도 포함돼 있나요?|Phí quản lý đã bao gồm tiền nước chưa?
이사 날짜를 다음 주로 조정할 수 있을까요?|Có thể đổi ngày chuyển nhà sang tuần sau không?
엘리베이터 사용 시간을 확인하고 싶어요.|Tôi muốn kiểm tra giờ sử dụng thang máy.
재활용품을 버리는 장소를 알려 주세요.|Vui lòng cho biết nơi bỏ đồ tái chế.
택배를 경비실에 맡겨 주실 수 있나요?|Có thể gửi bưu kiện ở phòng bảo vệ giúp tôi không?
주차 등록을 갱신해야 해요.|Tôi cần gia hạn đăng ký đỗ xe.
이웃에게 소음이 들리는지 확인해 볼게요.|Tôi sẽ hỏi hàng xóm xem họ có nghe thấy tiếng ồn không.
계약서 사본을 이메일로 보내 주세요.|Vui lòng gửi bản sao hợp đồng qua email.
보일러 온도를 조금 낮춰도 될까요?|Tôi hạ nhiệt độ lò sưởi xuống một chút được không?
방문 수리 시간을 오후로 바꿀 수 있나요?|Có thể đổi lịch thợ đến sửa sang buổi chiều không?
창문 잠금장치가 느슨해졌어요.|Chốt khóa cửa sổ bị lỏng rồi.
가스 점검 날짜를 예약하고 싶어요.|Tôi muốn đặt lịch kiểm tra gas.
공동 공간에 개인 물건을 두면 안 돼요.|Không được để đồ cá nhân ở khu vực chung.
현관문이 닫혔는지 확인해 주세요.|Vui lòng xác nhận cửa chính đã đóng chưa.
수도를 잠갔는데도 물이 계속 나와요.|Tôi đã khóa vòi mà nước vẫn chảy.
이 방은 햇빛이 잘 들어오나요?|Phòng này có đón nhiều ánh nắng không?
장기 주차 요금이 따로 있나요?|Phí đỗ xe dài hạn có tính riêng không?
보증 기간이 언제까지인지 확인해 주세요.|Vui lòng kiểm tra thời hạn bảo hành đến ngày nào.
수리 기사님이 도착하면 전화해 주세요.|Hãy gọi cho tôi khi thợ sửa đến.
입주 점검표를 함께 확인하고 싶어요.|Tôi muốn cùng kiểm tra danh sách kiểm tra khi nhận nhà.`,
    finance: `카드 결제 한도를 올리고 싶어요.|Tôi muốn tăng hạn mức thanh toán thẻ.
이번 달 자동 이체가 정상 처리됐나요?|Khoản chuyển tiền tự động tháng này đã được xử lý bình thường chưa?
해외 송금 수수료가 얼마인지 알려 주세요.|Vui lòng cho tôi biết phí chuyển tiền quốc tế là bao nhiêu.
계좌 거래 내역을 최근 석 달분으로 출력해 주세요.|Vui lòng in sao kê tài khoản của ba tháng gần đây.
체크카드가 승인되지 않았어요.|Thẻ ghi nợ của tôi không được chấp nhận.
잔액 증명서를 발급받고 싶어요.|Tôi muốn xin cấp giấy xác nhận số dư.
대출 금리를 고정형으로 바꿀 수 있나요?|Tôi có thể đổi lãi suất khoản vay sang loại cố định không?
이자 납부일을 다음 주로 미룰 수 있을까요?|Tôi có thể lùi ngày trả lãi sang tuần sau không?
예금 만기일에 자동으로 재예치되나요?|Đến ngày đáo hạn, tiền gửi có tự động được tái tục không?
이 거래를 취소하고 싶어요.|Tôi muốn hủy giao dịch này.
비밀번호를 세 번 잘못 입력했어요.|Tôi đã nhập sai mật khẩu ba lần.
새 계좌에 급여를 입금해 주세요.|Vui lòng chuyển lương vào tài khoản mới.
카드 분실 신고를 접수해 주세요.|Vui lòng tiếp nhận báo cáo mất thẻ.
해외에서 카드 사용이 가능한지 확인해 주세요.|Vui lòng kiểm tra xem tôi có thể dùng thẻ ở nước ngoài không.
현금 인출 수수료가 붙나요?|Có tính phí rút tiền mặt không?
세금 납부 기한을 연장할 수 있나요?|Tôi có thể gia hạn thời hạn nộp thuế không?
영수증을 전자 문서로 보내 주세요.|Vui lòng gửi hóa đơn dưới dạng tài liệu điện tử.
환율이 바뀌면 알려 주세요.|Vui lòng báo cho tôi khi tỷ giá thay đổi.
자동 납부 계좌를 새 계좌로 옮겨야 해요.|Tôi cần chuyển tài khoản thanh toán tự động sang tài khoản mới.
이체가 완료되면 문자로 알려 주세요.|Khi giao dịch chuyển khoản hoàn tất, vui lòng báo cho tôi qua tin nhắn.
월별 지출 내역을 확인하고 싶어요.|Tôi muốn xem các khoản chi tiêu theo tháng.
동전으로 바꿀 수 있는 기계가 있나요?|Có máy nào đổi tiền thành tiền xu không?
공과금 납부가 두 번 처리된 것 같아요.|Có vẻ hóa đơn tiện ích đã bị thanh toán hai lần.
저축 목표액을 매달 자동으로 이체하고 싶어요.|Tôi muốn tự động chuyển tiền tiết kiệm mục tiêu mỗi tháng.
신분증을 꼭 가져와야 하나요?|Tôi nhất thiết phải mang theo giấy tờ tùy thân không?
송금받을 사람의 이름을 다시 확인해 주세요.|Vui lòng kiểm tra lại tên người nhận tiền.
청구 금액에 이의가 있어요.|Tôi muốn khiếu nại số tiền bị tính.
수수료가 없는 계좌가 있나요?|Có tài khoản nào không mất phí không?
이 상품은 중도 해지해도 되나요?|Tôi có thể hủy sản phẩm này trước hạn không?
금융 상담을 예약하고 싶어요.|Tôi muốn đặt lịch tư vấn tài chính.`,
    travel: `조용한 쪽 객실로 배정해 주실 수 있나요?|Có thể xếp cho tôi phòng ở phía yên tĩnh không?
체크인 전에 짐을 맡길 수 있나요?|Tôi có thể gửi hành lý trước khi nhận phòng không?
늦은 체크아웃이 가능한지 확인해 주세요.|Vui lòng kiểm tra xem tôi có thể trả phòng muộn không.
조식은 몇 시부터 제공되나요?|Bữa sáng được phục vụ từ mấy giờ?
오늘은 객실 청소를 건너뛰어 주세요.|Hôm nay vui lòng không dọn phòng.
방에 여분의 베개를 가져다주실래요?|Bạn có thể mang thêm gối đến phòng giúp tôi không?
방 열쇠가 작동하지 않아요.|Chìa khóa phòng không hoạt động.
예약자 이름을 바꾸고 싶어요.|Tôi muốn đổi tên người đặt phòng.
예약 확인서를 다시 보내 주세요.|Vui lòng gửi lại xác nhận đặt chỗ.
전망이 좋은 방으로 바꿀 수 있나요?|Tôi có thể đổi sang phòng có tầm nhìn đẹp không?
호텔까지 셔틀버스가 운행하나요?|Có xe buýt đưa đón đến khách sạn không?
공항에서 호텔까지 무료 픽업이 있나요?|Có dịch vụ đón miễn phí từ sân bay đến khách sạn không?
항공편이 지연되어 도착이 늦을 것 같아요.|Chuyến bay bị hoãn nên có lẽ tôi sẽ đến muộn.
기내 반입 가방 크기를 확인해 주세요.|Vui lòng kiểm tra kích thước túi được mang lên máy bay.
좌석을 통로 쪽으로 바꿀 수 있나요?|Tôi có thể đổi sang ghế cạnh lối đi không?
특별식 요청이 예약에 반영됐나요?|Yêu cầu suất ăn đặc biệt đã được ghi nhận trong đặt chỗ chưa?
탑승 시작 시간이 언제예요?|Mấy giờ bắt đầu lên máy bay?
환승할 때 보안 검색을 다시 받아야 하나요?|Khi nối chuyến, tôi có phải kiểm tra an ninh lại không?
면세품을 찾는 곳이 어디인가요?|Tôi nhận hàng miễn thuế ở đâu?
여행 일정표를 인쇄해 주실 수 있나요?|Bạn có thể in lịch trình chuyến đi giúp tôi không?
예약 취소 수수료가 얼마예요?|Phí hủy đặt chỗ là bao nhiêu?
날씨 때문에 투어가 취소됐나요?|Chuyến tham quan bị hủy vì thời tiết phải không?
체크인하려면 여권이 필요해요?|Tôi có cần hộ chiếu để nhận phòng không?
이 짐은 깨지기 쉬우니 조심해 주세요.|Hành lý này dễ vỡ, vui lòng cẩn thận.
수하물이 나오지 않았어요.|Hành lý của tôi không xuất hiện.
여행용 어댑터를 빌릴 수 있나요?|Tôi có thể mượn bộ chuyển đổi du lịch không?
이 근처에 환전소가 있나요?|Gần đây có quầy đổi tiền không?
관광지 입장료가 포함돼 있나요?|Phí vào cửa điểm tham quan đã bao gồm chưa?
객실에 금고가 있나요?|Trong phòng có két sắt không?
체크아웃 후에도 짐을 보관해 주시나요?|Sau khi trả phòng, khách sạn vẫn giữ hành lý cho tôi chứ?`,
    childcare: `아이 하원 시간이 바뀌었어요.|Giờ đón con tan học đã thay đổi.
오늘은 할머니가 아이를 데리러 갈 거예요.|Hôm nay bà sẽ đi đón bé.
알림장을 확인하고 서명했어요.|Tôi đã xem và ký vào sổ thông báo.
준비물을 내일까지 보내 주세요.|Vui lòng gửi đồ dùng cần chuẩn bị trước ngày mai.
아이가 우유 알레르기가 있어요.|Con tôi bị dị ứng sữa.
낮잠 이불은 매주 금요일에 가져가요.|Tôi mang chăn ngủ trưa về vào thứ Sáu hằng tuần.
열이 있어서 오늘은 어린이집에 못 가요.|Bé bị sốt nên hôm nay không thể đến nhà trẻ.
아이에게 약을 먹인 시간을 적어 두었어요.|Tôi đã ghi lại giờ cho bé uống thuốc.
부모 상담 시간을 예약하고 싶어요.|Tôi muốn đặt lịch tư vấn phụ huynh.
수업이 끝난 뒤 돌봄 교실에 있나요?|Sau giờ học, bé có ở phòng trông trẻ không?
아이 신발이 바뀐 것 같아요.|Có vẻ giày của bé bị đổi nhầm.
새 학기 준비물 목록을 받을 수 있나요?|Tôi có thể nhận danh sách đồ dùng cho học kỳ mới không?
이 음식은 너무 매워서 아이가 못 먹어요.|Món này cay quá nên bé không ăn được.
아이가 혼자 옷을 입도록 기다려 주세요.|Vui lòng chờ để bé tự mặc quần áo.
오늘은 조금 일찍 데리러 갈게요.|Hôm nay tôi sẽ đến đón bé sớm hơn một chút.
아이가 친구와 다퉜다고 들었어요.|Tôi nghe nói bé đã cãi nhau với bạn.
숙제를 다 했는지 같이 확인해 주세요.|Vui lòng cùng kiểm tra xem bé đã làm xong bài tập chưa.
방과 후에 피아노 학원에 가요.|Sau giờ học, bé đi học piano.
아이가 열이 나면 바로 전화해 주세요.|Nếu bé bị sốt, vui lòng gọi cho tôi ngay.
사진 촬영 동의서를 제출할게요.|Tôi sẽ nộp giấy đồng ý chụp ảnh.
이번 주 소풍 장소가 어디예요?|Địa điểm dã ngoại tuần này ở đâu?
도시락을 냉장고에 넣어 주세요.|Vui lòng để hộp cơm vào tủ lạnh.
아이에게 여벌 옷을 한 벌 더 챙겨 주세요.|Vui lòng chuẩn bị thêm một bộ quần áo dự phòng cho bé.
아이가 잠들 때까지 책을 읽어 줬어요.|Tôi đọc sách cho bé nghe đến khi bé ngủ.
아이 돌봄 서비스를 알아보고 있어요.|Tôi đang tìm hiểu dịch vụ trông trẻ.
예방접종 확인서를 가져왔어요.|Tôi đã mang giấy xác nhận tiêm chủng.
새 담임 선생님과 인사했어요.|Tôi đã chào hỏi giáo viên chủ nhiệm mới.
아이가 스스로 정리하도록 격려했어요.|Tôi khuyến khích bé tự dọn dẹp.
가족 행사 때문에 하루 결석할게요.|Bé sẽ nghỉ một ngày vì gia đình có việc.
아이의 알레르기 정보를 다시 전달할게요.|Tôi sẽ thông báo lại thông tin dị ứng của bé.`,
    hobbies: `초보자 강습이 따로 있나요?|Có lớp hướng dẫn riêng cho người mới bắt đầu không?
운동화를 꼭 신어야 해요?|Có nhất thiết phải mang giày thể thao không?
수업 시작 전에 준비 운동을 할게요.|Tôi sẽ khởi động trước khi lớp bắt đầu.
라켓을 하루 동안 빌릴 수 있나요?|Tôi có thể mượn vợt trong một ngày không?
오늘은 무릎이 아파서 쉬고 싶어요.|Hôm nay đầu gối tôi đau nên muốn nghỉ.
다음 경기 일정을 단체방에 올려 주세요.|Vui lòng đăng lịch trận đấu tiếp theo lên nhóm chat.
회원권을 한 달 더 연장할게요.|Tôi sẽ gia hạn thẻ thành viên thêm một tháng.
악기 조율을 부탁드려도 될까요?|Tôi có thể nhờ bạn lên dây nhạc cụ được không?
연습실을 한 시간 예약했어요.|Tôi đã đặt phòng tập trong một giờ.
이 곡의 박자를 천천히 알려 주세요.|Vui lòng hướng dẫn nhịp của bản nhạc này thật chậm.
사진 동아리에서 야외 촬영을 가요.|Câu lạc bộ nhiếp ảnh sẽ đi chụp hình ngoài trời.
뜨개질 도안을 한 장 더 받을 수 있나요?|Tôi có thể nhận thêm một mẫu đan nữa không?
식물에 물을 며칠마다 줘야 하나요?|Mấy ngày thì nên tưới cây một lần?
책 모임에서 다음 달 책을 정했어요.|Câu lạc bộ sách đã chọn sách cho tháng tới.
보드게임 규칙을 먼저 설명해 주세요.|Vui lòng giải thích luật trò chơi trước.
낚시 허가증이 필요한 장소인가요?|Địa điểm này có cần giấy phép câu cá không?
자전거 타이어에 바람이 빠졌어요.|Lốp xe đạp bị xì hơi.
수영장 레인별 이용 시간을 확인하고 싶어요.|Tôi muốn kiểm tra giờ sử dụng từng làn hồ bơi.
경기 결과를 기록해 둘게요.|Tôi sẽ ghi lại kết quả trận đấu.
공연 리허설은 몇 시에 시작해요?|Buổi tổng duyệt bắt đầu lúc mấy giờ?
좌석에서 무대가 잘 보이나요?|Từ chỗ ngồi có nhìn rõ sân khấu không?
단체 사진을 찍기 전에 줄을 맞춰 주세요.|Vui lòng xếp hàng trước khi chụp ảnh tập thể.
장비를 사용한 뒤 제자리에 놓아 주세요.|Vui lòng đặt thiết bị về chỗ cũ sau khi sử dụng.
체험 수업을 한 번 받아 보고 싶어요.|Tôi muốn thử tham gia một buổi học trải nghiệm.
참가 신청 마감이 언제예요?|Hạn đăng ký tham gia là khi nào?
자원봉사자로 행사에 참여할게요.|Tôi sẽ tham gia sự kiện với tư cách tình nguyện viên.
산책로에서는 반려견 목줄을 착용해 주세요.|Vui lòng đeo dây dắt cho chó cưng trên lối đi dạo.
이 운동은 하루에 몇 세트 하면 돼요?|Bài tập này nên thực hiện mấy hiệp mỗi ngày?
물을 마시며 잠깐 쉬었다 갈게요.|Tôi sẽ uống nước và nghỉ một lát rồi đi tiếp.
취미 모임에 처음 참여해도 괜찮나요?|Tôi tham gia nhóm sở thích lần đầu có được không?`,
    emergency: `기상 특보가 발효됐는지 확인해 주세요.|Vui lòng kiểm tra xem cảnh báo thời tiết đã được ban hành chưa.
폭우가 그칠 때까지 건물 안에서 기다리세요.|Hãy đợi trong tòa nhà cho đến khi mưa lớn tạnh.
침수된 도로로 들어가지 마세요.|Đừng đi vào con đường bị ngập.
정전이 되면 손전등을 사용하세요.|Khi mất điện, hãy dùng đèn pin.
가스 냄새가 나면 밸브를 잠그고 밖으로 나가세요.|Nếu ngửi thấy mùi gas, hãy khóa van và ra ngoài.
연기가 보여서 소방서에 신고했어요.|Tôi thấy khói nên đã báo cho sở cứu hỏa.
다친 사람이 있으니 구급차를 불러 주세요.|Có người bị thương, vui lòng gọi xe cứu thương.
안전한 대피 장소가 어디인가요?|Nơi sơ tán an toàn ở đâu?
비상구를 막지 말아 주세요.|Vui lòng đừng chắn lối thoát hiểm.
여진에 대비해 넓은 곳으로 이동하세요.|Hãy di chuyển đến nơi rộng rãi để đề phòng dư chấn.
바람이 강하니 간판 아래에 서 있지 마세요.|Gió mạnh, đừng đứng dưới biển hiệu.
번개가 치면 나무 밑에 있지 마세요.|Nếu có sấm chớp, đừng đứng dưới gốc cây.
도로가 얼어서 차량이 미끄러져요.|Mặt đường đóng băng nên xe cộ bị trượt.
폭설 때문에 버스 운행이 중단됐어요.|Xe buýt đã ngừng chạy vì tuyết rơi dày.
실종된 사람의 인상착의를 알려 드릴게요.|Tôi sẽ cung cấp mô tả nhận dạng người mất tích.
경찰에 분실 신고를 하고 싶어요.|Tôi muốn trình báo cảnh sát về đồ bị mất.
사고 현장에 접근하지 말아 주세요.|Vui lòng đừng đến gần hiện trường tai nạn.
구조대가 도착할 때까지 환자를 움직이지 마세요.|Đừng di chuyển bệnh nhân cho đến khi đội cứu hộ đến.
비상 연락망에 제 번호를 추가해 주세요.|Vui lòng thêm số của tôi vào danh sách liên lạc khẩn cấp.
안전 점검이 끝날 때까지 출입을 제한합니다.|Hạn chế ra vào cho đến khi việc kiểm tra an toàn kết thúc.
지진 알림을 받으면 책상 밑으로 들어가세요.|Khi nhận cảnh báo động đất, hãy chui xuống dưới bàn.
산불 연기가 보이면 반대 방향으로 대피하세요.|Nếu thấy khói cháy rừng, hãy sơ tán theo hướng ngược lại.
도로 통제 구간을 피해 우회하세요.|Hãy đi đường vòng để tránh đoạn đường bị phong tỏa.
응급 처치 방법을 알려 주세요.|Vui lòng hướng dẫn cách sơ cứu.
구급함이 어디 있는지 아세요?|Bạn có biết hộp sơ cứu ở đâu không?
물이 차오르기 전에 높은 곳으로 이동하세요.|Hãy di chuyển lên nơi cao trước khi nước dâng.
아이와 함께 대피소로 가고 있어요.|Tôi đang cùng con đến nơi trú ẩn.
안전 문자를 받으면 내용을 끝까지 확인하세요.|Khi nhận tin nhắn an toàn, hãy đọc hết nội dung.
신고자의 위치를 정확히 말씀해 주세요.|Vui lòng cho biết chính xác vị trí của người báo tin.
피난 경로에 위험물이 있는지 확인해 주세요.|Vui lòng kiểm tra xem có vật nguy hiểm trên lối sơ tán không.`,
    health: `아침 약을 먹었는지 기억이 안 나요.|Tôi không nhớ đã uống thuốc buổi sáng chưa.
식사 전에 혈당을 측정해 주세요.|Vui lòng đo đường huyết trước bữa ăn.
검사 결과를 이메일로 받을 수 있나요?|Tôi có thể nhận kết quả xét nghiệm qua email không?
진료 기록 사본을 발급받고 싶어요.|Tôi muốn xin cấp bản sao hồ sơ khám bệnh.
이 약은 공복에 먹어도 괜찮나요?|Tôi uống thuốc này khi bụng đói có được không?
복용 중인 약 목록을 가져왔어요.|Tôi đã mang theo danh sách thuốc đang dùng.
예약 시간을 삼십 분 늦춰도 될까요?|Tôi có thể lùi giờ hẹn ba mươi phút không?
증상이 시작된 날짜를 알려 주세요.|Vui lòng cho biết ngày các triệu chứng bắt đầu.
통증이 어느 부위에서 가장 심한가요?|Cơn đau nặng nhất ở bộ phận nào?
알레르기 반응이 있으면 즉시 중단하세요.|Nếu có phản ứng dị ứng, hãy dừng ngay lập tức.
오늘은 무리하지 말고 가볍게 걸어요.|Hôm nay đừng cố sức, hãy đi bộ nhẹ nhàng thôi.
운동 후에는 종아리를 천천히 늘려 주세요.|Sau khi tập, hãy từ từ giãn cơ bắp chân.
물리 치료 예약을 변경하고 싶어요.|Tôi muốn đổi lịch vật lý trị liệu.
다음 검사 전에 금식해야 하나요?|Tôi có cần nhịn ăn trước lần kiểm tra tiếp theo không?
혈압을 다시 한번 재 주세요.|Vui lòng đo lại huyết áp một lần nữa.
최근에 잠을 잘 못 자고 있어요.|Gần đây tôi ngủ không ngon.
오른쪽 어깨가 움직일 때 아파요.|Vai phải của tôi đau khi cử động.
처방된 연고를 하루 두 번 바르세요.|Hãy bôi thuốc mỡ được kê hai lần mỗi ngày.
기침이 심해져서 다시 진료받으러 왔어요.|Cơn ho nặng hơn nên tôi quay lại khám.
운동 전후에 물을 충분히 마셔요.|Hãy uống đủ nước trước và sau khi tập.
오늘 몸 상태를 점수로 기록해 볼게요.|Hôm nay tôi sẽ thử chấm điểm tình trạng cơ thể.
식단에서 나트륨을 줄이고 싶어요.|Tôi muốn giảm natri trong chế độ ăn.
검사 전에 액세서리를 빼 주세요.|Vui lòng tháo phụ kiện trước khi kiểm tra.
예방접종 후에는 잠시 대기해 주세요.|Vui lòng chờ một lát sau khi tiêm chủng.
이 증상이 약 부작용일 수 있나요?|Triệu chứng này có thể là tác dụng phụ của thuốc không?
환자 이름과 생년월일을 확인해 주세요.|Vui lòng xác nhận tên và ngày sinh của bệnh nhân.
휴식 시간을 조금 더 늘려도 될까요?|Tôi có thể kéo dài thời gian nghỉ thêm một chút không?
통증이 가라앉을 때까지 찜질해 주세요.|Vui lòng chườm cho đến khi cơn đau dịu xuống.
운동 강도를 한 단계 낮춰 주세요.|Vui lòng giảm cường độ tập xuống một mức.
응급 연락처가 바뀌었어요.|Thông tin liên lạc khẩn cấp đã thay đổi.`,
    digital: `화면 밝기를 조금 낮춰 주세요.|Vui lòng giảm độ sáng màn hình một chút.
앱을 최신 버전으로 업데이트했어요.|Tôi đã cập nhật ứng dụng lên phiên bản mới nhất.
로그인 코드를 다시 보내 주세요.|Vui lòng gửi lại mã đăng nhập.
첨부 파일이 열리지 않아요.|Tệp đính kèm không mở được.
문서를 PDF로 저장해 주실래요?|Bạn có thể lưu tài liệu thành PDF giúp tôi không?
자동 저장 기능을 켜 두세요.|Hãy bật chức năng tự động lưu.
파일 이름에 날짜를 넣어 주세요.|Vui lòng thêm ngày tháng vào tên tệp.
공유 링크에 만료일을 설정했어요.|Tôi đã đặt ngày hết hạn cho liên kết chia sẻ.
비밀번호 재설정 링크가 만료됐어요.|Liên kết đặt lại mật khẩu đã hết hạn.
계정에 다른 기기가 접속했어요.|Một thiết bị khác đã đăng nhập vào tài khoản.
알림을 잠시 무음으로 바꿀게요.|Tôi sẽ tạm chuyển thông báo sang chế độ im lặng.
영상 자막을 켜 주실 수 있나요?|Bạn có thể bật phụ đề video giúp tôi không?
회의 링크가 작동하지 않아요.|Liên kết cuộc họp không hoạt động.
화면을 확대해서 글자를 크게 보여 주세요.|Vui lòng phóng to màn hình để chữ hiển thị lớn hơn.
데이터가 동기화될 때까지 기다려 주세요.|Vui lòng đợi cho đến khi dữ liệu được đồng bộ.
와이파이가 연결됐는데 인터넷이 안 돼요.|Wi-Fi đã kết nối nhưng không có mạng.
저장 공간이 부족하다는 알림이 떠요.|Có thông báo dung lượng lưu trữ không đủ.
이 페이지를 즐겨찾기에 추가해 주세요.|Vui lòng thêm trang này vào mục yêu thích.
사진의 위치 정보는 삭제해 주세요.|Vui lòng xóa thông tin vị trí của ảnh.
마이크 접근을 허용해야 하나요?|Tôi có cần cho phép truy cập micrô không?
음성 메시지를 천천히 다시 들어 볼게요.|Tôi sẽ nghe lại tin nhắn thoại một cách chậm rãi.
삭제한 파일을 복구할 수 있나요?|Tôi có thể khôi phục tệp đã xóa không?
검색 결과를 날짜순으로 정렬해 주세요.|Vui lòng sắp xếp kết quả tìm kiếm theo ngày.
이 게시물에 답글을 남겨도 될까요?|Tôi có thể để lại bình luận trả lời bài đăng này không?
앱 사용 권한을 확인하고 싶어요.|Tôi muốn kiểm tra quyền truy cập của ứng dụng.
QR 코드를 다시 스캔해 주세요.|Vui lòng quét lại mã QR.
백업이 완료되면 알려 주세요.|Vui lòng báo cho tôi khi sao lưu hoàn tất.
화면 공유를 종료해 주세요.|Vui lòng kết thúc chia sẻ màn hình.
통화 중에 소리가 끊겨요.|Âm thanh bị ngắt quãng trong cuộc gọi.
새 기기에서 계정을 로그아웃해야 하나요?|Tôi có cần đăng xuất tài khoản trên thiết bị mới không?`,
    community: `주민등록 주소를 변경하고 싶어요.|Tôi muốn thay đổi địa chỉ đăng ký cư trú.
필요한 서류 목록을 먼저 확인할게요.|Tôi sẽ kiểm tra danh sách giấy tờ cần thiết trước.
번호표를 뽑고 기다리면 되나요?|Tôi lấy số thứ tự rồi chờ là được phải không?
이 신청서는 어느 창구에 제출하나요?|Tôi nộp đơn này ở quầy nào?
운영 시간이 공휴일에도 같나요?|Giờ hoạt động vào ngày lễ có giống ngày thường không?
복지 상담을 예약하고 싶어요.|Tôi muốn đặt lịch tư vấn phúc lợi xã hội.
세금 납부 확인서를 발급해 주세요.|Vui lòng cấp giấy xác nhận đã nộp thuế.
도서관 회원증을 재발급받고 싶어요.|Tôi muốn xin cấp lại thẻ thư viện.
반납 기한을 일주일 연장해 주실래요?|Bạn có thể gia hạn ngày trả thêm một tuần không?
체육관 강좌에 대기 신청을 할 수 있나요?|Tôi có thể đăng ký danh sách chờ lớp ở nhà thi đấu không?
공원에서 자전거를 타도 되나요?|Tôi có được đi xe đạp trong công viên không?
쓰레기 배출 날짜를 다시 알려 주세요.|Vui lòng cho tôi biết lại ngày đổ rác.
대형 폐기물 신고를 온라인으로 할 수 있어요?|Tôi có thể khai báo đồ cồng kềnh cần bỏ qua mạng không?
이 구역에 주차하면 과태료가 부과되나요?|Đỗ xe ở khu vực này có bị phạt không?
도로 공사는 언제 끝나나요?|Khi nào công trình làm đường kết thúc?
분실한 지갑이 접수됐는지 확인해 주세요.|Vui lòng kiểm tra xem chiếc ví bị mất đã được nộp chưa.
민원 처리 결과를 문자로 받고 싶어요.|Tôi muốn nhận kết quả xử lý kiến nghị qua tin nhắn.
통역 지원을 요청할 수 있을까요?|Tôi có thể yêu cầu hỗ trợ phiên dịch không?
장애인 주차 구역은 어디에 있나요?|Khu vực đỗ xe dành cho người khuyết tật ở đâu?
공공시설 예약을 취소하고 싶어요.|Tôi muốn hủy đặt chỗ cơ sở công cộng.
접수 번호를 잊어버렸어요.|Tôi quên mất số tiếp nhận hồ sơ.
담당 부서로 연결해 주세요.|Vui lòng kết nối tôi với bộ phận phụ trách.
안내문을 베트남어로 받을 수 있나요?|Tôi có thể nhận thông báo bằng tiếng Việt không?
이 서류에 서명하는 곳을 알려 주세요.|Vui lòng chỉ cho tôi chỗ ký trên giấy tờ này.
야간에도 이용할 수 있는 창구가 있나요?|Có quầy nào hoạt động vào ban đêm không?
주민 설명회에 참석 신청을 했어요.|Tôi đã đăng ký tham dự buổi họp phổ biến cho cư dân.
공사 소음 신고는 어디에 하면 되나요?|Tôi báo cáo tiếng ồn thi công ở đâu?
어린이 놀이터 이용 규칙을 확인해 주세요.|Vui lòng kiểm tra quy định sử dụng sân chơi trẻ em.
반려동물 등록 정보를 수정하고 싶어요.|Tôi muốn sửa thông tin đăng ký thú cưng.
공공 와이파이 비밀번호를 어디서 받나요?|Tôi lấy mật khẩu Wi-Fi công cộng ở đâu?`,
    communication: `지금 이야기해도 괜찮은 시간인가요?|Bây giờ có phải lúc thích hợp để nói chuyện không?
제 말을 끝까지 들어 주셨으면 해요.|Tôi mong bạn lắng nghe hết lời tôi nói.
제가 이해한 내용이 맞는지 확인하고 싶어요.|Tôi muốn kiểm tra xem mình hiểu đúng chưa.
그 부분은 다시 한번 설명해 주실래요?|Bạn có thể giải thích lại phần đó một lần nữa không?
제 의견도 잠시 말씀드려도 될까요?|Tôi có thể trình bày ý kiến của mình một chút không?
오늘은 혼자 생각할 시간이 필요해요.|Hôm nay tôi cần thời gian suy nghĩ một mình.
걱정해 줘서 정말 고마워요.|Cảm ơn bạn đã lo lắng cho tôi.
그 말은 조금 서운하게 들렸어요.|Lời đó khiến tôi hơi chạnh lòng.
제 의도를 오해하지 않았으면 좋겠어요.|Tôi mong bạn đừng hiểu lầm ý định của tôi.
서로 편한 방법을 찾아봐요.|Chúng ta cùng tìm cách thoải mái cho cả hai nhé.
지금 바로 답하기 어려우니 조금만 기다려 주세요.|Tôi khó trả lời ngay lúc này, vui lòng chờ một chút.
약속을 지키지 못해 정말 미안해요.|Tôi thật sự xin lỗi vì đã không giữ lời hứa.
다음에는 같은 일이 없도록 할게요.|Lần sau tôi sẽ không để chuyện tương tự xảy ra.
먼저 연락하지 못해서 미안해요.|Xin lỗi vì tôi đã không liên lạc trước.
그 제안에 동의하는 이유를 말씀드릴게요.|Tôi sẽ nói lý do mình đồng ý với đề xuất đó.
이번에는 정중히 거절하고 싶어요.|Lần này tôi muốn từ chối một cách lịch sự.
부담 갖지 말고 편하게 말해 주세요.|Đừng ngại, cứ thoải mái nói với tôi.
상대방의 입장에서 한번 생각해 봐요.|Hãy thử suy nghĩ một lần từ góc nhìn của người kia.
좋은 소식이 있어서 가장 먼저 알려 주고 싶었어요.|Tôi có tin vui nên muốn báo cho bạn đầu tiên.
답장이 늦어도 괜찮으니 편할 때 연락해요.|Bạn trả lời muộn cũng không sao, hãy liên lạc khi tiện nhé.
잠깐 쉬었다가 다시 이야기할까요?|Chúng ta nghỉ một lát rồi nói tiếp nhé?
제 실수를 인정하고 사과드릴게요.|Tôi sẽ nhận lỗi và xin lỗi bạn.
서로 다른 의견을 존중했으면 합니다.|Tôi mong chúng ta tôn trọng ý kiến khác nhau.
오늘은 기분이 조금 가라앉아 있어요.|Hôm nay tâm trạng tôi hơi chùng xuống.
도움이 필요하면 언제든지 말해 주세요.|Nếu cần giúp đỡ, hãy nói với tôi bất cứ lúc nào.
그 이야기는 여기까지만 나누고 싶어요.|Tôi chỉ muốn chia sẻ câu chuyện đó đến đây thôi.
당신의 선택을 응원할게요.|Tôi sẽ ủng hộ lựa chọn của bạn.
제가 도울 수 있는 부분을 알려 주세요.|Vui lòng cho tôi biết phần nào tôi có thể giúp.
오랜만에 만나서 정말 반가워요.|Lâu rồi mới gặp lại, tôi rất vui.
다음에 천천히 다시 이야기해요.|Lần sau chúng ta thong thả nói chuyện tiếp nhé.`
  };

  const exampleTemplates = {
    housing: [
      ['계약 갱신 시기가 다가와 관리인에게 "{word}"라고 문의했어요.', 'Khi sắp đến thời điểm gia hạn hợp đồng, tôi hỏi người quản lý: "{meaning}".'],
      ['누수 사진을 보여 드리며 관리인에게 "{word}"라고 상황을 설명했어요.', 'Tôi cho người quản lý xem ảnh rò rỉ nước và giải thích tình hình: "{meaning}".'],
      ['수리 기사 방문 시간을 조율하면서 "{word}"라고 가능한 일정을 말씀드렸어요.', 'Khi sắp xếp giờ thợ sửa đến, tôi báo lịch có thể: "{meaning}".']
    ],
    finance: [
      ['자동 이체 내역을 확인하다가 은행 창구에서 "{word}"라고 문의했어요.', 'Khi kiểm tra lịch sử chuyển khoản tự động, tôi hỏi ở quầy ngân hàng: "{meaning}".'],
      ['상담 직원에게 필요한 서류를 보여 주며 "{word}"라고 말씀드렸어요.', 'Tôi đưa giấy tờ cần thiết cho nhân viên tư vấn và nói: "{meaning}".'],
      ['거래 금액이 예상과 달라 확인을 요청하며 "{word}"라고 설명했어요.', 'Số tiền giao dịch khác dự kiến nên tôi yêu cầu kiểm tra và giải thích: "{meaning}".']
    ],
    travel: [
      ['예약 확인서를 보여 주며 숙소 직원에게 "{word}"라고 부탁했어요.', 'Tôi đưa xác nhận đặt phòng cho nhân viên chỗ ở xem rồi nhờ: "{meaning}".'],
      ['환승 시간이 촉박해 공항 안내 직원에게 "{word}"라고 물어봤어요.', 'Thời gian chuyển chuyến gấp nên tôi hỏi nhân viên hướng dẫn ở sân bay: "{meaning}".'],
      ['일정이 갑자기 바뀌어 여행 중 만난 직원에게 "{word}"라고 상황을 알렸어요.', 'Lịch trình đột ngột thay đổi nên tôi báo tình hình với nhân viên gặp trong chuyến đi: "{meaning}".']
    ],
    childcare: [
      ['아이의 알레르기 기록을 전달하며 담임 선생님께 "{word}"라고 말씀드렸어요.', 'Khi gửi thông tin dị ứng của bé, tôi nói với giáo viên chủ nhiệm: "{meaning}".'],
      ['등원 시간이 달라져 가족에게 "{word}"라고 미리 알려 줬어요.', 'Giờ đưa bé đến trường thay đổi nên tôi báo trước với gia đình: "{meaning}".'],
      ['아이의 낮잠 시간이 가까워져 돌봄 선생님께 "{word}"라고 부탁했어요.', 'Sắp đến giờ ngủ trưa của bé nên tôi nhờ giáo viên trông trẻ: "{meaning}".']
    ],
    hobbies: [
      ['처음 배우는 동작이 어려워 강사님께 "{word}"라고 여쭤봤어요.', 'Động tác mới học khá khó nên tôi hỏi người hướng dẫn: "{meaning}".'],
      ['다음 모임 일정을 정하면서 동호회 친구에게 "{word}"라고 제안했어요.', 'Khi chọn lịch buổi gặp tiếp theo, tôi đề nghị với bạn trong câu lạc bộ: "{meaning}".'],
      ['장비를 빌리기 전에 이용 방법을 확인하려고 "{word}"라고 물어봤어요.', 'Trước khi mượn thiết bị, tôi hỏi cách sử dụng: "{meaning}".']
    ],
    emergency: [
      ['연기가 보여 주변 사람들에게 대피를 알리며 "{word}"라고 외쳤어요.', 'Khi thấy khói, tôi báo mọi người xung quanh sơ tán và hô: "{meaning}".'],
      ['다친 사람이 있어 구조대에 연락한 뒤 안내 직원에게 "{word}"라고 도움을 요청했어요.', 'Có người bị thương nên sau khi gọi cứu hộ, tôi nhờ nhân viên hướng dẫn: "{meaning}".'],
      ['현장 인원을 확인한 뒤 무전으로 "{word}"라고 상황을 전달했어요.', 'Sau khi kiểm tra số người tại hiện trường, tôi báo tình hình qua bộ đàm: "{meaning}".']
    ],
    health: [
      ['증상이 시작된 시점을 설명하며 의사에게 "{word}"라고 말씀드렸어요.', 'Khi giải thích thời điểm triệu chứng bắt đầu, tôi nói với bác sĩ: "{meaning}".'],
      ['처방전을 보여 드리고 복용 시간을 확인하려고 약사에게 "{word}"라고 문의했어요.', 'Tôi đưa đơn thuốc và hỏi dược sĩ để xác nhận giờ uống: "{meaning}".'],
      ['진료 기록을 함께 살펴보며 최근 달라진 점을 "{word}"라고 설명했어요.', 'Khi cùng xem hồ sơ khám bệnh, tôi giải thích điều gần đây thay đổi: "{meaning}".']
    ],
    digital: [
      ['오류 화면을 캡처해 고객센터에 보내며 "{word}"라고 문의했어요.', 'Tôi chụp màn hình lỗi gửi trung tâm hỗ trợ và hỏi: "{meaning}".'],
      ['결제가 두 번 처리된 것을 확인하고 앱 문의 창에 "{word}"라고 알렸어요.', 'Tôi thấy khoản thanh toán bị xử lý hai lần nên báo trong cửa sổ hỗ trợ của ứng dụng: "{meaning}".'],
      ['기기를 재시작해도 문제가 계속되어 기술 담당자에게 "{word}"라고 점검을 요청했어요.', 'Sự cố vẫn tiếp diễn dù đã khởi động lại thiết bị nên tôi nhờ nhân viên kỹ thuật kiểm tra: "{meaning}".']
    ],
    community: [
      ['필요한 신청서를 준비한 뒤 담당 직원에게 "{word}"라고 문의했어요.', 'Sau khi chuẩn bị đơn cần thiết, tôi hỏi nhân viên phụ trách: "{meaning}".'],
      ['접수 번호와 관련 서류를 함께 제시하며 민원 창구에서 "{word}"라고 말씀드렸어요.', 'Tôi đưa số tiếp nhận cùng giấy tờ liên quan và trình bày ở quầy: "{meaning}".'],
      ['시설을 이용하기 전에 운영 시간과 위치를 안내 데스크에서 "{word}"라고 확인했어요.', 'Trước khi sử dụng cơ sở, tôi xác nhận giờ hoạt động và vị trí tại quầy hướng dẫn: "{meaning}".']
    ],
    communication: [
      ['친구가 제 의견을 물어봐서 생각을 정리한 뒤 "{word}"라고 말했어요.', 'Bạn hỏi ý kiến nên sau khi sắp xếp suy nghĩ, tôi nói: "{meaning}".'],
      ['오해가 생기지 않도록 상대방의 입장을 들은 다음 "{word}"라고 솔직하게 전했어요.', 'Để tránh hiểu lầm, sau khi lắng nghe đối phương, tôi chân thành nói: "{meaning}".'],
      ['서로 다음 약속을 확인한 뒤 대화를 마치며 "{word}"라고 덧붙였어요.', 'Sau khi xác nhận cuộc hẹn tiếp theo, tôi kết thúc cuộc trò chuyện bằng câu: "{meaning}".']
    ]
  };

  const initials = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
  const vowels = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];
  const finals = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "p", "l", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
  const liaisonInitial = { 1: 0, 2: 1, 4: 2, 7: 3, 8: 5, 16: 6, 17: 7, 19: 9, 20: 10, 22: 12, 23: 14, 24: 15, 25: 16, 26: 17, 27: 18 };
  function romanizeKorean(text) {
    const syllables = Array.from(text).map(function (character) {
      const code = character.charCodeAt(0) - 0xac00;
      if (code < 0 || code > 11171) return { character: character };
      return {
        initial: Math.floor(code / 588),
        vowel: Math.floor((code % 588) / 28),
        final: code % 28
      };
    });
    for (let index = 0; index < syllables.length - 1; index += 1) {
      const current = syllables[index];
      const next = syllables[index + 1];
      if (current.initial !== undefined && current.final && next.initial === 11 && liaisonInitial[current.final] !== undefined) {
        next.initial = liaisonInitial[current.final];
        current.final = 0;
      }
    }
    return syllables.map(function (syllable) {
      if (syllable.character) return syllable.character;
      return initials[syllable.initial] + vowels[syllable.vowel] + finals[syllable.final];
    }).join("");
  }

  const existing = Array.isArray(window.KOREAN_EXPRESSIONS) ? window.KOREAN_EXPRESSIONS : [];
  const requiredFields = ["word", "ipa", "meaning", "example", "exampleKo"];
  const normalize = function (value) { return value.normalize("NFC").toLowerCase().replace(/[^a-z0-9가-힣]/g, ""); };
  const existingWords = new Set(existing.map(function (item) { return normalize(item.word); }));
  const additions = [];
  const curatedExamples = {
    "지금 이야기해도 괜찮은 시간인가요?": ["상담을 시작하기 전에 상대의 일정을 확인하며 \"지금 이야기해도 괜찮은 시간인가요?\"라고 물었어요.", "Trước khi bắt đầu trao đổi, tôi hỏi lịch của đối phương: \"Bây giờ có phải lúc thích hợp để nói chuyện không?\""],
    "제 말을 끝까지 들어 주셨으면 해요.": ["서로 오해한 부분이 있어 차분히 설명을 시작하며 \"제 말을 끝까지 들어 주셨으면 해요.\"라고 부탁했어요.", "Vì có điều hiểu lầm, tôi bình tĩnh giải thích và nhờ: \"Tôi mong bạn lắng nghe hết lời tôi nói.\""],
    "제가 이해한 내용이 맞는지 확인하고 싶어요.": ["회의가 끝나기 전에 역할 분담을 다시 짚으며 \"제가 이해한 내용이 맞는지 확인하고 싶어요.\"라고 말했어요.", "Trước khi cuộc họp kết thúc, tôi nhắc lại việc phân công và nói: \"Tôi muốn kiểm tra xem mình hiểu đúng chưa.\""],
    "그 부분은 다시 한번 설명해 주실래요?": ["상대방이 일정 변경을 빠르게 설명해 놓친 내용이 있어 \"그 부분은 다시 한번 설명해 주실래요?\"라고 여쭤봤어요.", "Đối phương giải thích nhanh về thay đổi lịch nên tôi chưa nắm rõ và hỏi: \"Bạn có thể giải thích lại phần đó một lần nữa không?\""],
    "제 의견도 잠시 말씀드려도 될까요?": ["모두가 차례로 발언하는 회의에서 손을 들고 \"제 의견도 잠시 말씀드려도 될까요?\"라고 물었어요.", "Trong cuộc họp mọi người lần lượt phát biểu, tôi giơ tay hỏi: \"Tôi có thể trình bày ý kiến của mình một chút không?\""],
    "오늘은 혼자 생각할 시간이 필요해요.": ["친구가 계속 답을 재촉하자 바로 결정하기 어렵다고 말하며 \"오늘은 혼자 생각할 시간이 필요해요.\"라고 했어요.", "Khi bạn liên tục giục trả lời, tôi nói mình chưa thể quyết định ngay: \"Hôm nay tôi cần thời gian suy nghĩ một mình.\""],
    "걱정해 줘서 정말 고마워요.": ["시험 결과를 기다리며 긴장한 저를 친구가 위로해 줘서 \"걱정해 줘서 정말 고마워요.\"라고 전했어요.", "Bạn an ủi tôi khi tôi lo lắng chờ kết quả thi, nên tôi nói: \"Cảm ơn bạn đã lo lắng cho tôi.\""],
    "그 말은 조금 서운하게 들렸어요.": ["농담이라도 제 노력을 가볍게 여기는 것 같아 대화가 끝난 뒤 \"그 말은 조금 서운하게 들렸어요.\"라고 솔직히 말했어요.", "Dù chỉ là lời đùa, tôi cảm thấy nỗ lực của mình bị xem nhẹ nên sau đó chân thành nói: \"Lời đó khiến tôi hơi chạnh lòng.\""],
    "제 의도를 오해하지 않았으면 좋겠어요.": ["제안에 반대하는 것이 아니라 다른 방법을 찾자는 뜻이라며 \"제 의도를 오해하지 않았으면 좋겠어요.\"라고 덧붙였어요.", "Tôi nói thêm rằng mình không phản đối đề xuất mà chỉ muốn tìm cách khác: \"Tôi mong bạn đừng hiểu lầm ý định của tôi.\""],
    "서로 편한 방법을 찾아봐요.": ["두 사람 모두 바쁜 일정 때문에 약속을 잡기 어려워 \"서로 편한 방법을 찾아봐요.\"라고 제안했어요.", "Cả hai đều bận nên khó hẹn gặp, tôi đề nghị: \"Chúng ta cùng tìm cách thoải mái cho cả hai nhé.\""],
    "지금 바로 답하기 어려우니 조금만 기다려 주세요.": ["자료를 확인해야 정확히 답할 수 있어서 동료에게 \"지금 바로 답하기 어려우니 조금만 기다려 주세요.\"라고 메시지를 보냈어요.", "Tôi cần kiểm tra tài liệu để trả lời chính xác nên nhắn đồng nghiệp: \"Tôi khó trả lời ngay lúc này, vui lòng chờ một chút.\""],
    "약속을 지키지 못해 정말 미안해요.": ["갑작스러운 야근 때문에 친구와의 약속에 늦게 되어 도착하자마자 \"약속을 지키지 못해 정말 미안해요.\"라고 사과했어요.", "Vì phải làm thêm đột xuất nên tôi đến muộn cuộc hẹn với bạn và vừa đến đã xin lỗi: \"Tôi thật sự xin lỗi vì đã không giữ lời hứa.\""],
    "다음에는 같은 일이 없도록 할게요.": ["마감일을 놓쳐 팀에 피해를 준 뒤 일정 알림을 설정하며 \"다음에는 같은 일이 없도록 할게요.\"라고 약속했어요.", "Sau khi lỡ hạn chót và làm ảnh hưởng đến nhóm, tôi cài nhắc lịch và hứa: \"Lần sau tôi sẽ không để chuyện tương tự xảy ra.\""],
    "먼저 연락하지 못해서 미안해요.": ["이사 준비로 정신이 없어 오랫동안 연락하지 못한 친구에게 전화를 걸어 \"먼저 연락하지 못해서 미안해요.\"라고 했어요.", "Vì bận chuẩn bị chuyển nhà nên lâu rồi tôi chưa liên lạc; gọi cho bạn, tôi nói: \"Xin lỗi vì tôi đã không liên lạc trước.\""],
    "그 제안에 동의하는 이유를 말씀드릴게요.": ["회의에서 새 일정을 승인하기 전에 우려를 해소하려고 \"그 제안에 동의하는 이유를 말씀드릴게요.\"라고 했어요.", "Trước khi thông qua lịch mới trong cuộc họp, tôi nói: \"Tôi sẽ nói lý do mình đồng ý với đề xuất đó.\""],
    "이번에는 정중히 거절하고 싶어요.": ["일정이 이미 가득 차 있어 추가 업무를 맡기 어렵다고 설명하며 \"이번에는 정중히 거절하고 싶어요.\"라고 말했어요.", "Lịch đã kín nên tôi giải thích rằng khó nhận thêm việc và nói: \"Lần này tôi muốn từ chối một cách lịch sự.\""],
    "부담 갖지 말고 편하게 말해 주세요.": ["후배가 실수를 숨기려는 듯 망설이자 해결책을 같이 찾자며 \"부담 갖지 말고 편하게 말해 주세요.\"라고 했어요.", "Khi thấy đàn em ngập ngừng như muốn giấu lỗi, tôi nói sẽ cùng tìm cách giải quyết: \"Đừng ngại, cứ thoải mái nói với tôi.\""],
    "상대방의 입장에서 한번 생각해 봐요.": ["서로 책임을 따지기 전에 각자 겪은 일을 떠올려 보자며 \"상대방의 입장에서 한번 생각해 봐요.\"라고 제안했어요.", "Trước khi đổ lỗi cho nhau, tôi đề nghị cùng nghĩ về trải nghiệm của mỗi người: \"Hãy thử suy nghĩ một lần từ góc nhìn của người kia.\""],
    "좋은 소식이 있어서 가장 먼저 알려 주고 싶었어요.": ["오랫동안 준비한 장학금에 합격해 가장 가까운 친구에게 \"좋은 소식이 있어서 가장 먼저 알려 주고 싶었어요.\"라고 말했어요.", "Tôi giành được học bổng đã chuẩn bị từ lâu nên nói với người bạn thân nhất: \"Tôi có tin vui nên muốn báo cho bạn đầu tiên.\""],
    "답장이 늦어도 괜찮으니 편할 때 연락해요.": ["친구가 바쁜 시험 기간이라 바로 답하기 어렵다며 \"답장이 늦어도 괜찮으니 편할 때 연락해요.\"라고 보냈어요.", "Vì bạn đang bận mùa thi, tôi nhắn: \"Bạn trả lời muộn cũng không sao, hãy liên lạc khi tiện nhé.\""],
    "잠깐 쉬었다가 다시 이야기할까요?": ["대화가 감정적으로 흐르기 시작해 물을 마시며 진정한 뒤 \"잠깐 쉬었다가 다시 이야기할까요?\"라고 제안했어요.", "Cuộc trò chuyện bắt đầu căng thẳng, nên sau khi uống nước bình tĩnh lại tôi đề nghị: \"Chúng ta nghỉ một lát rồi nói tiếp nhé?\""],
    "제 실수를 인정하고 사과드릴게요.": ["제가 보낸 파일이 잘못된 버전임을 확인하고 바로 연락해 \"제 실수를 인정하고 사과드릴게요.\"라고 했어요.", "Tôi phát hiện tệp mình gửi là phiên bản sai nên liên lạc ngay và nói: \"Tôi sẽ nhận lỗi và xin lỗi bạn.\""],
    "서로 다른 의견을 존중했으면 합니다.": ["회의가 찬반으로 나뉘어 목소리가 커지자 진행자가 \"서로 다른 의견을 존중했으면 합니다.\"라고 당부했어요.", "Khi cuộc họp chia thành hai phía và mọi người bắt đầu lớn tiếng, người chủ trì nhắc: \"Tôi mong chúng ta tôn trọng ý kiến khác nhau.\""],
    "오늘은 기분이 조금 가라앉아 있어요.": ["친구가 평소보다 말이 없어 이유를 묻자 억지로 괜찮은 척하지 않고 \"오늘은 기분이 조금 가라앉아 있어요.\"라고 답했어요.", "Khi bạn hỏi vì sao hôm nay tôi ít nói, tôi không giả vờ ổn mà trả lời: \"Hôm nay tâm trạng tôi hơi chùng xuống.\""],
    "도움이 필요하면 언제든지 말해 주세요.": ["새로 이사 온 이웃이 낯선 동네에서 어려움을 겪을까 봐 \"도움이 필요하면 언제든지 말해 주세요.\"라고 인사했어요.", "Lo người hàng xóm mới chuyển đến có thể gặp khó khăn ở khu phố lạ, tôi chào và nói: \"Nếu cần giúp đỡ, hãy nói với tôi bất cứ lúc nào.\""],
    "그 이야기는 여기까지만 나누고 싶어요.": ["개인적인 질문이 계속 이어져 더는 답하기 어렵다고 느껴 \"그 이야기는 여기까지만 나누고 싶어요.\"라고 선을 그었어요.", "Khi các câu hỏi riêng tư cứ tiếp tục và tôi thấy khó trả lời thêm, tôi đặt giới hạn: \"Tôi chỉ muốn chia sẻ câu chuyện đó đến đây thôi.\""],
    "당신의 선택을 응원할게요.": ["안정적인 직장을 그만두고 새로운 공부를 시작하겠다는 친구에게 \"당신의 선택을 응원할게요.\"라고 말했어요.", "Với người bạn định nghỉ công việc ổn định để bắt đầu học ngành mới, tôi nói: \"Tôi sẽ ủng hộ lựa chọn của bạn.\""],
    "제가 도울 수 있는 부분을 알려 주세요.": ["행사 준비가 벅차 보이는 동료에게 필요한 일을 나눠 맡자며 \"제가 도울 수 있는 부분을 알려 주세요.\"라고 했어요.", "Thấy đồng nghiệp có vẻ quá tải khi chuẩn bị sự kiện, tôi đề nghị chia bớt việc: \"Vui lòng cho tôi biết phần nào tôi có thể giúp.\""],
    "오랜만에 만나서 정말 반가워요.": ["몇 년 만에 동창 모임에서 다시 만난 친구를 보자 웃으며 \"오랜만에 만나서 정말 반가워요.\"라고 인사했어요.", "Gặp lại người bạn ở buổi họp lớp sau vài năm, tôi mỉm cười chào: \"Lâu rồi mới gặp lại, tôi rất vui.\""],
    "다음에 천천히 다시 이야기해요.": ["막차 시간이 가까워 대화를 마무리하며 못다 한 이야기는 다음에 하자고 \"다음에 천천히 다시 이야기해요.\"라고 했어요.", "Vì sắp đến giờ chuyến xe cuối, tôi kết thúc cuộc trò chuyện và nói sẽ kể tiếp lần sau: \"Lần sau chúng ta thong thả nói chuyện tiếp nhé.\""],
    // Batch 07: housing and finance. Individual examples and Vietnamese translations.
    "관리비 고지서를 어디에서 확인할 수 있나요?": ["이번 달 관리비를 납부하려고 하는데요. 관리비 고지서를 어디에서 확인할 수 있나요?","Tôi muốn đóng phí quản lý tháng này. Tôi có thể xem hóa đơn phí quản lý ở đâu?"],
    "계약 갱신 조건을 미리 알려 주세요.": ["계약이 두 달 뒤에 끝나요. 계약 갱신 조건을 미리 알려 주세요.","Hợp đồng sẽ hết hạn sau hai tháng. Vui lòng báo trước cho tôi các điều kiện gia hạn hợp đồng."],
    "보증금 반환 일정이 어떻게 되나요?": ["다음 달 15일에 집을 비울 예정인데, 보증금 반환 일정이 어떻게 되나요?","Tôi dự định trả nhà vào ngày 15 tháng sau. Lịch hoàn trả tiền đặt cọc thế nào ạ?"],
    "수도 요금이 평소보다 많이 나왔어요.": ["이번 달에는 수도 요금이 평소보다 많이 나왔어요. 혹시 물이 새는 곳이 있는지 확인해 주실래요?","Tháng này tiền nước cao hơn bình thường. Anh chị có thể kiểm tra giúp xem có chỗ nào bị rò nước không?"],
    "난방이 작동하지 않아 점검을 부탁드려요.": ["온도를 높여도 방이 계속 추워요. 난방이 작동하지 않아 점검을 부탁드려요.","Dù tăng nhiệt độ, phòng vẫn lạnh. Hệ thống sưởi không hoạt động nên mong anh chị kiểm tra giúp."],
    "세탁기에서 이상한 소리가 나요.": ["빨래를 돌리면 세탁기에서 이상한 소리가 나요. 수리 기사님을 부르는 게 좋겠어요.","Khi giặt đồ, máy giặt phát ra tiếng lạ. Có lẽ nên gọi thợ sửa."],
    "벽에 작은 누수 자국이 보여요.": ["비가 온 뒤부터 벽에 작은 누수 자국이 보여요. 사진을 찍어서 보내 드릴게요.","Từ sau trận mưa, tôi thấy một vết thấm nước nhỏ trên tường. Tôi sẽ chụp ảnh gửi cho anh chị."],
    "오늘은 집에 사람이 없으니 내일 와 주세요.": ["수리 기사님, 오늘은 집에 사람이 없으니 내일 와 주세요. 오전에는 제가 집에 있을 거예요.","Anh thợ ơi, hôm nay không có ai ở nhà nên vui lòng đến vào ngày mai. Buổi sáng tôi sẽ có mặt ở nhà."],
    "수리 전에 예상 비용을 알려 주세요.": ["부품도 교체해야 한다면 수리 전에 예상 비용을 알려 주세요.","Nếu phải thay cả linh kiện, vui lòng báo cho tôi chi phí dự kiến trước khi sửa."],
    "현관 열쇠를 하나 더 만들고 싶어요.": ["가족이 함께 살게 돼서 현관 열쇠를 하나 더 만들고 싶어요.","Vì người nhà sẽ chuyển đến sống cùng nên tôi muốn làm thêm một chìa khóa cửa ra vào."],
    "관리비에 수도 요금도 포함돼 있나요?": ["전기 요금은 별도로 낸다고 들었는데, 관리비에 수도 요금도 포함돼 있나요?","Tôi nghe nói tiền điện phải trả riêng. Phí quản lý đã bao gồm tiền nước chưa?"],
    "이사 날짜를 다음 주로 조정할 수 있을까요?": ["새집 청소가 늦어지고 있는데 이사 날짜를 다음 주로 조정할 수 있을까요?","Việc dọn dẹp nhà mới đang bị chậm. Có thể đổi ngày chuyển nhà sang tuần sau không?"],
    "엘리베이터 사용 시간을 확인하고 싶어요.": ["이삿짐을 옮기기 전에 엘리베이터 사용 시간을 확인하고 싶어요.","Trước khi chuyển đồ đạc, tôi muốn kiểm tra thời gian được sử dụng thang máy."],
    "재활용품을 버리는 장소를 알려 주세요.": ["얼마 전에 이사 왔어요. 재활용품을 버리는 장소를 알려 주세요.","Tôi mới chuyển đến cách đây không lâu. Vui lòng chỉ cho tôi chỗ bỏ đồ tái chế."],
    "택배를 경비실에 맡겨 주실 수 있나요?": ["지금 밖에 있는데 택배를 경비실에 맡겨 주실 수 있나요? 저녁에 찾아갈게요.","Hiện tôi đang ở ngoài. Anh chị có thể gửi bưu kiện ở phòng bảo vệ giúp tôi không? Tôi sẽ đến lấy vào buổi tối."],
    "주차 등록을 갱신해야 해요.": ["차량 번호가 바뀌어서 아파트 주차 등록을 갱신해야 해요.","Vì biển số xe đã thay đổi nên tôi cần cập nhật lại đăng ký đỗ xe tại chung cư."],
    "이웃에게 소음이 들리는지 확인해 볼게요.": ["환풍기를 켜면 진동이 심해요. 이웃에게 소음이 들리는지 확인해 볼게요.","Khi bật quạt thông gió thì rung rất mạnh. Tôi sẽ hỏi hàng xóm xem họ có nghe thấy tiếng ồn không."],
    "계약서 사본을 이메일로 보내 주세요.": ["회사에 제출해야 하니 계약서 사본을 이메일로 보내 주세요.","Tôi cần nộp cho công ty nên vui lòng gửi bản sao hợp đồng qua email."],
    "보일러 온도를 조금 낮춰도 될까요?": ["방이 너무 더운데 보일러 온도를 조금 낮춰도 될까요?","Phòng nóng quá. Tôi giảm nhiệt độ hệ thống sưởi xuống một chút được không?"],
    "방문 수리 시간을 오후로 바꿀 수 있나요?": ["오전에는 병원 예약이 있어서 그런데 방문 수리 시간을 오후로 바꿀 수 있나요?","Buổi sáng tôi có lịch khám bệnh. Có thể đổi giờ thợ đến sửa sang buổi chiều không?"],
    "창문 잠금장치가 느슨해졌어요.": ["창문 잠금장치가 느슨해졌어요. 창문을 닫아도 바람이 들어오네요.","Chốt khóa cửa sổ bị lỏng rồi. Dù đóng cửa sổ, gió vẫn lùa vào."],
    "가스 점검 날짜를 예약하고 싶어요.": ["평일 저녁에 시간이 나는데 가스 점검 날짜를 예약하고 싶어요.","Tôi rảnh vào buổi tối các ngày trong tuần và muốn đặt lịch kiểm tra gas."],
    "공동 공간에 개인 물건을 두면 안 돼요.": ["복도는 모든 주민이 이용하는 곳이에요. 공동 공간에 개인 물건을 두면 안 돼요.","Hành lang là nơi mọi cư dân cùng sử dụng. Không được để đồ cá nhân ở khu vực chung."],
    "현관문이 닫혔는지 확인해 주세요.": ["저는 벌써 주차장에 내려왔어요. 현관문이 닫혔는지 확인해 주세요.","Tôi đã xuống bãi đỗ xe rồi. Anh chị kiểm tra giúp xem cửa ra vào đã đóng chưa."],
    "수도를 잠갔는데도 물이 계속 나와요.": ["수도를 잠갔는데도 물이 계속 나와요. 수도꼭지가 고장 난 것 같아요.","Tôi đã khóa vòi mà nước vẫn chảy. Có lẽ vòi nước bị hỏng."],
    "이 방은 햇빛이 잘 들어오나요?": ["저는 밝은 집에서 살고 싶어요. 이 방은 햇빛이 잘 들어오나요?","Tôi muốn sống trong một căn nhà sáng sủa. Phòng này có đón nhiều ánh nắng không?"],
    "장기 주차 요금이 따로 있나요?": ["차를 이곳에 한 달 정도 세워 둘 예정인데, 장기 주차 요금이 따로 있나요?","Tôi dự định để xe ở đây khoảng một tháng. Có mức phí riêng cho việc đỗ xe dài hạn không?"],
    "보증 기간이 언제까지인지 확인해 주세요.": ["작년에 설치한 에어컨이 고장 났어요. 보증 기간이 언제까지인지 확인해 주세요.","Máy điều hòa lắp năm ngoái đã bị hỏng. Vui lòng kiểm tra thời hạn bảo hành đến ngày nào."],
    "수리 기사님이 도착하면 전화해 주세요.": ["잠깐 근처 편의점에 다녀올게요. 수리 기사님이 도착하면 전화해 주세요.","Tôi sẽ ghé cửa hàng tiện lợi gần đây một lát. Khi thợ sửa đến, vui lòng gọi cho tôi."],
    "입주 점검표를 함께 확인하고 싶어요.": ["집을 넘겨받기 전에 입주 점검표를 함께 확인하고 싶어요. 특히 벽과 창문 상태를 보고 싶습니다.","Trước khi nhận bàn giao nhà, tôi muốn cùng kiểm tra danh sách hạng mục cần kiểm tra khi nhận nhà. Tôi đặc biệt muốn xem tình trạng tường và cửa sổ."],
    "카드 결제 한도를 올리고 싶어요.": ["다음 달에 가전제품을 구입할 예정이라 카드 결제 한도를 올리고 싶어요.","Tháng sau tôi định mua đồ điện gia dụng nên muốn tăng hạn mức thanh toán thẻ."],
    "이번 달 자동 이체가 정상 처리됐나요?": ["통장에 거래 내역이 아직 안 보여요. 이번 달 자동 이체가 정상 처리됐나요?","Tôi vẫn chưa thấy giao dịch trong tài khoản. Khoản chuyển tiền tự động tháng này đã được xử lý thành công chưa?"],
    "해외 송금 수수료가 얼마인지 알려 주세요.": ["베트남에 있는 가족에게 생활비를 보내려고 해요. 해외 송금 수수료가 얼마인지 알려 주세요.","Tôi định gửi tiền sinh hoạt cho gia đình ở Việt Nam. Vui lòng cho tôi biết phí chuyển tiền quốc tế là bao nhiêu."],
    "계좌 거래 내역을 최근 석 달분으로 출력해 주세요.": ["비자 신청에 필요한 서류예요. 계좌 거래 내역을 최근 석 달분으로 출력해 주세요.","Đây là giấy tờ cần thiết để xin thị thực. Vui lòng in sao kê giao dịch tài khoản của ba tháng gần đây."],
    "체크카드가 승인되지 않았어요.": ["마트에서 결제하려고 했는데 체크카드가 승인되지 않았어요. 잔액은 충분한데 왜 그럴까요?","Tôi định thanh toán ở siêu thị nhưng giao dịch bằng thẻ ghi nợ bị từ chối. Số dư vẫn đủ, không biết vì sao?"],
    "잔액 증명서를 발급받고 싶어요.": ["학교에 제출할 잔액 증명서를 발급받고 싶어요. 신분증은 여기 있습니다.","Tôi muốn xin cấp giấy xác nhận số dư để nộp cho trường. Đây là giấy tờ tùy thân của tôi."],
    "대출 금리를 고정형으로 바꿀 수 있나요?": ["매달 이자 부담이 달라져서 걱정돼요. 대출 금리를 고정형으로 바꿀 수 있나요?","Tôi lo vì tiền lãi phải trả thay đổi mỗi tháng. Tôi có thể chuyển lãi suất khoản vay sang loại cố định không?"],
    "이자 납부일을 다음 주로 미룰 수 있을까요?": ["이번 달 월급이 늦게 들어올 예정이에요. 이자 납부일을 다음 주로 미룰 수 있을까요?","Tháng này lương dự kiến sẽ về muộn. Tôi có thể lùi ngày trả lãi sang tuần sau không?"],
    "예금 만기일에 자동으로 재예치되나요?": ["다음 달이면 정기예금이 만기인데, 예금 만기일에 자동으로 재예치되나요?","Khoản tiền gửi có kỳ hạn sẽ đáo hạn vào tháng sau. Đến ngày đáo hạn, khoản tiền đó có tự động được tái tục không?"],
    "이 거래를 취소하고 싶어요.": ["같은 상품을 두 번 결제했어요. 이 거래를 취소하고 싶어요.","Tôi đã thanh toán cùng một sản phẩm hai lần. Tôi muốn hủy giao dịch này."],
    "비밀번호를 세 번 잘못 입력했어요.": ["비밀번호를 세 번 잘못 입력했어요. 다시 이용하려면 어떻게 해야 하나요?","Tôi đã nhập sai mật khẩu ba lần. Tôi phải làm gì để sử dụng lại?"],
    "새 계좌에 급여를 입금해 주세요.": ["은행 계좌를 변경했어요. 다음 달부터 새 계좌에 급여를 입금해 주세요.","Tôi đã đổi tài khoản ngân hàng. Từ tháng sau, vui lòng chuyển lương vào tài khoản mới."],
    "카드 분실 신고를 접수해 주세요.": ["지갑을 잃어버렸어요. 카드 분실 신고를 접수해 주세요. 카드 사용도 정지하고 싶어요.","Tôi bị mất ví. Vui lòng tiếp nhận thông báo mất thẻ. Tôi cũng muốn khóa thẻ."],
    "해외에서 카드 사용이 가능한지 확인해 주세요.": ["곧 일본으로 여행을 가는데 해외에서 카드 사용이 가능한지 확인해 주세요.","Tôi sắp đi du lịch Nhật Bản. Vui lòng kiểm tra xem tôi có thể dùng thẻ ở nước ngoài không."],
    "현금 인출 수수료가 붙나요?": ["다른 은행의 현금인출기에서 돈을 뽑으면 현금 인출 수수료가 붙나요?","Nếu rút tiền tại máy ATM của ngân hàng khác thì có mất phí rút tiền mặt không?"],
    "세금 납부 기한을 연장할 수 있나요?": ["갑자기 소득이 줄어서 이번 달에 납부하기 어려워요. 세금 납부 기한을 연장할 수 있나요?","Thu nhập của tôi đột ngột giảm nên khó nộp thuế trong tháng này. Tôi có thể xin gia hạn thời hạn nộp thuế không?"],
    "영수증을 전자 문서로 보내 주세요.": ["회사 경비 처리를 해야 해서 영수증을 전자 문서로 보내 주세요.","Tôi cần làm thủ tục thanh toán chi phí công ty nên vui lòng gửi biên lai dưới dạng điện tử."],
    "환율이 바뀌면 알려 주세요.": ["달러를 환전할 예정이에요. 환율이 바뀌면 알려 주세요.","Tôi định đổi tiền sang đô la Mỹ. Vui lòng báo cho tôi khi tỷ giá thay đổi."],
    "자동 납부 계좌를 새 계좌로 옮겨야 해요.": ["기존 통장을 해지할 계획이라 자동 납부 계좌를 새 계좌로 옮겨야 해요.","Tôi định đóng tài khoản cũ nên cần chuyển các khoản thanh toán tự động sang tài khoản mới."],
    "이체가 완료되면 문자로 알려 주세요.": ["송금이 처리됐는지 바로 확인하고 싶어요. 이체가 완료되면 문자로 알려 주세요.","Tôi muốn biết ngay khi giao dịch chuyển tiền được xử lý. Khi chuyển khoản hoàn tất, vui lòng báo cho tôi qua tin nhắn."],
    // Batch 08: finance, travel and childcare.
    "월별 지출 내역을 확인하고 싶어요.": ["가계부를 쓰려고 하는데 월별 지출 내역을 확인하고 싶어요. 어디에서 볼 수 있나요?","Tôi định lập sổ chi tiêu gia đình nên muốn xem các khoản chi tiêu theo tháng. Tôi có thể xem ở đâu?"],
    "동전으로 바꿀 수 있는 기계가 있나요?": ["셀프 세탁방에서 사용할 동전이 필요한데, 동전으로 바꿀 수 있는 기계가 있나요?","Tôi cần tiền xu để dùng ở tiệm giặt tự phục vụ. Có máy nào đổi tiền thành tiền xu không?"],
    "공과금 납부가 두 번 처리된 것 같아요.": ["같은 전기 요금이 두 번 빠져나갔네요. 공과금 납부가 두 번 처리된 것 같아요.","Cùng một khoản tiền điện đã bị trừ hai lần. Có vẻ hóa đơn tiện ích đã được thanh toán hai lần."],
    "저축 목표액을 매달 자동으로 이체하고 싶어요.": ["월급날마다 돈을 따로 모으려고 해요. 저축 목표액을 매달 자동으로 이체하고 싶어요.","Tôi muốn để dành tiền vào mỗi ngày nhận lương. Tôi muốn tự động chuyển số tiền tiết kiệm đã đặt ra mỗi tháng."],
    "신분증을 꼭 가져와야 하나요?": ["통장을 새로 만들러 갈 건데 신분증을 꼭 가져와야 하나요?","Tôi định đến ngân hàng mở tài khoản mới. Tôi có nhất thiết phải mang theo giấy tờ tùy thân không?"],
    "송금받을 사람의 이름을 다시 확인해 주세요.": ["계좌 번호는 맞는 것 같은데 송금받을 사람의 이름을 다시 확인해 주세요.","Số tài khoản có vẻ đúng rồi, nhưng vui lòng kiểm tra lại tên người nhận tiền."],
    "청구 금액에 이의가 있어요.": ["제가 이용하지 않은 서비스까지 결제됐네요. 청구 금액에 이의가 있어요.","Tôi bị tính tiền cả dịch vụ mình không sử dụng. Tôi muốn khiếu nại về số tiền bị tính."],
    "수수료가 없는 계좌가 있나요?": ["매달 여러 번 돈을 이체해야 하는데 수수료가 없는 계좌가 있나요?","Tôi cần chuyển khoản nhiều lần mỗi tháng. Có tài khoản nào không mất phí không?"],
    "이 상품은 중도 해지해도 되나요?": ["급하게 돈이 필요할 수도 있어서 궁금해요. 이 상품은 중도 해지해도 되나요?","Tôi hỏi vì có thể sẽ cần tiền gấp. Tôi có thể tất toán sản phẩm này trước hạn không?"],
    "금융 상담을 예약하고 싶어요.": ["앞으로 결혼 자금을 어떻게 모을지 고민하고 있어요. 금융 상담을 예약하고 싶어요.","Tôi đang cân nhắc cách tiết kiệm tiền cho đám cưới. Tôi muốn đặt lịch tư vấn tài chính."],
    "조용한 쪽 객실로 배정해 주실 수 있나요?": ["제가 잠귀가 밝아서요. 조용한 쪽 객실로 배정해 주실 수 있나요?","Tôi rất dễ tỉnh giấc vì tiếng động. Anh chị có thể xếp cho tôi phòng ở khu vực yên tĩnh không?"],
    "체크인 전에 짐을 맡길 수 있나요?": ["아침 일찍 도착했는데 체크인 전에 짐을 맡길 수 있나요? 근처를 구경하고 오려고요.","Tôi đến từ sáng sớm. Tôi có thể gửi hành lý trước khi nhận phòng không? Tôi định đi tham quan quanh đây rồi quay lại."],
    "늦은 체크아웃이 가능한지 확인해 주세요.": ["비행기가 저녁에 출발해요. 늦은 체크아웃이 가능한지 확인해 주세요.","Máy bay của tôi khởi hành vào buổi tối. Vui lòng kiểm tra xem tôi có thể trả phòng muộn không."],
    "조식은 몇 시부터 제공되나요?": ["내일 아침 일찍 관광을 나갈 예정이에요. 조식은 몇 시부터 제공되나요?","Sáng mai tôi định đi tham quan sớm. Bữa sáng được phục vụ từ mấy giờ?"],
    "오늘은 객실 청소를 건너뛰어 주세요.": ["오늘은 방에서 쉬려고 해요. 오늘은 객실 청소를 건너뛰어 주세요.","Hôm nay tôi định nghỉ ngơi trong phòng. Vui lòng không dọn phòng hôm nay."],
    "방에 여분의 베개를 가져다주실래요?": ["베개가 하나밖에 없네요. 방에 여분의 베개를 가져다주실래요?","Trong phòng chỉ có một chiếc gối. Anh chị có thể mang thêm gối đến phòng giúp tôi không?"],
    "방 열쇠가 작동하지 않아요.": ["카드를 여러 번 대 봤는데 방 열쇠가 작동하지 않아요. 확인 부탁드려요.","Tôi đã thử áp thẻ nhiều lần nhưng chìa khóa phòng không hoạt động. Vui lòng kiểm tra giúp tôi."],
    "예약자 이름을 바꾸고 싶어요.": ["제가 대신 예약했는데 친구가 먼저 도착할 거예요. 예약자 이름을 바꾸고 싶어요.","Tôi đặt phòng hộ, nhưng bạn tôi sẽ đến trước. Tôi muốn đổi tên người đặt phòng."],
    "예약 확인서를 다시 보내 주세요.": ["메일함을 찾아봐도 예약 내역이 없어요. 예약 확인서를 다시 보내 주세요.","Tôi tìm trong hộp thư mà không thấy thông tin đặt chỗ. Vui lòng gửi lại giấy xác nhận đặt phòng."],
    "전망이 좋은 방으로 바꿀 수 있나요?": ["추가 요금을 내도 괜찮아요. 전망이 좋은 방으로 바꿀 수 있나요?","Tôi có thể trả thêm phí. Tôi có thể đổi sang phòng có tầm nhìn đẹp không?"],
    "호텔까지 셔틀버스가 운행하나요?": ["기차역에 도착했는데 여기서 호텔까지 셔틀버스가 운행하나요?","Tôi đã đến ga tàu. Có xe buýt đưa đón từ đây đến khách sạn không?"],
    "공항에서 호텔까지 무료 픽업이 있나요?": ["공항에 밤늦게 도착할 예정이에요. 공항에서 호텔까지 무료 픽업이 있나요?","Tôi dự định đến sân bay vào đêm muộn. Có dịch vụ đón miễn phí từ sân bay đến khách sạn không?"],
    "항공편이 지연되어 도착이 늦을 것 같아요.": ["죄송하지만 항공편이 지연되어 도착이 늦을 것 같아요. 자정 이후에도 체크인할 수 있을까요?","Xin lỗi, chuyến bay bị chậm nên có lẽ tôi sẽ đến muộn. Tôi có thể nhận phòng sau nửa đêm không?"],
    "기내 반입 가방 크기를 확인해 주세요.": ["이 가방을 비행기에 가지고 타고 싶어요. 기내 반입 가방 크기를 확인해 주세요.","Tôi muốn mang chiếc túi này lên máy bay. Vui lòng kiểm tra kích thước hành lý xách tay giúp tôi."],
    "좌석을 통로 쪽으로 바꿀 수 있나요?": ["비행 중에 자주 일어나야 해서요. 좌석을 통로 쪽으로 바꿀 수 있나요?","Tôi cần đứng dậy thường xuyên trong chuyến bay. Tôi có thể đổi sang ghế cạnh lối đi không?"],
    "특별식 요청이 예약에 반영됐나요?": ["고기를 먹지 않아서 채식 기내식을 신청했어요. 특별식 요청이 예약에 반영됐나요?","Tôi không ăn thịt nên đã yêu cầu suất ăn chay trên máy bay. Yêu cầu suất ăn đặc biệt đã được ghi nhận trong đặt chỗ chưa?"],
    "탑승 시작 시간이 언제예요?": ["화장실에 잠깐 다녀오려고 하는데 탑승 시작 시간이 언제예요?","Tôi định đi vệ sinh một lát. Mấy giờ bắt đầu lên máy bay?"],
    "환승할 때 보안 검색을 다시 받아야 하나요?": ["다른 나라를 경유해서 목적지로 가는 비행기예요. 환승할 때 보안 검색을 다시 받아야 하나요?","Chuyến bay này quá cảnh ở một nước khác trước khi đến điểm cuối. Khi nối chuyến, tôi có phải qua kiểm tra an ninh lần nữa không?"],
    "면세품을 찾는 곳이 어디인가요?": ["인터넷 면세점에서 화장품을 주문했어요. 면세품을 찾는 곳이 어디인가요?","Tôi đã đặt mỹ phẩm tại cửa hàng miễn thuế trực tuyến. Tôi nhận hàng miễn thuế ở đâu?"],
    "여행 일정표를 인쇄해 주실 수 있나요?": ["휴대폰 배터리가 거의 없어서요. 여행 일정표를 인쇄해 주실 수 있나요?","Điện thoại tôi sắp hết pin. Anh chị có thể in lịch trình chuyến đi giúp tôi không?"],
    "예약 취소 수수료가 얼마예요?": ["갑자기 출장 일정이 생겨서 여행을 못 갈 수도 있어요. 예약 취소 수수료가 얼마예요?","Tôi có lịch công tác đột xuất nên có thể không đi du lịch được. Phí hủy đặt chỗ là bao nhiêu?"],
    "날씨 때문에 투어가 취소됐나요?": ["아침부터 바람이 아주 강하네요. 날씨 때문에 투어가 취소됐나요?","Từ sáng gió đã rất mạnh. Chuyến tham quan bị hủy vì thời tiết phải không?"],
    "체크인하려면 여권이 필요해요?": ["여권을 가방 깊숙이 넣어 뒀는데 체크인하려면 여권이 필요해요?","Tôi để hộ chiếu sâu trong túi. Tôi có cần hộ chiếu để nhận phòng không?"],
    "이 짐은 깨지기 쉬우니 조심해 주세요.": ["가방 안에 유리로 된 기념품이 있어요. 이 짐은 깨지기 쉬우니 조심해 주세요.","Trong túi có đồ lưu niệm bằng thủy tinh. Hành lý này có đồ dễ vỡ, xin hãy cẩn thận."],
    "수하물이 나오지 않았어요.": ["컨베이어 벨트가 멈췄는데 제 수하물이 나오지 않았어요. 어디에 신고하면 되나요?","Băng chuyền đã dừng mà hành lý của tôi vẫn chưa ra. Tôi nên trình báo ở đâu?"],
    "여행용 어댑터를 빌릴 수 있나요?": ["충전기 플러그가 콘센트에 맞지 않아요. 여행용 어댑터를 빌릴 수 있나요?","Phích cắm bộ sạc không vừa ổ điện. Tôi có thể mượn bộ chuyển đổi ổ cắm du lịch không?"],
    "이 근처에 환전소가 있나요?": ["시장에 가려면 현지 돈이 필요해요. 이 근처에 환전소가 있나요?","Tôi cần tiền địa phương để đi chợ. Gần đây có quầy đổi tiền không?"],
    "관광지 입장료가 포함돼 있나요?": ["이 일일 투어 요금에 관광지 입장료가 포함돼 있나요? 아니면 따로 내야 하나요?","Giá tour một ngày này đã bao gồm vé vào cửa các điểm tham quan chưa? Hay tôi phải trả riêng?"],
    "객실에 금고가 있나요?": ["외출할 때 여권과 귀중품을 안전하게 보관하고 싶어요. 객실에 금고가 있나요?","Tôi muốn cất hộ chiếu và đồ quý giá an toàn khi ra ngoài. Trong phòng có két sắt không?"],
    "체크아웃 후에도 짐을 보관해 주시나요?": ["오후에 공항으로 갈 예정인데 체크아웃 후에도 짐을 보관해 주시나요?","Tôi định ra sân bay vào buổi chiều. Sau khi trả phòng, khách sạn vẫn giữ hành lý giúp tôi chứ?"],
    "아이 하원 시간이 바뀌었어요.": ["이번 주부터 오후 네 시에 데리러 가야 해요. 아이 하원 시간이 바뀌었어요.","Từ tuần này phải đến đón con lúc bốn giờ chiều. Giờ tan học của bé đã thay đổi."],
    "오늘은 할머니가 아이를 데리러 갈 거예요.": ["제가 늦게 퇴근해서 오늘은 할머니가 아이를 데리러 갈 거예요. 선생님께 미리 말씀드릴게요.","Vì tôi tan làm muộn nên hôm nay bà sẽ đi đón bé. Tôi sẽ báo trước với cô giáo."],
    "알림장을 확인하고 서명했어요.": ["선생님, 어제 보내 주신 알림장을 확인하고 서명했어요. 오늘 가방에 넣어 보냈습니다.","Thưa cô, tôi đã xem và ký vào sổ thông báo cô gửi hôm qua. Hôm nay tôi đã bỏ vào cặp cho bé mang đi."],
    "준비물을 내일까지 보내 주세요.": ["모레 미술 시간에 색종이와 풀이 필요해요. 준비물을 내일까지 보내 주세요.","Buổi học mỹ thuật ngày kia cần giấy màu và keo dán. Vui lòng gửi đồ dùng cần chuẩn bị chậm nhất vào ngày mai."],
    "아이가 우유 알레르기가 있어요.": ["간식을 주실 때 성분을 꼭 확인해 주세요. 아이가 우유 알레르기가 있어요.","Khi cho bé ăn vặt, vui lòng kiểm tra kỹ thành phần. Con tôi bị dị ứng sữa."],
    "낮잠 이불은 매주 금요일에 가져가요.": ["주말에 세탁해야 해서 낮잠 이불은 매주 금요일에 가져가요.","Tôi cần giặt chăn vào cuối tuần nên mang chăn ngủ trưa về vào thứ Sáu hằng tuần."],
    "열이 있어서 오늘은 어린이집에 못 가요.": ["선생님, 아이가 열이 있어서 오늘은 어린이집에 못 가요. 병원에 다녀오겠습니다.","Thưa cô, bé bị sốt nên hôm nay không thể đến nhà trẻ. Tôi sẽ đưa bé đi khám."],
    "아이에게 약을 먹인 시간을 적어 두었어요.": ["진료받을 때 의사 선생님께 보여 드리려고 아이에게 약을 먹인 시간을 적어 두었어요.","Tôi đã ghi lại giờ cho bé uống thuốc để đưa bác sĩ xem khi đi khám."],
    "부모 상담 시간을 예약하고 싶어요.": ["아이가 친구들과 잘 지내는지 궁금해요. 부모 상담 시간을 예약하고 싶어요.","Tôi muốn biết con mình có hòa thuận với các bạn không. Tôi muốn đặt lịch trao đổi giữa phụ huynh và giáo viên."],
    "수업이 끝난 뒤 돌봄 교실에 있나요?": ["제가 다섯 시쯤 학교에 도착할 것 같아요. 수업이 끝난 뒤 돌봄 교실에 있나요?","Có lẽ tôi sẽ đến trường khoảng năm giờ. Sau giờ học, bé có ở lớp trông trẻ không?"],
    // Batch 09: childcare and hobbies.
    "아이 신발이 바뀐 것 같아요.": ["집에 와서 보니 아이 신발이 바뀐 것 같아요. 어린이집에 같은 신발을 신는 친구가 있나요?","Về đến nhà tôi mới thấy có vẻ giày của bé bị đổi nhầm. Ở nhà trẻ có bạn nào đi giày giống bé không?"],
    "새 학기 준비물 목록을 받을 수 있나요?": ["미리 학용품을 사 두려고 해요. 새 학기 준비물 목록을 받을 수 있나요?","Tôi muốn mua sẵn đồ dùng học tập. Tôi có thể nhận danh sách đồ dùng cần chuẩn bị cho học kỳ mới không?"],
    "이 음식은 너무 매워서 아이가 못 먹어요.": ["이 음식은 너무 매워서 아이가 못 먹어요. 맵지 않은 반찬도 있나요?","Món này cay quá nên bé không ăn được. Có món ăn kèm nào không cay không?"],
    "아이가 혼자 옷을 입도록 기다려 주세요.": ["시간이 조금 걸려도 괜찮아요. 아이가 혼자 옷을 입도록 기다려 주세요.","Mất thêm chút thời gian cũng không sao. Xin hãy kiên nhẫn chờ bé tự mặc quần áo."],
    "오늘은 조금 일찍 데리러 갈게요.": ["오후에 아이 치과 예약이 있어서 오늘은 조금 일찍 데리러 갈게요.","Chiều nay con tôi có lịch hẹn nha khoa nên hôm nay tôi sẽ đến đón bé sớm hơn một chút."],
    "아이가 친구와 다퉜다고 들었어요.": ["선생님, 아이가 친구와 다퉜다고 들었어요. 무슨 일이 있었는지 알려 주실 수 있나요?","Thưa cô, tôi nghe nói con đã cãi nhau với bạn. Cô có thể cho tôi biết đã xảy ra chuyện gì không?"],
    "숙제를 다 했는지 같이 확인해 주세요.": ["제가 저녁을 준비하는 동안 아이가 숙제를 다 했는지 같이 확인해 주세요.","Trong lúc tôi chuẩn bị bữa tối, hãy cùng bé kiểm tra xem đã làm xong bài tập chưa."],
    "방과 후에 피아노 학원에 가요.": ["우리 딸은 월요일마다 방과 후에 피아노 학원에 가요.","Con gái tôi đến lớp học piano sau giờ học vào mỗi thứ Hai."],
    "아이가 열이 나면 바로 전화해 주세요.": ["아침에는 괜찮았는데 혹시 아이가 열이 나면 바로 전화해 주세요. 제가 데리러 갈게요.","Buổi sáng bé vẫn khỏe, nhưng nếu bé bị sốt thì xin gọi ngay cho tôi. Tôi sẽ đến đón bé."],
    "사진 촬영 동의서를 제출할게요.": ["학교 행사 때 사진을 찍는다고 하셨죠? 오늘 사진 촬영 동의서를 제출할게요.","Cô nói sẽ chụp ảnh trong sự kiện của trường phải không ạ? Hôm nay tôi sẽ nộp giấy đồng ý chụp ảnh."],
    "이번 주 소풍 장소가 어디예요?": ["아이에게 어떤 옷을 입힐지 고민 중이에요. 이번 주 소풍 장소가 어디예요?","Tôi đang cân nhắc nên cho bé mặc gì. Địa điểm dã ngoại tuần này ở đâu?"],
    "도시락을 냉장고에 넣어 주세요.": ["날씨가 더우니까 점심시간까지 도시락을 냉장고에 넣어 주세요.","Trời nóng nên vui lòng để hộp cơm trong tủ lạnh cho đến giờ ăn trưa."],
    "아이에게 여벌 옷을 한 벌 더 챙겨 주세요.": ["내일은 물놀이를 할 예정이니 아이에게 여벌 옷을 한 벌 더 챙겨 주세요.","Ngày mai các bé sẽ chơi dưới nước, xin chuẩn bị thêm một bộ quần áo dự phòng cho bé."],
    "아이가 잠들 때까지 책을 읽어 줬어요.": ["아이가 무서운 꿈을 꿨다고 해서 아이가 잠들 때까지 책을 읽어 줬어요.","Bé nói vừa gặp ác mộng nên tôi đọc sách cho bé nghe đến khi bé ngủ."],
    "아이 돌봄 서비스를 알아보고 있어요.": ["다음 달부터 맞벌이를 하게 돼서 아이 돌봄 서비스를 알아보고 있어요.","Từ tháng sau cả hai vợ chồng đều đi làm nên tôi đang tìm hiểu dịch vụ trông trẻ."],
    "예방접종 확인서를 가져왔어요.": ["어린이집 입소에 필요하다고 해서 예방접종 확인서를 가져왔어요.","Tôi nghe nói cần giấy này khi cho bé vào nhà trẻ nên đã mang giấy xác nhận tiêm chủng đến."],
    "새 담임 선생님과 인사했어요.": ["오늘 학부모 모임에 갔다가 새 담임 선생님과 인사했어요.","Hôm nay tôi đến buổi họp phụ huynh và chào hỏi giáo viên chủ nhiệm mới."],
    "아이가 스스로 정리하도록 격려했어요.": ["장난감을 대신 치워 주기보다는 아이가 스스로 정리하도록 격려했어요.","Thay vì dọn đồ chơi hộ, tôi khuyến khích bé tự thu dọn."],
    "가족 행사 때문에 하루 결석할게요.": ["선생님, 다음 주 월요일은 가족 행사 때문에 하루 결석할게요.","Thưa cô, thứ Hai tuần sau bé sẽ nghỉ học một ngày vì gia đình có việc."],
    "아이의 알레르기 정보를 다시 전달할게요.": ["담당 선생님이 바뀌었다고 들었어요. 아이의 알레르기 정보를 다시 전달할게요.","Tôi nghe nói giáo viên phụ trách đã thay đổi. Tôi sẽ cung cấp lại thông tin dị ứng của bé."],
    "초보자 강습이 따로 있나요?": ["수영을 한 번도 배운 적이 없는데 초보자 강습이 따로 있나요?","Tôi chưa từng học bơi. Có lớp hướng dẫn riêng cho người mới bắt đầu không?"],
    "운동화를 꼭 신어야 해요?": ["실내 체육관에서 운동할 때는 운동화를 꼭 신어야 해요?","Khi tập trong nhà thi đấu, có nhất thiết phải mang giày thể thao không?"],
    "수업 시작 전에 준비 운동을 할게요.": ["몸이 아직 뻣뻣해서 수업 시작 전에 준비 운동을 할게요.","Cơ thể tôi vẫn còn hơi cứng nên tôi sẽ khởi động trước khi lớp học bắt đầu."],
    "라켓을 하루 동안 빌릴 수 있나요?": ["오늘 처음 배드민턴을 치러 왔는데 라켓을 하루 동안 빌릴 수 있나요?","Hôm nay tôi đến chơi cầu lông lần đầu. Tôi có thể mượn vợt trong một ngày không?"],
    "오늘은 무릎이 아파서 쉬고 싶어요.": ["내일 상태를 보고 다시 운동할게요. 오늘은 무릎이 아파서 쉬고 싶어요.","Ngày mai tôi sẽ xem tình trạng thế nào rồi tập lại. Hôm nay đầu gối tôi đau nên muốn nghỉ."],
    "다음 경기 일정을 단체방에 올려 주세요.": ["오늘 모임에 못 온 사람들도 볼 수 있게 다음 경기 일정을 단체방에 올려 주세요.","Vui lòng đăng lịch trận đấu tiếp theo lên nhóm chat để những người không đến buổi gặp hôm nay cũng xem được."],
    "회원권을 한 달 더 연장할게요.": ["이 헬스장이 집에서 가까워서 편해요. 회원권을 한 달 더 연장할게요.","Phòng tập này gần nhà nên rất tiện. Tôi sẽ gia hạn thẻ hội viên thêm một tháng."],
    "악기 조율을 부탁드려도 될까요?": ["기타 소리가 평소와 조금 달라요. 악기 조율을 부탁드려도 될까요?","Tiếng đàn ghi-ta hơi khác bình thường. Tôi có thể nhờ anh chị chỉnh dây đàn giúp không?"],
    "연습실을 한 시간 예약했어요.": ["공연을 앞두고 노래를 맞춰 보려고 연습실을 한 시간 예약했어요.","Để tập hát cùng nhau trước buổi biểu diễn, tôi đã đặt phòng tập trong một giờ."],
    "이 곡의 박자를 천천히 알려 주세요.": ["중간 부분에서 자꾸 박자를 놓쳐요. 이 곡의 박자를 천천히 알려 주세요.","Tôi cứ bị lỡ nhịp ở đoạn giữa. Xin hướng dẫn nhịp của bản nhạc này thật chậm."],
    "사진 동아리에서 야외 촬영을 가요.": ["이번 주 토요일에 사진 동아리에서 야외 촬영을 가요. 카메라를 챙겨야겠어요.","Thứ Bảy tuần này, câu lạc bộ nhiếp ảnh sẽ đi chụp ảnh ngoài trời. Tôi phải chuẩn bị máy ảnh."],
    "뜨개질 도안을 한 장 더 받을 수 있나요?": ["친구도 같은 목도리를 만들어 보고 싶대요. 뜨개질 도안을 한 장 더 받을 수 있나요?","Bạn tôi cũng muốn thử đan chiếc khăn choàng giống vậy. Tôi có thể nhận thêm một bản mẫu đan nữa không?"],
    "식물에 물을 며칠마다 줘야 하나요?": ["처음 키워 보는 식물이라 잘 모르겠어요. 식물에 물을 며칠마다 줘야 하나요?","Đây là lần đầu tôi trồng loại cây này nên chưa biết rõ. Mấy ngày thì nên tưới cây một lần?"],
    "책 모임에서 다음 달 책을 정했어요.": ["어제 책 모임에서 다음 달 책을 정했어요. 주말에 서점에 가서 사려고요.","Hôm qua nhóm đọc sách đã chọn sách cho tháng tới. Tôi định đến hiệu sách mua vào cuối tuần."],
    "보드게임 규칙을 먼저 설명해 주세요.": ["저는 이 게임을 처음 해 봐요. 보드게임 규칙을 먼저 설명해 주세요.","Đây là lần đầu tôi chơi trò này. Vui lòng giải thích luật trò chơi trước nhé."],
    "낚시 허가증이 필요한 장소인가요?": ["친구와 주말에 여기서 낚시를 하려고 하는데 낚시 허가증이 필요한 장소인가요?","Tôi định câu cá ở đây với bạn vào cuối tuần. Địa điểm này có cần giấy phép câu cá không?"],
    "자전거 타이어에 바람이 빠졌어요.": ["페달을 밟아도 잘 나가지 않아서 보니 자전거 타이어에 바람이 빠졌어요.","Tôi đạp mà xe không chạy tốt, kiểm tra thì thấy lốp xe đạp bị xì hơi."],
    "수영장 레인별 이용 시간을 확인하고 싶어요.": ["자유 수영을 할 수 있는 레인을 찾고 있어요. 수영장 레인별 이용 시간을 확인하고 싶어요.","Tôi đang tìm làn dành cho bơi tự do. Tôi muốn xem giờ sử dụng của từng làn trong hồ bơi."],
    "경기 결과를 기록해 둘게요.": ["오늘은 제가 점수판을 맡았으니 경기 결과를 기록해 둘게요.","Hôm nay tôi phụ trách bảng điểm nên tôi sẽ ghi lại kết quả trận đấu."],
    "공연 리허설은 몇 시에 시작해요?": ["무대 의상을 미리 준비해야 하는데 공연 리허설은 몇 시에 시작해요?","Tôi cần chuẩn bị trước trang phục biểu diễn. Buổi diễn tập bắt đầu lúc mấy giờ?"],
    "좌석에서 무대가 잘 보이나요?": ["뒤쪽 자리는 조금 저렴하네요. 그 좌석에서 무대가 잘 보이나요?","Ghế phía sau rẻ hơn một chút nhỉ. Từ chỗ ngồi đó có nhìn rõ sân khấu không?"],
    "단체 사진을 찍기 전에 줄을 맞춰 주세요.": ["키가 큰 분들은 뒤쪽에 서 주세요. 단체 사진을 찍기 전에 줄을 맞춰 주세요.","Những người cao xin đứng phía sau. Vui lòng xếp hàng ngay ngắn trước khi chụp ảnh tập thể."],
    "장비를 사용한 뒤 제자리에 놓아 주세요.": ["다른 회원들도 쉽게 찾을 수 있도록 장비를 사용한 뒤 제자리에 놓아 주세요.","Sau khi sử dụng, vui lòng đặt thiết bị về chỗ cũ để các hội viên khác dễ tìm."],
    "체험 수업을 한 번 받아 보고 싶어요.": ["정식으로 등록하기 전에 체험 수업을 한 번 받아 보고 싶어요.","Trước khi đăng ký chính thức, tôi muốn thử tham gia một buổi học trải nghiệm."],
    "참가 신청 마감이 언제예요?": ["이번 마라톤 대회에 나가려고 하는데 참가 신청 마감이 언제예요?","Tôi định tham gia giải chạy marathon lần này. Hạn đăng ký tham gia là khi nào?"],
    "자원봉사자로 행사에 참여할게요.": ["이번 동네 축제에서는 안내를 도울 수 있어요. 자원봉사자로 행사에 참여할게요.","Tôi có thể hỗ trợ hướng dẫn khách tại lễ hội khu phố lần này. Tôi sẽ tham gia sự kiện với tư cách tình nguyện viên."],
    "산책로에서는 반려견 목줄을 착용해 주세요.": ["이곳은 어린아이들도 많이 다니는 곳입니다. 산책로에서는 반려견 목줄을 착용해 주세요.","Nhiều trẻ nhỏ cũng đi qua khu vực này. Vui lòng đeo dây dắt cho chó cưng khi đi trên lối dạo bộ."],
    "이 운동은 하루에 몇 세트 하면 돼요?": ["집에서도 배운 동작을 연습하고 싶은데 이 운동은 하루에 몇 세트 하면 돼요?","Tôi muốn tập lại động tác đã học ở nhà. Bài tập này nên thực hiện mấy hiệp mỗi ngày?"],
    "물을 마시며 잠깐 쉬었다 갈게요.": ["오르막길을 계속 걸었더니 숨이 차네요. 물을 마시며 잠깐 쉬었다 갈게요.","Tôi đi lên dốc liên tục nên hơi hụt hơi. Tôi sẽ uống nước và nghỉ một lát rồi đi tiếp."],
    "취미 모임에 처음 참여해도 괜찮나요?": ["혼자 가는 거라 아는 사람이 없어요. 취미 모임에 처음 참여해도 괜찮나요?","Tôi đi một mình nên không quen ai cả. Tôi tham gia nhóm sở thích lần đầu có được không?"],
    // Batch 10: emergency situations and healthcare.
    "기상 특보가 발효됐는지 확인해 주세요.": ["오늘 오후에 배를 타고 섬에 갈 예정이에요. 출발하기 전에 기상 특보가 발효됐는지 확인해 주세요.","Chiều nay chúng tôi dự định đi tàu ra đảo. Trước khi khởi hành, vui lòng kiểm tra xem cảnh báo thời tiết đặc biệt đã có hiệu lực chưa."],
    "폭우가 그칠 때까지 건물 안에서 기다리세요.": ["이 건물은 안전하고 침수 위험도 없어요. 폭우가 그칠 때까지 건물 안에서 기다리세요.","Tòa nhà này an toàn và không có nguy cơ ngập lụt. Hãy đợi bên trong cho đến khi mưa lớn tạnh."],
    "침수된 도로로 들어가지 마세요.": ["앞쪽 도로가 물에 잠겼습니다. 침수된 도로로 들어가지 마세요. 다른 길을 이용해 주세요.","Đoạn đường phía trước đã bị ngập. Đừng đi vào đường bị ngập. Vui lòng đi đường khác."],
    "정전이 되면 손전등을 사용하세요.": ["비상용 손전등은 현관 옆에 있어요. 정전이 되면 손전등을 사용하세요.","Đèn pin khẩn cấp ở cạnh cửa ra vào. Khi mất điện, hãy dùng đèn pin."],
    "가스 냄새가 나면 밸브를 잠그고 밖으로 나가세요.": ["안전하게 밸브를 잠글 수 있는 상황이라면 이렇게 행동하세요. 가스 냄새가 나면 밸브를 잠그고 밖으로 나가세요. 안전한 곳에서 가스 회사에 연락하세요.","Nếu có thể khóa van một cách an toàn, hãy làm như sau. Khi ngửi thấy mùi gas, hãy khóa van rồi ra ngoài. Hãy liên hệ với công ty gas từ nơi an toàn."],
    "연기가 보여서 소방서에 신고했어요.": ["길 건너편 건물에서 연기가 보여서 소방서에 신고했어요. 저는 안전한 곳으로 이동했어요.","Tôi thấy khói bốc lên từ tòa nhà bên kia đường nên đã báo cho lực lượng cứu hỏa. Tôi đã di chuyển đến nơi an toàn."],
    "다친 사람이 있으니 구급차를 불러 주세요.": ["여기 계단에서 사람이 넘어졌어요. 다친 사람이 있으니 구급차를 불러 주세요.","Có người bị ngã ở cầu thang này. Có người bị thương, xin gọi xe cứu thương."],
    "안전한 대피 장소가 어디인가요?": ["대피 안내 방송을 들었는데 이 지역이 낯설어요. 안전한 대피 장소가 어디인가요?","Tôi nghe thông báo sơ tán nhưng không quen khu vực này. Nơi sơ tán an toàn ở đâu?"],
    "비상구를 막지 말아 주세요.": ["이 상자들은 창고로 옮겨 주세요. 비상구를 막지 말아 주세요.","Vui lòng chuyển những thùng này vào kho. Đừng chắn lối thoát hiểm."],
    "여진에 대비해 넓은 곳으로 이동하세요.": ["흔들림이 멈췄고 밖으로 안전하게 나갈 수 있습니다. 여진에 대비해 넓은 곳으로 이동하세요.","Rung lắc đã dừng và có thể ra ngoài an toàn. Hãy di chuyển đến nơi trống trải để đề phòng dư chấn."],
    "바람이 강하니 간판 아래에 서 있지 마세요.": ["택시를 기다리신다면 안전한 건물 안에서 기다려 주세요. 바람이 강하니 간판 아래에 서 있지 마세요.","Nếu đang đợi taxi, xin hãy đợi bên trong một tòa nhà an toàn. Gió mạnh, đừng đứng dưới biển hiệu."],
    "번개가 치면 나무 밑에 있지 마세요.": ["번개가 치면 나무 밑에 있지 마세요. 가까운 안전한 건물 안으로 들어가세요.","Khi có sét, đừng đứng dưới gốc cây. Hãy vào một tòa nhà an toàn gần đó."],
    "도로가 얼어서 차량이 미끄러져요.": ["밤새 기온이 영하로 내려갔어요. 도로가 얼어서 차량이 미끄러져요.","Nhiệt độ xuống dưới 0 độ suốt đêm. Mặt đường đóng băng khiến xe cộ bị trượt."],
    "폭설 때문에 버스 운행이 중단됐어요.": ["정류장 안내판을 보니 폭설 때문에 버스 운행이 중단됐어요. 오늘 약속은 미뤄야겠어요.","Tôi xem bảng thông báo ở trạm xe buýt và thấy xe đã ngừng chạy vì tuyết rơi dày. Có lẽ tôi phải hoãn cuộc hẹn hôm nay."],
    "실종된 사람의 인상착의를 알려 드릴게요.": ["최근에 찍은 사진이 여기 있어요. 실종된 사람의 인상착의를 알려 드릴게요.","Đây là bức ảnh được chụp gần đây. Tôi sẽ mô tả ngoại hình và trang phục của người mất tích."],
    "경찰에 분실 신고를 하고 싶어요.": ["어제 시장에서 여권을 잃어버렸어요. 경찰에 분실 신고를 하고 싶어요.","Hôm qua tôi làm mất hộ chiếu ở chợ. Tôi muốn trình báo mất đồ với cảnh sát."],
    "사고 현장에 접근하지 말아 주세요.": ["경찰과 구조대가 현장에서 작업 중입니다. 사고 현장에 접근하지 말아 주세요.","Cảnh sát và đội cứu hộ đang làm việc tại hiện trường. Xin đừng đến gần hiện trường tai nạn."],
    "구조대가 도착할 때까지 환자를 움직이지 마세요.": ["환자가 숨을 쉬고 있고 주변에 즉각적인 위험은 없어요. 구조대가 도착할 때까지 환자를 움직이지 마세요. 구급상담원의 지시를 따라 주세요.","Người bị thương vẫn đang thở và xung quanh không có nguy hiểm tức thời. Đừng di chuyển người bị thương cho đến khi đội cứu hộ đến. Hãy làm theo hướng dẫn của nhân viên cấp cứu qua điện thoại."],
    "비상 연락망에 제 번호를 추가해 주세요.": ["제가 이번 달부터 야간 근무를 맡게 됐어요. 비상 연락망에 제 번호를 추가해 주세요.","Từ tháng này tôi phụ trách ca đêm. Vui lòng thêm số điện thoại của tôi vào danh sách liên lạc khẩn cấp."],
    "안전 점검이 끝날 때까지 출입을 제한합니다.": ["시설 내부에 파손된 부분이 발견되었습니다. 안전 점검이 끝날 때까지 출입을 제한합니다.","Đã phát hiện một số chỗ hư hỏng bên trong cơ sở. Việc ra vào sẽ bị hạn chế cho đến khi kiểm tra an toàn xong."],
    "지진 알림을 받으면 책상 밑으로 들어가세요.": ["교실에서 지진이 발생하면 몸을 보호해야 해요. 지진 알림을 받으면 책상 밑으로 들어가세요. 흔들리는 동안 머리를 보호하세요.","Nếu xảy ra động đất khi đang ở trong lớp, cần bảo vệ cơ thể. Khi nhận cảnh báo động đất, hãy chui xuống dưới bàn. Bảo vệ đầu trong lúc rung lắc."],
    "산불 연기가 보이면 반대 방향으로 대피하세요.": ["안내원이 등산객들에게 안전한 대피로를 가리키며 \"산불 연기가 보이면 반대 방향으로 대피하세요.\"라고 말했어요. 상황에 따라 대피 방향은 관계 기관의 안내를 따라야 합니다.","Nhân viên chỉ lối sơ tán an toàn cho những người leo núi và nói: \"Nếu thấy khói cháy rừng, hãy sơ tán theo hướng ngược lại.\" Tùy tình hình, cần đi theo hướng sơ tán do cơ quan chức năng hướng dẫn."],
    "도로 통제 구간을 피해 우회하세요.": ["교량 보수 공사로 앞쪽 도로를 이용할 수 없습니다. 도로 통제 구간을 피해 우회하세요.","Không thể đi qua đoạn đường phía trước vì đang sửa cầu. Hãy đi đường vòng để tránh đoạn đường bị phong tỏa."],
    "응급 처치 방법을 알려 주세요.": ["친구가 넘어져서 팔을 다쳤어요. 응급 처치 방법을 알려 주세요. 안내에 따라 돕겠습니다.","Bạn tôi bị ngã và bị thương ở tay. Xin hướng dẫn cách sơ cứu. Tôi sẽ giúp theo hướng dẫn."],
    "구급함이 어디 있는지 아세요?": ["종이에 손가락을 살짝 베었는데 구급함이 어디 있는지 아세요?","Tôi bị giấy cứa nhẹ vào ngón tay. Bạn có biết hộp sơ cứu ở đâu không?"],
    "물이 차오르기 전에 높은 곳으로 이동하세요.": ["강물이 빠르게 불어나고 있습니다. 물이 차오르기 전에 높은 곳으로 이동하세요. 통제된 길은 피하세요.","Mực nước sông đang dâng nhanh. Hãy di chuyển lên nơi cao trước khi nước dâng. Tránh những con đường đã bị phong tỏa."],
    "아이와 함께 대피소로 가고 있어요.": ["걱정하지 마세요. 지금 안내받은 길을 따라 아이와 함께 대피소로 가고 있어요.","Đừng lo. Bây giờ tôi đang cùng con đi theo tuyến đường được hướng dẫn đến nơi trú ẩn."],
    "안전 문자를 받으면 내용을 끝까지 확인하세요.": ["대피 장소와 통제 구역도 문자에 나올 수 있어요. 안전 문자를 받으면 내용을 끝까지 확인하세요.","Địa điểm sơ tán và khu vực bị phong tỏa cũng có thể được ghi trong tin nhắn. Khi nhận tin nhắn cảnh báo an toàn, hãy đọc hết nội dung."],
    "신고자의 위치를 정확히 말씀해 주세요.": ["구조 요청을 접수하겠습니다. 신고자의 위치를 정확히 말씀해 주세요. 사고 장소도 알려 주시겠어요?","Chúng tôi sẽ tiếp nhận yêu cầu cứu hộ. Vui lòng cho biết chính xác vị trí của người báo tin. Anh chị cũng có thể cho biết địa điểm xảy ra sự cố không?"],
    "피난 경로에 위험물이 있는지 확인해 주세요.": ["안전 담당자가 대피 훈련 전에 직원에게 \"피난 경로에 위험물이 있는지 확인해 주세요.\"라고 부탁했어요.","Trước buổi diễn tập sơ tán, người phụ trách an toàn nhờ nhân viên: \"Vui lòng kiểm tra xem có vật nguy hiểm trên lối thoát hiểm không.\""],
    "아침 약을 먹었는지 기억이 안 나요.": ["오늘은 일찍 출근하느라 정신이 없었어요. 아침 약을 먹었는지 기억이 안 나요. 어떻게 해야 할지 약사에게 물어볼게요.","Hôm nay tôi bận rộn vì đi làm sớm. Tôi không nhớ đã uống thuốc buổi sáng chưa. Tôi sẽ hỏi dược sĩ xem nên làm gì."],
    "식사 전에 혈당을 측정해 주세요.": ["의료진이 환자에게 \"식사 전에 혈당을 측정해 주세요. 측정한 수치는 기록해 두세요.\"라고 안내했어요.","Nhân viên y tế dặn bệnh nhân: \"Vui lòng đo đường huyết trước bữa ăn. Hãy ghi lại chỉ số đo được.\""],
    "검사 결과를 이메일로 받을 수 있나요?": ["다음 주에는 지방에 있을 예정이에요. 검사 결과를 이메일로 받을 수 있나요?","Tuần sau tôi dự định ở tỉnh khác. Tôi có thể nhận kết quả xét nghiệm qua email không?"],
    "진료 기록 사본을 발급받고 싶어요.": ["다른 병원에서도 진료를 받아 보려고 해요. 진료 기록 사본을 발급받고 싶어요.","Tôi định đi khám ở một bệnh viện khác nữa. Tôi muốn xin cấp bản sao hồ sơ khám bệnh."],
    "이 약은 공복에 먹어도 괜찮나요?": ["제가 아침을 자주 거르는데 이 약은 공복에 먹어도 괜찮나요?","Tôi thường bỏ bữa sáng. Tôi uống thuốc này khi bụng đói có được không?"],
    "복용 중인 약 목록을 가져왔어요.": ["선생님, 복용 중인 약 목록을 가져왔어요. 새로 처방받을 약과 함께 먹어도 되는지 확인해 주세요.","Thưa bác sĩ, tôi đã mang theo danh sách thuốc đang dùng. Xin kiểm tra xem có thể dùng cùng thuốc mới được kê không."],
    "예약 시간을 삼십 분 늦춰도 될까요?": ["버스가 늦게 와서 제시간에 도착하기 어려울 것 같아요. 예약 시간을 삼십 분 늦춰도 될까요?","Xe buýt đến muộn nên có lẽ tôi khó đến đúng giờ. Tôi có thể lùi giờ hẹn ba mươi phút không?"],
    "증상이 시작된 날짜를 알려 주세요.": ["진료실에서 의사가 환자에게 \"증상이 시작된 날짜를 알려 주세요.\"라고 말했어요.","Trong phòng khám, bác sĩ nói với bệnh nhân: \"Vui lòng cho biết ngày các triệu chứng bắt đầu.\""],
    "통증이 어느 부위에서 가장 심한가요?": ["의사가 허리와 다리 상태를 살펴보며 물었어요. \"통증이 어느 부위에서 가장 심한가요?\"","Bác sĩ kiểm tra vùng lưng và chân rồi hỏi: \"Cơn đau nghiêm trọng nhất ở bộ phận nào?\""],
    "알레르기 반응이 있으면 즉시 중단하세요.": ["약사가 새로 쓰는 연고에 대해 \"알레르기 반응이 있으면 즉시 중단하세요.\"라고 설명했어요. 호흡이 힘들어지면 응급 도움을 요청하라고도 했어요.","Dược sĩ giải thích về loại thuốc mỡ mới: \"Nếu có phản ứng dị ứng, hãy ngừng sử dụng ngay.\" Dược sĩ cũng dặn phải gọi cấp cứu nếu thấy khó thở."],
    "오늘은 무리하지 말고 가볍게 걸어요.": ["산책을 나온 친구가 어제 많이 걸어서 피곤하다고 했어요. 오늘은 무리하지 말고 가볍게 걸어요.","Bạn đi dạo cùng tôi nói rằng hôm qua đã đi bộ nhiều nên thấy mệt. Hôm nay đừng cố sức, chúng ta đi bộ nhẹ nhàng thôi."],
    "운동 후에는 종아리를 천천히 늘려 주세요.": ["강사님이 운동을 마친 수강생들에게 \"운동 후에는 종아리를 천천히 늘려 주세요.\"라고 안내했어요.","Huấn luyện viên hướng dẫn các học viên vừa tập xong: \"Sau khi tập, hãy từ từ giãn cơ bắp chân.\""],
    "물리 치료 예약을 변경하고 싶어요.": ["회사에 갑자기 회의가 잡혔어요. 물리 치료 예약을 변경하고 싶어요.","Công ty đột nhiên có cuộc họp. Tôi muốn đổi lịch vật lý trị liệu."],
    "다음 검사 전에 금식해야 하나요?": ["다음 주에 혈액 검사를 받기로 했는데 다음 검사 전에 금식해야 하나요?","Tôi đã hẹn xét nghiệm máu vào tuần sau. Tôi có cần nhịn ăn trước lần xét nghiệm tiếp theo không?"],
    "혈압을 다시 한번 재 주세요.": ["급하게 뛰어와서 아직 숨이 차요. 조금 쉬었다가 혈압을 다시 한번 재 주세요.","Tôi vừa chạy vội đến nên vẫn còn thở gấp. Sau khi tôi nghỉ một lát, vui lòng đo lại huyết áp."],
    "최근에 잠을 잘 못 자고 있어요.": ["최근에 잠을 잘 못 자고 있어요. 새벽에 자주 깨고 다시 잠들기가 어려워요.","Gần đây tôi ngủ không ngon. Tôi thường tỉnh giấc lúc gần sáng và khó ngủ lại."],
    "오른쪽 어깨가 움직일 때 아파요.": ["오른쪽 어깨가 움직일 때 아파요. 특히 옷을 입으려고 팔을 들어 올릴 때 통증이 심해요.","Vai phải của tôi đau khi cử động. Đặc biệt, cơn đau nặng hơn khi tôi nâng tay lên để mặc áo."],
    "처방된 연고를 하루 두 번 바르세요.": ["의사가 이번에 받은 연고의 사용법을 설명했어요. \"처방된 연고를 하루 두 번 바르세요.\"","Bác sĩ giải thích cách sử dụng loại thuốc mỡ vừa kê: \"Hãy bôi thuốc mỡ được kê hai lần mỗi ngày.\""],
    "기침이 심해져서 다시 진료받으러 왔어요.": ["지난주에 여기서 진료를 받았는데 기침이 심해져서 다시 진료받으러 왔어요.","Tuần trước tôi đã khám ở đây, nhưng cơn ho trở nặng nên tôi quay lại khám."],
    "운동 전후에 물을 충분히 마셔요.": ["저는 운동할 때 물병을 꼭 챙겨요. 운동 전후에 물을 충분히 마셔요.","Khi đi tập, tôi luôn mang theo bình nước. Tôi uống đủ nước trước và sau khi tập."],
    // Batch 11: healthcare, digital communication and public services.
    "오늘 몸 상태를 점수로 기록해 볼게요.": ["어제보다 피곤한 것 같아요. 오늘 몸 상태를 점수로 기록해 볼게요.","Hôm nay tôi có vẻ mệt hơn hôm qua. Tôi sẽ thử ghi lại tình trạng sức khỏe hôm nay bằng điểm số."],
    "식단에서 나트륨을 줄이고 싶어요.": ["평소에 국물 요리를 많이 먹는 편이에요. 식단에서 나트륨을 줄이고 싶어요.","Tôi thường ăn nhiều món có nước dùng. Tôi muốn giảm natri trong chế độ ăn."],
    "검사 전에 액세서리를 빼 주세요.": ["촬영실에 들어가기 전 의료진이 안내했어요. \"검사 전에 액세서리를 빼 주세요.\"","Trước khi vào phòng chụp, nhân viên y tế hướng dẫn: \"Vui lòng tháo các phụ kiện trước khi kiểm tra.\""],
    "예방접종 후에는 잠시 대기해 주세요.": ["간호사가 접종을 마친 환자에게 \"예방접종 후에는 잠시 대기해 주세요.\"라고 안내했어요.","Y tá dặn người vừa được tiêm: \"Vui lòng ở lại chờ một lát sau khi tiêm chủng.\""],
    "이 증상이 약 부작용일 수 있나요?": ["새로 처방받은 약을 먹기 시작한 뒤로 어지러워요. 이 증상이 약 부작용일 수 있나요?","Từ khi bắt đầu uống thuốc mới được kê, tôi thấy chóng mặt. Triệu chứng này có thể là tác dụng phụ của thuốc không?"],
    "환자 이름과 생년월일을 확인해 주세요.": ["검체에 라벨을 붙이기 전에 환자 이름과 생년월일을 확인해 주세요.","Trước khi dán nhãn lên mẫu xét nghiệm, vui lòng xác nhận tên và ngày sinh của bệnh nhân."],
    "휴식 시간을 조금 더 늘려도 될까요?": ["아직 숨이 많이 차요. 휴식 시간을 조금 더 늘려도 될까요?","Tôi vẫn còn thở khá gấp. Tôi có thể nghỉ thêm một chút không?"],
    "통증이 가라앉을 때까지 찜질해 주세요.": ["의사가 이번 부상에 맞는 찜질 방법과 시간을 설명한 뒤 \"통증이 가라앉을 때까지 찜질해 주세요.\"라고 말했어요. 정해진 시간과 간격을 지키라고 덧붙였어요.","Sau khi giải thích cách chườm và thời gian chườm phù hợp với chấn thương này, bác sĩ nói: \"Vui lòng chườm cho đến khi cơn đau dịu xuống.\" Bác sĩ cũng dặn tuân thủ thời gian và khoảng cách giữa các lần chườm."],
    "운동 강도를 한 단계 낮춰 주세요.": ["지금 속도로는 계속하기 힘들어요. 운동 강도를 한 단계 낮춰 주세요.","Tôi khó tiếp tục với tốc độ hiện tại. Vui lòng giảm cường độ tập xuống một mức."],
    "응급 연락처가 바뀌었어요.": ["가족의 휴대폰 번호가 바뀌어서 응급 연락처가 바뀌었어요. 등록 정보를 수정하고 싶어요.","Số điện thoại của người nhà đã thay đổi nên thông tin liên lạc khẩn cấp cũng thay đổi. Tôi muốn sửa thông tin đã đăng ký."],
    "화면 밝기를 조금 낮춰 주세요.": ["불을 끄니까 화면이 너무 눈부셔요. 화면 밝기를 조금 낮춰 주세요.","Khi tắt đèn, màn hình chói quá. Vui lòng giảm độ sáng màn hình một chút."],
    "앱을 최신 버전으로 업데이트했어요.": ["새로운 기능을 써 보고 싶어서 앱을 최신 버전으로 업데이트했어요.","Tôi muốn thử tính năng mới nên đã cập nhật ứng dụng lên phiên bản mới nhất."],
    "로그인 코드를 다시 보내 주세요.": ["아직 인증 문자가 도착하지 않았어요. 로그인 코드를 다시 보내 주세요.","Tôi vẫn chưa nhận được tin nhắn xác thực. Vui lòng gửi lại mã đăng nhập."],
    "첨부 파일이 열리지 않아요.": ["보내 주신 이메일을 확인했는데 첨부 파일이 열리지 않아요. 다른 형식으로 보내 주실 수 있나요?","Tôi đã xem email anh chị gửi nhưng không mở được tệp đính kèm. Anh chị có thể gửi lại dưới định dạng khác không?"],
    "문서를 PDF로 저장해 주실래요?": ["다른 컴퓨터에서도 같은 모양으로 보였으면 좋겠어요. 문서를 PDF로 저장해 주실래요?","Tôi muốn tài liệu hiển thị giống nhau trên máy tính khác. Anh chị có thể lưu tài liệu dưới dạng PDF giúp tôi không?"],
    "자동 저장 기능을 켜 두세요.": ["작업한 내용을 실수로 잃어버리지 않도록 자동 저장 기능을 켜 두세요.","Hãy bật chức năng tự động lưu để tránh vô tình làm mất nội dung đang làm."],
    "파일 이름에 날짜를 넣어 주세요.": ["지난달 보고서와 헷갈리지 않게 파일 이름에 날짜를 넣어 주세요.","Vui lòng thêm ngày tháng vào tên tệp để tránh nhầm với báo cáo tháng trước."],
    "공유 링크에 만료일을 설정했어요.": ["행사가 끝나면 더 이상 파일을 공유할 필요가 없어서 공유 링크에 만료일을 설정했어요.","Vì sau khi sự kiện kết thúc không cần chia sẻ tệp nữa, tôi đã đặt ngày hết hạn cho liên kết chia sẻ."],
    "비밀번호 재설정 링크가 만료됐어요.": ["어제 받은 이메일을 이제 확인했는데 비밀번호 재설정 링크가 만료됐어요. 새 링크를 요청할게요.","Bây giờ tôi mới xem email nhận được hôm qua, nhưng liên kết đặt lại mật khẩu đã hết hạn. Tôi sẽ yêu cầu liên kết mới."],
    "계정에 다른 기기가 접속했어요.": ["보안 알림을 보니 계정에 다른 기기가 접속했어요. 제가 사용한 기기인지 확인해 볼게요.","Theo thông báo bảo mật, một thiết bị khác đã truy cập tài khoản. Tôi sẽ kiểm tra xem đó có phải thiết bị mình đã dùng không."],
    "알림을 잠시 무음으로 바꿀게요.": ["곧 면접을 시작하니까 알림을 잠시 무음으로 바꿀게요.","Buổi phỏng vấn sắp bắt đầu nên tôi sẽ tạm chuyển thông báo sang chế độ im lặng."],
    "영상 자막을 켜 주실 수 있나요?": ["한국어가 아직 익숙하지 않아서 영상 자막을 켜 주실 수 있나요?","Tôi vẫn chưa quen với tiếng Hàn. Anh chị có thể bật phụ đề video giúp tôi không?"],
    "회의 링크가 작동하지 않아요.": ["화상 회의에 들어가려고 했는데 회의 링크가 작동하지 않아요. 다시 보내 주실래요?","Tôi định tham gia cuộc họp trực tuyến nhưng liên kết cuộc họp không hoạt động. Anh chị gửi lại giúp tôi được không?"],
    "화면을 확대해서 글자를 크게 보여 주세요.": ["뒤쪽에서도 자료를 읽을 수 있도록 화면을 확대해서 글자를 크게 보여 주세요.","Vui lòng phóng to màn hình để chữ lớn hơn, giúp cả những người ngồi phía sau đọc được tài liệu."],
    "데이터가 동기화될 때까지 기다려 주세요.": ["다른 기기에서 수정한 내용이 아직 보이지 않아요. 데이터가 동기화될 때까지 기다려 주세요.","Nội dung đã chỉnh sửa trên thiết bị khác vẫn chưa hiển thị. Vui lòng đợi cho đến khi dữ liệu được đồng bộ."],
    "와이파이가 연결됐는데 인터넷이 안 돼요.": ["카페 비밀번호를 입력해서 와이파이가 연결됐는데 인터넷이 안 돼요. 웹페이지가 열리지 않네요.","Tôi đã nhập mật khẩu Wi-Fi của quán và kết nối được, nhưng không vào mạng được. Trang web không mở được."],
    "저장 공간이 부족하다는 알림이 떠요.": ["사진을 찍으려고 하면 저장 공간이 부족하다는 알림이 떠요. 필요 없는 파일부터 정리해야겠어요.","Mỗi khi định chụp ảnh, điện thoại hiện thông báo không đủ dung lượng lưu trữ. Có lẽ tôi nên dọn các tệp không cần thiết trước."],
    "이 페이지를 즐겨찾기에 추가해 주세요.": ["자주 사용하는 학습 자료예요. 다음에도 쉽게 찾을 수 있게 이 페이지를 즐겨찾기에 추가해 주세요.","Đây là tài liệu học tập thường dùng. Vui lòng thêm trang này vào mục yêu thích để lần sau dễ tìm."],
    "사진의 위치 정보는 삭제해 주세요.": ["인터넷에 올리기 전에 사진의 위치 정보는 삭제해 주세요. 집 주소가 드러나지 않았으면 해요.","Trước khi đăng lên mạng, vui lòng xóa thông tin vị trí của ảnh. Tôi không muốn địa chỉ nhà bị lộ."],
    "마이크 접근을 허용해야 하나요?": ["온라인 발음 연습을 시작하려는데 마이크 접근을 허용해야 하나요?","Tôi định bắt đầu luyện phát âm trực tuyến. Tôi có cần cho phép truy cập micrô không?"],
    "음성 메시지를 천천히 다시 들어 볼게요.": ["중요한 날짜를 잘 못 들었어요. 음성 메시지를 천천히 다시 들어 볼게요.","Tôi chưa nghe rõ ngày tháng quan trọng. Tôi sẽ nghe lại tin nhắn thoại thật chậm."],
    "삭제한 파일을 복구할 수 있나요?": ["어제 중요한 과제 파일을 실수로 지웠어요. 삭제한 파일을 복구할 수 있나요?","Hôm qua tôi vô tình xóa một tệp bài tập quan trọng. Tôi có thể khôi phục tệp đã xóa không?"],
    "검색 결과를 날짜순으로 정렬해 주세요.": ["최근에 작성된 글부터 보고 싶어요. 검색 결과를 날짜순으로 정렬해 주세요.","Tôi muốn xem các bài viết gần đây trước. Vui lòng sắp xếp kết quả tìm kiếm theo ngày."],
    "이 게시물에 답글을 남겨도 될까요?": ["저도 비슷한 경험이 있어서 다른 사람들과 이야기해 보고 싶어요. 이 게시물에 답글을 남겨도 될까요?","Tôi cũng từng có trải nghiệm tương tự nên muốn trao đổi với mọi người. Tôi có thể để lại bình luận trả lời bài đăng này không?"],
    "앱 사용 권한을 확인하고 싶어요.": ["설치한 앱이 어떤 정보에 접근하는지 궁금해요. 앱 사용 권한을 확인하고 싶어요.","Tôi muốn biết ứng dụng đã cài đặt truy cập những thông tin nào. Tôi muốn kiểm tra các quyền của ứng dụng."],
    "QR 코드를 다시 스캔해 주세요.": ["카메라 초점이 맞지 않아서 인식되지 않았어요. QR 코드를 다시 스캔해 주세요.","Mã chưa được nhận diện vì camera chưa lấy nét. Vui lòng quét lại mã QR."],
    "백업이 완료되면 알려 주세요.": ["새 휴대폰으로 데이터를 옮기려고 해요. 백업이 완료되면 알려 주세요.","Tôi định chuyển dữ liệu sang điện thoại mới. Vui lòng báo cho tôi khi sao lưu hoàn tất."],
    "화면 공유를 종료해 주세요.": ["발표 자료는 다 확인했습니다. 이제 화면 공유를 종료해 주세요.","Chúng tôi đã xem xong tài liệu trình bày. Bây giờ vui lòng kết thúc chia sẻ màn hình."],
    "통화 중에 소리가 끊겨요.": ["지하에 들어온 뒤로 통화 중에 소리가 끊겨요. 밖으로 나가서 다시 전화할게요.","Từ khi xuống tầng hầm, âm thanh trong cuộc gọi cứ bị ngắt quãng. Tôi sẽ ra ngoài rồi gọi lại."],
    "새 기기에서 계정을 로그아웃해야 하나요?": ["친구의 태블릿에서 잠깐 제 계정으로 로그인했어요. 새 기기에서 계정을 로그아웃해야 하나요?","Tôi vừa đăng nhập tài khoản của mình trên máy tính bảng của bạn một lúc. Tôi có cần đăng xuất tài khoản trên thiết bị mới không?"],
    "주민등록 주소를 변경하고 싶어요.": ["최근에 다른 동네로 이사했어요. 주민등록 주소를 변경하고 싶어요.","Gần đây tôi chuyển đến khu phố khác. Tôi muốn thay đổi địa chỉ đăng ký cư trú."],
    "필요한 서류 목록을 먼저 확인할게요.": ["두 번 방문하지 않도록 필요한 서류 목록을 먼저 확인할게요.","Để không phải đến hai lần, tôi sẽ kiểm tra danh sách giấy tờ cần thiết trước."],
    "번호표를 뽑고 기다리면 되나요?": ["주민센터에 처음 왔어요. 번호표를 뽑고 기다리면 되나요?","Đây là lần đầu tôi đến trung tâm hành chính phường. Tôi lấy số thứ tự rồi chờ là được phải không?"],
    "이 신청서는 어느 창구에 제출하나요?": ["신청서 작성은 끝났어요. 이 신청서는 어느 창구에 제출하나요?","Tôi đã điền xong đơn. Tôi nộp đơn này ở quầy nào?"],
    "운영 시간이 공휴일에도 같나요?": ["연휴에 도서관에 가려고 하는데 운영 시간이 공휴일에도 같나요?","Tôi định đến thư viện trong kỳ nghỉ lễ. Giờ hoạt động vào ngày lễ có giống ngày thường không?"],
    "복지 상담을 예약하고 싶어요.": ["가족이 받을 수 있는 지원 제도를 알아보고 있어요. 복지 상담을 예약하고 싶어요.","Tôi đang tìm hiểu các chương trình hỗ trợ mà gia đình có thể được hưởng. Tôi muốn đặt lịch tư vấn phúc lợi xã hội."],
    "세금 납부 확인서를 발급해 주세요.": ["은행에 제출할 서류가 필요합니다. 세금 납부 확인서를 발급해 주세요.","Tôi cần giấy tờ để nộp cho ngân hàng. Vui lòng cấp giấy xác nhận đã nộp thuế."],
    "도서관 회원증을 재발급받고 싶어요.": ["이사하는 동안 회원증을 잃어버렸어요. 도서관 회원증을 재발급받고 싶어요.","Tôi làm mất thẻ thành viên trong lúc chuyển nhà. Tôi muốn xin cấp lại thẻ thư viện."],
    "반납 기한을 일주일 연장해 주실래요?": ["아직 빌린 책을 다 읽지 못했어요. 반납 기한을 일주일 연장해 주실래요?","Tôi vẫn chưa đọc xong cuốn sách đã mượn. Anh chị có thể gia hạn ngày trả thêm một tuần không?"],
    "체육관 강좌에 대기 신청을 할 수 있나요?": ["저녁 요가 수업은 이미 정원이 찼다고 들었어요. 체육관 강좌에 대기 신청을 할 수 있나요?","Tôi nghe nói lớp yoga buổi tối đã đủ số học viên. Tôi có thể đăng ký vào danh sách chờ của lớp ở nhà thi đấu không?"],
    // Batch 12: final public service examples.
    "공원에서 자전거를 타도 되나요?": ["아이와 함께 자전거를 타러 왔어요. 공원에서 자전거를 타도 되나요?","Tôi đến đây để đi xe đạp cùng con. Tôi có được đi xe đạp trong công viên không?"],
    "쓰레기 배출 날짜를 다시 알려 주세요.": ["다음 주에 공휴일이 있어서 헷갈려요. 쓰레기 배출 날짜를 다시 알려 주세요.","Tuần sau có ngày lễ nên tôi hơi nhầm lẫn. Vui lòng cho tôi biết lại ngày đổ rác."],
    "대형 폐기물 신고를 온라인으로 할 수 있어요?": ["이사하면서 오래된 책상을 버리려고 해요. 대형 폐기물 신고를 온라인으로 할 수 있어요?","Tôi định bỏ chiếc bàn cũ khi chuyển nhà. Tôi có thể đăng ký thải bỏ đồ cồng kềnh qua mạng không?"],
    "이 구역에 주차하면 과태료가 부과되나요?": ["주차 금지 표지판이 잘 보이지 않아서요. 이 구역에 주차하면 과태료가 부과되나요?","Tôi không nhìn rõ biển cấm đỗ xe. Nếu đỗ xe ở khu vực này thì có bị phạt hành chính không?"],
    "도로 공사는 언제 끝나나요?": ["요즘 공사 때문에 출근길에 차가 많이 막혀요. 도로 공사는 언제 끝나나요?","Dạo này đường đi làm rất hay tắc vì công trình thi công. Khi nào công trình đường bộ hoàn thành?"],
    "분실한 지갑이 접수됐는지 확인해 주세요.": ["어제 도서관에서 갈색 지갑을 잃어버렸어요. 분실한 지갑이 접수됐는지 확인해 주세요.","Hôm qua tôi làm mất chiếc ví màu nâu ở thư viện. Vui lòng kiểm tra xem có ai đã nộp lại chiếc ví bị mất không."],
    "민원 처리 결과를 문자로 받고 싶어요.": ["근무 중에는 전화를 받기 어려워요. 민원 처리 결과를 문자로 받고 싶어요.","Tôi khó nghe điện thoại trong giờ làm việc. Tôi muốn nhận kết quả xử lý phản ánh qua tin nhắn."],
    "통역 지원을 요청할 수 있을까요?": ["한국어로 복잡한 행정 절차를 이해하기 어려워요. 통역 지원을 요청할 수 있을까요?","Tôi gặp khó khăn khi tìm hiểu các thủ tục hành chính phức tạp bằng tiếng Hàn. Tôi có thể yêu cầu hỗ trợ phiên dịch không?"],
    "장애인 주차 구역은 어디에 있나요?": ["장애인 주차 표지가 있는 차량으로 방문했어요. 장애인 주차 구역은 어디에 있나요?","Tôi đến bằng xe có thẻ đỗ xe dành cho người khuyết tật. Khu vực đỗ xe dành cho người khuyết tật ở đâu?"],
    "공공시설 예약을 취소하고 싶어요.": ["모임 날짜가 변경돼서 공공시설 예약을 취소하고 싶어요. 취소 방법을 알려 주시겠어요?","Ngày tổ chức buổi gặp đã thay đổi nên tôi muốn hủy đặt chỗ tại cơ sở công cộng. Anh chị có thể hướng dẫn cách hủy không?"],
    "접수 번호를 잊어버렸어요.": ["신청 결과를 확인하고 싶은데 접수 번호를 잊어버렸어요. 다른 방법으로 확인할 수 있나요?","Tôi muốn kiểm tra kết quả đăng ký nhưng đã quên số tiếp nhận hồ sơ. Có thể kiểm tra bằng cách khác không?"],
    "담당 부서로 연결해 주세요.": ["가로등이 고장 나서 문의하려고 전화했어요. 담당 부서로 연결해 주세요.","Tôi gọi để hỏi về một đèn đường bị hỏng. Vui lòng chuyển máy cho bộ phận phụ trách."],
    "안내문을 베트남어로 받을 수 있나요?": ["내용을 정확하게 이해하고 싶어요. 안내문을 베트남어로 받을 수 있나요?","Tôi muốn hiểu chính xác nội dung. Tôi có thể nhận tài liệu hướng dẫn bằng tiếng Việt không?"],
    "이 서류에 서명하는 곳을 알려 주세요.": ["신청서 작성은 마쳤는데 서명란을 못 찾겠어요. 이 서류에 서명하는 곳을 알려 주세요.","Tôi đã điền xong đơn nhưng không tìm thấy ô chữ ký. Vui lòng chỉ cho tôi chỗ ký trên giấy tờ này."],
    "야간에도 이용할 수 있는 창구가 있나요?": ["낮에는 회사에서 나오기 어려워요. 야간에도 이용할 수 있는 창구가 있나요?","Ban ngày tôi khó rời công ty. Có quầy tiếp nhận nào hoạt động vào buổi tối không?"],
    "주민 설명회에 참석 신청을 했어요.": ["동네에 새 공원이 생긴다고 해서 주민 설명회에 참석 신청을 했어요.","Nghe nói khu phố sẽ có công viên mới nên tôi đã đăng ký tham dự buổi họp cung cấp thông tin cho cư dân."],
    "공사 소음 신고는 어디에 하면 되나요?": ["이른 아침부터 공사 소리가 너무 커요. 공사 소음 신고는 어디에 하면 되나요?","Tiếng ồn thi công rất lớn từ sáng sớm. Tôi có thể phản ánh tiếng ồn thi công ở đâu?"],
    "어린이 놀이터 이용 규칙을 확인해 주세요.": ["아이들이 안전하게 놀 수 있도록 어린이 놀이터 이용 규칙을 확인해 주세요.","Vui lòng kiểm tra các quy định sử dụng sân chơi trẻ em để các bé có thể vui chơi an toàn."],
    "반려동물 등록 정보를 수정하고 싶어요.": ["연락처와 주소가 바뀌었어요. 반려동물 등록 정보를 수정하고 싶어요.","Thông tin liên lạc và địa chỉ của tôi đã thay đổi. Tôi muốn cập nhật thông tin đăng ký thú cưng."],
    "공공 와이파이 비밀번호를 어디서 받나요?": ["도서관에서 노트북으로 자료를 검색하려고 해요. 공공 와이파이 비밀번호를 어디서 받나요?","Tôi muốn dùng máy tính xách tay để tìm tài liệu trong thư viện. Tôi lấy mật khẩu Wi-Fi công cộng ở đâu?"]
  };

  Object.keys(categories).forEach(function (category) {
    const rows = categories[category].split("\n");
    if (rows.length !== 30) throw new Error("Expected 30 expressions in category: " + category);
    rows.forEach(function (row, index) {
      const parts = row.split("|");
      if (parts.length !== 2 || parts.some(function (part) { return !part.trim(); })) {
        throw new Error("Invalid expression row: " + row);
      }
      const word = parts[0].trim();
      const meaning = parts[1].trim();
      const normalizedWord = normalize(word);
      if (existingWords.has(normalizedWord)) throw new Error("Duplicate Korean expression: " + word);
      existingWords.add(normalizedWord);
      const template = exampleTemplates[category][index % 3];
      const curatedExample = curatedExamples[word];
      additions.push({
        word: word,
        ipa: romanizeKorean(word),
        meaning: meaning,
        example: curatedExample ? curatedExample[0] : template[0].replace(/\{word\}/g, word),
        exampleKo: curatedExample ? curatedExample[1] : template[1].replace(/\{meaning\}/g, meaning),
        exampleReviewed: Boolean(curatedExample)
      });
    });
  });

  const curatedExampleCount = additions.filter(function (item) {
    return Object.prototype.hasOwnProperty.call(curatedExamples, item.word);
  }).length;
  if (curatedExampleCount !== Object.keys(curatedExamples).length ||
      categories.communication.split("\n").some(function (row) {
        return !Object.prototype.hasOwnProperty.call(curatedExamples, row.split("|")[0].trim());
      }) ||
      Object.values(curatedExamples).some(function (pair) {
        return !Array.isArray(pair) || pair.length !== 2 || pair.some(function (value) { return typeof value !== "string" || !value.trim(); });
      })) {
    throw new Error("Invalid individually reviewed Korean expression examples.");
  }
  if (additions.length !== 300 || new Set(additions.map(function (item) { return item.example; })).size !== 300) {
    throw new Error("Expected 300 unique Korean expression examples.");
  }
  for (const expression of additions) {
    if (requiredFields.some(function (field) { return typeof expression[field] !== "string" || !expression[field].trim(); }) ||
        /[가-힣]/.test(expression.meaning) || /[가-힣]/.test(expression.exampleKo) || /[^A-Za-z\s?!.,'-]/.test(expression.ipa)) {
      throw new Error("Invalid Korean-Vietnamese expression fields: " + expression.word);
    }
  }

  window.KOREAN_EXPRESSIONS = existing.concat(additions);
}());
