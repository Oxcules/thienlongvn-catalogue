/**
 * Lưới sản phẩm chia cột theo BU (giống board trang chủ): tab ngành hàng + nút Mới 2026 + ô tìm + card.
 * Trong mỗi cột BU, mã được chọn nhiều đứng trước (KHÔNG hiện số thứ hạng).
 * Card: ảnh, ribbon New 2026, mã, tên, ô màu nhỏ (rê chuột hiện tên màu).
 * Dùng: TL.ProductGrid.mount({ filters, grid, count, products, onOpen })
 */
(function (TL) {
  "use strict";

  const { $$, escapeHtml: e, normalizeCode } = TL.utils;
  const { swatch } = TL.productCategories;

  function ribbons(p) {
    return `<span class="ribbons">${p.isNew ? `<span class="ribbon ribbon--new">New 2026</span>` : ""}</span>`;
  }

  /** 1 ô vuông / màu. Tên màu nằm trong data-name → CSS hiện khi rê chuột. */
  function swatches(colors) {
    return `<span class="swatches">${colors
      .map((name) => {
        const bg = swatch(name);
        return `<span class="sw${bg ? "" : " sw--unknown"}"${bg ? ` style="--sw:${bg}"` : ""} data-name="${e(name)}" title="${e(name)}"></span>`;
      })
      .join("")}</span>`;
  }

  function image(p, cls) {
    return (
      `<img class="${cls}${p.isPageImage ? " is-page" : ""}" src="${e(p.img)}" alt="${e(p.code)}" loading="lazy"` +
      ` onerror="this.outerHTML='<div class=&quot;${cls} img-missing&quot;>${e(p.code)}</div>'">`
    );
  }

  function card(p) {
    return `
      <article class="pcard">
        <button type="button" class="pcard__media" data-open="${e(p.code)}" aria-label="Xem chi tiết ${e(p.code)}">
          ${image(p, "pcard__img")}${ribbons(p)}
        </button>
        <div class="pcard__code">${e(p.code)}</div>
        <div class="pcard__title">${e(p.title)}</div>
        ${swatches(p.colors)}
      </article>`;
  }

  function mount({ filters, grid, count, products, onOpen }) {
    const state = { category: "all", fresh: false, query: "" };

    const tabs = [{ key: "all", name: "Tất cả" }]
      .concat(TL.MarketData.byCategory(products))
      .map((c) => {
        const n = c.key === "all" ? products.length : c.count;
        return `<button type="button" class="ptab" data-cat="${c.key}" aria-pressed="${c.key === "all"}">${e(c.name)} <small>${n}</small></button>`;
      })
      .join("");
    filters.innerHTML = `
      ${tabs}
      <button type="button" class="ptab ptab--flag" data-flag="fresh" aria-pressed="false">Mới 2026</button>
      <input class="pfilters__q" type="search" placeholder="Tìm mã…" aria-label="Tìm mã sản phẩm" autocomplete="off">`;

    // Cột BU: cùng thứ tự / màu với board trang chủ (business-units.js), chỉ lấy BU có mã ở thị trường này.
    const columns = TL.BUSINESS_UNITS.filter((bu) => products.some((p) => p.bu === bu.name));
    grid.style.setProperty("--cols", columns.length);

    function column(bu, list) {
      const mine = list.filter((p) => p.bu === bu.name); // đã sắp thứ tự sẵn trong market-data.js
      const total = products.filter((p) => p.bu === bu.name).length;
      return `
        <section class="bucol" style="--c:${bu.color}">
          <h3 class="bucol__head">${e(bu.name)}<small>${e(bu.nameVi)} · ${mine.length}/${total} mã</small></h3>
          <div class="bucol__cards">${mine.length ? mine.map(card).join("") : `<p class="pempty">—</p>`}</div>
        </section>`;
    }

    function render() {
      const list = products.filter(
        (p) =>
          (state.category === "all" || p.category === state.category) &&
          (!state.fresh || p.isNew) &&
          (!state.query || normalizeCode(`${p.code} ${p.title}`).includes(state.query)),
      );
      count.textContent = `${list.length} / ${products.length} mã`;
      grid.innerHTML = columns.map((bu) => column(bu, list)).join("");
    }

    filters.addEventListener("click", (event) => {
      const btn = event.target.closest(".ptab");
      if (!btn) return;
      if (btn.dataset.cat) {
        state.category = btn.dataset.cat;
        $$("[data-cat]", filters).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      } else {
        state[btn.dataset.flag] = !state[btn.dataset.flag];
        btn.setAttribute("aria-pressed", String(state[btn.dataset.flag]));
      }
      render();
    });
    filters.querySelector(".pfilters__q").addEventListener("input", (event) => {
      state.query = normalizeCode(event.target.value);
      render();
    });
    grid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open]");
      if (btn) onOpen(btn.dataset.open);
    });

    render();
  }

  TL.ProductGrid = { mount, ribbons, swatches, image };
})(window.TL);
