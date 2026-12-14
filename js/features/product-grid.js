/**
 * Lưới sản phẩm chia cột theo BU (giống board trang chủ): tab ngành hàng + nút Best Seller / Mới + ô tìm + card.
 * Trong mỗi cột BU, card xếp theo thứ hạng.
 * Card: ảnh, thứ hạng (1st 2nd 3rd · #4…#10), ribbon, mã, tên, ô màu nhỏ (rê chuột hiện tên màu).
 * Dùng: TL.ProductGrid.mount({ filters, grid, count, products, onOpen })
 */
(function (TL) {
  "use strict";

  const { $$, escapeHtml: e, normalizeCode } = TL.utils;
  const { swatch } = TL.productCategories;
  const { TOP_N } = TL.MarketData;

  const RANK_LABELS = { 1: "1st", 2: "2nd", 3: "3rd" };

  function rankTag(p) {
    if (!p.rank || p.rank > TOP_N) return "";
    const tier = p.rank <= 3 ? ` rank--${p.rank}` : "";
    return `<span class="rank${tier}" title="Top ${p.rank} tại thị trường">${RANK_LABELS[p.rank] || `#${p.rank}`}</span>`;
  }

  function ribbons(p) {
    const tags = [p.isBest && `<span class="ribbon">Best Seller</span>`, p.isNew && `<span class="ribbon ribbon--new">New 2026</span>`];
    return `<span class="ribbons">${tags.filter(Boolean).join("")}</span>`;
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
      <article class="pcard${p.isBest ? " is-best" : ""}">
        <button type="button" class="pcard__media" data-open="${e(p.code)}" aria-label="Xem chi tiết ${e(p.code)}">
          ${image(p, "pcard__img")}${rankTag(p)}${ribbons(p)}
        </button>
        <div class="pcard__code">${e(p.code)}</div>
        <div class="pcard__title">${e(p.title)}</div>
        ${swatches(p.colors)}
      </article>`;
  }

  function mount({ filters, grid, count, products, onOpen }) {
    const state = { category: "all", best: false, fresh: false, query: "" };

    const tabs = [{ key: "all", name: "Tất cả" }]
      .concat(TL.MarketData.byCategory(products))
      .map((c) => {
        const n = c.key === "all" ? products.length : c.count;
        return `<button type="button" class="ptab" data-cat="${c.key}" aria-pressed="${c.key === "all"}">${e(c.name)} <small>${n}</small></button>`;
      })
      .join("");
    filters.innerHTML = `
      ${tabs}
      <button type="button" class="ptab ptab--flag" data-flag="best" aria-pressed="false">★ Best Seller</button>
      <button type="button" class="ptab ptab--flag" data-flag="fresh" aria-pressed="false">Mới 2026</button>
      <input class="pfilters__q" type="search" placeholder="Tìm mã…" aria-label="Tìm mã sản phẩm" autocomplete="off">`;

    // Cột BU: cùng thứ tự / màu với board trang chủ (business-units.js), chỉ lấy BU có mã ở thị trường này.
    const columns = TL.BUSINESS_UNITS.filter((bu) => products.some((p) => p.bu === bu.name));
    grid.style.setProperty("--cols", columns.length);

    function column(bu, list) {
      const mine = list.filter((p) => p.bu === bu.name); // đã xếp theo thứ hạng từ market-data.js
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
          (!state.best || p.isBest) &&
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

  TL.ProductGrid = { mount, rankTag, ribbons, swatches, image };
})(window.TL);
