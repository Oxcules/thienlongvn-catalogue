/**
 * PRODUCT STRUCTURE – phần chung của trang structure.html (TL.STRUCTURE).
 * Nguồn DUY NHẤT: pdf/Detail-ThienLong-Product.pptx. Số slide của từng số liệu: prompt/_makeProduct.md
 *
 * Chữ hiển thị viết dạng cặp ["English", "Tiếng Việt"]. Giá trị giống nhau ở 2 ngôn ngữ thì viết 1 chuỗi.
 * Câu không có trong PPT: viết { t: [...], added: true } → web tự gắn nhãn "Not in the deck".
 *
 * Từng loại sản phẩm nằm ở file riêng (nạp sau file này):
 *   structure-pens.js · structure-markers.js · structure-colorings.js
 */
(function (TL) {
  "use strict";

  /** Tầng 1 của cây sản phẩm. `listed` = loại PPT chỉ nêu tên, chưa có trang chi tiết. */
  const groups = [
    { id: "writings", no: "01", name: ["Writing pens", "Bút viết"], listed: [] },
    { id: "markings", no: "02", name: ["Markers", "Bút lông"], listed: [] },
    {
      id: "office",
      no: "03",
      name: ["Office supplies", "Văn phòng phẩm"],
      listed: [
        ["Correction pens", "Bút xoá"],
        ["Pencils", "Bút chì"],
        ["Office erasers", "Gôm"],
        ["Office rulers", "Thước"],
        ["Packing tapes", "Băng keo"],
        ["Electronic calculators", "Máy tính văn phòng"],
        ["Scientific calculators", "Máy tính khoa học"],
        ["Files", "Bìa hồ sơ"],
      ],
    },
    { id: "colorings", no: "04", name: ["Colorings", "Màu vẽ"], listed: [] },
    {
      id: "school",
      no: "05",
      name: ["School supplies", "Học cụ"],
      listed: [
        ["Pencils and pencil leads", "Bút chì và ruột chì"],
        ["School erasers", "Gôm học sinh"],
        ["School rulers", "Thước học sinh"],
        ["Glue and white glue", "Keo dán và keo sữa"],
        ["Boards", "Bảng"],
        ["Compasses", "Compa"],
        ["Scissors", "Kéo"],
        ["Sharpeners", "Chuốt chì"],
      ],
    },
    { id: "promotional", no: "06", name: ["Promotional products", "Quà tặng quảng cáo"], listed: [] },
  ];

  /**
   * Nhóm so sánh: chỉ các sản phẩm cùng `family` mới so sánh được với nhau (không so voi với kiến).
   * Sản phẩm không có `family` (ruột bút, cọ, bộ vẽ…) thì không có nút So sánh.
   */
  const families = {
    pens: ["writing pen", "bút viết"],
    markers: ["marker", "bút lông"],
    "fine-pens": ["fine drawing pen", "bút nét mảnh"],
    crayons: ["crayon or pastel", "loại sáp"],
    paints: ["paint", "màu nước, màu vẽ"],
    "color-pens": ["coloring marker", "bút lông màu"],
  };

  /** Tên thông số chuẩn. Thứ tự = thứ tự dòng trong mọi bảng. Khoá này dùng trong `specs` của sản phẩm. */
  const specNames = {
    base: ["Ink base", "Gốc mực"],
    colorant: ["Colorant", "Hệ màu"],
    material: ["Material", "Thành phần"],
    colors: ["Colors", "Màu có sẵn"],
    tip: ["Tip or nib", "Đầu bút"],
    point: ["Point size", "Cỡ ngòi"],
    viscosity: ["Viscosity", "Độ nhớt"],
    weight: ["Ink weight", "Lượng mực"],
    tube: ["Tube code", "Mã ống mực"],
    adapter: ["Adapter in refill", "Khớp nối trong ruột"],
    length05: ["Write-out, 0.5 mm tip", "Độ dài viết, ngòi 0.5 mm"],
    length: ["Write-out, all tips", "Độ dài viết, mọi cỡ ngòi"],
    capOff: ["Cap-off time", "Mở nắp để được"],
    wash: ["Erase or wash", "Xoá, rửa"],
    surface: ["Surface", "Bề mặt dùng"],
    size: ["Size", "Kích thước"],
    life: ["Product shelf life", "Hạn dùng sản phẩm"],
    inkLife: ["Ink shelf life", "Hạn dùng của mực"],
    mark: ["Print on refill", "Chữ in trên ruột"],
  };

  /** Hai phần của mọi cây bút: phần overview cho người mới. Nguồn: slide 4, 5, 24–28. */
  const anatomy = {
    body: {
      name: ["Pen body", "Thân bút"],
      job: ["Gives the pen its shape and holds the refill.", "Tạo dáng bút và giữ ruột bút."],
      tells: ["Tells you the style", "Cho biết kiểu dáng"],
      parts: [
        [["Barrel, grip, clip", "Vỏ thân, đệm tay, cài"], ["What you hold", "Phần tay cầm"]],
        [["Stic pen: cap", "Bút đậy nắp: nắp"], ["Pull the cap off to write", "Mở nắp để viết"]],
        [["Knock pen: button, spring", "Bút bấm: nút bấm, lò xo"], ["Click to write", "Bấm để viết"]],
      ],
    },
    refill: {
      name: ["Refill (cartridge)", "Ruột bút"],
      job: ["Holds the ink and does the writing.", "Chứa mực và thực hiện việc viết."],
      tells: ["Tells you ballpoint or gel", "Cho biết là bút bi hay bút gel"],
      parts: [
        [["Tip", "Đầu bi"], ["Housing and ball. Carries ink to the paper", "Gồm vỏ và viên bi. Đưa mực ra giấy"]],
        [["Adapter", "Khớp nối"], ["Joins a small tip to a wide tube", "Nối đầu bi nhỏ với ống mực to"]],
        [["Tube", "Ống mực"], ["Contains the ink", "Chứa mực"]],
        [["Ink", "Mực"], ["Makes the line", "Tạo nét viết"]],
        [["Ink follower", "Chất chặn mực"], ["Stops leaks and drain-back", "Chống rò và chống mực chảy ngược"]],
      ],
    },
  };

  /** Bảng "Ballpoint or gel" trên trang tổng: khoá thông số + ý nghĩa với khách. */
  const ballpointVsGel = [
    ["base", { t: ["Two different writing feels", "Hai cảm giác viết khác nhau"], added: true }],
    ["viscosity", { t: ["Gel is thinner, so it glides more easily", "Mực gel loãng hơn nên viết trơn, nhẹ tay hơn"], added: true }],
    ["weight", ["Gel lays down more ink per meter", "Gel ra nhiều mực hơn trên mỗi mét"]],
    ["length05", ["Ballpoint lasts longer", "Bút bi lâu hết mực hơn"]],
    ["colors", ["Gel gives more color choice", "Gel có nhiều lựa chọn màu hơn"]],
    ["adapter", ["Gel has one more part", "Ruột gel có thêm một chi tiết"]],
    ["life", ["Ballpoint is better for stock", "Bút bi hợp để dự trữ hơn"]],
    ["mark", ["The surest way to tell them apart", "Cách nhận biết chắc nhất"]],
  ];

  /** Khách nói gì → chọn gì. `pick` = id sản phẩm. */
  const needs = [
    { say: ["I write a lot and want it to last.", "Tôi viết nhiều, muốn lâu hết mực."], pick: "ballpoint", why: ["0.5 mm writes 1,100–1,300 m. Gel writes 400–800 m.", "Ngòi 0.5 mm viết 1.100–1.300 m. Gel viết 400–800 m."] },
    { say: ["I want many colors.", "Tôi thích nhiều màu."], pick: "gel", why: ["Gel comes in fashion colors.", "Gel có màu thời trang."] },
    { say: ["I am buying to keep in stock.", "Tôi mua để dự trữ."], pick: "ballpoint", why: ["24 months shelf life. Gel has 18.", "Hạn dùng 24 tháng. Gel là 18 tháng."] },
    { say: ["I want smooth writing, but oil-based ink.", "Tôi muốn trơn nhưng vẫn là mực dầu."], pick: "low-viscosity", why: ["Oil-based and super smooth.", "Gốc dầu, viết rất trơn."] },
    { say: ["I like a smooth, bold line.", "Tôi thích trơn, nét đậm."], pick: "gel", why: { t: ["Thin ink that flows generously.", "Mực loãng, ra nhiều."], added: true } },
    { say: ["I write on carbon copies and press hard.", "Tôi viết giấy nhiều liên, cần ấn mạnh."], pick: "ballpoint", why: { t: ["The tip takes pressure better.", "Đầu bi chịu lực ấn tốt hơn."], added: true } },
    { say: ["My hand smudges fresh ink.", "Tôi hay quẹt tay lên chữ vừa viết."], pick: "ballpoint", why: { t: ["Gel usually takes longer to dry.", "Mực gel thường lâu khô hơn."], added: true } },
    { say: ["I need to wipe the board clean.", "Tôi cần viết bảng rồi lau sạch."], pick: "whiteboard", why: ["Erasable ink.", "Mực lau được."] },
    { say: ["It must not come off.", "Tôi cần chữ không bị xoá."], pick: "permanent", why: ["Unerasable ink.", "Mực không xoá được."] },
    { say: ["My child gets color on the clothes.", "Con tôi hay làm dính màu ra áo."], pick: "washable", why: ["Washes off skin and clothing with water.", "Rửa khỏi da và quần áo bằng nước."] },
  ];

  /** Kiểu trang trí ảnh hưởng giá. Nguồn: slide 8–14. */
  const decoration = [
    { name: ["Pad printing", "In tampon"], cost: "low", note: ["1 color, no minimum order", "1 màu, không cần đặt tối thiểu"] },
    { name: ["Hot stamping", "Ép nhũ nóng"], cost: "low", note: ["1 color, no minimum order", "1 màu, không cần đặt tối thiểu"] },
    { name: ["Silk screen", "In lụa"], cost: "low", note: ["1–2 colors, no minimum order", "1–2 màu, không cần đặt tối thiểu"] },
    { name: ["Flexo", "In flexo"], cost: "low", note: ["1–5 colors, less bright than heat transfer", "1–5 màu, kém tươi hơn in chuyển nhiệt"] },
    { name: ["Heat transfer film", "In chuyển nhiệt"], cost: "high", note: ["1–5 bright colors, from about 100,000 pcs", "1–5 màu tươi, từ khoảng 100.000 cây"] },
    { name: ["Shrink wrap", "Màng co"], cost: "high", note: ["1–5 colors, from about 100,000 pcs", "1–5 màu, từ khoảng 100.000 cây"] },
    { name: ["Label", "Dán nhãn"], cost: "high", note: ["Many colors, from 5,000 pcs", "Nhiều màu, từ 5.000 cây"] },
  ];

  /* ---------- Dùng chung cho nhiều sản phẩm ---------- */
  const shared = {
    penErrors: [
      { name: ["Does not write", "Không ra mực"], why: ["Ball missing or stuck, dry ink, blocked ink channel, corrosion, poor ventilation", "Mất bi hoặc bi không lăn, mực khô, kẹt đường mực, ăn mòn, thông khí kém"] },
      { name: ["Leaking", "Rò mực"], why: ["Ball missing, tip touching a surface for a long time, ink thinned by storage conditions", "Mất bi, đầu bi chạm một bề mặt quá lâu, mực loãng đi do điều kiện bảo quản"] },
      { name: ["Skipping", "Đứt nét"], why: ["Ball out of shape or damaged, ink sediment", "Bi méo hoặc hỏng bề mặt, mực lắng cặn"] },
    ],
    penCare: [
      ["Best stored at 10–25°C. Never below 0°C or above 37°C.", "Lưu kho tốt nhất ở 10–25°C. Không để dưới 0°C hoặc trên 37°C."],
      ["Retract or recap after use.", "Bấm thu ngòi hoặc đậy nắp sau khi dùng."],
      ["Do not drop it or hit the tip on hard surfaces.", "Không làm rơi, không gõ đầu bút vào vật cứng."],
      ["Write only on clean, absorbent paper.", "Chỉ viết trên giấy sạch, thấm mực."],
      ["Not for children under 3.", "Không dùng cho trẻ dưới 3 tuổi."],
    ],
    markerCare: [
      ["Best stored at 10–25°C. Never below 0°C or above 37°C.", "Lưu kho tốt nhất ở 10–25°C. Không để dưới 0°C hoặc trên 37°C."],
      ["Recap after use.", "Đậy nắp sau khi dùng."],
      ["Always keep the marker lying flat.", "Luôn đặt bút nằm ngang."],
      ["Keep the ink away from fabric.", "Tránh để mực dính vải."],
      ["Not for children under 3.", "Không dùng cho trẻ dưới 3 tuổi."],
    ],
    /** Bộ phận của bút lông, nhiệm vụ theo slide 63. */
    markerParts: [
      { name: ["Nib", "Đầu xơ"], text: ["Carries ink from the reservoir to the surface.", "Đưa mực từ lõi chứa ra bề mặt viết."] },
      { name: ["Reservoir", "Lõi chứa mực"], text: ["Holds the ink.", "Chứa mực."] },
      { name: ["Barrel", "Thân bút"], text: ["Gives the shape and keeps nib and reservoir in place.", "Tạo dáng, giữ đầu xơ và lõi đúng vị trí."] },
      { name: ["Cap and end plug", "Nắp và nút đuôi"], text: ["Protect the ink from drying out.", "Bảo vệ mực khỏi bị khô."] },
    ],
  };

  TL.STRUCTURE = { groups, families, specNames, anatomy, ballpointVsGel, needs, decoration, shared, products: [] };
})(window.TL);
