/**
 * Trang 1 sản phẩm của structure.html (#gel, #ballpoint…).
 * Phần nào chưa có dữ liệu thì tự ẩn, nên thêm sản phẩm mới chỉ cần sửa js/data/structure-*.js.
 * Dùng: TL.StructureDetail.render(element, product, picked)
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;
  const { bi, biText } = TL;
  const { groups, specNames, decoration } = TL.STRUCTURE;
  const { byId, img, section, block, cards, modelsOf, specRows, specCell, refillPhoto, partList, btn, sideName, pickButton } = TL.StructureView;

  const list = (items) => `<ul class="st-list">${items.map((x) => `<li>${bi(x)}</li>`).join("")}</ul>`;

  const figure = ([src, caption]) => `
    <figure class="st-figure">
      <a href="${img(src)}" target="_blank" rel="noopener"><img src="${img(src)}" alt="${biText(caption)}" loading="lazy"></a>
      <figcaption>${bi(caption)}</figcaption>
    </figure>`;

  function renderHero(p, picked) {
    const group = groups.find((g) => g.id === p.group);
    const facts = p.facts
      .filter((key) => p.specs[key])
      .map((key) => `<div><dt>${bi(specNames[key])}</dt><dd>${bi(p.specs[key])}</dd></div>`)
      .join("");
    const tags = TL.StructureTerms.termsOf(p)
      .map((t) => `<li><button type="button" class="st-term st-tag" data-term="${t.id}" aria-haspopup="dialog">${bi(t.name)}</button></li>`)
      .join("");
    return `
      <nav class="st-crumbs" aria-label="Breadcrumb">
        <a class="st-crumb st-crumb--all" href="#all-products" aria-label="All products / Tất cả sản phẩm">
          <span class="st-crumb__grid" aria-hidden="true"></span>${bi(["All products", "Tất cả sản phẩm"])}
        </a>
        <a class="st-crumb st-crumb--group" href="#group-${group.id}"><span class="st-crumb__no">${group.no}</span>${bi(group.name)}</a>
        <span class="st-crumb st-crumb--now" aria-current="page"><img src="${img(p.card)}" alt="">${bi(p.name)}</span>
      </nav>
      <header class="st-hero">
        <div>
          <h1>${bi(p.name)}</h1>
          <p class="st-hook">${bi(p.hook)}</p>
          ${tags ? `<ul class="st-tags" aria-label="Keywords / Từ khoá">${tags}</ul>` : ""}
          ${facts ? `<dl class="st-facts">${facts}</dl>` : ""}
          ${pickButton(p, picked.includes(p.id))}
        </div>
        <div class="st-hero__img"><img src="${img(p.card)}" alt="${biText(p.name)}"></div>
      </header>`;
  }

  function renderInside({ inside, ...p }) {
    if (!inside) return "";
    return section({
      tone: "learn",
      short: ["Inside", "Bên trong"],
      title: inside.title,
      html: `
        ${inside.photo ? refillPhoto({ ...p, inside }) : ""}
        ${partList(inside.parts, inside.photo ? inside.pins.length : 0)}
        ${inside.note ? `<p class="st-must">${bi(inside.note)}</p>` : ""}
        ${inside.drawing ? figure(inside.drawing) : ""}`,
    });
  }

  function renderBody({ body }) {
    if (!body) return "";
    return section({
      tone: "learn",
      short: ["Outside", "Bên ngoài"],
      title: ["The outside", "Bên ngoài"],
      html: `${body.note ? `<p class="st-lead">${bi(body.note)}</p>` : ""}<div class="st-gallery">${body.imgs.map(figure).join("")}</div>`,
    });
  }

  function renderSpot({ id: currentId, spot }) {
    if (!spot) return "";
    const photos = (spot.compare || [])
      .map(([id, src]) => {
        const other = byId.get(id);
        return `<div class="st-side st-side--${id}">${sideName(other, id === currentId)}${refillPhoto(other, src, null)}</div>`;
      })
      .join("");
    return section({
      tone: "learn",
      short: ["Recognize", "Nhận biết"],
      title: ["How do you recognize it?", "Nhìn vào đâu để nhận biết?"],
      html: `${photos ? `<div class="st-sides">${photos}</div>` : ""}${cards(spot.signs, true)}`,
    });
  }

  function renderReasons(p) {
    if (!p.reasons) return "";
    const other = p.avoid && byId.get(p.avoid.id);
    const talk = [
      p.pitch ? block(["What to say", "Nói với khách"], `<blockquote class="st-pitch">${bi(p.pitch)}</blockquote>`, "st-block--say") : "",
      other
        ? block(["Choose something else when", "Chọn loại khác khi"], `<p>${bi(p.avoid.when)}</p><a class="st-btn" href="#${other.id}">${btn(other.name, "", "arrow")}</a>`)
        : "",
    ].join("");
    return section({
      tone: "sell",
      short: ["Why buy", "Vì sao mua"],
      title: ["Why do customers buy it?", "Vì sao khách mua?"],
      html: `${cards(p.reasons.map((r) => ({ name: r.say, text: r.because })))}${talk ? `<div class="st-talk">${talk}</div>` : ""}`,
    });
  }

  function renderCost(p) {
    if (!p.cost) return "";
    const level = { low: ["Low cost", "Rẻ"], high: ["High cost", "Đắt"] };
    const rows = decoration
      .map((d) => `<tr><th scope="row">${bi(d.name)}</th><td>${bi(level[d.cost])}</td><td>${bi(d.note)}</td></tr>`)
      .join("");
    return section({
      tone: "sell",
      short: ["Cost", "Chi phí"],
      title: ["What affects the cost?", "Vì sao rẻ hay đắt?"],
      html: `
        ${cards(p.cost.map((name) => ({ name })))}
        <p class="st-note">${bi(["The deck gives no prices. This is read from the parts and the ink weight.", "PPT không có giá. Phần này suy ra từ số chi tiết và lượng mực."])}</p>
        <details class="st-more"><summary>${bi(["Printing on the pen also changes the cost", "Cách in trên thân bút cũng làm thay đổi giá"])}</summary>
          <table class="st-plain">${rows}</table></details>`,
    });
  }

  function renderCompared(p) {
    if (!p.similar) return "";
    const other = byId.get(p.similar[0]);
    const rows = specRows(p, other).filter((r) => r.left && r.right);
    const table = rows.length
      ? `<table class="st-versus st-versus--two">
          <thead><tr><td></td><th scope="col">${bi(p.name)}</th><th scope="col">${bi(other.name)}</th></tr></thead>
          <tbody>${rows.map((r) => `<tr><th scope="row">${bi(specNames[r.key])}</th><td>${bi(r.left)}</td><td>${bi(r.right)}</td></tr>`).join("")}</tbody>
        </table>`
      : "";
    const buttons = p.similar
      .map((id) => `<button type="button" class="st-btn st-btn--compare" data-versus="${p.id},${id}">${btn([`Compare with ${byId.get(id).name[0].toLowerCase()}`, `So với ${byId.get(id).name[1].toLowerCase()}`], "compare", "arrow")}</button>`)
      .join("");
    return section({
      tone: "compare",
      short: ["Compare", "So sánh"],
      title: ["Compared with similar types", "So với loại cùng nhóm"],
      html: `${table}<div class="st-actions">${buttons}</div>`,
    });
  }

  function renderSpecs(p) {
    const rows = Object.keys(specNames)
      .filter((key) => p.specs[key])
      .map((key) => `<tr><th scope="row">${bi(specNames[key])}</th><td>${specCell(p.specs[key])}</td></tr>`)
      .join("");
    return section({
      tone: "ref",
      short: ["Specs", "Thông số"],
      title: ["All specifications", "Toàn bộ thông số"],
      html: rows && `<table class="st-plain">${rows}</table>`,
    });
  }

  function renderCare(p) {
    const date = p.dateCode;
    return section({
      tone: "ref",
      short: ["Care", "Lỗi, bảo quản"],
      title: ["Problems and care", "Lỗi và bảo quản"],
      html: [
        p.errors ? block(["Common problems", "Lỗi hay gặp"], cards(p.errors.map((e) => ({ name: e.name, text: e.why })))) : "",
        p.care ? block(["How to keep it", "Cách bảo quản"], list(p.care)) : "",
        date
          ? block(
              ["Read the date code", "Đọc mã ngày"],
              `<code class="st-code">${escapeHtml(date.pattern)}<br>${escapeHtml(date.example)}</code>${bi(date.meaning)}`,
            )
          : "",
      ].join(""),
    });
  }

  function renderModels(p) {
    const models = modelsOf(p);
    const items = models
      .map((m) => {
        const src = url(`image/${m.img}`);
        const photo = m.kind === "crop" ? `<img src="${src}" alt="" loading="lazy">` : "";
        return `<li><a href="${src}" target="_blank" rel="noopener">${photo}<span>${escapeHtml(m.code)}</span></a></li>`;
      })
      .join("");
    return section({
      tone: "ref",
      short: ["Models", "Mã hàng"],
      title: [`Models in the catalogue: ${models.length}`, `Mã hàng trong catalogue: ${models.length}`],
      html: items && `<ul class="st-models">${items}</ul>`,
    });
  }

  function renderCheck(p) {
    const source = `<p class="st-source">${bi([`Source: Detail-ThienLong-Product, slides ${p.slides}.`, `Nguồn: Detail-ThienLong-Product, slide ${p.slides}.`])}</p>`;
    return section({
      tone: "ref",
      short: ["Source", "Nguồn"],
      title: p.check ? ["Source and points to confirm", "Nguồn và điều cần xác nhận"] : ["Source", "Nguồn"],
      html: `${p.check ? list(p.check) : ""}${source}`,
    });
  }

  function render(target, p, picked) {
    target.innerHTML = [
      renderHero(p, picked),
      renderInside(p),
      renderBody(p),
      renderSpot(p),
      renderReasons(p),
      renderCost(p),
      renderCompared(p),
      renderSpecs(p),
      renderCare(p),
      renderModels(p),
      renderCheck(p),
    ].join("");
    TL.StructureTerms.decorate(target);
    TL.StructureToc.mount(target);
  }

  TL.StructureDetail = { render };
})(window.TL);
