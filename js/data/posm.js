/**
 * POSM (Point Of Sale Material) – các loại kệ, khay, bảng thông tin tại điểm bán.
 * Nguồn: image/POSM.pdf (8 slide). Ảnh cắt từ slide, lưu tại image/posm/<tên>.jpg.
 *
 * Thêm 1 loại POSM: thêm 1 object vào TL.POSM.items, `group` phải trùng `id` trong TL.POSM.groups.
 * Ảnh: đặt file vào image/posm/ rồi ghi tên (không cần đuôi .jpg) vào mảng `imgs`; ảnh đầu tiên là ảnh đại diện.
 */
(function (TL) {
  "use strict";

  /** 5 nhóm POSM – thứ tự mảng = thứ tự hiển thị. */
  const groups = [
    {
      id: "ke-chinh",
      name: "Kệ chính",
      en: "Mainshelf",
      color: "#0055a5",
      where: "Dãy kệ cố định trong cửa hàng",
      rule: "Cố định, trưng bày thường xuyên",
    },
    {
      id: "ke-phu",
      name: "Kệ phụ / Kệ đứng sàn",
      en: "Secondary stand · Promotion booth",
      color: "#d98a00",
      where: "Đặt trên sàn, ngoài kệ chính (lối đi, cửa vào, hông kệ)",
      rule: "Không cố định, dùng theo đợt / chương trình",
    },
    {
      id: "quay",
      name: "Kệ & khay đặt quầy",
      en: "Counter display",
      color: "#0f8a7e",
      where: "Trên quầy tính tiền, mặt tủ, mặt kệ",
      rule: "Nhỏ gọn, đa số bằng mica trong suốt",
    },
    {
      id: "gan-ke",
      name: "Vật phẩm gắn kệ",
      en: "Shelf signage",
      color: "#7b4bb7",
      where: "Gắn lên đỉnh, hông hoặc line kệ có sẵn",
      rule: "Không chứa hàng – chỉ để nhận diện, ghi giá, nhấn mạnh SP",
    },
    {
      id: "truyen-thong",
      name: "Truyền thông",
      en: "Communication",
      color: "#d23c3c",
      where: "Tường, cửa, quầy, mặt tiền điểm bán",
      rule: "Thông tin chương trình, bảng giá, nhận diện thương hiệu",
    },
  ];

  /**
   * Mỗi loại POSM:
   *  name / en   tên gọi (Việt / Anh)
   *  material    chất liệu
   *  place       đặt ở đâu
   *  use         dùng để làm gì
   *  identify    đặc điểm nhận biết (gạch đầu dòng)
   *  imgs        tên ảnh trong image/posm/ (không đuôi)
   */
  const items = [
    // ---------- KỆ CHÍNH ----------
    {
      id: "ke-trong-line",
      group: "ke-chinh",
      name: "Kệ trong line",
      en: "In-line gondola",
      material: "Sắt / gỗ, có top board và bảng hông",
      place: "Nằm giữa dãy kệ chính của cửa hàng",
      use: "Trưng bày toàn bộ dòng sản phẩm theo hàng ngang, thường xuyên",
      identify: [
        "Dãy kệ dài, nhiều khoang nối nhau, 4–5 tầng",
        "Sản phẩm xếp thẳng hàng theo từng tầng",
        "Bảng hiệu Thiên Long chạy dọc trên đỉnh",
      ],
      imgs: ["ke-trong-line-1", "ke-trong-line-2", "ke-trong-line-3"],
    },
    {
      id: "dau-ke-ge",
      group: "ke-chinh",
      name: "Đầu kệ GE",
      en: "Gondola End",
      material: "Sắt / gỗ, ốp bảng in, có thể có đèn",
      place: "Đầu hoặc cuối dãy kệ, quay mặt ra lối đi chính",
      use: "Vị trí đắt nhất của dãy kệ: đặt SP chủ lực, SP mới, khuyến mãi",
      identify: [
        "Mặt kệ ngắn, nằm vuông góc với dãy kệ",
        "Thiết kế nổi bật: logo lớn, hình bút / bút chì cỡ lớn, đèn viền",
        "Thường dành riêng cho 1 thương hiệu (VD: Colokit)",
      ],
      imgs: ["dau-ke-ge-1", "dau-ke-ge-2"],
    },
    {
      id: "ke-ap-tuong",
      group: "ke-chinh",
      name: "Kệ áp tường",
      en: "Wall shelf",
      material: "Sắt, lưới / tấm đục lỗ, có top board",
      place: "Áp sát tường cửa hàng",
      use: "Trưng bày số lượng lớn, phủ kín một mảng tường",
      identify: [
        "Chỉ có 1 mặt trưng bày (mặt sau là tường)",
        "Rất dài, nhiều tầng, kết hợp móc treo và tầng để hàng",
        "Băng rôn / top board chạy suốt chiều dài",
      ],
      imgs: ["ke-ap-tuong"],
    },

    // ---------- KỆ PHỤ ----------
    {
      id: "sideburn",
      group: "ke-phu",
      name: "Sideburn",
      en: "Sideburn stand",
      material: "Mica + khung, in hình 2 bên hông",
      place: "Đứng sàn, thường đặt sát hông kệ chính hoặc gần lối đi",
      use: "Giới thiệu SP mới / chương trình, vừa treo vừa xếp hàng",
      identify: [
        "Kệ đứng cao, 2 tấm hông uốn lượn sóng",
        "Phía trên có móc treo, phía dưới 2–3 tầng để hàng",
        "Đỉnh có bảng cắt hình chữ “Sản phẩm mới”",
      ],
      imgs: ["sideburn", "sideburn-2", "sideburn-3"],
    },
    {
      id: "ke-phu-tru",
      group: "ke-phu",
      name: "Kệ phụ dạng trụ",
      en: "Pole display stand",
      material: "Giấy / nhựa in màu theo chiến dịch",
      place: "Lối đi, cửa ra vào, khu khuyến mãi",
      use: "Trưng bày tạm thời cho 1 chương trình (VD: Colokit)",
      identify: [
        "1 trụ đứng ở giữa, các khay vuông chia ô xếp tầng",
        "Bảng hiệu chữ nhật trên đỉnh trụ",
        "Màu sắc đồng bộ 1 thương hiệu / chiến dịch",
      ],
      imgs: ["ke-phu-tru"],
    },
    {
      id: "ke-phu-luc-giac",
      group: "ke-phu",
      name: "Kệ phụ lục giác (booth)",
      en: "Promotion booth",
      material: "Giấy / nhựa in màu",
      place: "Giữa lối đi hoặc khu vực trống, xem được từ mọi phía",
      use: "Booth khuyến mãi, ra mắt SP, trưng bày số lượng lớn",
      identify: [
        "Đế lục giác to, phía trên thu nhỏ dần thành 2–3 tầng",
        "Xem được 360°",
        "Thân in hình chiến dịch (VD: Colokit DIY)",
      ],
      imgs: ["ke-phu-luc-giac"],
    },
    {
      id: "ke-thap",
      group: "ke-phu",
      name: "Kệ tháp",
      en: "Pencil tower",
      material: "Mica",
      place: "Đứng sàn / quầy, nơi dễ thấy",
      use: "Trưng bày bút chì, nhiều màu cùng lúc",
      identify: [
        "Hình trụ cao, đỉnh nhọn như cây bút chì",
        "Chia nhiều ô dọc quanh thân, cắm bút đứng",
        "Có thể xoay để xem các mặt",
      ],
      imgs: ["ke-thap"],
    },

    // ---------- ĐẶT QUẦY ----------
    {
      id: "ke-quay-luc-giac",
      group: "quay",
      name: "Kệ quầy lục giác",
      en: "Counter display",
      material: "Mica trong + đế / header in màu",
      place: "Quầy tính tiền hoặc tủ kệ dễ nhìn thấy",
      use: "Trưng bày SP giá trị (máy tính, bút cao cấp) ở vị trí khách chờ thanh toán",
      identify: [
        "Thân lục giác trong suốt, 2 tầng",
        "Header in hình SP trên đỉnh, đế màu xanh",
      ],
      imgs: ["ke-quay-luc-giac"],
    },
    {
      id: "bizner-xoay",
      group: "quay",
      name: "Bizner xoay",
      en: "Rotating cabinet",
      material: "Khung đen + mica / kính",
      place: "Quầy hoặc khu bút cao cấp",
      use: "Trưng bày bút cao cấp Bizner",
      identify: [
        "Tủ lục giác màu đen, có cửa trong suốt",
        "Logo BIZNER trên đỉnh",
        "Xoay được để xem từng mặt",
      ],
      imgs: ["bizner-xoay"],
    },
    {
      id: "ke-nghieng-bizner",
      group: "quay",
      name: "Kệ nghiêng Bizner",
      en: "Tilted pen stand",
      material: "Mica trong + header đen",
      place: "Mặt quầy, tủ kính",
      use: "Trưng bày từng cây bút cao cấp Bizner",
      identify: [
        "1 tấm mica nghiêng, bút cài nằm dọc từng cây",
        "Header đen có logo BIZNER phía sau",
      ],
      imgs: ["ke-nghieng-bizner"],
    },
    {
      id: "ke-mica-3-tang",
      group: "quay",
      name: "Kệ mica 3 tầng",
      en: "3-tier acrylic stand",
      material: "Mica, in màu thương hiệu",
      place: "Mặt quầy, mặt kệ",
      use: "Trưng bày bút theo hộp / theo cột",
      identify: [
        "3 bậc nghiêng ra phía trước",
        "Có tấm lưng cao in thương hiệu (VD: Bizner)",
      ],
      imgs: ["ke-mica-3-tang"],
    },
    {
      id: "ke-mica-4-tang",
      group: "quay",
      name: "Kệ mica 4 tầng",
      en: "4-tier acrylic stand",
      material: "Mica trong",
      place: "Mặt quầy, mặt kệ",
      use: "Trưng bày bút cắm đứng, nhiều màu / nhiều mã cùng lúc",
      identify: [
        "4 bậc thang, bút cắm đứng theo hàng",
        "Mặt trước hoặc tấm lưng có logo (Thiên Long, Điểm 10…)",
        "Nhiều kiểu: hộp kín, bậc hở, có tấm lưng cao",
      ],
      imgs: ["ke-mica-4-tang-1", "ke-mica-4-tang-2", "ke-mica-4-tang-3", "ke-mica-4-tang-4"],
    },
    {
      id: "ke-ngang",
      group: "quay",
      name: "Kệ ngang",
      en: "Horizontal tray rack",
      material: "Mica trong",
      place: "Mặt quầy, mặt kệ",
      use: "Trưng bày SP nhỏ nằm ngang: gôm, tẩy, gọt bút chì…",
      identify: [
        "Nhiều tầng khay nằm ngang chồng lên nhau",
        "SP xếp nằm, nhìn từ trên xuống",
      ],
      imgs: ["ke-ngang"],
    },
    {
      id: "ke-nam",
      group: "quay",
      name: "Kệ nằm",
      en: "Curved pen tray",
      material: "Mica xanh + mặt trước in logo",
      place: "Mặt quầy",
      use: "Trưng bày bút nằm nghiêng, khách dễ cầm thử",
      identify: [
        "Thấp, 2 thành bên uốn cong",
        "Bút xếp nằm nghiêng thành hàng",
      ],
      imgs: ["ke-nam"],
    },
    {
      id: "khay-mica",
      group: "quay",
      name: "Khay mica",
      en: "Acrylic tray",
      material: "Mica trong",
      place: "Mặt quầy, trong tủ kính",
      use: "Đựng 1 loại SP (bút lông, bút dạ quang…)",
      identify: [
        "Hộp chữ nhật thấp, 1 ngăn, không có tầng",
        "Logo Thiên Long in ở mặt trước",
      ],
      imgs: ["khay-mica"],
    },
    {
      id: "khay-3-tang",
      group: "quay",
      name: "Khay 3 tầng",
      en: "3-tier tray",
      material: "Mica",
      place: "Mặt quầy",
      use: "Chia SP thành 3 ngăn bậc",
      identify: [
        "2 thành bên hình vòm cong",
        "Mặt trước có logo Thiên Long",
      ],
      imgs: ["khay-3-tang"],
    },
    {
      id: "khay-hoc",
      group: "quay",
      name: "Khay hộc",
      en: "Open bin tray",
      material: "Giấy / mica trắng",
      place: "Mặt quầy, mặt kệ",
      use: "Đựng SP rời, SP nhỏ",
      identify: [
        "Khay chữ nhật thấp, 1 hộc trống",
        "Màu trắng, logo ở góc",
      ],
      imgs: ["khay-hoc"],
    },
    {
      id: "tu-mica",
      group: "quay",
      name: "Tủ mica",
      en: "Acrylic case",
      material: "Mica trong + header in",
      place: "Mặt quầy, khu học sinh",
      use: "Trưng bày bộ SP / SP bản quyền (Điểm 10, Doraemon)",
      identify: [
        "Hộp mica kín, mái cong",
        "Header in hình nhân vật / thương hiệu trên đỉnh",
      ],
      imgs: ["tu-mica"],
    },
    {
      id: "ke-vi-treo",
      group: "quay",
      name: "Kệ vỉ treo",
      en: "Blister hanger stand",
      material: "Mica / nhựa trắng",
      place: "Quầy tính tiền, kệ khách hàng, vị trí dễ nhìn",
      use: "Treo SP đóng vỉ (blister)",
      identify: [
        "Kệ đứng nhỏ, có móc treo vỉ",
        "Chân đế có logo Thiên Long",
      ],
      imgs: ["ke-vi-treo"],
    },
    {
      id: "ke-4-tang-giay",
      group: "quay",
      name: "Kệ 4 tầng (giấy)",
      en: "4-tier cardboard stand",
      material: "Giấy carton in màu",
      place: "Mặt quầy, mặt kệ",
      use: "Trưng bày hộp bút theo bậc, dễ lắp – dễ thay",
      identify: [
        "Làm bằng giấy, màu trắng, in logo Thiên Long",
        "4 bậc thang, mỗi bậc là 1 hàng hộp bút",
      ],
      imgs: ["ke-4-tang-giay"],
    },

    // ---------- GẮN KỆ ----------
    {
      id: "top-board",
      group: "gan-ke",
      name: "Top board",
      en: "Shelf header",
      material: "Bảng in (formex / alu / hộp đèn)",
      place: "Gắn trên đỉnh từng khoang kệ",
      use: "Nhận diện thương hiệu cho cả dãy kệ",
      identify: [
        "Bảng ngang nằm trên cùng của kệ",
        "Mỗi khoang kệ 1 bảng, logo Thiên Long",
      ],
      imgs: ["top-board"],
    },
    {
      id: "hanger",
      group: "gan-ke",
      name: "Hanger (treo hông kệ)",
      en: "Side hanger",
      material: "Giấy / nhựa in, dải dọc",
      place: "Treo hông kệ sắt, cạnh khoang hàng",
      use: "Quảng cáo 1 SP cụ thể ngay tại kệ (VD: TL-027)",
      identify: [
        "Dải dọc dài và hẹp",
        "Treo ở cạnh bên của kệ, không nằm trên đỉnh",
        "In hình 1 SP lớn + tên mã",
      ],
      imgs: ["hanger", "hanger-treo-hong-ke"],
    },
    {
      id: "wobbler",
      group: "gan-ke",
      name: "Bảng thông tin (Wobbler)",
      en: "Wobbler",
      material: "Giấy / nhựa in + chân kẹp nhựa",
      place: "Gắn line kệ / kẹp ở kệ tủ, vị trí dễ nhìn",
      use: "Gắn nhãn Best seller, SP mới, SP cao cấp…; ghi mã SP và giá",
      identify: [
        "Tấm tròn (hoặc chữ nhật) có chân kẹp, nhô ra khỏi kệ",
        "Có dòng trống ghi “Mã SP / Giá”",
        "Có thể dùng dây rút cài vào bút / kệ",
      ],
      imgs: ["wobbler-mau", "wobbler-gan-ke", "wobbler-quick-dry"],
    },
    {
      id: "cuon-tem",
      group: "gan-ke",
      name: "Cuộn tem thông tin",
      en: "Shelf label roll",
      material: "Decal cuộn 10 m, mỗi tem 5 × 2 cm",
      place: "Dán ở line kệ, ngay dưới SP",
      use: "Ghi mã SP và giá cho từng vị trí",
      identify: [
        "Tem nhỏ dạng cuộn, in logo Thiên Long",
        "Có dòng ghi mã SP / giá",
      ],
      imgs: ["cuon-tem"],
    },
    {
      id: "sticker-moi",
      group: "gan-ke",
      name: "Sticker “Mới”",
      en: "New sticker",
      material: "Decal cắt hình",
      place: "Dán trực tiếp lên SP mới",
      use: "Đánh dấu SP mới",
      identify: [
        "Nhỏ, dán lên sản phẩm (không gắn kệ)",
        "Hình cuốn sách mở, chữ “Sản phẩm mới”",
      ],
      imgs: ["sticker-moi"],
    },

    // ---------- TRUYỀN THÔNG ----------
    {
      id: "poster",
      group: "truyen-thong",
      name: "Poster chương trình",
      en: "Campaign poster",
      material: "Giấy in khổ lớn",
      place: "Tường, cửa kính, mặt tiền cửa hàng",
      use: "Thông báo chương trình khuyến mãi, SP bản quyền",
      identify: [
        "Giấy khổ dọc, nhiều hình ảnh và thời gian chương trình",
        "Không gắn vào kệ",
      ],
      imgs: ["poster"],
    },
    {
      id: "menu-holder",
      group: "truyen-thong",
      name: "Menu holder",
      en: "Menu holder",
      material: "Mica chữ L / chữ T + tờ in",
      place: "Quầy tính tiền hoặc tủ kệ dễ nhìn thấy",
      use: "Đặt bảng giá, tờ giới thiệu SP / chương trình",
      identify: [
        "Khung mica đứng, kẹp 1 tờ in phẳng",
        "Không chứa sản phẩm",
      ],
      imgs: ["menu-holder"],
    },
    {
      id: "hanger-treo-spm",
      group: "truyen-thong",
      name: "Hanger treo SPM",
      en: "Store hanger",
      material: "Bảng cắt hình (die-cut)",
      place: "Treo ngoài điểm bán (mặt tiền, cửa vào)",
      use: "Báo hiệu cửa hàng có bán Thiên Long",
      identify: [
        "Cắt theo hình logo + cuốn sách mở",
        "Treo ngoài cửa hàng – khác Hanger treo hông kệ",
      ],
      imgs: ["hanger-treo-spm"],
    },
  ];

  /** Các cặp hay bị nhầm – hiển thị ở mục "Dễ nhầm lẫn". */
  const confusions = [
    {
      a: "Kệ chính",
      b: "Kệ phụ",
      tip: "Kệ chính cố định, trưng bày thường xuyên. Kệ phụ đặt ngoài kệ chính, theo đợt, di chuyển được.",
    },
    {
      a: "Kệ trong line",
      b: "Đầu kệ GE",
      tip: "Trong line nằm giữa dãy, dọc lối đi. Đầu kệ GE là mặt ngắn ở đầu dãy, quay ra lối đi chính, trang trí nổi bật hơn.",
    },
    {
      a: "Top board",
      b: "Hanger",
      tip: "Top board là bảng ngang trên đỉnh kệ. Hanger là dải dọc treo ở hông kệ.",
    },
    {
      a: "Hanger treo hông kệ",
      b: "Hanger treo SPM",
      tip: "Hanger hông kệ treo bên trong cửa hàng, quảng cáo 1 SP. Hanger SPM treo ngoài điểm bán, cắt hình logo.",
    },
    {
      a: "Wobbler",
      b: "Cuộn tem / Sticker Mới",
      tip: "Wobbler có chân kẹp, nhô ra khỏi kệ. Cuộn tem dán phẳng ở line kệ. Sticker Mới dán thẳng lên sản phẩm.",
    },
    {
      a: "Kệ ngang",
      b: "Kệ nằm",
      tip: "Kệ ngang có nhiều tầng khay chồng nhau. Kệ nằm chỉ 1 tầng thấp, thành cong, bút nằm nghiêng.",
    },
    {
      a: "Menu holder",
      b: "Kệ vỉ treo",
      tip: "Menu holder chỉ kẹp tờ thông tin. Kệ vỉ treo có móc để treo sản phẩm.",
    },
  ];

  /** Slide "Vị trí Hot Zone". */
  const hotZone = {
    img: "hot-zone",
    rules: [
      "Quản lý trực tiếp đàm phán cùng chủ cửa hàng vị trí lắp đặt quầy kệ tối ưu (Hot zone).",
      "Kệ trưng bày chính cách cửa vào 1,0 – 2,5 m.",
      "Chiều cao trưng bày tốt nhất: 1,0 – 1,5 m.",
      "Lối đi chính rộng 1,0 – 2,0 m.",
      "Quầy tính tiền nằm ngay cửa ra vào – có đặt kệ counter trên quầy.",
    ],
  };

  TL.POSM = { groups, items, confusions, hotZone };
})(window.TL);
