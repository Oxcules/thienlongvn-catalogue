/**
 * Biểu tượng nét (SVG viết sẵn, không cần file ảnh). Màu theo chữ xung quanh, cỡ chỉnh bằng CSS `.icon`.
 * Dùng: TL.icon("arrow")
 */
(function (TL) {
  "use strict";

  const PATHS = {
    arrow: "M5 12h14M13 6l6 6-6 6",
    compare: "M8 4 4 8l4 4M4 8h16M16 12l4 4-4 4M20 16H4",
    check: "M5 12.5 10 17.5 19.5 7",
    plus: "M12 5v14M5 12h14",
    close: "M6 6l12 12M18 6 6 18",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    quiz: "M9 9a3 3 0 1 1 4.2 2.7c-.8.4-1.2 1-1.2 1.8v.5M12 17.5v.1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18",
  };

  TL.icon = (name) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;
})(window.TL);
