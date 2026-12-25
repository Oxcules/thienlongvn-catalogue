/**
 * Trang 1 từ khoá của structure.html (#term-dye, #term-viscosity…): nghĩa → sơ đồ liên kết → sản phẩm liên quan.
 *   TL.StructureTermPage.render(element, term, picked)
 *   TL.StructureTermPage.renderIndex(sectionInfo)   mục "Keywords" trên trang tổng
 */
(function (TL) {
  "use strict";

  const { $, $$ } = TL.utils;
  const { bi, biText } = TL;
  const { groups, products } = TL.STRUCTURE;
  const { img, section, block, btn, pickButton } = TL.StructureView;
  const { productsOf, relatedOf, decorate } = TL.StructureTerms;

  const termChip = (term) =>
    `<a class="st-chip" href="#term-${term.id}">${bi(term.name)}<span class="st-chip__count" title="Products / Sản phẩm">${productsOf(term).length}</span></a>`;

  /* ---------- Mục Keywords trên trang tổng ---------- */
  const renderIndex = (info) =>
    section({
      ...info,
      title: ["Keywords you will hear", "Từ khoá hay gặp"],
      html: `
        <p class="st-note">${bi(["Words with a dotted underline can be opened: hover or tap. The number is how many products use the keyword.", "Chữ có gạch chân chấm là xem được giải thích: rê chuột hoặc chạm vào. Con số là số sản phẩm liên quan."])}</p>
        ${TL.STRUCTURE_TERM_GROUPS.map((g) =>
          block(g.name, `<div class="st-chips">${TL.STRUCTURE_TERMS.filter((t) => t.group === g.id).map(termChip).join("")}</div>`),
        ).join("")}`,
    });

  /* ---------- Sơ đồ liên kết ---------- */
  function renderGraph(term, found) {
    const hubs = groups
      .map((g) => ({ ...g, items: found.filter((f) => f.product.group === g.id) }))
      .filter((g) => g.items.length)
      .map(
        (g) => `
        <div class="st-hub" data-node="right">
          <h3>${bi(g.name)}</h3>
          <ul>${g.items.map(({ product: p }) => `<li><a href="#${p.id}"><img src="${img(p.card)}" alt="">${bi(p.name)}</a></li>`).join("")}</ul>
        </div>`,
      )
      .join("");
    return `
      <div class="st-graph">
        <svg class="st-graph__lines" aria-hidden="true"></svg>
        <div class="st-graph__col">
          <p class="st-graph__label">${bi(["Related keywords", "Từ khoá liên quan"])}</p>
          ${relatedOf(term).map((t) => `<a class="st-node" data-node="left" href="#term-${t.id}">${bi(t.name)}</a>`).join("")}
        </div>
        <div class="st-graph__center"><b data-node="center">${bi(term.name)}</b></div>
        <div class="st-graph__col">
          <p class="st-graph__label">${bi(["Products", "Sản phẩm"])}</p>
          ${hubs}
        </div>
      </div>`;
  }

  /** Vẽ đường cong từ từ khoá ở giữa tới từng ô (điện thoại xếp dọc nên CSS ẩn lớp này). */
  function drawLines(target) {
    const graph = $(".st-graph", target);
    if (!graph || !graph.getClientRects().length) return;
    const box = graph.getBoundingClientRect();
    const center = $('[data-node="center"]', graph).getBoundingClientRect();
    const y0 = center.top + center.height / 2 - box.top;
    const lines = $$('[data-node="left"], [data-node="right"]', graph).map((node) => {
      const r = node.getBoundingClientRect();
      const isLeft = node.dataset.node === "left";
      const x0 = (isLeft ? center.left : center.right) - box.left;
      const x1 = (isLeft ? r.right : r.left) - box.left;
      const y1 = r.top + r.height / 2 - box.top;
      const mid = (x0 + x1) / 2;
      return `<path class="is-${node.dataset.node}" d="M${x0} ${y0} C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}"/><circle class="is-${node.dataset.node}" cx="${x1}" cy="${y1}" r="5"/>`;
    });
    $(".st-graph__lines", graph).innerHTML = lines.join("");
  }

  /* ---------- Sản phẩm có từ khoá ---------- */
  const renderFound = ({ product: p, value }, picked) => `
    <article class="st-card">
      <a class="st-card__open" href="#${p.id}">
        <span class="st-card__img"><img src="${img(p.card)}" alt="" loading="lazy"></span>
        <b class="st-card__name">${bi(p.name)}</b>
        ${value ? `<span class="st-card__value">${bi(value)}</span>` : bi(p.hook)}
      </a>
      ${pickButton(p, picked.includes(p.id))}
    </article>`;

  function render(target, term, picked) {
    const found = productsOf(term);
    const group = TL.STRUCTURE_TERM_GROUPS.find((g) => g.id === term.group);
    target.innerHTML = `
      <nav class="st-crumbs" aria-label="Breadcrumb">
        <a class="st-crumb st-crumb--all" href="#all-products" aria-label="All products / Tất cả sản phẩm">
          <span class="st-crumb__grid" aria-hidden="true"></span>${bi(["All products", "Tất cả sản phẩm"])}
        </a>
        <a class="st-crumb st-crumb--group" href="#keywords">${bi(["Keywords", "Từ khoá"])}</a>
        <span class="st-crumb st-crumb--now" aria-current="page">${bi(term.name)}</span>
      </nav>
      <header class="st-hero st-hero--term">
        <div>
          <p class="st-kind">${bi(group.name)}</p>
          <h1>${bi(term.name)}</h1>
          <p class="st-hook">${bi(term.what)}</p>
        </div>
        <div class="st-means">
          <h2>${bi(["For the product", "Với sản phẩm"])}</h2>
          ${bi({ t: term.means, added: term.added })}
          <p class="st-means__count"><b>${found.length}</b>${bi([`of ${products.length} products`, `trên ${products.length} sản phẩm`])}</p>
        </div>
      </header>
      ${section({ tone: "learn", short: ["Link map", "Sơ đồ liên kết"], title: ["What it connects to", "Liên kết với những gì"], html: renderGraph(term, found) })}
      ${section({
        tone: "ref",
        short: ["Products", "Sản phẩm"],
        title: [`Products linked to “${term.name[0]}”`, `Sản phẩm liên quan đến “${term.name[1]}”`],
        html: `<div class="st-grid">${found.map((f) => renderFound(f, picked)).join("")}</div>
          <div class="st-actions"><a class="st-btn" href="#keywords">${btn(["All keywords", "Tất cả từ khoá"], "grid")}</a></div>`,
      })}`;
    decorate(target, term.id);
    TL.StructureToc.mount(target);
    drawLines(target);
  }

  // khung đổi cỡ, chữ tải xong hoặc xoay màn hình thì vẽ lại đường nối
  const watcher = new ResizeObserver(() => drawLines($("#st-product")));
  watcher.observe($("#st-product"));

  TL.StructureTermPage = { render, renderIndex };
})(window.TL);
