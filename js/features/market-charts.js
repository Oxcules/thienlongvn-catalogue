/**
 * 3 biểu đồ (Chart.js) – chỉ dùng % hoặc số mã, không có số liệu tuyệt đối:
 *   1. Top 10 sản phẩm theo % lựa chọn (bar ngang)
 *   2. Cơ cấu theo ngành hàng (donut)
 *   3. Số mã theo ngành hàng – độ đa dạng (bar dọc)
 * Dùng: TL.MarketCharts.render({ pareto, paretoNote, donut, range }, products)
 */
(function (TL) {
  "use strict";

  const { TOP_N, top, sumShare, pct, byCategory } = TL.MarketData;

  const BRAND = "#0055a5";
  const BRAND_LIGHT = "#84b9f3";
  const INK = "#1d2430";
  const RANK_LABELS = { 1: "1st", 2: "2nd", 3: "3rd" };
  const tooltip = { displayColors: false, backgroundColor: INK, padding: 10, cornerRadius: 6 };

  /** Ghi giá trị ở đầu mỗi cột → không cần trục số. */
  const valueLabels = {
    id: "valueLabels",
    afterDatasetsDraw(chart, _args, opts) {
      const { ctx } = chart;
      const horizontal = chart.options.indexAxis === "y";
      ctx.save();
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.fillStyle = INK;
      ctx.textAlign = horizontal ? "left" : "center";
      ctx.textBaseline = horizontal ? "middle" : "bottom";
      chart.getDatasetMeta(0).data.forEach((bar, i) => {
        const text = opts.format(chart.data.datasets[0].data[i]);
        if (horizontal) ctx.fillText(text, bar.x + 6, bar.y);
        else ctx.fillText(text, bar.x, bar.y - 4);
      });
      ctx.restore();
    },
  };

  const bar = (data, color) => ({ data, backgroundColor: color, borderRadius: 4, borderSkipped: "start", barPercentage: 0.7 });
  const toPct = (share) => +(share * 100).toFixed(1);

  function paretoChart(Chart, canvas, products) {
    const list = top(products);
    new Chart(canvas, {
      type: "bar",
      data: {
        labels: list.map((p) => `${RANK_LABELS[p.rank] || `#${p.rank}`}  ${p.code}`),
        datasets: [bar(list.map((p) => toPct(p.share)), list.map((p) => (p.isBest ? BRAND : BRAND_LIGHT)))],
      },
      options: {
        indexAxis: "y",
        maintainAspectRatio: false,
        layout: { padding: { right: 48 } },
        scales: { x: { display: false }, y: { grid: { display: false }, border: { display: false }, ticks: { color: INK } } },
        plugins: {
          legend: { display: false },
          tooltip: { ...tooltip, callbacks: { label: (c) => `${c.raw}% lựa chọn` } },
          valueLabels: { format: (v) => `${v}%` },
        },
      },
      plugins: [valueLabels],
    });
  }

  function donutChart(Chart, canvas, products) {
    const cats = byCategory(products).filter((c) => c.share > 0);
    new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: cats.map((c) => `${c.name} ${toPct(c.share)}%`),
        datasets: [{ data: cats.map((c) => toPct(c.share)), backgroundColor: cats.map((c) => c.color), borderColor: "#fff", borderWidth: 2 }],
      },
      options: {
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 10, boxHeight: 10, color: INK } },
          tooltip: { ...tooltip, callbacks: { label: (c) => c.label } },
        },
      },
    });
  }

  function rangeChart(Chart, canvas, products) {
    const cats = byCategory(products);
    new Chart(canvas, {
      type: "bar",
      data: { labels: cats.map((c) => c.name.split(" ")), datasets: [bar(cats.map((c) => c.count), BRAND)] },
      options: {
        maintainAspectRatio: false,
        layout: { padding: { top: 22 } },
        scales: {
          y: { display: false, beginAtZero: true },
          x: { grid: { display: false }, ticks: { color: INK, font: { size: 11 }, maxRotation: 0, autoSkip: false } },
        },
        plugins: {
          legend: { display: false },
          tooltip: { ...tooltip, callbacks: { title: (items) => cats[items[0].dataIndex].name, label: (c) => `${c.raw} mã sản phẩm` } },
          valueLabels: { format: String },
        },
      },
      plugins: [valueLabels],
    });
  }

  function render({ pareto, paretoNote, donut, range }, products) {
    const Chart = window.Chart;
    if (!Chart) {
      paretoNote.textContent = "Không tải được thư viện biểu đồ.";
      return;
    }
    Chart.defaults.font.family = "system-ui, -apple-system, 'Segoe UI', sans-serif";
    paretoNote.textContent = `Top ${TOP_N} sản phẩm chiếm ~${pct(sumShare(top(products)))} lựa chọn của khách hàng.`;
    paretoChart(Chart, pareto, products);
    donutChart(Chart, donut, products);
    rangeChart(Chart, range, products);
  }

  TL.MarketCharts = { render };
})(window.TL);
