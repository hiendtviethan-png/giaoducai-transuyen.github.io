/* TRÌNH LÀM BÀI TẬP – dùng chung cho trang bai-tap.html và cho tệp HTML xuất cho học sinh.
   Toàn bộ nằm trong MỘT hàm BaiTapApp (không dùng biến bên ngoài) để trang bai-tap.html có thể
   nhúng nguyên văn hàm này vào tệp xuất (BaiTapApp.toString()) – tệp xuất chạy được không cần mạng.

   BaiTapApp(phanTuGoc, de, tuyChon)
     de = { ma:"10-1", lop:10, bai:1, ten:"Tên bài", tn:[...], ds:[...] }
       tn: [câu hỏi, ĐÁP ÁN ĐÚNG, sai 1, sai 2, sai 3, giải thích]   (đáp án đúng viết đầu, khi làm bài tự đảo)
       ds: [đoạn dẫn, [ý a, true/false, giải thích], [ý b,…], [ý c,…], [ý d,…]]
     tuyChon = { thoiGian: số phút (0 = không giới hạn), daoCau: true/false, xemDapAn: true/false,
                 choLamLai: true/false, canTen: true/false, nguon: "site" | "xuat" }
   Thang điểm 10: Phần I 20 câu × 0,35 = 7 điểm; Phần II 3 câu × tối đa 1 điểm
   (đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 – như đề thi từ năm 2025). */
function BaiTapApp(root, de, tc) {
  'use strict';
  tc = Object.assign({ thoiGian: 0, daoCau: true, xemDapAn: true, choLamLai: true, canTen: true, nguon: 'site' }, tc || {});
  var DIEM_TN = 0.35, BANG_DS = [0, 0.1, 0.25, 0.5, 1], CHU = ['A', 'B', 'C', 'D'], Y = ['a', 'b', 'c', 'd'];
  var KHOA = 'bai-tap-ai:' + de.ma + ':' + tc.nguon;
  var NHAN = de.nhan || ('Bài ' + de.bai), LOAI = de.loai || 'Bài tập sau bài học';   // đề tổng hợp: nhan = 'Tổng hợp đợt 1'
  var CSS = [
    '.bt{--b:#0A7A63;--b2:#06574A;--bl:#1D5FC4;--ok:#11845F;--okn:#E3F4EC;--sai:#C2362B;--sain:#FBE9E7;--vang:#A86A06;--vangn:#FFF4DC;',
    '--nen:#EDF5F2;--the:#fff;--the2:#E2EFEB;--chu:#0F2B29;--mo:#4D6866;--vien:#CDE0DA;--r:14px;',
    'font:400 16px/1.6 "Be Vietnam Pro","Segoe UI",system-ui,sans-serif;color:var(--chu)}',
    '.bt *{box-sizing:border-box}.bt h1,.bt h2,.bt h3{font-family:"Lexend","Segoe UI",system-ui,sans-serif;line-height:1.3;margin:0}',
    '.bt .the{background:var(--the);border:1px solid var(--vien);border-radius:var(--r);box-shadow:0 1px 2px rgba(9,40,36,.06),0 8px 24px rgba(9,40,36,.07)}',
    '.bt .dau{background:linear-gradient(120deg,#07574B,#124C9A);color:#fff;border-radius:var(--r);padding:26px 28px}',
    '.bt .dau .nho{font:600 12px/1.3 "Segoe UI",sans-serif;letter-spacing:.09em;text-transform:uppercase;opacity:.85}',
    '.bt .dau h1{font-size:clamp(22px,3vw,30px);margin:6px 0 4px}',
    '.bt .chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.16);font-size:14px;margin:10px 8px 0 0}',
    '.bt .nut{appearance:none;border:0;border-radius:12px;padding:12px 22px;font:600 16px/1.2 inherit;font-family:inherit;cursor:pointer;background:var(--b);color:#fff;transition:background .15s,transform .1s}',
    '.bt .nut:hover{background:var(--b2)}.bt .nut:active{transform:scale(.98)}.bt .nut:disabled{opacity:.5;cursor:default}',
    '.bt .nut.phu{background:var(--the2);color:var(--chu)}.bt .nut.phu:hover{background:var(--vien)}',
    '.bt .nut.xanh{background:var(--bl)}.bt .nut.xanh:hover{background:#174C9C}',
    '.bt .o{display:block;width:100%;padding:12px 14px;border:1.5px solid var(--vien);border-radius:12px;font:inherit;background:#fff;color:var(--chu)}',
    '.bt .o:focus{outline:none;border-color:var(--b);box-shadow:0 0 0 3px rgba(10,122,99,.15)}',
    '.bt .luoi2{display:grid;grid-template-columns:2fr 1fr;gap:12px}@media(max-width:600px){.bt .luoi2{grid-template-columns:1fr}}',
    '.bt label.nhan{display:block;font-weight:600;font-size:14px;margin:0 0 6px}',
    '.bt .thanh{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 18px;margin-bottom:16px}',
    '.bt .tien-do{flex:1;min-width:160px}.bt .tien-do .vach{height:8px;border-radius:99px;background:var(--the2);overflow:hidden}',
    '.bt .tien-do .vach i{display:block;height:100%;background:var(--b);border-radius:99px;transition:width .3s}',
    '.bt .tien-do small{color:var(--mo);font-size:13px}',
    '.bt .gio{font:700 20px/1 "Lexend","Segoe UI",sans-serif;font-variant-numeric:tabular-nums;padding:8px 12px;border-radius:10px;background:var(--the2)}',
    '.bt .gio.gap{background:var(--sain);color:var(--sai)}',
    '.bt .so-do{display:flex;flex-wrap:wrap;gap:6px;padding:14px 18px;margin-bottom:16px}',
    '.bt .so-do b{width:100%;font-size:13px;color:var(--mo);font-weight:600}',
    '.bt .so-do a{width:38px;height:38px;display:grid;place-items:center;border-radius:10px;border:1.5px solid var(--vien);text-decoration:none;color:var(--chu);font-weight:600;font-size:14px}',
    '.bt .so-do a.xong{background:var(--b);border-color:var(--b);color:#fff}',
    '.bt .so-do a.dung{background:var(--ok);border-color:var(--ok);color:#fff}.bt .so-do a.sai{background:var(--sai);border-color:var(--sai);color:#fff}',
    '.bt .so-do a.mot-phan{background:var(--vang);border-color:var(--vang);color:#fff}',
    '.bt .phan{font:600 13px/1.3 "Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--b);margin:26px 4px 10px}',
    '.bt .cau{padding:20px 22px;margin-bottom:14px;scroll-margin-top:90px}',
    '.bt .cau h3{font-size:17px;font-weight:600;margin-bottom:12px}.bt .cau h3 span{color:var(--b);margin-right:6px}',
    '.bt .pa{display:flex;gap:12px;align-items:flex-start;padding:11px 14px;border:1.5px solid var(--vien);border-radius:12px;margin:8px 0;cursor:pointer;transition:border-color .15s,background .15s}',
    '.bt .pa:hover{border-color:var(--b);background:#F6FBF9}.bt .pa input{position:absolute;opacity:0;pointer-events:none}',
    '.bt .pa .k{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:var(--the2);color:var(--chu)}',
    '.bt .pa.chon{border-color:var(--b);background:#EAF6F2}.bt .pa.chon .k{background:var(--b);color:#fff}',
    '.bt .pa:focus-within{box-shadow:0 0 0 3px rgba(10,122,99,.2)}',
    '.bt .pa.dung{border-color:var(--ok);background:var(--okn)}.bt .pa.dung .k{background:var(--ok);color:#fff}',
    '.bt .pa.sai{border-color:var(--sai);background:var(--sain)}.bt .pa.sai .k{background:var(--sai);color:#fff}',
    '.bt .khoa .pa{cursor:default}.bt .khoa .pa:hover{background:inherit}',
    '.bt .dan{margin:0 0 12px;color:var(--chu)}',
    '.bt table.ds{width:100%;border-collapse:separate;border-spacing:0 8px}',
    '.bt table.ds td{vertical-align:middle;padding:10px 12px;background:#F7FAF9;border-top:1.5px solid var(--vien);border-bottom:1.5px solid var(--vien)}',
    '.bt table.ds td:first-child{border-left:1.5px solid var(--vien);border-radius:12px 0 0 12px;width:34px;font-weight:700;color:var(--b)}',
    '.bt table.ds td:last-child{border-right:1.5px solid var(--vien);border-radius:0 12px 12px 0;width:1%;white-space:nowrap}',
    '.bt .ds-nut{display:inline-flex;border:1.5px solid var(--vien);border-radius:10px;overflow:hidden}',
    '.bt .ds-nut label{padding:7px 14px;cursor:pointer;font-weight:600;font-size:14px;position:relative}',
    '.bt .ds-nut input{position:absolute;opacity:0;pointer-events:none}',
    '.bt .ds-nut label+label{border-left:1.5px solid var(--vien)}',
    '.bt .ds-nut label.chon.d{background:var(--ok);color:#fff}.bt .ds-nut label.chon.s{background:var(--sai);color:#fff}',
    '.bt .ds-nut label:focus-within{outline:3px solid rgba(10,122,99,.3)}',
    '.bt tr.y-dung td{background:var(--okn);border-color:#A7DCC4}.bt tr.y-sai td{background:var(--sain);border-color:#F0B8B0}',
    '.bt .gt{margin-top:10px;padding:10px 14px;border-radius:10px;background:var(--vangn);font-size:14.5px}',
    '.bt .gt b{color:var(--vang)}.bt .nhan-kq{font-size:13px;font-weight:600;margin-left:6px}',
    '.bt .kq{text-align:center;padding:30px 24px}',
    '.bt .diem{font:700 clamp(54px,9vw,84px)/1 "Lexend","Segoe UI",sans-serif;color:var(--b);margin:10px 0 2px}',
    '.bt .diem small{font-size:.35em;color:var(--mo)}',
    '.bt .o-kq{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}@media(max-width:600px){.bt .o-kq{grid-template-columns:1fr}}',
    '.bt .o-kq div{background:var(--the2);border-radius:12px;padding:14px}.bt .o-kq b{display:block;font:700 22px/1.2 "Lexend",sans-serif}',
    '.bt .hang-nut{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}',
    '.bt .ghi-chu{font-size:14px;color:var(--mo)}.bt .canh-bao{color:var(--sai);font-weight:600;font-size:14px;min-height:20px;margin-top:8px}',
    '.bt .day{display:flex;justify-content:center;margin:24px 0 8px}',
    '@media print{.bt .thanh,.bt .so-do,.bt .hang-nut,.bt .day{display:none!important}.bt .cau{break-inside:avoid;box-shadow:none}}'
  ].join('');

  if (!document.getElementById('bt-css')) {
    var st = document.createElement('style'); st.id = 'bt-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  root.classList.add('bt');

  // ---------------------------------------------------------------- tiện ích
  function el(the, lop, chu) { var e = document.createElement(the); if (lop) e.className = lop; if (chu != null) e.textContent = chu; return e; }
  function so(x) { return (Math.round(x * 100) / 100).toString().replace('.', ','); }
  function ngaunhien(hat) { return function () { hat |= 0; hat = hat + 0x6D2B79F5 | 0; var t = Math.imul(hat ^ hat >>> 15, 1 | hat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function tron(n, r) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  function thuTu(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function luu() { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch (e) { } }
  function xoaLuu() { try { localStorage.removeItem(KHOA); } catch (e) { } }
  function docLuu() { try { return JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { return null; } }
  function gioPhut(giay) { giay = Math.max(0, Math.round(giay)); var p = Math.floor(giay / 60), g = giay % 60; return (p < 10 ? '0' : '') + p + ':' + (g < 10 ? '0' : '') + g; }
  function thoiDiem(ms) { var d = new Date(ms); function h(x) { return (x < 10 ? '0' : '') + x; } return h(d.getHours()) + ':' + h(d.getMinutes()) + ' ' + h(d.getDate()) + '/' + h(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function chuan(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function cuon(id) { var e = document.getElementById(id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  var S = null, dongHo = null;

  // ---------------------------------------------------------------- tạo lượt làm bài
  function moi(ten, lop) {
    var hat = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0, r = ngaunhien(hat);
    S = {
      ten: ten, lop: lop, hat: hat, batDau: Date.now(), nop: null,
      tn: tc.daoCau ? tron(de.tn.length, r) : thuTu(de.tn.length),
      pa: de.tn.map(function () { return tron(4, r); }),              // phương án luôn đảo (đáp án đúng viết đầu)
      ds: tc.daoCau ? tron(de.ds.length, r) : thuTu(de.ds.length),
      chonTN: {}, chonDS: {}
    };
    luu();
  }

  function cham() {
    var dungTN = 0, chiTietDS = [];
    de.tn.forEach(function (c, i) { if (S.chonTN[i] === 0) dungTN++; });
    de.ds.forEach(function (c, i) {
      var k = 0;
      for (var j = 0; j < 4; j++) { var ch = S.chonDS[i + '-' + j]; if (ch != null && ch === c[j + 1][1]) k++; }
      chiTietDS.push(k);
    });
    var dTN = dungTN * DIEM_TN, dDS = chiTietDS.reduce(function (s, k) { return s + BANG_DS[k]; }, 0);
    return { dungTN: dungTN, dTN: dTN, ds: chiTietDS, dDS: dDS, tong: Math.round((dTN + dDS) * 100) / 100 };
  }

  function soDaLam() {
    var n = Object.keys(S.chonTN).length;
    de.ds.forEach(function (c, i) { var du = true; for (var j = 0; j < 4; j++) if (S.chonDS[i + '-' + j] == null) du = false; if (du) n++; });
    return n;
  }
  var TONG = de.tn.length + de.ds.length;

  // ---------------------------------------------------------------- màn hình mở đầu
  function veMoDau() {
    root.innerHTML = '';
    var dau = el('div', 'dau');
    dau.appendChild(el('div', 'nho', LOAI + ' · Lớp ' + de.lop + ' · ' + NHAN));
    dau.appendChild(el('h1', null, de.ten));
    [de.tn.length + ' câu trắc nghiệm', de.ds.length + ' câu đúng/sai', tc.thoiGian ? tc.thoiGian + ' phút' : 'Không giới hạn thời gian', 'Thang điểm 10']
      .forEach(function (t) { dau.appendChild(el('span', 'chip', t)); });
    root.appendChild(dau);

    var the = el('div', 'the'); the.style.padding = '22px 24px'; the.style.marginTop = '16px';
    the.appendChild(el('h3', null, 'Cách làm bài'));
    var ul = el('ul'); ul.style.margin = '8px 0 16px'; ul.style.paddingLeft = '20px';
    ['Phần I: mỗi câu chọn MỘT phương án đúng (A, B, C hoặc D). Mỗi câu đúng được 0,35 điểm.',
      'Phần II: mỗi câu có 4 ý a, b, c, d; với từng ý em chọn Đúng hoặc Sai. Đúng 1 ý: 0,1 điểm · 2 ý: 0,25 · 3 ý: 0,5 · cả 4 ý: 1 điểm.',
      'Bấm số câu ở bảng phía trên để chuyển nhanh. Làm xong bấm “Nộp bài” để xem điểm' + (tc.xemDapAn ? ' và đáp án.' : '.'),
      tc.thoiGian ? 'Hết ' + tc.thoiGian + ' phút, bài được tự động nộp.' : 'Bài đang làm được tự lưu trên máy: lỡ đóng trang vẫn làm tiếp được.']
      .forEach(function (t) { ul.appendChild(el('li', null, t)); });
    the.appendChild(ul);

    var cu = docLuu();
    var hang = el('div', 'luoi2');
    var o1 = el('div'), o2 = el('div');
    o1.appendChild(el('label', 'nhan', 'Họ và tên')); var ten = el('input', 'o'); ten.placeholder = 'Ví dụ: Nguyễn Văn An'; ten.maxLength = 60; o1.appendChild(ten);
    o2.appendChild(el('label', 'nhan', 'Lớp')); var lop = el('input', 'o'); lop.placeholder = 'Ví dụ: ' + de.lop + 'A1'; lop.maxLength = 20; o2.appendChild(lop);
    if (cu && cu.ten) { ten.value = cu.ten; lop.value = cu.lop || ''; }
    hang.append(o1, o2); the.appendChild(hang);
    var cb = el('div', 'canh-bao'); the.appendChild(cb);

    var nut = el('div', 'hang-nut'); nut.style.justifyContent = 'flex-start';
    function batDau(tiepTuc) {
      var t = ten.value.trim(), l = lop.value.trim();
      if (tc.canTen && !t) { cb.textContent = 'Em hãy nhập họ và tên trước khi làm bài.'; ten.focus(); return; }
      if (!tiepTuc && cu && cu.nop && !tc.choLamLai && chuan(t) === chuan(cu.ten) && chuan(l) === chuan(cu.lop)) {
        cb.textContent = 'Em đã nộp bài này rồi. Bấm “Xem lại kết quả đã nộp”.'; return;
      }
      if (tiepTuc) { S = cu; } else { moi(t || 'Học sinh', l); }
      veLamBai();
    }
    if (cu && !cu.nop) {
      var b0 = el('button', 'nut', 'Tiếp tục bài đang làm'); b0.onclick = function () { batDau(true); }; nut.appendChild(b0);
      var b1 = el('button', 'nut phu', 'Làm bài mới'); b1.onclick = function () { batDau(false); }; nut.appendChild(b1);
    } else if (cu && cu.nop && !tc.choLamLai) {
      var b2 = el('button', 'nut phu', 'Xem lại kết quả đã nộp'); b2.onclick = function () { S = cu; veKetQua(); };
      var b4 = el('button', 'nut', 'Bắt đầu làm bài'); b4.onclick = function () { batDau(false); };
      nut.append(b4, b2); ten.value = ''; lop.value = '';
      the.insertBefore(el('p', 'ghi-chu', 'Máy này đã có bài nộp của ' + cu.ten + (cu.lop ? ' (' + cu.lop + ')' : '') + '. Bạn khác nhập tên của mình để làm bài.'), hang);
    } else {
      var b3 = el('button', 'nut', 'Bắt đầu làm bài'); b3.onclick = function () { batDau(false); }; nut.appendChild(b3);
    }
    the.appendChild(nut);
    root.appendChild(the);
    ten.addEventListener('keydown', function (e) { if (e.key === 'Enter') lop.focus(); });
  }

  // ---------------------------------------------------------------- màn hình làm bài
  function veLamBai() {
    root.innerHTML = '';
    var thanh = el('div', 'the thanh');
    var td = el('div', 'tien-do'); var vach = el('div', 'vach'); var i = el('i'); vach.appendChild(i);
    var nhanTD = el('small'); td.append(el('div', null, null), vach, nhanTD);
    td.firstChild.innerHTML = '<b>Lớp ' + de.lop + ' · ' + NHAN + '</b> <span style="color:var(--mo);font-size:14px">· ' + S.ten.replace(/[<&]/g, '') + '</span>';
    thanh.appendChild(td);
    var gio = el('div', 'gio'); if (tc.thoiGian) thanh.appendChild(gio);
    var nop = el('button', 'nut', 'Nộp bài'); thanh.appendChild(nop);
    root.appendChild(thanh);

    var soDo = el('div', 'the so-do'); soDo.appendChild(el('b', null, 'Bảng câu hỏi'));
    var oSo = {};
    function themO(id, nhan) { var a = el('a', null, nhan); a.href = '#' + id; a.onclick = function (e) { e.preventDefault(); cuon(id); }; soDo.appendChild(a); oSo[id] = a; }
    S.tn.forEach(function (goc, vt) { themO('bt-tn-' + goc, String(vt + 1)); });
    S.ds.forEach(function (goc, vt) { themO('bt-ds-' + goc, 'Đ' + (vt + 1)); });
    root.appendChild(soDo);

    function capNhat() {
      var n = soDaLam(); i.style.width = (n / TONG * 100) + '%'; nhanTD.textContent = 'Đã làm ' + n + '/' + TONG + ' câu';
      S.tn.forEach(function (goc) { oSo['bt-tn-' + goc].classList.toggle('xong', S.chonTN[goc] != null); });
      S.ds.forEach(function (goc) { var du = true; for (var j = 0; j < 4; j++) if (S.chonDS[goc + '-' + j] == null) du = false; oSo['bt-ds-' + goc].classList.toggle('xong', du); });
    }

    root.appendChild(el('div', 'phan', 'Phần I · Trắc nghiệm nhiều lựa chọn (' + de.tn.length + ' câu)'));
    S.tn.forEach(function (goc, vt) {
      var c = de.tn[goc], the = el('div', 'the cau'); the.id = 'bt-tn-' + goc;
      var h = el('h3'); h.appendChild(el('span', null, 'Câu ' + (vt + 1) + '.')); h.appendChild(document.createTextNode(c[0])); the.appendChild(h);
      S.pa[goc].forEach(function (p, k) {
        var lb = el('label', 'pa'); var ip = el('input'); ip.type = 'radio'; ip.name = 'tn' + goc; ip.value = p;
        lb.append(ip, el('span', 'k', CHU[k]), el('span', null, c[p + 1]));
        if (S.chonTN[goc] === p) { lb.classList.add('chon'); ip.checked = true; }
        ip.onchange = function () {
          S.chonTN[goc] = p; luu();
          the.querySelectorAll('.pa').forEach(function (x) { x.classList.remove('chon'); }); lb.classList.add('chon'); capNhat();
        };
        the.appendChild(lb);
      });
      root.appendChild(the);
    });

    root.appendChild(el('div', 'phan', 'Phần II · Trắc nghiệm đúng/sai (' + de.ds.length + ' câu)'));
    S.ds.forEach(function (goc, vt) {
      var c = de.ds[goc], the = el('div', 'the cau'); the.id = 'bt-ds-' + goc;
      var h = el('h3'); h.appendChild(el('span', null, 'Câu ' + (vt + 1) + '.')); h.appendChild(document.createTextNode('Đọc tình huống và chọn Đúng hoặc Sai cho mỗi ý.')); the.appendChild(h);
      the.appendChild(el('p', 'dan', c[0]));
      var bang = el('table', 'ds');
      for (var j = 0; j < 4; j++) (function (j) {
        var tr = el('tr'); tr.appendChild(el('td', null, Y[j] + ')')); tr.appendChild(el('td', null, c[j + 1][0]));
        var td = el('td'), nhom = el('div', 'ds-nut');
        [['Đúng', true, 'd'], ['Sai', false, 's']].forEach(function (x) {
          var lb = el('label', x[2]); var ip = el('input'); ip.type = 'radio'; ip.name = 'ds' + goc + '-' + j;
          lb.append(ip, document.createTextNode(x[0]));
          if (S.chonDS[goc + '-' + j] === x[1]) lb.classList.add('chon');
          ip.onchange = function () { S.chonDS[goc + '-' + j] = x[1]; luu(); nhom.querySelectorAll('label').forEach(function (l) { l.classList.remove('chon'); }); lb.classList.add('chon'); capNhat(); };
          nhom.appendChild(lb);
        });
        td.appendChild(nhom); tr.appendChild(td); bang.appendChild(tr);
      })(j);
      the.appendChild(bang); root.appendChild(the);
    });

    var day = el('div', 'day'); var nop2 = el('button', 'nut', 'Nộp bài'); nop2.style.padding = '14px 40px'; day.appendChild(nop2); root.appendChild(day);
    function hoiNop() {
      var con = TONG - soDaLam();
      if (con > 0 && !confirm('Em còn ' + con + ' câu chưa làm xong. Vẫn nộp bài?')) return;
      if (con === 0 && !confirm('Nộp bài và xem điểm?')) return;
      nopBai();
    }
    nop.onclick = hoiNop; nop2.onclick = hoiNop;
    capNhat();

    if (tc.thoiGian) {
      var han = S.batDau + tc.thoiGian * 60000;
      var chay = function () {
        var con = (han - Date.now()) / 1000; gio.textContent = gioPhut(con); gio.classList.toggle('gap', con < 120);
        if (con <= 0) { alert('Đã hết giờ làm bài. Bài của em được nộp tự động.'); nopBai(); }
      };
      chay(); dongHo = setInterval(chay, 1000);
    }
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
  }

  function nopBai() {
    if (dongHo) { clearInterval(dongHo); dongHo = null; }
    S.nop = Date.now(); S.kq = cham(); luu();
    veKetQua();
  }

  // ---------------------------------------------------------------- màn hình kết quả
  function veKetQua() {
    root.innerHTML = '';
    var kq = S.kq || cham();
    var the = el('div', 'the kq');
    the.appendChild(el('div', 'ghi-chu', 'Kết quả bài tập · Lớp ' + de.lop + ' · ' + NHAN));
    the.appendChild(el('h2', null, S.ten + (S.lop ? ' – ' + S.lop : '')));
    var d = el('div', 'diem'); d.innerHTML = so(kq.tong) + '<small>/10</small>'; the.appendChild(d);
    the.appendChild(el('div', 'ghi-chu', 'Nộp lúc ' + thoiDiem(S.nop) + ' · làm trong ' + gioPhut((S.nop - S.batDau) / 1000).replace(':', ' phút ') + ' giây'));
    var o = el('div', 'o-kq');
    o.innerHTML = '<div>Phần I<b>' + kq.dungTN + '/' + de.tn.length + ' câu</b>' + so(kq.dTN) + ' điểm</div>' +
      '<div>Phần II<b>' + kq.ds.reduce(function (a, b) { return a + b; }, 0) + '/' + (de.ds.length * 4) + ' ý</b>' + so(kq.dDS) + ' điểm</div>' +
      '<div>Nhận xét<b>' + (kq.tong >= 8 ? 'Rất tốt' : kq.tong >= 6.5 ? 'Khá' : kq.tong >= 5 ? 'Đạt' : 'Cần ôn lại') + '</b>' + (kq.tong >= 8 ? 'Em nắm vững bài' : 'Xem lại các câu sai') + '</div>';
    the.appendChild(o);
    var hn = el('div', 'hang-nut');
    var bLuu = el('button', 'nut xanh', 'Lưu phiếu kết quả'); bLuu.onclick = taiPhieu; hn.appendChild(bLuu);
    if (tc.choLamLai) { var bLai = el('button', 'nut phu', 'Làm lại (đề đảo mới)'); bLai.onclick = function () { xoaLuu(); var t = S.ten, l = S.lop; moi(t, l); veLamBai(); }; hn.appendChild(bLai); }
    var bIn = el('button', 'nut phu', 'In'); bIn.onclick = function () { window.print(); }; hn.appendChild(bIn);
    the.appendChild(hn);
    if (tc.nguon === 'xuat') the.appendChild(el('p', 'ghi-chu', 'Bấm “Lưu phiếu kết quả” để lưu tệp kết quả, rồi nộp tệp đó cho giáo viên (ví dụ bằng nút “Nộp bài cho giáo viên” của phần mềm Phòng máy).'));
    root.appendChild(the);

    if (!tc.xemDapAn) {
      root.appendChild(el('p', 'ghi-chu', 'Giáo viên sẽ công bố đáp án sau.')).style.textAlign = 'center';
      return;
    }
    var soDo = el('div', 'the so-do'); soDo.style.marginTop = '16px'; soDo.appendChild(el('b', null, 'Bảng kết quả từng câu (bấm để xem)'));
    root.appendChild(soDo);

    root.appendChild(el('div', 'phan', 'Phần I · Đáp án và giải thích'));
    S.tn.forEach(function (goc, vt) {
      var c = de.tn[goc], ch = S.chonTN[goc], the = el('div', 'the cau khoa'); the.id = 'bt-tn-' + goc;
      var h = el('h3'); h.appendChild(el('span', null, 'Câu ' + (vt + 1) + '.')); h.appendChild(document.createTextNode(c[0]));
      var nhan = el('span', 'nhan-kq', ch === 0 ? '✓ Đúng' : ch == null ? '— Chưa làm' : '✗ Sai'); nhan.style.color = ch === 0 ? 'var(--ok)' : 'var(--sai)'; h.appendChild(nhan);
      the.appendChild(h);
      S.pa[goc].forEach(function (p, k) {
        var lb = el('div', 'pa' + (p === 0 ? ' dung' : p === ch ? ' sai' : ''));
        lb.append(el('span', 'k', CHU[k]), el('span', null, c[p + 1] + (p === ch ? '  ← em chọn' : '')));
        the.appendChild(lb);
      });
      if (c[5]) { var g = el('div', 'gt'); g.innerHTML = '<b>Giải thích:</b> '; g.appendChild(document.createTextNode(c[5])); the.appendChild(g); }
      root.appendChild(the);
      var a = el('a', ch === 0 ? 'dung' : 'sai', String(vt + 1)); a.href = '#'; a.onclick = function (e) { e.preventDefault(); cuon(the.id); }; soDo.appendChild(a);
    });

    root.appendChild(el('div', 'phan', 'Phần II · Đáp án và giải thích'));
    S.ds.forEach(function (goc, vt) {
      var c = de.ds[goc], k = kq.ds[goc], the = el('div', 'the cau khoa'); the.id = 'bt-ds-' + goc;
      var h = el('h3'); h.appendChild(el('span', null, 'Câu ' + (vt + 1) + '.')); h.appendChild(document.createTextNode('Đúng ' + k + '/4 ý · ' + so(BANG_DS[k]) + ' điểm'));
      the.appendChild(h); the.appendChild(el('p', 'dan', c[0]));
      var bang = el('table', 'ds');
      for (var j = 0; j < 4; j++) {
        var y = c[j + 1], ch = S.chonDS[goc + '-' + j], dung = ch === y[1];
        var tr = el('tr', dung ? 'y-dung' : 'y-sai');
        tr.appendChild(el('td', null, Y[j] + ')'));
        var nd = el('td'); nd.appendChild(document.createTextNode(y[0]));
        if (y[2]) { var g = el('div', 'ghi-chu'); g.style.marginTop = '4px'; g.textContent = '→ ' + y[2]; nd.appendChild(g); }
        tr.appendChild(nd);
        var td = el('td'); td.innerHTML = '<b>' + (y[1] ? 'Đúng' : 'Sai') + '</b><br><span class="ghi-chu">em: ' + (ch == null ? '—' : ch ? 'Đúng' : 'Sai') + '</span>';
        tr.appendChild(td); bang.appendChild(tr);
      }
      the.appendChild(bang); root.appendChild(the);
      var a = el('a', k === 4 ? 'dung' : k === 0 ? 'sai' : 'mot-phan', 'Đ' + (vt + 1)); a.href = '#'; a.onclick = function (e) { e.preventDefault(); cuon(the.id); }; soDo.appendChild(a);
    });
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
  }

  // ---------------------------------------------------------------- phiếu kết quả (tệp HTML nhỏ để nộp)
  function taiPhieu() {
    var kq = S.kq || cham();
    function m(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    var dong = [];
    S.tn.forEach(function (goc, vt) {
      var ch = S.chonTN[goc], vtDung = S.pa[goc].indexOf(0), vtChon = ch == null ? -1 : S.pa[goc].indexOf(ch);
      dong.push('<tr class="' + (ch === 0 ? 'd' : 's') + '"><td>I.' + (vt + 1) + '</td><td>' + m(de.tn[goc][0]) + '</td><td>' + (vtChon < 0 ? '—' : CHU[vtChon]) + '</td><td>' + CHU[vtDung] + '</td><td>' + (ch === 0 ? '0,35' : '0') + '</td></tr>');
    });
    S.ds.forEach(function (goc, vt) {
      var c = de.ds[goc], em = [], da = [];
      for (var j = 0; j < 4; j++) { var ch = S.chonDS[goc + '-' + j]; em.push(Y[j] + ':' + (ch == null ? '—' : ch ? 'Đ' : 'S')); da.push(Y[j] + ':' + (c[j + 1][1] ? 'Đ' : 'S')); }
      dong.push('<tr class="' + (kq.ds[goc] === 4 ? 'd' : 's') + '"><td>II.' + (vt + 1) + '</td><td>' + m(c[0]) + '</td><td>' + em.join(' ') + '</td><td>' + da.join(' ') + '</td><td>' + so(BANG_DS[kq.ds[goc]]) + '</td></tr>');
    });
    var ma = (function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).toUpperCase(); })(S.ten + '|' + S.lop + '|' + de.ma + '|' + kq.tong + '|' + S.nop + '|' + S.hat);
    var html = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Kết quả ' + m(S.ten) + ' – Lớp ' + de.lop + ' ' + NHAN + '</title>' +
      '<style>body{font:15px/1.5 "Segoe UI",system-ui,sans-serif;color:#0F2B29;max-width:980px;margin:24px auto;padding:0 16px}h1{font-size:22px;margin:0}' +
      '.dau{background:linear-gradient(120deg,#07574B,#124C9A);color:#fff;border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}' +
      '.diem{font:700 48px/1 "Segoe UI",sans-serif}.diem small{font-size:18px;opacity:.8}table{width:100%;border-collapse:collapse;margin-top:16px;font-size:14px}' +
      'th,td{border:1px solid #CDE0DA;padding:6px 8px;text-align:left;vertical-align:top}th{background:#E2EFEB}tr.d td:last-child{color:#11845F;font-weight:700}tr.s td:last-child{color:#C2362B;font-weight:700}' +
      '.ghi{color:#4D6866;font-size:13px;margin-top:12px}</style></head><body>' +
      '<div class="dau"><div><div style="opacity:.85;font-size:13px">PHIẾU KẾT QUẢ BÀI TẬP · LỚP ' + de.lop + ' · ' + NHAN.toUpperCase() + '</div><h1>' + m(S.ten) + (S.lop ? ' – Lớp ' + m(S.lop) : '') + '</h1>' +
      '<div style="font-size:14px">' + m(de.ten) + '</div><div style="font-size:13px;opacity:.85">Nộp lúc ' + thoiDiem(S.nop) + ' · làm trong ' + gioPhut((S.nop - S.batDau) / 1000) + '</div></div>' +
      '<div class="diem">' + so(kq.tong) + '<small>/10</small></div></div>' +
      '<p>Phần I: đúng <b>' + kq.dungTN + '/' + de.tn.length + '</b> câu (' + so(kq.dTN) + ' điểm) · Phần II: đúng <b>' + kq.ds.reduce(function (a, b) { return a + b; }, 0) + '/' + (de.ds.length * 4) + '</b> ý (' + so(kq.dDS) + ' điểm)</p>' +
      '<table><tr><th>Câu</th><th>Nội dung</th><th>Em chọn</th><th>Đáp án</th><th>Điểm</th></tr>' + dong.join('') + '</table>' +
      '<p class="ghi">Thứ tự câu và phương án A–D theo đề đã đảo của riêng học sinh này. Mã kiểm tra: ' + ma + '</p></body></html>';
    var tenTep = ('KetQua-L' + de.lop + (typeof de.bai === 'number' ? 'B' + (de.bai < 10 ? '0' : '') + de.bai : '-' + de.bai) + '-' + S.ten + (S.lop ? '-' + S.lop : ''))
      .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9-]+/g, '-').replace(/-+/g, '-') + '.html';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    a.download = tenTep; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  veMoDau();
  return { veMoDau: veMoDau };
}
