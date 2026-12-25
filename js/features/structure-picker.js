/**
 * Khung chọn 2 sản phẩm để so sánh trên structure.html: chọn nhóm → chọn sản phẩm.
 * Chọn xong sản phẩm 1 thì mỗi ô còn lại báo trước khác nhau mấy điểm, ở thông số nào.
 *   TL.StructurePicker.open(showDialog, picked, familyId)
 */
(function (TL) {
  "use strict";

  const { bi } = TL;
  const { families, products, specNames } = TL.STRUCTURE;
  const { byId, img, specRows, btn } = TL.StructureView;
  const MAX_NAMES = 3;

  const membersOf = (family) => products.filter((p) => p.family === family);

  /** "9 differences: Ink base, Colorant, Colors…" so với sản phẩm đã chọn đầu tiên. */
  function renderGap(first, p) {
    const diffs = specRows(first, p).filter((r) => r.diff).map((r) => specNames[r.key]);
    if (!diffs.length) return `<span class="st-pick__gap is-none">${bi(["No shared data to compare yet", "Chưa có số liệu chung để so"])}</span>`;
    const names = (i) => diffs.slice(0, MAX_NAMES).map((n) => n[i]).join(", ") + (diffs.length > MAX_NAMES ? "…" : "");
    return `<span class="st-pick__gap">${bi([`${diffs.length} different: ${names(0)}`, `Khác ${diffs.length} điểm: ${names(1)}`])}</span>`;
  }

  function renderTile(p, picked) {
    const order = picked.indexOf(p.id);
    const first = byId.get(picked[0]);
    const gap = first && first.family === p.family && order < 0 ? renderGap(first, p) : "";
    return `
      <button type="button" class="st-pick" data-choose="${p.id}" aria-pressed="${order >= 0}">
        <span class="st-pick__no">${order >= 0 ? order + 1 : TL.icon("plus")}</span>
        <span class="st-pick__img"><img src="${img(p.card)}" alt=""></span>
        <b>${bi(p.name)}</b>
        ${gap || bi(p.hook)}
      </button>`;
  }

  function open(showDialog, picked, family) {
    const current = family || (picked[0] ? byId.get(picked[0]).family : Object.keys(families)[0]);
    const first = byId.get(picked[0]);
    const tabs = Object.keys(families)
      .map((id) => {
        const members = membersOf(id);
        return `
          <button type="button" class="st-tab" data-family="${id}" aria-pressed="${id === current}">
            <img src="${img(members[0].card)}" alt="">${bi(families[id].map((n) => n[0].toUpperCase() + n.slice(1)))}<span class="st-chip__count">${members.length}</span>
          </button>`;
      })
      .join("");
    const hint = !first
      ? ["Choose the first product.", "Chọn sản phẩm thứ nhất."]
      : picked[1]
        ? ["Choose another product to replace number 2.", "Chọn sản phẩm khác để thay số 2."]
        : first.family === current
          ? [`Now choose what to compare with ${first.name[0].toLowerCase()}.`, `Chọn tiếp loại muốn so với ${first.name[1].toLowerCase()}.`]
          : ["Another group: your choice will start again here.", "Nhóm khác: chọn ở đây là bắt đầu lại từ đầu."];
    showDialog(
      "#st-picker",
      `<h2>${bi(["Choose 2 products to compare", "Chọn 2 sản phẩm để so sánh"])}</h2>
       <div class="st-tabs" role="group" aria-label="Product groups / Nhóm sản phẩm">${tabs}</div>
       <p class="st-pick__hint" aria-live="polite"><span>${picked.length}/2</span>${bi(hint)}</p>
       <div class="st-picks">${membersOf(current).map((p) => renderTile(p, picked)).join("")}</div>
       ${picked[1] ? `<div class="st-actions st-actions--end"><button type="button" class="st-btn st-btn--main" data-compare>${btn(["See comparison", "Xem so sánh"], "compare", "arrow")}</button></div>` : ""}`,
    );
  }

  TL.StructurePicker = { open };
})(window.TL);
