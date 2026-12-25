# STRUCTURE – Cấu trúc thư mục & cách thay đổi

Tài liệu này mô tả **từng thư mục/file làm gì** và **muốn thêm/bớt/sửa cái gì thì sửa ở đâu**.
Quy tắc chung của dự án xem thêm tại [prompt/_rule.md](prompt/_rule.md).

---

## 1. Cây thư mục

```
CATALOGUE-WEB/
├── index.html                    # Trang chủ – toàn bộ catalogue
├── posm.html                     # Trang POSM – các loại kệ/khay/bảng thông tin tại điểm bán (xem 3.9)
├── structure.html                # Trang Product structure (Anh trên, Việt dưới): tổng quan, trang từng sản phẩm, so sánh (xem 3.11)
├── _structured.md                # (file này) cấu trúc & hướng dẫn thay đổi
├── README.md                     # Giới thiệu, cách dùng, triển khai
│
├── css/                          # Toàn bộ giao diện
│   ├── access-gate.css           # Màn hình mật khẩu (nạp ĐẦU TIÊN trong <head>, xem 3.10)
│   ├── base.css                  # Biến màu (:root), reset, [hidden], reduced-motion
│   ├── layout.css                # Header, nav, toolbar, nút, ô tìm, kết quả tìm, notice, footer
│   ├── board.css                 # Board: rail, nhãn cấp, cột BU, CATE, SUB, BRAND, chip mã
│   ├── preview.css               # Khung xem ảnh #pv
│   ├── product.css               # Trang chi tiết: bộ lọc, card, ribbon, ô màu, modal
│   ├── market.css                # Trang chi tiết: HERO, điện thoại, bản in
│   ├── posm.css                  # Trang POSM: thẻ nhóm, lưới thẻ, "dễ nhầm lẫn", hot zone, khung chi tiết
│   ├── structure.css             # Trang Product structure: phần chung, trang tổng, so sánh, kiểm tra
│   ├── structure-product.css     # Trang Product structure: trang 1 sản phẩm (#gel, #ballpoint…)
│   ├── structure-actions.css     # Trang Product structure: nút, khay so sánh, khung chọn 2 sản phẩm
│   ├── structure-terms.css       # Trang Product structure: từ khoá, khung giải thích, sơ đồ liên kết
│   └── responsive.css            # Điện thoại ≤ 760px – LUÔN nạp cuối cùng
│
├── js/
│   ├── config/
│   │   └── access.js             # Mã băm mật khẩu + chữ trên màn hình khoá (xem 3.10)
│   ├── core/
│   │   ├── access-gate.js        # Màn hình mật khẩu – nạp trong <head> mọi trang
│   │   ├── bilingual.js          # TL.bi(["English", "Tiếng Việt"]): Anh trên, Việt dưới
│   │   ├── icons.js              # TL.icon("arrow"): biểu tượng SVG cho nút
│   │   └── utils.js              # $, $$, escapeHtml, normalizeCode, groupBy, url, productPath
│   ├── data/                     # CHỈ chứa dữ liệu/cấu hình – sửa nội dung ở đây
│   │   ├── catalogue.js          # 465 mã sản phẩm (TL.CATALOGUE)
│   │   ├── business-units.js     # 5 BU: tên, tên Việt, màu, ẩn/hiện (TL.BUSINESS_UNITS)
│   │   ├── markets.js            # Khu vực & quốc gia (TL.MARKETS) + contact (email/Zalo) từng nước
│   │   ├── product-categories.js # 8 ngành hàng công khai + bảng màu ô chip
│   │   ├── structure.js          # Phần chung: nhóm, nhóm so sánh, tên thông số, bảng bi/gel, nhu cầu khách (TL.STRUCTURE)
│   │   ├── structure-pens.js     # Bút viết + khuôn dữ liệu 1 sản phẩm
│   │   ├── structure-markers.js  # Bút lông
│   │   ├── structure-colorings.js # Màu vẽ
│   │   ├── structure-terms.js    # 22 từ khoá: nghĩa, cách tìm sản phẩm liên quan (TL.STRUCTURE_TERMS)
│   │   ├── structure-quiz.js     # 7 câu hỏi tình huống (TL.STRUCTURE_QUIZ)
│   │   └── posm.js               # POSM: 5 nhóm, 28 loại, cặp dễ nhầm, quy tắc hot zone (TL.POSM)
│   ├── components/               # Thành phần dùng lại ở mọi trang
│   │   ├── site-header.js        # Nav (dropdown thị trường + nút tải PDF) + H1 + dòng thống kê
│   │   └── site-footer.js        # Danh sách thị trường + ghi chú nguồn
│   ├── features/                 # Từng tính năng, độc lập nhau
│   │   ├── board.js              # Vẽ board từ dữ liệu (chỉ render, không xử lý sự kiện)
│   │   ├── collapse.js           # Thu gọn / mở tất cả / mở theo BU
│   │   ├── preview.js            # Xem ảnh khi rê chuột / chạm
│   │   ├── search.js             # Tìm mã
│   │   ├── market-list.js        # Đọc & đối chiếu file .md của thị trường
│   │   ├── catalogue-view.js     # Ghép toolbar + board + các tính năng thành 1 view
│   │   ├── market-data.js        # [chi tiết] Đọc data/<nước>.json, ghép catalogue, % theo ngành
│   │   ├── market-hero.js        # [chi tiết] HERO + đọc <nước>.md
│   │   ├── product-grid.js       # [chi tiết] Bộ lọc + cột BU + card (nhãn New 2026, ô màu) – không thứ hạng, không Best Seller
│   │   ├── product-modal.js      # [chi tiết] Khung chi tiết sản phẩm
│   │   ├── structure-view.js     # [structure] Mảnh dùng chung: ảnh ruột có số, bảng thông số, nút So sánh
│   │   ├── structure-toc.js      # [structure] Thanh mục lục dính trên đầu, tô mục đang đọc
│   │   ├── structure-overview.js # [structure] Trang tổng: tìm mã, cây bút, bi hay gel, tất cả SP, khách cần gì
│   │   ├── structure-detail.js   # [structure] Trang 1 sản phẩm
│   │   ├── structure-terms.js    # [structure] Gạch chân từ khoá + khung giải thích (rê chuột / chạm)
│   │   ├── structure-term-page.js # [structure] Trang #term-<id>: sơ đồ liên kết, sản phẩm liên quan
│   │   ├── structure-picker.js   # [structure] Khung chọn 2 sản phẩm để so sánh
│   │   ├── structure-compare.js  # [structure] Khay 2 ô + cửa sổ so sánh, chỉ trong cùng nhóm
│   │   └── structure-quiz.js     # [structure] Kiểm tra nhanh
│   │   (đã xoá market-charts.js – trang chi tiết không còn biểu đồ)
│   └── pages/                    # Điểm khởi chạy của từng loại trang
│       ├── home.js               # Dùng cho index.html
│       ├── market.js             # Trang quốc gia dạng board (đọc .md danh sách mã)
│       ├── market-detail.js      # Trang quốc gia dạng chi tiết (Campuchia) – chỉ ghép các feature
│       ├── structure.js          # Trang structure.html: ghép tính năng, điều hướng theo #id
│       └── posm.js               # Trang posm.html: lọc nhóm, tìm, khung chi tiết <dialog>
│
├── data/<nước>.json              # Dữ liệu CÔNG KHAI trang chi tiết (chỉ % + thứ hạng) – tạo bằng tools/
├── database/                     # Excel nội bộ – KHÔNG lên repo (.gitignore)
├── tools/build-data.html (+ .js) # Excel → data/<nước>.json, chạy trong trình duyệt, không link từ menu
├── tools/password.html           # Tạo mã băm khi đổi mật khẩu (xem 3.10)
│
├── market/                       # Thị trường – mỗi thư mục con = 1 khu vực
│   └── asean/
│       ├── myanmar.html  + myanmar.md
│       ├── laos.html     + laos.md
│       ├── cambodia.html + cambodia.md
│       └── thailand.html + thailand.md
│
├── image/
│   ├── POSM.pdf                  # Nguồn trang POSM (8 slide) – web không dùng trực tiếp
│   ├── posm/<tên>.jpg            # Ảnh POSM cắt từ POSM.pdf
│   ├── structure/pens/           # Ảnh cắt từ PPT, mỗi thư mục tối đa 22 ảnh
│   ├── structure/markers/        #   <id>-card.jpg = ảnh thẻ, <id>-parts.jpg = hình cấu tạo
│   ├── structure/colorings/
│   ├── DemoStructured_PEN.png    # Mẫu thiết kế trang structure – web không dùng
│   ├── products/<MÃ>.webp        # Ảnh cắt riêng theo mã (139 ảnh)
│   └── pages/page-<TRANG>.webp   # Ảnh cả trang catalogue, theo số trang in (76 ảnh)
│
├── pdf/                          # Bản lưu cục bộ của catalogue (gốc + nén) – web KHÔNG dùng, KHÔNG đưa lên GitHub
│                                 #   Nút PDF trên header trỏ tới Google Drive (xem 3.5)
├── prompt/                       # Yêu cầu & quy tắc dự án (action.md, _rule.md)
│   ├── _makeProduct.md           # Log số liệu lấy từ PPT: giá trị, số slide, câu ngoài PPT, chỗ thiếu
│   ├── _TreeGraphProduct.md      # Thiết kế tree/graph sản phẩm, cơ sở của trang structure
│   └── _password.local.md        # Ghi nhớ mật khẩu thật – KHÔNG lên Git (.gitignore)
└── _archive/index.legacy.html    # Bản 1 file cũ (ảnh base64) – chỉ để đối chiếu, có thể xoá
```

---

## 2. Cách các phần ghép với nhau

```
HTML (khung rỗng)  ──►  js/data/*  ──►  js/components + js/features  ──►  js/pages/*.js (khởi chạy)
                                                     │
                                       css/* tạo giao diện cho các class được render
```

- Mỗi file HTML **chỉ là khung**: các thẻ rỗng `#site-header`, `#toolbar`, `#res`, `#board`, `#site-footer`
  (trang quốc gia có thêm `#notice`). Nội dung do JS render.
- Mọi JS gắn vào một namespace chung `window.TL` (script thường, không dùng ES module
  → `index.html` mở được trực tiếp bằng file://).
- `<body data-root="...">` cho JS biết đường dẫn về thư mục gốc:
  `""` ở `index.html`, `"../../"` ở `market/<khu-vực>/<nước>.html`. Link nav và ảnh dựa vào giá trị này.

### Thứ tự nạp script (bắt buộc giữ đúng)

| # | File | Lý do |
|---|------|-------|
| 1 | `js/core/utils.js` | Tạo `TL.utils`, mọi file sau đều dùng |
| 2 | `js/data/business-units.js`, `markets.js`, `catalogue.js` | Dữ liệu |
| 3 | `js/components/*.js` | Cần `TL.utils`, `TL.MARKETS` |
| 4 | `js/features/board.js`, `collapse.js`, `preview.js`, `search.js` | Tính năng lẻ |
| 5 | `js/features/catalogue-view.js` | Dùng 4 tính năng trên |
| 6 | `js/features/market-list.js` | Chỉ trang quốc gia |
| 7 | `js/pages/home.js` **hoặc** `js/pages/market.js` | Luôn nạp cuối |

### Thứ tự nạp CSS

`base.css` → `layout.css` → `board.css` → `preview.css` → `responsive.css` (cuối cùng để ghi đè cho điện thoại).

---

## 3. Muốn thay đổi gì → sửa ở đâu

### 3.1 Dữ liệu sản phẩm

| Muốn | Sửa ở đâu | Ghi chú |
|------|-----------|---------|
| Thêm 1 mã | `js/data/catalogue.js` – thêm 1 dòng | Chèn **đúng vị trí**: thứ tự dòng = thứ tự hiển thị |
| Bớt 1 mã | `js/data/catalogue.js` – xoá dòng | Nếu mã có trong file `.md` thị trường, trang đó sẽ cảnh báo "mã không có trong catalogue" |
| Sửa mã / trang / thương hiệu | `js/data/catalogue.js` | Số đếm, thống kê header tự cập nhật |
| Thêm/đổi tên CATE hoặc SUB-CATE | Trường `cate` / `sub` trong `catalogue.js` | Không có danh sách CATE riêng – board nhóm theo giá trị trường |
| Thêm thương hiệu mới | Trường `brand` trong `catalogue.js` | Tự xuất hiện ở board và dòng thống kê |

Một dòng trong `catalogue.js`:

```js
{ code: "FO-057", bu: "WRITINGS", cate: "Ballpoint pens", sub: "", brand: "FlexOffice",
  page: 58, pdfPage: 55, kind: "crop", img: "products/FO-057.webp" },
```

| Trường | Ý nghĩa |
|--------|---------|
| `code` | Mã sản phẩm – **không được trùng** |
| `bu` | Phải trùng **chính xác** `name` trong `business-units.js` |
| `cate` | Ngành hàng |
| `sub` | Ngành hàng con, `""` nếu không có |
| `brand` | Thương hiệu |
| `page` / `pdfPage` | Trang in / trang PDF (= page − 3) |
| `kind` | `"crop"` = ảnh cắt riêng (viền liền) · `"page"` = ảnh cả trang (viền đứt) |
| `img` | Đường dẫn ảnh, tính từ thư mục `image/` |

Quy tắc thứ tự: các dòng cùng BU đứng cạnh nhau; trong BU xếp CATE A–Z; trong CATE xếp SUB A–Z; mã xếp theo trang.

### 3.2 Ảnh

| Muốn | Làm gì |
|------|--------|
| Thêm ảnh cắt cho 1 mã | Đặt file vào `image/products/<MÃ>.webp`, sửa dòng của mã: `kind: "crop", img: "products/<MÃ>.webp"` |
| Đổi ảnh | Ghi đè file cùng tên – không cần sửa code |
| Dùng định dạng khác (.jpg/.png) | Được – chỉ cần `img` ghi đúng đuôi file |
| Mã chưa có ảnh | Để `img` trỏ tới ảnh trang, hoặc file chưa tồn tại → khung ảnh hiện "Chưa có ảnh cho mã này" |

Đặt tên: ký tự khác chữ/số/`-` đổi thành `-`. Ví dụ `FO-029/ECO` → `FO-029-ECO.webp`.

### 3.3 BU (nhóm ngành hàng)

Sửa trong `js/data/business-units.js`:

| Muốn | Làm gì |
|------|--------|
| Đổi màu BU | Sửa `color` |
| Đổi tên tiếng Việt | Sửa `nameVi` |
| Ẩn 1 BU (board, nút lọc, tìm kiếm) | Thêm `hidden: true` |
| Hiện lại BU đang ẩn (PROMOTIONAL PRODUCTS) | Xoá `hidden: true` |
| Đổi thứ tự cột | Đổi thứ tự phần tử trong mảng |
| Thêm BU mới | Thêm `{ key, name, nameVi, color }` – `key` không dấu, không trùng; `name` trùng trường `bu` trong `catalogue.js` |
| Đổi `name` của BU | Phải đổi **cả** trường `bu` của mọi mã thuộc BU đó trong `catalogue.js` |

Số cột board tự khớp số BU đang hiện (biến CSS `--cols`), không cần sửa CSS.

### 3.4 Thị trường (quốc gia / khu vực)

**Sửa danh sách bán chạy của 1 nước** → chỉ sửa `market/<khu-vực>/<nước>.md`:

```md
# Myanmar · Sản phẩm bán chạy        ← tiêu đề (tuỳ chọn, thành tiêu đề tab)

Đoạn văn thường → hiện thành ghi chú phía trên board.

## Writings                           ← tiêu đề phụ: chỉ để dễ đọc, web bỏ qua
- FO-GEL04 | Top 1                    ← 1 mã; sau "|" là ghi chú, hiện trong khung ảnh
- FO-057
1. ACM-C010                           ← danh sách đánh số cũng được

<!-- comment: web bỏ qua -->
```

- Mã không phân biệt hoa/thường, dấu gạch, khoảng trắng (`fo gel04` = `FO-GEL04`).
- Board luôn sắp theo thứ tự catalogue, không theo thứ tự trong file `.md`.

**Trang quốc gia có 2 dạng:**

| Dạng | Ví dụ | Dữ liệu | Script trang |
|---|---|---|---|
| Board (danh sách mã) | myanmar, laos, thailand | `<nước>.md` liệt kê mã | `js/pages/market.js` |
| Chi tiết (hero + card) | cambodia | `data/<nước>.json` + `<nước>.md` (đoạn giới thiệu) | `js/pages/market-detail.js` |

**Chuyển 1 nước sang dạng chi tiết:** tạo JSON bằng `tools/build-data.html` → lưu `data/<id>.json` →
copy `market/asean/cambodia.html`, đổi `data-market` + `<title>` → viết đoạn giới thiệu vào `<id>.md`.
Chi tiết luật & schema: [prompt/_statistics.md](prompt/_statistics.md).

**Thêm 1 nước** (ví dụ Thái Lan vào ASEAN) – 3 bước:

1. `js/data/markets.js` → thêm `{ id: "thailand", name: "Thái Lan" }` vào `countries` của `asean`.
2. Copy `market/asean/myanmar.html` → `market/asean/thailand.html`, sửa:
   - `<title>Thái Lan · Sản phẩm bán chạy – Catalogue 2026</title>`
   - `<body data-root="../../" data-market="thailand">`
3. Tạo `market/asean/thailand.md`.

Dropdown "Thị trường" trên header (nhóm theo khu vực) và footer **tự** có link mới – không sửa gì thêm.

**Thêm 1 khu vực** (ví dụ South Asia):

1. `js/data/markets.js` → thêm `{ id: "south-asia", name: "South Asia", countries: [...] }`.
2. Tạo thư mục `market/south-asia/` (tên thư mục = `id`).
3. Thêm từng nước như trên (giữ `data-root="../../"` vì vẫn sâu 2 cấp).

**Bớt 1 nước / khu vực**: xoá khai báo trong `markets.js` và xoá file `.html` + `.md` tương ứng.

**Đổi tên hiển thị của nước**: chỉ sửa `name` trong `markets.js` (và `<title>` trong file `.html`).
**Đổi `id`**: phải đổi đồng thời `id` trong `markets.js`, tên file `.html`, tên file `.md`, và `data-market`.

### 3.5 Header / Footer

| Muốn | Sửa ở đâu |
|------|-----------|
| Thêm/bớt link trên thanh điều hướng | `js/components/site-header.js` → hàm `renderNav` |
| Màu các ô Thị trường / POSM / Cấu trúc sản phẩm | `css/base.css` → `--nav-market`, `--nav-posm`, `--nav-structure` |
| Dropdown thị trường (nội dung, chữ "Chọn thị trường") | `js/components/site-header.js` → `renderMarketMenu` / `renderRegion`; danh sách nước lấy từ `markets.js` |
| Đóng dropdown khi bấm ra ngoài / nhấn Esc | `js/components/site-header.js` → `bindMarketMenu` |
| Đổi file PDF (nút "Xem Catalogue" + "Tải về") | `js/components/site-header.js` → `PDF_DRIVE_ID` (ID trong link chia sẻ Google Drive) |
| Giao diện dropdown, nút xem/tải PDF (`.pdf-actions`, `.pdf-btn--ghost`) | `css/layout.css` (mục "Dropdown thị trường", "Nút tải PDF"); điện thoại: `css/responsive.css` |
| Tiêu đề H1 trang chủ | `js/pages/home.js` → `title` |
| Tiêu đề H1 trang quốc gia | `js/pages/market.js` → `title` |
| Nội dung ghi chú nguồn ở footer | `js/components/site-footer.js` → hàm `render` |
| Giao diện header/footer | `css/layout.css` (mục Header / Footer) |

### 3.6 Giao diện

| Muốn | Sửa ở đâu |
|------|-----------|
| Màu chủ đạo (chữ, viền, CATE, SUB, BRAND) | Biến trong `:root` – `css/base.css` |
| Lề trái/phải toàn trang | Biến `--gutter` – `css/base.css` (điện thoại: `css/responsive.css`) |
| Nút, toolbar, ô tìm kiếm | `css/layout.css` |
| Cột BU, CATE, chip mã, màu tô sáng khi tìm | `css/board.css` |
| Khung xem ảnh | `css/preview.css` |
| Giao diện điện thoại | `css/responsive.css` (mốc 760px; nếu đổi mốc, đổi cả `MOBILE_QUERY` trong `js/features/collapse.js`) |
| Cột chú thích bên trái (BU → CATE → …) | `RAIL_HTML` trong `js/features/board.js` |

### 3.7 Hành vi / tính năng

| Muốn | Sửa ở đâu |
|------|-----------|
| Số kết quả tìm kiếm tối đa (50) | `MAX_RESULTS` – `js/features/search.js` |
| Cách so khớp mã khi tìm | `normalizeCode` – `js/core/utils.js` (ảnh hưởng cả đối chiếu file `.md`) |
| Placeholder ô tìm kiếm, nhãn nút toolbar | `renderToolbar` – `js/features/catalogue-view.js` |
| Dòng thống kê "465 mã · 47 CATE …" | `summaryHtml` – `js/features/catalogue-view.js` |
| Nội dung chú thích trong khung ảnh | `fill` – `js/features/preview.js` |
| Thời gian chờ trước khi mở ảnh sau khi chọn kết quả tìm | `LOCATE_PREVIEW_DELAY` – `js/features/catalogue-view.js` |
| Cú pháp file `.md` thị trường | `parse` – `js/features/market-list.js` |

### 3.8 Thêm một loại trang mới

1. Tạo file HTML khung (copy `index.html`), chỉnh `data-root` cho đúng độ sâu thư mục.
2. Tạo `js/pages/<tên-trang>.js`: gọi `TL.SiteHeader.render`, `TL.SiteFooter.render`,
   rồi `TL.CatalogueView.mount({ toolbar, results, board, items })` với danh sách mã cần hiển thị.
3. Nạp script theo đúng thứ tự ở mục 2, file trang mới đặt cuối.

### 3.9 Trang POSM (posm.html)

| Muốn | Sửa ở đâu |
|------|-----------|
| Thêm/sửa/xoá 1 loại POSM | `js/data/posm.js` → mảng `items` (`group` phải trùng `id` trong `groups`) |
| Thêm ảnh cho 1 loại | Đặt `image/posm/<tên>.jpg`, thêm `<tên>` vào `imgs` (ảnh đầu = ảnh đại diện) |
| Đổi tên / màu / mô tả nhóm | `js/data/posm.js` → `groups` |
| Cặp "dễ nhầm lẫn", quy tắc Hot Zone | `js/data/posm.js` → `confusions`, `hotZone` |
| Link "POSM · Kệ trưng bày" trên nav | `js/components/site-header.js` → `renderNav` (tham số `activePage`) |

### 3.10 Mật khẩu trang (khoá nhẹ)

Mọi trang (index, posm, market/*) nạp trong `<head>`, **trước** CSS khác:
`css/access-gate.css` → `js/config/access.js` → `js/core/access-gate.js`. Trang mới phải thêm 3 dòng này (đúng `../../` theo độ sâu).

| Muốn | Làm gì |
|------|--------|
| Đổi mật khẩu | `tools/password.html` → tạo mã → dán vào `hash` trong `js/config/access.js`; ghi mật khẩu vào `prompt/_password.local.md` |
| Tắt khoá | `hash: ""` trong `js/config/access.js` |
| Nhớ mật khẩu mãi trên máy (mặc định: đóng tab/trình duyệt là phải nhập lại) | `remember: true` |
| Thời gian tự khoá khi không thao tác (mặc định 15 phút, `0` = tắt) | `idleMinutes` |
| Đổi chữ trên màn hình khoá | `title`, `message` trong `js/config/access.js` |
| Khoá ngay | Nút "🔒 Khoá" góc dưới phải (hoặc Console: `TLAccess.lock()`) |

Chỉ mã băm (SHA-256 + SALT) nằm trên Git, mật khẩu thật thì không. Đây **không phải bảo mật thật**:
file dữ liệu (JSON, JS, ảnh) vẫn tải trực tiếp được nếu biết đường dẫn.

### 3.11 Trang Product structure (structure.html)

Mở `structure.html` là trang tổng. Mở `structure.html#gel` là trang bút gel (`#<id>` của sản phẩm bất kỳ).
Mở `structure.html#term-dye` là trang từ khoá Dye (`#term-<id>` của từ khoá bất kỳ).
Chữ viết dạng `["English", "Tiếng Việt"]`. Câu không có trong PPT viết `{ t: [...], added: true }`, web tự gắn nhãn.

| Muốn | Sửa ở đâu |
|------|-----------|
| Thêm/sửa 1 sản phẩm | `js/data/structure-pens.js` / `-markers.js` / `-colorings.js` (khuôn ở đầu file pens), rồi ghi nguồn vào `prompt/_makeProduct.md` |
| Thêm ảnh | `image/structure/pens/` / `markers/` / `colorings/`, ghi đường dẫn vào `card`, `inside`, `body`. Quá 22 ảnh thì tách thư mục mới |
| Đổi vị trí số trên ảnh ruột bút | `inside.pins`: % tính từ mép trái ảnh |
| Cho 2 sản phẩm so sánh được với nhau | Cùng `family`. Tên nhóm ở `families` trong `js/data/structure.js`. Bỏ `family` = ẩn nút So sánh |
| Thêm tên thông số | `specNames` trong `js/data/structure.js` (thứ tự = thứ tự dòng). Khoá trong `specs` phải trùng |
| Sửa bảng bi và gel, câu "khách nói" | `ballpointVsGel`, `needs` trong `js/data/structure.js` |
| Ghép sản phẩm với mã hàng | `cates` (tên CATE trong `catalogue.js`) hoặc `codes` (liệt kê mã) |
| Thêm câu hỏi | `js/data/structure-quiz.js` |
| Thêm/sửa từ khoá (Dye, Pigment, Viscosity…) | `js/data/structure-terms.js`: thêm 1 khối là có gạch chân, trang riêng, sơ đồ và danh sách sản phẩm. Chữ được gạch chân: `words`. Sản phẩm liên quan: `find` |
| Màu, kiểu nút | `.st-btn` đầu file `css/structure-actions.css` |
| Thứ tự các mục trên trang sản phẩm | Hàm `render` cuối `js/features/structure-detail.js` |
| Màu từng loại mục (learn cấu tạo, sell bán hàng, compare so sánh, ref tra cứu) | `[data-tone="…"]` đầu file `css/structure.css`; mục nào màu nào: `tone` trong `section({...})` |
| Tên ngắn trên thanh mục lục | `short` trong `section({...})` của `structure-overview.js` / `structure-detail.js` |
| Màu chủ đạo / màu bút bi / màu dòng khác nhau | `--st-main` / `--st-bi` / `--st-diff` đầu file `css/structure.css` |
| Chữ tiếng Anh trên header | `NAV_TEXT` trong `js/components/site-header.js`; tên nước: `nameEn` trong `js/data/markets.js` |

Trang khác muốn header tiếng Anh: gọi `TL.SiteHeader.render(el, { lang: "en", title, titleVi })` và nạp `js/core/bilingual.js`.

Thứ tự nạp: `utils` → `bilingual` → `icons` → `markets`, `catalogue` → `structure` → `structure-pens/markers/colorings` → `structure-terms` → `structure-quiz` → components →
`structure-view` → `structure-toc` → `structure-terms` → `structure-term-page` → `structure-overview/detail/picker/compare/quiz` → `pages/structure`.
---

## 4. Lưu ý quan trọng

- **Trang quốc gia phải mở qua web server** (GitHub Pages, Cloudflare Pages, hoặc VS Code Live Server).
  Mở trực tiếp file:// thì trình duyệt chặn đọc `.md` → trang hiện thông báo hướng dẫn.
  `index.html` thì mở trực tiếp được.
- `bu` trong `catalogue.js` phải trùng `name` trong `business-units.js`, nếu không mã đó **không hiện**.
- `code` không được trùng nhau (khung ảnh và tìm kiếm dùng mã làm khoá).
- Khi chèn nội dung từ dữ liệu vào HTML trong JS, luôn bọc qua `escapeHtml`.
- Không sửa `_archive/index.legacy.html` – chỉ để đối chiếu.
- **PDF để trên Google Drive, không để trong repo:** GitHub chặn file > 100 MB, Cloudflare Pages chặn file > 25 MB.
  Thư mục `pdf/` chỉ là bản lưu cục bộ – loại khỏi repo (`.gitignore` có dòng `pdf/`).
- File Drive lớn: bấm "Tải về" sẽ hiện trang Google "không quét được virus" → bấm "Vẫn tải xuống". Bình thường, không phải lỗi.

---

## 5. Checklist nhanh

| Việc | File cần đụng |
|------|---------------|
| Cập nhật mã bán chạy 1 nước (dạng board) | `market/<khu-vực>/<nước>.md` |
| Cập nhật số liệu Campuchia (dạng chi tiết) | `tools/build-data.html` → thay `data/cambodia.json` |
| Đổi tên / màu ngành hàng, màu ô chip | `js/data/product-categories.js` |
| Hiện nút [Liên hệ đặt hàng] | `contact` của nước trong `js/data/markets.js` |
| Thêm nước | `js/data/markets.js` + `<nước>.html` + `<nước>.md` |
| Thêm khu vực | `js/data/markets.js` + thư mục `market/<khu-vực>/` |
| Thêm/sửa/xoá mã sản phẩm | `js/data/catalogue.js` |
| Thêm/đổi ảnh | `image/products/` (+ trường `img` nếu tên mới) |
| Ẩn/hiện, đổi màu BU | `js/data/business-units.js` |
| Thêm/sửa cấu trúc sản phẩm | `js/data/structure-pens.js` / `-markers.js` / `-colorings.js` + `image/structure/` + `prompt/_makeProduct.md` |
| Đổi link điều hướng / dropdown thị trường | `js/components/site-header.js` |
| Thay file PDF catalogue | Upload lên Google Drive (chia sẻ "Bất kỳ ai có đường liên kết") + sửa `PDF_DRIVE_ID` trong `js/components/site-header.js` |
| Đổi chân trang | `js/components/site-footer.js` |
| Đổi / tắt mật khẩu trang | `tools/password.html` → `js/config/access.js` |
| Đổi màu sắc chung | `css/base.css` |
