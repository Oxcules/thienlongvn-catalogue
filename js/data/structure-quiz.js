/**
 * Câu hỏi tình huống của trang structure.html (TL.STRUCTURE_QUIZ). Chữ viết dạng ["English", "Tiếng Việt"].
 *  options / answer: id sản phẩm trong structure-*.js
 */
(function (TL) {
  "use strict";

  TL.STRUCTURE_QUIZ = [
    {
      q: ["The refill is printed “TL Gel 0.38 13B 20 02”. Which pen is it?", "Trên ruột in “TL Gel 0.38 13B 20 02”. Đây là bút gì?"],
      options: ["ballpoint", "gel", "low-viscosity"],
      answer: "gel",
      why: ["The word “Gel” is printed after TL.", "Chữ “Gel” được in sau TL."],
    },
    {
      q: ["The refill has a wide tube, code 300, and an adapter. Which pen is it?", "Ruột có ống to, mã 300, và có khớp nối. Đây là bút gì?"],
      options: ["ballpoint", "gel", "low-viscosity"],
      answer: "gel",
      why: ["Codes 250, 300 and 435 are gel tubes. Ballpoint is 140 to 185.", "Mã 250, 300 và 435 là ống gel. Bút bi từ 140 đến 185."],
    },
    {
      q: ["A customer writes all day and wants the pen to last.", "Khách viết cả ngày, muốn lâu hết mực."],
      options: ["ballpoint", "gel", "fineliner"],
      answer: "ballpoint",
      why: ["With a 0.5 mm tip, ballpoint writes 1,100–1,300 m and gel 400–800 m.", "Cùng ngòi 0.5 mm, bút bi viết 1.100–1.300 m, bút gel 400–800 m."],
    },
    {
      q: ["A customer likes oil-based ink but wants a smoother pen.", "Khách thích mực gốc dầu nhưng muốn viết trơn hơn."],
      options: ["gel", "low-viscosity", "rollerball"],
      answer: "low-viscosity",
      why: ["It is oil-based with thin ink. Gel and rollerball are water-based.", "Mực gốc dầu, độ nhớt thấp. Gel và Rollerball đều gốc nước."],
    },
    {
      q: ["A teacher needs a marker that wipes off the board.", "Giáo viên cần bút viết bảng, lau được."],
      options: ["whiteboard", "permanent", "highlighter"],
      answer: "whiteboard",
      why: ["Both are alcohol-based, but only whiteboard ink is erasable.", "Lông bảng và lông dầu đều gốc cồn, nhưng chỉ lông bảng lau được."],
    },
    {
      q: ["A parent worries about color on the clothes.", "Phụ huynh sợ con làm dính màu ra áo."],
      options: ["fiber-pen", "washable", "acrylic"],
      answer: "washable",
      why: ["It washes off with water. Dry acrylic does not.", "Loại này rửa được bằng nước. Acrylic khô rồi thì không."],
    },
    {
      q: ["A customer wants to paint on a fabric bag.", "Khách muốn vẽ lên túi vải."],
      options: ["watercolor", "crayon", "acrylic"],
      answer: "acrylic",
      why: ["Acrylic works on fabric and cannot be washed off once dry.", "Acrylic dùng được trên vải và khô rồi không rửa trôi."],
    },
  ];
})(window.TL);
