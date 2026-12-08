/* Phiếu BÀI TẬP THỰC HÀNH – LỚP 12. Khoá "12-1"…"12-7"; "12-T1" (sau Bài 1–3), "12-T2" (cuối chuyên đề). */
(function () {
var P = window.THUC_HANH = window.THUC_HANH || {};

P["12-1"] = { ten: "Soi vòng đời AI và viết thư giải trình", thoiGian: "40 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Tìm lỗ hổng trong 8 giai đoạn vòng đời AI và viết giải trình không đổ lỗi cho máy.",
  chuanBi: ["Hồ sơ ca “Cổng Thông Minh” và nhật kí hệ thống (giáo viên phát)", "Bảng 8 giai đoạn × 4 câu hỏi"],
  nhiemVu: [
    ["Điền bảng", "Mỗi giai đoạn trả lời: ai dừng/sửa; ai chịu (chức danh); phản đối ở đâu; dừng thì làm gì."],
    ["Tìm lỗ hổng", "Tô đỏ ô bỏ trống hoặc ghi “hệ thống”. Chọn 2 lỗ hổng nghiêm trọng nhất."],
    ["Phân vai", "Ghi nhà phát triển, bên triển khai, người sử dụng, người bị ảnh hưởng trong ca này."],
    ["Thư giải trình", "Viết thư gửi phụ huynh: trung thực với nhật kí, người chịu trách nhiệm, kênh và hạn đề nghị xem lại, lời lẽ tôn trọng."],
    ["Chấm chéo", "Đổi thư với nhóm khác, chấm theo 4 tiêu chí: Có · Chưa · Không rõ."]],
  sanPham: "Bảng vòng đời có đánh dấu lỗ hổng và thư giải trình 1 trang.",
  tieuChi: [["Bảng 8 giai đoạn đầy đủ, chức danh cụ thể", 3], ["Chỉ đúng lỗ hổng và cách vá", 2], ["Thư trung thực, có kênh và hạn xem lại", 3], ["Lời lẽ tôn trọng, không gắn nhãn", 2]],
  luuY: "Dùng tên giả lập; không nhắc tên học sinh thật." };

P["12-2"] = { ten: "Rà soát đạo đức một sản phẩm AI và viết bộ khuyến nghị của lớp", thoiGian: "40 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Áp dụng 6 nguyên tắc làm ra AI và 4 ý trách nhiệm khi dùng AI; thực hành kiểm chứng trước khi chia sẻ.",
  chuanBi: ["Hồ sơ “Chấm Nhanh” hoặc một ứng dụng AI nhóm tự chọn", "2 ảnh lan truyền (1 thật, 1 do AI tạo) do giáo viên chuẩn bị"],
  nhiemVu: [
    ["Rà soát 6 nguyên tắc", "Mỗi nguyên tắc tìm 1 ví dụ hoặc phản ví dụ trong hồ sơ; ghi thông tin còn thiếu."],
    ["Kết luận", "Có nên dùng sản phẩm cho bài kiểm tra không? Cần thêm gì?"],
    ["Kiểm chứng ảnh", "Đi 4 bước: nguồn gốc, nguồn chính thống, ảnh gốc, chi tiết bất thường; kết luận theo 3 mức."],
    ["Bộ khuyến nghị", "Viết 3 khuyến nghị cho lớp: hành động cụ thể, tối đa 20 chữ, có cách kiểm tra."]],
  sanPham: "Phiếu rà soát 6 nguyên tắc, phiếu kiểm chứng ảnh, 3 khuyến nghị đưa vào “Bộ khuyến nghị của lớp”.",
  tieuChi: [["Rà soát đúng nguyên tắc, có dẫn chứng", 3], ["Kết luận thận trọng, nêu thông tin cần thêm", 2], ["Kiểm chứng ảnh đủ 4 bước", 2], ["Khuyến nghị cụ thể, ngắn, kiểm tra được", 3]],
  luuY: "Hỏi chatbot “ảnh này có phải AI tạo?” không được dùng làm bằng chứng duy nhất." };

P["12-3"] = { ten: "Lập ma trận rủi ro và góp ý quy định dùng AI của trường", thoiGian: "45 phút", hinhThuc: "Nhóm 4–5",
  mucTieu: "Chấm điểm rủi ro, phân trách nhiệm theo các bên và góp ý chính sách có căn cứ.",
  chuanBi: ["Bản quy định dùng AI của trường (hoặc bản mẫu giáo viên cung cấp)", "Bảng ma trận 3 × 3"],
  nhiemVu: [
    ["Liệt kê", "Ghi 6 việc dùng AI ở trường (trợ lí trả lời phụ huynh, phụ đề video, chấm bài, lưu lịch sử mượn sách…)."],
    ["Chấm điểm", "Khả năng × Hậu quả; xếp mức thấp/trung bình/cao; đánh dấu việc bị pháp luật cấm."],
    ["Giảm rủi ro", "Với 2 việc mức cao, đề xuất biện pháp đưa về mức thấp hơn; chấm lại."],
    ["Phân trách nhiệm", "Ghi việc của người phát triển, bên triển khai, người dùng, người hỗ trợ."],
    ["Góp ý", "Viết 2 góp ý theo khung: điều khoản – vấn đề, mức rủi ro – đề xuất sửa – căn cứ."]],
  sanPham: "Ma trận rủi ro trước/sau biện pháp và thư góp ý gửi ban cán sự/GVCN.",
  tieuChi: [["Chấm điểm đúng công thức, có lí do", 3], ["Biện pháp làm giảm rủi ro thật sự", 2], ["Phân trách nhiệm đúng vai", 2], ["Góp ý đủ khung, có căn cứ", 3]],
  luuY: "Thư góp ý có khai báo phần nào dùng AI hỗ trợ." };

P["12-4"] = { ten: "Phân tích người dùng và chọn ý tưởng bằng ma trận trọng số", thoiGian: "45 phút", hinhThuc: "Nhóm 4",
  mucTieu: "Bắt đầu từ công việc và người dùng thật; chọn ý tưởng có căn cứ, thử độ vững bằng đổi trọng số.",
  chuanBi: ["Đơn đặt hàng: HTX Vạn Phúc (đạo ôn) hoặc một nhu cầu ở địa phương em", "Bảng tính hoặc giấy kẻ ma trận"],
  nhiemVu: [
    ["Người dùng thật", "Lập 3 chân dung người dùng (tuổi, thiết bị, khó khăn) và các ràng buộc (tiền, mạng, người bảo trì)."],
    ["Tiêu chí thành công", "Viết 1 tiêu chí đo được."],
    ["Ba ý tưởng", "Mô tả mỗi ý tưởng bằng 6 dòng: người dùng, đầu vào, chức năng AI, đầu ra, cách nhận kết quả, điểm con người kiểm soát."],
    ["Ma trận", "Chấm Hữu ích ×3, Khả thi ×2, An toàn ×2, Công bằng ×1 (thang 0–3). An toàn = 0 thì loại."],
    ["Đổi trọng số", "Tăng Công bằng lên ×3, tính lại; viết bản đề xuất: 3 lí do, 1 điểm yếu và cách bù, ý tưởng để sau."]],
  sanPham: "Bảng tính ma trận 2 phương án trọng số và bản đề xuất 1 trang.",
  tieuChi: [["Chân dung người dùng, ràng buộc cụ thể", 2], ["Mô tả 6 dòng đầy đủ", 2], ["Ma trận đúng cách tính, áp điều kiện loại", 3], ["Đề xuất có lí do gắn tiêu chí, có cách bù điểm yếu", 3]],
  luuY: "Ghi rõ: nhóm đề xuất, người đặt hàng quyết định." };

P["12-5"] = { ten: "Huấn luyện và đánh giá mô hình bằng dữ liệu chưa học", thoiGian: "2 tiết", hinhThuc: "Nhóm 3–4",
  mucTieu: "Dùng Teachable Machine (hoặc công cụ tương tự) và đánh giá đúng cách: tách dữ liệu kiểm thử, đếm bỏ sót và báo nhầm.",
  chuanBi: ["Máy tính có webcam, Teachable Machine", "Khoảng 80 ảnh lá (khoẻ/bệnh) hoặc đồ vật thay thế; chia trước 20 ảnh kiểm thử"],
  nhiemVu: [
    ["Chọn công cụ", "Trả lời: loại dữ liệu, cần viết mã, cần mạng, cần tài khoản, mô hình chạy ở đâu."],
    ["Kế hoạch đánh giá", "Viết 6 dòng: công cụ – tiêu chí – dữ liệu kiểm thử – ngưỡng (do “người đặt hàng” đặt) – người thực hiện – bảng kết quả."],
    ["Huấn luyện", "Chỉ dùng 60 ảnh huấn luyện; KHÔNG dùng 20 ảnh kiểm thử."],
    ["Kiểm thử", "Chạy 20 ảnh chưa học, điền bảng: ảnh · nhãn thật · kết luận · đúng/sai. Đếm bỏ sót, báo nhầm."],
    ["So sánh và kết luận", "Thử lại bằng ảnh đã học để thấy kết quả “đẹp hơn thật”. Kết luận: dùng · sửa · không dùng."]],
  sanPham: "Kế hoạch đánh giá 6 dòng, bảng kết quả 20 ảnh, kết luận có lập luận theo ngưỡng.",
  tieuChi: [["Chọn công cụ theo điều kiện thật", 2], ["Tách dữ liệu kiểm thử đúng", 3], ["Bảng kết quả trung thực, đếm đúng 2 loại sai", 3], ["Kết luận theo ngưỡng và hậu quả", 2]],
  luuY: "Mô hình xuất ra chạy được ngoại tuyến – phù hợp nơi không có mạng." };

P["12-6"] = { ten: "Chọn phương án vận hành bằng ma trận 6 tiêu chí", thoiGian: "40 phút", hinhThuc: "Nhóm 4",
  mucTieu: "So sánh các phương án cùng một mô hình theo tiêu chí có minh chứng, kèm điều kiện và dự phòng.",
  chuanBi: ["Mô hình/ý tưởng của nhóm ở Bài 4–5", "Bảng ma trận 6 tiêu chí (thang 0–2)"],
  nhiemVu: [
    ["Ba phương án", "Mô tả 3 cách vận hành (trên điện thoại, máy tại trạm, máy chủ…), trả lời 5 câu hỏi: người dùng, mạng, tài khoản, thiết bị, ai bảo trì."],
    ["Chấm điểm", "Chấm 6 tiêu chí với trọng số; mỗi điểm kèm minh chứng; điểm 0 ở công nghệ thì loại."],
    ["Đổi trọng số", "Rủi ro ×2: tính lại, nhận xét độ vững."],
    ["Giải trình", "Ba lí do gắn tiêu chí, nhược điểm của phương án chọn, điều kiện cần có, phương án dự phòng."]],
  sanPham: "Ma trận có minh chứng và bản giải trình gửi “HTX”.",
  tieuChi: [["Trả lời đủ 5 câu hỏi cho mỗi phương án", 2], ["Chấm điểm có minh chứng, áp điều kiện loại", 3], ["Thử đổi trọng số, nhận xét đúng", 2], ["Giải trình đủ lí do, nhược điểm, điều kiện, dự phòng", 3]],
  luuY: "Không dùng lí do “nổi tiếng”, “dễ dùng” làm minh chứng." };

P["12-7"] = { ten: "Diễn tập đội phát triển: phân vai RACI và xử lí sự cố nghiệm thu", thoiGian: "45 phút", hinhThuc: "Nhóm 5, đóng vai",
  mucTieu: "Phân vai rõ ràng, vận hành luồng bàn giao và cùng xử lí sự cố không đổ lỗi.",
  chuanBi: ["Thẻ 5 vai: quản lí sản phẩm, kĩ sư dữ liệu, lập trình viên, kĩ sư kiểm thử, chuyên gia lĩnh vực", "Ca mẫu: trợ lí giải đáp nội quy trường"],
  nhiemVu: [
    ["Nhận vai", "Mỗi bạn viết sản phẩm bàn giao của vai mình."],
    ["RACI", "Lập ma trận RACI cho 5 việc (thu thập nội quy, huấn luyện, làm giao diện, kiểm thử, cho dùng). Mỗi việc đúng 1 chữ A."],
    ["Kiểm thử độc lập", "Kĩ sư kiểm thử đặt 10 câu hỏi mới (không lấy từ dữ liệu huấn luyện) cho trợ lí (chatbot giả lập hoặc nhóm bạn đóng vai)."],
    ["Sự cố", "Giáo viên đưa sự cố (trả lời theo nội quy cũ). Lần theo luồng, phân công sửa, người A quyết định cho dùng lại."],
    ["Rút kinh nghiệm", "Mỗi vai nói 1 điều sẽ làm khác ở dự án sau."]],
  sanPham: "Ma trận RACI, biên bản kiểm thử 10 câu, biên bản xử lí sự cố.",
  tieuChi: [["Sản phẩm bàn giao từng vai rõ ràng", 2], ["RACI đúng, mỗi việc một A", 3], ["Kiểm thử độc lập trên câu hỏi mới", 2], ["Xử lí sự cố theo luồng, không đổ lỗi", 3]],
  luuY: "Có thể ghép với sản phẩm của Bài 5–6 để thành dự án hoàn chỉnh." };

P["12-T1"] = { ten: "Dự án nhỏ: Hồ sơ đánh giá trách nhiệm một hệ thống AI ở trường", thoiGian: "2 tiết", hinhThuc: "Nhóm 4–5",
  mucTieu: "Vận dụng Bài 1–3: vòng đời và giải trình, nguyên tắc đạo đức, ma trận rủi ro và trách nhiệm các bên.",
  chuanBi: ["Chọn 1 hệ thống (thật hoặc giả định): trợ lí tuyển sinh, camera thư viện, ứng dụng chấm bài…", "Mẫu hồ sơ 3 phần"],
  nhiemVu: [
    ["Vòng đời", "Điền 8 giai đoạn × 4 câu hỏi; chỉ ra 2 lỗ hổng."],
    ["Đạo đức", "Rà 6 nguyên tắc, mỗi nguyên tắc 1 ví dụ/phản ví dụ."],
    ["Rủi ro", "Chấm 4 rủi ro bằng ma trận, đề xuất giảm rủi ro cho rủi ro cao nhất."],
    ["Trách nhiệm", "Phân việc cho các bên; viết thư giải trình mẫu nếu sự cố xảy ra."],
    ["Phản biện", "Trình bày 4 phút; nhóm khác đóng vai phụ huynh đặt 2 câu hỏi."]],
  sanPham: "Hồ sơ 3 trang: vòng đời – đạo đức – rủi ro và trách nhiệm; kèm thư giải trình mẫu.",
  tieuChi: [["Vòng đời đủ, lỗ hổng xác đáng", 2], ["Rà soát đạo đức có dẫn chứng", 2], ["Ma trận rủi ro đúng, biện pháp hợp lí", 3], ["Trách nhiệm và giải trình không đổ lỗi cho máy", 3]],
  luuY: "Dùng sau Bài 3, kết hợp bài trắc nghiệm tổng hợp đợt 1." };

P["12-T2"] = { ten: "Dự án cuối chuyên đề: Từ đơn đặt hàng đến sản phẩm AI có trách nhiệm", thoiGian: "4 tiết (có thể làm ở nhà)", hinhThuc: "Nhóm 5",
  mucTieu: "Vận dụng cả 7 bài: chọn ý tưởng, chọn công cụ và đánh giá, chọn phương án vận hành, hợp tác phát triển, có rủi ro và trách nhiệm rõ ràng.",
  chuanBi: ["Một đơn đặt hàng thật từ trường/địa phương (thư viện, căng tin, vườn trường, HTX…)", "Teachable Machine hoặc công cụ tương tự; mẫu hồ sơ dự án"],
  nhiemVu: [
    ["Ý tưởng", "Phân tích người dùng, 3 ý tưởng mô tả 6 dòng, ma trận trọng số, chọn 1."],
    ["Xây và đánh giá", "Chọn công cụ theo điều kiện; huấn luyện mô hình nhỏ; đánh giá bằng dữ liệu chưa học theo kế hoạch 6 dòng."],
    ["Vận hành", "So sánh 3 phương án vận hành, chọn và giải trình kèm dự phòng."],
    ["Hợp tác", "RACI của nhóm, luồng bàn giao, biên bản kiểm thử độc lập (nhóm khác kiểm thử)."],
    ["Trách nhiệm", "Ma trận rủi ro, 6 nguyên tắc, kênh đề nghị xem lại cho người dùng."]],
  sanPham: "Hồ sơ dự án (5 phần) + mô hình chạy thử + trình bày 7 phút trước “hội đồng” (giáo viên và đại diện người đặt hàng nếu có).",
  tieuChi: [["Ý tưởng xuất phát từ người dùng thật, chọn có căn cứ", 2], ["Đánh giá đúng cách, số liệu trung thực", 2], ["Phương án vận hành phù hợp điều kiện", 2], ["Phân vai, kiểm thử độc lập, xử lí lỗi", 2], ["Rủi ro, đạo đức, trách nhiệm rõ ràng", 2]],
  luuY: "Dùng sau Bài 7, kết hợp bài trắc nghiệm tổng hợp cuối chuyên đề." };
})();
