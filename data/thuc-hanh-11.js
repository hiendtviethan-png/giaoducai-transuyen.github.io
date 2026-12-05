/* Phiếu BÀI TẬP THỰC HÀNH – LỚP 11. Khoá "11-1"…"11-8"; "11-T1" (sau Bài 1–3), "11-T2" (cuối chuyên đề). */
(function () {
var P = window.THUC_HANH = window.THUC_HANH || {};

P["11-1"] = { ten: "Chạy quy trình 6 bước cho ba việc có mức hậu quả khác nhau", thoiGian: "30 phút", hinhThuc: "Nhóm 3",
  mucTieu: "Xác định mức hậu quả và đặt đúng 4 điểm con người giữ tay lái.",
  chuanBi: ["Ba thẻ việc: dịch câu hỏi ôn tập cho mình; dịch thư mời trường kết nghĩa; dịch tờ hướng dẫn thuốc cho bà", "Bảng quy trình 6 bước"],
  nhiemVu: [
    ["Xếp mức hậu quả", "Xếp ba việc vào mức thấp, vừa, cao và giải thích."],
    ["Có nên dùng AI?", "Với từng việc, trả lời bước 2. Việc nào không nên dùng AI thì ghi cách làm khác."],
    ["Chuẩn bị đầu vào", "Ghi thông tin cần bỏ trước khi đưa vào AI (tên, số điện thoại, địa chỉ…)."],
    ["Kiểm chứng độc lập", "Ghi nguồn hoặc người kiểm chứng cho từng việc; giải thích vì sao “hỏi lại AI” không đủ."],
    ["Phê duyệt, khai báo", "Ghi ai duyệt, ai chịu trách nhiệm và dòng khai báo."]],
  sanPham: "Bảng 3 việc × 6 bước, đánh dấu 4 điểm giữ tay lái bằng màu.",
  tieuChi: [["Xếp đúng mức hậu quả", 2], ["Bước 2 có lập luận, biết khi nào không dùng AI", 3], ["Kiểm chứng độc lập phù hợp mức hậu quả", 3], ["Ghi rõ người chịu trách nhiệm", 2]],
  luuY: "Hậu quả càng cao, kiểm tra càng chặt." };

P["11-2"] = { ten: "Hội đồng xét nhân rộng một ứng dụng AI", thoiGian: "40 phút", hinhThuc: "Nhóm 5, đóng vai",
  mucTieu: "Đánh giá một ứng dụng AI qua lăng kính bền vững và công bằng, ra quyết định có căn cứ.",
  chuanBi: ["Hồ sơ ứng dụng (VD: nhận diện sâu hại lúa, thí điểm ở xã Tân Hoà với số liệu theo nhóm tuổi)", "Thẻ vai: cán bộ xã, nông dân trẻ, người cao tuổi, cán bộ kĩ thuật, thư kí"],
  nhiemVu: [
    ["Đọc hồ sơ", "Gạch chân số liệu về lợi ích, chi phí, người dùng theo nhóm."],
    ["Lăng kính bền vững", "Trả lời: dữ liệu ai cập nhật, ai vận hành, ai trả chi phí, người dùng tiếp tục dùng được không."],
    ["Lăng kính công bằng", "Tách số liệu theo nhóm; chỉ ra nhóm có thể bị bỏ lại và lí do."],
    ["Lắng nghe", "Mỗi vai nói 1 phút về nhu cầu của nhóm mình."],
    ["Ra quyết định", "Chọn: nhân rộng ngay / có điều kiện / chưa nhân rộng. Thư kí ghi biên bản."]],
  sanPham: "Biên bản 1 trang: quyết định, một căn cứ bền vững, một căn cứ công bằng, điều kiện cần làm trước.",
  tieuChi: [["Mỗi nhận định kèm dữ kiện", 3], ["Phân tích bền vững đủ 4 điều kiện", 2], ["Chỉ ra nhóm bị bỏ lại bằng số liệu tách nhóm", 3], ["Quyết định nhất quán với căn cứ", 2]],
  luuY: "Chưa đủ thông tin thì ghi “chưa đủ căn cứ, cần hỏi…”, không tự bịa số liệu." };

P["11-3"] = { ten: "Kiểm tra quyền dữ liệu trên một ứng dụng thật", thoiGian: "35 phút", hinhThuc: "Cặp đôi",
  mucTieu: "Tìm trong cài đặt/chính sách của ứng dụng các khâu thu thập, sử dụng, lưu giữ và các quyền của chủ thể dữ liệu.",
  chuanBi: ["Một ứng dụng có AI trên điện thoại hoặc máy tính (chatbot, học ngoại ngữ, chỉnh ảnh)", "Bảng “3 khâu – 6 nhóm quyền”"],
  nhiemVu: [
    ["Ba khâu", "Tìm trong chính sách: ứng dụng thu gì, dùng để làm gì, lưu bao lâu."],
    ["Tìm nút quyền", "Tìm thao tác thực hiện các quyền: xem dữ liệu, tải dữ liệu, xoá lịch sử, tắt “dùng để cải thiện mô hình”."],
    ["Ghép tình huống", "Ghép 6 tình huống với quyền tương ứng (xem, sửa, rút đồng ý, xoá, phản đối, khiếu nại)."],
    ["Xử lí sự cố giả định", "“Lỡ tải lên ảnh thẻ học sinh”: viết 5 bước dừng – giữ bằng chứng – báo – khắc phục – rút kinh nghiệm."]],
  sanPham: "Bảng ghi đường dẫn đến từng nút quyền trong ứng dụng và kế hoạch xử lí sự cố 5 bước.",
  tieuChi: [["Xác định đúng 3 khâu dữ liệu", 2], ["Tìm được ít nhất 3 nút quyền thật", 3], ["Ghép đúng tình huống – quyền", 3], ["Kế hoạch 5 bước đúng thứ tự", 2]],
  luuY: "Không thực sự bấm xoá tài khoản; chỉ ghi lại đường dẫn. Che thông tin cá nhân khi chụp màn hình." };

P["11-4"] = { ten: "Thiết kế bản mô tả tính năng “Gia sư gợi ý từng bước”", thoiGian: "40 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Thiết kế tính năng AI học tập theo 4 bước và 5 nguyên tắc, giữ phần suy nghĩ cho người học.",
  chuanBi: ["Khảo sát nhanh 10 bạn: khâu học nào khó nhất?", "Chatbot (nếu có) để thử câu lệnh gia sư"],
  nhiemVu: [
    ["Hiểu người học", "Tổng hợp khảo sát, chọn khâu cần hỗ trợ (đặt mục tiêu, tiếp nhận, luyện tập, kiểm tra, ôn tập)."],
    ["Phân việc", "Bảng: việc AI làm – việc người học tự làm."],
    ["Thử câu lệnh", "Viết câu lệnh gia sư (không đưa đáp án, gợi ý từng bước); thử với bài cấp số cộng; ghi lại lần máy “lỡ” đưa đáp án."],
    ["Đặt nguyên tắc vào thiết kế", "Ghi cách công cụ bảo đảm N1–N5 (nút chọn mức gợi ý, bật/tắt, dữ liệu thu tối thiểu…)."],
    ["Góp ý chéo", "Nhóm bạn góp ý theo 4 tiêu chí: hữu ích, khả thi, an toàn, giữ chủ động."]],
  sanPham: "Bản mô tả tính năng 1 trang và phiếu góp ý chéo.",
  tieuChi: [["Nhu cầu có số liệu khảo sát", 2], ["Phân việc giữ phần suy nghĩ cho người học", 3], ["Có ít nhất 2 điểm người học kiểm soát", 2], ["Nêu dữ liệu thu, rủi ro, cách đo hiệu quả", 3]],
  luuY: "Bài làm, điểm số là dữ liệu cá nhân; khảo sát ẩn danh." };

P["11-5"] = { ten: "Xây trợ lí lịch ôn tập bằng prompt nâng cao", thoiGian: "40 phút", hinhThuc: "Cá nhân",
  mucTieu: "Dùng ràng buộc định dạng, chia nhỏ nhiệm vụ và kĩ thuật kiểm soát ảo giác.",
  chuanBi: ["Lịch thi và thời gian biểu cá nhân (dùng dữ liệu giả lập nếu muốn)", "Chatbot được cho phép"],
  nhiemVu: [
    ["Câu lệnh chưa tốt", "Viết “Lập lịch ôn cho mình”, chạy thử, ghi nhận lỗi."],
    ["Chia nhỏ", "Viết 4 câu lệnh nhỏ: liệt kê môn – xếp vào thời gian biểu (tối đa 2 môn/tối) – trình bày bảng – tự kiểm tra."],
    ["Ràng buộc đầu ra", "Yêu cầu bảng Thứ | Giờ (hh:mm) | Môn, tối đa 7 dòng, thiếu ghi “chưa rõ”; cho 1 ví dụ mẫu."],
    ["Kiểm tra", "Tự rà: trùng giờ, quá 2 môn, giờ không có thật. Ghi lỗi tìm được."],
    ["Phân loại công nghệ", "Nếu trợ lí có nhắc bằng giọng nói, bật đèn bàn tự động: ghi công nghệ AI tương ứng (chatbot, NLP, cảm biến…)."]],
  sanPham: "Chuỗi câu lệnh trước/sau, bảng lịch ôn cuối cùng đã tự kiểm tra, ghi chú công nghệ.",
  tieuChi: [["Câu lệnh chia nhỏ hợp lí", 3], ["Ràng buộc định dạng rõ, có ví dụ mẫu", 3], ["Tự phát hiện và sửa lỗi đầu ra", 3], ["Nhận diện đúng công nghệ", 1]],
  luuY: "Không đưa tên trường, lớp thật vào câu lệnh." };

P["11-6"] = { ten: "Phân lớp và phân cụm bằng tay với thẻ dữ liệu", thoiGian: "35 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Trải nghiệm cách phân lớp (có nhãn) và phân cụm (chưa nhãn), liên hệ mạng nơ-ron.",
  chuanBi: ["20 thẻ “bạn học sinh” giả lập (giờ đọc sách, giờ thể thao, giờ chơi nhạc mỗi tuần)", "Giấy kẻ ô để vẽ điểm"],
  nhiemVu: [
    ["Phân cụm", "Vẽ 20 thẻ lên mặt phẳng (2 đặc trưng). Tự gom thành 3 cụm, đặt tên cụm (gợi ý CLB)."],
    ["Phân lớp", "Giáo viên phát 10 thẻ có nhãn CLB. Dùng cách “hàng xóm gần nhất” (KNN, k = 3) để gán nhãn cho 5 thẻ mới."],
    ["So sánh", "Ghi khác biệt: có nhãn hay chưa, ai đặt tên nhóm."],
    ["Mạng nơ-ron", "Chọn 3 ứng dụng (mở khoá khuôn mặt, dịch máy, gợi ý video): ghi đầu vào – lớp ẩn – đầu ra."],
    ["Kiểm soát", "Viết 1 tình huống phân loại sai ảnh hưởng tới người và người kiểm chứng."]],
  sanPham: "Hình vẽ cụm, bảng gán nhãn KNN, bảng 3 ứng dụng mạng nơ-ron, tình huống kiểm soát.",
  tieuChi: [["Phân cụm hợp lí, giải thích được", 2], ["Áp dụng KNN đúng", 3], ["Phân biệt rõ phân lớp – phân cụm", 3], ["Tình huống kiểm soát phù hợp", 2]],
  luuY: "Có thể làm lại trên bảng tính để vẽ biểu đồ điểm nếu có máy." };

P["11-7"] = { ten: "Thiết kế tổng thể hệ thống AI cho một nhu cầu ở trường", thoiGian: "45 phút", hinhThuc: "Nhóm 4–5",
  mucTieu: "Đi đủ bốn bước thiết kế và vẽ vòng khép kín có điểm kiểm soát con người.",
  chuanBi: ["Chọn 1 đề: phòng tập thể thao, lịch ôn cá nhân hoá, thư viện, phân loại rác căng tin, tưới cây", "Giấy A3, bút màu"],
  nhiemVu: [
    ["Mục tiêu", "Vấn đề, người dùng, tiêu chí thành công đo được."],
    ["Dữ liệu và thành phần", "Dữ liệu cần có (dữ liệu nào KHÔNG cần thu), mô hình, đầu ra, phản hồi."],
    ["Vận hành", "Chu kì chạy (sáng/ngày/tuần), ai làm gì, khi nào cập nhật."],
    ["Vẽ và kiểm tra", "Vẽ vòng khép kín. Trả lời 3 câu: dữ liệu đủ chưa, đầu ra đúng dạng chưa, có điểm kiểm soát chưa."]],
  sanPham: "Sơ đồ A3 vòng khép kín và bảng thiết kế 4 bước.",
  tieuChi: [["Mục tiêu và tiêu chí đo được", 2], ["Dữ liệu phục vụ mục tiêu, có phần “không thu”", 3], ["Quy trình vận hành rõ vai trò", 2], ["Vòng khép kín có phản hồi và điểm kiểm soát", 3]],
  luuY: "Dữ liệu cá nhân (điểm, khuôn mặt) phải ghi cách xin phép và ai được xem." };

P["11-8"] = { ten: "Diễn tập sự cố trên sơ đồ luồng vận hành", thoiGian: "35 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Vẽ sơ đồ luồng 4 thành phần, mô phỏng lỗi lan theo chuỗi và xử lí dữ liệu lạ.",
  chuanBi: ["Đề: thùng rác thông minh / điểm danh khuôn mặt / trợ lí gợi ý tài liệu", "4 thẻ thành phần, thẻ “sự cố”"],
  nhiemVu: [
    ["Vẽ luồng", "Dữ liệu từ đâu → mô hình xử lí gì → đầu ra tới ai → ai kiểm soát → phản hồi quay về."],
    ["Thả sự cố", "Giáo viên rút thẻ sự cố (camera bụi, ánh sáng yếu, dữ liệu lạ…). Nhóm vẽ đường lỗi lan qua từng mắt xích."],
    ["Dữ liệu lạ", "Thiết kế đầu ra “cần người kiểm tra” và cách bổ sung dữ liệu mới."],
    ["Phòng ngừa", "Lập lịch kiểm tra định kì và kênh báo lỗi (ai báo, báo cho ai)."]],
  sanPham: "Sơ đồ luồng có đường lỗi màu đỏ, phương án phòng ngừa và xử lí dữ liệu lạ.",
  tieuChi: [["Sơ đồ đủ 4 thành phần, mũi tên đúng hướng", 3], ["Mô tả lỗi lan đúng qua các mắt xích", 3], ["Xử lí dữ liệu lạ an toàn", 2], ["Kênh báo lỗi, bảo vệ dữ liệu cá nhân", 2]],
  luuY: "Có thể dùng chính sơ đồ thiết kế ở Bài 7." };

P["11-T1"] = { ten: "Dự án nhỏ: Bộ “Bỏ túi an toàn AI” cho học sinh", thoiGian: "2 tiết", hinhThuc: "Nhóm 4–5",
  mucTieu: "Vận dụng Bài 1–3: quy trình kiểm soát theo mức hậu quả, AI công bằng – bền vững, quyền dữ liệu và xử lí sự cố.",
  chuanBi: ["Khảo sát ẩn danh 15 bạn: dùng AI vào việc gì, đã bao giờ dán thông tin cá nhân vào AI chưa", "Giấy A4 gấp tờ rơi hoặc slide"],
  nhiemVu: [
    ["Khảo sát", "Tổng hợp số liệu; tách theo nhóm (lớp, có/không có máy riêng) để xem ai dễ bị bỏ lại."],
    ["Quy trình bỏ túi", "Rút gọn quy trình 6 bước thành 1 thẻ, kèm ví dụ 3 mức hậu quả."],
    ["Quyền dữ liệu", "Thẻ “6 quyền của em” và đường dẫn thật đến nút xoá lịch sử/tắt huấn luyện ở 1 ứng dụng phổ biến."],
    ["Khi gặp sự cố", "Thẻ 5 bước xử lí, ghi kênh báo của trường."],
    ["Thử nghiệm", "Phát thử cho 5 bạn lớp khác, thu góp ý, sửa 1 lần."]],
  sanPham: "Tờ rơi/bộ thẻ 3 mặt + báo cáo ngắn số liệu khảo sát và góp ý sau thử nghiệm.",
  tieuChi: [["Số liệu khảo sát, có tách nhóm", 2], ["Nội dung quy trình và mức hậu quả chính xác", 3], ["Quyền dữ liệu, xử lí sự cố đúng và làm theo được", 3], ["Có thử nghiệm và cải tiến", 2]],
  luuY: "Dùng sau Bài 3, kết hợp bài trắc nghiệm tổng hợp đợt 1." };

P["11-T2"] = { ten: "Dự án cuối chuyên đề: Hệ thống AI hỗ trợ học tập của lớp", thoiGian: "3 tiết", hinhThuc: "Nhóm 4–5",
  mucTieu: "Vận dụng cả 8 bài: thiết kế tính năng học tập, prompt nâng cao, chọn kĩ thuật AI, thiết kế tổng thể và vận hành.",
  chuanBi: ["Máy tính có chatbot/Teachable Machine (nếu có)", "Dữ liệu giả lập kết quả học tập của 20 học sinh"],
  nhiemVu: [
    ["Nhu cầu và mục tiêu", "Từ khảo sát, chọn khâu học cần hỗ trợ; viết mục tiêu, tiêu chí thành công."],
    ["Chọn kĩ thuật", "Ghi phần nào dùng phân cụm (gom nhóm học), phân lớp, chatbot; giải thích."],
    ["Xây nguyên mẫu", "Viết bộ câu lệnh gia sư (ràng buộc, chia nhỏ) hoặc phân cụm dữ liệu giả lập bằng bảng tính; thử 5 trường hợp."],
    ["Sơ đồ vận hành", "Vẽ luồng dữ liệu – mô hình – đầu ra – phản hồi; đánh dấu 4 điểm giữ tay lái và đường xử lí dữ liệu lạ."],
    ["Công bằng, dữ liệu", "Kiểm tra nhóm nào có thể bị bỏ lại; ghi dữ liệu thu tối thiểu, ai được xem, lưu bao lâu."]],
  sanPham: "Bản thiết kế 2 trang + nguyên mẫu chạy thử + poster sơ đồ vận hành, trình bày 5 phút.",
  tieuChi: [["Nhu cầu thật, mục tiêu đo được", 2], ["Chọn kĩ thuật AI đúng, có lí do", 2], ["Nguyên mẫu giữ phần suy nghĩ cho người học", 2], ["Sơ đồ vận hành khép kín, có kiểm soát", 2], ["Công bằng và quyền dữ liệu", 2]],
  luuY: "Dùng sau Bài 8, kết hợp bài trắc nghiệm tổng hợp cuối chuyên đề." };
})();
