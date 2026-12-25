# Thiết kế TREE và GRAPH sản phẩm Thiên Long

Dành cho: nhân sự mới học sản phẩm để đi bán hàng.
Nguồn: Detail-ThienLong-Product.pptx. Chỗ nào không có trong file được ghi **(bổ sung)**.

## 1. Tree và graph làm hai việc khác nhau

| | TREE | GRAPH |
|---|---|---|
| Trả lời | Sản phẩm này là loại gì, gồm những gì? | Khách cần thế này thì chọn gì? Cái này còn có ở đâu? |
| Hướng đi | Từ trên xuống | Đi ngang, nối nhiều sản phẩm |
| Dùng khi | Học sản phẩm | Bán hàng, so sánh, tra cứu |
| Trên web | Menu và đường dẫn | Bộ lọc, nút So sánh, nhãn bấm được |

## 2. Người mới chọn sản phẩm A thì thấy gì?

Trang luôn trả lời 6 câu, theo đúng thứ tự này:

| Bước | Câu hỏi | Lấy từ | Ví dụ với bút gel |
|---|---|---|---|
| 1 | A là loại gì? | Tree, đi lên | Bút viết › Bút gel |
| 2 | Nhớ A bằng câu nào? | Tree | Gốc nước, nhiều màu, nhanh hết mực |
| 3 | A gồm những gì? | Tree, đi xuống | Thân bút và ruột bút |
| 4 | A có đặc tính gì? | Graph | Dưới 1.500 cps, viết 400–800 m |
| 5 | A hợp với khách nào? | Graph | Khách thích nhiều màu |
| 6 | A dễ nhầm với gì? | Graph | Bút mực nhớt thấp |

## 3. TREE

### 3.1 Các tầng

| Tầng | Tên | Ví dụ |
|---|---|---|
| 1 | Nhóm | Bút lông |
| 2 | Loại | Bút lông bảng |
| 3 | Mã hàng | FO-WB018 |
| 4 | Phần chính | Thân bút, bộ phận viết |
| 5 | Bộ phận | Đầu xơ, lõi chứa mực |

Khi cầm một cây bút, người mới chỉ thấy **mã hàng**. Vì vậy ô tìm kiếm phải nhận mã hàng, rồi dẫn lên loại. File PPT chỉ có vài mã trong hình, như FO-WB018 và FO-HL06, nên cần bổ sung danh mục mã hàng.

### 3.2 Tree nhóm và loại

```
Sản phẩm Thiên Long
├─ 01 Bút viết
│  ├─ Bút bi
│  ├─ Bút thân đùn
│  ├─ Bút gel
│  ├─ Bút mực nhớt thấp
│  ├─ Bút Rollerball
│  └─ Ruột bút thay thế
├─ 02 Bút lông
│  ├─ Bút lông bảng
│  ├─ Bút lông dầu
│  ├─ Bút dạ quang
│  ├─ Bút Fineliner
│  ├─ Bút Drawing Pen
│  └─ Bút Chalk Marker
├─ 03 Văn phòng phẩm
├─ 04 Màu vẽ
├─ 05 Học cụ
└─ 06 Quà tặng quảng cáo
```

### 3.3 Tree cấu tạo của bút bi và bút gel

```
Cây bút
├─ Thân bút              (BI và GEL có thể giống nhau)
│  ├─ Vỏ thân, đệm tay, cài
│  ├─ Kiểu nắp đậy: nắp, nút đuôi
│  └─ Kiểu bấm: nút bấm, lò xo
└─ Ruột bút              (quyết định là BI hay GEL)
   ├─ Đầu bi: vỏ và viên bi
   ├─ Khớp nối           GEL: có
   ├─ Ống mực            BI: mã 140–185      GEL: mã 250, 300, 435
   ├─ Mực                BI: gốc dầu         GEL: gốc nước
   ├─ Chất chặn mực      file mô tả chung, không ghi riêng từng loại
   └─ Bảo vệ đầu bi      BI: file không ghi  GEL: hotmelt hoặc pad seal
```

**Câu chốt:** vỏ cho biết kiểu dáng, ruột mới cho biết loại bút.

## 4. GRAPH

### 4.1 Các loại điểm

| Điểm | Ví dụ |
|---|---|
| Sản phẩm | Bút gel |
| Bộ phận | Khớp nối, hotmelt |
| Đặc tính | Gốc nước, độ nhớt |
| Nhu cầu | Viết nhiều, thích nhiều màu |
| Lỗi | Rò mực, không ra mực |

### 4.2 Các kiểu đường nối

| Đường nối | Ví dụ | Người bán dùng để |
|---|---|---|
| có bộ phận | Bút gel → Khớp nối | Giải thích cấu tạo |
| có đặc tính | Bút gel → Gốc nước | Nêu lý do |
| **hợp với nhu cầu** | Bút bi → Viết nhiều | **Tư vấn** |
| dễ nhầm với | Bút gel → Bút mực nhớt thấp | Tránh tư vấn sai |
| có lỗi | Bút viết → Không ra mực | Trả lời khiếu nại |

### 4.3 Đường đi khi bán hàng

```
Khách nói → Nhu cầu → Sản phẩm → Đặc tính làm lý do → So với loại dễ nhầm
```

Ví dụ:

```
"Tôi viết nhiều, muốn lâu hết mực"
  → Viết nhiều
  → Bút bi
  → Ngòi 0.5 mm viết 1.100–1.300 m
  → Bút gel cùng cỡ ngòi chỉ 400–800 m
```

## 5. BI và GEL: từ đặc tính đến lời tư vấn

| Đặc tính | Bút BI | Bút GEL | Ý nghĩa với khách |
|---|---|---|---|
| Gốc mực | Dầu | Nước | Hai cảm giác viết khác nhau |
| Độ nhớt | 16.000–21.000 cps | Dưới 1.500 cps | Gel viết trơn, nhẹ tay hơn (bổ sung) |
| Lượng mực | Khoảng 0,2 gram | 0,6–1,1 gram | Gel ra nhiều mực hơn trên mỗi mét |
| Độ dài viết, ngòi 0.5 mm | 1.100–1.300 m | 400–800 m | Bi lâu hết hơn |
| Màu mực | Xanh, đen, đỏ, xanh lá, tím | Xanh, đen, đỏ, xanh lá và màu thời trang | Gel có nhiều lựa chọn màu hơn |
| Hạn dùng | 24 tháng | 18 tháng | Bi hợp để dự trữ lâu hơn |
| Mã trên ruột | TL rồi đến ngày | TL Gel, cỡ ngòi, rồi đến ngày | Cách nhận biết chắc nhất |

## 6. Nhu cầu của khách → chọn gì?

| Khách nói | Chọn | Lý do | Căn cứ |
|---|---|---|---|
| Viết nhiều, lâu hết mực | Bút bi | Viết được xa hơn | Slide 33, 44 |
| Thích nhiều màu | Bút gel | Có màu thời trang | Slide 43 |
| Mua dự trữ | Bút bi | Hạn dùng 24 tháng | Slide 116 |
| Muốn trơn nhưng vẫn là mực dầu | Bút mực nhớt thấp | Gốc dầu, viết rất trơn | Slide 48, 49 |
| Thích trơn, nét đậm | Bút gel | Mực loãng, ra nhiều | (bổ sung) |
| Viết giấy nhiều liên, cần ấn mạnh | Bút bi | Đầu bi chịu lực ấn tốt hơn | (bổ sung) |
| Hay quẹt tay lên chữ vừa viết | Bút bi | Mực gel thường lâu khô hơn | (bổ sung) |

Các dòng **(bổ sung)** là kiến thức chung, cần viết thử đúng mẫu Thiên Long trước khi dạy.

## 7. Cách tư vấn trong 30 giây

1. **Hỏi:** "Anh/chị dùng để làm gì, viết nhiều không?"
2. **Chọn:** một loại, không giới thiệu tất cả.
3. **Nói lý do:** một đặc tính, bằng lời thường.
4. **So sánh:** một câu với loại còn lại.
5. **Mời viết thử.**

> **Mẫu:** "Chị viết nhiều thì em gợi ý bút bi. Cùng ngòi 0.5, bút bi viết được hơn 1 cây số, bút gel khoảng 400 đến 800 mét. Còn nếu chị thích nhiều màu thì mình chọn gel. Chị viết thử hai cây nhé."

Nên nói "lâu hết mực", đừng nói "độ nhớt 16.000 cps". Thông số chỉ đưa ra khi khách hỏi sâu.

## 8. Khuôn dùng cho mọi sản phẩm

```
# [Tên sản phẩm]
Thuộc:           [Nhóm] › [Loại] › [Mã hàng]
Câu nhớ nhanh:   [dưới 10 từ]
Gồm:             [phần chính] → [bộ phận]
Đặc tính:        [3–5 đặc tính, có số và đơn vị]
Hợp với:         [nhu cầu] vì [đặc tính]
Không hợp khi:   [nhu cầu] → chuyển sang [sản phẩm]
Dễ nhầm với:     [sản phẩm], khác ở [đặc tính]
Nhìn vào đâu:    [dấu hiệu nhận biết]
Slide nguồn:     [số slide]
```

### Ví dụ đã điền: bút gel

```
# Bút gel
Thuộc:           Bút viết › Bút gel › [mã hàng cần bổ sung]
Câu nhớ nhanh:   Gốc nước, nhiều màu, nhanh hết mực
Gồm:             Ruột bút → đầu bi, khớp nối, ống mực, mực
Đặc tính:        Dưới 1.500 cps; 0,6–1,1 gram; 400–800 m; 18 tháng
Hợp với:         Khách thích nhiều màu, vì có màu thời trang
Không hợp khi:   Khách cần viết thật lâu hết → chuyển sang bút bi
Dễ nhầm với:     Bút mực nhớt thấp, khác ở gốc mực: nước và dầu
Nhìn vào đâu:    Chữ "Gel" in trên ruột
Slide nguồn:     28, 41–45, 116
```

## 9. Cần bổ sung

| Còn thiếu | Hỏi ai |
|---|---|
| Danh mục mã hàng theo từng loại | Bộ phận Sản phẩm |
| Nhu cầu sử dụng của bút bi và bút gel (PPT không ghi) | Kinh doanh, Marketing |
| Xác nhận các dòng (bổ sung) ở mục 5 và 6 | Kỹ thuật, viết thử thực tế |
