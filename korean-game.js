(function () {
  "use strict";

  const root = document.getElementById("korean-game-root");
  const section = document.getElementById("korean-game-section");
  if (!root || !section) return;

  const STORE = "jini-korean-games-v1";
  const DAY = 24 * 60 * 60 * 1000;
  const GAME_SIZE = 8;
  const words = (window.KOREAN_WORDS || []).filter(function (item) {
    return item && typeof item.word === "string" && item.word.trim().length > 0 && item.meaning;
  });
  const expressions = (window.KOREAN_EXPRESSIONS || []).filter(function (item) {
    return item && item.word && item.meaning;
  });
  const sounds = [
    { id: "d", set: ["달", "딸", "탈"], note: "ㄷ은 평음, ㄸ은 된소리, ㅌ은 숨을 세게 내보내는 거센소리예요.", mouth: "혀끝을 윗잇몸에 댔다가 떼세요.", airflow: "ㄸ은 단단하게, ㅌ은 숨을 크게" },
    { id: "b", set: ["발", "빨", "팔"], note: "ㅂ·ㅃ·ㅍ은 입술을 닫았다 떼는 소리예요. ㅍ은 숨이 더 강하게 나와요.", mouth: "두 입술을 붙인 뒤 떼세요.", airflow: "ㅍ에서 숨을 강하게" },
    { id: "j", set: ["자", "짜", "차"], note: "ㅈ은 평음, ㅉ은 된소리, ㅊ은 거센소리예요.", mouth: "혀 앞부분을 윗잇몸 가까이에 두세요.", airflow: "ㅊ에서 숨을 강하게" },
    { id: "g", set: ["가", "까", "카"], note: "ㄱ·ㄲ·ㅋ을 비교해 보세요. ㅋ은 거센 숨소리가 두드러져요.", mouth: "혀 뒤쪽을 입천장 뒤에 닿게 하세요.", airflow: "ㅋ에서 숨을 강하게" },
    { id: "s", set: ["살", "쌀"], note: "ㅅ과 ㅆ의 긴장 차이를 들어 보세요. ㅆ은 혀와 입 주변의 긴장이 더 강해요.", mouth: "혀 앞부분을 윗니 뒤쪽 가까이에 두세요.", airflow: "공기가 좁은 틈으로 지나가게" },
    { id: "p", set: ["불", "뿔", "풀"], note: "ㅂ·ㅃ·ㅍ을 첫소리에서 비교해 보세요. 받침 ㄹ은 세 단어가 같아요.", mouth: "입술을 모아 닫았다 떼세요.", airflow: "ㅍ은 숨을 많이, ㅃ은 단단하게" },
    { id: "t", set: ["다", "따", "타"], note: "같은 모음 ㅏ 앞에서 ㄷ·ㄸ·ㅌ의 차이를 들어 보세요.", mouth: "혀끝을 윗잇몸에 붙였다 떼세요.", airflow: "ㅌ은 숨을 세게 내보내기" },
    {"id":"sound-b01-01","set":["굴","꿀"],"contrast":"ㄱ·ㄲ","meaningVi":{"굴":"hàu; hang","꿀":"mật ong"},"note":"같은 ㅜ와 받침 ㄹ 앞에서 ㄱ과 ㄲ의 차이를 들어요. ㄲ은 발음할 때 긴장이 더 강하고 모음이 바로 이어지는 느낌이에요.","noteVi":"So sánh ㄱ (âm thường) và ㄲ (âm căng) trước cùng nguyên âm ㅜ và phụ âm cuối ㄹ. Khi phát âm ㄲ, giữ căng hơn và chuyển ngay sang nguyên âm.","mouth":"혀 뒤쪽을 연구개에 붙였다 떼세요.","airflow":"ㄲ을 ㅋ처럼 숨을 많이 내뿜지 마세요."},
    {"id":"sound-b01-02","set":["공","콩"],"contrast":"ㄱ·ㅋ","meaningVi":{"공":"quả bóng","콩":"hạt đậu"},"note":"ㄱ과 ㅋ은 혀 뒤쪽에서 만들어요. ㅋ은 기식이 강한 거센소리이며 뒤의 ㅗ와 받침 ㅇ은 같아요.","noteVi":"ㄱ và ㅋ đều được tạo bằng phần sau lưỡi. Âm ㅋ bật hơi mạnh; phần ㅗ và phụ âm cuối ㅇ giống nhau.","mouth":"혀 뒤쪽을 연구개에 댔다 떼고 ㅗ에서 입술을 둥글게 하세요.","airflow":"ㅋ에서 공기가 나오는 느낌을 확인하세요."},
    {"id":"sound-b01-03","set":["개","깨"],"contrast":"ㄱ·ㄲ","meaningVi":{"개":"con chó","깨":"hạt mè"},"note":"첫소리만 ㄱ과 ㄲ으로 달라요. ㄲ은 더 긴장된 소리이며 단순히 목소리를 크게 내는 것이 아니에요.","noteVi":"Chỉ phụ âm đầu thay đổi. ㄲ là âm căng, không phải chỉ nói to hơn ㄱ.","mouth":"혀 뒤쪽을 같은 위치에 두고 긴장 차이를 느껴 보세요.","airflow":"ㄲ에서 과도한 숨을 내뿜지 마세요."},
    {"id":"sound-b01-04","set":["방","빵"],"contrast":"ㅂ·ㅃ","meaningVi":{"방":"phòng","빵":"bánh mì"},"note":"ㅂ과 ㅃ은 모두 두 입술로 시작해요. ㅃ은 입술과 발성의 긴장이 더 강해요. 뒤의 ㅏ와 받침 ㅇ은 같아요.","noteVi":"Cả ㅂ và ㅃ đều bắt đầu bằng hai môi. Âm ㅃ căng hơn. Nguyên âm ㅏ và phụ âm cuối ㅇ không thay đổi.","mouth":"두 입술을 닫았다 떼고 ㅏ에서 턱을 내리세요.","airflow":"ㅃ에서는 숨을 크게 터뜨리지 않아요."},
    {"id":"sound-b01-05","set":["바다","파다"],"contrast":"ㅂ·ㅍ","meaningVi":{"바다":"biển","파다":"đào"},"note":"첫 음절의 ㅂ과 ㅍ만 다르고 나머지 소리는 같아요. ㅍ은 입술을 뗄 때 기식이 강한 소리예요.","noteVi":"Chỉ phụ âm đầu ㅂ và ㅍ khác nhau. Khi mở hai môi để phát âm ㅍ, luồng hơi bật ra mạnh hơn.","mouth":"두 입술을 닫았다 떼고 두 음절의 ㅏ를 같은 모양으로 발음하세요.","airflow":"ㅍ의 첫소리에서 나오는 숨을 느껴 보세요."},
    {"id":"sound-b01-06","set":["자다","짜다","차다"],"contrast":"ㅈ·ㅉ·ㅊ","meaningVi":{"자다":"ngủ","짜다":"mặn; vắt","차다":"đá; lạnh"},"note":"ㅈ은 평음, ㅉ은 된소리, ㅊ은 거센소리예요. ㅉ의 긴장과 ㅊ의 강한 기식을 구별해 들어요.","noteVi":"ㅈ là âm thường, ㅉ là âm căng và ㅊ là âm bật hơi. Chú ý độ căng của ㅉ và luồng hơi mạnh của ㅊ.","mouth":"혀 앞부분을 윗잇몸 뒤쪽에 가까이했다가 떼세요.","airflow":"ㅉ은 긴장되게, ㅊ은 숨을 강하게 내며 발음하세요."},
    {"id":"sound-b01-07","set":["도끼","토끼"],"contrast":"ㄷ·ㅌ","meaningVi":{"도끼":"cái rìu","토끼":"con thỏ"},"note":"첫소리 ㄷ과 ㅌ을 구별해요. 두 번째 음절 끼는 같아요. ㅌ은 혀끝을 떼면서 기식이 강하게 나와요.","noteVi":"Phân biệt ㄷ và ㅌ ở âm tiết đầu. Âm tiết 끼 giống nhau. Khi phát âm ㅌ, hơi bật mạnh lúc đầu lưỡi rời lợi trên.","mouth":"혀끝을 윗잇몸에 붙였다 떼고, 끼에서는 혀 뒤쪽을 사용하세요.","airflow":"ㅌ에서 숨이 강하게 나오는지 들어 보세요."},
    {"id":"sound-b01-08","set":["고리","꼬리"],"contrast":"ㄱ·ㄲ","meaningVi":{"고리":"vòng; móc","꼬리":"đuôi"},"note":"첫소리 ㄱ과 ㄲ의 긴장 차이가 뜻을 바꿔요. ㅗ와 리는 같은 소리예요.","noteVi":"Sự khác biệt về độ căng giữa ㄱ và ㄲ làm thay đổi nghĩa. Phần ㅗ và 리 được phát âm giống nhau.","mouth":"혀 뒤쪽을 연구개에 댔다 떼고 ㅗ에서 입술을 둥글게 하세요.","airflow":"ㄲ에서 거센 숨을 내지 말고 모음으로 바로 이어 가세요."},
    {"id":"sound-b01-09","set":["기","끼","키"],"contrast":"ㄱ·ㄲ·ㅋ","meaningVi":{"기":"khí; năng lượng","끼":"tài năng; năng khiếu","키":"chiều cao"},"note":"같은 ㅣ 앞의 ㄱ·ㄲ·ㅋ을 비교해요. ㄲ은 된소리, ㅋ은 거센소리로 기식이 강해요. 모음의 시작 높이도 함께 단서가 될 수 있어요.","noteVi":"So sánh ㄱ, ㄲ và ㅋ trước cùng nguyên âm ㅣ. ㄲ là âm căng, ㅋ là âm bật hơi. Độ cao lúc bắt đầu nguyên âm cũng có thể giúp nhận biết.","mouth":"혀 뒤쪽을 연구개에 대고 떼며 ㅣ로 이어 주세요.","airflow":"ㄲ과 ㅋ의 긴장·기식 차이를 느껴 보세요."},
    {"id":"sound-b01-10","set":["사다","싸다"],"contrast":"ㅅ·ㅆ","meaningVi":{"사다":"mua","싸다":"rẻ; gói"},"note":"첫소리 ㅅ과 ㅆ을 비교해요. ㅆ은 더 긴장된 마찰음이며 뒤의 ㅏ다 부분은 같아요.","noteVi":"So sánh ㅅ và ㅆ ở đầu từ. ㅆ là âm xát căng hơn; phần ㅏ다 còn lại giống nhau.","mouth":"혀 앞부분을 윗니 뒤쪽 가까이에 두고 좁은 틈을 유지하세요.","airflow":"공기가 좁은 틈을 지나가는 마찰음의 차이를 들어요."},
    {"id":"sound-m01-01","category":"평음·된소리·거센소리","set":["덕","떡","턱"],"contrast":"ㄷ·ㄸ·ㅌ","meaningVi":{"덕":"đức; ân huệ","떡":"bánh gạo","턱":"cằm"},"note":"ㅓ와 받침 ㄱ은 같고 첫소리만 달라요. ㄸ의 긴장, ㅌ의 강한 기식을 비교하세요. ㄷ과 ㅌ은 모음이 시작되는 높이도 단서가 될 수 있어요.","noteVi":"Nguyên âm ㅓ và phụ âm cuối ㄱ giống nhau; chỉ phụ âm đầu thay đổi. Chú ý độ căng của ㄸ, luồng hơi mạnh của ㅌ và cả cao độ lúc bắt đầu nguyên âm để phân biệt ㄷ với ㅌ.","mouth":"혀끝을 윗잇몸에 붙였다 떼고, 끝에서 혀 뒤쪽으로 ㄱ을 막아요.","airflow":"ㄸ은 과도하게 숨을 내뿜지 않고, 받침 ㄱ 뒤에 모음을 붙이지 않아요."},
    {"id":"sound-m01-02","category":"평음·된소리·거센소리","set":["부리","뿌리"],"contrast":"ㅂ·ㅃ","meaningVi":{"부리":"mỏ chim","뿌리":"rễ cây"},"note":"두 단어의 ㅜ리 부분은 같아요. 첫소리 ㅃ은 ㅂ보다 긴장된 소리이며 목소리를 크게 내는 것과는 달라요.","noteVi":"Phần ㅜ리 giống nhau. Phụ âm đầu ㅃ căng hơn ㅂ; không phải chỉ nói to hơn.","mouth":"두 입술을 닫았다 떼고 ㅜ에서 둥글게 모아요.","airflow":"ㅃ에서 숨을 크게 터뜨리지 않고 모음으로 이어 가세요."},
    {"id":"sound-m01-03","category":"기본 모음 구별","set":["벌","볼"],"contrast":"ㅓ·ㅗ","meaningVi":{"벌":"con ong; hình phạt","볼":"má (trên mặt)"},"note":"첫소리 ㅂ과 받침 ㄹ이 같아요. ㅓ는 입술을 둥글게 모으지 않고, ㅗ는 입술을 둥글게 모아 발음해요.","noteVi":"Cùng phụ âm đầu ㅂ và phụ âm cuối ㄹ. Khi nói ㅓ không tròn môi; khi nói ㅗ thì tròn môi.","mouth":"ㅓ에서는 턱을 조금 더 열고, ㅗ에서는 혀를 높이며 입술을 둥글게 하세요.","airflow":"두 모음에서 숨을 따로 세게 내뿜지 말고 음성을 이어 주세요."},
    {"id":"sound-m01-04","category":"기본 모음 구별","set":["물","밀"],"contrast":"ㅜ·ㅣ","meaningVi":{"물":"nước","밀":"lúa mì"},"note":"첫소리 ㅁ과 받침 ㄹ은 같고 모음만 달라요. ㅜ는 혀가 뒤쪽에 있고 입술이 둥글며, ㅣ는 혀가 앞쪽에 있고 입술을 둥글게 하지 않아요.","noteVi":"Cùng phụ âm đầu ㅁ và phụ âm cuối ㄹ. Với ㅜ, lưỡi ở phía sau và môi tròn; với ㅣ, lưỡi ở phía trước và môi không tròn.","mouth":"ㅜ에서는 입술을 둥글게 모으고, ㅣ에서는 혀 앞부분을 높이세요.","airflow":"ㅁ에서 코로 공기를 보내고 모음은 자연스럽게 이어 가세요."},
    {"id":"sound-m01-05","category":"이중모음 구별","set":["요리","오리"],"contrast":"ㅛ·ㅗ","meaningVi":{"요리":"món ăn; nấu ăn","오리":"con vịt"},"note":"요는 짧은 ㅣ 계열의 반모음에서 ㅗ로 이어지고, 오는 처음부터 ㅗ로 시작해요. 뒤의 리는 같아요.","noteVi":"요 bắt đầu bằng âm lướt gần với ㅣ rồi chuyển sang ㅗ; 오 bắt đầu ngay bằng ㅗ. Phần 리 giống nhau.","mouth":"요에서는 혀 앞쪽을 높였다가 뒤쪽으로 이동하면서 입술을 둥글게 하고, 오는 처음부터 ㅗ의 입 모양을 만드세요.","airflow":"반모음을 별도 음절처럼 길게 끊지 마세요."},
    {"id":"sound-m01-06","category":"이중모음 구별","set":["유리","우리"],"contrast":"ㅠ·ㅜ","meaningVi":{"유리":"kính; thủy tinh","우리":"chúng ta; chúng tôi"},"note":"유는 짧은 ㅣ 계열 반모음에서 ㅜ로 이동하는 소리예요. 우는 ㅜ로 바로 시작해요.","noteVi":"유 có âm lướt gần với ㅣ rồi chuyển sang ㅜ. 우 bắt đầu trực tiếp bằng ㅜ.","mouth":"유는 혀 앞쪽에서 뒤쪽으로 빠르게 이동하고 입술을 둥글게 모으세요. 우는 처음부터 ㅜ의 입 모양을 유지해요.","airflow":"유를 두 음절로 나누지 않고 한 음절로 자연스럽게 발음하세요."},
    {"id":"sound-m01-07","category":"받침 발음 구별","set":["산","상"],"contrast":"받침 ㄴ·ㅇ","meaningVi":{"산":"núi","상":"giải thưởng; bàn"},"note":"첫소리 ㅅ과 모음 ㅏ는 같아요. ㄴ은 혀끝이 윗잇몸에 닿고, ㅇ은 혀 뒤쪽이 연구개에 닿는 코소리예요.","noteVi":"Cùng phụ âm đầu ㅅ và nguyên âm ㅏ. Âm cuối ㄴ dùng đầu lưỡi chạm lợi trên; ㅇ dùng phần sau lưỡi chạm vòm mềm. Cả hai là âm mũi.","mouth":"산은 혀끝, 상은 혀 뒤쪽으로 받침을 만들어요.","airflow":"두 받침 모두 공기가 코로 지나가며 끝에 모음을 붙이지 않아요."},
    {"id":"sound-m01-08","category":"받침 발음 구별","set":["손","솜"],"contrast":"받침 ㄴ·ㅁ","meaningVi":{"손":"bàn tay","솜":"bông"},"note":"ㅅ과 ㅗ는 같지만 손은 혀끝으로 ㄴ을, 솜은 두 입술로 ㅁ을 만들어요.","noteVi":"Cùng ㅅ và ㅗ. 손 kết thúc bằng ㄴ tạo ở đầu lưỡi; 솜 kết thúc bằng ㅁ tạo bằng hai môi.","mouth":"손은 혀끝을 윗잇몸에 대고, 솜은 두 입술을 닫아요.","airflow":"두 받침은 코소리예요. 마지막에 입을 다시 열어 모음을 덧붙이지 마세요."},
    {"id":"sound-m01-09","category":"초성·받침 복합 구별","set":["돈","돌","톤"],"contrast":"초성 ㄷ·ㅌ / 받침 ㄴ·ㄹ","meaningVi":{"돈":"tiền","돌":"đá","톤":"tông; sắc thái"},"note":"돈과 돌은 받침만 다르고, 돈과 톤은 첫소리만 달라요. 같은 ㅗ를 기준으로 소리의 시작과 끝을 각각 확인해요.","noteVi":"돈 và 돌 chỉ khác phụ âm cuối; 돈 và 톤 chỉ khác phụ âm đầu. Giữ nguyên ㅗ và chú ý cả đầu lẫn cuối âm tiết.","mouth":"ㄷ·ㅌ은 혀끝을 윗잇몸에 붙였다 떼세요. ㄴ은 혀끝을 막고, ㄹ은 혀끝을 윗잇몸에 댄 채 혀 옆으로 공기를 흘려요.","airflow":"ㅌ은 기식이 강하고, ㄴ은 코로, ㄹ은 혀 옆으로 공기가 지나가요."},
    {"id":"sound-m01-10","category":"초성·받침 복합 구별","set":["김","길","짐"],"contrast":"초성 ㄱ·ㅈ / 받침 ㅁ·ㄹ","meaningVi":{"김":"rong biển; hơi nước","길":"đường","짐":"hành lý; đồ đạc"},"note":"김과 길은 받침, 김과 짐은 첫소리가 달라요. ㄱ은 혀 뒤쪽의 폐쇄음이고 ㅈ은 혀 앞부분에서 나는 파찰음이에요.","noteVi":"김 và 길 khác phụ âm cuối; 김 và 짐 khác phụ âm đầu. ㄱ là âm tắc ở phần sau lưỡi, còn ㅈ là âm tắc-xát tạo bằng phần trước lưỡi.","mouth":"ㄱ은 혀 뒤쪽, ㅈ은 혀 앞쪽을 사용해요. 받침 ㅁ은 입술을 닫고, ㄹ은 혀끝을 윗잇몸에 대세요.","airflow":"ㅈ의 짧은 마찰을 듣고, ㅁ의 코소리와 ㄹ의 혀 옆 공기 흐름을 비교하세요."},
    {"id":"sound-m01-11","category":"발음 변화·연음 구별","set":["꽃이","꽃을"],"contrast":"연음: [꼬치]·[꼬츨]","meaningVi":{"꽃이":"hoa (làm chủ ngữ)","꽃을":"hoa (làm tân ngữ)"},"note":"꽃 뒤에 모음으로 시작하는 조사 이·을이 붙으면 받침 ㅊ이 다음 음절 첫소리로 이어져요. [꼬치]와 [꼬츨]을 비교하고 조사까지 들어요.","noteVi":"Khi 꽃 đi với tiểu từ 이 hoặc 을 bắt đầu bằng nguyên âm, phụ âm cuối ㅊ nối sang đầu âm tiết sau. So sánh [꼬치] và [꼬츨], chú ý cả tiểu từ.","mouth":"꽃의 ㅊ을 뒤 음절 첫소리로 이어 혀 앞부분으로 발음하세요. ㅣ와 ㅡ의 혀 위치도 달라요.","airflow":"이어지는 ㅊ에서 기식을 내고, 꽃과 조사를 따로 끊지 마세요."},
    {"id":"sound-m01-12","category":"발음 변화·연음 구별","set":["입는","입은"],"contrast":"비음화·연음: [임는]·[이븐]","meaningVi":{"입는":"đang mặc; mặc (dạng bổ nghĩa)","입은":"đã mặc (dạng bổ nghĩa)"},"note":"입는은 받침 ㅂ이 ㄴ 앞에서 ㅁ으로 바뀌어 [임는]으로 발음해요. 입은은 ㅂ이 다음 음절로 이어져 [이븐]이 돼요.","noteVi":"입는 được phát âm [임는] vì ㅂ cuối âm tiết chuyển thành ㅁ trước ㄴ. 입은 được phát âm [이븐] vì ㅂ nối sang đầu âm tiết sau.","mouth":"입는에서는 두 입술을 닫아 ㅁ을 내고 ㄴ으로 이어 가세요. 입은에서는 두 입술을 떼면서 ㅂ과 ㅡ를 연결해요.","airflow":"[임는]에서는 코로 공기를 보내고, [이븐]은 입술을 열어 모음으로 이어 가세요."},
    {"id":"sound-m01-13","category":"비슷한 실생활 단어","set":["사장","시장"],"contrast":"실생활 어휘: ㅏ·ㅣ","meaningVi":{"사장":"chủ doanh nghiệp; giám đốc","시장":"chợ; thị trưởng"},"note":"첫 음절의 ㅏ와 ㅣ가 뜻을 바꿔요. 특히 시의 ㅅ은 ㅣ 앞에서 사의 ㅅ과 조금 다른 마찰음으로 들려요. 장은 같아요.","noteVi":"Nguyên âm ㅏ và ㅣ ở âm tiết đầu làm thay đổi nghĩa. Đặc biệt, ㅅ trước ㅣ trong 시 nghe hơi khác âm ㅅ trong 사. Phần 장 giống nhau.","mouth":"사에서는 턱을 열고, 시에서는 혀 앞부분을 높이세요.","airflow":"두 경우 모두 좁은 틈으로 공기를 보내 마찰음을 낸 뒤 모음으로 이어요."},
    {"id":"sound-m01-14","category":"비슷한 실생활 단어","set":["주소","주스"],"contrast":"실생활 어휘: ㅗ·ㅡ","meaningVi":{"주소":"địa chỉ","주스":"nước ép trái cây"},"note":"첫 음절 주는 같고 두 번째 음절의 모음 ㅗ와 ㅡ가 달라요. 주소와 주스는 일상에서 의미가 전혀 달라 끝 모음을 확인해야 해요.","noteVi":"Âm tiết 주 giống nhau; nguyên âm ㅗ và ㅡ ở âm tiết thứ hai khác nhau. 주소 là địa chỉ, còn 주스 là nước ép; hãy chú ý nguyên âm cuối.","mouth":"소의 ㅗ는 입술을 둥글게 모으고, 스의 ㅡ는 입술을 둥글게 하지 않은 채 혀를 높여요.","airflow":"ㅅ에서 공기를 좁은 틈으로 보내고 모음까지 또렷하게 이어 주세요."},
    {"id":"sound-m02-01","category":"평음·된소리·거센소리","set":["장","짱","창"],"contrast":"ㅈ·ㅉ·ㅊ","meaningVi":{"장":"tấm; tờ (đơn vị đếm)","짱":"đỉnh; số một (khẩu ngữ)","창":"cửa sổ; ngọn giáo"},"note":"모음 ㅏ와 받침 ㅇ은 같고 첫소리만 달라요. ㅉ의 긴장된 소리와 ㅊ의 강한 기식을 비교해요. ‘짱’은 일상적인 구어 표현이에요.","noteVi":"Cùng nguyên âm ㅏ và phụ âm cuối ㅇ, chỉ khác phụ âm đầu. Chú ý độ căng của ㅉ và luồng hơi bật mạnh của ㅊ. 짱 là cách nói khẩu ngữ.","mouth":"혀 앞부분을 윗잇몸 뒤쪽에 가까이했다가 떼고, 끝에서는 혀 뒤쪽으로 ㅇ을 만들어요.","airflow":"ㅉ은 숨을 크게 내뿜지 않고 ㅊ은 기식을 강하게 내요. 받침 ㅇ에서는 코로 공기가 지나가요."},
    {"id":"sound-m02-02","category":"평음·된소리·거센소리","set":["비","피"],"contrast":"ㅂ·ㅍ","meaningVi":{"비":"mưa","피":"máu"},"note":"같은 모음 ㅣ 앞에서 평음 ㅂ과 거센소리 ㅍ을 비교해요. ㅍ의 강한 기식과 모음이 시작되는 높이도 구별 단서가 될 수 있어요.","noteVi":"So sánh âm thường ㅂ và âm bật hơi ㅍ trước cùng nguyên âm ㅣ. Luồng hơi mạnh của ㅍ và cao độ lúc bắt đầu nguyên âm có thể giúp phân biệt.","mouth":"두 입술을 붙였다 떼고 혀 앞부분을 높여 ㅣ를 발음하세요.","airflow":"ㅍ에서 강한 기식을 느끼되 ㅣ를 별도 음절로 끊지 마세요."},
    {"id":"sound-m02-03","category":"기본 모음 구별","set":["눈","논"],"contrast":"ㅜ·ㅗ","meaningVi":{"눈":"mắt; tuyết","논":"ruộng lúa"},"note":"첫소리와 받침 ㄴ은 같아요. ㅜ와 ㅗ는 모두 입술을 둥글게 하지만, ㅜ는 혀를 더 높여 발음해요.","noteVi":"Cùng phụ âm đầu và cuối ㄴ. Cả ㅜ và ㅗ đều tròn môi, nhưng lưỡi ở vị trí cao hơn khi phát âm ㅜ.","mouth":"눈에서는 혀 뒤쪽을 높이고, 논에서는 혀를 조금 낮추세요. 끝에서 혀끝을 윗잇몸에 대요.","airflow":"두 ㄴ은 코소리예요. 모음에 과도한 숨을 내지 말고 부드럽게 연결하세요."},
    {"id":"sound-m02-04","category":"기본 모음 구별","set":["금","감"],"contrast":"ㅡ·ㅏ","meaningVi":{"금":"vàng (kim loại)","감":"quả hồng"},"note":"첫소리 ㄱ과 받침 ㅁ은 같고 모음만 달라요. ㅡ는 혀가 높고 입술이 둥글지 않으며, ㅏ는 턱을 더 열고 혀를 낮춰요.","noteVi":"Cùng phụ âm đầu ㄱ và phụ âm cuối ㅁ, chỉ khác nguyên âm. ㅡ có lưỡi cao và môi không tròn; với ㅏ, mở hàm rộng hơn và hạ lưỡi.","mouth":"ㅡ와 ㅏ의 턱 높이 차이를 느끼고 마지막에는 두 입술을 닫으세요.","airflow":"받침 ㅁ에서 공기는 코로 지나가요. 끝에 모음을 덧붙이지 마세요."},
    {"id":"sound-m02-05","category":"이중모음 구별","set":["약","악"],"contrast":"ㅑ·ㅏ","meaningVi":{"약":"thuốc","악":"cái ác"},"note":"약은 ㅣ와 비슷한 짧은 반모음에서 ㅏ로 이어지고, 악은 ㅏ로 바로 시작해요. 받침 ㄱ은 같아요.","noteVi":"약 bắt đầu bằng âm lướt gần với ㅣ rồi chuyển sang ㅏ, còn 악 bắt đầu ngay bằng ㅏ. Phụ âm cuối ㄱ giống nhau.","mouth":"약은 혀 앞쪽을 높였다가 ㅏ의 열린 입 모양으로 빠르게 이동하세요. 악은 처음부터 ㅏ로 시작해요.","airflow":"반모음을 별도 음절로 늘이지 않고, 끝의 ㄱ을 터뜨리거나 모음을 붙이지 마세요."},
    {"id":"sound-m02-06","category":"이중모음 구별","set":["과자","가자"],"contrast":"ㅘ·ㅏ","meaningVi":{"과자":"bánh kẹo; đồ ăn vặt","가자":"đi thôi"},"note":"첫 음절 과는 ㅗ 계열의 짧은 반모음에서 ㅏ로 이어지는 ㅘ를 포함해요. 가는 ㅏ로 바로 이어져요. 뒤 음절 자는 같아요.","noteVi":"Âm tiết đầu 과 chứa ㅘ, chuyển từ âm lướt gần với ㅗ sang ㅏ. 가 chuyển trực tiếp sang ㅏ. Âm tiết 자 phía sau giống nhau.","mouth":"과에서는 입술을 잠깐 둥글게 했다가 ㅏ로 열고, 가에서는 바로 턱을 열어요.","airflow":"과를 ‘고아’처럼 두 음절로 끊지 말고 한 음절로 발음하세요."},
    {"id":"sound-m02-07","category":"받침 발음 구별","set":["밤","밥"],"contrast":"받침 ㅁ·ㅂ","meaningVi":{"밤":"ban đêm; hạt dẻ","밥":"cơm; bữa ăn"},"note":"두 단어 모두 끝에서 입술을 닫지만, ㅁ은 코소리가 이어지고 ㅂ은 공기 흐름을 막는 폐쇄음이에요. 단독 발음에서 받침 ㅂ은 터뜨리지 않아요.","noteVi":"Cả hai từ đều kết thúc bằng hai môi khép lại. ㅁ là âm mũi có luồng hơi qua mũi, còn ㅂ là âm tắc. Khi đứng riêng, ㅂ cuối không bật ra.","mouth":"두 입술을 닫은 상태에서 밤은 코소리를 내고, 밥은 공기 흐름을 막으세요.","airflow":"ㅁ에서는 코로 공기가 지나가고 ㅂ에서는 막혀요. 받침 뒤에 으를 붙이지 마세요."},
    {"id":"sound-m02-08","category":"받침 발음 구별","set":["몸","목"],"contrast":"받침 ㅁ·ㄱ","meaningVi":{"몸":"cơ thể","목":"cổ; họng"},"note":"첫소리 ㅁ과 모음 ㅗ는 같아요. 끝의 ㅁ은 두 입술로 만드는 코소리이고, ㄱ은 혀 뒤쪽으로 막는 폐쇄음이에요.","noteVi":"Cùng phụ âm đầu ㅁ và nguyên âm ㅗ. Âm cuối ㅁ là âm mũi tạo bằng hai môi, còn ㄱ là âm tắc tạo bằng phần sau lưỡi.","mouth":"몸은 마지막에 입술을 닫고, 목은 혀 뒤쪽을 연구개에 붙여 마무리하세요.","airflow":"ㅁ은 코로 공기가 지나가고, ㄱ은 터뜨리지 않은 채 끝내요."},
    {"id":"sound-m02-09","category":"초성·받침 복합 구별","set":["잔","잠","참"],"contrast":"초성 ㅈ·ㅊ / 받침 ㄴ·ㅁ","meaningVi":{"잔":"cốc; ly","잠":"giấc ngủ","참":"thật; thực sự"},"note":"잔과 잠은 받침이 다르고, 잠과 참은 첫소리가 달라요. ㅏ를 유지하며 시작의 기식과 끝의 코소리 위치를 비교해요.","noteVi":"잔 và 잠 khác phụ âm cuối; 잠 và 참 khác phụ âm đầu. Giữ nguyên ㅏ và chú ý luồng hơi ở đầu âm tiết cùng vị trí của âm mũi ở cuối.","mouth":"ㅈ·ㅊ은 혀 앞부분으로 시작하고 ㄴ은 혀끝, ㅁ은 두 입술로 마무리해요.","airflow":"ㅊ은 강한 기식이 특징이고 ㄴ·ㅁ에서는 공기가 코로 지나가요."},
    {"id":"sound-m02-10","category":"초성·받침 복합 구별","set":["강","간","칸"],"contrast":"초성 ㄱ·ㅋ / 받침 ㅇ·ㄴ","meaningVi":{"강":"sông","간":"gan","칸":"ngăn; ô"},"note":"강과 간은 받침만 다르고, 간과 칸은 첫소리만 달라요. ㅏ는 세 단어에서 같으므로 첫소리와 끝소리를 함께 들어요.","noteVi":"강 và 간 chỉ khác phụ âm cuối; 간 và 칸 chỉ khác phụ âm đầu. Cả ba có cùng ㅏ, nên chú ý cả đầu và cuối âm tiết.","mouth":"ㄱ·ㅋ은 혀 뒤쪽으로 시작해요. ㅇ은 혀 뒤쪽, ㄴ은 혀끝으로 받침을 만들어요.","airflow":"ㅋ에서는 강한 기식을 내고 ㄴ·ㅇ에서는 코로 공기가 흐르게 해요."},
    {"id":"sound-m02-11","category":"발음 변화·연음 구별","set":["굳이","굳은"],"contrast":"구개음화·연음: [구지]·[구든]","meaningVi":{"굳이":"nhất thiết; cố tình làm cho bằng được","굳은":"cứng; đã đông cứng (dạng bổ nghĩa)"},"note":"굳이에선 ㄷ 받침이 접미사 이와 만나 ㅈ으로 바뀌어 [구지]가 돼요. 굳은은 ㄷ이 모음으로 시작하는 어미 은의 첫소리로 이어져 [구든]이 돼요.","noteVi":"Trong 굳이, ㄷ cuối gặp hậu tố 이 và chuyển thành ㅈ, tạo [구지]. Trong 굳은, ㄷ nối sang đầu đuôi từ 은 bắt đầu bằng nguyên âm, tạo [구든].","mouth":"[구지]는 혀 앞부분으로 ㅈ을 만들고, [구든]은 혀끝을 윗잇몸에 붙였다 떼어 ㄷ을 만들어요.","airflow":"ㅈ의 짧은 마찰음을 듣고 ㄷ의 폐쇄와 구별하세요. 음절 사이를 불필요하게 끊지 마세요."},
    {"id":"sound-m02-12","category":"발음 변화·연음 구별","set":["닫는","닫은"],"contrast":"비음화·연음: [단는]·[다든]","meaningVi":{"닫는":"đóng (dạng bổ nghĩa hiện tại)","닫은":"đã đóng (dạng bổ nghĩa)"},"note":"닫는은 받침 ㄷ이 ㄴ 앞에서 ㄴ으로 바뀌어 [단는]으로 발음해요. 닫은은 ㄷ 받침이 뒤 음절 첫소리로 이어져 [다든]이 돼요.","noteVi":"닫는 được phát âm [단는] vì ㄷ cuối chuyển thành ㄴ trước ㄴ. 닫은 được phát âm [다든] vì ㄷ nối sang đầu âm tiết sau.","mouth":"[단는]에서는 혀끝을 윗잇몸에 댄 채 ㄴ 소리를 이어 가고, [다든]에서는 혀끝을 떼며 ㄷ과 ㅡ를 연결해요.","airflow":"[단는]은 코로 공기를 보내고, [다든]은 ㄷ의 폐쇄를 풀어 모음으로 이어 가세요."},
    {"id":"sound-m02-13","category":"비슷한 실생활 단어","set":["기차","기자"],"contrast":"실생활 어휘: ㅊ·ㅈ","meaningVi":{"기차":"tàu hỏa","기자":"phóng viên"},"note":"첫 음절 기는 같고 두 번째 음절의 초성 ㅊ과 ㅈ이 달라요. ㅊ의 강한 기식과 ㅈ의 상대적으로 약한 기식을 비교해요.","noteVi":"Âm tiết đầu 기 giống nhau; phụ âm đầu ㅊ và ㅈ ở âm tiết thứ hai khác nhau. So sánh luồng hơi mạnh của ㅊ với luồng hơi tương đối nhẹ của ㅈ.","mouth":"혀 앞부분을 윗잇몸 뒤쪽에 가까이했다 떼며 두 번째 음절을 발음하세요.","airflow":"기차의 ㅊ에서 기식을 더 강하게 내고 기자의 ㅈ에서는 과도한 숨을 내지 않아요."},
    {"id":"sound-m02-14","category":"비슷한 실생활 단어","set":["버스","버섯"],"contrast":"실생활 어휘: ㅡ·ㅓ 및 받침","meaningVi":{"버스":"xe buýt","버섯":"nấm"},"note":"첫 음절 버는 같아요. 버스는 ㅡ로 끝나고, 버섯은 ㅓ 뒤에 ㅅ 받침이 있어 단독으로 [버섣]으로 발음해요.","noteVi":"Âm tiết đầu 버 giống nhau. 버스 kết thúc bằng ㅡ, còn 버섯 có ㅓ và phụ âm cuối ㅅ, khi đứng riêng được phát âm [버섣].","mouth":"스에서는 혀를 높이고, 섯에서는 턱을 조금 더 열었다가 혀끝을 윗잇몸에 대요.","airflow":"버스는 모음으로 끝나고, 버섯은 혀끝으로 막은 채 끝내며 받침을 터뜨리지 않아요."},
    {"id":"sound-m03-01","category":"평음·된소리·거센소리","set":["배","빼","패"],"contrast":"ㅂ·ㅃ·ㅍ","meaningVi":{"배":"quả lê; bụng; thuyền","빼":"bỏ ra; rút ra (cách nói thân mật)","패":"thẻ; quân bài"},"note":"모음 ㅐ는 같고 첫소리만 달라요. ㅃ은 긴장된 된소리이고 ㅍ은 기식이 강한 거센소리예요. ㅂ과 ㅍ의 구별에는 모음이 시작되는 높이도 단서가 될 수 있어요.","noteVi":"Cả ba có cùng nguyên âm ㅐ, chỉ khác phụ âm đầu. ㅃ là âm căng, còn ㅍ là âm bật hơi. Cao độ lúc bắt đầu nguyên âm cũng có thể giúp phân biệt ㅂ và ㅍ.","mouth":"두 입술을 붙였다 떼면서 같은 ㅐ의 입 모양으로 이어 가세요.","airflow":"ㅃ에서는 숨을 크게 내뿜지 않고, ㅍ에서는 강한 기식을 느껴 보세요."},
    {"id":"sound-m03-02","category":"평음·된소리·거센소리","set":["달리다","딸리다"],"contrast":"ㄷ·ㄸ","meaningVi":{"달리다":"chạy","딸리다":"đi kèm; không đủ"},"note":"첫소리 ㄷ과 ㄸ의 차이가 뜻을 바꿔요. ㄸ은 된소리로 발성의 긴장이 더 강해요. 뒤의 음절과 받침은 같아요.","noteVi":"Sự khác biệt giữa ㄷ và ㄸ ở đầu từ làm thay đổi nghĩa. ㄸ là âm căng; các âm còn lại giống nhau.","mouth":"혀끝을 윗잇몸에 댔다 떼며 첫소리를 만들고, 뒤의 ㄹㄹ은 혀끝을 윗잇몸에 댄 채 이어 주세요.","airflow":"ㄸ은 거센소리처럼 강한 숨을 내뿜지 않아요. 뒤 음절과 끊지 않고 연결하세요."},
    {"id":"sound-m03-03","category":"기본 모음 구별","set":["글","골"],"contrast":"ㅡ·ㅗ","meaningVi":{"글":"bài viết; chữ viết","골":"bàn thắng; thung lũng"},"note":"초성 ㄱ과 받침 ㄹ은 같아요. ㅡ는 혀를 높이고 입술을 둥글게 하지 않는 모음이고, ㅗ는 입술을 둥글게 모으는 모음이에요.","noteVi":"Cùng phụ âm đầu ㄱ và phụ âm cuối ㄹ. ㅡ là nguyên âm có lưỡi cao, môi không tròn; ㅗ là nguyên âm tròn môi.","mouth":"ㅡ에서는 입술을 자연스럽게 유지하고, ㅗ에서는 입술을 둥글게 모아요. 마지막에는 혀끝을 윗잇몸에 대세요.","airflow":"모음에서 음성을 고르게 유지하고 받침 ㄹ에서 혀 옆으로 공기를 보내세요."},
    {"id":"sound-m03-04","category":"기본 모음 구별","set":["머리","마리"],"contrast":"ㅓ·ㅏ","meaningVi":{"머리":"đầu; tóc","마리":"con (đơn vị đếm động vật)"},"note":"첫 음절의 ㅓ와 ㅏ가 달라요. 두 모음 모두 입술을 둥글게 하지 않지만 ㅏ는 ㅓ보다 턱을 더 열고 혀를 낮춰요. 리는 같아요.","noteVi":"Nguyên âm ㅓ và ㅏ ở âm tiết đầu khác nhau. Cả hai đều không tròn môi, nhưng với ㅏ, hàm mở rộng hơn và lưỡi thấp hơn. Phần 리 giống nhau.","mouth":"두 입술을 닫아 ㅁ을 만든 뒤 머는 ㅓ, 마는 ㅏ의 입 모양으로 이동하세요.","airflow":"ㅁ의 코소리에서 모음으로 부드럽게 이어 가세요."},
    {"id":"sound-m03-05","category":"이중모음 구별","set":["겨울","거울"],"contrast":"ㅕ·ㅓ","meaningVi":{"겨울":"mùa đông","거울":"gương"},"note":"겨는 ㅣ와 비슷한 짧은 반모음에서 ㅓ로 이어지는 ㅕ를 포함해요. 거는 ㅓ로 바로 시작해요. 뒤 음절 울은 같아요.","noteVi":"겨 có nguyên âm ㅕ, bắt đầu bằng âm lướt gần với ㅣ rồi chuyển sang ㅓ. 거 bắt đầu ngay bằng ㅓ. Âm tiết 울 giống nhau.","mouth":"겨에서는 혀 앞부분을 잠깐 높였다가 ㅓ로 이동하고, 거에서는 처음부터 ㅓ의 입 모양을 만드세요.","airflow":"겨를 기어처럼 두 음절로 끊지 말고 한 음절 안에서 이어 주세요."},
    {"id":"sound-m03-06","category":"이중모음 구별","set":["교통","고통"],"contrast":"ㅛ·ㅗ","meaningVi":{"교통":"giao thông","고통":"nỗi đau; sự đau đớn"},"note":"교는 짧은 반모음에서 ㅗ로 이어지는 ㅛ이고, 고는 ㅗ로 바로 발음해요. 뒤의 통은 같으므로 첫 음절의 차이를 집중해서 들어요.","noteVi":"교 có ㅛ, chuyển từ âm lướt gần với ㅣ sang ㅗ; 고 dùng ㅗ trực tiếp. Âm tiết 통 giống nhau, hãy chú ý âm tiết đầu.","mouth":"교에서는 혀 앞쪽을 높였다가 입술을 둥글게 모으고, 고에서는 처음부터 ㅗ의 입 모양을 만들어요.","airflow":"반모음을 늘이지 말고, 두 단어의 통에서는 ㅌ의 기식을 유지하세요."},
    {"id":"sound-m03-07","category":"받침 발음 구별","set":["문","묵"],"contrast":"받침 ㄴ·ㄱ","meaningVi":{"문":"cửa","묵":"món thạch đông từ tinh bột"},"note":"초성 ㅁ과 모음 ㅜ는 같아요. 문은 혀끝에서 만드는 ㄴ 코소리로 끝나고, 묵은 혀 뒤쪽에서 만드는 ㄱ 폐쇄음으로 끝나요.","noteVi":"Cùng phụ âm đầu ㅁ và nguyên âm ㅜ. 문 kết thúc bằng âm mũi ㄴ ở đầu lưỡi; 묵 kết thúc bằng âm tắc ㄱ ở phần sau lưỡi.","mouth":"문은 혀끝을 윗잇몸에 대고 묵은 혀 뒤쪽을 연구개에 붙이세요.","airflow":"ㄴ에서는 코로 공기가 흐르고, ㄱ은 터뜨리지 않은 채 끝내요. 받침 뒤에 모음을 붙이지 마세요."},
    {"id":"sound-m03-08","category":"받침 발음 구별","set":["말","맛"],"contrast":"받침 ㄹ·ㅅ: [말]·[맏]","meaningVi":{"말":"lời nói; ngựa","맛":"vị; hương vị"},"note":"맛은 단독으로 발음할 때 받침 ㅅ이 대표음 ㄷ으로 바뀌어 [맏]이 돼요. 말의 ㄹ은 혀 옆으로 공기가 흐르는 소리이므로 끝소리가 달라요.","noteVi":"Khi đứng riêng, 맛 được phát âm [맏] vì ㅅ cuối âm tiết chuyển thành âm cuối ㄷ. ㄹ trong 말 cho luồng hơi đi qua hai bên lưỡi, nên âm cuối khác nhau.","mouth":"두 단어 모두 끝에서 혀끝을 윗잇몸에 대지만 말은 혀 옆을 열고 맛은 공기 통로를 막아요.","airflow":"ㄹ에서는 혀 옆으로 공기를 보내고, [맏]의 ㄷ 받침은 터뜨리지 마세요."},
    {"id":"sound-m03-09","category":"초성·받침 복합 구별","set":["겁","검","컵"],"contrast":"초성 ㄱ·ㅋ / 받침 ㅂ·ㅁ","meaningVi":{"겁":"nỗi sợ","검":"kiếm","컵":"cốc; ly"},"note":"겁과 검은 받침이 다르고, 겁과 컵은 첫소리가 달라요. 세 단어 모두 모음 ㅓ가 같으므로 첫소리와 끝소리를 집중해서 들어요.","noteVi":"겁 và 검 khác phụ âm cuối; 겁 và 컵 khác phụ âm đầu. Cả ba đều có nguyên âm ㅓ. Hãy chú ý âm đầu và âm cuối.","mouth":"ㄱ·ㅋ은 혀 뒤쪽을 사용하고, 받침 ㅂ·ㅁ은 두 입술을 닫아 만들어요.","airflow":"ㅋ에서는 기식이 강하고 받침 ㅁ에서는 코로 공기가 흐르지만 ㅂ은 공기 흐름을 막아요."},
    {"id":"sound-m03-10","category":"초성·받침 복합 구별","set":["반","판","팥"],"contrast":"초성 ㅂ·ㅍ / 받침 ㄴ·ㅌ","meaningVi":{"반":"một nửa; lớp","판":"tấm; ván (một ván chơi)","팥":"đậu đỏ"},"note":"반과 판은 첫소리 ㅂ·ㅍ이 달라요. 판과 팥은 받침이 다르며 팥의 ㅌ은 단독 발음에서 ㄷ으로 소리 나 [팓]이 돼요.","noteVi":"반 và 판 khác phụ âm đầu ㅂ và ㅍ. 판 và 팥 khác phụ âm cuối; khi đứng riêng, ㅌ cuối trong 팥 được phát âm thành ㄷ: [팓].","mouth":"ㅂ·ㅍ은 두 입술을 닫았다 떼고, 끝에서는 혀끝을 윗잇몸에 대어 ㄴ이나 ㄷ을 만들어요.","airflow":"ㅍ은 강한 기식, ㄴ은 코소리, 받침 ㄷ은 공기를 막고 터뜨리지 않는 소리예요."},
    {"id":"sound-m03-11","category":"발음 변화·연음 구별","set":["좋다","좋아"],"contrast":"격음화·ㅎ 탈락: [조타]·[조아]","meaningVi":{"좋다":"tốt","좋아":"tốt; thích (cách nói thân mật)"},"note":"좋다에서는 받침 ㅎ과 뒤의 ㄷ이 합쳐져 ㅌ으로 소리 나 [조타]가 돼요. 좋아에서는 모음으로 시작하는 어미 아 앞에서 ㅎ이 탈락해 [조아]가 돼요.","noteVi":"Trong 좋다, ㅎ cuối kết hợp với ㄷ sau thành ㅌ, tạo [조타]. Trong 좋아, ㅎ bị lược bỏ trước đuôi 아 bắt đầu bằng nguyên âm, tạo [조아].","mouth":"[조타]의 ㅌ은 혀끝을 윗잇몸에 붙였다 떼고, [조아]는 ㅗ에서 ㅏ로 바로 이동하세요.","airflow":"[조타]에서는 ㅌ의 기식을 내고, [조아]에서는 ㅎ 소리를 따로 넣지 마세요."},
    {"id":"sound-m03-12","category":"발음 변화·연음 구별","set":["같이","같은"],"contrast":"구개음화·연음: [가치]·[가튼]","meaningVi":{"같이":"cùng nhau","같은":"giống nhau; cùng loại (dạng bổ nghĩa)"},"note":"같이에서는 받침 ㅌ이 접미사 이와 만나 ㅊ으로 바뀌어 [가치]가 돼요. 같은에서는 받침 ㅌ이 모음으로 시작하는 어미 은으로 이어져 [가튼]이 돼요.","noteVi":"Trong 같이, ㅌ cuối gặp hậu tố 이 và chuyển thành ㅊ, tạo [가치]. Trong 같은, ㅌ nối sang đầu đuôi từ 은 bắt đầu bằng nguyên âm, tạo [가튼].","mouth":"[가치]는 혀 앞부분으로 ㅊ을, [가튼]은 혀끝으로 ㅌ을 만들어요. 같은의 마지막 ㄴ도 잊지 마세요.","airflow":"ㅊ은 마찰과 기식, ㅌ은 폐쇄를 푼 뒤 강한 기식이 특징이에요. 음절을 자연스럽게 이어 가세요."},
    {"id":"sound-m03-13","category":"비슷한 실생활 단어","set":["의자","의사"],"contrast":"실생활 어휘: ㅈ·ㅅ","meaningVi":{"의자":"ghế","의사":"bác sĩ; ý định"},"note":"첫 음절 의는 두 단어에서 같아요. 자는 혀 앞부분으로 공기를 잠깐 막았다가 마찰을 내는 ㅈ, 사는 좁은 틈에서 공기를 계속 내보내는 ㅅ으로 시작해요.","noteVi":"Âm tiết đầu 의 giống nhau. 자 bắt đầu bằng âm tắc-xát ㅈ, còn 사 bắt đầu bằng âm xát ㅅ với luồng hơi đi qua khe hẹp liên tục.","mouth":"ㅈ은 혀 앞부분으로 잠깐 막았다 떼고, ㅅ은 좁은 틈을 유지하세요.","airflow":"ㅈ의 짧은 마찰과 ㅅ의 이어지는 마찰을 구별해 보세요."},
    {"id":"sound-m03-14","category":"비슷한 실생활 단어","set":["수박","수학"],"contrast":"실생활 어휘: ㅂ·ㅎ","meaningVi":{"수박":"dưa hấu","수학":"toán học"},"note":"첫 음절 수와 두 번째 음절의 ㅏ·받침 ㄱ은 같아요. 박은 두 입술로 시작하는 ㅂ, 학은 목에서 기식이 나는 ㅎ으로 시작해요.","noteVi":"Âm tiết đầu 수, nguyên âm ㅏ và phụ âm cuối ㄱ ở âm tiết thứ hai đều giống nhau. 박 bắt đầu bằng ㅂ tạo bằng hai môi, còn 학 bắt đầu bằng ㅎ với hơi đi qua thanh môn.","mouth":"박에서는 두 입술을 닫았다 떼고 학에서는 입을 열어 ㅎ과 ㅏ를 이어 주세요. 끝에서 혀 뒤쪽으로 ㄱ을 막아요.","airflow":"ㅎ에서는 숨이 흐르는 소리를 느끼고, 두 단어 모두 끝의 ㄱ을 터뜨리지 마세요."}
  ];
  const dialogues = [
    { id: "takeout", scene: "카페", line: "드시고 가세요, 포장이세요?", prompt: "가져갈 때 가장 자연스러운 대답은?", choices: ["포장해 주세요.", "여기서 먹을게요.", "아까 먹었어요.", "지금 계산했어요."], correct: 0, note: "포장해 주세요 = Cho tôi mang đi." },
    { id: "bag", scene: "편의점", line: "봉투 필요하세요?", prompt: "봉투 한 장을 부탁하려면?", choices: ["아니요, 안 샀어요.", "네, 하나 주세요.", "네, 봉투가 작아요.", "하나밖에 없어요."], correct: 1, note: "네, 하나 주세요 = Vâng, cho tôi một cái." },
    { id: "meet", scene: "직장", line: "내일 오전 열 시에 뵐까요?", prompt: "시간이 괜찮을 때 대답은?", choices: ["어제 뵀어요.", "열 시는 지났어요.", "네, 그때 뵙겠습니다.", "지금 열 시예요."], correct: 2, note: "뵙겠습니다는 만나겠습니다의 공손한 표현이에요." },
    { id: "heat", scene: "식당", line: "많이 매운데 괜찮으세요?", prompt: "덜 맵게 부탁하려면?", choices: ["매운 게 많아요.", "네, 안 괜찮아요.", "더 맵게 해 주세요.", "조금 덜 맵게 해 주세요."], correct: 3, note: "덜 맵게 = ít cay hơn." },
    { id: "delay", scene: "친구와 약속", line: "지금 어디야?", prompt: "늦는 상황을 자연스럽게 설명하면?", choices: ["미안, 길이 막혀서 조금 늦을 것 같아.", "지금 어디였어?", "조금 늦었었니?", "길을 잘 막았어."], correct: 0, note: "조금 늦을 것 같아는 곧 늦을 것으로 예상할 때 써요." },
    { id: "receipt", scene: "상점", line: "영수증 드릴까요?", prompt: "필요하지 않을 때는?", choices: ["영수증이 많네요.", "아니요, 괜찮아요. 감사합니다.", "네, 어제 받았어요.", "아직 쇼핑하지 않았어요."], correct: 1, note: "정중하게 거절할 때 '아니요, 괜찮아요'를 자주 써요." },
    { id: "hospital", scene: "병원", line: "어디가 불편하세요?", prompt: "목이 아픈 상황이라면?", choices: ["목은 길어요.", "목이 필요해요.", "목이 아프고 열도 조금 나요.", "목을 잘 먹어요."], correct: 2, note: "증상을 말할 때 '목이 아파요', '열이 나요'라고 해요." },
    { id: "station", scene: "지하철", line: "어디까지 가세요?", prompt: "서울역이 목적지라면?", choices: ["서울역에서 왔어요.", "서울역에 살아요.", "서울역이 있어요.", "서울역까지 가요."], correct: 3, note: "목적지에 '까지'를 붙여 도착 범위를 표현해요." },
    { id: "time", scene: "일상", line: "오늘 저녁에 시간 있으세요?", prompt: "정중하게 시간이 없다고 하려면?", choices: ["죄송한데 오늘은 약속이 있어요.", "오늘 저녁이에요.", "시간을 잊어버렸어요.", "저녁을 만들었어요."], correct: 0, note: "'죄송한데'로 부드럽게 거절할 수 있어요." },
    { id: "order", scene: "식당", line: "주문 도와드릴까요?", prompt: "메뉴를 조금 더 보고 싶다면?", choices: ["음식을 돕고 있어요.", "조금만 더 보고 주문할게요.", "메뉴를 봤던 날이에요.", "주문이 저기 있어요."], correct: 1, note: "조금만 더 보고 주문할게요 = Tôi xem thêm một chút rồi gọi món." },
    {"id":"dialog-b01-01","category":"식당·카페·편의점","level":"기초","scene":"식당","line":"몇 분이세요?","lineVi":"Quý khách có mấy người ạ?","prompt":"두 명이 식사하러 왔다면?","promptVi":"Nếu hai người đến ăn thì trả lời thế nào?","choices":["두 명이에요.","두 시예요.","두 개 주세요.","이틀이에요."],"choicesVi":["Hai người ạ.","Hai giờ ạ.","Cho tôi hai cái.","Hai ngày ạ."],"correct":0,"note":"사람 수는 ‘명’으로 세어요. ‘두 명’은 식사 인원을 알려 주는 표현이에요.","noteVi":"Dùng 명 để đếm người. 두 명 cho biết có hai người đến ăn."},
    {"id":"dialog-b01-02","category":"식당·카페·편의점","level":"기초","scene":"카페","line":"따뜻한 걸로 드릴까요, 차가운 걸로 드릴까요?","lineVi":"Quý khách muốn đồ uống nóng hay lạnh ạ?","prompt":"차가운 음료를 원한다면?","promptVi":"Nếu muốn đồ uống lạnh?","choices":["따뜻한 걸로 주세요.","차가운 걸로 주세요.","작은 사이즈로 주세요.","포장해 주세요."],"choicesVi":["Cho tôi loại nóng ạ.","Cho tôi loại lạnh ạ.","Cho tôi cỡ nhỏ ạ.","Cho tôi mang đi ạ."],"correct":1,"note":"‘~걸로 주세요’는 제시된 종류 중 하나를 고를 때 써요. 차가운 것을 선택해야 해요.","noteVi":"Dùng ~걸로 주세요 để chọn một trong các loại được đưa ra. Ở đây cần chọn loại lạnh."},
    {"id":"dialog-b01-03","category":"식당·카페·편의점","level":"기초","scene":"편의점","line":"카드로 하시겠어요, 현금으로 하시겠어요?","lineVi":"Quý khách muốn thanh toán bằng thẻ hay tiền mặt?","prompt":"현금으로 결제하고 싶다면?","promptVi":"Nếu muốn trả bằng tiền mặt?","choices":["카드로 할게요.","영수증 주세요.","현금으로 할게요.","봉투도 주세요."],"choicesVi":["Tôi sẽ trả bằng thẻ.","Cho tôi hóa đơn ạ.","Tôi sẽ trả bằng tiền mặt.","Cho tôi thêm túi ạ."],"correct":2,"note":"‘현금으로’에서 ‘으로’는 결제 수단을 나타내요.","noteVi":"Trong 현금으로, tiểu từ 으로 chỉ phương tiện thanh toán."},
    {"id":"dialog-b01-04","category":"쇼핑·마트·시장","level":"기초","scene":"옷가게","line":"사이즈는 괜찮으세요?","lineVi":"Kích cỡ có vừa không ạ?","prompt":"옷이 작아서 큰 사이즈가 필요하다면?","promptVi":"Nếu áo hơi nhỏ và cần cỡ lớn hơn?","choices":["한 사이즈 작은 거 있나요?","이 사이즈로 할게요.","다른 색도 있나요?","한 사이즈 큰 거 있나요?"],"choicesVi":["Có cỡ nhỏ hơn một cỡ không ạ?","Tôi lấy cỡ này.","Có màu khác không ạ?","Có cỡ lớn hơn một cỡ không ạ?"],"correct":3,"note":"‘한 사이즈 큰 거’는 현재 입어 본 옷보다 한 단계 큰 크기를 뜻해요.","noteVi":"한 사이즈 큰 거 nghĩa là cỡ lớn hơn một bậc so với đồ đang thử."},
    {"id":"dialog-b01-05","category":"쇼핑·마트·시장","level":"기초","scene":"마트","line":"찾으시는 상품 있으세요?","lineVi":"Quý khách đang tìm sản phẩm nào ạ?","prompt":"우유가 어디에 있는지 물으려면?","promptVi":"Nếu muốn hỏi sữa ở đâu?","choices":["우유는 어디에 있어요?","우유는 얼마예요?","우유 두 개 주세요.","우유는 안 살게요."],"choicesVi":["Sữa ở đâu ạ?","Sữa giá bao nhiêu ạ?","Cho tôi hai hộp sữa.","Tôi sẽ không mua sữa."],"correct":0,"note":"‘어디에 있어요?’는 물건이 있는 위치를 묻는 표현이에요.","noteVi":"어디에 있어요? dùng để hỏi vị trí của đồ vật."},
    {"id":"dialog-b01-06","category":"쇼핑·마트·시장","level":"기초","scene":"시장","line":"사과 한 봉지에 오천 원이에요.","lineVi":"Một túi táo giá năm nghìn won.","prompt":"한 봉지만 사고 싶다면?","promptVi":"Nếu chỉ muốn mua một túi?","choices":["두 봉지 주세요.","한 봉지만 주세요.","반만 주세요.","다음에 살게요."],"choicesVi":["Cho tôi hai túi ạ.","Cho tôi đúng một túi ạ.","Cho tôi một nửa thôi.","Lần sau tôi sẽ mua."],"correct":1,"note":"‘만’은 수량을 제한해요. 한 봉지만 달라고 하면 한 봉지를 사겠다는 뜻이에요.","noteVi":"만 có nghĩa là chỉ. 한 봉지만 주세요 nghĩa là chỉ lấy một túi."},
    {"id":"dialog-b01-07","category":"버스·지하철·택시","level":"기초","scene":"버스","line":"이 버스는 시청 앞을 지나가요.","lineVi":"Xe buýt này đi qua trước tòa thị chính.","prompt":"시청 앞 정류장에서 내리면 되는지 확인하려면?","promptVi":"Nếu muốn xác nhận có nên xuống ở trạm trước tòa thị chính?","choices":["시청에서 출발했어요.","여기서 탈게요.","시청 앞 정류장에서 내리면 되나요?","시청에는 안 가요."],"choicesVi":["Tôi đã xuất phát từ tòa thị chính.","Tôi sẽ lên xe ở đây.","Tôi xuống ở trạm trước tòa thị chính là được phải không ạ?","Tôi không đến tòa thị chính."],"correct":2,"note":"‘~면 되나요?’는 어떤 방법이나 행동이 맞는지 확인할 때 써요. 버스에서 내릴 정류장을 확인하는 상황이에요.","noteVi":"Dùng ~면 되나요? để xác nhận một cách làm có đúng không. Ở đây bạn hỏi để xác nhận trạm cần xuống."},
    {"id":"dialog-b01-08","category":"버스·지하철·택시","level":"기초","scene":"지하철","line":"어느 노선으로 갈아타세요?","lineVi":"Bạn chuyển sang tuyến nào?","prompt":"2호선으로 갈아탈 예정이라면?","promptVi":"Nếu định chuyển sang tuyến số 2?","choices":["2번 출구로 나가요.","두 정거장 전에 내렸어요.","두 장 살게요.","2호선으로 갈아타요."],"choicesVi":["Tôi ra bằng cửa số 2.","Tôi đã xuống trước đó hai ga.","Tôi sẽ mua hai vé.","Tôi chuyển sang tuyến số 2."],"correct":3,"note":"‘갈아타다’는 다른 버스나 지하철로 바꾸어 타는 뜻이에요.","noteVi":"갈아타다 nghĩa là chuyển sang xe buýt hoặc tàu điện ngầm khác."},
    {"id":"dialog-b01-09","category":"버스·지하철·택시","level":"기초","scene":"택시","line":"어디로 모실까요?","lineVi":"Quý khách muốn đi đâu ạ?","prompt":"공항으로 가고 싶다면?","promptVi":"Nếu muốn đến sân bay?","choices":["공항으로 가 주세요.","공항에서 왔어요.","공항은 멀어요?","여기서 기다릴게요."],"choicesVi":["Cho tôi đến sân bay ạ.","Tôi đến từ sân bay.","Sân bay có xa không ạ?","Tôi sẽ đợi ở đây."],"correct":0,"note":"‘~으로 가 주세요’로 운전자에게 목적지를 알려 줄 수 있어요.","noteVi":"Dùng ~으로 가 주세요 để cho tài xế biết điểm đến."},
    {"id":"dialog-b01-10","category":"회사·직장·공장","level":"기초","scene":"회사","line":"이 서류 오늘 안에 보낼 수 있어요?","lineVi":"Bạn có thể gửi tài liệu này trong hôm nay không?","prompt":"오늘 보낼 수 있다고 대답하려면?","promptVi":"Nếu muốn trả lời rằng có thể gửi hôm nay?","choices":["내일 보내도 될까요?","네, 오늘 안에 보낼게요.","아직 못 받았어요.","어제 보냈어요."],"choicesVi":["Ngày mai gửi có được không ạ?","Vâng, tôi sẽ gửi trong hôm nay.","Tôi vẫn chưa nhận được.","Tôi đã gửi hôm qua."],"correct":1,"note":"‘오늘 안에’는 오늘이 끝나기 전까지라는 뜻이에요.","noteVi":"오늘 안에 nghĩa là trước khi ngày hôm nay kết thúc."},
    {"id":"dialog-b01-11","category":"회사·직장·공장","level":"기초","scene":"직장","line":"점심은 같이 드실래요?","lineVi":"Bạn có muốn ăn trưa cùng không?","prompt":"같이 먹겠다고 답하려면?","promptVi":"Nếu muốn đồng ý ăn cùng?","choices":["오늘은 따로 먹을게요.","저는 이미 먹었어요.","네, 같이 먹어요.","저녁에 만나요."],"choicesVi":["Hôm nay tôi sẽ ăn riêng.","Tôi đã ăn rồi.","Vâng, cùng ăn nhé.","Hẹn gặp vào buổi tối."],"correct":2,"note":"‘같이 먹어요’는 함께 식사하자는 제안을 받아들이는 표현이에요.","noteVi":"같이 먹어요 là cách đồng ý với lời rủ đi ăn cùng."},
    {"id":"dialog-b01-12","category":"회사·직장·공장","level":"기초","scene":"공장","line":"작업 방법을 이해하셨어요?","lineVi":"Bạn đã hiểu cách làm việc chưa?","prompt":"이해하지 못해서 다시 설명을 부탁하려면?","promptVi":"Nếu chưa hiểu và muốn nhờ giải thích lại?","choices":["네, 다 이해했어요.","작업을 끝냈어요.","제가 설명해 드릴게요.","한 번 더 설명해 주세요."],"choicesVi":["Vâng, tôi hiểu hết rồi.","Tôi đã làm xong công việc.","Tôi sẽ giải thích cho anh/chị.","Xin giải thích thêm một lần nữa."],"correct":3,"note":"‘한 번 더’는 같은 행동을 다시 한 번 해 달라는 뜻이에요. 모를 때는 확인하는 것이 중요해요.","noteVi":"한 번 더 nghĩa là thêm một lần nữa. Khi chưa hiểu, cần hỏi lại cho rõ."},
    {"id":"dialog-b01-13","category":"병원·약국·건강","level":"기초","scene":"병원","line":"언제부터 아프셨어요?","lineVi":"Bạn bị đau từ khi nào?","prompt":"어제부터 아팠다고 말하려면?","promptVi":"Nếu muốn nói rằng bị đau từ hôm qua?","choices":["어제부터 아팠어요.","내일부터 갈게요.","어제 나았어요.","한 번만 아팠어요."],"choicesVi":["Tôi bị đau từ hôm qua.","Tôi sẽ đi từ ngày mai.","Hôm qua tôi đã khỏi.","Tôi chỉ bị đau một lần."],"correct":0,"note":"‘부터’는 증상이 시작된 시점을 나타내요.","noteVi":"부터 chỉ thời điểm bắt đầu của triệu chứng."},
    {"id":"dialog-b01-14","category":"병원·약국·건강","level":"기초","scene":"약국","line":"처방전 가지고 오셨어요?","lineVi":"Bạn có mang đơn thuốc theo không?","prompt":"처방전을 가져왔다면?","promptVi":"Nếu đã mang đơn thuốc?","choices":["아니요, 집에 두고 왔어요.","네, 여기 있어요.","아직 진료를 안 받았어요.","다음에 가져올게요."],"choicesVi":["Không, tôi để quên ở nhà.","Vâng, ở đây ạ.","Tôi chưa đi khám.","Lần sau tôi sẽ mang đến."],"correct":1,"note":"‘여기 있어요’는 가지고 있는 물건을 보여 줄 때 쓰는 표현이에요.","noteVi":"여기 있어요 dùng khi đưa ra hoặc chỉ vật mình đang có."},
    {"id":"dialog-b01-15","category":"병원·약국·건강","level":"기초","scene":"병원 접수","line":"예약하고 오셨어요?","lineVi":"Bạn đã đặt lịch trước khi đến chưa?","prompt":"예약 없이 방문했다면?","promptVi":"Nếu đến mà chưa đặt lịch?","choices":["네, 아홉 시로 예약했어요.","예약을 변경했어요.","아니요, 예약 안 했어요.","예약 시간보다 일찍 왔어요."],"choicesVi":["Vâng, tôi đã đặt lúc chín giờ.","Tôi đã đổi lịch hẹn.","Không, tôi chưa đặt lịch.","Tôi đến sớm hơn giờ hẹn."],"correct":2,"note":"‘안 했어요’는 하지 않았다는 부정 표현이에요.","noteVi":"안 했어요 là cách nói phủ định rằng chưa hoặc không làm việc đó."},
    {"id":"dialog-b01-16","category":"은행·우체국·행정기관","level":"기초","scene":"은행","line":"어떤 업무 보러 오셨어요?","lineVi":"Bạn đến làm giao dịch gì ạ?","prompt":"새 계좌를 만들고 싶다면?","promptVi":"Nếu muốn mở tài khoản mới?","choices":["돈을 찾고 싶어요.","돈을 보내고 싶어요.","비밀번호를 바꾸고 싶어요.","계좌를 만들고 싶어요."],"choicesVi":["Tôi muốn rút tiền.","Tôi muốn chuyển tiền.","Tôi muốn đổi mật khẩu.","Tôi muốn mở tài khoản."],"correct":3,"note":"‘~고 싶어요’는 원하는 일을 말할 때 쓰고, ‘계좌를 만들다’는 계좌 개설을 뜻해요.","noteVi":"~고 싶어요 diễn tả mong muốn. 계좌를 만들다 nghĩa là mở tài khoản."},
    {"id":"dialog-b01-17","category":"은행·우체국·행정기관","level":"기초","scene":"우체국","line":"어디로 보내실 건가요?","lineVi":"Bạn định gửi đến đâu?","prompt":"베트남으로 소포를 보내려면?","promptVi":"Nếu muốn gửi bưu kiện sang Việt Nam?","choices":["베트남으로 보내려고요.","베트남에서 받았어요.","여기에서 찾을게요.","내일 다시 올게요."],"choicesVi":["Tôi định gửi sang Việt Nam.","Tôi đã nhận từ Việt Nam.","Tôi sẽ nhận ở đây.","Ngày mai tôi sẽ quay lại."],"correct":0,"note":"‘~으로 보내다’는 물건을 보낼 목적지를 나타내요.","noteVi":"~으로 보내다 chỉ nơi đến của món đồ được gửi."},
    {"id":"dialog-b01-18","category":"은행·우체국·행정기관","level":"기초","scene":"행정기관","line":"어떤 서류가 필요하세요?","lineVi":"Bạn cần giấy tờ nào ạ?","prompt":"외국인등록 사실증명이 필요한 상황이라면?","promptVi":"Nếu cần giấy xác nhận đăng ký người nước ngoài?","choices":["여권을 잃어버렸어요.","외국인등록 사실증명이 필요해요.","주소를 바꾸고 싶어요.","서류를 이미 받았어요."],"choicesVi":["Tôi bị mất hộ chiếu.","Tôi cần giấy xác nhận đăng ký người nước ngoài.","Tôi muốn đổi địa chỉ.","Tôi đã nhận giấy tờ rồi."],"correct":1,"note":"필요한 서류 이름 뒤에 ‘이/가 필요해요’를 붙여요.","noteVi":"Thêm 이/가 필요해요 sau tên giấy tờ cần thiết."},
    {"id":"dialog-b01-19","category":"집·부동산·생활시설","level":"기초","scene":"부동산","line":"어떤 집을 찾으세요?","lineVi":"Bạn đang tìm nhà như thế nào?","prompt":"방이 두 개인 집을 원한다면?","promptVi":"Nếu muốn nhà có hai phòng?","choices":["방이 한 개인 집이면 돼요.","집을 내놓고 싶어요.","방이 두 개인 집을 찾고 있어요.","계약을 끝냈어요."],"choicesVi":["Nhà có một phòng là được.","Tôi muốn rao nhà.","Tôi đang tìm nhà có hai phòng.","Tôi đã kết thúc hợp đồng."],"correct":2,"note":"‘방이 두 개인 집’은 방 두 개가 있는 집을 뜻해요.","noteVi":"방이 두 개인 집 nghĩa là căn nhà có hai phòng."},
    {"id":"dialog-b01-20","category":"집·부동산·생활시설","level":"기초","scene":"집 수리","line":"어디가 고장 났어요?","lineVi":"Chỗ nào bị hỏng vậy?","prompt":"화장실 수도꼭지가 고장 났다면?","promptVi":"Nếu vòi nước trong nhà vệ sinh bị hỏng?","choices":["화장실 불이 안 켜져요.","현관문이 안 열려요.","수도꼭지를 이미 고쳤어요.","화장실 수도꼭지가 고장 났어요."],"choicesVi":["Đèn nhà vệ sinh không bật được.","Cửa ra vào không mở được.","Tôi đã sửa vòi nước rồi.","Vòi nước trong nhà vệ sinh bị hỏng."],"correct":3,"note":"‘고장 나다’는 기구가 제대로 작동하지 않는 상태를 말해요.","noteVi":"고장 나다 diễn tả thiết bị bị hỏng, không hoạt động bình thường."},
    {"id":"dialog-b01-21","category":"집·부동산·생활시설","level":"기초","scene":"세탁소","line":"언제 찾으러 오실 거예요?","lineVi":"Khi nào bạn sẽ đến lấy đồ?","prompt":"내일 찾으러 올 예정이라면?","promptVi":"Nếu định đến lấy vào ngày mai?","choices":["내일 찾으러 올게요.","오늘 맡길게요.","어제 찾아갔어요.","다음 주에 맡길게요."],"choicesVi":["Ngày mai tôi sẽ đến lấy.","Hôm nay tôi sẽ gửi đồ.","Hôm qua tôi đã đến lấy.","Tuần sau tôi sẽ gửi đồ."],"correct":0,"note":"‘찾으러 오다’는 맡긴 물건을 받으러 오는 뜻이에요.","noteVi":"찾으러 오다 nghĩa là đến lấy đồ đã gửi."},
    {"id":"dialog-b01-22","category":"친구·약속·인간관계","level":"기초","scene":"친구","line":"주말에 영화 볼래?","lineVi":"Cuối tuần đi xem phim không?","prompt":"영화를 보고 싶다고 친근하게 답하려면?","promptVi":"Nếu muốn đồng ý đi xem phim với bạn?","choices":["미안, 이번 주는 안 돼.","좋아, 같이 보자.","나는 벌써 봤어.","다음 달에 보자."],"choicesVi":["Xin lỗi, tuần này không được.","Được, cùng xem nhé.","Tớ xem rồi.","Tháng sau xem nhé."],"correct":1,"note":"친구 사이에서 ‘좋아, ~자’는 제안을 받아들이며 함께 행동하자는 말이에요.","noteVi":"Giữa bạn bè, 좋아, ~자 là cách đồng ý và rủ cùng làm một việc."},
    {"id":"dialog-b01-23","category":"친구·약속·인간관계","level":"기초","scene":"약속","line":"몇 시에 만날까?","lineVi":"Mấy giờ mình gặp nhau nhé?","prompt":"오후 세 시에 만나고 싶다면?","promptVi":"Nếu muốn gặp lúc ba giờ chiều?","choices":["오전 세 시에 만나자.","세 시간 동안 만났어.","오후 세 시에 만나자.","세 명이 만날 거야."],"choicesVi":["Ba giờ sáng gặp nhé.","Tớ đã gặp trong ba tiếng.","Ba giờ chiều gặp nhé.","Ba người sẽ gặp nhau."],"correct":2,"note":"‘~시에’는 약속 시간을 나타내요. 오후 세 시는 15시예요.","noteVi":"~시에 chỉ thời điểm hẹn. 오후 세 시 là 15 giờ."},
    {"id":"dialog-b01-24","category":"친구·약속·인간관계","level":"기초","scene":"이웃","line":"안녕하세요, 처음 뵙겠습니다.","lineVi":"Xin chào, rất vui được gặp lần đầu.","prompt":"처음 만난 이웃에게 인사하려면?","promptVi":"Nếu muốn chào người hàng xóm mới gặp lần đầu?","choices":["안녕히 가세요.","오랜만이에요.","다음에 전화할게요.","안녕하세요, 만나서 반갑습니다."],"choicesVi":["Tạm biệt, chúc anh/chị đi bình an.","Lâu rồi không gặp.","Lần sau tôi sẽ gọi điện.","Xin chào, rất vui được gặp anh/chị."],"correct":3,"note":"‘만나서 반갑습니다’는 처음 만났을 때 사용하는 공손한 인사예요.","noteVi":"만나서 반갑습니다 là lời chào lịch sự khi gặp lần đầu."},
    {"id":"dialog-b01-25","category":"전화·예약·배달·서비스","level":"기초","scene":"전화","line":"지금 통화 괜찮으세요?","lineVi":"Bây giờ bạn có tiện nói chuyện điện thoại không?","prompt":"지금 바빠서 나중에 통화하고 싶다면?","promptVi":"Nếu đang bận và muốn nói chuyện sau?","choices":["지금은 바빠서 나중에 전화할게요.","네, 지금 괜찮아요.","전화 잘 받았어요.","번호를 바꿨어요."],"choicesVi":["Bây giờ tôi bận nên sẽ gọi lại sau.","Vâng, bây giờ tôi tiện.","Tôi đã nhận cuộc gọi.","Tôi đã đổi số điện thoại."],"correct":0,"note":"‘지금은 바빠서’로 이유를 말하고 ‘나중에’로 통화할 때를 미룰 수 있어요.","noteVi":"지금은 바빠서 nêu lý do đang bận, 나중에 cho biết sẽ nói chuyện sau."},
    {"id":"dialog-b01-26","category":"전화·예약·배달·서비스","level":"기초","scene":"미용실 예약","line":"몇 시로 예약해 드릴까요?","lineVi":"Tôi đặt lịch cho bạn lúc mấy giờ ạ?","prompt":"오후 네 시로 예약하려면?","promptVi":"Nếu muốn đặt lịch lúc bốn giờ chiều?","choices":["오전 네 시로 부탁드려요.","오후 네 시로 부탁드려요.","네 명으로 예약해 주세요.","예약을 취소해 주세요."],"choicesVi":["Xin đặt giúp tôi lúc bốn giờ sáng.","Xin đặt giúp tôi lúc bốn giờ chiều.","Xin đặt cho bốn người.","Xin hủy lịch đặt."],"correct":1,"note":"‘~시로 부탁드려요’는 원하는 시간을 정중하게 지정하는 말이에요.","noteVi":"~시로 부탁드려요 là cách lịch sự để chọn giờ mong muốn."},
    {"id":"dialog-b01-27","category":"전화·예약·배달·서비스","level":"기초","scene":"배달","line":"음식은 어디에 놓아 드릴까요?","lineVi":"Tôi nên đặt đồ ăn ở đâu ạ?","prompt":"현관문 앞에 놓아 달라고 부탁하려면?","promptVi":"Nếu muốn nhờ đặt trước cửa nhà?","choices":["제가 가게에서 받을게요.","주소를 다시 보낼게요.","현관문 앞에 놓아 주세요.","주문을 취소해 주세요."],"choicesVi":["Tôi sẽ nhận tại cửa hàng.","Tôi sẽ gửi lại địa chỉ.","Xin đặt trước cửa nhà.","Xin hủy đơn hàng."],"correct":2,"note":"‘~앞에 놓아 주세요’는 물건을 두고 갈 위치를 알려 주는 표현이에요.","noteVi":"~앞에 놓아 주세요 dùng để chỉ nơi muốn người giao đặt đồ."},
    {"id":"dialog-b01-28","category":"돌발 상황·문제 해결","level":"기초","scene":"분실물","line":"무엇을 잃어버리셨어요?","lineVi":"Bạn đã làm mất gì ạ?","prompt":"휴대전화를 잃어버렸다면?","promptVi":"Nếu bị mất điện thoại di động?","choices":["지갑을 잃어버렸어요.","휴대전화가 고장 났어요.","휴대전화를 찾았어요.","휴대전화를 잃어버렸어요."],"choicesVi":["Tôi bị mất ví.","Điện thoại của tôi bị hỏng.","Tôi đã tìm thấy điện thoại.","Tôi bị mất điện thoại."],"correct":3,"note":"‘잃어버렸어요’는 가지고 있던 물건을 분실했다는 뜻이에요.","noteVi":"잃어버렸어요 nghĩa là đã làm mất đồ mình có."},
    {"id":"dialog-b01-29","category":"돌발 상황·문제 해결","level":"기초","scene":"길 찾기","line":"어디를 찾으세요?","lineVi":"Bạn đang tìm nơi nào ạ?","prompt":"가까운 경찰서를 찾고 있다면?","promptVi":"Nếu đang tìm đồn cảnh sát gần đây?","choices":["가까운 경찰서를 찾고 있어요.","가까운 병원을 찾고 있어요.","경찰서에서 왔어요.","경찰서에 전화했어요."],"choicesVi":["Tôi đang tìm đồn cảnh sát gần đây.","Tôi đang tìm bệnh viện gần đây.","Tôi đến từ đồn cảnh sát.","Tôi đã gọi điện cho đồn cảnh sát."],"correct":0,"note":"‘찾고 있어요’는 지금 원하는 장소나 물건을 찾는 중이라는 뜻이에요.","noteVi":"찾고 있어요 nghĩa là đang tìm một nơi hoặc món đồ."},
    {"id":"dialog-b01-30","category":"돌발 상황·문제 해결","level":"기초","scene":"도움 요청","line":"무슨 일이 있으세요?","lineVi":"Có chuyện gì vậy ạ?","prompt":"지금 도움이 필요하다고 말하려면?","promptVi":"Nếu muốn nói rằng bây giờ cần được giúp đỡ?","choices":["제가 도와드릴게요.","지금 도움이 필요해요.","이제 괜찮아요.","다음에 도와드릴게요."],"choicesVi":["Tôi sẽ giúp anh/chị.","Bây giờ tôi cần được giúp đỡ.","Bây giờ tôi ổn rồi.","Lần sau tôi sẽ giúp anh/chị."],"correct":1,"note":"‘도움이 필요해요’는 자신에게 도움이 필요하다는 표현이에요. ‘도와드릴게요’는 상대방을 돕겠다는 말이에요.","noteVi":"도움이 필요해요 nghĩa là mình cần giúp đỡ. 도와드릴게요 nghĩa là mình sẽ giúp người kia."},
    {"id":"dialog-b02-01","category":"식당·카페·편의점","level":"기초","scene":"식당","line":"더 필요한 거 있으세요?","lineVi":"Quý khách có cần thêm gì không ạ?","prompt":"물 한 잔을 더 부탁하려면?","promptVi":"Nếu muốn xin thêm một cốc nước?","choices":["물은 충분해요.","밥 한 공기 더 주세요.","물 한 잔 더 주세요.","이제 계산할게요."],"choicesVi":["Nước đủ rồi ạ.","Cho tôi thêm một bát cơm ạ.","Cho tôi thêm một cốc nước ạ.","Tôi sẽ thanh toán bây giờ."],"correct":2,"note":"‘한 잔 더’는 음료 한 잔을 추가로 요청하는 표현이에요. 물을 더 받고 싶으므로 물을 직접 요청해요.","noteVi":"한 잔 더 dùng để xin thêm một cốc đồ uống. Ở đây cần nói rõ là muốn thêm nước."},
    {"id":"dialog-b02-02","category":"식당·카페·편의점","level":"기초","scene":"카페","line":"설탕 넣어 드릴까요?","lineVi":"Quý khách có muốn thêm đường không ạ?","prompt":"설탕을 넣지 않았으면 한다면?","promptVi":"Nếu muốn đồ uống không có đường?","choices":["설탕을 조금 넣어 주세요.","우유는 빼 주세요.","얼음을 더 넣어 주세요.","설탕은 빼 주세요."],"choicesVi":["Xin cho một ít đường ạ.","Xin đừng cho sữa ạ.","Xin cho thêm đá ạ.","Xin đừng cho đường ạ."],"correct":3,"note":"‘~은/는 빼 주세요’는 음식이나 음료에서 특정 재료를 제외해 달라는 요청이에요.","noteVi":"~은/는 빼 주세요 là cách yêu cầu bỏ một nguyên liệu khỏi món ăn hoặc đồ uống."},
    {"id":"dialog-b02-03","category":"식당·카페·편의점","level":"기초","scene":"편의점","line":"이 상품은 하나 더 가져오시면 두 개 가격으로 세 개 드려요.","lineVi":"Nếu lấy thêm một sản phẩm này, quý khách sẽ được ba món với giá hai món.","prompt":"행사 상품을 하나 더 가져오겠다고 말하려면?","promptVi":"Nếu muốn nói sẽ lấy thêm một sản phẩm khuyến mãi?","choices":["하나 더 가져올게요.","이것만 살게요.","다른 상품으로 바꿀게요.","이미 세 개 가져왔어요."],"choicesVi":["Tôi sẽ lấy thêm một cái.","Tôi chỉ mua những món này.","Tôi sẽ đổi sang sản phẩm khác.","Tôi đã lấy ba cái rồi."],"correct":0,"note":"‘가져올게요’는 자신이 물건을 가져오겠다는 의사를 나타내요. 하나를 추가하려면 ‘하나 더’를 붙여요.","noteVi":"가져올게요 thể hiện ý định tự đi lấy đồ mang đến. Thêm 하나 더 để nói lấy thêm một cái."},
    {"id":"dialog-b02-04","category":"쇼핑·마트·시장","level":"기초","scene":"옷가게","line":"어떤 색을 찾으세요?","lineVi":"Quý khách đang tìm màu nào ạ?","prompt":"검은색 옷을 찾는다면?","promptVi":"Nếu đang tìm quần áo màu đen?","choices":["흰색으로 보여 주세요.","검은색으로 보여 주세요.","사이즈를 확인해 주세요.","이 옷을 입어 봐도 돼요?"],"choicesVi":["Cho tôi xem loại màu trắng ạ.","Cho tôi xem loại màu đen ạ.","Xin kiểm tra kích cỡ ạ.","Tôi thử áo này được không ạ?"],"correct":1,"note":"‘검은색으로’는 원하는 색을 지정하는 표현이에요. ‘보여 주세요’로 상품을 보여 달라고 부탁해요.","noteVi":"검은색으로 chỉ màu đen mà mình muốn. 보여 주세요 dùng để nhờ người bán cho xem sản phẩm."},
    {"id":"dialog-b02-05","category":"쇼핑·마트·시장","level":"기초","scene":"마트","line":"할인 카드 있으세요?","lineVi":"Quý khách có thẻ giảm giá không ạ?","prompt":"할인 카드가 없다면?","promptVi":"Nếu không có thẻ giảm giá?","choices":["네, 여기 있어요.","카드로 계산할게요.","아니요, 없어요.","할인받았어요."],"choicesVi":["Vâng, đây ạ.","Tôi sẽ thanh toán bằng thẻ.","Không, tôi không có.","Tôi đã được giảm giá."],"correct":2,"note":"‘있으세요?’라는 소유 여부 질문에는 ‘있어요’ 또는 ‘없어요’로 답할 수 있어요. 결제 카드와 할인 카드는 달라요.","noteVi":"Có thể trả lời 있어요 hoặc 없어요 khi được hỏi có sở hữu thứ gì không. Thẻ thanh toán và thẻ giảm giá khác nhau."},
    {"id":"dialog-b02-06","category":"쇼핑·마트·시장","level":"기초","scene":"시장","line":"이 배는 한 개에 삼천 원이에요.","lineVi":"Quả lê này giá ba nghìn won một quả.","prompt":"가격을 조금 깎아 달라고 부탁하려면?","promptVi":"Nếu muốn xin giảm giá một chút?","choices":["삼천 원 더 드릴게요.","한 개만 주세요.","다른 과일도 보여 주세요.","조금 깎아 주실 수 있어요?"],"choicesVi":["Tôi sẽ trả thêm ba nghìn won.","Cho tôi một quả thôi ạ.","Cho tôi xem thêm loại trái cây khác ạ.","Bác có thể bớt giá một chút không ạ?"],"correct":3,"note":"가격에 관해 ‘깎아 주다’는 가격을 낮춰 주는 뜻이에요. ‘~실 수 있어요?’로 정중하게 가능 여부를 물어요.","noteVi":"Khi nói về giá, 깎아 주다 nghĩa là giảm giá cho người mua. ~실 수 있어요? là cách hỏi lịch sự xem có thể làm được không."},
    {"id":"dialog-b02-07","category":"버스·지하철·택시","level":"기초","scene":"버스","line":"교통카드를 찍어 주세요.","lineVi":"Xin chạm thẻ giao thông vào máy.","prompt":"교통카드를 어디에 찍어야 하는지 모른다면?","promptVi":"Nếu không biết phải chạm thẻ giao thông ở đâu?","choices":["어디에 찍으면 돼요?","어디에서 내리면 돼요?","이 카드는 제 카드예요.","요금을 이미 냈어요."],"choicesVi":["Tôi chạm thẻ vào đâu thì được ạ?","Tôi xuống ở đâu thì được ạ?","Thẻ này là của tôi.","Tôi đã trả tiền vé rồi."],"correct":0,"note":"‘카드를 찍다’는 단말기에 카드를 접촉하는 것을 말해요. ‘어디에’로 접촉할 위치를 물어요.","noteVi":"카드를 찍다 nghĩa là chạm thẻ vào thiết bị đọc thẻ. Dùng 어디에 để hỏi vị trí cần chạm."},
    {"id":"dialog-b02-08","category":"버스·지하철·택시","level":"기초","scene":"지하철","line":"이 출구는 지금 닫혀 있어요.","lineVi":"Lối ra này hiện đang đóng.","prompt":"이용할 수 있는 다른 출구를 물으려면?","promptVi":"Nếu muốn hỏi lối ra khác có thể sử dụng?","choices":["이 출구로 나갈게요.","다른 출구는 어디에 있어요?","다른 노선으로 갈아탈게요.","역이 몇 시에 문을 열어요?"],"choicesVi":["Tôi sẽ ra bằng lối này.","Lối ra khác ở đâu ạ?","Tôi sẽ chuyển sang tuyến khác.","Ga mở cửa lúc mấy giờ ạ?"],"correct":1,"note":"‘다른 출구’는 현재 출구가 아닌 또 하나의 출구예요. 위치를 묻는 ‘어디에 있어요?’와 함께 써요.","noteVi":"다른 출구 nghĩa là một lối ra khác. Kết hợp với 어디에 있어요? để hỏi vị trí."},
    {"id":"dialog-b02-09","category":"버스·지하철·택시","level":"기초","scene":"택시","line":"여기서 내려 드릴까요?","lineVi":"Quý khách xuống ở đây nhé?","prompt":"현재 위치에서 내리고 싶지 않고 조금 더 가고 싶다면?","promptVi":"Nếu chưa muốn xuống ở đây và muốn đi thêm một đoạn?","choices":["네, 여기서 내릴게요.","왔던 길로 돌아가 주세요.","조금만 더 가 주세요.","잠깐만 기다려 주세요."],"choicesVi":["Vâng, tôi sẽ xuống ở đây.","Xin quay lại đường vừa đi.","Xin đi thêm một đoạn ngắn nữa ạ.","Xin đợi một lát ạ."],"correct":2,"note":"‘조금만 더 가 주세요’는 지금 위치에서 멈추지 말고 짧은 거리를 더 이동해 달라는 뜻이에요.","noteVi":"조금만 더 가 주세요 nghĩa là nhờ đi thêm một đoạn ngắn thay vì dừng ở vị trí hiện tại."},
    {"id":"dialog-b02-10","category":"회사·직장·공장","level":"기초","scene":"회사","line":"이 자료 복사해 주실 수 있어요?","lineVi":"Bạn có thể sao chép tài liệu này giúp tôi không?","prompt":"몇 부를 복사해야 하는지 확인하려면?","promptVi":"Nếu muốn xác nhận cần sao bao nhiêu bản?","choices":["몇 시에 퇴근하면 될까요?","이 자료는 필요 없어요.","복사를 이미 다 했어요.","몇 부 복사하면 될까요?"],"choicesVi":["Tôi có thể tan làm lúc mấy giờ ạ?","Tôi không cần tài liệu này.","Tôi đã sao chép xong hết rồi.","Tôi cần sao bao nhiêu bản ạ?"],"correct":3,"note":"‘부’는 서류나 인쇄물의 수량을 세는 단위예요. ‘몇 부’로 필요한 복사 수량을 확인해요.","noteVi":"부 là đơn vị đếm bản tài liệu hoặc ấn phẩm. Dùng 몇 부 để hỏi số bản cần sao."},
    {"id":"dialog-b02-11","category":"회사·직장·공장","level":"기초","scene":"직장","line":"오늘은 몇 시에 퇴근하세요?","lineVi":"Hôm nay bạn tan làm lúc mấy giờ?","prompt":"오후 여섯 시에 퇴근할 예정이라면?","promptVi":"Nếu dự định tan làm lúc sáu giờ chiều?","choices":["오후 여섯 시에 퇴근해요.","오후 여섯 시에 출근해요.","오전 여섯 시에 퇴근해요.","여섯 시간 일했어요."],"choicesVi":["Tôi tan làm lúc sáu giờ chiều.","Tôi đi làm lúc sáu giờ chiều.","Tôi tan làm lúc sáu giờ sáng.","Tôi đã làm việc sáu tiếng."],"correct":0,"note":"‘퇴근’은 일을 마치고 직장을 나오는 것이고 ‘출근’은 일을 하러 가는 것이에요. ‘시에’는 시각, ‘시간’은 기간을 나타낼 수 있어요.","noteVi":"퇴근 là tan làm, còn 출근 là đi làm. 시에 chỉ thời điểm, còn 시간 có thể chỉ khoảng thời gian."},
    {"id":"dialog-b02-12","category":"회사·직장·공장","level":"기초","scene":"공장","line":"오늘 작업할 때 안전모를 꼭 쓰세요.","lineVi":"Hôm nay khi làm việc, nhất định phải đội mũ bảo hộ.","prompt":"안전모가 없어서 어디서 받을 수 있는지 묻고 싶다면?","promptVi":"Nếu không có mũ bảo hộ và muốn hỏi có thể nhận ở đâu?","choices":["안전모를 이미 썼어요.","안전모는 어디에서 받을 수 있어요?","안전모는 집에 가져갈게요.","작업은 몇 시에 끝나요?"],"choicesVi":["Tôi đã đội mũ bảo hộ rồi.","Tôi có thể nhận mũ bảo hộ ở đâu ạ?","Tôi sẽ mang mũ bảo hộ về nhà.","Công việc kết thúc lúc mấy giờ ạ?"],"correct":1,"note":"‘어디에서 받을 수 있어요?’로 필요한 물품을 받는 장소를 확인해요. 안전 장비를 갖춘 뒤 작업해야 해요.","noteVi":"Dùng 어디에서 받을 수 있어요? để hỏi nơi nhận đồ cần thiết. Chỉ làm việc sau khi đã có trang bị bảo hộ cần thiết."},
    {"id":"dialog-b02-13","category":"병원·약국·건강","level":"기초","scene":"병원","line":"어떤 증상이 있으세요?","lineVi":"Bạn có triệu chứng gì?","prompt":"기침이 난다는 증상을 설명하려면?","promptVi":"Nếu muốn nói rằng mình bị ho?","choices":["배가 아파요.","머리가 어지러워요.","기침이 나요.","코가 막혀요."],"choicesVi":["Tôi bị đau bụng.","Tôi bị chóng mặt.","Tôi bị ho.","Tôi bị nghẹt mũi."],"correct":2,"note":"기침 증상은 ‘기침이 나요’라고 표현해요. 다른 보기는 각각 다른 증상을 나타내요.","noteVi":"Để nói mình bị ho, dùng 기침이 나요. Các lựa chọn khác chỉ những triệu chứng khác."},
    {"id":"dialog-b02-14","category":"병원·약국·건강","level":"기초","scene":"약국","line":"약 복용 방법은 확인하셨어요?","lineVi":"Bạn đã kiểm tra cách dùng thuốc chưa?","prompt":"하루에 몇 번 먹어야 하는지 약사에게 확인하려면?","promptVi":"Nếu muốn hỏi dược sĩ cần uống thuốc bao nhiêu lần một ngày?","choices":["하루에 얼마예요?","어제 약을 다 먹었어요.","이 약은 어디에 있어요?","하루에 몇 번 먹어야 해요?"],"choicesVi":["Một ngày hết bao nhiêu tiền ạ?","Hôm qua tôi đã uống hết thuốc.","Thuốc này ở đâu ạ?","Tôi cần uống mấy lần một ngày ạ?"],"correct":3,"note":"‘하루에 몇 번’은 하루 동안의 횟수를 묻는 표현이에요. 실제 복용 횟수는 약사나 처방 안내에 따라 확인해요.","noteVi":"하루에 몇 번 dùng để hỏi số lần trong một ngày. Cần xác nhận số lần dùng thực tế với dược sĩ hoặc hướng dẫn theo đơn thuốc."},
    {"id":"dialog-b02-15","category":"병원·약국·건강","level":"기초","scene":"병원 접수","line":"성함이 어떻게 되세요?","lineVi":"Xin hỏi quý danh của bạn là gì ạ?","prompt":"본인 이름이 민이라면 어떻게 대답할까요?","promptVi":"Nếu tên của bạn là Minh thì trả lời thế nào?","choices":["민이라고 합니다.","스물다섯 살이에요.","베트남에서 왔어요.","오전 열 시에 왔어요."],"choicesVi":["Tôi tên là Minh.","Tôi 25 tuổi.","Tôi đến từ Việt Nam.","Tôi đến lúc mười giờ sáng."],"correct":0,"note":"‘성함’은 이름의 높임말이에요. 이름 뒤에 ‘이라고 합니다’ 또는 ‘라고 합니다’를 붙여 공손하게 소개할 수 있어요.","noteVi":"성함 là cách gọi kính trọng của tên. Có thể giới thiệu lịch sự bằng cách thêm 이라고 합니다 hoặc 라고 합니다 sau tên."},
    {"id":"dialog-b02-16","category":"은행·우체국·행정기관","level":"기초","scene":"은행","line":"얼마를 인출하시겠어요?","lineVi":"Quý khách muốn rút bao nhiêu tiền?","prompt":"십만 원을 찾고 싶다면?","promptVi":"Nếu muốn rút một trăm nghìn won?","choices":["십만 원을 입금할게요.","십만 원을 찾고 싶어요.","만 원만 찾을게요.","십만 원을 송금할게요."],"choicesVi":["Tôi sẽ gửi một trăm nghìn won vào tài khoản.","Tôi muốn rút một trăm nghìn won.","Tôi chỉ rút mười nghìn won.","Tôi sẽ chuyển một trăm nghìn won."],"correct":1,"note":"은행에서 ‘돈을 찾다’는 돈을 인출한다는 뜻이에요. 십만 원과 만 원의 금액도 구별해요.","noteVi":"Ở ngân hàng, 돈을 찾다 nghĩa là rút tiền. Phân biệt 십만 원 (100.000 won) với 만 원 (10.000 won)."},
    {"id":"dialog-b02-17","category":"은행·우체국·행정기관","level":"기초","scene":"우체국","line":"일반으로 보내실까요, 등기로 보내실까요?","lineVi":"Bạn muốn gửi thư thường hay thư bảo đảm?","prompt":"등기로 보내고 싶다면?","promptVi":"Nếu muốn gửi thư bảo đảm?","choices":["일반으로 보내 주세요.","주소를 먼저 확인할게요.","등기로 보내 주세요.","우표만 살게요."],"choicesVi":["Xin gửi thư thường ạ.","Tôi sẽ kiểm tra địa chỉ trước.","Xin gửi bảo đảm ạ.","Tôi chỉ mua tem thôi."],"correct":2,"note":"‘등기로’는 등기 우편 방식을 선택한다는 뜻이에요. 제시된 두 방식 중 원하는 방식을 직접 말해요.","noteVi":"등기로 nghĩa là chọn hình thức thư bảo đảm. Hãy nói trực tiếp hình thức muốn dùng trong hai lựa chọn."},
    {"id":"dialog-b02-18","category":"은행·우체국·행정기관","level":"기초","scene":"행정기관","line":"신청서는 작성하셨어요?","lineVi":"Bạn đã điền đơn đăng ký chưa?","prompt":"아직 작성하지 못해 방법을 묻고 싶다면?","promptVi":"Nếu chưa điền đơn và muốn hỏi cách điền?","choices":["네, 작성해서 제출했어요.","신청을 취소하고 싶어요.","신청서를 이미 받았어요.","아직 못 했어요. 어떻게 작성하면 돼요?"],"choicesVi":["Vâng, tôi đã điền và nộp rồi.","Tôi muốn hủy đăng ký.","Tôi đã nhận được đơn rồi.","Tôi vẫn chưa điền. Tôi cần điền như thế nào ạ?"],"correct":3,"note":"‘아직 못 했어요’는 지금까지 일을 완료하지 못했다는 뜻이에요. ‘어떻게’로 작성 방법을 물을 수 있어요.","noteVi":"아직 못 했어요 nghĩa là đến giờ vẫn chưa làm được. Dùng 어떻게 để hỏi cách điền đơn."},
    {"id":"dialog-b02-19","category":"집·부동산·생활시설","level":"기초","scene":"부동산","line":"이 집은 월세가 오십만 원이에요.","lineVi":"Tiền thuê căn nhà này là năm trăm nghìn won mỗi tháng.","prompt":"보증금이 얼마인지 궁금하다면?","promptVi":"Nếu muốn biết tiền đặt cọc là bao nhiêu?","choices":["보증금은 얼마예요?","월세는 언제 내요?","관리비는 얼마예요?","계약 기간은 얼마나 돼요?"],"choicesVi":["Tiền đặt cọc là bao nhiêu ạ?","Khi nào phải trả tiền thuê tháng ạ?","Phí quản lý là bao nhiêu ạ?","Thời hạn hợp đồng là bao lâu ạ?"],"correct":0,"note":"‘보증금’은 계약 때 맡기는 돈이고, ‘월세’는 매달 내는 임대료예요. 서로 다른 비용을 구별해서 물어요.","noteVi":"보증금 là tiền đặt cọc khi ký hợp đồng, còn 월세 là tiền thuê hàng tháng. Hãy hỏi rõ từng loại chi phí."},
    {"id":"dialog-b02-20","category":"집·부동산·생활시설","level":"기초","scene":"아파트 관리실","line":"어떤 문제로 오셨어요?","lineVi":"Bạn đến vì vấn đề gì ạ?","prompt":"엘리베이터가 작동하지 않는다고 알리려면?","promptVi":"Nếu muốn báo thang máy không hoạt động?","choices":["공동 현관문이 안 열려요.","엘리베이터가 작동하지 않아요.","복도 전등이 안 켜져요.","주차할 곳이 없어요."],"choicesVi":["Cửa ra vào chung không mở được.","Thang máy không hoạt động.","Đèn hành lang không bật được.","Không có chỗ đỗ xe."],"correct":1,"note":"‘작동하지 않아요’는 기계나 설비가 정상적으로 움직이지 않는다는 뜻이에요.","noteVi":"작동하지 않아요 nghĩa là máy móc hoặc thiết bị không hoạt động bình thường."},
    {"id":"dialog-b02-21","category":"집·부동산·생활시설","level":"기초","scene":"빨래방","line":"세탁기 사용 방법을 아세요?","lineVi":"Bạn có biết cách dùng máy giặt không?","prompt":"처음 이용해서 사용법을 알려 달라고 하려면?","promptVi":"Nếu dùng lần đầu và muốn được hướng dẫn?","choices":["네, 사용 방법을 잘 알아요.","건조가 끝났어요.","처음이라서 사용 방법을 알려 주세요.","빨래를 집에서 했어요."],"choicesVi":["Vâng, tôi biết rõ cách dùng.","Sấy xong rồi.","Đây là lần đầu nên xin chỉ tôi cách sử dụng.","Tôi đã giặt đồ ở nhà."],"correct":2,"note":"‘처음이라서’는 처음이라는 이유를 말해요. ‘사용 방법을 알려 주세요’로 도움을 요청할 수 있어요.","noteVi":"처음이라서 nêu lý do là lần đầu tiên. 사용 방법을 알려 주세요 dùng để nhờ hướng dẫn cách sử dụng."},
    {"id":"dialog-b02-22","category":"친구·약속·인간관계","level":"기초","scene":"친구","line":"생일 축하해!","lineVi":"Chúc mừng sinh nhật!","prompt":"친구의 축하에 고마움을 표현하려면?","promptVi":"Nếu muốn cảm ơn lời chúc của bạn?","choices":["미안해!","잘 다녀와!","어서 와!","고마워!"],"choicesVi":["Xin lỗi cậu!","Đi vui vẻ nhé!","Chào mừng cậu đến!","Cảm ơn cậu!"],"correct":3,"note":"친구에게 감사할 때는 ‘고마워’를 자연스럽게 쓸 수 있어요. ‘미안해’는 사과하는 말이에요.","noteVi":"Có thể dùng 고마워 để cảm ơn bạn bè một cách tự nhiên. 미안해 dùng để xin lỗi."},
    {"id":"dialog-b02-23","category":"친구·약속·인간관계","level":"기초","scene":"약속","line":"우리 어디에서 만날까?","lineVi":"Chúng mình gặp nhau ở đâu nhé?","prompt":"역 1번 출구 앞에서 만나고 싶다면?","promptVi":"Nếu muốn gặp trước lối ra số 1 của ga?","choices":["역 1번 출구 앞에서 만나자.","역 2번 출구 앞에서 만나자.","한 시에 만나자.","역에 도착했어."],"choicesVi":["Gặp nhau trước lối ra số 1 của ga nhé.","Gặp nhau trước lối ra số 2 của ga nhé.","Gặp nhau lúc một giờ nhé.","Tớ đã đến ga rồi."],"correct":0,"note":"만나는 장소는 ‘~에서 만나자’로 제안해요. ‘~시에’는 장소가 아니라 시간을 나타내요.","noteVi":"Dùng ~에서 만나자 để đề xuất địa điểm gặp. ~시에 chỉ thời gian chứ không phải địa điểm."},
    {"id":"dialog-b02-24","category":"친구·약속·인간관계","level":"기초","scene":"이웃","line":"오늘 이사 오셨어요?","lineVi":"Bạn mới chuyển đến hôm nay à?","prompt":"오늘 이사 왔다고 공손하게 답하려면?","promptVi":"Nếu muốn trả lời lịch sự rằng mình mới chuyển đến hôm nay?","choices":["아니요, 오래전부터 살았어요.","네, 오늘 이사 왔어요.","내일 이사 갈 거예요.","잠깐 놀러 왔어요."],"choicesVi":["Không, tôi đã sống ở đây lâu rồi.","Vâng, hôm nay tôi mới chuyển đến.","Ngày mai tôi sẽ chuyển đi.","Tôi chỉ đến chơi một lát."],"correct":1,"note":"‘이사 오다’는 새로 이곳에 거주하러 오는 뜻이고, ‘이사 가다’는 다른 곳으로 옮겨 가는 뜻이에요.","noteVi":"이사 오다 nghĩa là chuyển đến đây ở, còn 이사 가다 nghĩa là chuyển đi nơi khác."},
    {"id":"dialog-b02-25","category":"전화·예약·배달·서비스","level":"기초","scene":"전화","line":"여보세요, 누구 찾으세요?","lineVi":"A lô, bạn muốn gặp ai ạ?","prompt":"민 씨와 통화하고 싶다고 말하려면?","promptVi":"Nếu muốn nói rằng bạn muốn nói chuyện với Minh?","choices":["민 씨가 저에게 전화했어요.","민 씨와 어제 만났어요.","민 씨와 통화하고 싶어요.","민 씨에게 문자를 받았어요."],"choicesVi":["Anh/chị Minh đã gọi cho tôi.","Hôm qua tôi đã gặp anh/chị Minh.","Tôi muốn nói chuyện điện thoại với anh/chị Minh.","Tôi đã nhận tin nhắn từ anh/chị Minh."],"correct":2,"note":"‘~와/과 통화하고 싶어요’는 전화로 이야기하고 싶은 상대방을 말하는 표현이에요.","noteVi":"~와/과 통화하고 싶어요 dùng để nói mình muốn nói chuyện qua điện thoại với ai."},
    {"id":"dialog-b02-26","category":"전화·예약·배달·서비스","level":"기초","scene":"식당 예약","line":"예약 날짜를 말씀해 주세요.","lineVi":"Xin cho biết ngày muốn đặt chỗ.","prompt":"이번 주 토요일에 예약하고 싶다면?","promptVi":"Nếu muốn đặt chỗ vào thứ Bảy tuần này?","choices":["다음 주 토요일로 예약해 주세요.","이번 주 일요일로 예약해 주세요.","토요일 예약을 취소해 주세요.","이번 주 토요일로 예약해 주세요."],"choicesVi":["Xin đặt chỗ vào thứ Bảy tuần sau.","Xin đặt chỗ vào Chủ nhật tuần này.","Xin hủy đặt chỗ ngày thứ Bảy.","Xin đặt chỗ vào thứ Bảy tuần này."],"correct":3,"note":"‘이번 주’와 ‘다음 주’의 차이를 확인하고 원하는 요일 뒤에 ‘로 예약해 주세요’를 붙여요.","noteVi":"Phân biệt 이번 주 (tuần này) và 다음 주 (tuần sau). Thêm 로 예약해 주세요 sau ngày muốn đặt."},
    {"id":"dialog-b02-27","category":"전화·예약·배달·서비스","level":"기초","scene":"택배","line":"지금 집에 계세요?","lineVi":"Hiện giờ bạn có ở nhà không ạ?","prompt":"외출 중이라 집에 없다고 답하려면?","promptVi":"Nếu đang ra ngoài và muốn nói mình không ở nhà?","choices":["아니요, 지금 밖에 있어요.","네, 지금 집에 있어요.","지금 집에서 기다리고 있어요.","방금 집에 도착했어요."],"choicesVi":["Không, hiện giờ tôi đang ở ngoài.","Vâng, hiện giờ tôi đang ở nhà.","Hiện giờ tôi đang đợi ở nhà.","Tôi vừa về đến nhà."],"correct":0,"note":"‘밖에 있어요’는 집 밖에 있다는 뜻이에요. ‘계세요’는 ‘있어요’의 높임말이에요.","noteVi":"밖에 있어요 nghĩa là đang ở bên ngoài. 계세요 là dạng kính ngữ của 있어요."},
    {"id":"dialog-b02-28","category":"돌발 상황·문제 해결","level":"기초","scene":"분실 신고","line":"지갑은 어디에서 잃어버리셨어요?","lineVi":"Bạn làm mất ví ở đâu ạ?","prompt":"버스에서 잃어버렸다고 말하려면?","promptVi":"Nếu muốn nói rằng mình làm mất ví trên xe buýt?","choices":["버스에서 찾았어요.","버스에서 잃어버렸어요.","지하철에서 잃어버렸어요.","버스에 두고 온 게 아니에요."],"choicesVi":["Tôi tìm thấy trên xe buýt.","Tôi làm mất trên xe buýt.","Tôi làm mất trên tàu điện ngầm.","Không phải tôi để quên trên xe buýt."],"correct":1,"note":"‘~에서 잃어버렸어요’는 분실한 장소를 말하는 표현이에요. ‘찾았어요’는 분실물을 발견했다는 반대 상황이에요.","noteVi":"~에서 잃어버렸어요 dùng để nói nơi làm mất đồ. 찾았어요 diễn tả tình huống ngược lại: đã tìm thấy đồ."},
    {"id":"dialog-b02-29","category":"돌발 상황·문제 해결","level":"기초","scene":"길 찾기","line":"이 길로 쭉 가면 돼요.","lineVi":"Cứ đi thẳng theo đường này là được.","prompt":"얼마나 걸어가야 하는지 궁금하다면?","promptVi":"Nếu muốn biết cần đi bộ bao lâu?","choices":["버스로 가도 돼요?","지금 몇 시예요?","걸어서 얼마나 걸려요?","이 길은 어디로 가요?"],"choicesVi":["Đi bằng xe buýt có được không ạ?","Bây giờ là mấy giờ ạ?","Đi bộ mất bao lâu ạ?","Đường này dẫn đi đâu ạ?"],"correct":2,"note":"‘걸어서 얼마나 걸려요?’는 도보 이동에 필요한 시간을 묻는 자연스러운 표현이에요.","noteVi":"걸어서 얼마나 걸려요? là cách tự nhiên để hỏi mất bao nhiêu thời gian đi bộ."},
    {"id":"dialog-b02-30","category":"돌발 상황·문제 해결","level":"기초","scene":"휴대전화 고장","line":"어떤 문제가 생겼어요?","lineVi":"Bạn gặp vấn đề gì vậy?","prompt":"휴대전화 전원이 켜지지 않는다고 말하려면?","promptVi":"Nếu muốn nói điện thoại không bật nguồn được?","choices":["휴대전화 화면이 깨졌어요.","인터넷 연결이 느려요.","휴대전화 소리가 너무 작아요.","휴대전화 전원이 안 켜져요."],"choicesVi":["Màn hình điện thoại bị vỡ.","Kết nối Internet chậm.","Âm thanh điện thoại quá nhỏ.","Điện thoại không bật nguồn được."],"correct":3,"note":"‘전원이 안 켜져요’는 기기의 전원을 켤 수 없는 상태를 뜻해요. 화면 파손이나 연결 문제와 구별해요.","noteVi":"전원이 안 켜져요 nghĩa là không bật được nguồn thiết bị. Phân biệt với màn hình vỡ hoặc lỗi kết nối."}
  ];
  const pronounce = [
    { id: "p1", word: "딸", clue: "ㄸ은 공기를 강하게 뿜지 않고 혀끝을 단단하게 떼는 된소리예요.", mouth: "혀끝 → 윗잇몸", breath: "숨을 세게 터뜨리지 않기", example: "딸이 학교에 가요.", exampleVi: "Con gái tôi đi học." },
    { id: "p2", word: "탈", clue: "ㅌ은 혀끝을 떼며 숨을 세게 내보내는 거센소리예요.", mouth: "혀끝 → 윗잇몸", breath: "손바닥에 바람이 느껴지도록", example: "축제에서 탈을 썼어요.", exampleVi: "Tôi đã đeo mặt nạ trong lễ hội." },
    { id: "p3", word: "빨리", clue: "ㅃ은 두 입술을 단단히 닫았다 떼는 된소리예요.", mouth: "두 입술을 닫았다 떼기", breath: "숨보다 입술의 긴장에 집중", example: "빨리 준비해 주세요.", exampleVi: "Xin hãy chuẩn bị nhanh lên." },
    { id: "p4", word: "괜찮아요", clue: "자연스럽게 이어 말할 때 [괜차나요]처럼 들려요.", mouth: "차를 말할 때 ㅊ의 숨을 느끼기", breath: "문장 전체를 한 호흡으로", example: "저는 괜찮아요. 걱정하지 마세요.", exampleVi: "Tôi không sao. Đừng lo nhé." },
    { id: "p5", word: "같이 가요", clue: "'같이'는 [가치]로 발음해요. ㅌ과 ㅣ가 만나 ㅊ 소리가 돼요.", mouth: "혀 앞부분을 입천장 가까이", breath: "차와 비슷한 ㅊ 소리로", example: "시간이 되면 같이 가요.", exampleVi: "Nếu có thời gian thì cùng đi nhé." },
    { id: "p6", word: "한국말", clue: "‘한국말’은 [한궁말]로 발음해요. ㄱ 받침이 뒤의 ㅁ을 만나 ㅇ 소리로 바뀌어요.", mouth: "혀 뒤쪽을 입천장에 닿게", breath: "받침 뒤에 '으'를 넣지 않기", example: "한국말을 배우고 있어요.", exampleVi: "Tôi đang học tiếng Hàn." },
    { id: "p7", word: "학교", clue: "‘학교’는 [학꾜]로 발음해요. 뒤 음절의 ㄱ이 된소리로 바뀌어요.", mouth: "혀 뒤쪽의 닿는 위치 의식", breath: "단어의 리듬 유지", example: "학교에 다녀요.", exampleVi: "Tôi đi học." },
    { id: "p8", word: "밥 먹었어요?", clue: "단어별로 끊기보다 질문 억양을 살려 자연스럽게 이어 말해 보세요.", mouth: "ㅂ에서 두 입술을 닫기", breath: "문장 끝 질문 억양 연습", example: "밥 먹었어요? 아직 안 먹었으면 같이 먹어요.", exampleVi: "Bạn ăn cơm chưa? Nếu chưa thì ăn cùng nhau nhé." },
    {"id":"p9","topic":"기본 자음·모음","word":"나무","reading":"나무","meaningVi":"cây","clue":"ㄴ과 ㅁ은 코로 공기가 지나가는 소리예요. ㅏ에서 ㅜ로 입 모양을 바꿔요.","mouth":"혀끝을 윗잇몸에 댄 뒤 두 입술을 닫고, ㅜ에서 둥글게 모으세요.","breath":"ㄴ과 ㅁ에서 코로 숨이 흐르게 하세요.","clueVi":"Âm ㄴ và ㅁ là âm mũi. Chuyển từ miệng mở khi nói ㅏ sang môi tròn khi nói ㅜ.","example":"공원에 나무가 많아요.","exampleVi":"Trong công viên có nhiều cây."},
    {"id":"p10","topic":"기본 자음·모음","word":"바다","reading":"바다","meaningVi":"biển","clue":"첫소리 ㅂ과 가운데 ㄷ의 위치가 달라요. 두 음절의 ㅏ는 같은 모음이에요.","mouth":"ㅂ은 두 입술, ㄷ은 혀끝과 윗잇몸으로 만들어요.","breath":"두 자음을 과하게 세게 터뜨리지 마세요.","clueVi":"Âm ㅂ được tạo bằng hai môi, còn ㄷ bằng đầu lưỡi chạm lợi trên. Giữ nguyên nguyên âm ㅏ ở cả hai âm tiết.","example":"바다가 정말 예뻐요.","exampleVi":"Biển thật đẹp."},
    {"id":"p11","topic":"기본 자음·모음","word":"가구","reading":"가구","meaningVi":"đồ nội thất","clue":"ㄱ은 혀 뒤쪽에서 만드는 소리예요. ㅏ와 ㅜ의 입 모양을 구별하세요.","mouth":"혀 뒤쪽을 연구개에 댔다 떼고, ㅜ에서는 입술을 둥글게 모으세요.","breath":"ㄱ을 지나치게 세게 터뜨리지 말고 부드럽게 이어 말하세요.","clueVi":"Tạo âm ㄱ bằng phần sau lưỡi chạm ngạc mềm. Mở miệng khi nói ㅏ và tròn môi khi nói ㅜ.","example":"새 가구를 샀어요.","exampleVi":"Tôi đã mua đồ nội thất mới."},
    {"id":"p12","topic":"기본 자음·모음","word":"다리","reading":"다리","meaningVi":"chân","clue":"ㄷ 다음의 ㅏ를 충분히 열고, 두 번째 음절의 ㄹ은 혀끝을 짧게 튕겨요.","mouth":"ㄷ은 혀끝을 윗잇몸에 댔다 떼고, ㄹ은 한 번 가볍게 닿게 하세요.","breath":"ㄹ을 길게 굴리지 말고 한 번에 이어 말하세요.","clueVi":"Với ㄷ, đầu lưỡi chạm lợi trên rồi rời ra. Với ㄹ giữa hai nguyên âm, chỉ chạm nhẹ một lần.","example":"다리가 조금 아파요.","exampleVi":"Chân tôi hơi đau."},
    {"id":"p13","topic":"기본 자음·모음","word":"모자","reading":"모자","meaningVi":"mũ","clue":"ㅁ은 두 입술을 닫는 비음이고 ㅈ은 혀 앞부분으로 내는 소리예요.","mouth":"ㅁ 뒤 ㅗ에서 입술을 둥글게 하고, ㅈ은 혀 앞부분을 윗잇몸 뒤쪽에 가까이하세요.","breath":"ㅁ에서 코로 공기를 보내고 ㅈ은 과한 숨을 내지 마세요.","clueVi":"Khép hai môi khi nói ㅁ, tròn môi ở ㅗ. Đưa phần trước lưỡi gần vùng sau lợi trên khi nói ㅈ.","example":"모자를 써요.","exampleVi":"Tôi đội mũ."},
    {"id":"p14","topic":"기본 자음·모음","word":"구두","reading":"구두","meaningVi":"giày da","clue":"두 음절 모두 ㅜ예요. ㄱ은 혀 뒤쪽, ㄷ은 혀끝에서 만들어요.","mouth":"입술을 둥글게 유지하며 혀의 접촉 위치만 바꾸세요.","breath":"모음을 끊거나 사이에 다른 소리를 넣지 마세요.","clueVi":"Cả hai âm tiết đều có ㅜ. Giữ môi tròn, chuyển điểm tiếp xúc từ phần sau lưỡi ở ㄱ sang đầu lưỡi ở ㄷ.","example":"구두가 편해요.","exampleVi":"Đôi giày da rất thoải mái."},
    {"id":"p15","topic":"기본 자음·모음","word":"비누","reading":"비누","meaningVi":"xà phòng","clue":"ㅂ과 ㄴ은 발음 위치가 달라요. ㅣ와 ㅜ에서 입술 모양도 달라져요.","mouth":"ㅣ에서는 혀 앞부분을 높이고, ㅜ에서는 입술을 둥글게 모으세요.","breath":"ㄴ에서 코로 공기가 통하도록 하세요.","clueVi":"Nâng phần trước lưỡi khi nói ㅣ, tròn môi khi nói ㅜ. Để không khí đi qua mũi khi nói ㄴ.","example":"비누로 손을 씻어요.","exampleVi":"Tôi rửa tay bằng xà phòng."},
    {"id":"p16","topic":"기본 자음·모음","word":"지도","reading":"지도","meaningVi":"bản đồ","clue":"ㅈ은 혀 앞부분으로, ㄷ은 혀끝으로 내요. ㅣ에서 ㅗ로 모음을 바꿔요.","mouth":"ㅈ에서 혀 앞부분을 윗잇몸 뒤쪽에 가까이하고, ㅗ에서는 입술을 둥글게 하세요.","breath":"ㅈ을 ㅊ처럼 강하게 내뿜지 않도록 하세요.","clueVi":"Đưa phần trước lưỡi gần vùng sau lợi trên ở ㅈ, rồi dùng đầu lưỡi cho ㄷ. Tròn môi khi nói ㅗ.","example":"지도를 봐요.","exampleVi":"Tôi xem bản đồ."},
    {"id":"p17","topic":"기본 자음·모음","word":"사다","reading":"사다","meaningVi":"mua","clue":"ㅅ은 좁은 틈 사이로 공기가 지나가는 소리이고 ㄷ은 혀끝을 댔다 떼는 소리예요.","mouth":"ㅅ에서는 혀끝을 윗니 뒤쪽 가까이에 두되 공기가 통할 틈을 남기세요.","breath":"ㅅ의 마찰음을 짧게 낸 뒤 ㅏ로 이어 가세요.","clueVi":"우유를 사러 가요.","example":"Tôi đi mua sữa.","exampleVi":"Khi mua sữa, tôi cũng muốn mua bánh mì."},
    {"id":"p18","topic":"기본 자음·모음","word":"오이","reading":"오이","meaningVi":"dưa chuột","clue":"초성 ㅇ은 소리가 없어요. ㅗ와 ㅣ를 각각 한 음절로 발음해요.","mouth":"ㅗ에서 입술을 둥글게 했다가 ㅣ에서 입술을 풀고 혀 앞부분을 높이세요.","breath":"두 모음을 한 음절로 합치지 마세요.","clueVi":"Âm ㅇ đứng đầu âm tiết không phát ra âm. Nói ㅗ và ㅣ thành hai âm tiết riêng, không gộp thành một.","example":"오이를 먹어요.","exampleVi":"Tôi ăn dưa chuột."},
    {"id":"p19","topic":"기본 자음·모음","word":"아기","reading":"아기","meaningVi":"em bé","clue":"첫 음절은 모음 ㅏ로 시작하고, 다음 음절은 ㄱ과 ㅣ를 연결해요.","mouth":"ㅏ에서 턱을 내리고, ㄱ에서 혀 뒤쪽을 댔다 뗀 뒤 ㅣ에서 혀 앞부분을 높이세요.","breath":"두 음절을 부드럽게 이어 말하세요.","clueVi":"Bắt đầu bằng ㅏ với miệng mở. Tạo ㄱ bằng phần sau lưỡi rồi nâng phần trước lưỡi để nói ㅣ.","example":"아기가 자요.","exampleVi":"Em bé đang ngủ."},
    {"id":"p20","topic":"기본 자음·모음","word":"어머니","reading":"어머니","meaningVi":"mẹ","clue":"ㅓ와 ㅣ의 혀 위치가 달라요. ㅁ과 ㄴ은 코로 울리는 소리예요.","mouth":"ㅓ에서 입술을 둥글게 하지 말고, ㅁ은 입술, ㄴ은 혀끝으로 막으세요.","breath":"ㅁ과 ㄴ에서 코로 공기를 보내고 음절을 이어 주세요.","clueVi":"Không tròn môi khi nói ㅓ. Khép môi ở ㅁ và chạm đầu lưỡi vào lợi trên ở ㄴ, để không khí đi qua mũi.","example":"어머니와 전화했어요.","exampleVi":"Tôi đã gọi điện cho mẹ."},
    {"id":"p21","topic":"기본 자음·모음","word":"거미","reading":"거미","meaningVi":"con nhện","clue":"ㅓ를 ㅗ처럼 둥글게 발음하지 않도록 연습해요.","mouth":"ㄱ은 혀 뒤쪽으로 내고 ㅓ에서는 입술을 편안하게, ㅁ에서는 두 입술을 닫으세요.","breath":"ㅁ의 코 울림을 유지하며 ㅣ로 넘어가세요.","clueVi":"Giữ môi thư giãn, không tròn môi như ㅗ khi nói ㅓ. Khép môi ở ㅁ rồi chuyển sang ㅣ.","example":"거미가 보여요.","exampleVi":"Tôi nhìn thấy một con nhện."},
    {"id":"p22","topic":"기본 자음·모음","word":"머리","reading":"머리","meaningVi":"đầu; tóc","clue":"ㅁ과 ㄹ을 구별해요. ㅓ에서 입술을 둥글게 하지 않아요.","mouth":"ㅁ은 두 입술을 닫고, ㄹ은 혀끝을 윗잇몸에 짧게 닿게 하세요.","breath":"ㅁ은 코로 울리고 ㄹ은 길게 끌지 마세요.","clueVi":"Khép hai môi ở ㅁ, không tròn môi khi nói ㅓ. Chạm nhẹ đầu lưỡi vào lợi trên một lần ở ㄹ.","example":"머리를 감아요.","exampleVi":"Tôi gội đầu."},
    {"id":"p23","topic":"기본 자음·모음","word":"소리","reading":"소리","meaningVi":"âm thanh","clue":"ㅅ의 마찰음과 ㅗ의 둥근 입 모양을 구별해요.","mouth":"혀끝을 윗니 뒤쪽에 가까이한 뒤 입술을 둥글게 하고, ㄹ은 혀끝으로 짧게 튕겨요.","breath":"ㅅ에서 좁은 틈으로 공기를 내고 ㄹ은 길게 굴리지 마세요.","clueVi":"Tạo khe hẹp gần sau răng trên khi nói ㅅ, tròn môi ở ㅗ. Âm ㄹ chỉ cần một lần chạm nhẹ của đầu lưỡi.","example":"소리가 너무 커요.","exampleVi":"Âm thanh to quá."},
    {"id":"p24","topic":"기본 자음·모음","word":"두부","reading":"두부","meaningVi":"đậu phụ","clue":"같은 ㅜ 앞에서 ㄷ과 ㅂ의 위치를 구별해요.","mouth":"ㄷ에서는 혀끝을 윗잇몸에, ㅂ에서는 두 입술을 붙였다 떼세요.","breath":"입술의 둥근 모양을 유지하면서 부드럽게 이어 말하세요.","clueVi":"Cả hai âm tiết có ㅜ. Dùng đầu lưỡi cho ㄷ và hai môi cho ㅂ, giữ nguyên môi tròn ở nguyên âm.","example":"두부를 좋아해요.","exampleVi":"Tôi thích đậu phụ."},
    {"id":"p25","topic":"기본 자음·모음","word":"고기","reading":"고기","meaningVi":"thịt","clue":"ㄱ이 두 번 나와요. ㅗ와 ㅣ를 구별하는 연습이에요.","mouth":"ㄱ은 혀 뒤쪽에서 만들고, ㅗ는 둥근 입술, ㅣ는 높은 앞쪽 혀로 발음하세요.","breath":"가운데 ㄱ을 과하게 세게 발음하지 마세요.","clueVi":"Tạo ㄱ bằng phần sau lưỡi ở cả hai âm tiết. Tròn môi ở ㅗ, nâng phần trước lưỡi ở ㅣ.","example":"고기를 먹어요.","exampleVi":"Tôi ăn thịt."},
    {"id":"p26","topic":"기본 자음·모음","word":"그네","reading":"그네","meaningVi":"xích đu","clue":"ㅡ는 입술을 둥글게 하지 않는 모음이에요. ㅔ는 혀 앞부분에서 만들어요.","mouth":"ㅡ에서 혀의 가운데와 뒤쪽을 높이고 입술을 편안하게 유지하세요. ㅔ에서는 혀 앞부분을 앞으로 옮기세요.","breath":"ㄴ에서 코로 공기가 지나가게 하고 ㅡ 뒤에 다른 모음을 덧붙이지 마세요.","clueVi":"Khi nói ㅡ, nâng phần giữa và sau lưỡi, không tròn môi. Chuyển lưỡi ra trước ở ㅔ, để hơi qua mũi khi nói ㄴ.","example":"아이가 그네를 타요.","exampleVi":"Đứa trẻ đang chơi xích đu."},
    {"id":"p27","topic":"기본 자음·모음","word":"이마","reading":"이마","meaningVi":"trán","clue":"초성 ㅇ은 소리가 없고 ㅁ은 코로 울리는 소리예요. ㅣ에서 ㅏ로 바꿔요.","mouth":"ㅣ에서 혀 앞부분을 높인 뒤 두 입술을 닫아 ㅁ을 만들고 턱을 내려 ㅏ를 발음하세요.","breath":"ㅁ에서 코로 공기를 보내면서 자연스럽게 이어 주세요.","clueVi":"Âm ㅇ đầu âm tiết không phát ra âm. Nâng phần trước lưỡi ở ㅣ, khép môi ở ㅁ rồi mở miệng ở ㅏ.","example":"이마에 땀이 나요.","exampleVi":"Trán tôi đổ mồ hôi."},
    {"id":"p28","topic":"기본 자음·모음","word":"나비","reading":"나비","meaningVi":"con bướm","clue":"ㄴ과 ㅂ은 서로 다른 위치에서 내고 ㅏ와 ㅣ의 혀 높이를 구별해요.","mouth":"ㄴ은 혀끝을 윗잇몸에 대고 ㅂ은 두 입술을 닫았다 떼세요.","breath":"ㄴ의 코 울림에서 ㅏ로, 이어 ㅂ과 ㅣ로 부드럽게 넘어가세요.","clueVi":"Đầu lưỡi chạm lợi trên ở ㄴ, hai môi khép lại rồi mở ở ㅂ. Mở miệng ở ㅏ và nâng phần trước lưỡi ở ㅣ.","example":"나비가 날아가요.","exampleVi":"Con bướm đang bay đi."}
  ];

  function emptyProgress() { return { xp: 0, attempts: 0, correct: 0, items: {} }; }
  function load() {
    try {
      const x = JSON.parse(localStorage.getItem(STORE));
      if (!x || !x.items || typeof x.items !== "object") return emptyProgress();
      return { xp: Math.max(0, Number(x.xp) || 0), attempts: Math.max(0, Number(x.attempts) || 0), correct: Math.max(0, Number(x.correct) || 0), items: x.items };
    } catch (e) { return emptyProgress(); }
  }
  let progress = load();
  let session = null;
  let gameScreenActive = false;
  let message = "";
  let recorder = null;
  let mediaStream = null;
  let recordedUrl = null;
  let recognition = null;
  let recognized = "";
  let recognitionStatus = "";
  let isRecording = false;
  let recordPending = false;
  let mediaGeneration = 0;
  let quizWordRepeatTimer = null;
  let quizWordRepeatToken = 0;

  function save() { try { localStorage.setItem(STORE, JSON.stringify(progress)); if (window.JINI_CHARACTER) window.JINI_CHARACTER.refresh(); window.dispatchEvent(new Event("jini-learning-progress-changed")); } catch (e) { message = "기록 저장이 차단된 브라우저예요."; } }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(array) { const a = array.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pickOptions(answer, pool) {
    const seen = new Set([answer]);
    const others = shuffle(pool).filter(function (s) { if (!s || seen.has(s)) return false; seen.add(s); return true; }).slice(0, 3);
    if (others.length < 3) return null;
    return shuffle([answer].concat(others));
  }
  function wordQuestion(item) {
    if (!item || !item.word || !item.meaning) return null;
    const answer = String(item.meaning).trim();
    const opts = pickOptions(answer, words.map(function (x) { return String(x.meaning).trim(); }));
    return opts ? { id: "word:" + item.word, type: "word", label: "단어 뜻 맞히기", prompt: "이 단어의 베트남어 뜻을 고르세요.", text: item.word, target: item.word, choices: opts, correct: opts.indexOf(answer),
      note: item.word + " = " + answer, example: typeof item.example === "string" ? item.example.trim() : "",
      exampleVi: typeof item.exampleKo === "string" ? item.exampleKo.trim() : "" } : null;
  }
  function expressionQuestion(item) {
    if (!item || !item.word || !item.meaning) return null;
    const answer = String(item.meaning).trim();
    const options = pickOptions(answer, expressions.map(function (x) { return String(x.meaning).trim(); }));
    return options ? { id: "expression:" + item.word, type: "expression", label: "일상 표현 복습", prompt: "이 한국어 표현의 베트남어 뜻을 선택하세요.", text: item.word, target: item.word, choices: options, correct: options.indexOf(answer), note: item.word + " = " + answer } : null;
  }
  function soundQuestion(set, selectedTarget) {
    const answer = selectedTarget || set.set[Math.floor(Math.random() * set.set.length)];
    return { id: "sound:" + set.id + ":" + answer, type: "sound", label: "발음 듣고 맞히기", prompt: "소리를 듣고 들리는 단어를 고르세요.", text: "🔊 소리를 듣고 선택하세요", target: answer, choices: shuffle(set.set), correct: -1, note: set.note, mouth: set.mouth, breath: set.airflow, contrast: set.contrast, meaningVi: set.meaningVi, noteVi: set.noteVi };
  }
  function dialogQuestion(x) { return { id: "dialog:" + x.id, type: "dialog", label: "실전 회화", prompt: x.prompt, text: x.line, scene: x.scene, target: x.line, choices: x.choices, correct: x.correct, note: x.note, category: x.category, level: x.level, lineVi: x.lineVi, promptVi: x.promptVi, choicesVi: x.choicesVi, noteVi: x.noteVi }; }
  function pronunciationQuestion(x) { return { id: "pron:" + x.id, type: "pron", label: "따라 말하기", prompt: "한국어 음성을 듣고 직접 따라 말하세요.", text: x.word, target: x.word, note: x.clue, mouth: x.mouth, breath: x.breath, topic: x.topic, reading: x.reading, meaningVi: x.meaningVi, clueVi: x.clueVi, example: x.example, exampleVi: x.exampleVi }; }
  function normalizeQuestion(q) { if (q.type === "sound") q.correct = q.choices.indexOf(q.target); return q; }
  function wrongItems() {
    return Object.keys(progress.items).filter(function (id) {
      const row = progress.items[id];
      return row && Number(row.wrong) > 0 && Number(row.streak) === 0;
    });
  }
  // Keep the reminder and normal quiz filters consistent, including saved legacy scores.
  function hasEarnedXP(id) {
    const row = progress.items[id];
    return !!(row && (row.xpAwarded === true ||
      (row.xpAwarded === undefined && Number(row.streak) > 0)));
  }
  function reminderItems() {
    return Object.keys(progress.items).filter(hasEarnedXP);
  }
  function questionById(id) {
    if (id.indexOf("word:") === 0) return wordQuestion(words.find(function (x) { return x.word === id.slice(5); }) || {});
    if (id.indexOf("expression:") === 0) return expressionQuestion(expressions.find(function (x) { return x.word === id.slice(11); }));
    if (id.indexOf("dialog:") === 0) { const x = dialogues.find(function (x) { return "dialog:" + x.id === id; }); return x ? dialogQuestion(x) : null; }
    if (id.indexOf("pron:") === 0) { const x = pronounce.find(function (x) { return "pron:" + x.id === id; }); return x ? pronunciationQuestion(x) : null; }
    if (id.indexOf("sound:") === 0) {
      const x = sounds.find(function (s) { return id.indexOf("sound:" + s.id + ":") === 0; });
      if (!x) return null;
      const target = id.slice(("sound:" + x.id + ":").length);
      if (!x.set.includes(target)) return null;
      const q = soundQuestion(x);
      q.target = target; q.id = id;
      return q;
    }
    return null;
  }
  function build(mode) {
    if (mode === "word") return shuffle(words.filter(function (item) {
      return !hasEarnedXP("word:" + item.word);
    })).slice(0, GAME_SIZE).map(wordQuestion).filter(Boolean);
    if (mode === "sound") return shuffle(sounds).map(function (set) {
      const remaining = set.set.filter(function (target) {
        return !hasEarnedXP("sound:" + set.id + ":" + target);
      });
      return remaining.length ? soundQuestion(set, remaining[Math.floor(Math.random() * remaining.length)]) : null;
    }).filter(Boolean).slice(0, GAME_SIZE);
    if (mode === "dialog") return shuffle(dialogues.filter(function (x) {
      return !hasEarnedXP("dialog:" + x.id);
    })).slice(0, GAME_SIZE).map(dialogQuestion);
    if (mode === "pron") return shuffle(pronounce.filter(function (x) {
      return !hasEarnedXP("pron:" + x.id);
    })).slice(0, GAME_SIZE).map(pronunciationQuestion);
    if (mode === "review") return shuffle(wrongItems()).map(questionById).filter(Boolean).slice(0, 12);
    if (mode === "remind") return shuffle(reminderItems()).map(questionById).filter(Boolean).slice(0, 12);
    return [];
  }
  function button(label, action, cls, extras) { return '<button type="button" class="kg-btn ' + (cls || "") + '" data-kg-action="' + action + '"' + (extras || "") + '>' + label + '</button>'; }
  function boxText(title, detail, icon, action) { return '<button type="button" class="kg-mode" data-kg-action="start" data-mode="' + action + '"><span class="kg-mode-icon" aria-hidden="true">' + icon + '</span><span class="kg-mode-text"><strong>' + title + '</strong><small>' + detail + '</small></span><span class="kg-mode-arrow" aria-hidden="true">›</span></button>'; }
  // Choice must be followed by correctly typing the word, without penalizing typos.
  function matchingWord(a,b) {
    return String(a||"").normalize("NFC").trim().replace(/\s+/g," ")===String(b||"").normalize("NFC").trim().replace(/\s+/g," ");
  }
  function focusTypingWord() {
    const input=document.getElementById("kg-word-typing");
    if(input)input.focus();
  }
  function gameNavigation(bottom) {
    const count = session ? session.queue.length : 0;
    const position = session ? session.pos : 0;
    const finished = count > 0 && position >= count;
    const controls = count ? '<div class="kg-question-controls">' +
      button("← 이전 문제", "previous", "kg-outline kg-previous-button", position === 0 ? " disabled" : "") +
      (finished ? "" : button(position === count - 1 ? "결과 보기 →" : "다음 문제 →", "next", "kg-outline kg-next-button",
      session && session.queue[position] && session.queue[position]._typingPending ? " disabled" : "")) +
      '</div>' : "";
    return '<div class="kg-game-nav' + (bottom ? ' kg-game-nav-bottom' : '') +
      '" role="navigation" aria-label="' + (bottom ? '아래쪽' : '위쪽') + ' 한글 게임 이동">' +
      button("← 게임 목록", "home", "kg-outline kg-back-button") +
      controls + '</div>';
  }
  function scrollGameTop() {
    if (!section.hidden && section.scrollIntoView) section.scrollIntoView({ block: "start" });
  }
  function returnToGameList() {
    stopMedia();
    session = null;
    gameScreenActive = false;
    message = "";
    dashboard();
    scrollGameTop();
  }
  function goToGameList() {
    if (window.history && window.history.state && window.history.state.jiniKoreanGame) {
      window.history.back();
    } else {
      returnToGameList();
    }
  }
  // Called first by the parent site's popstate handler so Android/browser Back
  // returns to the game selection rather than the whole site's home page.
  window.JINI_KOREAN_GAME_BACK = function () {
    if (section.hidden || !gameScreenActive) return false;
    returnToGameList();
    return true;
  };
  function syncGameMenu(mode) {
    if (mode) section.dataset.gameMode = mode;
    else if (mode === null) delete section.dataset.gameMode;
    document.querySelectorAll('#korean-game-menu-children [data-game-mode]').forEach(function (button) {
      const active = !section.hidden && button.dataset.gameMode === section.dataset.gameMode;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }
  function dashboard() {
    syncGameMenu(null);
    const due = wrongItems().filter(function (id) { return !!questionById(id); }).length;
    const remembered = reminderItems().filter(function (id) { return !!questionById(id); }).length;
    root.innerHTML = '<div class="kg-summary"><div><span>한글 게임 XP</span><strong>' + progress.xp + ' XP</strong></div><div><span>게임 성공률 (자가평가 포함)</span><strong>' + (progress.attempts ? Math.round(progress.correct / progress.attempts * 100) : 0) + '%</strong></div><div><span>오답 복습</span><strong>' + due + '개</strong></div></div>' +
      '<div class="kg-info">💡 문제를 처음 맞히면 +10 XP예요. <b>한글 연습게임 전체</b>에서 정답을 맞히거나 말하기 성공으로 완료한 문제는 일반 연습에서 제외되고 <b>리마인드</b>에서 복습할 수 있어요. 틀린 문제는 <b>오답 복습</b>에서 다시 풀 수 있어요. 리마인드에서는 XP가 지급되지 않아요. 학습 기록은 이 기기의 브라우저에만 저장돼요.</div>' +
      '<div class="kg-mode-grid">' +
      boxText("단어 뜻 맞히기", "기존 한국어 단어와 베트남어 뜻 연결", "📘", "word") +
      boxText("발음 듣고 맞히기", "비슷한 소리를 듣고 구별하기", "🎧", "sound") +
      boxText("발음 따라 말하기", "입·혀 위치 설명 + 녹음 비교", "🎙️", "pron") +
      boxText("실전 회화", "식당·직장·일상 대화 선택하기", "💬", "dialog") +
      boxText("오답 복습", "현재 틀린 문제 " + due + "개", "📝", "review") +
      boxText("리마인드", "전에 맞힌 문제 " + remembered + "개 · 0 XP", "🔁", "remind") + '</div>' +
      '<p class="kg-footnote">소리 재생은 기기의 한국어 음성 엔진을 사용해요. 음성 인식과 녹음은 브라우저 지원 및 마이크 권한이 필요해요. 음성 인식은 브라우저 제공 업체의 서버에서 처리될 수 있어요.</p>';
  }
  function questionView() {
    const q = session.queue[session.pos];
    if (!q) { summary(); return; }
    normalizeQuestion(q);
    // Each question retains its own answer when moving backward and forward.
    session.answer = Number.isInteger(q._answer) ? q._answer : null;
    const fraction = Math.round(session.pos / Math.max(1, session.queue.length) * 100);
    const intro = q.type === "sound" ?
      '<div class="kg-listen-center"><span class="kg-listen-icon">🎧</span>' + button("▶ 한국어 소리 듣기 (3회)", "listen", "kg-primary") + '</div>' :
      q.type === "word" ?
      '<div class="kg-question-word kg-word-audio-card" data-kg-action="listen-word" role="button" tabindex="0" aria-label="단어 카드를 눌러 한국어 발음 세 번 듣기">' +
      '<span class="kg-word-text" lang="ko">' + esc(q.text) + '</span>' +
      '<button type="button" class="kg-word-card-play" data-kg-action="listen-word" aria-label="' + esc(q.text) +
      ' 한국어 발음 3회 듣기" title="단어 발음 3회 듣기">🔊</button></div>' :
      q.type === "dialog" ?
      '<div class="kg-question-word kg-dialog-audio-row"><span lang="ko">' + esc(q.text) +
      (session.answer !== null && q.lineVi ? '<span class="kg-dialog-translation" lang="vi">' + esc(q.lineVi) + '</span>' : '') + '</span>' +
      '<button type="button" class="kg-dialog-header-listen" data-kg-action="listen" aria-label="상대방 대화 듣기">🔊 듣기</button></div>' :
      q.type === "pron" ?
      '<div class="kg-question-word kg-pron-audio-row"><span lang="ko">' + esc(q.text) + '</span>' +
      '<button type="button" class="kg-pron-listen" data-kg-action="listen" aria-label="표준 음성 듣기">🔊 듣기</button></div>' :
      '<div class="kg-question-word">' + esc(q.text) + '</div>';
    const prompt = q.type === "dialog" ?
      '<div class="kg-prompt kg-dialog-audio-row"><span lang="ko">' + esc(q.prompt) +
      (session.answer !== null && q.promptVi ? '<span class="kg-dialog-translation" lang="vi">' + esc(q.promptVi) + '</span>' : '') + '</span>' +
      '<button type="button" class="kg-dialog-header-listen" data-kg-action="listen-dialog-prompt" aria-label="상황 질문 듣기">🔊 듣기</button></div>' :
      '<p class="kg-prompt">' + esc(q.prompt) + '</p>';
    let content = '<div class="kg-quiz-top"><span class="kg-pill">' + esc(q.label) + (q.scene ? ' · ' + esc(q.scene) : '') + '</span><span>' + (session.pos + 1) + ' / ' + session.queue.length + '</span></div>' +
      '<div class="kg-track"><span style="width:' + fraction + '%"></span></div>' + (q.type === "dialog" ? "" : prompt) + intro;
    if (q.type === "pron") {
      if (q.example) {
        content += '<div class="kg-example kg-pron-example"><div class="kg-example-label">실생활 연습 문장</div>' +
          '<div class="kg-pron-audio-row"><div class="kg-pron-example-copy"><p class="kg-example-text" lang="ko">' + esc(q.example) + '</p>' +
          (q.exampleVi ? '<p class="kg-example-translation" lang="vi">' + esc(q.exampleVi) + '</p>' : '') + '</div>' +
          '<button type="button" class="kg-pron-listen" data-kg-action="listen-pron-example" aria-label="예문 듣기">🔊 듣기</button></div></div>';
      }
      if (q.reading && q.meaningVi) {
        content += '<div class="kg-pron-details"><span class="kg-pron-topic">' + esc(q.topic) + '</span>' +
          '<p><b>발음 (장단 생략)</b> <span lang="ko">[' + esc(q.reading) + ']</span></p>' +
          '<p><b>베트남어 뜻</b> <span lang="vi">' + esc(q.meaningVi) + '</span></p></div>';
      }
      content += '<div class="kg-sound-actions">' + button("🔎 발음 확인하기", "recognize", "kg-outline") + button("🎙 내 목소리 녹음", "record", "kg-outline") + '</div>' +
        '<div id="kg-recorder-area" class="kg-record-area" aria-live="polite"></div>' +
        '<div class="kg-tip"><b>발음 선생님 TIP</b><p>' + esc(q.note) + '</p><div class="kg-tip-grid"><span>👄 ' + esc(q.mouth) + '</span><span>💨 ' + esc(q.breath) + '</span></div>' +
        (q.clueVi ? '<p class="kg-pron-vi" lang="vi">' + esc(q.clueVi) + '</p>' : '') + '</div>' +
        '<p class="kg-footnote">‘발음 확인하기’를 누르고 한국어로 말하면 인식된 문구와 정답을 비교해요. 녹음은 다시 듣기 전용이며 녹음된 파일이 자동 분석되는 것은 아니에요. 글자 일치는 발음 정확도 점수가 아니에요.</p>' +
        (typeof q._grade === "boolean" ?
          '<div class="kg-feedback ' + (q._grade ? "kg-good" : "kg-bad") + '"><strong>' +
          (q._grade ? (q._xpEarned ? "말하기 완료! +10 XP" : "말하기 완료! 이미 경험치를 받은 문제예요. +0 XP") : "추가 연습이 필요하다고 기록했어요.") +
          '</strong><p>이 문제의 평가는 이미 저장됐어요. 이전·다음 문제로 이동할 수 있어요.</p></div>' :
          '<div class="kg-rating">' + button("😊 잘 발음했어요", "grade", "kg-primary", ' data-grade="yes"') + button("🔁 더 연습할래요", "grade", "kg-outline", ' data-grade="no"') + '</div>');
    } else {
      if (q.type !== "sound" && q.type !== "word" && q.type !== "dialog") content += '<div class="kg-small-listen">' + button("🔊 한국어 듣기", "listen", "kg-outline") + '</div>';
      const dialog = q.type === "dialog";
      const soundComparison = q.type === "sound" && Number.isInteger(q._answer);
      if (soundComparison) content += '<p class="kg-sound-compare-hint">🔊 각 보기의 듣기 버튼을 눌러 발음 차이를 비교해 보세요.</p>';
      if (dialog) content += '<p class="kg-dialog-hint">🔊 각 보기를 들어본 뒤 답을 선택하고 <b>정답 제출</b>을 눌러 주세요.</p>' + prompt;
      content += '<div class="kg-choices' + (dialog ? ' kg-dialog-choices' : soundComparison ? ' kg-sound-compare-choices' : '') + '">' + q.choices.map(function (option, i) {
        const chosen = session.answer;
        const pending = Number.isInteger(q._pending) ? q._pending : null;
        const style = (chosen !== null || q._typingPending) && i === q.correct ? " kg-right" : chosen === i ? " kg-wrong" :
          dialog && chosen === null && pending === i ? " kg-picked" : "";
        const answerButton = '<button type="button" class="kg-choice' + style +
          '" data-kg-action="' + (dialog ? 'select' : 'choose') + '" data-index="' + i + '"' +
          (dialog ? ' aria-pressed="' + (chosen === null && pending === i) + '"' : '') +
          (chosen !== null || q._typingPending ? ' disabled' : '') + '><span class="kg-choice-number">' + (i + 1) +
          '</span><span>' + esc(option) + (chosen !== null && i === q.correct ? ' ✓' : '') +
          (soundComparison && q.meaningVi && q.meaningVi[option] ? '<span class="kg-sound-meaning" lang="vi">' + esc(q.meaningVi[option]) + '</span>' : '') +
          (dialog && chosen !== null && q.choicesVi && q.choicesVi[i] ? '<span class="kg-dialog-translation" lang="vi">' + esc(q.choicesVi[i]) + '</span>' : '') + '</span></button>';
        if (soundComparison) {
          return '<div class="kg-sound-choice-row">' + answerButton +
            '<button type="button" class="kg-sound-listen" data-kg-action="listen-option" data-index="' + i +
            '" aria-label="보기 ' + (i + 1) + ' ' + esc(option) + ' 발음 듣기">🔊 듣기</button></div>';
        }
        if (!dialog) return answerButton;
        return '<div class="kg-dialog-choice-row">' + answerButton +
          '<button type="button" class="kg-dialog-listen" data-kg-action="listen-option" data-index="' + i +
          '" aria-label="보기 ' + (i + 1) + ' ' + esc(option) + ' 음성 듣기">🔊 듣기</button></div>';
      }).join("") + '</div>';
      if (dialog && session.answer === null) {
        content += '<div class="kg-dialog-submit">' +
          button("정답 제출", "submit-dialog", "kg-primary kg-wide", Number.isInteger(q._pending) ? "" : " disabled") +
          '</div>';
      }
    }
    if(q.type==="word"&&q._typingPending) {
      content+='<div class="kg-word-typing"><strong>뜻을 맞혔어요! 이번에는 한국어 단어를 직접 써 보세요.</strong>'+
        '<p>정확히 입력하면 다음 문제로 넘어갈 수 있어요. 틀리게 써도 여러 번 다시 입력할 수 있어요.</p>'+
        '<form id="kg-word-typing-form"><input id="kg-word-typing" type="text" lang="ko" aria-label="한국어 단어 직접 입력" placeholder="한국어 단어 입력" autocomplete="off" autocorrect="off" spellcheck="false" required>'+
        '<button class="kg-btn kg-primary" type="submit">타이핑 확인</button></form></div>';
    }
    if (session.answer !== null && q.type !== "pron") {
      const passed = session.answer === q.correct;
      content += '<div class="kg-feedback ' + (passed ? "kg-good" : "kg-bad") + '"><strong>' + (passed ? (q._xpEarned ? '정답이에요! +10 XP' : '정답이에요! 이미 경험치를 받은 문제예요. +0 XP') : '오답이에요. 오답 복습에 추가했어요.') + '</strong><p>' + esc(q.note) + '</p>' +
        (q.type === "sound" ? '<p>들려준 단어: <b>' + esc(q.target) + '</b></p>' +
          (q.noteVi ? '<div class="kg-sound-explanation"><b>' + esc(q.contrast) + ' 발음 비교</b>' +
            '<p lang="vi">' + esc(q.noteVi) + '</p><p>👄 ' + esc(q.mouth) + '</p><p>💨 ' + esc(q.breath) + '</p></div>' : '') : '') +
        (q.type === "dialog" && q.noteVi ? '<div class="kg-dialog-explanation"><b>정답: ' + esc(q.choices[q.correct]) + '</b><p lang="vi">' + esc(q.choicesVi[q.correct]) + '</p><p lang="vi">' + esc(q.noteVi) + '</p></div>' : '') +
        (passed && q.type === "word" && q.example ?
          '<div class="kg-example"><div class="kg-example-label">한국어 예문</div><p class="kg-example-text" lang="ko">' + esc(q.example) + '</p>' +
          button("🔊 예문 2회 듣기", "listen-example", "kg-outline kg-example-listen") +
          (q.exampleVi ? '<div class="kg-example-label">베트남어 해석</div><p class="kg-example-translation" lang="vi">' + esc(q.exampleVi) + '</p>' : '') +
          '</div>' : '') + '</div>';
    }
    if (message) content += '<p class="kg-status" role="status">' + esc(message) + '</p>';
    root.innerHTML = '<div class="kg-quiz-card">' + gameNavigation() + content + gameNavigation(true) + '</div>';
    if (q.type === "pron") showRecordedArea();
  }
  function summary() {
    stopMedia();
    const n = session.correct;
    const total = session.answered;
    const skipped = session.queue.filter(function (q) {
      return q.type === "pron" ? typeof q._grade !== "boolean" : !Number.isInteger(q._answer);
    }).length;
    root.innerHTML = '<div class="kg-finish">' + gameNavigation() + '<div class="kg-trophy">🏆</div><h2>게임 완료!</h2><p>정답 또는 자기 평가 성공 <b>' + n + ' / ' + total + '</b></p>' +
      (skipped ? '<p>답하지 않고 넘어간 문제: ' + skipped + '개 (채점 및 오답 기록 제외)</p>' : '') +
      '<p>' + session.missed + '문제는 오답 복습 목록에 저장했어요.</p><p class="kg-success">이번 게임 획득 경험치: +' + session.earned + ' XP</p>' +
      '<div class="kg-end-actions">' + button("다시 도전", "restart", "kg-primary") + '</div>' + gameNavigation(true) + '</div>';
  }
  function start(mode) {
    if (!["word", "sound", "pron", "dialog", "review", "remind"].includes(mode)) return;
    stopMedia(); message = "";
    syncGameMenu(mode);
    if (!gameScreenActive) {
      gameScreenActive = true;
      // Only one history entry for an entire game session, even while switching modes.
      if (window.history && window.history.pushState) {
        window.history.pushState({ jiniHome: true, jiniKoreanGame: true }, "", window.location.href);
      }
    }
    const queue = build(mode);
    if (!queue.length) {
      session = null;
      root.innerHTML = '<div class="kg-finish">' + gameNavigation() + '<h2>' + (mode === "review" ? '현재 오답 복습할 문제가 없어요 🎉' : mode === "remind" ? '아직 리마인드할 문제가 없어요' : ["word", "sound", "dialog", "pron"].includes(mode) ? '아직 완료하지 않은 문제가 없어요 🎉' : '문제 데이터가 없어요') + '</h2><p>' + (mode === "review" ? '틀린 문제가 생기면 여기에서 다시 풀 수 있어요.' : mode === "remind" ? '다른 게임에서 먼저 정답을 맞히면 리마인드에 추가돼요.' : ["word", "sound", "dialog", "pron"].includes(mode) ? '완료한 문제는 리마인드에서 다시 풀 수 있어요.' : '학습 데이터를 확인해 주세요.') + '</p>' + gameNavigation(true) + '</div>';
      scrollGameTop();
      return;
    }
    session = { mode: mode, queue: queue, pos: 0, answer: null, correct: 0, answered: 0, missed: 0, earned: 0, retries: new Set() };
    questionView();
    scrollGameTop();
  }
  function storeResult(q, good) {
    const item = progress.items[q.id] || { streak: 0, wrong: 0 };
    // Existing records with a positive streak were already credited before
    // this update. New records remember this independently of later mistakes.
    const previouslyRewarded = item.xpAwarded === true ||
      (item.xpAwarded === undefined && Number(item.streak) > 0);
    const firstCorrect = good && !previouslyRewarded && session.mode !== "remind";
    q._xpEarned = firstCorrect;
    item.xpAwarded = previouslyRewarded || good;
    item.streak = good ? Math.min(10, (Number(item.streak) || 0) + 1) : 0;
    if (!good) item.wrong = (Number(item.wrong) || 0) + 1;
    const days = good ? [1, 3, 7, 14, 30][Math.min(item.streak - 1, 4)] : 0;
    item.dueAt = Date.now() + days * DAY;
    item.lastAt = Date.now();
    item.kind = q.type;
    progress.items[q.id] = item;
    progress.attempts += 1;
    session.answered += 1;
    if (good) {
      progress.correct += 1;
      if (firstCorrect) {
        progress.xp += 10;
        session.earned += 10;
      }
      session.correct += 1;
    } else {
      session.missed += 1;
      if (q.type !== "word" && !q._retry && !session.retries.has(q.id)) {
        session.retries.add(q.id);
        // Retry is a new attempt; never inherit the previous choice or self-rating.
        session.queue.push(Object.assign({}, q, { _retry: true, _answer: undefined, _pending: undefined, _grade: undefined, _xpEarned: undefined }));
      }
    }
    save();
  }
  function chosen(idx) {
    if (!session) return;
    const q = session.queue[session.pos];
    if (!q || Number.isInteger(q._answer) || q.type === "pron" ||
        !Number.isInteger(idx) || idx < 0 || idx >= q.choices.length) return;
    if(q.type==="word" || q.type==="sound"){
      cancelQuizWordRepeat();
      if(window.speechSynthesis)window.speechSynthesis.cancel();
    }
    if(q.type==="word"&&idx===q.correct){
      q._typingPending=true;
      q._pendingChoice=idx;
      message="";
      questionView();focusTypingWord();speakCorrectWordAndMeaning(q);return;
    }
    q._answer = idx;
    session.answer = idx;
    storeResult(q, idx === q.correct);
    questionView();
  }
  function confirmWordTyping() {
    if(!session)return;
    const q=session.queue[session.pos],input=document.getElementById("kg-word-typing");
    if(!q||q.type!=="word"||!q._typingPending||!input)return;
    if(!matchingWord(input.value,q.target)){
      message="철자가 달라요. 다시 입력해 주세요.";
      questionView();focusTypingWord();return;
    }
    q._typingPending=false;
    q._answer=q.correct;
    session.answer=q.correct;
    message="";
    storeResult(q,true);
    questionView();
    // Play the Korean example twice after accurate typing.
    if(q.example)speakKoreanRepeated(q.example,2);
  }
  function selectDialogOption(idx) {
    if (!session) return;
    const q = session.queue[session.pos];
    if (!q || q.type !== "dialog" || Number.isInteger(q._answer) ||
        !Number.isInteger(idx) || idx < 0 || idx >= q.choices.length) return;
    q._pending = idx;
    message = "";
    questionView();
  }
  function submitDialog() {
    if (!session) return;
    const q = session.queue[session.pos];
    if (!q || q.type !== "dialog" || Number.isInteger(q._answer) ||
        !Number.isInteger(q._pending) || q._pending < 0 || q._pending >= q.choices.length) return;
    q._answer = q._pending;
    session.answer = q._answer;
    message = "";
    storeResult(q, q._answer === q.correct);
    questionView();
  }
  function finishPron(good) {
    if (!session) return;
    const q = session.queue[session.pos];
    if (!q || q.type !== "pron" || typeof q._grade === "boolean") return;
    q._grade = good;
    storeResult(q, good);
    advance();
  }
  function moveQuestion(delta) {
    if (!session || !Number.isInteger(delta)) return;
    const next = session.pos + delta;
    if (next < 0 || next > session.queue.length || next === session.pos) return;
    if (delta > 0 && session.queue[session.pos] && session.queue[session.pos]._typingPending) {
      message="단어를 정확히 입력해야 다음으로 넘어갈 수 있어요.";
      questionView();focusTypingWord();return;
    }
    stopMedia();
    message = "";
    session.pos = next;
    session.answer = null;
    questionView();
    scrollGameTop();
  }
  function advance() {
    moveQuestion(1);
  }
  function cancelQuizWordRepeat() {
    quizWordRepeatToken += 1;
    if (quizWordRepeatTimer !== null) {
      window.clearTimeout(quizWordRepeatTimer);
      quizWordRepeatTimer = null;
    }
  }
  // Repeat Korean text, stopping when a question changes or audio restarts.
  function speakKoreanRepeated(text, repeatCount) {
    if (!session || section.hidden || !String(text || "").trim()) return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      message = "이 브라우저는 음성 재생을 지원하지 않아요.";
      questionView();
      return;
    }
    cancelQuizWordRepeat();
    const token = quizWordRepeatToken, sessionRef = session, position = session.pos;
    const synth = window.speechSynthesis;
    synth.cancel();
    const voices = typeof synth.getVoices === "function" ? synth.getVoices() : [];
    const voice = voices.find(v => v.lang && v.lang.toLowerCase() === "ko-kr") ||
      voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ko"));
    const valid = () => token === quizWordRepeatToken &&
      session === sessionRef && session.pos === position && !section.hidden;
    function play(reading) {
      if (!valid()) return;
      const u = new window.SpeechSynthesisUtterance(String(text).trim());
      u.lang = "ko-KR"; u.rate = .86;
      if (voice) u.voice = voice;
      u.onend = function () {
        if (!valid()) return;
        if (reading < repeatCount) {
          quizWordRepeatTimer = window.setTimeout(function () {
            quizWordRepeatTimer = null;
            if (valid()) play(reading + 1);
          }, 2000);
        }
      };
      u.onerror = function (event) {
        if (!valid() || event.error === "canceled" || event.error === "interrupted") return;
        cancelQuizWordRepeat();
        message = "한국어 발음을 끝까지 재생하지 못했어요. 다시 눌러 주세요.";
        questionView();
      };
      synth.speak(u);
    }
    play(1);
  }
  function speakQuizWordThreeTimes() {
    if (!session || section.hidden) return;
    const q = session.queue[session.pos];
    if (!q || (q.type !== "word" && q.type !== "sound") || !q.target) return;
    speakKoreanRepeated(q.target,3);
  }
  // Correct word choice: Korean pronunciation, then Vietnamese translation.
  function speakCorrectWordAndMeaning(q) {
    if(!q||q.type!=="word"||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    const korean=String(q.target||"").trim();
    const vietnamese=String(q.choices[q.correct]||"").trim();
    if(!korean||!vietnamese)return;
    cancelQuizWordRepeat();
    const synth=window.speechSynthesis;
    try {
      const voices=typeof synth.getVoices==="function"?synth.getVoices():[];
      const selectVoice=locale=>voices.find(v=>v.lang&&v.lang.toLowerCase()===locale.toLowerCase())
        ||voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith(locale.slice(0,2).toLowerCase()));
      const original=new window.SpeechSynthesisUtterance(korean);
      original.lang="ko-KR";original.rate=.86;
      const voiceKorean=selectVoice("ko-KR");
      if(voiceKorean)original.voice=voiceKorean;
      const meaning=new window.SpeechSynthesisUtterance(vietnamese);
      meaning.lang="vi-VN";meaning.rate=.9;
      const voiceVietnamese=selectVoice("vi-VN");
      if(voiceVietnamese)meaning.voice=voiceVietnamese;
      synth.cancel();
      synth.speak(original);
      synth.speak(meaning);
    } catch (e) {
      message="기기에서 자동 발음을 재생하지 못했어요.";
    }
  }
  function speak(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) { message = "이 브라우저는 음성 재생을 지원하지 않아요."; questionView(); return; }
    cancelQuizWordRepeat();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR";
    utterance.rate = 0.86;
    const voice = window.speechSynthesis.getVoices().find(function (v) { return v.lang && v.lang.toLowerCase().indexOf("ko") === 0; });
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }
  function releaseStream(stream) {
    if (stream) stream.getTracks().forEach(function (track) { track.stop(); });
  }
  function stopMedia() {
    mediaGeneration += 1;
    recordPending = false;
    cancelQuizWordRepeat();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    const oldRecognition = recognition;
    recognition = null;
    if (oldRecognition) { try { oldRecognition.abort(); } catch (e) {} }
    const oldRecorder = recorder, oldStream = mediaStream;
    recorder = null; mediaStream = null; isRecording = false;
    if (oldRecorder) {
      oldRecorder.ondataavailable = null;
      oldRecorder.onstop = null;
      oldRecorder.onerror = null;
      if (oldRecorder.state !== "inactive") { try { oldRecorder.stop(); } catch (e) {} }
    }
    releaseStream(oldStream);
    const audio = document.getElementById("kg-my-audio");
    if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); }
    if (recordedUrl) { URL.revokeObjectURL(recordedUrl); recordedUrl = null; }
    recognized = "";
    recognitionStatus = "";
  }
  function compareSpokenText(actual, expected) {
    function clean(text) {
      return String(text || "").normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
    }
    return clean(actual) === clean(expected);
  }
  function showRecordedArea() {
    const area = document.getElementById("kg-recorder-area");
    if (!area) return;
    const q = session && session.queue[session.pos];
    const detected = recognized || (q && q._recognized) || "";
    const match = detected && q && compareSpokenText(detected, q.target);
    let analysis = "";
    if (detected && q) {
      analysis = '<div class="kg-analysis ' + (match ? "kg-analysis-match" : "kg-analysis-different") + '">' +
        '<p><b>🎯 연습 문구:</b> ' + esc(q.target) + '</p>' +
        '<p><b>🗣 인식된 문구:</b> ' + esc(detected) + '</p>' +
        '<p><strong>' + (match ? "표현이 일치해요! 발음 설명과 함께 다시 연습해 보세요." :
          "다른 표현으로 인식됐어요. 표준 음성을 듣고 다시 말해 보세요.") + '</strong></p>' +
        (!match ? '<p>💡 ' + esc(q.note || "") + '</p>' : "") +
        '<small>음성 인식의 글자 비교이며, 발음의 음향적 정확도를 평가한 점수는 아니에요.</small></div>';
    }
    area.innerHTML = (recordPending ? '<p>마이크 권한 확인 중… ' + button("취소", "cancel-record", "kg-outline") + '</p>' :
      isRecording ? '<p>🔴 내 목소리 녹음 중… ' + button("■ 녹음 끝내기", "stop-record", "kg-outline") + '</p>' :
      recordedUrl ? '<p>내 목소리 녹음 (직접 듣기)</p><audio id="kg-my-audio" controls></audio>' :
      '<p>🔎 발음 확인하기: 버튼을 누르고 다시 말해 보세요. 🎙 녹음은 듣기용으로 따로 저장돼요.</p>') +
      (recognitionStatus ? '<p class="kg-recognition-status" role="status">' + esc(recognitionStatus) + '</p>' : '') + analysis;
    if (recordedUrl) {
      const player = document.getElementById("kg-my-audio");
      if (player) player.src = recordedUrl;
    }
  }
  async function beginRecord() {
    if (!session || section.hidden || document.hidden || !session.queue[session.pos] ||
        session.queue[session.pos].type !== "pron" || recordPending || recorder) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      message = "이 브라우저에서는 녹음을 지원하지 않아요. HTTPS 환경과 마이크 권한을 확인해 주세요."; questionView(); return;
    }
    stopMedia();
    const generation = mediaGeneration, expectedSession = session, expectedPosition = session.pos;
    const valid = () => generation === mediaGeneration && session === expectedSession &&
      session.pos === expectedPosition && !section.hidden && !document.hidden;
    recordPending = true;
    showRecordedArea();
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!valid()) { releaseStream(stream); return; }
      mediaStream = stream;
      recordPending = false;
      const chunks = [];
      const instance = new window.MediaRecorder(stream);
      recorder = instance;
      instance.ondataavailable = function (e) {
        if (valid() && recorder === instance && e.data && e.data.size) chunks.push(e.data);
      };
      instance.onstop = function () {
        releaseStream(stream);
        if (!valid() || recorder !== instance) return;
        mediaStream = null; recorder = null; isRecording = false;
        if (chunks.length) {
          if (recordedUrl) URL.revokeObjectURL(recordedUrl);
          recordedUrl = URL.createObjectURL(new Blob(chunks, { type: instance.mimeType || chunks[0].type || "audio/webm" }));
        } else {
          recognitionStatus = "녹음된 소리가 없어요. 다시 녹음해 주세요.";
        }
        showRecordedArea();
      };
      instance.onerror = function () {
        if (!valid() || recorder !== instance) return;
        stopMedia();
        recognitionStatus = "녹음 중 문제가 발생했어요. 다시 시도해 주세요.";
        showRecordedArea();
      };
      instance.start();
      isRecording = true;
      showRecordedArea();
    } catch (e) {
      if (!valid()) { releaseStream(stream); return; }
      stopMedia();
      recognitionStatus = "마이크 권한이 거부되었거나 녹음할 수 없어요.";
      showRecordedArea();
    }
  }
  function speechErrorMessage(code) {
    switch (code) {
      case "not-allowed":
        return "음성 인식 마이크 권한이 거부됐어요. 브라우저 주소창의 사이트 권한에서 마이크를 허용하고 다시 시도해 주세요.";
      case "service-not-allowed":
        return "브라우저에서 음성 인식 서비스 사용이 차단됐어요. Chrome 브라우저로 다시 열어 보세요.";
      case "audio-capture":
        return "음성 인식에 마이크를 사용할 수 없어요. 진행 중인 녹음을 먼저 끝내고 다시 시도해 주세요.";
      case "network":
        return "음성 인식 서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.";
      case "no-speech":
        return "목소리를 인식하지 못했어요. 조용한 곳에서 다시 말해 보세요.";
      case "language-not-supported":
        return "이 브라우저의 음성 인식에서 한국어를 지원하지 않아요.";
      default:
        return "음성 인식이 실패했어요 (" + String(code || "unknown") + "). 다시 시도해 주세요.";
    }
  }
  function recognize() {
    if (!session || section.hidden) return;
    const question = session.queue[session.pos];
    if (!question || question.type !== "pron") return;
    if (recordPending || recorder) {
      recognitionStatus = "녹음을 먼저 끝낸 다음 ‘발음 확인하기’를 눌러 다시 말해 주세요.";
      showRecordedArea();
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      recognitionStatus = "이 브라우저는 실시간 음성 인식을 지원하지 않아요. Android에서는 최신 Chrome으로 사이트를 열어 보세요. 녹음 듣기 기능은 계속 사용할 수 있어요.";
      showRecordedArea();
      return;
    }
    if (recognition) {
      const previous = recognition;
      recognition = null;
      try { previous.abort(); } catch (e) {}
    }
    const currentSession = session;
    const position = session.pos;
    const instance = new SpeechRecognition();
    recognition = instance;
    recognized = "";
    question._recognized = "";
    recognitionStatus = "🎙 듣고 있어요. 화면의 한국어를 또박또박 말해 주세요.";
    instance.lang = "ko-KR";
    instance.interimResults = false;
    instance.continuous = false;
    instance.maxAlternatives = 1;
    function stillActive() {
      return recognition === instance && session === currentSession &&
        session.pos === position && !section.hidden;
    }
    instance.onresult = function (event) {
      if (!stillActive()) return;
      if (!event.results || !event.results.length) {
        recognitionStatus = "인식 결과가 없어요. 다시 발음해 보세요.";
      } else {
        recognized = String(event.results[0][0].transcript || "").trim();
        question._recognized = recognized;
        recognitionStatus = recognized ? "음성 인식 완료. 아래 비교 결과를 확인하세요." : "인식된 글자가 없어요. 다시 발음해 보세요.";
      }
      showRecordedArea();
    };
    instance.onerror = function (event) {
      if (!stillActive() || event.error === "aborted") return;
      recognitionStatus = speechErrorMessage(event.error);
      showRecordedArea();
    };
    instance.onend = function () {
      if (!stillActive()) return;
      if (!recognized && recognitionStatus.indexOf("듣고 있어요") !== -1) {
        recognitionStatus = "음성 인식이 종료됐지만 말을 인식하지 못했어요. 다시 시도해 주세요.";
      }
      recognition = null;
      showRecordedArea();
    };
    try {
      instance.start();
      showRecordedArea();
    } catch (error) {
      if (recognition === instance) recognition = null;
      recognitionStatus = "음성 인식 시작에 실패했어요. 다른 앱에서 마이크를 사용하는지 확인하고 다시 시도해 주세요.";
      showRecordedArea();
    }
  }

  root.addEventListener("click", function (event) {
    const b = event.target.closest("[data-kg-action]");
    if (!b || !root.contains(b)) return;
    const action = b.dataset.kgAction;
    if (action === "home") goToGameList();
    else if (action === "previous") moveQuestion(-1);
    else if (action === "start") start(b.dataset.mode);
    else if (action === "restart" && session) start(session.mode);
    else if (action === "choose") chosen(Number(b.dataset.index));
    else if (action === "select") selectDialogOption(Number(b.dataset.index));
    else if (action === "submit-dialog") submitDialog();
    else if (action === "listen-option" && session) {
      const q = session.queue[session.pos];
      const index = Number(b.dataset.index);
      if (q && Array.isArray(q.choices) && Number.isInteger(index) && index >= 0 && index < q.choices.length) {
        if (q.type === "dialog") speak(q.choices[index]);
        else if (q.type === "sound" && Number.isInteger(q._answer)) speakKoreanRepeated(q.choices[index], 1);
      }
    }
    else if (action === "next") advance();
    else if (action === "grade") finishPron(b.dataset.grade === "yes");
    else if (action === "listen-word") speakQuizWordThreeTimes();
    else if (action === "listen" && session) {
      const q = session.queue[session.pos];
      if (q && q.type === "sound") speakQuizWordThreeTimes();
      else if (q) speak(q.target);
    }
    else if (action === "listen-dialog-prompt" && session) {
      const q = session.queue[session.pos];
      if (q && q.type === "dialog" && q.prompt && !section.hidden) speak(q.prompt);
    }
    else if (action === "listen-pron-example" && session) {
      const q = session.queue[session.pos];
      if (q && q.type === "pron" && q.example && !recordPending && !recorder && !recognition) speakKoreanRepeated(q.example, 1);
    }
    else if (action === "listen-example" && session) {
      const q=session.queue[session.pos];
      if(q && q.type==="word" && Number.isInteger(q._answer) && q._answer===q.correct && q.example)speakKoreanRepeated(q.example,2);
    }
    else if (action === "record") beginRecord();
    else if (action === "cancel-record" && recordPending) {
      stopMedia();
      recognitionStatus = "녹음 요청을 취소했어요.";
      showRecordedArea();
    }
    else if (action === "stop-record" && recorder && recorder.state !== "inactive") {
      try { recorder.stop(); } catch (e) {
        stopMedia();
        recognitionStatus = "녹음을 종료하지 못했어요. 다시 시도해 주세요.";
        showRecordedArea();
      }
    }
    else if (action === "recognize") recognize();
  });
  root.addEventListener("keydown",function(event){
    if((event.key!=="Enter"&&event.key!==" ")||!event.target||
       !event.target.matches||!event.target.matches(".kg-word-audio-card"))return;
    event.preventDefault();
    speakQuizWordThreeTimes();
  });
  root.addEventListener("submit",function(event){
    if(event.target&&event.target.id==="kg-word-typing-form"){
      event.preventDefault();confirmWordTyping();
    }
  });
  new MutationObserver(function () {
    if (section.hidden) {
      stopMedia();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
    syncGameMenu();
  }).observe(section, { attributes: true, attributeFilter: ["hidden"] });

  function suspendGameMedia() {
    if (section.hidden) return;
    const wasUsingMicrophone = recordPending || !!recorder || !!recognition;
    stopMedia();
    if (wasUsingMicrophone) recognitionStatus = "화면을 벗어나 마이크 사용을 중단했어요. 다시 시작해 주세요.";
    showRecordedArea();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) suspendGameMedia();
  });
  window.addEventListener("pagehide", suspendGameMedia);

  // Preserve the open exercise while refreshing cached credits after Drive merge.
  window.addEventListener("jini-learning-progress-merged", function () {
    progress = load();
    if (!session || section.hidden) dashboard();
  });
  window.JINI_START_KOREAN_GAME = start;
  dashboard();
}());

