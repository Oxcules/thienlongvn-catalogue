/**
 * So sánh 2 sản phẩm CÙNG NHÓM (family) trên structure.html: khay chọn 2 ô + cửa sổ so sánh (dòng khác nhau tô màu).
 * Khung chọn sản phẩm: features/structure-picker.js
 *   TL.StructureCompare.renderTray(element, picked)
 *   TL.StructureCompare.open(showDialog, idA, idB)
 */
(function (TL) {
  "use strict";

  const { $ } = TL.utils;
  const { bi, biText, icon } = TL;
  const { families, specNames, needs } = TL.STRUCTURE;
  const { byId, img, specRows, specCell, peersOf, btn } = TL.StructureView;
  const MAX_NEEDS = 3;

  /* ---------- Khay ở cuối màn hình ---------- */
  function renderSlot(id, order) {
    const p = byId.get(id);
    return `
      <span class="st-slot">
        <span class="st-slot__no">${order}</span><img src="${img(p.card)}" alt=""><b>${bi(p.name)}</b>
        <button type="button" data-unpick="${id}" aria-label="Remove ${biText(p.name)}">${icon("close")}</button>
      </span>`;
  }

  /** Ô còn trống là nút mở khung chọn, nhắc đúng nhóm: "Add another writing pen". */
  function renderEmptySlot(firstId) {
    const [en, vi] = families[byId.get(firstId).family];
    return `<button type="button" class="st-slot st-slot--empty" data-picker><span class="st-slot__no">${icon("plus")}</span>${bi([`Add another ${en}`, `Thêm một ${vi}`])}</button>`;
  }

  function renderTray(tray, picked) {
    tray.hidden = !picked.length;
    document.body.classList.toggle("has-tray", !tray.hidden);
    if (tray.hidden) return;
    tray.innerHTML = `
      ${renderSlot(picked[0], 1)}
      ${picked[1] ? renderSlot(picked[1], 2) : renderEmptySlot(picked[0])}
      ${
        picked[1]
          ? `<button type="button" class="st-btn st-btn--main" data-compare>${btn(["See comparison", "Xem so sánh"], "compare", "arrow")}</button>`
          : `<button type="button" class="st-btn st-btn--main" data-picker>${btn(["Choose the second", "Chọn loại thứ hai"], "", "arrow")}</button>`
      }`;
  }

  /* ---------- Cửa sổ so sánh ---------- */
  function renderHead(current, other, side) {
    const options = [current, ...peersOf(current)]
      .filter((p) => p.id !== other.id)
      .map((p) => `<option value="${p.id}"${p.id === current.id ? " selected" : ""}>${biText(p.name)}</option>`)
      .join("");
    return `
      <th scope="col">
        <img src="${img(current.card)}" alt="">
        <select data-side="${side}" aria-label="Product ${side + 1}">${options}</select>
        ${bi(current.hook)}
      </th>`;
  }

  /** "Choose gel when the customer says…" lấy từ bảng nhu cầu của trang tổng. */
  function renderChoose(p) {
    const says = needs.filter((n) => n.pick === p.id).slice(0, MAX_NEEDS);
    return `
      <div class="st-choose">
        <h3>${bi([`Choose ${p.name[0].toLowerCase()} when`, `Chọn ${p.name[1].toLowerCase()} khi khách nói`])}</h3>
        ${says.length ? `<ul>${says.map((n) => `<li>${bi(n.say)}</li>`).join("")}</ul>` : bi(p.hook)}
        <a class="st-btn" href="#${p.id}" data-close>${btn(["Open the page", "Mở trang chi tiết"], "", "arrow")}</a>
      </div>`;
  }

  function open(showDialog, idA, idB) {
    const dialog = $("#st-compare");
    const a = byId.get(idA);
    const b = byId.get(idB);
    const rows = specRows(a, b);
    const count = rows.filter((r) => r.diff).length;
    const onlyDiff = count && dialog.classList.contains("is-diff-only");
    dialog.classList.toggle("is-diff-only", Boolean(onlyDiff));
    showDialog(
      "#st-compare",
      `<h2>${bi(["Compare", "So sánh"])}</h2>
       <div class="st-compare__bar">
         <p class="st-note"><span class="st-key"></span>${bi([`Different: ${count}`, `Khác nhau: ${count} thông số`])}</p>
         ${count ? `<label class="st-switch"><input type="checkbox" data-only-diff${onlyDiff ? " checked" : ""}><span></span>${bi(["Show differences only", "Chỉ hiện điểm khác nhau"])}</label>` : ""}
         <button type="button" class="st-btn st-btn--compare" data-picker>${btn(["Choose others", "Chọn loại khác"], "grid")}</button>
       </div>
       <table class="st-table">
         <thead><tr>${renderHead(a, b, 0)}${renderHead(b, a, 1)}</tr></thead>
         ${rows
           .map(
             (r) => `
           <tbody class="${r.diff ? "is-diff" : ""}">
             <tr class="st-table__name"><th scope="rowgroup" colspan="2">${bi(specNames[r.key])}</th></tr>
             <tr><td>${specCell(r.left)}</td><td>${specCell(r.right)}</td></tr>
           </tbody>`,
           )
           .join("")}
       </table>
       <div class="st-chooses">${renderChoose(a)}${renderChoose(b)}</div>`,
    );
    TL.StructureTerms.decorate(dialog);
  }

  TL.StructureCompare = { renderTray, open };
})(window.TL);
