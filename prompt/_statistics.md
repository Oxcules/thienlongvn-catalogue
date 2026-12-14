# TRANG CHI TIẾT THỊ TRƯỜNG – STATISTICS

Site catalogue tĩnh trên GitHub Pages (HTML + CSS + JS thuần):
https://derekdangsg.github.io/thienlongvn-catalogue/index.html
Trang mẫu đã làm: `market/asean/cambodia.html`. Cấu trúc chung xem `prompt/_structured.md`.

## MỤC TIÊU
Người ngoài (nhà phân phối, đại lý, khách hàng) mở link là thấy: thị trường bán gì, sản phẩm nào
được ưa chuộng nhất, dải sản phẩm đa dạng ra sao. Giọng điệu: giới thiệu – tự tin – gọn.

## LUẬT BẮT BUỘC
1. **1 Product Code = 1 sản phẩm = 1 card.** Màu KHÔNG tách thành mã riêng, KHÔNG cộng vào số đếm sản phẩm.
   Màu hiện thành ô vuông nhỏ dưới card, rê chuột hiện tên màu.
   Mã có hậu tố quy cách, ví dụ `FO-058 (CUP50)`, gộp vào `FO-058`.
2. **Thứ hạng Top 10** đánh nhỏ ở góc ảnh: `1st` `2nd` `3rd` (vàng / bạc / đồng), `#4` … `#10` (nhãn xám nhỏ).
3. **KHÔNG hiển thị**: mã SAP, giá DAF/giá nhập, tồn kho, số lượng / doanh số tuyệt đối (USD, unit),
   mã Stop / Release stock, cảnh báo hay lỗi dữ liệu. Chỉ dùng **% và thứ hạng**.
4. File Excel nội bộ **không lên repo** (`.gitignore` đã chặn `database/` và `*.xlsx`). Chỉ commit `data/<nước>.json`.
5. **Sản phẩm chia cột theo BU** giống trang catalogue. Mã chưa có trong catalogue: BU suy ra từ ngành hàng
   (`bu` trong `product-categories.js`), WACO/POSCO → COLORING.
6. Giữ cách chia file như trang catalogue: HTML là khung rỗng, mỗi tính năng 1 file trong `js/features/`,
   `js/pages/market-detail.js` chỉ ghép các phần. Không dồn logic vào 1 file lớn.

## NGUỒN DỮ LIỆU
`database/<nước>_product_code_2026.xlsx`, sheet **"Product Code"**, đã gom sẵn 1 dòng = 1 mã. Cột dùng tới (tìm theo tiêu đề dòng 1):

| Cột | Tiêu đề | Dùng để |
|---|---|---|
| B | Product Code | Khoá sản phẩm |
| C | Nhóm | BPEN, BGEL, PM, HL, WB, FILE, SKUL, CAL – có thể trống (mã New) |
| D | NOTE | Maintain / New / Stop / Release stock |
| G | Các màu | "Blue, Red, Black" · "(không màu)" = 1 mẫu |
| L | Doanh số 2026 (USD) | Chỉ để tính % + thứ hạng, **không xuất ra** |

Các cột khác (SAP, số lượng, % …) bỏ qua.

## LUỒNG CẬP NHẬT (không backend)
1. Mở `tools/build-data.html` qua web server (không link từ menu) → nhập mã nước → chọn file Excel.
2. SheetJS đọc file **trong trình duyệt** → bỏ Stop/Release → gộp theo mã → xếp theo doanh số →
   Pareto: các mã đầu tiên cộng dồn tới 80% = `bestseller`; mã New có bán ngoài nhóm đó = `new`.
3. Tải `<nước>.json` → đặt vào `data/` → commit.

## SCHEMA `data/<nước>.json`
```json
{
  "country": "cambodia", "updated": "2026-12", "rankBy": "revenue",
  "products": [
    { "productCode": "FO-047", "group": "BPEN", "colors": ["Blue", "Red", "Black"],
      "isNew": false, "rank": 1, "share": 0.2929, "badge": "bestseller" },
    { "productCode": "FO-011", "group": "BPEN", "colors": ["Black", "Blue", "Red"],
      "isNew": false, "rank": null, "share": 0, "badge": null }
  ],
  "highlights": []
}
```
- `rank` = null: mã đang phân phối nhưng chưa có bán → vẫn hiện, xếp sau.
- `highlights` rỗng → trang tự sinh 3 câu (Top 3, số sản phẩm chủ lực, số sản phẩm mới). Điền tay để thay.
- Ngành hàng, tên hiển thị, ảnh, trang catalogue **không lưu trong JSON** – trang tự lấy từ `js/data/catalogue.js`
  và `js/data/product-categories.js`.

## BỐ CỤC TRANG (đã làm)
| Phần | File | Nội dung |
|---|---|---|
| HERO | `js/features/market-hero.js` | "Thế mạnh tại <nước>", đoạn giới thiệu từ `<nước>.md`, 3 câu điểm nhấn, 4 con số: số mã · số ngành hàng · sản phẩm mới 2026 · % Top 10 |
| SẢN PHẨM | `js/features/product-grid.js` | **Chia cột theo BU** như board trang chủ (thứ tự + màu từ `business-units.js`, trong cột xếp theo thứ hạng; điện thoại xếp dọc). Tab ngành hàng, nút Best Seller / Mới 2026, ô tìm mã; card: ảnh, thứ hạng, ribbon, mã, tên, ô màu |
| CHI TIẾT | `js/features/product-modal.js` | Ảnh lớn, ngành hàng, màu, trang catalogue, nút liên hệ (mailto / Zalo khai báo trong `markets.js`) |
| THỐNG KÊ | `js/features/market-charts.js` | Top 10 theo % (bar ngang, nhãn trực tiếp, không trục số) · Donut cơ cấu ngành hàng · Bar số mã theo ngành hàng |

Ngành hàng công khai (8, màu cố định theo ngành, không theo thứ hạng) – `js/data/product-categories.js`:
Ballpoint pens · Gel pens · Permanent markers · Highlighters · Whiteboard markers · Files & folders · School & art · Office supplies.

## VIỆC CÓ THỂ LÀM TIẾP
- Chuyển các nước còn lại (Myanmar, Lào, Thái Lan, Indonesia) sang trang chi tiết: chỉ cần Excel → JSON + copy `cambodia.html`.
- Trang chủ: card mỗi nước (cờ, số mã, 3 sản phẩm nổi bật) đọc từ `data/<nước>.json`.
- Thêm ảnh cắt cho mã chưa có ảnh (đang hiện ô xám ghi mã): CP-05, FO-072, FO-GELB017, FO-PM09, FLEX-*, BP-*, FO-BKT04x, IK COPY PAPER…
- Bổ sung quy cách đóng gói (`packing`) khi có nguồn dữ liệu.
