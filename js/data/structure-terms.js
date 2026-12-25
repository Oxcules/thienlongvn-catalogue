/**
 * TỪ KHOÁ của trang structure.html (TL.STRUCTURE_TERMS). Nạp sau js/data/structure*.js.
 * Thêm 1 từ khoá = thêm 1 khối ở đây: web tự gạch chân chữ, tự có trang #term-<id>, sơ đồ liên kết và danh sách sản phẩm.
 *
 *  id        dùng cho link #term-<id>
 *  group     khoá trong TERM_GROUPS
 *  name      ["English", "Tiếng Việt"]
 *  words     chữ tiếng Anh trên trang sẽ bấm được (không phân biệt hoa thường, khớp nguyên từ)
 *  exact     chỉ bấm được khi cả ô chỉ có đúng chữ này (vd. ô "Oil", để không dính "Oil pastel")
 *  what      nghĩa là gì · means: có nghĩa gì với sản phẩm, với khách
 *  added     true = phần giải thích là kiến thức chung, không có trong PPT → web tự gắn nhãn
 *  find      cách tìm sản phẩm liên quan, đúng 1 điều kiện là đủ:
 *              { spec: "colorant", has: "dye" }  thông số có chứa chữ này (bỏ `has` = có thông số là được)
 *              { part: "Adapter" }               bộ phận có tên chứa chữ này
 *              { ids: ["gel"] }                  liệt kê thẳng
 *  related   id các từ khoá nối với từ này trong sơ đồ (chỉ cần khai 1 chiều)
 *  tag       true = hiện thành nhãn ở đầu trang sản phẩm
 */
(function (TL) {
  "use strict";

  TL.STRUCTURE_TERM_GROUPS = [
    { id: "ink", name: ["Ink", "Mực"] },
    { id: "parts", name: ["Parts", "Bộ phận"] },
    { id: "use", name: ["Performance", "Khả năng sử dụng"] },
    { id: "body", name: ["Pen style", "Kiểu bút"] },
  ];

  TL.STRUCTURE_TERMS = [
    /* ---------- Mực ---------- */
    {
      id: "colorant", group: "ink", name: ["Colorant", "Hệ màu"], words: ["colorant"], added: true,
      what: ["What gives the ink its color. It is a dye or a pigment.", "Chất tạo màu cho mực. Có hai loại: dye hoặc pigment."],
      means: ["It decides how well the color holds up to water and light.", "Quyết định màu bền với nước và ánh sáng đến đâu."],
      find: [{ spec: "colorant" }], related: ["dye", "pigment"],
    },
    {
      id: "dye", group: "ink", name: ["Dye", "Dye (phẩm màu tan)"], words: ["dye"], tag: true, added: true,
      what: ["Color fully dissolved in the ink, like sugar in water.", "Màu tan hết trong mực, giống đường tan trong nước."],
      means: ["Bright color and easy flow. It usually fades or runs sooner than pigment.", "Màu tươi, mực dễ ra. Thường phai hoặc nhoè sớm hơn pigment."],
      find: [{ spec: "colorant", has: "dye" }], related: ["pigment", "oil-based", "water-based", "alcohol-based"],
    },
    {
      id: "pigment", group: "ink", name: ["Pigment", "Pigment (bột màu)"], words: ["pigment"], tag: true, added: true,
      what: ["Very fine solid color particles spread in the ink. They do not dissolve.", "Hạt màu rắn rất mịn phân tán trong mực, không tan."],
      means: ["Usually resists water and light better than dye. The particles can settle, so store markers flat.", "Thường bền nước, bền sáng hơn dye. Hạt màu có thể lắng, nên đặt bút lông nằm ngang."],
      find: [{ spec: "colorant", has: "pigment" }], related: ["water-based", "alcohol-based"],
    },
    {
      id: "viscosity", group: "ink", name: ["Viscosity", "Độ nhớt"], words: ["viscosity", "cps"], added: true,
      what: ["How thick the ink is, measured in cps. Honey is thick, water is thin.", "Độ đặc của mực, đo bằng cps. Mật ong thì đặc, nước thì loãng."],
      means: ["Lower cps means the pen glides more easily, but the ink usually runs out faster.", "Số cps càng thấp thì viết càng trơn, nhưng thường nhanh hết mực hơn."],
      find: [{ spec: "viscosity" }], related: ["oil-based", "water-based", "write-out", "free-ink"],
    },
    {
      id: "oil-based", group: "ink", name: ["Oil-based ink", "Mực gốc dầu"], words: ["oil-based"], exact: ["oil"], tag: true, added: true,
      what: ["Ink whose liquid part is oil.", "Mực có phần chất lỏng là dầu."],
      means: ["Usually dries fast and smudges less.", "Thường khô nhanh và ít lem tay."],
      find: [{ spec: "base", has: "oil" }], related: ["water-based"],
    },
    {
      id: "water-based", group: "ink", name: ["Water-based ink", "Mực gốc nước"], words: ["water-based"], exact: ["water"], tag: true, added: true,
      what: ["Ink whose liquid part is water.", "Mực có phần chất lỏng là nước."],
      means: ["Flows easily and has little smell. It usually takes longer to dry.", "Ra mực dễ, ít mùi. Thường lâu khô hơn."],
      find: [{ spec: "base", has: "water" }], related: ["alcohol-based"],
    },
    {
      id: "alcohol-based", group: "ink", name: ["Alcohol-based ink", "Mực gốc cồn"], words: ["alcohol-based"], exact: ["alcohol"], tag: true, added: true,
      what: ["Ink whose liquid part is alcohol.", "Mực có phần chất lỏng là cồn."],
      means: ["Dries in seconds, even on smooth surfaces. It also dries in the nib, so recap after use.", "Khô trong vài giây, kể cả trên bề mặt trơn. Đầu bút cũng mau khô, nên đậy nắp sau khi dùng."],
      find: [{ spec: "base", has: "alcohol" }], related: ["cap-off", "erase-wash"],
    },
    {
      id: "free-ink", group: "ink", name: ["Free ink system", "Hệ mực tự do"], words: ["free ink system", "free ink"], tag: true,
      what: ["The ink moves freely in the barrel, and a regulator controls the flow.", "Mực chảy tự do trong thân bút, có bộ điều tiết giữ mực ra đều."],
      means: ["Even, continuous, smooth writing.", "Nét đều, liên tục và trơn."],
      find: [{ ids: ["rollerball"] }], related: ["nib", "write-out"],
    },

    /* ---------- Bộ phận ---------- */
    {
      id: "tip", group: "parts", name: ["Tip", "Đầu bi"], words: ["tip", "tips"],
      what: ["A metal housing that holds a ball. It carries ink to the paper.", "Vỏ kim loại giữ viên bi. Đưa mực ra giấy."],
      means: ["If the ball is missing or stuck, the pen does not write. Do not drop the pen.", "Mất bi hoặc bi không lăn thì bút không ra mực. Tránh làm rơi bút."],
      find: [{ spec: "tip", has: "ball" }, { part: "tip" }], related: ["point-size", "adapter", "hotmelt", "nib"],
    },
    {
      id: "nib", group: "parts", name: ["Nib", "Đầu xơ"], words: ["nib", "nibs"],
      what: ["The writing end of a marker. It carries ink from the reservoir to the surface.", "Đầu viết của bút lông. Đưa mực từ lõi chứa ra bề mặt."],
      means: ["The shape sets the line: bullet, chisel, fine or extra fine.", "Hình dáng quyết định nét: tròn, vát, mảnh hoặc rất mảnh."],
      find: [{ spec: "tip", has: "nib" }, { part: "nib" }], related: ["reservoir", "point-size"],
    },
    {
      id: "adapter", group: "parts", name: ["Adapter", "Khớp nối"], words: ["adapter"], tag: true,
      what: ["A small joint between a small tip and a wide tube.", "Chi tiết nhỏ nối đầu bi nhỏ với ống mực to."],
      means: ["A quick way to recognize gel: a standard ballpoint refill has no adapter.", "Dấu hiệu nhận ra bút gel: ruột bút bi thường không có khớp nối."],
      find: [{ ids: ["gel", "low-viscosity", "extruded"] }], related: ["tube"],
    },
    {
      id: "tube", group: "parts", name: ["Tube code", "Mã ống mực"], words: ["tube code", "tube"],
      what: ["The tube holds the ink. Its code tells how wide it is.", "Ống chứa mực. Mã ống cho biết ống to hay nhỏ."],
      means: ["Use it to choose the right refill: 140–185 ballpoint, 157 and 200 low viscosity, 250 and up gel.", "Dùng để chọn đúng ruột: 140–185 bút bi, 157 và 200 mực nhớt thấp, từ 250 là gel."],
      find: [{ spec: "tube" }], related: ["ink-follower"],
    },
    {
      id: "ink-follower", group: "parts", name: ["Ink follower", "Chất chặn mực"], words: ["ink follower"],
      what: ["A layer behind the ink that keeps the ink balanced in the tube.", "Lớp nằm sau mực, giữ mực cân bằng trong ống."],
      means: ["Protects the refill from leaking and from ink draining back.", "Giúp ruột bút không rò và mực không chảy ngược."],
      find: [{ part: "ink follower" }], related: ["viscosity"],
    },
    {
      id: "hotmelt", group: "parts", name: ["Hotmelt or pad seal", "Hotmelt hoặc pad seal"], words: ["hotmelt or a pad seal", "hotmelt", "pad seal"], tag: true,
      what: ["A cover placed on a new tip to protect it.", "Lớp che đặt lên đầu bi mới để bảo vệ."],
      means: ["It must be used on these pens. Without it the tip is not protected.", "Bắt buộc dùng cho các loại bút này. Không có thì đầu bi không được bảo vệ."],
      find: [{ ids: ["gel", "low-viscosity", "extruded"] }], related: ["ink-follower"],
    },
    {
      id: "reservoir", group: "parts", name: ["Reservoir", "Lõi chứa mực"], words: ["reservoir"],
      what: ["The part inside a marker that holds the ink.", "Phần bên trong bút lông, dùng để chứa mực."],
      means: ["It feeds the nib. Cap and end plug keep it from drying out.", "Cấp mực cho đầu xơ. Nắp và nút đuôi giữ cho mực không khô."],
      find: [{ part: "reservoir" }], related: ["cap-off"],
    },

    /* ---------- Khả năng sử dụng ---------- */
    {
      id: "write-out", group: "use", name: ["Write-out length", "Độ dài viết"], words: ["write-out"],
      what: ["How many meters one pen writes before the ink runs out.", "Số mét viết được cho đến khi hết mực."],
      means: ["Tells the customer how long the pen lasts. With a 0.5 mm tip: ballpoint 1,100–1,300 m, gel 400–800 m.", "Cho khách biết bút dùng được bao lâu. Cùng ngòi 0.5 mm: bút bi 1.100–1.300 m, gel 400–800 m."],
      find: [{ spec: "length" }], related: ["point-size"],
    },
    {
      id: "point-size", group: "use", name: ["Point size", "Cỡ ngòi"], words: ["point size"], added: true,
      what: ["The size of the ball or nib, in millimeters.", "Kích thước viên bi hoặc đầu xơ, tính bằng milimét."],
      means: ["A smaller number gives a thinner line.", "Số càng nhỏ thì nét càng mảnh."],
      find: [{ spec: "point" }], related: [],
    },
    {
      id: "cap-off", group: "use", name: ["Cap-off time", "Thời gian mở nắp"], words: ["cap-off time", "cap-off"], added: true,
      what: ["How long the pen can stay open and still write.", "Thời gian để hở nắp mà bút vẫn viết được."],
      means: ["A longer time is safer for people who forget to recap.", "Càng dài càng yên tâm cho người hay quên đậy nắp."],
      find: [{ spec: "capOff" }], related: ["shelf-life"],
    },
    {
      id: "shelf-life", group: "use", name: ["Shelf life", "Hạn dùng"], words: ["shelf life"], added: true,
      what: ["How long the product keeps its quality in storage.", "Thời gian sản phẩm giữ được chất lượng khi lưu kho."],
      means: ["Important for customers who buy to keep in stock.", "Quan trọng với khách mua để dự trữ."],
      find: [{ spec: "life" }], related: [],
    },
    {
      id: "erase-wash", group: "use", name: ["Erasable or washable", "Xoá được, rửa được"], words: ["erasable", "unerasable", "washable", "erase or wash"], added: true,
      what: ["Erasable wipes off the board. Washable comes off with water.", "Erasable là lau được trên bảng. Washable là rửa được bằng nước."],
      means: ["Ask where the customer will write, then check this first.", "Hỏi khách viết lên đâu, rồi xem mục này trước."],
      find: [{ spec: "wash" }], related: ["pigment"],
    },

    /* ---------- Kiểu bút ---------- */
    {
      id: "stic-pen", group: "body", name: ["Stic pen", "Bút đậy nắp"], words: ["stic pen"],
      what: ["A pen with a cap. Pull the cap off to write.", "Bút có nắp. Mở nắp để viết."],
      means: ["The style does not tell the ink type. Ballpoint and gel can both be stic pens.", "Kiểu bút không cho biết loại mực. Bút bi và bút gel đều có loại đậy nắp."],
      find: [{ ids: ["ballpoint", "gel", "low-viscosity"] }], related: ["knock-pen", "tip"],
    },
    {
      id: "knock-pen", group: "body", name: ["Knock pen", "Bút bấm"], words: ["knock pen"],
      what: ["A pen with a button and a spring. Click to write.", "Bút có nút bấm và lò xo. Bấm để viết."],
      means: ["The style does not tell the ink type. Retract the tip after use.", "Kiểu bút không cho biết loại mực. Bấm thu ngòi sau khi dùng."],
      find: [{ ids: ["ballpoint", "gel", "low-viscosity"] }], related: ["tip"],
    },
  ];
})(window.TL);
