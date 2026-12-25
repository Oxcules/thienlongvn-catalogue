/**
 * Trang structure.html – chỉ ghép các tính năng và điều hướng theo hash:
 *   structure.html          trang tổng (features/structure-overview.js)
 *   structure.html#gel      trang 1 sản phẩm (features/structure-detail.js)
 *   structure.html#term-dye trang 1 từ khoá (features/structure-term-page.js)
 * So sánh: features/structure-picker.js (chọn) + structure-compare.js (bảng) · Kiểm tra: features/structure-quiz.js · Dữ liệu: js/data/structure*.js
 */
(function (TL) {
  "use strict";

  const { $, $$ } = TL.utils;
  const { byId, pickLabel } = TL.StructureView;
  const overview = $("#st-overview");
  const detail = $("#st-product");
  const TITLE = "Product structure · Cấu trúc sản phẩm";

  /** picked: tối đa 2 id đang chọn so sánh · overviewY: chỗ đang đọc ở trang tổng, để quay lại đúng chỗ */
  const state = { picked: [], overviewY: 0 };

  /* ---------- Điều hướng ---------- */
  function route() {
    const id = location.hash.slice(1);
    const product = byId.get(id);
    const term = id.startsWith("term-") && TL.StructureTerms.byId.get(id.slice(5));
    const page = product || term;
    if (page && detail.hidden) state.overviewY = window.scrollY;
    const wasDetail = !detail.hidden;
    overview.hidden = Boolean(page);
    detail.hidden = !page;
    document.body.classList.toggle("is-product", Boolean(page));
    document.title = page ? `${page.name.join(" · ")} – Thiên Long` : TITLE;
    if (page) {
      (product ? TL.StructureDetail : TL.StructureTermPage).render(detail, page, state.picked);
      window.scrollTo(0, 0);
      return;
    }
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else if (wasDetail) window.scrollTo(0, state.overviewY);
    TL.StructureToc.update();
  }

  /* ---------- Chọn để so sánh ---------- */
  function setPicked(ids) {
    state.picked = ids;
    TL.StructureCompare.renderTray($("#st-tray"), ids);
    $$("[data-pick]").forEach((b) => {
      const on = ids.includes(b.dataset.pick);
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = pickLabel(on);
    });
  }

  function openCompare() {
    $("#st-picker").close();
    TL.StructureCompare.open(showDialog, ...state.picked);
  }

  function openPicker(family) {
    $("#st-compare").close();
    TL.StructurePicker.open(showDialog, state.picked, family);
  }

  /**
   * Chỉ so sánh trong cùng nhóm (family): bấm sang nhóm khác thì bắt đầu lại từ sản phẩm vừa bấm.
   * Cùng nhóm: bấm sản phẩm thứ 3 thì thay ô thứ 2, giữ ô đầu làm mốc.
   * Mới có 1 sản phẩm → mở khung chọn; đủ 2 → mở bảng so sánh. Bấm lúc nào cũng có bước tiếp theo.
   */
  function pick(id) {
    const [first] = state.picked;
    if (!state.picked.includes(id)) setPicked(first && byId.get(first).family === byId.get(id).family ? [first, id] : [id]);
    if (state.picked.length === 2) openCompare();
    else openPicker();
  }

  const unpick = (id) => setPicked(state.picked.filter((x) => x !== id));

  /** Trong khung chọn: bấm ô đã chọn là bỏ chọn. */
  function choose(id) {
    if (!state.picked.includes(id)) return pick(id);
    unpick(id);
    openPicker(byId.get(id).family);
  }

  /* ---------- Cửa sổ nổi ---------- */
  function showDialog(selector, html) {
    const dlg = $(selector);
    dlg.innerHTML = `<button type="button" class="st-close" data-close aria-label="Close / Đóng">${TL.icon("close")}</button><div class="st-dialog__body">${html}</div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  /* ---------- Sự kiện ---------- */
  function onClick(event) {
    if (event.target.matches("dialog")) return event.target.close(); // bấm ra nền
    const button = event.target.closest("button, a[data-close]");
    if (!button) return;
    const d = button.dataset;
    if ("close" in d) button.closest("dialog").close();
    else if ("quiz" in d) TL.StructureQuiz.open(showDialog);
    else if ("compare" in d) openCompare();
    else if ("picker" in d) openPicker();
    else if (d.family) {
      openPicker(d.family);
      $(`#st-picker [data-family="${d.family}"]`).focus();
    } else if (d.choose) choose(d.choose);
    else if (d.pick) pick(d.pick);
    else if (d.unpick) unpick(d.unpick);
    else if (d.versus) {
      setPicked(d.versus.split(","));
      openCompare();
    }
  }

  function onChange(event) {
    if ("onlyDiff" in event.target.dataset) return $("#st-compare").classList.toggle("is-diff-only", event.target.checked);
    const side = event.target.dataset.side;
    if (side === undefined) return;
    const ids = [...state.picked];
    ids[Number(side)] = event.target.value;
    setPicked(ids);
    openCompare();
    $(`#st-compare [data-side="${side}"]`).focus();
  }

  TL.SiteHeader.render($("#site-header"), {
    lang: "en",
    title: "Product structure",
    titleVi: "Cấu trúc sản phẩm",
    activePage: "structure",
    metaHtml: TL.bi(["What each product is made of, how to recognize it, and who it is for.", "Sản phẩm gồm những gì, nhận biết ra sao, hợp với khách nào."]),
  });
  TL.SiteFooter.render($("#site-footer"));
  TL.StructureOverview.render(overview);
  setPicked([]);
  document.addEventListener("click", onClick);
  document.addEventListener("change", onChange);
  history.scrollRestoration = "manual"; // route() tự đặt vị trí cuộn
  window.addEventListener("hashchange", route);
  route();
})(window.TL);
