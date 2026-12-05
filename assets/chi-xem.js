/* Bản site đưa lên GitHub: CHỈ XEM, không tải, không in.
   - Ẩn các nút xuất/tải/in (sơ đồ tư duy, bài tập, tóm tắt 20 trang).
   - Khi in (Ctrl + P): trang in ra chỉ có dòng thông báo.
   Lưu ý: đây là rào chắn thông thường; không ngăn được chụp màn hình. */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '#bExport,#x-ok,.toolbar button{display:none!important}' +
    '@media print{body *{display:none!important}body::after{content:"Tài liệu chỉ xem trực tuyến, không in hoặc tải về.";display:block;padding:40px;font:16px/1.5 sans-serif}}';
  document.head.appendChild(st);

  var CAM = /^(In|In \/ lưu PDF|In \/ Lưu PDF|Xuất cho học sinh|Tải phiếu.*|Tải tệp làm bài)$/;
  function an(goc) {
    (goc.querySelectorAll ? goc.querySelectorAll('button, a.btn') : []).forEach(function (b) {
      if (CAM.test((b.textContent || '').trim())) b.style.setProperty('display', 'none', 'important');
    });
  }
  function batDau() {
    an(document);
    new MutationObserver(function (ds) { ds.forEach(function (d) { d.addedNodes.forEach(function (n) { if (n.nodeType === 1) { an(n); if (n.matches && n.matches('button, a.btn')) an(n.parentNode || n); } }); }); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) batDau(); else document.addEventListener('DOMContentLoaded', batDau);
  window.print = function () {};
})();
