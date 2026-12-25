/**
 * Hiển thị song ngữ: tiếng Anh ở trên, tiếng Việt ở dưới. Dùng cho trang structure.html.
 *   TL.bi(["Gel pen", "Bút gel"])            → 2 dòng
 *   TL.bi("0.5 mm")                          → 1 dòng (giống nhau ở 2 ngôn ngữ)
 *   TL.bi({ t: ["…", "…"], added: true })    → kèm nhãn "Not in the deck" (câu bổ sung, không có trong PPT)
 *   TL.biText(["Gel pen", "Bút gel"])        → "Gel pen / Bút gel" (aria-label, <option>, alt)
 */
(function (TL) {
  "use strict";

  const { escapeHtml } = TL.utils;
  const ADDED = `<span class="bi__added" title="General knowledge. Please confirm before training. / Kiến thức chung, cần xác nhận trước khi dạy.">Not in the deck · Ngoài PPT</span>`;

  function bi(value) {
    const text = value.t || value;
    const lines = Array.isArray(text)
      ? `<span class="bi__en" lang="en">${escapeHtml(text[0])}</span><span class="bi__vi" lang="vi">${escapeHtml(text[1])}</span>`
      : `<span class="bi__en">${escapeHtml(text)}</span>`;
    return `<span class="bi">${lines}${value.added ? ADDED : ""}</span>`;
  }

  /** Bản chữ thuần, đã escape. */
  function biText(value) {
    const text = value.t || value;
    return escapeHtml(Array.isArray(text) ? text.join(" / ") : text);
  }

  TL.bi = bi;
  TL.biText = biText;
})(window.TL);
