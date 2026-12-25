import{$ as ie,b as oe,a0 as ae,a7 as se,a8 as re,j as t,a9 as ce}from"./index-BInFHQCC.js";import{a as f,ae as de,X as he,at as le,ao as pe,af as ge}from"./vendor-icons-okVU2Tdv.js";import"./vendor-react-CG2lXBIt.js";import"./vendor-supabase-ptLrTJHV.js";const me="Tổ tông công đức thiên niên thịnh",be="Tử hiếu tôn hiền vạn đại vinh";function i(p){return String(p??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ue(p){const s=(p||"").trim().replace(/\s+/g," ");if(!s)return{given:"",letter:"#"};const d=s.split(" "),v=d[d.length-1]||s,g=v.charAt(0).toLocaleUpperCase("vi-VN"),m=oe(g).toUpperCase();if(g==="Đ")return{given:v,letter:"Đ"};const y=m.charAt(0);return{given:v,letter:y>="A"&&y<="Z"?y:"#"}}function xe(p,s){const d=[],v=new Set([p.id]);let g=p.id_bo?s.get(p.id_bo):void 0;for(;g&&!v.has(g.id);)v.add(g.id),d.unshift(g),g=g.id_bo?s.get(g.id_bo):void 0;return d.length<=1?"":d.map(m=>`Đ${m.doi}: ${m.ho_ten}`).join(" → ")}function fe(p){var V,K,U;const{scopedMembers:s,branches:d,memberToChiId:v,selectedBranch:g,settings:m,history:y,avatarUrls:$,incPhaKy:N,incStats:X,incFamilies:D,incAvatars:z,incLunarGraves:B,incNameIndex:Q}=p,C=(((V=m==null?void 0:m.ten_ho)==null?void 0:V.trim())||"LÊ").toLocaleUpperCase("vi-VN"),J=((K=m==null?void 0:m.cau_doi_trai)==null?void 0:K.trim())||me,F=((U=m==null?void 0:m.cau_doi_phai)==null?void 0:U.trim())||be,Y=p.todayStr||new Date().toLocaleDateString("vi-VN"),_=new Map(s.map(o=>[o.id,o])),P=s.reduce((o,n)=>Math.max(o,n.doi),1),H=s.filter(o=>o.trang_thai==="con_song").length,W=s.length-H,w=new Map,T=new Map;for(const o of s)o.vai_tro==="vo_dau"&&o.id_chong&&_.has(o.id_chong)?(w.has(o.id_chong)||w.set(o.id_chong,[]),w.get(o.id_chong).push(o)):o.id_bo&&_.has(o.id_bo)&&(T.has(o.id_bo)||T.set(o.id_bo,[]),T.get(o.id_bo).push(o));const u=new Map;for(const o of s)o.vai_tro==="vo_dau"&&o.id_chong&&_.has(o.id_chong)||(u.has(o.doi)||u.set(o.doi,[]),u.get(o.doi).push(o));const O=new Map(d.map(o=>[o.rootId,o])),{byMonth:x}=ie(s);let E="";if(X){const o=Array.from({length:P},(r,h)=>h+1).map(r=>{const h=s.filter(b=>b.doi===r),a=h.filter(b=>b.vai_tro==="xuat_dinh").length,e=h.filter(b=>b.vai_tro==="con_gai").length,l=h.filter(b=>b.vai_tro==="vo_dau").length;return`<tr><td>Đời thứ ${r}</td><td>${a}</td><td>${e}</td><td>${l}</td><td><b>${h.length}</b></td></tr>`}).join(""),n=d.map(r=>`<tr><td><b>${i(r.label)}</b></td><td>Đời ${r.founder.doi}</td><td>${r.memberIds.size} người</td></tr>`).join("");E=`
      <section class="chapter">
        <h2>PHẦN ${N?"II":"I"} — TỔNG QUAN THỐNG KÊ &amp; CÁC CHI PHÁI</h2>
        <p>Tổng số thành viên trong ấn bản: <b>${s.length} người</b> (${P} đời • ${H} còn sống • ${W} đã mất).</p>
        ${d.length>0?`
          <h3>1. Danh mục các Chi / Phái</h3>
          <table>
            <thead><tr><th>Tên Chi / Phái</th><th>Đời phân chi</th><th>Tổng nhân sự (gồm dâu/con cháu)</th></tr></thead>
            <tbody>${n}</tbody>
          </table>
        `:""}
        <h3>2. Thống kê theo từng Đời</h3>
        <table>
          <thead><tr><th>Thế thứ</th><th>Suất đinh (Nam)</th><th>Con gái</th><th>Vợ / Con dâu</th><th>Tổng cộng</th></tr></thead>
          <tbody>${o}</tbody>
        </table>
      </section>
    `}let k="";D&&(k=`
      <section class="chapter">
        <h2>PHẦN PHẢ HỆ CHI TIẾT THEO TỪNG ĐỜI</h2>
        ${[...u.keys()].sort((r,h)=>r-h).map(r=>{const h=u.get(r).slice().sort((e,l)=>e.thu_tu-l.thu_tu||e.id.localeCompare(l.id)),a=h.map(e=>{var ee;const l=e.id_bo?_.get(e.id_bo):void 0,b=e.id_me?_.get(e.id_me):void 0,Z=v.get(e.id),S=Z?(ee=O.get(Z))==null?void 0:ee.label:"",j=(w.get(e.id)??[]).slice().sort((c,A)=>c.thu_tu-A.thu_tu),M=(T.get(e.id)??[]).slice().sort((c,A)=>c.thu_tu-A.thu_tu),q=e.doi>=3?xe(e,_):"",G=z?$==null?void 0:$.get(e.id):void 0,I=[];return e.nam_sinh&&I.push(`Sinh: ${i(e.nam_sinh)}`),e.trang_thai==="da_mat"?(I.push(`Mất: ${i(e.ngay_mat||"Đã mất")}`),e.ngay_gio_am&&I.push(`Giỗ âm: <b>${i(e.ngay_gio_am)}</b>`),e.noi_an_tang&&I.push(`An táng: ${i(e.noi_an_tang)}`)):I.push("Còn sống"),`
              <div class="entry" id="entry-${i(e.id)}">
                <div class="entry-row">
                  ${G?`<div class="entry-portrait-wrap"><img src="${i(G)}" alt="${i(e.ho_ten)}" class="entry-portrait" /></div>`:""}
                  <div class="entry-body">
                    <div class="entry-head">
                      <div>
                        <span class="entry-name">${i(e.ho_ten)}</span>
                        ${e.biet_danh?`<span class="entry-alias"> (${i(e.biet_danh)})</span>`:""}
                      </div>
                      <span class="entry-meta">Mã: ${i(e.id)} • Đời ${e.doi} • Thứ ${e.thu_tu}${S?` • ${i(S)}`:""}</span>
                    </div>
                    ${q?`<div class="entry-lineage"><b>Mạch nguồn:</b> ${i(q)} → <b>${i(e.ho_ten)}</b></div>`:""}
                    ${l?`<div class="entry-line"><b>Thân phụ / Nối dòng:</b> <a href="#entry-${i(l.id)}" class="book-ref">${i(l.ho_ten)}</a> (Đời ${l.doi})${b&&b.id!==l.id?` — <b>Thân mẫu:</b> ${i(b.ho_ten)}`:""}</div>`:""}
                    <div class="entry-line">${I.join(" • ")}</div>
                    ${e.thong_tin_chong?`<div class="entry-line"><b>Nhà chồng:</b> ${i(e.thong_tin_chong)}</div>`:""}
                    ${e.ghi_chu?`<div class="entry-line"><b>Ghi chú:</b> ${i(e.ghi_chu)}</div>`:""}
                    ${j.length?`<div class="entry-sub"><b>Phối ngẫu (${j.length}):</b><ul>${j.map((c,A)=>{const te=z?$==null?void 0:$.get(c.id):void 0,ne=[c.nam_sinh?`Sinh ${i(c.nam_sinh)}`:"",c.trang_thai==="da_mat"?`Mất ${i(c.ngay_mat||"Đã mất")}`:"Còn sống",c.ngay_gio_am?`Giỗ âm ${i(c.ngay_gio_am)}`:"",c.noi_an_tang?`Mộ: ${i(c.noi_an_tang)}`:""].filter(Boolean).join(" • ");return`<li id="entry-${i(c.id)}">${te?`<img src="${i(te)}" alt="${i(c.ho_ten)}" class="spouse-mini-avatar" />`:""}<b>${j.length>1?`Vợ ${A+1}: `:""}${i(c.ho_ten)}</b>${c.biet_danh?` (${i(c.biet_danh)})`:""}${ne?` — ${ne}`:""}${c.ghi_chu?` (${i(c.ghi_chu)})`:""}</li>`}).join("")}</ul></div>`:""}
                    ${M.length?`<div class="entry-sub"><b>Các con (${M.length}):</b> <ol>${M.map(c=>`<li><a href="#entry-${i(c.id)}" class="book-ref"><b>${i(c.ho_ten)}</b></a> (${c.vai_tro==="con_gai"?"Con gái":"Con trai"}${c.nam_sinh?`, sinh ${i(c.nam_sinh)}`:""} — Đời ${c.doi})</li>`).join("")}</ol></div>`:""}
                  </div>
                </div>
              </div>
            `}).join("");return`
          <div class="doi-section">
            <h3 class="doi-banner">ĐỜI THỨ ${r} (${h.length} hồ sơ gia đình)</h3>
            ${a}
          </div>
        `}).join("")}
      </section>
    `);let L="";B&&(L=`
      <section class="chapter">
        <h2>PHỤ LỤC — LỊCH GIỖ ÂM LỊCH 12 THÁNG &amp; MỘ PHẦN</h2>
        ${[1,2,3,4,5,6,7,8,9,10,11,12].filter(n=>x[n]&&x[n].length>0).map(n=>`
        <div style="margin-bottom:10px;break-inside:avoid">
          <b>${i(ae[n])} (${x[n].length} ngày giỗ):</b>
          <ul>
            ${x[n].map(r=>`<li>Ngày <b>${i(r.member.ngay_gio_am)}</b> ÂL: <a href="#entry-${i(r.member.id)}" class="book-ref"><b>${i(r.member.ho_ten)}</b></a> (Đời ${r.member.doi})${r.member.noi_an_tang?` — Mộ tại: ${i(r.member.noi_an_tang)}`:""}</li>`).join("")}
          </ul>
        </div>
      `).join("")||"<p>Chưa có dữ liệu ngày giỗ âm lịch.</p>"}
      </section>
    `);let R="";if(Q&&s.length>0){const o=s.map(a=>{var G;const{given:e,letter:l}=ue(a.ho_ten),b=v.get(a.id),Z=b&&((G=O.get(b))==null?void 0:G.label)||"",S=a.id_bo?_.get(a.id_bo):void 0,j=a.vai_tro==="vo_dau"&&a.id_chong?_.get(a.id_chong):void 0,M=j?j.id:a.id,q=j?`Phối ngẫu ông ${j.ho_ten}`:S?`Con ông ${S.ho_ten}`:a.doi===1?"Thủy Tổ Đời 1":"Chưa nối nhánh";return{m:a,given:e,letter:l,chiLabel:Z,relationHint:q,anchorId:M}}).sort((a,e)=>a.given.localeCompare(e.given,"vi")||a.m.doi-e.m.doi||a.m.ho_ten.localeCompare(e.m.ho_ten,"vi")),n=new Map;for(const a of o)n.has(a.letter)||n.set(a.letter,[]),n.get(a.letter).push(a);R=`
      <section class="chapter">
        <h2>BẢNG CHỈ MỤC TRA CỨU NHANH THEO TÊN (A – Z)</h2>
        <p style="font-size:10.5pt;color:#57534e;margin-bottom:10px">
          Xếp theo vần <b>Tên chính tiếng Việt</b> giúp các bậc cao niên đọc bản in giấy tra nhanh từng người thuộc <b>Đời thứ mấy, Chi nào, Con ông nào</b> (trên file PDF điện thoại có thể bấm trực tiếp vào tên để nhảy tới hồ sơ).
        </p>
        ${[...n.keys()].sort((a,e)=>a.localeCompare(e,"vi")).map(a=>{const e=n.get(a).map(l=>`<div class="idx-item"><a href="#entry-${i(l.anchorId)}" class="book-ref"><b>${i(l.m.ho_ten)}</b></a>${l.m.nam_sinh?` (${i(l.m.nam_sinh)})`:""} — <span class="idx-meta">Đời ${l.m.doi}${l.chiLabel?` • ${i(l.chiLabel)}`:""} • ${i(l.relationHint)}</span></div>`).join("");return`
          <div class="idx-group">
            <div class="idx-letter">Vần ${i(a)} (${n.get(a).length})</div>
            <div class="idx-grid">${e}</div>
          </div>
        `}).join("")}
      </section>
    `}return`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Sách Gia Phả Họ ${i(C)}${g?` - ${i(g.label)}`:""}</title>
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
      padding: 9px 0;
      break-inside: avoid;
    }
    .entry-row { display: flex; align-items: flex-start; gap: 11px; }
    .entry-portrait-wrap { shrink: 0; padding-top: 2px; }
    .entry-portrait {
      width: 56px; height: 70px; object-fit: cover;
      border: 1.5px solid #b45309; border-radius: 4px;
      background: #f5efe4;
    }
    .spouse-mini-avatar {
      width: 24px; height: 28px; object-fit: cover;
      border: 1px solid #b45309; border-radius: 3px;
      vertical-align: middle; margin-right: 5px;
    }
    .entry-body { flex: 1; min-width: 0; }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px; }
    .entry-name { font-size: 12.5pt; font-weight: 700; color: #7f1d1d; }
    .entry-alias { font-style: italic; color: #78350f; }
    .entry-meta { font-size: 9.5pt; color: #57534e; }
    .entry-lineage {
      font-size: 9.8pt; color: #78350f; background: #fbf5ea;
      border-left: 2px solid #d97706; padding: 2px 7px; margin: 3px 0;
    }
    .entry-line { font-size: 10.8pt; margin-top: 2px; }
    .entry-sub { font-size: 10.5pt; margin-top: 4px; }
    .entry-sub ul, .entry-sub ol { margin: 2px 0 2px 20px; padding: 0; }
    .book-ref { color: inherit; text-decoration: none; }
    .book-ref:hover { text-decoration: underline; color: #7f1d1d; }
    .idx-group { margin-bottom: 10px; }
    .idx-letter {
      font-weight: 700; font-size: 11pt; color: #7f1d1d;
      background: #fdf2e9; border-bottom: 1px solid #d6c7b2;
      padding: 2px 8px; margin-bottom: 4px;
    }
    .idx-grid {
      display: grid; grid-template-columns: 1fr 1fr; column-gap: 16px; row-gap: 3px;
      font-size: 9.8pt;
    }
    .idx-item { break-inside: avoid; line-height: 1.38; }
    .idx-meta { color: #57534e; font-size: 9.2pt; }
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
    <span>📖 Bản xem trước <b>Sách Gia Phả Họ ${i(C)}</b> (${s.length} thành viên) — Bấm nút bên phải rồi chọn <b>Save as PDF (Lưu dưới dạng PDF)</b> hoặc máy in A4.</span>
    <button onclick="window.print()">🖨️ In Sách A4 / Lưu PDF</button>
  </div>
  <div class="book-wrap">
    <div class="cover">
      <div class="cover-sub">Gia Tộc Truyền Thừa • Phả Hệ Lưu Phương</div>
      <div>
        <div class="cover-title">GIA PHẢ DÒNG TỘC HỌ ${i(C)}</div>
        ${g?`<div class="cover-branch">${i(g.label)}</div>`:'<div class="cover-branch">Ấn Bản Toàn Tộc</div>'}
        <div class="couplets">
          <div>“${i(J)}”</div>
          <div>“${i(F)}”</div>
        </div>
      </div>
      <div style="font-size:11pt;color:#44403c">
        Quy mô ấn bản: ${s.length} thành viên • ${P} Đời<br/>
        Ngày xuất bản: ${i(Y)}
      </div>
    </div>

    ${N?`<section class="chapter">
            <h2>PHẦN I — PHẢ KÝ, TỘC ƯỚC &amp; TỪ ĐƯỜNG</h2>
            <h3>1. Phả ký — Nguồn gốc &amp; Lịch sử dòng họ</h3>
            <div class="pre-block">${i(y.pha_ky)}</div>
            <h3>2. Tộc ước &amp; Gia huấn</h3>
            <div class="pre-block">${i(y.toc_uoc)}</div>
            <h3>3. Nhà thờ họ &amp; Ngày Giỗ Tổ</h3>
            <div class="pre-block">${i(y.nha_tho)}</div>
          </section>`:""}

    ${E}
    ${k}
    ${L}
    ${R}
  </div>
</body>
</html>`}function ve(p){if(p&&(p.pha_ky||p.toc_uoc||p.nha_tho))return{pha_ky:p.pha_ky||"",toc_uoc:p.toc_uoc||"",nha_tho:p.nha_tho||""};try{const s=localStorage.getItem("gia_pha_ho_le_pha_ky_v1");if(s){const d=JSON.parse(s);return{pha_ky:d.pha_ky||"",toc_uoc:d.toc_uoc||"",nha_tho:d.nha_tho||""}}}catch{}return{pha_ky:"Dòng tộc Họ Lê (Miền Trung) khởi nguồn từ Cụ Thủy Tổ Đời thứ 1.",toc_uoc:"Con cháu trong họ kính trên nhường dưới, đoàn kết giữ gìn nền nếp gia phong.",nha_tho:"Cập nhật trong mục Phả ký & Tộc ước trên thanh công cụ."}}const je=({open:p,members:s,settings:d,avatarUrls:v,role:g,onSaveChiNames:m,onClose:y,onChiNamesUpdated:$})=>{var o;const[N,X]=f.useState("all"),[D,z]=f.useState(!0),[B,Q]=f.useState(!0),[C,J]=f.useState(!0),[F,Y]=f.useState(!0),[_,P]=f.useState(!0),[H,W]=f.useState(!0),[w,T]=f.useState(!1),[u,O]=f.useState(()=>d!=null&&d.chi_custom_names&&Object.keys(d.chi_custom_names).length>0?d.chi_custom_names:se()),{branches:x,memberToChiId:E}=f.useMemo(()=>re(s,u),[s,u]),k=f.useMemo(()=>s.filter(n=>n.hien_thi_in!==!1),[s]),L=f.useMemo(()=>{if(N==="all")return k;const n=x.find(e=>e.rootId===N);if(!n)return k;const r=new Map(k.map(e=>[e.id,e])),h=new Set;let a=n.founder.id_bo?r.get(n.founder.id_bo):void 0;for(;a&&!h.has(a.id);){h.add(a.id);for(const e of k)e.vai_tro==="vo_dau"&&e.id_chong===a.id&&h.add(e.id);a=a.id_bo?r.get(a.id_bo):void 0}return k.filter(e=>n.memberIds.has(e.id)||h.has(e.id))},[k,N,x]);if(!p)return null;const R=(((o=d==null?void 0:d.ten_ho)==null?void 0:o.trim())||"LÊ").toLocaleUpperCase("vi-VN"),V=x.find(n=>n.rootId===N),K=async()=>{ce(u),m&&await m(u),T(!1),$==null||$()},U=()=>{const n=ve(d),r=fe({scopedMembers:L,branches:x,memberToChiId:E,selectedBranch:V,settings:d,history:n,avatarUrls:v,incPhaKy:D,incStats:B,incFamilies:C,incAvatars:F,incLunarGraves:_,incNameIndex:H}),h=window.open("","_blank");if(!h){alert("Trình duyệt đã chặn cửa sổ bật lên (pop-up). Vui lòng cho phép mở tab mới để xuất Sách PDF.");return}h.document.open(),h.document.write(r),h.document.close()};return t.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-[1px]",children:t.jsxs("div",{className:"bg-[#fdfaf3] w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border border-amber-900/20 overflow-hidden flex flex-col",children:[t.jsxs("div",{className:"px-5 py-4 bg-gradient-to-r from-red-900 via-red-800 to-stone-900 text-white flex items-center justify-between",children:[t.jsxs("div",{className:"flex items-center gap-2.5",children:[t.jsx(de,{className:"w-6 h-6 text-amber-300"}),t.jsxs("div",{children:[t.jsx("h2",{className:"text-lg font-bold",children:"Xuất Sách Gia Phả Đóng Quyển (A4 / PDF)"}),t.jsx("p",{className:"text-xs text-amber-100/90",children:"Chuẩn sách đặt tại Từ đường 500+ người — có Ảnh thờ, Mạch nguồn phả hệ & Chỉ mục tra cứu A–Z"})]})]}),t.jsx("button",{type:"button",onClick:y,className:"p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer",children:t.jsx(he,{className:"w-5 h-5"})})]}),t.jsxs("div",{className:"flex-1 overflow-y-auto p-5 space-y-4 text-sm",children:[t.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 p-4 space-y-3",children:[t.jsxs("div",{className:"flex items-center justify-between gap-2",children:[t.jsx("label",{className:"font-bold text-red-900",children:"1. Chọn phạm vi ấn bản (Toàn họ hoặc riêng từng Chi)"}),g==="admin"&&x.length>0&&t.jsxs("button",{type:"button",onClick:()=>T(n=>!n),className:"px-2.5 py-1 rounded-lg border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold inline-flex items-center gap-1 cursor-pointer",children:[t.jsx(le,{className:"w-3.5 h-3.5"}),w?"Đóng đặt tên Chi":"Đặt tên các Chi"]})]}),t.jsxs("select",{value:N,onChange:n=>X(n.target.value),className:"w-full px-3 py-2 border border-stone-300 rounded-xl bg-white font-semibold text-stone-800",children:[t.jsxs("option",{value:"all",children:["Toàn bộ Dòng họ ",R," (",k.length," thành viên)"]}),x.map(n=>t.jsxs("option",{value:n.rootId,children:[n.label," (",n.memberIds.size," thành viên trong chi)"]},n.rootId))]}),w&&t.jsxs("div",{className:"p-3 rounded-xl bg-amber-50/80 border border-amber-300 space-y-2 text-xs",children:[t.jsx("div",{className:"font-bold text-amber-950",children:"Đặt tên chính thức cho từng Chi / Phái (áp dụng cho cả Bộ lọc & Sách in):"}),x.map(n=>t.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center gap-1.5",children:[t.jsxs("span",{className:"text-stone-600 sm:w-48 shrink-0 font-semibold",children:["Gốc: ",n.founder.ho_ten]}),t.jsx("input",{type:"text",value:u[n.rootId]??"",onChange:r=>O({...u,[n.rootId]:r.target.value}),placeholder:n.defaultLabel,className:"flex-1 px-2.5 py-1.5 border border-stone-300 rounded-lg bg-white text-stone-900"})]},n.rootId)),t.jsx("div",{className:"flex justify-end pt-1",children:t.jsxs("button",{type:"button",onClick:()=>void K(),className:"px-3 py-1.5 rounded-lg bg-red-800 hover:bg-red-900 text-white font-bold inline-flex items-center gap-1 cursor-pointer",children:[t.jsx(pe,{className:"w-3.5 h-3.5"})," Lưu & Đồng bộ tên Chi"]})})]})]}),t.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 p-4 space-y-2.5",children:[t.jsx("div",{className:"font-bold text-red-900",children:"2. Các phần đưa vào Sách Gia Phả"}),t.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[t.jsx("input",{type:"checkbox",checked:D,onChange:n=>z(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"Phần I: Phả ký, Tộc ước & Từ đường"})]}),t.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[t.jsx("input",{type:"checkbox",checked:B,onChange:n=>Q(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"Phần II: Tổng quan thống kê theo Đời & danh mục các Chi"})]}),t.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[t.jsx("input",{type:"checkbox",checked:C,onChange:n=>J(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"Phần III: Thế thứ Phả hệ chi tiết từng hộ gia đình (kèm dòng Mạch nguồn từ Cụ Tổ)"})]}),t.jsxs("label",{className:"flex items-center gap-2.5 pl-6 cursor-pointer text-stone-700",children:[t.jsx("input",{type:"checkbox",checked:F,disabled:!C,onChange:n=>Y(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"In kèm Ảnh thờ / Chân dung các cụ bên cạnh từng hồ sơ gia đình"})]}),t.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[t.jsx("input",{type:"checkbox",checked:_,onChange:n=>P(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"Phụ lục 1: Lịch giỗ Âm lịch 12 tháng & nơi an táng"})]}),t.jsxs("label",{className:"flex items-center gap-2.5 cursor-pointer",children:[t.jsx("input",{type:"checkbox",checked:H,onChange:n=>W(n.target.checked),className:"w-4 h-4 accent-red-800"}),t.jsx("span",{children:"Phụ lục 2: Bảng Chỉ Mục Tra Cứu Nhanh Theo Tên (A – Z) ở cuối sách"})]})]}),t.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-stone-700 leading-relaxed",children:["💡 ",t.jsx("strong",{children:"Chuẩn sách lưu Từ đường:"})," Phả đồ treo tường 120×240cm phù hợp treo trang trọng tại Nhà thờ họ, còn với quy mô 500+ người, xuất thành ",t.jsx("strong",{children:"Sách PDF khổ A4"})," (kèm Mạch nguồn trực hệ & Bảng tra cứu vần A–Z cuối sách) giúp in đóng quyển đặt trên án thư hoặc gửi qua Zalo để các bậc cao niên tra cứu thuận tiện nhất."]})]}),t.jsxs("div",{className:"px-5 py-3.5 bg-stone-100 border-t border-stone-200 flex items-center justify-between gap-2",children:[t.jsxs("span",{className:"text-xs font-semibold text-stone-600",children:["Sẽ kết xuất: ",t.jsx("strong",{children:L.length})," thành viên"]}),t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx("button",{type:"button",onClick:y,className:"px-4 py-2 rounded-xl border border-stone-300 bg-white font-semibold text-sm text-stone-700 cursor-pointer",children:"Đóng"}),t.jsxs("button",{type:"button",onClick:U,className:"px-4 py-2 rounded-xl bg-red-800 hover:bg-red-900 text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer shadow",children:[t.jsx(ge,{className:"w-4 h-4"}),"Mở Sách A4 / Xuất PDF"]})]})]})]})})};export{je as GenealogyBookModal};
