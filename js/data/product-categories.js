/**
 * Ngành hàng công khai (dùng cho tab lọc + biểu đồ trang thị trường) và bảng màu chip.
 * Thứ tự mảng = thứ tự tab = màu cố định trên biểu đồ (màu đi theo ngành hàng, không theo thứ hạng).
 *
 * Cách xếp 1 mã vào ngành hàng (TL.productCategories.classify):
 *   1. Mã có trong catalogue.js → theo BU/CATE của catalogue.
 *   2. Chưa có trong catalogue → theo tiền tố mã (CODE_RULES), rồi theo cột "Nhóm" của file Excel (GROUP_TO_KEY).
 *   3. Không khớp gì → "office".
 */
window.TL = window.TL || {};

/* bu: cột BU mặc định cho mã CHƯA có trong catalogue.js (mã có trong catalogue lấy BU của catalogue). */
TL.PRODUCT_CATEGORIES = [
  { key: "ballpoint", name: "Ballpoint pens", nameVi: "Bút bi", color: "#257de0", bu: "WRITINGS" },
  { key: "gel", name: "Gel pens", nameVi: "Bút gel", color: "#f47230", bu: "WRITINGS" },
  { key: "permanent", name: "Permanent markers", nameVi: "Bút lông dầu", color: "#00b894", bu: "OFFICE SUPPLIES" },
  { key: "highlighter", name: "Highlighters", nameVi: "Bút dạ quang", color: "#f2a600", bu: "OFFICE SUPPLIES" },
  { key: "whiteboard", name: "Whiteboard markers", nameVi: "Bút lông bảng", color: "#ee7fac", bu: "OFFICE SUPPLIES" },
  { key: "files", name: "Files & folders", nameVi: "Bìa hồ sơ", color: "#008a17", bu: "OFFICE SUPPLIES" },
  { key: "school", name: "School & art", nameVi: "Dụng cụ học sinh", color: "#6a4ce2", bu: "SCHOOL SUPPLIES" },
  { key: "office", name: "Office supplies", nameVi: "Văn phòng phẩm", color: "#ec4647", bu: "OFFICE SUPPLIES" },
];

/** Tên màu (cột "Các màu" trong Excel) → mã màu chip. Màu chưa khai báo hiện ô xám. */
TL.SWATCHES = {
  blue: "#1f5fd1",
  red: "#d7262e",
  black: "#1d1d1d",
  green: "#1f9d48",
  orange: "#f58220",
  pink: "#f06aa8",
  yellow: "#f7d31a",
  purple: "#7b3fbf",
  violet: "#7b3fbf",
  brown: "#8a5a2b",
  white: "#ffffff",
  grey: "#9aa3ad",
  gray: "#9aa3ad",
  mixed: "conic-gradient(#1f5fd1 0 25%, #f7d31a 0 50%, #f06aa8 0 75%, #1f9d48 0)",
};

(function (TL) {
  "use strict";

  /** Cột "Nhóm" trong Excel → key ngành hàng. */
  const GROUP_TO_KEY = {
    BPEN: "ballpoint",
    BGEL: "gel",
    PM: "permanent",
    HL: "highlighter",
    WB: "whiteboard",
    FILE: "files",
    SKUL: "school",
    CAL: "office",
  };

  /** Quy tắc theo tiền tố mã, dùng cho mã chưa có trong catalogue (thứ tự quan trọng). */
  const CODE_RULES = [
    [/CP-?\d|CT-?\d|BAA|BAC|BKT|PAPER/i, "office"],
    [/GEL/i, "gel"],
    [/^FO-\d/i, "ballpoint"],
    [/^(WACO|POSCO|SC-|BP-|GP-|C-)|^(FO|FLEX)-(E|SC|GP|G)\d/i, "school"],
  ];

  const byKey = new Map(TL.PRODUCT_CATEGORIES.map((c) => [c.key, c]));

  function fromCatalogue(item) {
    const cate = item.cate || "";
    if (/ballpoint/i.test(cate)) return "ballpoint";
    if (/gel|low viscosity/i.test(cate)) return "gel";
    if (/permanent/i.test(cate)) return "permanent";
    if (/highlight/i.test(cate)) return "highlighter";
    if (/whiteboard/i.test(cate)) return "whiteboard";
    if (/^files?\b/i.test(cate)) return "files";
    if (item.bu === "SCHOOL SUPPLIES" || item.bu === "COLORING") return "school";
    if (item.bu === "WRITINGS") return "ballpoint";
    return "office";
  }

  /**
   * @param {string} code          mã sản phẩm
   * @param {string} group         cột "Nhóm" của Excel (có thể rỗng)
   * @param {object} [catalogueItem] dòng tương ứng trong TL.CATALOGUE
   * @returns {string} key ngành hàng
   */
  function classify(code, group, catalogueItem) {
    if (catalogueItem) return fromCatalogue(catalogueItem);
    for (const [pattern, key] of CODE_RULES) if (pattern.test(code)) return key;
    return GROUP_TO_KEY[String(group || "").toUpperCase()] || "office";
  }

  /** Cột BU của 1 mã: theo catalogue; chưa có → màu nước/poster là COLORING, còn lại theo ngành hàng. */
  function buOf(code, categoryKey, catalogueItem) {
    if (catalogueItem) return catalogueItem.bu;
    if (/^(WACO|POSCO)/i.test(code)) return "COLORING";
    return byKey.get(categoryKey).bu;
  }

  /** Tên hiển thị ngắn của mã, lấy từ catalogue ("Other office supplies" → dùng SUB-CATE). */
  function productTitle(catalogueItem, categoryKey) {
    if (catalogueItem) {
      const { cate, sub } = catalogueItem;
      if (sub && /^other/i.test(cate) && !/^others?$/i.test(sub)) return sub;
      return cate;
    }
    return byKey.get(categoryKey).name;
  }

  /** Giá trị CSS background của 1 màu, null nếu chưa khai báo. */
  const swatch = (colorName) => TL.SWATCHES[String(colorName).trim().toLowerCase()] || null;

  TL.productCategories = { byKey, classify, buOf, productTitle, swatch };
})(window.TL);
