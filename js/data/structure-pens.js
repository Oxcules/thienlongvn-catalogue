/**
 * Nhóm 01 – WRITING PENS (thêm vào TL.STRUCTURE.products). Nguồn: Detail-ThienLong-Product, slide 3–60, 116.
 *
 * Khuôn 1 sản phẩm (bỏ trống phần nào thì trang tự ẩn phần đó):
 *  id, group, name, hook    định danh; hook dưới 10 từ
 *  family                   nhóm so sánh (families trong structure.js). Chỉ so sánh được các loại cùng family; bỏ trống = không so sánh
 *  card                     ảnh thẻ, tính từ image/structure/
 *  cates / codes            CATE trong catalogue.js, hoặc liệt kê mã → hiện "Models in the catalogue"
 *  facts                    4 khoá thông số hiện ở đầu trang
 *  specs                    khoá phải có trong specNames (structure.js)
 *  inside                   { title, photo, pins: [% từ trái], drawing, parts, note }
 *  body                     { note, imgs: [[ảnh, chú thích]] }
 *  spot                     { compare: [[id, ảnh]], signs: [{ name, text }] } – nhìn vào đâu để nhận biết
 *  reasons                  vì sao khách mua: { say, because }
 *  pitch                    câu nói mẫu
 *  avoid                    { when, id } – khi nào chuyển sang loại khác
 *  cost                     điều làm tăng/giảm chi phí
 *  similar                  id CÙNG family để so sánh; phần tử đầu dùng cho bảng trong trang
 *  errors, care, dateCode, check, slides
 */
(function (TL) {
  "use strict";

  const { shared, products } = TL.STRUCTURE;

  const gearPen = ["pens/ballpoint-parts-gear.jpg", ["Knock pen, gear type", "Bút bấm khế"]];
  const triggerPen = ["pens/ballpoint-parts-trigger.jpg", ["Knock pen, trigger type", "Bút bấm cò"]];
  const capPen = ["pens/ballpoint-parts-cap.jpg", ["Stic pen, with cap", "Bút đậy nắp"]];
  const capGripPen = ["pens/cap-pen-parts-grip.jpg", ["Stic pen, with cap and grip", "Bút đậy nắp có đệm tay"]];
  const bodyNote = [
    "Ballpoint and gel can share the same kind of body. Do not judge by the body alone.",
    "Bút bi và bút gel có thể dùng thân giống nhau. Đừng chỉ nhìn thân bút.",
  ];

  products.push(
    /* ==================== BALLPOINT ==================== */
    {
      id: "ballpoint",
      group: "writings",
      family: "pens",
      name: ["Ballpoint pen", "Bút bi"],
      hook: ["Oil-based, lasts long, keeps well", "Gốc dầu, lâu hết mực, để được lâu"],
      card: "pens/ballpoint-card.jpg",
      cates: ["Ballpoint pens"],
      facts: ["viscosity", "length05", "point", "life"],
      specs: {
        base: ["Oil", "Dầu"],
        colorant: "Dye",
        colors: ["Blue, black, red, green, violet", "Xanh, đen, đỏ, xanh lá, tím"],
        tip: ["Ball, 0.38–1.0 mm", "Viên bi, 0.38–1.0 mm"],
        point: "0.38, 0.5, 0.7, 0.8, 1.0 mm",
        viscosity: "16,000–21,000 cps",
        weight: ["About 0.2 g", "Khoảng 0,2 g"],
        tube: "140, 157, 182, 185",
        adapter: ["Not in the standard refill", "Ruột thường không có"],
        length05: "1,100–1,300 m",
        length: "800–2,200 m",
        life: ["24 months", "24 tháng"],
        inkLife: ["4 years", "4 năm"],
        mark: "TL 13 B 20 02",
      },
      inside: {
        title: ["Inside the refill", "Bên trong ruột bút"],
        photo: "pens/refill-ballpoint.png",
        pins: [3, 20, 49],
        drawing: ["pens/ballpoint-refill-drawing.jpg", ["The ink and ink follower are inside the tube", "Mực và chất chặn mực nằm bên trong ống"]],
        parts: [
          { name: ["Tip", "Đầu bi"], text: ["Housing and ball. Carries ink to the paper.", "Gồm vỏ và viên bi. Đưa mực ra giấy."] },
          { name: ["Tube", "Ống mực"], text: ["Narrow: code 140 to 185. The tip fits straight in.", "Ống nhỏ: mã 140 đến 185. Đầu bi gắn thẳng vào ống."] },
          { name: ["Date code", "Mã ngày"], text: ["Starts with TL, then the date.", "Bắt đầu bằng TL, rồi đến ngày."] },
          { name: ["Ink", "Mực"], text: ["Oil-based, about 0.2 g per refill.", "Gốc dầu, khoảng 0,2 g mỗi ruột."] },
          { name: ["Ink follower", "Chất chặn mực"], text: ["Stops leaks and drain-back.", "Chống rò và chống mực chảy ngược."] },
        ],
      },
      body: { note: bodyNote, imgs: [gearPen, triggerPen, capPen, ["pens/tip.jpg", ["The tip: a ball held in a metal housing", "Đầu bi: viên bi nằm trong vỏ kim loại"]]] },
      spot: {
        compare: [["ballpoint", "pens/refill-ballpoint.png"], ["gel", "pens/refill-gel.png"]],
        signs: [
          { name: ["Print on the refill", "Chữ in trên ruột"], text: ["TL, then the date. There is no word “Gel”.", "TL rồi đến ngày. Không có chữ “Gel”."] },
          { name: ["Tube width", "Độ to của ống"], text: ["Narrow, code 140 to 185. Gel starts at 250.", "Ống nhỏ, mã 140 đến 185. Gel từ 250 trở lên."] },
          { name: ["Tip joint", "Chỗ nối đầu bi"], text: ["The tip goes straight into the tube.", "Đầu bi gắn thẳng vào ống."] },
        ],
      },
      reasons: [
        { say: ["It lasts long", "Lâu hết mực"], because: ["A 0.5 mm tip writes 1,100–1,300 m. Gel writes 400–800 m.", "Ngòi 0.5 mm viết 1.100–1.300 m. Gel viết 400–800 m."] },
        { say: ["It is good to stock", "Hợp để dự trữ"], because: ["24 months shelf life. Gel has 18.", "Hạn dùng 24 tháng. Gel là 18 tháng."] },
        { say: ["It smudges less", "Ít lem tay"], because: { t: ["Oil-based ink usually dries faster than gel.", "Mực gốc dầu thường khô nhanh hơn mực gel."], added: true } },
        { say: ["It works on carbon copies", "Viết được giấy nhiều liên"], because: { t: ["The tip takes pressure better.", "Đầu bi chịu lực ấn tốt hơn."], added: true } },
      ],
      pitch: [
        "You write a lot, so I suggest a ballpoint. With a 0.5 tip it writes more than 1 kilometer. A gel pen writes about 400 to 800 meters. Would you like to try both?",
        "Anh/chị viết nhiều thì em gợi ý bút bi. Cùng ngòi 0.5, bút bi viết được hơn 1 cây số, bút gel khoảng 400 đến 800 mét. Anh/chị viết thử hai cây nhé?",
      ],
      avoid: { when: ["The customer wants many colors", "Khách thích nhiều màu"], id: "gel" },
      cost: [
        ["Few refill parts: tip, tube, ink, ink follower.", "Ruột ít chi tiết: đầu bi, ống, mực, chất chặn mực."],
        ["Little ink: about 0.2 g per refill.", "Ít mực: khoảng 0,2 g mỗi ruột."],
      ],
      similar: ["gel", "low-viscosity", "extruded"],
      errors: shared.penErrors,
      care: shared.penCare,
      dateCode: { pattern: "TL YY M DD MN", example: "TL 13 B 20 02", meaning: ["Made on 20 Feb 2013, machine 02. A is January, L is December.", "Sản xuất 20/02/2013, máy số 02. A là tháng 1, L là tháng 12."] },
      slides: "16–34, 57–60, 116",
    },

    /* ==================== GEL ==================== */
    {
      id: "gel",
      group: "writings",
      family: "pens",
      name: ["Gel pen", "Bút gel"],
      hook: ["Water-based, many colors, runs out faster", "Gốc nước, nhiều màu, nhanh hết mực"],
      card: "pens/gel-card.jpg",
      cates: ["Gel pens"],
      facts: ["viscosity", "length05", "point", "life"],
      specs: {
        base: ["Water", "Nước"],
        colorant: ["Dye or pigment", "Dye hoặc pigment"],
        colors: ["Blue, black, red, green, fashion colors", "Xanh, đen, đỏ, xanh lá, màu thời trang"],
        tip: ["Ball, 0.38–0.7 mm", "Viên bi, 0.38–0.7 mm"],
        point: "0.38, 0.5, 0.7 mm",
        viscosity: ["Under 1,500 cps", "Dưới 1.500 cps"],
        weight: "0.6–1.1 g",
        tube: "250, 300, 435",
        adapter: ["Yes", "Có"],
        length05: "400–800 m",
        length: "400–800 m",
        life: ["18 months", "18 tháng"],
        inkLife: ["2 years, glitter gel 1 year", "2 năm, gel nhũ 1 năm"],
        mark: "TL Gel 0.38 13B 20 02",
      },
      inside: {
        title: ["Inside the refill", "Bên trong ruột bút"],
        photo: "pens/refill-gel.png",
        pins: [2.5, 10.5, 47, 85, 95],
        drawing: ["pens/gel-refill-drawing.jpg", ["Refill with adapter, for cap pens and click pens", "Ruột có khớp nối, loại cho bút nắp và bút bấm"]],
        parts: [
          { name: ["Tip", "Đầu bi"], text: ["Housing and ball. Carries ink to the paper.", "Gồm vỏ và viên bi. Đưa mực ra giấy."] },
          { name: ["Adapter", "Khớp nối"], text: ["Joins the small tip to the wide tube.", "Nối đầu bi nhỏ với ống mực to."] },
          { name: ["Ink", "Mực"], text: ["Water-based, 0.6–1.1 g per refill.", "Gốc nước, 0,6–1,1 g mỗi ruột."] },
          { name: ["Ink follower", "Chất chặn mực"], text: ["Stops leaks and drain-back.", "Chống rò và chống mực chảy ngược."] },
          { name: ["Tube", "Ống mực"], text: ["Wide: code 250, 300 or 435.", "Ống to: mã 250, 300 hoặc 435."] },
        ],
        note: ["The tip must be protected with hotmelt or a pad seal.", "Bắt buộc bảo vệ đầu bi bằng hotmelt hoặc pad seal."],
      },
      body: { note: bodyNote, imgs: [capGripPen, gearPen, capPen] },
      spot: {
        compare: [["gel", "pens/refill-gel.png"], ["ballpoint", "pens/refill-ballpoint.png"]],
        signs: [
          { name: ["Print on the refill", "Chữ in trên ruột"], text: ["The word “Gel” is printed: TL Gel 0.38 13B 20 02.", "Có in chữ “Gel”: TL Gel 0.38 13B 20 02."] },
          { name: ["Tube width", "Độ to của ống"], text: ["Wide, code 250 and up. Ballpoint is 140 to 185.", "Ống to, từ mã 250 trở lên. Bút bi từ 140 đến 185."] },
          { name: ["Tip joint", "Chỗ nối đầu bi"], text: ["There is an adapter between tip and tube.", "Có khớp nối giữa đầu bi và ống."] },
        ],
      },
      reasons: [
        { say: ["It has more colors", "Nhiều màu hơn"], because: ["Standard colors plus fashion colors.", "Có màu cơ bản và màu thời trang."] },
        { say: ["It writes smoothly", "Viết trơn, nhẹ tay"], because: { t: ["Under 1,500 cps, over 10 times thinner than ballpoint ink.", "Dưới 1.500 cps, loãng hơn mực bút bi trên 10 lần."], added: true } },
        { say: ["The line looks bold", "Nét đậm, rõ"], because: { t: ["More ink goes on the paper per meter.", "Ra nhiều mực hơn trên mỗi mét."], added: true } },
      ],
      pitch: [
        "If you like colors and a smooth feel, choose gel. The ink is water-based and thin, so it glides. It runs out faster than a ballpoint, so take a spare refill.",
        "Nếu anh/chị thích nhiều màu và viết trơn thì chọn gel. Mực gốc nước, loãng nên viết nhẹ tay. Gel nhanh hết hơn bút bi, anh/chị nên lấy thêm ruột.",
      ],
      avoid: { when: { t: ["The customer needs a pen that lasts long or dries fast", "Khách cần viết lâu hết hoặc cần khô nhanh"], added: true }, id: "ballpoint" },
      cost: [
        ["One more part than ballpoint: the adapter.", "Nhiều hơn bút bi một chi tiết: khớp nối."],
        ["3 to 5 times more ink: 0.6–1.1 g against 0.2 g.", "Nhiều mực hơn 3 đến 5 lần: 0,6–1,1 g so với 0,2 g."],
        ["The tip needs hotmelt or a pad seal.", "Đầu bi cần hotmelt hoặc pad seal."],
      ],
      similar: ["ballpoint", "low-viscosity", "rollerball"],
      errors: shared.penErrors,
      care: shared.penCare,
      dateCode: { pattern: "TL Gel X.XX YYM DD MN", example: "TL Gel 0.38 13B 20 02", meaning: ["0.38 mm tip, made on 20 Feb 2013, machine 02.", "Ngòi 0.38 mm, sản xuất 20/02/2013, máy số 02."] },
      slides: "18–19, 24, 26, 28–29, 41–45, 57–60, 116",
    },

    /* ==================== LOW VISCOSITY ==================== */
    {
      id: "low-viscosity",
      group: "writings",
      family: "pens",
      name: ["Low viscosity ink pen", "Bút mực nhớt thấp"],
      hook: ["Oil-based like ballpoint, smooth like gel", "Gốc dầu như bi, trơn như gel"],
      card: "pens/low-viscosity-card.jpg",
      cates: ["Low viscosity ink pens"],
      facts: ["viscosity", "length05", "point", "life"],
      specs: {
        base: ["Oil", "Dầu"],
        colorant: "Dye",
        colors: ["Blue, black, red, green, fashion colors", "Xanh, đen, đỏ, xanh lá, màu thời trang"],
        tip: ["Ball, 0.5–1.0 mm", "Viên bi, 0.5–1.0 mm"],
        point: "0.5, 0.6, 0.7, 1.0 mm",
        viscosity: ["Under 1,500 cps", "Dưới 1.500 cps"],
        weight: ["About 0.22 g", "Khoảng 0,22 g"],
        tube: "157, 200",
        adapter: ["With tube 200", "Có, với ống 200"],
        length05: "700–800 m",
        length: "400–1,000 m",
        life: ["18 months", "18 tháng"],
        inkLife: ["2 years", "2 năm"],
        mark: "TL B 0.7 13B 20 02",
      },
      inside: {
        title: ["Inside the refill", "Bên trong ruột bút"],
        drawing: ["pens/gel-refill-drawing.jpg", ["Refill with adapter", "Ruột có khớp nối"]],
        parts: [
          { name: ["Tip", "Đầu bi"], text: ["Housing and ball.", "Gồm vỏ và viên bi."] },
          { name: ["Adapter", "Khớp nối"], text: ["Used with tube 200.", "Dùng với ống mã 200."] },
          { name: ["Tube", "Ống mực"], text: ["Code 157 or 200.", "Mã 157 hoặc 200."] },
          { name: ["Ink", "Mực"], text: ["Oil-based, about 0.22 g per refill.", "Gốc dầu, khoảng 0,22 g mỗi ruột."] },
          { name: ["Ink follower", "Chất chặn mực"], text: ["Stops leaks and drain-back.", "Chống rò và chống mực chảy ngược."] },
        ],
        note: ["Hotmelt must be used to protect the tip.", "Bắt buộc dùng hotmelt để bảo vệ đầu bi."],
      },
      body: { note: bodyNote, imgs: [capGripPen, capPen, gearPen] },
      spot: {
        signs: [
          { name: ["Print on the refill", "Chữ in trên ruột"], text: ["The letter B after TL: TL B 0.7 13B 20 02.", "Chữ B sau TL: TL B 0.7 13B 20 02."] },
          { name: ["Tube width", "Độ to của ống"], text: ["Code 157 or 200, narrower than gel.", "Mã 157 hoặc 200, nhỏ hơn ống gel."] },
        ],
      },
      reasons: [
        { say: ["It is super smooth", "Viết rất trơn"], because: ["Smooth writing with a constant, regular ink flow.", "Viết trơn, mực ra đều và ổn định."] },
        { say: ["The color is strong", "Màu tươi, đậm"], because: ["Fresh ink color in high intensity.", "Màu mực tươi, cường độ cao."] },
      ],
      pitch: [
        "This pen uses oil-based ink like a ballpoint, but the ink is much thinner. So it writes very smoothly.",
        "Cây này dùng mực gốc dầu như bút bi nhưng mực loãng hơn nhiều, nên viết rất trơn.",
      ],
      avoid: { when: ["The customer wants a pen that lasts longer", "Khách cần cây bút lâu hết mực hơn"], id: "ballpoint" },
      similar: ["gel", "ballpoint"],
      errors: shared.penErrors,
      care: shared.penCare,
      dateCode: { pattern: "TL B X.XX YYM DD MN", example: "TL B 0.7 13B 20 02", meaning: ["0.7 mm tip, made on 20 Feb 2013, machine 02.", "Ngòi 0.7 mm, sản xuất 20/02/2013, máy số 02."] },
      slides: "26, 28, 46–50, 57–60, 116",
    },

    /* ==================== EXTRUDED ==================== */
    {
      id: "extruded",
      group: "writings",
      family: "pens",
      name: ["Extruded pen", "Bút thân đùn"],
      hook: ["Very few parts, plenty of ink", "Rất ít chi tiết, nhiều mực"],
      card: "pens/extruded-card.jpg",
      cates: ["Direct fill ballpoint pens"],
      facts: ["viscosity", "length", "point", "life"],
      specs: {
        base: ["Oil", "Dầu"],
        colorant: "Dye",
        colors: ["Blue, black, red", "Xanh, đen, đỏ"],
        tip: ["Ball, 0.6 mm", "Viên bi, 0.6 mm"],
        point: "0.6 mm",
        viscosity: "2,000–5,000 cps",
        weight: ["About 0.39 g", "Khoảng 0,39 g"],
        length: "1,100–1,800 m",
        life: ["24 months", "24 tháng"],
        inkLife: ["2 years", "2 năm"],
        mark: "L6 25 02",
      },
      inside: {
        title: ["What it is made of", "Gồm những gì"],
        drawing: ["pens/extruded-parts.jpg", ["The whole pen: four parts", "Cả cây bút: bốn chi tiết"]],
        parts: [
          { name: ["Cap", "Nắp"], text: ["Covers the tip.", "Che đầu bi."] },
          { name: ["Tip", "Đầu bi"], text: ["Nickel silver housing, tungsten carbide ball.", "Vỏ nickel silver, bi tungsten carbide."] },
          { name: ["Adapter", "Khớp nối"], text: ["Joins the tip to the barrel.", "Nối đầu bi với thân bút."] },
          { name: ["Barrel", "Thân bút"], text: ["The drawing shows no separate refill.", "Trong hình không có ruột bút riêng."] },
        ],
        note: ["Hotmelt must be used to protect the tip.", "Bắt buộc dùng hotmelt để bảo vệ đầu bi."],
      },
      reasons: [
        { say: ["It writes a long way", "Viết được lâu"], because: ["1,100–1,800 m with a 0.6 mm tip.", "1.100–1.800 m với ngòi 0.6 mm."] },
      ],
      avoid: { when: ["The customer wants many colors", "Khách thích nhiều màu"], id: "gel" },
      cost: [["Only four parts: cap, tip, adapter, barrel.", "Chỉ bốn chi tiết: nắp, đầu bi, khớp nối, thân."]],
      similar: ["ballpoint", "low-viscosity"],
      errors: shared.penErrors,
      care: shared.penCare,
      dateCode: { pattern: "MY DD MN", example: "L6 25 02", meaning: ["Made on 25 Dec 2016, machine 02.", "Sản xuất 25/12/2016, máy số 02."] },
      check: [["The deck says “Extruded pen”. We matched it to “Direct fill ballpoint pens” in the catalogue.", "PPT gọi là “Extruded pen”. Trang đang ghép với nhóm “Direct fill ballpoint pens” của catalogue."]],
      slides: "35–40, 57–60, 116",
    },

    /* ==================== ROLLERBALL ==================== */
    {
      id: "rollerball",
      group: "writings",
      family: "pens",
      name: ["Rollerball pen", "Bút Rollerball"],
      hook: ["Free ink system, even and smooth", "Mực chảy tự do, nét đều"],
      card: "pens/rollerball-card.jpg",
      cates: ["Rollerball pens"],
      facts: ["viscosity", "length", "capOff", "life"],
      specs: {
        base: ["Water", "Nước"],
        colorant: "Pigment",
        viscosity: ["Under 20 cps", "Dưới 20 cps"],
        length: "1,200–1,500 m",
        capOff: ["30 hours", "30 giờ"],
        life: ["24 months", "24 tháng"],
        inkLife: ["2 years", "2 năm"],
      },
      inside: {
        title: ["What it is made of", "Gồm những gì"],
        drawing: ["pens/rollerball-parts.jpg", ["All parts of a rollerball pen", "Các chi tiết của bút Rollerball"]],
        parts: [
          { name: ["Regulator and nib", "Bộ điều tiết và đầu bút"], text: ["Keep the ink flow even.", "Giữ mực ra đều."] },
          { name: ["Barrel and plug", "Thân bút và nút đuôi"], text: ["Hold the free ink system.", "Chứa hệ mực tự do."] },
          { name: ["Inner cap and cap", "Nắp lót và nắp"], text: ["Keep the tip closed.", "Giữ kín đầu bút."] },
          { name: ["Clip and cap plug", "Cài và nút nắp"], text: ["Finish the cap.", "Hoàn thiện phần nắp."] },
        ],
      },
      body: { imgs: [["pens/rollerball-cutaway.jpg", ["Cutaway: how the ink moves", "Mặt cắt: đường đi của mực"]]] },
      reasons: [
        { say: ["The line is even", "Nét đều"], because: ["The free ink system gives continuous, smooth writing.", "Hệ mực tự do cho nét liên tục, trơn."] },
        { say: ["It writes a long way", "Viết được lâu"], because: ["1,200–1,500 m, more than gel.", "1.200–1.500 m, nhiều hơn gel."] },
      ],
      avoid: { when: ["The customer wants many colors", "Khách thích nhiều màu"], id: "gel" },
      similar: ["gel", "low-viscosity"],
      errors: shared.penErrors,
      care: shared.penCare,
      slides: "51–55, 57–60, 116",
    },

    /* ==================== REFILL ==================== */
    {
      id: "refill",
      group: "writings",
      name: ["Ink refill", "Ruột bút thay thế"],
      hook: ["Read the tube code to match it", "Đọc mã ống để chọn đúng ruột"],
      card: "pens/refill-ballpoint-opaque.png",
      facts: [],
      specs: { tube: ["140 to 435, by pen type", "140 đến 435, theo loại bút"] },
      inside: {
        title: ["How to read the tube code", "Cách đọc mã ống mực"],
        parts: [
          { name: "157", text: ["Tube width code. 140–185 ballpoint, 157 and 200 low viscosity, 250, 300, 435 gel.", "Mã độ to của ống. 140–185 bút bi, 157 và 200 mực nhớt thấp, 250, 300, 435 gel."] },
          { name: "A / B / BX", text: ["A transparent, B opaque, BX two twisted colors.", "A trong suốt, B đục, BX hai màu xoắn."] },
          { name: "109.5", text: ["Tube length.", "Chiều dài ống."] },
        ],
        note: ["Example: 157BX 109.5.", "Ví dụ: 157BX 109.5."],
      },
      spot: {
        compare: [["ballpoint", "pens/refill-ballpoint.png"], ["gel", "pens/refill-gel.png"]],
        signs: [{ name: ["Match the pen type first", "Xác định loại bút trước"], text: ["Look for the word “Gel” or the letter B after TL.", "Tìm chữ “Gel” hoặc chữ B sau TL."] }],
      },
      care: shared.penCare,
      slides: "3, 25–29, 34, 45, 50",
    },
  );
})(window.TL);
