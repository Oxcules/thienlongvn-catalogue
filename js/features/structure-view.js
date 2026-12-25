/**
 * Mảnh giao diện dùng chung cho trang tổng, trang sản phẩm và cửa sổ so sánh của structure.html.
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;
  const { bi, biText, icon } = TL;
  const { products, specNames } = TL.STRUCTURE;

  const byId = new Map(products.map((p) => [p.id, p]));
  const img = (path) => url(`image/structure/${path}`);

  /**
   * Khung 1 mục: số thứ tự (CSS tự đếm) + tiêu đề + nội dung. `short` là tên ngắn trên thanh mục lục.
   * tone = màu theo loại nội dung: "learn" cấu tạo · "sell" bán hàng · "compare" so sánh · "ref" tra cứu
   */
  const section = ({ id = "", tone, short, title, html }) =>
    html
      ? `<section class="st-section" data-tone="${tone}" data-en="${escapeHtml(short[0])}" data-vi="${escapeHtml(short[1])}"${id ? ` id="${id}"` : ""}>
          <header class="st-section__head"><h2>${bi(title)}</h2></header>
          <div class="st-section__body">${html}</div>
        </section>`
      : "";

  /** Khối con trong 1 mục: tiêu đề nhỏ + nội dung. */
  const block = (title, html, modifier = "") => (html ? `<div class="st-block ${modifier}"><h3>${bi(title)}</h3>${html}</div>` : "");

  /** Lưới thẻ: mỗi ý 1 thẻ, tên ở trên, giải thích ở dưới. numbered = đánh số từng thẻ. */
  const cards = (items, numbered = false) =>
    `<${numbered ? "ol" : "ul"} class="st-cards${numbered ? " st-cards--numbered" : ""}">${items
      .map((x) => `<li><b>${bi(x.name)}</b>${x.text ? bi(x.text) : ""}</li>`)
      .join("")}</${numbered ? "ol" : "ul"}>`;

  /** Mã hàng trong catalogue thuộc loại sản phẩm này. */
  const modelsOf = (p) =>
    TL.CATALOGUE.filter((item) => (p.cates || []).includes(item.cate) || (p.codes || []).includes(item.code));

  /** Các dòng thông số của 2 sản phẩm; bỏ dòng cả hai cùng không có. */
  function specRows(a, b) {
    return Object.keys(specNames)
      .filter((key) => a.specs[key] || b.specs[key])
      .map((key) => {
        const left = a.specs[key];
        const right = b.specs[key];
        return { key, left, right, diff: Boolean(left && right && String(left) !== String(right)) };
      });
  }

  const specCell = (value) => (value ? bi(value) : `<span class="st-none">${bi(["No data", "Chưa có dữ liệu"])}</span>`);

  /** Ảnh ruột bút thật, có số chỉ vào từng bộ phận. */
  function refillPhoto(p, src = p.inside.photo, pins = p.inside.pins) {
    const marks = (pins || []).map((x, i) => `<span class="st-pin" style="left:${x}%">${i + 1}</span>`).join("");
    return `<div class="st-refill${marks ? " has-pins" : ""}">${marks}<img src="${img(src)}" alt="${biText(p.name)}"></div>`;
  }

  /** Danh sách bộ phận. Bộ phận có số trên ảnh thì đánh số, còn lại nằm bên trong nên không có số. */
  function partList(parts, pinCount = 0) {
    return `<ul class="st-parts">${parts
      .map(
        (x, i) => `
        <li>${i < pinCount ? `<span class="st-num">${i + 1}</span>` : ""}
          <div><b>${bi(x.name)}</b>${bi(x.text)}</div></li>`,
      )
      .join("")}</ul>`;
  }

  /** Các loại so sánh được với p (cùng family, không tính chính nó). */
  const peersOf = (p) => products.filter((x) => p.family && x.family === p.family && x.id !== p.id);

  /** Ruột của nút: biểu tượng đầu (tuỳ chọn) + chữ 2 dòng + biểu tượng cuối trong ô tròn (tuỳ chọn). */
  const btn = (label, start = "", end = "") =>
    `${start ? icon(start) : ""}${bi(label)}${end ? `<span class="st-btn__end">${icon(end)}</span>` : ""}`;

  /** Tên loại bút phía trên ảnh ruột: là nút mở trang của loại đó. isCurrent = đang ở chính trang đó. */
  const sideName = (p, isCurrent = false) =>
    isCurrent
      ? `<h3 class="st-side__now">${bi(p.name)}<span>${bi(["This page", "Đang xem"])}</span></h3>`
      : `<h3><a class="st-btn st-btn--main" href="#${p.id}">${btn(p.name, "", "arrow")}</a></h3>`;

  const pickLabel = (on) => (on ? btn(["Selected", "Đã chọn"], "check") : btn(["Compare", "So sánh"], "compare"));

  /** Nút chọn so sánh; loại không có nhóm so sánh thì không có nút. */
  const pickButton = (p, on) =>
    peersOf(p).length
      ? `<button type="button" class="st-btn st-btn--compare" data-pick="${p.id}" aria-pressed="${on}" aria-label="Compare ${biText(p.name)}">${pickLabel(on)}</button>`
      : "";

  TL.StructureView = { byId, img, section, block, cards, modelsOf, specRows, specCell, refillPhoto, partList, peersOf, btn, sideName, pickLabel, pickButton };
})(window.TL);
