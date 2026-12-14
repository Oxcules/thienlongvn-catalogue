/**
 * Trang chi tiết thị trường (market/<region>/<country>.html).
 * Chỉ ghép các phần: header/footer → dữ liệu → hero → lưới sản phẩm + modal → biểu đồ.
 * Mỗi phần nằm trong js/features/ (market-data, market-hero, product-grid, product-modal, market-charts).
 */
(function (TL) {
  "use strict";

  const { $, escapeHtml: e } = TL.utils;

  async function init() {
    const header = $("#site-header");
    const countryId = document.body.dataset.market;
    const match = TL.markets.findCountry(countryId);
    TL.SiteFooter.render($("#site-footer"));

    if (!match) {
      TL.SiteHeader.render(header, { title: "Không tìm thấy thị trường" });
      return showError(`Chưa khai báo thị trường "${e(countryId)}" trong js/data/markets.js.`);
    }
    const { country } = match;
    TL.SiteHeader.render(header, { title: `${country.name} · Sản phẩm nổi bật`, metaHtml: "Đang tải…", activeCountryId: country.id });

    let data;
    try {
      data = await TL.MarketData.load(country.id);
    } catch (_) {
      TL.SiteHeader.setMeta(header, "");
      return showError(
        `Không đọc được <b>data/${e(country.id)}.json</b>. Trang cần mở qua web server (GitHub Pages hoặc VS Code Live Server).`,
      );
    }
    const { products } = data;
    TL.SiteHeader.setMeta(header, `${products.length} mã sản phẩm · Cập nhật ${e(data.updated)}`);

    TL.MarketHero.render($("#hero"), {
      country,
      products,
      highlights: data.highlights,
      introHtml: await TL.MarketHero.loadIntro(`${country.id}.md`),
    });
    TL.ProductGrid.mount({
      filters: $("#product-filters"),
      grid: $("#product-grid"),
      count: $("#product-count"),
      products,
      onOpen: TL.ProductModal.create($("#product-modal"), { products, country }),
    });
    TL.MarketCharts.render(
      { pareto: $("#chart-pareto"), paretoNote: $("#pareto-note"), donut: $("#chart-donut"), range: $("#chart-range") },
      products,
    );
  }

  function showError(html) {
    const notice = $("#notice");
    notice.innerHTML = `<p>${html}</p>`;
    notice.classList.add("notice--warn");
    notice.hidden = false;
  }

  init();
})(window.TL);
