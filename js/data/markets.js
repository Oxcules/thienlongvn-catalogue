/**
 * Danh sách thị trường. Thêm một nước:
 *   1. Thêm { id, name } vào đúng region bên dưới (nameEn: tên tiếng Anh, hiện ở trang structure.html).
 *   2. Copy một trang có sẵn, ví dụ market/asean/myanmar.html → market/<region>/<id>.html,
 *      sửa data-market="<id>" và <title>.
 *   3. Tạo market/<region>/<id>.md chứa danh sách mã bán chạy.
 * Thêm một khu vực: thêm phần tử mới vào TL.MARKETS (id = tên thư mục trong market/).
 */
window.TL = window.TL || {};

TL.MARKETS = [
  {
    id: "asean",
    name: "ASEAN",
    countries: [
      { id: "myanmar", name: "Myanmar" },
      { id: "laos", name: "Lào", nameEn: "Laos" },
      // contact: điền email / số Zalo để hiện nút [Liên hệ đặt hàng] trong khung chi tiết sản phẩm (để trống = ẩn nút)
      { id: "cambodia", name: "Campuchia", nameEn: "Cambodia", contact: { email: "", zalo: "" } },
      { id: "thailand", name: "Thái Lan", nameEn: "Thailand" },
      { id: "indonesia", name: "Indonesia"} 
    ],
  },
];

(function (TL) {
  "use strict";

  /** Đường dẫn trang HTML của một nước, tính từ thư mục gốc. */
  const pagePath = (region, country) => `market/${region.id}/${country.id}.html`;

  /** Tìm nước theo id → { region, country } hoặc null. */
  function findCountry(countryId) {
    for (const region of TL.MARKETS) {
      const country = region.countries.find((c) => c.id === countryId);
      if (country) return { region, country };
    }
    return null;
  }

  TL.markets = { pagePath, findCountry };
})(window.TL);
