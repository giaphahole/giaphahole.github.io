import{a7 as ge,a8 as be,j as e,a9 as ue,$ as xe,a0 as fe}from"./index-BR_fI_F8.js";import{a as u,ac as _e,X as ve,aq as ye,al as $e,ad as je}from"./vendor-icons-CwPWs2S6.js";import"./vendor-react-wivWiKv5.js";import"./vendor-supabase-ptLrTJHV.js";function t(d){return String(d??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ke(d){if(d&&(d.pha_ky||d.toc_uoc||d.nha_tho))return{pha_ky:d.pha_ky||"",toc_uoc:d.toc_uoc||"",nha_tho:d.nha_tho||""};try{const v=localStorage.getItem("gia_pha_ho_le_pha_ky_v1");if(v){const s=JSON.parse(v);return{pha_ky:s.pha_ky||"",toc_uoc:s.toc_uoc||"",nha_tho:s.nha_tho||""}}}catch{}return{pha_ky:"Dòng tộc Họ Lê (Miền Trung) khởi nguồn từ Cụ Thủy Tổ Đời thứ 1.",toc_uoc:"Con cháu trong họ kính trên nhường dưới, đoàn kết giữ gìn nền nếp gia phong.",nha_tho:"Cập nhật trong mục Phả ký & Tộc ước trên thanh công cụ."}}const Pe=({open:d,members:v,settings:s,role:W,onSaveChiNames:B,onClose:A,onChiNamesUpdated:M})=>{var q;const[k,ee]=u.useState("all"),[D,te]=u.useState(!0),[F,ne]=u.useState(!0),[R,oe]=u.useState(!0),[V,ie]=u.useState(!0),[O,E]=u.useState(!1),[$,ae]=u.useState(()=>s!=null&&s.chi_custom_names&&Object.keys(s.chi_custom_names).length>0?s.chi_custom_names:ge()),{branches:x,memberToChiId:se}=u.useMemo(()=>be(v,$),[v,$]),y=u.useMemo(()=>v.filter(n=>n.hien_thi_in!==!1),[v]),h=u.useMemo(()=>{if(k==="all")return y;const n=x.find(r=>r.rootId===k);if(!n)return y;const g=new Map(y.map(r=>[r.id,r])),_=new Set;let b=n.founder.id_bo?g.get(n.founder.id_bo):void 0;for(;b&&!_.has(b.id);){_.add(b.id);for(const r of y)r.vai_tro==="vo_dau"&&r.id_chong===b.id&&_.add(r.id);b=b.id_bo?g.get(b.id_bo):void 0}return y.filter(r=>n.memberIds.has(r.id)||_.has(r.id))},[y,k,x]);if(!d)return null;const C=(((q=s==null?void 0:s.ten_ho)==null?void 0:q.trim())||"LÊ").toLocaleUpperCase("vi-VN"),ce=(s==null?void 0:s.cau_doi_trai)||"Phúc Đức Tổ Tiên Gieo Trồng Từ Kiếp Trước",re=(s==null?void 0:s.cau_doi_phai)||"Nhân Tâm Con Cháu Bồi Đắp Mãi Về Sau",T=x.find(n=>n.rootId===k),he=async()=>{ue($),B&&await B($),E(!1),M==null||M()},de=()=>{const n=ke(s),g=new Map(h.map(o=>[o.id,o])),_=h.reduce((o,l)=>Math.max(o,l.doi),1),b=h.filter(o=>o.trang_thai==="con_song").length,r=h.length-b,P=new Map,I=new Map;for(const o of h)o.vai_tro==="vo_dau"&&o.id_chong&&g.has(o.id_chong)?(P.has(o.id_chong)||P.set(o.id_chong,[]),P.get(o.id_chong).push(o)):o.id_bo&&g.has(o.id_bo)&&(I.has(o.id_bo)||I.set(o.id_bo,[]),I.get(o.id_bo).push(o));const N=new Map;for(const o of h)o.vai_tro==="vo_dau"&&o.id_chong&&g.has(o.id_chong)||(N.has(o.doi)||N.set(o.doi,[]),N.get(o.doi).push(o));const le=new Map(x.map(o=>[o.rootId,o])),{byMonth:S}=xe(h);let K="";if(F){const o=Array.from({length:_},(c,p)=>p+1).map(c=>{const p=h.filter(m=>m.doi===c),L=p.filter(m=>m.vai_tro==="xuat_dinh").length,i=p.filter(m=>m.vai_tro==="con_gai").length,f=p.filter(m=>m.vai_tro==="vo_dau").length;return`<tr><td>Đời thứ ${c}</td><td>${L}</td><td>${i}</td><td>${f}</td><td><b>${p.length}</b></td></tr>`}).join(""),l=x.map(c=>`<tr><td><b>${t(c.label)}</b></td><td>Đời ${c.founder.doi}</td><td>${c.memberIds.size} người</td></tr>`).join("");K=`
        <section class="chapter">
          <h2>PHẦN ${D?"II":"I"} — TỔNG QUAN THỐNG KÊ &amp; CÁC CHI PHÁI</h2>
          <p>Tổng số thành viên trong ấn bản: <b>${h.length} người</b> (${_} đời • ${b} còn sống • ${r} đã mất).</p>
          ${x.length>0?`
            <h3>1. Danh mục các Chi / Phái</h3>
            <table>
              <thead><tr><th>Tên Chi / Phái</th><th>Đời phân chi</th><th>Tổng nhân sự (gồm dâu/con cháu)</th></tr></thead>
              <tbody>${l}</tbody>
            </table>
          `:""}
          <h3>2. Thống kê theo từng Đời</h3>
          <table>
            <thead><tr><th>Thế thứ</th><th>Suất đinh (Nam)</th><th>Con gái</th><th>Vợ / Con dâu</th><th>Tổng cộng</th></tr></thead>
            <tbody>${o}</tbody>
          </table>
        </section>
      `}let Q="";R&&(Q=`
        <section class="chapter">
          <h2>PHẦN PHẢ HỆ CHI TIẾT THEO TỪNG ĐỜI</h2>
          ${[...N.keys()].sort((c,p)=>c-p).map(c=>{const p=N.get(c).slice().sort((i,f)=>i.thu_tu-f.thu_tu||i.id.localeCompare(f.id)),L=p.map(i=>{var Z;const f=i.id_bo?g.get(i.id_bo):void 0,m=i.id_me?g.get(i.id_me):void 0,J=se.get(i.id),Y=J?(Z=le.get(J))==null?void 0:Z.label:"",G=(P.get(i.id)??[]).slice().sort((a,w)=>a.thu_tu-w.thu_tu),z=(I.get(i.id)??[]).slice().sort((a,w)=>a.thu_tu-w.thu_tu),j=[];return i.nam_sinh&&j.push(`Sinh: ${t(i.nam_sinh)}`),i.trang_thai==="da_mat"?(j.push(`Mất: ${t(i.ngay_mat||"Đã mất")}`),i.ngay_gio_am&&j.push(`Giỗ âm: <b>${t(i.ngay_gio_am)}</b>`),i.noi_an_tang&&j.push(`An táng: ${t(i.noi_an_tang)}`)):j.push("Còn sống"),`
                <div class="entry">
                  <div class="entry-head">
                    <div>
                      <span class="entry-name">${t(i.ho_ten)}</span>
                      ${i.biet_danh?`<span class="entry-alias"> (${t(i.biet_danh)})</span>`:""}
                    </div>
                    <span class="entry-meta">Mã: ${t(i.id)} • Đời ${i.doi} • Thứ ${i.thu_tu}${Y?` • ${t(Y)}`:""}</span>
                  </div>
                  ${f?`<div class="entry-line"><b>Thân phụ / Nối dòng:</b> ${t(f.ho_ten)} (Đời ${f.doi})${m&&m.id!==f.id?` — <b>Thân mẫu:</b> ${t(m.ho_ten)}`:""}</div>`:""}
                  <div class="entry-line">${j.join(" • ")}</div>
                  ${i.thong_tin_chong?`<div class="entry-line"><b>Nhà chồng:</b> ${t(i.thong_tin_chong)}</div>`:""}
                  ${i.ghi_chu?`<div class="entry-line"><b>Ghi chú:</b> ${t(i.ghi_chu)}</div>`:""}
                  ${G.length?`<div class="entry-sub"><b>Phối ngẫu (${G.length}):</b><ul>${G.map((a,w)=>{const U=[a.nam_sinh?`Sinh ${t(a.nam_sinh)}`:"",a.trang_thai==="da_mat"?`Mất ${t(a.ngay_mat||"Đã mất")}`:"Còn sống",a.ngay_gio_am?`Giỗ âm ${t(a.ngay_gio_am)}`:"",a.noi_an_tang?`Mộ: ${t(a.noi_an_tang)}`:""].filter(Boolean).join(" • ");return`<li><b>${G.length>1?`Vợ ${w+1}: `:""}${t(a.ho_ten)}</b>${a.biet_danh?` (${t(a.biet_danh)})`:""}${U?` — ${U}`:""}${a.ghi_chu?` (${t(a.ghi_chu)})`:""}</li>`}).join("")}</ul></div>`:""}
                  ${z.length?`<div class="entry-sub"><b>Các con (${z.length}):</b> <ol>${z.map(a=>`<li><b>${t(a.ho_ten)}</b> (${a.vai_tro==="con_gai"?"Con gái":"Con trai"}${a.nam_sinh?`, sinh ${t(a.nam_sinh)}`:""} — xem Đời ${a.doi})</li>`).join("")}</ol></div>`:""}
                </div>
              `}).join("");return`
            <div class="doi-section">
              <h3 class="doi-banner">ĐỜI THỨ ${c} (${p.length} hồ sơ)</h3>
              ${L}
            </div>
          `}).join("")}
        </section>
      `);let X="";V&&(X=`
        <section class="chapter">
          <h2>PHỤ LỤC — LỊCH GIỖ ÂM LỊCH 12 THÁNG &amp; MỘ PHẦN</h2>
          ${[1,2,3,4,5,6,7,8,9,10,11,12].filter(l=>S[l]&&S[l].length>0).map(l=>`
          <div style="margin-bottom:10px;break-inside:avoid">
            <b>${t(fe[l])} (${S[l].length} ngày giỗ):</b>
            <ul>
              ${S[l].map(c=>`<li>Ngày <b>${t(c.member.ngay_gio_am)}</b> ÂL: <b>${t(c.member.ho_ten)}</b> (Đời ${c.member.doi})${c.member.noi_an_tang?` — Mộ tại: ${t(c.member.noi_an_tang)}`:""}</li>`).join("")}
            </ul>
          </div>
        `).join("")||"<p>Chưa có dữ liệu ngày giỗ âm lịch.</p>"}
        </section>
      `);const pe=new Date().toLocaleDateString("vi-VN"),me=`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Sách Gia Phả Họ ${t(C)}${T?` - ${t(T.label)}`:""}</title>
  <style>
    @page { size: A4 portrait; margin: 16mm 15mm 18mm 18mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Times New Roman", Georgia, serif;
      color: #1c1917;
      background: #eee8dc;
      margin: 0;
      padding: 0;
      line-height: 1.5;
      font-size: 11.5pt;
    }
    .print-bar {
      position: sticky; top: 0; z-index: 50;
      background: #7f1d1d; color: #fff8ec;
      padding: 10px 20px; display: flex; align-items: center; justify-content: space-between;
      font-family: system-ui, -apple-system, sans-serif; font-size: 13px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    }
    .print-bar button {
      background: #f59e0b; color: #291505; border: none; font-weight: 700;
      padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 13px;
    }
    .book-wrap {
      max-width: 210mm; margin: 16px auto; background: #fffdf9;
      padding: 18mm 16mm; box-shadow: 0 8px 30px rgba(0,0,0,0.12);
    }
    .cover {
      border: 4px double #8e1c1c;
      padding: 28mm 14mm;
      text-align: center;
      min-height: 245mm;
      display: flex; flex-direction: column; justify-content: space-between;
      page-break-after: always;
      background: #fffcf5;
    }
    .cover-sub { font-size: 13pt; letter-spacing: 2px; text-transform: uppercase; color: #78350f; }
    .cover-title { font-size: 28pt; font-weight: 700; color: #7f1d1d; margin: 14px 0 8px; letter-spacing: 1px; }
    .cover-branch { font-size: 16pt; font-weight: 700; color: #92400e; margin-top: 8px; }
    .couplets {
      display: flex; justify-content: space-around; gap: 20px;
      margin: 24px 0; font-style: italic; font-size: 12.5pt; color: #571414;
    }
    .chapter { page-break-before: always; }
    h2 {
      font-size: 15pt; color: #7f1d1d; border-bottom: 2px solid #8e1c1c;
      padding-bottom: 4px; margin-top: 0; text-transform: uppercase;
    }
    h3 { font-size: 12.5pt; color: #78350f; margin: 14px 0 6px; }
    .doi-banner {
      background: #fdf2e9; border-left: 4px solid #8e1c1c;
      padding: 5px 10px; color: #7f1d1d; text-transform: uppercase;
    }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 14px; font-size: 10.5pt; }
    th, td { border: 1px solid #d6c7b2; padding: 6px 8px; text-align: left; }
    th { background: #f7efe2; color: #573618; }
    .entry {
      border-bottom: 1px dashed #d6c7b2;
      padding: 8px 0;
      break-inside: avoid;
    }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px; }
    .entry-name { font-size: 12.5pt; font-weight: 700; color: #7f1d1d; }
    .entry-alias { font-style: italic; color: #78350f; }
    .entry-meta { font-size: 9.5pt; color: #57534e; }
    .entry-line { font-size: 10.8pt; margin-top: 2px; }
    .entry-sub { font-size: 10.5pt; margin-top: 4px; }
    .entry-sub ul, .entry-sub ol { margin: 2px 0 2px 20px; padding: 0; }
    .pre-block { white-space: pre-line; text-align: justify; }
    @media print {
      body { background: #fff; }
      .print-bar { display: none !important; }
      .book-wrap { box-shadow: none; margin: 0; padding: 0; max-width: none; background: #fff; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>📖 Bản xem trước <b>Sách Gia Phả Họ ${t(C)}</b> (${h.length} thành viên) — Bấm nút bên phải rồi chọn <b>Save as PDF (Lưu dưới dạng PDF)</b> hoặc máy in A4.</span>
    <button onclick="window.print()">🖨️ In Sách A4 / Lưu PDF</button>
  </div>
  <div class="book-wrap">
    <div class="cover">
      <div class="cover-sub">Gia Tộc Truyền Thừa • Phả Hệ Lưu Phương</div>
      <div>
        <div class="cover-title">GIA PHẢ DÒNG TỘC HỌ ${t(C)}</div>
        ${T?`<div class="cover-branch">${t(T.label)}</div>`:'<div class="cover-branch">Ấn Bản Toàn Tộc</div>'}
        <div class="couplets">
          <div>“${t(ce)}”</div>
          <div>“${t(re)}”</div>
        </div>
      </div>
      <div style="font-size:11pt;color:#44403c">
        Quy mô ấn bản: ${h.length} thành viên • ${_} Đời<br/>
        Ngày xuất bản: ${t(pe)}
      </div>
    </div>

    ${D?`<section class="chapter">
            <h2>PHẦN I — PHẢ KÝ, TỘC ƯỚC &amp; TỪ ĐƯỜNG</h2>
            <h3>1. Phả ký — Nguồn gốc &amp; Lịch sử dòng họ</h3>
            <div class="pre-block">${t(n.pha_ky)}</div>
            <h3>2. Tộc ước &amp; Gia huấn</h3>
            <div class="pre-block">${t(n.toc_uoc)}</div>
            <h3>3. Nhà thờ họ &amp; Ngày Giỗ Tổ</h3>
            <div class="pre-block">${t(n.nha_tho)}</div>
          </section>`:""}

    ${K}
    ${Q}
    ${X}
  </div>
</body>
</html>`,H=window.open("","_blank");if(!H){alert("Trình duyệt đã chặn cửa sổ bật lên (pop-up). Vui lòng cho phép mở tab mới để xuất Sách PDF.");return}H.document.open(),H.document.write(me),H.document.close()};return e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-[1px]",children:e.jsxs("div",{className:"bg-[#fdfaf3] w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border border-amber-900/20 overflow-hidden flex flex-col",children:[e.jsxs("div",{className:"px-5 py-4 bg-gradient-to-r from-red-900 via-red-800 to-stone-900 text-white flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx(_e,{className:"w-6 h-6 text-amber-300"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold",children:"Xuất Sách Gia Phả Đóng Quyển (A4 / PDF)"}),e.jsx("p",{className:"text-xs text-amber-100/90",children:"Giải pháp tối ưu cho dòng họ 500+ người — chữ Vector sắc nét, không giới hạn số đời"})]})]}),e.jsx("button",{type:"button",onClick:A,className:"p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer",children:e.jsx(ve,{className:"w-5 h-5"})})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-5 space-y-4 text-sm",children:[e.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("label",{className:"font-bold text-red-900",children:"1. Chọn phạm vi ấn bản (Toàn họ hoặc riêng từng Chi)"}),W==="admin"&&x.length>0&&e.jsxs("button",{type:"button",onClick:()=>E(n=>!n),className:"px-2.5 py-1 rounded-lg border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold inline-flex items-center gap-1 cursor-pointer",children:[e.jsx(ye,{className:"w-3.5 h-3.5"}),O?"Đóng đặt tên Chi":"Đặt tên các Chi"]})]}),e.jsxs("select",{value:k,onChange:n=>ee(n.target.value),className:"w-full px-3 py-2 border border-stone-300 rounded-xl bg-white font-semibold text-stone-800",children:[e.jsxs("option",{value:"all",children:["Toàn bộ Dòng họ ",C," (",y.length," thành viên)"]}),x.map(n=>e.jsxs("option",{value:n.rootId,children:[n.label," (",n.memberIds.size," thành viên trong chi)"]},n.rootId))]}),O&&e.jsxs("div",{className:"p-3 rounded-xl bg-amber-50/80 border border-amber-300 space-y-2 text-xs",children:[e.jsx("div",{className:"font-bold text-amber-950",children:"Đặt tên chính thức cho từng Chi / Phái (áp dụng cho cả Bộ lọc & Sách in):"}),x.map(n=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center gap-1.5",children:[e.jsxs("span",{className:"text-stone-600 sm:w-48 shrink-0 font-semibold",children:["Gốc: ",n.founder.ho_ten]}),e.jsx("input",{type:"text",value:$[n.rootId]??"",onChange:g=>ae({...$,[n.rootId]:g.target.value}),placeholder:n.defaultLabel,className:"flex-1 px-2.5 py-1.5 border border-stone-300 rounded-lg bg-white text-stone-900"})]},n.rootId)),e.jsx("div",{className:"flex justify-end pt-1",children:e.jsxs("button",{type:"button",onClick:()=>void he(),className:"px-3 py-1.5 rounded-lg bg-red-800 hover:bg-red-900 text-white font-bold inline-flex items-center gap-1 cursor-pointer",children:[e.jsx($e,{className:"w-3.5 h-3.5"})," Lưu & Đồng bộ tên Chi"]})})]})]}),e.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 p-4 space-y-2.5",children:[e.jsx("div",{className:"font-bold text-red-900",children:"2. Các phần đưa vào Sách Gia Phả"}),e.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:D,onChange:n=>te(n.target.checked),className:"w-4 h-4 accent-red-800"}),e.jsx("span",{children:"Phần I: Phả ký, Tộc ước & Từ đường"})]}),e.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:F,onChange:n=>ne(n.target.checked),className:"w-4 h-4 accent-red-800"}),e.jsx("span",{children:"Phần II: Tổng quan thống kê theo Đời & danh mục các Chi"})]}),e.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:R,onChange:n=>oe(n.target.checked),className:"w-4 h-4 accent-red-800"}),e.jsx("span",{children:"Phần III: Thế thứ Phả hệ chi tiết từng hộ gia đình (Đời 1 → hết)"})]}),e.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:V,onChange:n=>ie(n.target.checked),className:"w-4 h-4 accent-red-800"}),e.jsx("span",{children:"Phụ lục: Lịch giỗ Âm lịch 12 tháng & nơi an táng"})]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-stone-700 leading-relaxed",children:["💡 ",e.jsx("strong",{children:"Vì sao dòng họ 500+ người nên dùng Sách Gia Phả A4?"})," Phả đồ treo tường 120×240cm rất đẹp để treo Nhà thờ họ (khoảng 9 đời đầu), còn từ 500+ người trở lên, xuất thành ",e.jsx("strong",{children:"Sách PDF khổ A4"})," giúp in đóng quyển phát cho từng chi/gia đình hoặc gửi file PDF qua Zalo để các cụ đọc rõ từng chữ."]})]}),e.jsxs("div",{className:"px-5 py-3.5 bg-stone-100 border-t border-stone-200 flex items-center justify-between gap-2",children:[e.jsxs("span",{className:"text-xs font-semibold text-stone-600",children:["Sẽ kết xuất: ",e.jsx("strong",{children:h.length})," thành viên"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:A,className:"px-4 py-2 rounded-xl border border-stone-300 bg-white font-semibold text-sm text-stone-700 cursor-pointer",children:"Đóng"}),e.jsxs("button",{type:"button",onClick:de,className:"px-4 py-2 rounded-xl bg-red-800 hover:bg-red-900 text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer shadow",children:[e.jsx(je,{className:"w-4 h-4"}),"Mở Sách A4 / Xuất PDF"]})]})]})]})})};export{Pe as GenealogyBookModal};
