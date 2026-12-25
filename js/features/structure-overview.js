/**
 * Trang tổng của structure.html: tìm mã → cây bút gồm gì → bi hay gel → từ khoá → tất cả sản phẩm → khách nói gì.
 * Dùng: TL.StructureOverview.render(element)
 */
(function (TL) {
  "use strict";

  const { $, escapeHtml, normalizeCode } = TL.utils;
  const { bi } = TL;
  const { groups, anatomy, ballpointVsGel, needs, products, specNames } = TL.STRUCTURE;
  const { byId, img, section, block, cards, refillPhoto, partList, btn, sideName, pickButton } = TL.StructureView;

  const MAX_CODES = 8;

  /** Các mục của trang tổng: id, màu, tên. Dùng cho ô lối tắt đầu trang và thanh mục lục. */
  const SECTIONS = {
    parts: { id: "pen-parts", tone: "learn", short: ["Inside a pen", "Cây bút gồm gì"] },
    versus: { id: "ballpoint-or-gel", tone: "compare", short: ["Ballpoint or gel", "Bi hay gel"] },
    terms: { id: "keywords", tone: "learn", short: ["Keywords", "Từ khoá"] },
    products: { id: "all-products", tone: "ref", short: ["All products", "Tất cả sản phẩm"] },
    needs: { id: "customer-needs", tone: "sell", short: ["Customer needs", "Khách cần gì"] },
  };
  /* ---------- Tìm theo tên hoặc mã hàng ---------- */
  /** "Bút dạ quang" ≡ "but da quang" ≡ "BUTDAQUANG" */
  const plain = (text) =>
    normalizeCode(String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d"));

  const typeOf = (item) => products.find((p) => (p.cates || []).includes(item.cate) || (p.codes || []).includes(item.code));

  function renderResults(query) {
    const q = plain(query);
    if (q.length < 2) return "";
    const types = products.filter((p) => p.name.some((n) => plain(n).includes(q)));
    const found = TL.CATALOGUE.filter((item) => normalizeCode(item.code).includes(q));
    // mã đã có trang cấu tạo lên trước
    const codes = [...found.filter(typeOf), ...found.filter((item) => !typeOf(item))].slice(0, MAX_CODES);
    const terms = TL.STRUCTURE_TERMS.filter((t) => [...t.name, ...t.words].some((n) => plain(n).includes(q)));
    const rows = [
      ...terms.map((t) => `<li><a href="#term-${t.id}"><b>${bi(["Keyword", "Từ khoá"])}</b>${bi(t.name)}</a></li>`),
      ...types.map((p) => `<li><a href="#${p.id}">${bi(p.name)}</a></li>`),
      ...codes.map((item) => {
        const p = typeOf(item);
        return p
          ? `<li><a href="#${p.id}"><b>${escapeHtml(item.code)}</b> ${bi(p.name)}</a></li>`
          : `<li class="st-none"><b>${escapeHtml(item.code)}</b> ${bi([`${item.cate}. No structure page yet.`, "Chưa có trang cấu tạo cho loại này."])}</li>`;
      }),
    ];
    return rows.length ? `<ul>${rows.join("")}</ul>` : `<p class="st-none">${bi(["Nothing found. Try another name or code.", "Không tìm thấy. Thử tên hoặc mã khác."])}</p>`;
  }

  const renderTools = () => `
    <div class="st-tools">
      <div class="st-search" role="search">
        <label for="st-q">${bi(["Find by name or product code", "Tìm theo tên hoặc mã hàng"])}</label>
        <input id="st-q" type="search" placeholder="FO-GEL04, highlighter, bút bi" autocomplete="off">
        <div id="st-results" class="st-results" aria-live="polite"></div>
      </div>
      <nav class="st-jumps" aria-label="Sections">
        ${Object.values(SECTIONS)
          .map((s) => `<a href="#${s.id}" data-tone="${s.tone}">${bi(s.short)}</a>`)
          .join("")}
      </nav>
      <div class="st-quick">
        <button type="button" class="st-btn st-btn--light" data-picker>${btn(["Compare 2 products", "So sánh 2 sản phẩm"], "compare", "arrow")}</button>
        <button type="button" class="st-btn st-btn--light" data-quiz>${btn(["Quick quiz", "Kiểm tra nhanh"], "quiz", "arrow")}</button>
      </div>
    </div>`;

  /* ---------- 1. Cây bút gồm gì ---------- */
  function renderBranch(part, media) {
    return `
      <li class="st-branch">
        <h3>${bi(part.name)}</h3>
        <p class="st-tells">${bi(part.tells)}</p>
        <div class="st-branch__img">${media}</div>
        <p>${bi(part.job)}</p>
        ${partList(part.parts.map(([name, text]) => ({ name, text })))}
      </li>`;
  }

  const renderAnatomy = () =>
    section({
      ...SECTIONS.parts,
      title: ["What is a pen made of?", "Một cây bút gồm những gì?"],
      html: `
        <p class="st-lead">${bi(["The body tells you the style. The refill tells you the type.", "Vỏ cho biết kiểu dáng, ruột mới cho biết loại bút."])}</p>
        <div class="st-tree">
          <div class="st-tree__root">${bi(["A pen", "Cây bút"])}</div>
          <ul>
            ${renderBranch(anatomy.body, `<img src="${img("pens/ballpoint-parts-gear.jpg")}" alt="">`)}
            ${renderBranch(anatomy.refill, `<img src="${img("pens/gel-refill-drawing.jpg")}" alt="">`)}
          </ul>
        </div>`,
    });
  /* ---------- 2. Bi hay gel ---------- */
  function renderSide(p) {
    return `
      <article class="st-side st-side--${p.id}">
        ${sideName(p)}
        ${refillPhoto(p)}
        <ol class="st-legend">${p.inside.parts
          .slice(0, p.inside.pins.length)
          .map((x) => `<li>${bi(x.name)}</li>`)
          .join("")}</ol>
      </article>`;
  }

  function renderVersus() {
    const a = byId.get("ballpoint");
    const b = byId.get("gel");
    const signs = [
      { name: ["Read the print", "Đọc chữ in"], text: ["The word “Gel” means gel. TL followed by a date means ballpoint.", "Có chữ “Gel” là bút gel. TL rồi đến ngày là bút bi."] },
      { name: ["Look at the tube", "Nhìn ống mực"], text: ["Gel is wide, code 250 and up. Ballpoint is narrow, 140 to 185.", "Gel ống to, từ mã 250. Bút bi ống nhỏ, 140 đến 185."] },
      { name: ["Look behind the tip", "Nhìn sau đầu bi"], text: ["Gel has an adapter. On a ballpoint the tip goes straight into the tube.", "Gel có khớp nối. Bút bi gắn đầu bi thẳng vào ống."] },
    ];
    const rows = ballpointVsGel
      .map(
        ([key, meaning]) => `
        <tr><th scope="row">${bi(specNames[key])}</th><td>${bi(a.specs[key])}</td><td>${bi(b.specs[key])}</td><td class="st-versus__mean">${bi(meaning)}</td></tr>`,
      )
      .join("");
    return section({
      ...SECTIONS.versus,
      title: ["Ballpoint or gel? Look at the refill", "Bi hay gel? Nhìn vào ruột bút"],
      html: `
        <div class="st-sides">${renderSide(b)}${renderSide(a)}</div>
        ${block(["Three places to look", "Ba chỗ cần nhìn"], cards(signs, true))}
        ${block(
          ["What is different, and what it means for the customer", "Khác gì, và có ý nghĩa gì với khách"],
          `<table class="st-versus st-versus--pens">
            <thead><tr>
              <td></td><th scope="col">${bi(a.name)}</th><th scope="col">${bi(b.name)}</th>
              <th scope="col">${bi(["For the customer", "Với khách hàng"])}</th>
            </tr></thead>
            <tbody>${rows}</tbody>
          </table>`,
        )}
        <div class="st-actions">
          <button type="button" class="st-btn st-btn--compare" data-versus="ballpoint,gel">${btn(["See every specification side by side", "Xem mọi thông số cạnh nhau"], "compare", "arrow")}</button>
        </div>`,
    });
  }

  /* ---------- 3. Tất cả sản phẩm ---------- */
  const renderCard = (p) => `
    <article class="st-card">
      <a class="st-card__open" href="#${p.id}">
        <span class="st-card__img"><img src="${img(p.card)}" alt="" loading="lazy"></span>
        <b class="st-card__name">${bi(p.name)}</b>
        ${bi(p.hook)}
      </a>
      ${pickButton(p, false)}
    </article>`;

  function renderGroup(group) {
    const items = products.filter((p) => p.group === group.id);
    const note = group.listed.length
      ? ["The deck lists these types without details.", "PPT chỉ nêu tên các loại này, chưa có chi tiết."]
      : ["The deck has no details for this group.", "PPT chưa có chi tiết cho nhóm này."];
    const listed = group.listed.length ? `<ul class="st-listed">${group.listed.map((n) => `<li>${bi(n)}</li>`).join("")}</ul>` : "";
    const body = items.length ? `<div class="st-grid">${items.map(renderCard).join("")}</div>` : `<p class="st-note">${bi(note)}</p>${listed}`;
    return `<div class="st-group" id="group-${group.id}"><h3><span class="st-group__no">${group.no}</span>${bi(group.name)}</h3>${body}</div>`;
  }

  const renderMap = () =>
    section({ ...SECTIONS.products, title: ["All products", "Tất cả sản phẩm"], html: groups.map(renderGroup).join("") });

  /* ---------- 4. Khách nói gì ---------- */
  function renderNeed(need) {
    const p = byId.get(need.pick);
    return `
      <li><a href="#${p.id}">
        <span class="st-needs__say">${bi(need.say)}</span>
        <span class="st-needs__pick">
          <img src="${img(p.card)}" alt="" loading="lazy">
          <span><b>${bi(p.name)}</b>${bi(need.why)}</span>
        </span>
      </a></li>`;
  }

  function renderNeeds() {
    const steps = [
      { name: ["Ask", "Hỏi"], text: ["“What do you use it for? Do you write a lot?”", "“Anh/chị dùng để làm gì, viết nhiều không?”"] },
      { name: ["Choose one", "Chọn một loại"], text: ["Do not present everything.", "Không giới thiệu tất cả."] },
      { name: ["Give one reason", "Nói một lý do"], text: ["Use plain words. Say “it lasts long”, not “16,000 cps”.", "Dùng lời thường. Nói “lâu hết mực”, đừng nói “16.000 cps”."] },
      { name: ["Compare once", "So sánh một câu"], text: ["Mention the other type.", "Nhắc đến loại còn lại."] },
      { name: ["Let them try it", "Mời viết thử"], text: ["Hand over both pens.", "Đưa cả hai cây."] },
    ];
    return section({
      ...SECTIONS.needs,
      title: ["What does the customer say?", "Khách nói gì?"],
      html: `
        <div class="st-needs__head"><span>${bi(["The customer says", "Khách nói"])}</span><span>${bi(["Recommend", "Gợi ý"])}</span></div>
        <ul class="st-needs">${needs.map(renderNeed).join("")}</ul>
        ${block(["Advise in 30 seconds", "Tư vấn trong 30 giây"], cards(steps, true))}`,
    });
  }

  function render(target) {
    target.innerHTML = renderTools() + renderAnatomy() + renderVersus() + TL.StructureTermPage.renderIndex(SECTIONS.terms) + renderMap() + renderNeeds();
    TL.StructureTerms.decorate(target);
    TL.StructureToc.mount(target);
    const input = $("#st-q", target);
    input.addEventListener("input", () => {
      $("#st-results", target).innerHTML = renderResults(input.value);
    });
  }

  TL.StructureOverview = { render };
})(window.TL);
