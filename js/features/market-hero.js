/**
 * HERO trang thị trường: tiêu đề, đoạn giới thiệu (.md), 3 câu điểm nhấn, 4 con số.
 * Dùng: TL.MarketHero.render(element, { country, introHtml, highlights, products })
 */
(function (TL) {
  "use strict";

  const { escapeHtml: e } = TL.utils;
  const { TOP_N, top, sumShare, pct } = TL.MarketData;

  /** Câu điểm nhấn tự sinh khi JSON không có "highlights". */
  function autoHighlights(countryName, products) {
    const top3 = products.filter((p) => p.rank && p.rank <= 3).map((p) => e(p.code));
    const best = products.filter((p) => p.isBest);
    const fresh = products.filter((p) => p.isNew).length;
    return [
      top3.length && `<b>${top3.join(", ")}</b> là 3 sản phẩm được chọn nhiều nhất tại ${e(countryName)}.`,
      best.length && `<b>${best.length} sản phẩm chủ lực</b> tạo nên ~${pct(sumShare(best))} lựa chọn của khách hàng.`,
      fresh && `<b>${fresh} sản phẩm mới 2026</b> đã có mặt trên thị trường.`,
    ].filter(Boolean);
  }

  /** Đọc file .md giới thiệu; lỗi hoặc không có file → chuỗi rỗng. */
  async function loadIntro(mdFile) {
    try {
      const res = await fetch(mdFile, { cache: "no-cache" });
      if (!res.ok) return "";
      const md = (await res.text()).replace(/<!--[\s\S]*?-->/g, "").replace(/^#\s.*$/m, "").trim();
      return window.marked ? window.marked.parse(md) : md.split(/\n{2,}/).map((p) => `<p>${e(p)}</p>`).join("");
    } catch (_) {
      return "";
    }
  }

  function render(target, { country, introHtml, highlights, products }) {
    const lines = highlights.length ? highlights.map(e) : autoHighlights(country.name, products);
    const stats = [
      [products.length, "mã sản phẩm"],
      [new Set(products.map((p) => p.category)).size, "ngành hàng"],
      [products.filter((p) => p.isNew).length, "sản phẩm mới 2026"],
      [`~${pct(sumShare(top(products)))}`, `lựa chọn thuộc Top ${TOP_N}`],
    ];
    target.innerHTML = `
      <div>
        <h2 class="hero__title">Thế mạnh tại ${e(country.name)}</h2>
        <div class="hero__intro">${introHtml}</div>
        <ul class="hero__highlights">${lines.map((l) => `<li>${l}</li>`).join("")}</ul>
      </div>
      <dl class="hero__stats">
        ${stats.map(([value, label]) => `<div><dd>${e(value)}</dd><dt>${label}</dt></div>`).join("")}
      </dl>`;
  }

  TL.MarketHero = { render, loadIntro };
})(window.TL);
