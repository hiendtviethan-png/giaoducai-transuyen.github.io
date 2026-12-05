/* MÔ TẢ PHẦN MỀM VÀ CÔNG CỤ
   - PHAN_MEM: phần mềm cài/chạy trên máy Windows. Trường "file" là tên gói .zip trong thư mục cong-cu/phan-mem.
     Muốn thêm phần mềm mới: chép gói .zip vào cong-cu/phan-mem, chạy CAP-NHAT-DANH-MUC.bat,
     rồi (nếu muốn có mô tả đẹp) chép một khối { ... } bên dưới và sửa nội dung.
     Trường "huongDan" (không bắt buộc): file Word hướng dẫn đặt trong cong-cu/huong-dan, hiện thành nút “Hướng dẫn (Word)”.
   - CONG_CU_WEB: công cụ chạy ngay trong trình duyệt (trang hop-cong-cu.html). */
window.PHAN_MEM = [
  {
    file: 'ChiaSeNopBaiLAN.zip',
    ten: 'Chia sẻ – nộp bài qua mạng LAN',
    moTa: 'Biến máy giáo viên (máy bàn hoặc laptop) thành máy chủ giao bài, nộp bài trong phòng máy (mạng ngang hàng, không cần Internet). Bản 3: máy giáo viên có “đèn hiệu” tự giới thiệu trong mạng LAN theo tên phòng; máy học sinh chỉ cần cài gói công cụ là thấy danh sách máy giáo viên, chọn đúng máy chủ chỉ định và gõ mã kết nối giáo viên chiếu (ví dụ K7M4-Q9PX) – không phải chép cấu hình bằng USB. Máy giáo viên: chia sẻ thư mục, tự tạo tài khoản nộp bài, mở tường lửa, đặt IP; mỗi buổi tạo “phiên nộp bài”, khoá/mở nhận bài, xem bài; laptop có “Vào phòng máy”, “Rời phòng máy”. Máy học sinh: biểu tượng NỘP BÀI (kéo thả file là nộp), NHẬN BÀI. “Chẩn đoán và sửa lỗi” trên cả hai phía. Nộp kín: học sinh không xem được bài của bạn.',
    yeuCau: 'Windows 11, 10, 8.1, 7 SP1 · không cần cài thêm · quyền Administrator trên máy giáo viên (tự xin) và khi đổi IP, sửa lỗi máy học sinh',
    cachChay: ['Máy giáo viên: giải nén gói, nhấp đúp MAY-CHU-GIAO-VIEN.bat → 1. Thiết lập lần đầu (thư mục, tên phòng, cách đặt IP). Công cụ bật đèn hiệu và hiện MÃ KẾT NỐI (xem lại: menu K).', 'Máy học sinh: chép gói công cụ (gói tải ở đây dùng chung mọi phòng), nhấp đúp MAY-HOC-SINH.bat → 1 → nhập số máy → chọn tên phòng trong danh sách → gõ mã kết nối. Trên màn hình có biểu tượng NỘP BÀI, NHẬN BÀI.', 'Muốn học sinh không phải chọn, không gõ mã: chép thư mục công cụ trên máy giáo viên (đã thiết lập) sang máy học sinh – gói chỉ định. Cài hàng loạt: MAY-HOC-SINH.bat -Lenh ThietLap -SoMay 7 -MayChu "Phong Tin 1" -MaKetNoi K7M4-Q9PX.', 'Mỗi buổi: (laptop) 9. Vào phòng máy → 2. Tạo phiên nộp bài mới → hết giờ 3. Khoá nộp bài → 5. Xem bài đã nộp → (laptop) R. Rời phòng máy.', 'Máy nào không vào được: máy giáo viên chọn 8, máy học sinh đó chạy MAY-HOC-SINH.bat → 2. Chẩn đoán và sửa lỗi. Đổi mã kết nối: menu D, máy học sinh chạy mục 2 và gõ mã mới.'],
    luuY: 'Đọc file Word hướng dẫn (nút “Hướng dẫn (Word)”, có cả trong gói): nguyên nhân, cách công cụ giải quyết, hướng dẫn từng bước, bảng mã lỗi. Đèn hiệu không phát mật khẩu, chỉ hoạt động trong mạng LAN (UDP 45454). Phòng có modem/router: chọn kiểu IP 2 để vẫn vào Internet. Không chia sẻ mã kết nối, gói chỉ định ra ngoài phòng máy.',
    huongDan: 'cong-cu/huong-dan/Giai-phap-va-Huong-dan-Chia-se-nop-bai-LAN.docx',
    nhan: ['Windows 7 → 11', 'BAT + PowerShell', 'Mạng LAN', 'Tự nhận máy chủ', 'Tự sửa lỗi']
  },
  {
    file: 'QuanLyPhongMay.zip',
    link: 'https://drive.google.com/file/d/1cmeToBidGoUwgvc7OfaJWWpbChI6jOLI/view?usp=drive_link',
    ten: 'Quản lý phòng máy: trình chiếu · gửi tệp · thu bài',
    moTa: 'Điều khiển lớp học trong phòng máy theo kiểu NetOp School, gồm 2 chương trình GiaoVien.exe và HocSinh.exe, tự tìm thấy nhau trong mạng dây hoặc Wi-Fi, không cần gõ địa chỉ IP. Giáo viên: trình chiếu màn hình của mình lên toàn màn hình mọi máy học sinh (có đánh dấu con trỏ chuột); gửi tệp tới cả lớp (vào thư mục BAI-NHAN trên Desktop học sinh); nhận bài nộp, tự xếp theo ngày và họ tên (thư mục BAI-NOP); xem thu nhỏ màn hình từng máy; khoá màn hình, bàn phím học sinh bằng một nút. Dùng được laptop của giáo viên qua Wi-Fi; chất lượng trình chiếu tự điều chỉnh theo tốc độ mạng. Giao diện tiếng Việt, hiện đại, thông báo nhẹ nhàng ở góc màn hình. Phiên bản 1.1 · Tổ IT – Trường THPT Trần Suyền.',
    yeuCau: 'Windows 10/11 · không cần cài Python hay thư viện · máy giáo viên và máy học sinh cùng một mạng (dây hoặc Wi-Fi) · quyền Administrator trên máy giáo viên khi cài (để mở tường lửa)',
    cachChay: ['Giải nén gói .zip ra một thư mục, chép sang USB hoặc thư mục chia sẻ.', 'Máy giáo viên (máy bàn hoặc laptop): nhấp đúp CAI-DAT-MAY-GIAO-VIEN.bat → chọn Yes. Trên Desktop có biểu tượng “Phong may - Giao vien”.', 'Mỗi máy học sinh: nhấp đúp CAI-DAT-MAY-HOC-SINH.bat. Phần mềm Học sinh tự chạy mỗi khi bật máy và tự kết nối với máy giáo viên.', 'Vào giờ dạy: mở Phong may - Giao vien → các máy học sinh hiện thành từng thẻ → dùng 4 nút bên trái: Trình chiếu màn hình, Gửi tệp cho học sinh, Khoá màn hình, Thư mục bài nộp. Bật công tắc “Xem màn hình học sinh” để xem thu nhỏ.', 'Học sinh: nhập họ tên → Lưu → bấm “Nộp bài cho giáo viên” và chọn tệp; tệp giáo viên gửi nằm ở nút “Tệp giáo viên đã gửi”.'],
    luuY: 'Mật khẩu giáo viên mặc định trên máy học sinh (để thoát phần mềm, vào Cài đặt) là gv123: nên đổi ngay bằng nút bánh răng. Không chặn được Ctrl+Alt+Del. Máy có Deep Freeze phải mở băng trước khi cài. Dùng laptop qua Wi-Fi: laptop phải vào Wi-Fi của chính mạng phòng máy, Wi-Fi không bật chế độ cách ly thiết bị. Windows có thể báo “Windows protected your PC” vì phần mềm chưa có chữ kí số: bấm More info → Run anyway. Hướng dẫn chi tiết: nút “Hướng dẫn (Word)” (có cả trong gói).',
    huongDan: 'cong-cu/huong-dan/Huong-dan-Quan-ly-phong-may.docx',
    nhan: ['Windows 10/11', 'Chạy ngay .exe', 'Mạng LAN / Wi-Fi', 'Trình chiếu', 'Thu bài', 'Khoá màn hình']
  },
  {
    file: 'BoCongCuPDF.zip',
    ten: 'Bộ công cụ PDF: Chuyển đổi · Ghép · Chỉnh sửa',
    moTa: 'Một cửa sổ 3 thẻ làm mọi việc thường gặp với PDF, chạy ngay trên máy, không tải lên mạng, không giới hạn trang và số file. Chuyển đổi: PDF → Word, Word/PowerPoint/Excel → PDF, PDF ↔ ảnh. Ghép: nhiều PDF và ảnh thành một file, có mục lục. Chỉnh sửa: tách, trích, xoá, xoay trang; nén giảm dung lượng; đóng dấu chữ; đánh số trang; đặt, gỡ mật khẩu.',
    yeuCau: 'Windows 10/11 · Python 3 (tick “Add python.exe to PATH”) · lần đầu cần mạng để tự cài thư viện · Office cho chức năng Office → PDF',
    cachChay: ['Giải nén gói .zip ra một thư mục, ví dụ D:\\BoCongCuPDF.', 'Nhấp đúp ChayBoCongCuPDF.bat (lần đầu tự cài thư viện PDF; hỏi có cài thêm phần PDF → Word không).', 'Chọn thẻ Chuyển đổi, Ghép hoặc Chỉnh sửa; bấm Thêm file… hoặc Thêm thư mục…', 'Chọn việc cần làm, bấm nút thực hiện; kết quả là file mới cạnh file gốc.'],
    luuY: 'File gốc không bị sửa, không bị ghi đè. Đặt mật khẩu thì nhớ ghi lại: quên là không mở được file. Hướng dẫn chi tiết từng thẻ, kèm hình: nút “Hướng dẫn (Word)” (có cả trong gói).',
    huongDan: 'cong-cu/huong-dan/Huong-dan-Bo-cong-cu-PDF.docx',
    nhan: ['Windows', 'Python', 'Không giới hạn', 'Chạy trên máy']
  },  {
    file: 'ChuyenSangPDF.zip',
    ten: 'Chuyển sang PDF hàng loạt',
    moTa: 'Chuyển cả thư mục file Word, PowerPoint, Excel sang PDF trong một lần, giữ nguyên cấu trúc thư mục con. Dùng khi nộp KHBD, gửi đề, phiếu học tập, in ấn, lưu hồ sơ cuối kì. Chạy lại chỉ chuyển file mới hoặc vừa sửa; file có mật khẩu được bỏ qua và ghi nhật ký.',
    yeuCau: 'Windows 10/11 · Microsoft Office (Word, PowerPoint, Excel) · không cần cài thêm',
    cachChay: ['Giải nén gói .zip ra một thư mục, ví dụ D:\\ChuyenSangPDF.', 'Nhấp đúp ChuyenSangPDF.bat rồi chọn thư mục cần chuyển; hoặc kéo thả thư mục, file vào ChuyenSangPDF.bat.', 'Bấm Enter để dùng lựa chọn mặc định: gồm thư mục con, lưu vào thư mục “PDF” mới, bỏ qua file đã có PDF.', 'Xong, chọn C để mở thư mục chứa PDF.'],
    luuY: 'File gốc chỉ được mở để đọc, không bị sửa. Đóng các file đang mở trong Office trước khi chạy. Hướng dẫn chi tiết, kèm hình: nút “Hướng dẫn (Word)” (có cả trong gói).',
    huongDan: 'cong-cu/huong-dan/Huong-dan-Chuyen-sang-PDF-hang-loat.docx',
    nhan: ['Windows', 'BAT + PowerShell', 'Cần Microsoft Office']
  },  {
    file: 'KiemTraLaptop.zip',
    ten: 'Kiểm tra laptop cũ',
    moTa: 'Kiểm tra nhanh một chiếc laptop Windows trước khi mua lại hoặc trước khi giao cho học sinh: thông tin máy, số serial, pin, ổ cứng, RAM, nhật ký lỗi; có thể quét virus nhanh bằng Windows Defender. Kết quả xuất thành báo cáo HTML trên Desktop.',
    yeuCau: 'Windows 10/11 · PowerShell có sẵn · quyền Administrator (tự xin khi chạy)',
    cachChay: ['Giải nén gói .zip ra một thư mục.', 'Nhấp đúp ChayKiemTra.bat, đồng ý cấp quyền Administrator.', 'Chọn 1 (kiểm tra nhanh, 1–2 phút) hoặc 2 (kèm quét virus, thêm 5–15 phút).', 'Mở BaoCao.html trong thư mục KetQua_KiemTraLaptop trên Desktop.'],
    luuY: 'Chỉ đọc thông tin, không thay đổi cài đặt máy. Cách đọc báo cáo, 9 nhóm kiểm tra, test màn hình, bàn phím, loa, webcam và 14 việc tự kiểm tra bằng tay: nút “Hướng dẫn (Word)” (có cả trong gói).',
    huongDan: 'cong-cu/huong-dan/Huong-dan-Kiem-tra-laptop-cu.docx',
    nhan: ['Windows', 'PowerShell', 'Không cần cài đặt']
  },
  {
    file: 'DonDepMay.zip',
    ten: 'Dọn dẹp máy',
    moTa: 'Quét và dọn file tạm, cache trình duyệt, file trùng, file tải dở, thư mục rỗng; dọn kho Downloads theo thư mục chỉ định. File cá nhân chỉ được khuyến cáo, người dùng tự đánh dấu mới dọn; có Khu cách ly để khôi phục.',
    yeuCau: 'Windows 10/11 · Python 3 (tick “Add python.exe to PATH” khi cài)',
    cachChay: ['Giải nén gói .zip ra một thư mục, ví dụ D:\\DonDepMay.', 'Nhấp đúp ChayChuongTrinh.bat (lần đầu tự cài thư viện send2trash).', 'Tick nhóm cần quét → bấm Quét ngay → đánh dấu mục cần dọn → bấm Dọn.', 'Lỡ tay: khôi phục từ Thùng rác hoặc nút Khôi phục (Khu cách ly).'],
    luuY: 'Muốn dọn cả C:\\Windows\\Temp thì chạy ChayVoiQuyenAdmin.bat. Hướng dẫn chi tiết kèm hình (mức khuyến cáo, thư mục chỉ định, khôi phục, 8 lớp bảo vệ): nút “Hướng dẫn (Word)” (có cả trong gói).',
    huongDan: 'cong-cu/huong-dan/Huong-dan-Don-dep-may.docx',
    nhan: ['Windows', 'Python', 'Có khôi phục']
  }
];

window.CONG_CU_WEB = [
  { id: 'dong-ho', ten: 'Đồng hồ hoạt động', moTa: 'Đếm ngược theo thời lượng từng hoạt động (10 giây, 2 phút, 5 phút…), số lớn để chiếu lên bảng, có chuông báo hết giờ.', dungO: 'Mọi bài · trò chơi “Giơ thẻ trong 10 giây”, thảo luận nhóm' },
  { id: 'goi-ten', ten: 'Gọi tên và chia nhóm', moTa: 'Dán danh sách lớp (chỉ lưu trên máy này), gọi tên ngẫu nhiên không lặp hoặc chia nhóm đều trong một lần bấm.', dungO: 'Mọi bài · chia nhóm, gọi học sinh trình bày' },
  { id: 'prompt', ten: 'Tạo câu lệnh (prompt) 5 thành phần', moTa: 'Điền mục tiêu, bối cảnh, nhiệm vụ, yêu cầu đầu ra, giới hạn; công cụ ghép thành câu lệnh hoàn chỉnh và nhắc phần còn thiếu.', dungO: 'Lớp 10 Bài 4 · Lớp 11 Bài 5' }
];
