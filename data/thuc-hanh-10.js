/* Phiếu BÀI TẬP THỰC HÀNH – LỚP 10. Khoá "10-1"…"10-8" theo bài; "10-T1" (sau Bài 1–3), "10-T2" (cuối chuyên đề).
   Mỗi phiếu: ten, thoiGian, hinhThuc, mucTieu, chuanBi[], nhiemVu[[tên, mô tả]], sanPham, tieuChi[[tiêu chí, điểm]] (tổng 10), luuY. */
(function () {
var P = window.THUC_HANH = window.THUC_HANH || {};

P["10-1"] = { ten: "Lập “Thẻ kiểm soát” cho một sản phẩm AI em đang dùng", thoiGian: "30 phút", hinhThuc: "Cá nhân, chia sẻ cặp đôi",
  mucTieu: "Chỉ ra ba vai của con người (sử dụng, vận hành, tùy chỉnh) và các mức rủi ro trên một sản phẩm AI quen thuộc.",
  chuanBi: ["Một ứng dụng có AI em hay dùng (xem video, bản đồ, bàn phím gợi ý từ, nghe nhạc…)", "Phiếu hoặc giấy A4, bút màu"],
  nhiemVu: [
    ["Chọn sản phẩm", "Ghi tên ứng dụng và một câu mô tả AI trong ứng dụng làm việc gì (gợi ý, nhận dạng, dự đoán…)."],
    ["Tìm ba vai", "Mở ứng dụng, tìm ít nhất 2 nút/cài đặt em tự tùy chỉnh được (VD: “Không quan tâm”, xoá lịch sử). Ghi ai là người vận hành, ai tùy chỉnh cho mọi người."],
    ["Nhận diện rủi ro", "Viết 1 rủi ro cho cá nhân, 1 rủi ro cho nhóm người, 1 rủi ro cho xã hội nếu AI của ứng dụng gợi ý sai."],
    ["Điểm can thiệp", "Với mỗi rủi ro, ghi một điểm con người có thể can thiệp (ai làm, làm gì)."],
    ["Chia sẻ", "Đổi thẻ với bạn bên cạnh, mỗi bạn góp 1 ý bổ sung cho thẻ của bạn kia."]],
  sanPham: "Thẻ kiểm soát 1 trang: tên sản phẩm, 3 vai, 3 rủi ro theo 3 cấp, điểm can thiệp, dòng khai báo dùng AI (nếu có).",
  tieuChi: [["Nêu đúng và có ví dụ thật cho ba vai", 3], ["Ba rủi ro đúng cấp độ, gắn với tính năng cụ thể", 3], ["Điểm can thiệp khả thi, ghi rõ ai làm", 3], ["Trình bày rõ, có khai báo trung thực", 1]],
  luuY: "Chụp màn hình cài đặt thì che tên tài khoản, ảnh cá nhân trước khi chia sẻ." };

P["10-2"] = { ten: "Phân xử tình huống bằng sơ đồ ba vòng tròn", thoiGian: "25 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Phân biệt đạo đức, quy tắc nhà trường và pháp luật; dùng đúng cách nói “có nguy cơ”.",
  chuanBi: ["Giấy A3 vẽ ba vòng tròn giao nhau: Quy tắc trường · Pháp luật · Đạo đức", "6 thẻ tình huống do giáo viên phát hoặc nhóm tự viết"],
  nhiemVu: [
    ["Đọc tình huống", "VD: dùng AI ghép mặt bạn vào ảnh chế; nộp bài AI viết không khai báo; app bán số điện thoại; chatbot không nói mình là máy; dùng chatbot ôn bài có đối chiếu SGK; tạo ảnh “biên bản” giả đăng mạng."],
    ["Đặt thẻ vào sơ đồ", "Mỗi thẻ đặt vào vùng phù hợp (có thể ở phần giao nhau, hoặc ngoài cả ba vòng nếu phù hợp)."],
    ["Ghi lá chắn pháp luật", "Thẻ nào chạm vòng Pháp luật thì ghi tên luật liên quan (An ninh mạng, Dữ liệu, Bảo vệ dữ liệu cá nhân, Trí tuệ nhân tạo)."],
    ["Viết lời khuyên", "Mỗi thẻ viết một lời khuyên hành động, dùng cụm “có nguy cơ” khi nói về vi phạm pháp luật."]],
  sanPham: "Sơ đồ ba vòng tròn có 6 thẻ, tên luật và lời khuyên; trưng bày theo kiểu phòng tranh.",
  tieuChi: [["Đặt thẻ đúng vùng, giải thích được", 4], ["Ghép đúng lá chắn pháp luật", 2], ["Lời khuyên cụ thể, dùng đúng “có nguy cơ”", 3], ["Hợp tác, mọi thành viên đều trình bày", 1]],
  luuY: "Không dùng tên, ảnh thật của bạn cùng lớp trong thẻ tình huống." };

P["10-3"] = { ten: "Viết kịch bản dùng AI học tập cho một môn em chọn", thoiGian: "35 phút", hinhThuc: "Cá nhân",
  mucTieu: "Dùng AI hỗ trợ học tập theo cách B/C: AI gợi ý, em tự làm và tự kiểm chứng.",
  chuanBi: ["Một bài học sắp kiểm tra của môn bất kì", "Máy tính có chatbot (nếu nhà trường cho phép) hoặc làm trên giấy"],
  nhiemVu: [
    ["Mục tiêu", "Viết mục tiêu học tập cụ thể (VD: “Giải được phương trình bậc hai có tham số”)."],
    ["Chọn chức năng AI", "Chọn một trong năm nhóm: nhận dạng, dự đoán, gợi ý, tạo nội dung, xử lí ngôn ngữ; giải thích vì sao."],
    ["Câu lệnh mẫu", "Viết câu lệnh có ràng buộc “không đưa đáp án, chỉ gợi ý từng bước” hoặc “tạo 5 bài tương tự, không kèm lời giải”."],
    ["Phần em tự làm", "Ghi rõ phần việc chính em tự làm. Nếu được dùng máy: chạy thử câu lệnh, tự giải 2 bài."],
    ["Kiểm chứng và khai báo", "Ghi cách kiểm chứng (SGK, công thức, hỏi GV) và dòng khai báo dùng AI."]],
  sanPham: "Kịch bản 6 phần (mục tiêu – chức năng – câu lệnh – phần tự làm – kiểm chứng – khai báo), kèm bài tự giải nếu có.",
  tieuChi: [["Mục tiêu rõ, đo được", 2], ["Câu lệnh có ràng buộc không để AI làm thay", 3], ["Phần tự làm là phần chính", 2], ["Cách kiểm chứng độc lập, khai báo trung thực", 3]],
  luuY: "Không nhập họ tên, trường, lớp thật vào chatbot." };

P["10-4"] = { ten: "Tinh chỉnh prompt qua hai vòng", thoiGian: "35 phút", hinhThuc: "Cặp đôi",
  mucTieu: "Viết prompt đủ 5 thành phần, chẩn đoán lỗi và tinh chỉnh để có đầu ra dùng được.",
  chuanBi: ["Chatbot được nhà trường cho phép (hoặc giáo viên chạy mẫu trên máy chiếu)", "Bảng ghi 2 vòng: prompt – đầu ra – lỗi – sửa"],
  nhiemVu: [
    ["Chọn nhiệm vụ", "VD: kế hoạch buổi dã ngoại 1 ngày cho lớp 10, ngân sách 3 triệu đồng."],
    ["Vòng 1", "Viết prompt ngắn chỉ có nhiệm vụ. Chạy thử, ghi nhận đầu ra thiếu gì."],
    ["Chẩn đoán", "Đánh dấu thành phần còn thiếu: mục tiêu, bối cảnh, nhiệm vụ, yêu cầu đầu ra, giới hạn."],
    ["Vòng 2", "Viết lại prompt đủ 5 thành phần (dạng bảng, khung giờ, tổng chi phí). Chạy thử và so sánh."],
    ["Điểm kiểm soát", "Viết 2 câu theo mẫu “Nếu không kiểm tra khâu … thì có nguy cơ …” và tự kiểm tra chi phí, thời gian."]],
  sanPham: "Bảng so sánh 2 vòng prompt và đầu ra, chỉ rõ thành phần được bổ sung, 2 điểm kiểm soát.",
  tieuChi: [["Prompt vòng 2 đủ 5 thành phần", 4], ["Chẩn đoán lỗi vòng 1 đúng", 2], ["Kiểm tra thực tế đầu ra (cộng chi phí, giờ)", 3], ["An toàn: dùng dữ liệu giả lập", 1]],
  luuY: "Nếu không có máy, nhóm viết prompt trên giấy, giáo viên chạy mẫu và chiếu kết quả." };

P["10-5"] = { ten: "Chọn đúng loại AI cho từng nhiệm vụ của Ngày hội lớp", thoiGian: "25 phút", hinhThuc: "Nhóm 3–4",
  mucTieu: "Phân biệt AI tạo sinh, phân loại, dự đoán dựa vào đầu ra; nhận ra lỗi chọn nhầm công cụ.",
  chuanBi: ["Bảng 4 cột: Nhiệm vụ · Đầu vào · Đầu ra · Loại AI", "Danh sách 8 nhiệm vụ của Ngày hội lớp"],
  nhiemVu: [
    ["Liệt kê nhiệm vụ", "VD: ước tính số khách; viết lời dẫn chương trình; lọc tin nhắn đăng kí giả; dự báo trời mưa; xếp ảnh vào album; vẽ poster; đoán lượng nước cần mua; phân loại góp ý tích cực/tiêu cực."],
    ["Điền bảng", "Với mỗi nhiệm vụ, ghi đầu vào, đầu ra và loại AI phù hợp."],
    ["Tìm lỗi chọn nhầm", "Viết 2 tình huống chọn nhầm (VD: dùng AI tạo sinh đếm khách) và hậu quả."],
    ["Điểm kiểm soát", "Mỗi loại AI ghi một rủi ro chính và một việc con người cần kiểm tra."]],
  sanPham: "Bảng 8 nhiệm vụ đã phân loại, 2 tình huống chọn nhầm, 3 điểm kiểm soát.",
  tieuChi: [["Phân loại đúng ít nhất 7/8 nhiệm vụ", 4], ["Giải thích dựa vào đầu ra", 2], ["Tình huống chọn nhầm hợp lí, nêu hậu quả", 2], ["Điểm kiểm soát phù hợp từng loại", 2]],
  luuY: "Có nhiệm vụ cần kết hợp nhiều loại AI: ghi rõ cả hai." };

P["10-6"] = { ten: "Thám tử ảnh và giọng nói", thoiGian: "30 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Nhận ra dấu hiệu nội dung do AI tạo và thực hành kiểm chứng 4 bước.",
  chuanBi: ["Bộ 6 ảnh và 2 đoạn ghi âm (thật và do AI tạo) do giáo viên chuẩn bị", "Phiếu “Kiểm chứng 4 bước”"],
  nhiemVu: [
    ["Quan sát", "Với mỗi ảnh, ghi dấu hiệu nghi ngờ: bàn tay, chữ viết, bóng đổ, viền tóc, nguồn đăng."],
    ["Nghe", "Với mỗi đoạn ghi âm, ghi dấu hiệu: ngữ điệu đều, ngắt nghỉ cứng, đòi chuyển tiền, gấp gáp."],
    ["Kiểm chứng", "Chọn 1 ảnh, đi đủ 4 bước: dừng – quan sát – đối chiếu kênh chính thức – hỏi người có trách nhiệm."],
    ["Đóng vai", "Diễn 1 phút cảnh nhận cuộc gọi giả giọng người thân và cách từ chối an toàn."]],
  sanPham: "Phiếu kết luận 8 nội dung (nghi ngờ/chưa đủ căn cứ/đáng tin) kèm dấu hiệu, 1 phiếu kiểm chứng 4 bước hoàn chỉnh.",
  tieuChi: [["Nêu dấu hiệu cụ thể, không đoán mò", 3], ["Kiểm chứng đủ 4 bước", 3], ["Đóng vai an toàn: không chuyển tiền, không đưa OTP", 3], ["Tôn trọng: không tạo nội dung giả về người thật", 1]],
  luuY: "Không yêu cầu học sinh tự tạo ảnh/giọng giả của người thật." };

P["10-7"] = { ten: "Dạy máy phân loại rác bằng Teachable Machine", thoiGian: "45 phút", hinhThuc: "Nhóm 3",
  mucTieu: "Viết tuyên bố mục tiêu đủ 5 yếu tố và nhận ra năm thành phần của hệ thống AI khi tự huấn luyện mô hình.",
  chuanBi: ["Máy tính có webcam, trình duyệt; trang Teachable Machine (hoặc bộ 12 thẻ giấy nếu không có mạng)", "Vật mẫu: giấy, chai nhựa, lon nhôm"],
  nhiemVu: [
    ["Tuyên bố mục tiêu", "Viết theo mẫu: người dùng – mục tiêu – đầu vào – đầu ra – tiêu chí thành công (VD: đúng 8/10 lần)."],
    ["Thu dữ liệu", "Tạo 2 lớp Giấy, Nhựa; chụp mỗi lớp khoảng 30 ảnh ở nhiều góc, ánh sáng."],
    ["Huấn luyện", "Bấm Train. Ghi lại: đâu là dữ liệu, thuật toán, mô hình."],
    ["Thử nghiệm", "Đưa 10 vật mới (có lon nhôm). Ghi bảng kết quả đúng/sai."],
    ["Cải tiến", "Thêm lớp Kim loại, huấn luyện lại, thử lại. Ghi điểm kiểm soát con người."]],
  sanPham: "Tuyên bố mục tiêu, sơ đồ 5 thành phần của mô hình nhóm, bảng kết quả trước/sau cải tiến.",
  tieuChi: [["Tuyên bố đủ 5 yếu tố, tiêu chí đo được", 3], ["Gọi đúng dữ liệu, thuật toán, mô hình, đầu ra, phản hồi", 3], ["Bảng thử nghiệm trung thực, có so sánh", 2], ["Đề xuất cải tiến và điểm kiểm soát", 2]],
  luuY: "Chỉ chụp đồ vật, không chụp mặt người." };

P["10-8"] = { ten: "Phiếu chẩn đoán sự cố AI", thoiGian: "30 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Phân loại sự cố, chẩn đoán theo 4 bước và đề xuất hướng khắc phục.",
  chuanBi: ["5 thẻ sự cố do giáo viên phát (hoặc dùng mô hình rác ở Bài 7)", "Phiếu chẩn đoán 4 cột"],
  nhiemVu: [
    ["Phân loại", "Xếp mỗi thẻ vào 1 trong 5 nhóm: lỗi dữ liệu, kết quả sai, thiên vị, phản hồi không phù hợp, suy giảm hiệu quả."],
    ["Chẩn đoán", "Chọn 2 sự cố, điền: mô tả – thành phần liên quan – hậu quả – khuyến nghị."],
    ["Khắc phục", "Với mỗi sự cố, chọn 1–2 hướng: xử lí dữ liệu, cập nhật mô hình, kiểm soát con người, quy trình phản hồi."],
    ["Ý nghĩa", "Nêu lợi ích của việc tối ưu: hiệu quả, an toàn, công bằng, độ tin cậy."]],
  sanPham: "Bảng phân loại 5 sự cố và 2 phiếu chẩn đoán hoàn chỉnh.",
  tieuChi: [["Phân loại đúng, phân biệt thiên vị với kết quả sai", 3], ["Chẩn đoán đúng thành phần gây lỗi", 3], ["Hướng khắc phục phù hợp nguyên nhân", 3], ["Nêu được người chịu trách nhiệm phê duyệt", 1]],
  luuY: "Nếu nhóm đã làm mô hình ở Bài 7, dùng chính lỗi của mô hình đó làm sự cố." };

P["10-T1"] = { ten: "Dự án nhỏ: Đề xuất ứng dụng AI cho trường hoặc địa phương", thoiGian: "2 tiết (1 tiết làm, 1 tiết trình bày)", hinhThuc: "Nhóm 4–5",
  mucTieu: "Vận dụng Bài 1–3: chọn vấn đề có thật, kiểm tra có nên dùng AI, nhận diện vai trò, rủi ro và ranh giới pháp luật, đạo đức.",
  chuanBi: ["Khảo sát nhanh 5 bạn hoặc người thân về một vấn đề lặp lại ở trường/địa phương", "Giấy A0 hoặc 5 slide"],
  nhiemVu: [
    ["Vấn đề", "Mô tả vấn đề có thật, ai gặp, bao lâu một lần (dẫn số liệu khảo sát)."],
    ["6 câu hỏi", "Trả lời 6 câu hỏi “có nên dùng AI?”. Nếu có cách đơn giản hơn, nêu và dừng ở đây cũng được chấp nhận."],
    ["Thiết kế sơ bộ", "Chức năng AI, dữ liệu và cách xin phép, ai sử dụng – vận hành – tùy chỉnh."],
    ["Rủi ro và ranh giới", "3 rủi ro theo 3 cấp; kiểm tra bằng sơ đồ ba vòng tròn: có trái quy tắc, có nguy cơ vi phạm luật, có làm hại ai không."],
    ["Trình bày", "3 phút trình bày, 2 phút trả lời câu hỏi phản biện của lớp."]],
  sanPham: "Áp phích hoặc 5 slide: vấn đề – có nên dùng AI – chức năng – vai trò – rủi ro và kiểm soát – khai báo dùng AI.",
  tieuChi: [["Vấn đề có thật, có số liệu", 2], ["Trả lời 6 câu hỏi có lập luận", 2], ["Ba vai và dữ liệu xin phép rõ ràng", 2], ["Rủi ro, ranh giới pháp luật – đạo đức đúng", 3], ["Trình bày, trả lời phản biện", 1]],
  luuY: "Phiếu này dùng sau khi học xong Bài 3, kết hợp với bài trắc nghiệm tổng hợp đợt 1." };

P["10-T2"] = { ten: "Dự án cuối chuyên đề: Thiết kế và “bảo hành” một hệ thống AI nhỏ", thoiGian: "3 tiết (2 tiết làm, 1 tiết trưng bày)", hinhThuc: "Nhóm 4–5",
  mucTieu: "Vận dụng cả 8 bài: mục tiêu, prompt, loại AI, cấu trúc hệ thống, rủi ro, kiểm chứng nội dung, chẩn đoán và tối ưu.",
  chuanBi: ["Máy tính có Teachable Machine hoặc chatbot (nếu có), bộ vật mẫu/ảnh mẫu", "Mẫu báo cáo 1 trang và poster"],
  nhiemVu: [
    ["Mục tiêu", "Chọn vấn đề ở trường (phân loại rác, nhận dạng lá cây, trợ lí hỏi đáp nội quy…). Viết tuyên bố mục tiêu 5 yếu tố."],
    ["Chọn loại AI", "Xác định loại AI theo đầu ra; nếu dùng AI tạo sinh, viết prompt đủ 5 thành phần và tinh chỉnh 2 vòng."],
    ["Xây và thử", "Huấn luyện mô hình nhỏ hoặc chạy prompt; thử với ít nhất 10 trường hợp mới; ghi bảng kết quả."],
    ["Chẩn đoán và tối ưu", "Chọn 1 lỗi gặp phải, chẩn đoán 4 bước, sửa và thử lại."],
    ["An toàn và trách nhiệm", "Ghi 3 rủi ro, điểm kiểm soát con người, cách xử lí dữ liệu cá nhân, cách gắn nhãn nội dung AI tạo."]],
  sanPham: "Poster hệ thống (sơ đồ 5 thành phần) + báo cáo 1 trang (mục tiêu, kết quả thử trước/sau, rủi ro, khai báo) + trưng bày mô hình chạy thử.",
  tieuChi: [["Tuyên bố mục tiêu và loại AI đúng", 2], ["Sơ đồ 5 thành phần chính xác", 2], ["Thử nghiệm có số liệu, trung thực", 2], ["Chẩn đoán và tối ưu có hiệu quả", 2], ["Rủi ro, kiểm soát, an toàn dữ liệu", 2]],
  luuY: "Dùng sau khi học hết Bài 8, kết hợp bài trắc nghiệm tổng hợp cuối chuyên đề." };
})();
