/* Trình xem tài liệu chỉ xem (Google Drive preview), dùng cho bản site đưa lên GitHub.
   Tài liệu không nằm trong site; mỗi tệp được tra mã trong data/drive.js.
   Gọi: XEM.mo('tai-lieu/lop-10/bai-01/KHBD_Lop10_Bai01.docx', 'Tên hiển thị')
        XEM.nut('tai-lieu/...', 'Tên', 'Xem', 'btn btn-outline') → trả về nút <button> */
(function () {
  const css = `
  .xem-nen{position:fixed;inset:0;z-index:1000;background:rgba(8,20,28,.72);display:flex;align-items:center;justify-content:center;padding:16px}
  .xem-hop{background:var(--surface,#fff);color:var(--fg,#13201f);border-radius:14px;width:min(1100px,100%);height:min(92vh,100%);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35)}
  .xem-dau{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line,#dde5e4)}
  .xem-dau b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}
  .xem-dau span{font-size:12.5px;color:var(--muted,#5b6b6a);white-space:nowrap}
  .xem-dong{border:1px solid var(--line,#dde5e4);background:transparent;color:inherit;border-radius:8px;padding:7px 12px;font:600 14px/1 inherit;cursor:pointer}
  .xem-than{flex:1;position:relative;background:#f3f5f5}
  .xem-than iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .xem-trong{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:24px;color:var(--muted,#5b6b6a);font-size:15px}
  @media (max-width:640px){.xem-nen{padding:0}.xem-hop{height:100%;border-radius:0}.xem-dau span{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const MAP = () => window.DRIVE_ID || {};
  const chuan = p => { try { return decodeURIComponent(p); } catch (e) { return p; } };
  function maCua(path) { const m = MAP(); return m[path] || m[chuan(path)] || ''; }

  let nen = null;
  function dong() { if (nen) { nen.remove(); nen = null; document.body.style.overflow = ''; } }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') dong(); });

  function mo(path, ten, laThuMuc) {
    dong();
    const id = maCua(path);
    nen = document.createElement('div'); nen.className = 'xem-nen';
    nen.addEventListener('click', e => { if (e.target === nen) dong(); });
    const hop = document.createElement('div'); hop.className = 'xem-hop'; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true');
    const dau = document.createElement('div'); dau.className = 'xem-dau';
    const b = document.createElement('b'); b.textContent = ten || chuan(path).split('/').pop();
    const ghi = document.createElement('span'); ghi.textContent = 'Chỉ xem trực tuyến';
    const x = document.createElement('button'); x.className = 'xem-dong'; x.type = 'button'; x.textContent = 'Đóng ✕'; x.onclick = dong;
    dau.append(b, ghi, x);
    const than = document.createElement('div'); than.className = 'xem-than';
    if (id) {
      const f = document.createElement('iframe');
      f.src = laThuMuc ? 'https://drive.google.com/embeddedfolderview?id=' + encodeURIComponent(id) + '#list'
                       : 'https://drive.google.com/file/d/' + encodeURIComponent(id) + '/preview';
      f.title = b.textContent; f.setAttribute('allow', 'fullscreen');
      than.appendChild(f);
    } else {
      const t = document.createElement('div'); t.className = 'xem-trong';
      t.textContent = 'Tài liệu này đang được cập nhật lên chế độ xem trực tuyến. Vui lòng quay lại sau.';
      than.appendChild(t);
    }
    hop.append(dau, than); nen.appendChild(hop); document.body.appendChild(nen);
    document.body.style.overflow = 'hidden'; x.focus();
  }

  function nut(path, ten, nhan, cls, laThuMuc) {
    const bt = document.createElement('button'); bt.type = 'button'; bt.className = cls || 'btn btn-outline';
    bt.textContent = nhan || 'Xem'; bt.title = 'Xem trực tuyến (không tải về)';
    bt.addEventListener('click', e => { e.preventDefault(); mo(path, ten, laThuMuc); });
    return bt;
  }

  window.XEM = { mo, nut, ma: maCua };
})();
