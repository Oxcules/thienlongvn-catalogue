/**
 * Khung chi tiết sản phẩm (<dialog>): ảnh lớn, thứ hạng, màu, trang catalogue, nút liên hệ.
 * Dùng: const open = TL.ProductModal.create(dialogEl, { products, country }); open("FO-047");
 * Nút [Liên hệ đặt hàng] chỉ hiện khi markets.js có contact.email / contact.zalo cho nước đó.
 */
(function (TL) {
  "use strict";

  const { escapeHtml: e } = TL.utils;
  const { rankTag, ribbons, swatches, image } = TL.ProductGrid;

  function contactButtons(country, code) {
    const { email, zalo } = country.contact || {};
    const subject = encodeURIComponent(`[${country.name}] Đặt hàng ${code}`);
    return [
      email && `<a class="mbtn" href="mailto:${e(email)}?subject=${subject}">Liên hệ đặt hàng</a>`,
      zalo && `<a class="mbtn mbtn--ghost" href="https://zalo.me/${e(zalo)}" target="_blank" rel="noopener">Zalo</a>`,
    ]
      .filter(Boolean)
      .join("");
  }

  function create(dialog, { products, country }) {
    dialog.addEventListener("click", (event) => {
      // Nút × hoặc bấm ra nền mờ bên ngoài → đóng
      if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
    });

    return function open(code) {
      const p = products.find((x) => x.code === code);
      if (!p) return;
      const category = TL.productCategories.byKey.get(p.category).name;
      dialog.innerHTML = `
        <button type="button" class="modal__close" data-close aria-label="Đóng">×</button>
        <div class="modal__media">${image(p, "modal__img")}</div>
        <div class="modal__info">
          <div class="modal__tags">${rankTag(p)}${ribbons(p)}</div>
          <h3>${e(p.code)}</h3>
          <p class="modal__title">${e(p.title)}</p>
          <dl>
            <dt>Ngành hàng</dt><dd>${e(category)}</dd>
            <dt>Màu có sẵn</dt><dd>${p.colors.length ? `${swatches(p.colors)} ${e(p.colors.join(" · "))}` : "Một mẫu"}</dd>
            ${p.page ? `<dt>Catalogue 2026</dt><dd>Trang ${p.page}</dd>` : ""}
          </dl>
          <div class="modal__actions">${contactButtons(country, p.code)}</div>
        </div>`;
      dialog.showModal();
    };
  }

  TL.ProductModal = { create };
})(window.TL);
