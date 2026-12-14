/**
 * Trang posm.html – các loại POSM (kệ, khay, bảng thông tin) để sales nhận biết & phân biệt.
 * Dữ liệu: js/data/posm.js (TL.POSM).
 */
(function (TL) {
  "use strict";

  const { $, $$, escapeHtml, url } = TL.utils;
  const { groups, items, confusions, hotZone } = TL.POSM;

  const groupById = new Map(groups.map((g) => [g.id, g]));
  const imgSrc = (name) => url(`image/posm/${name}.jpg`);
  const fold = (s) =>
    String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d");

  const state = { group: "", query: "" };

  /* ---------- Tổng quan 5 nhóm ---------- */
  function renderOverview() {
    const cards = groups
      .map((g) => {
        const count = items.filter((i) => i.group === g.id).length;
        return `
        <button type="button" class="posm-group" style="--c:${g.color}" data-group="${g.id}">
          <span class="posm-group__head">
            <strong>${escapeHtml(g.name)}</strong>
            <span class="posm-group__count">${count} loại</span>
          </span>
          <span class="posm-group__en">${escapeHtml(g.en)}</span>
          <span class="posm-group__row"><b>Ở đâu:</b> ${escapeHtml(g.where)}</span>
          <span class="posm-group__row"><b>Đặc điểm:</b> ${escapeHtml(g.rule)}</span>
        </button>`;
      })
      .join("");
    $("#posm-overview").innerHTML = `
      <h2 class="posm-h2">5 nhóm POSM – nhìn vị trí đặt là biết thuộc nhóm nào</h2>
      <div class="posm-groups">${cards}</div>`;
  }

  /* ---------- Toolbar: lọc nhóm + tìm ---------- */
  function renderToolbar() {
    const chips = [{ id: "", name: "Tất cả", color: "#1d2430" }, ...groups]
      .map(
        (g) =>
          `<button type="button" class="bubtn" style="--c:${g.color}" data-filter="${g.id}" aria-pressed="${g.id === state.group}">${escapeHtml(g.name)}</button>`,
      )
      .join("");
    $("#toolbar").innerHTML = `
      <div class="grp posm-chips"><span class="lbl">Nhóm:</span>${chips}</div>
      <input id="q" type="search" placeholder="Tìm: wobbler, mica, đầu kệ, hanger…" autocomplete="off" aria-label="Tìm loại POSM">`;
  }

  /* ---------- Lưới thẻ ---------- */
  function matches(item) {
    if (state.group && item.group !== state.group) return false;
    if (!state.query) return true;
    const hay = fold([item.name, item.en, item.material, item.place, item.use, ...item.identify].join(" "));
    return fold(state.query)
      .split(/\s+/)
      .every((word) => hay.includes(word));
  }

  function renderCard(item) {
    const g = groupById.get(item.group);
    const more = item.imgs.length > 1 ? `<span class="posm-card__more">+${item.imgs.length - 1} ảnh</span>` : "";
    return `
      <button type="button" class="posm-card" style="--c:${g.color}" data-id="${item.id}">
        <span class="posm-card__img">
          <img src="${imgSrc(item.imgs[0])}" alt="${escapeHtml(item.name)}" loading="lazy">
          ${more}
        </span>
        <span class="posm-card__body">
          <span class="posm-card__tag">${escapeHtml(g.name)}</span>
          <span class="posm-card__name">${escapeHtml(item.name)}</span>
          <span class="posm-card__en">${escapeHtml(item.en)}</span>
          <span class="posm-card__place">📍 ${escapeHtml(item.place)}</span>
        </span>
      </button>`;
  }

  function renderGrid() {
    const visible = items.filter(matches);
    const sections = groups
      .map((g) => {
        const list = visible.filter((i) => i.group === g.id);
        if (!list.length) return "";
        return `
          <section class="posm-section" style="--c:${g.color}">
            <h2 class="posm-section__title">${escapeHtml(g.name)} <small>${escapeHtml(g.en)} · ${list.length}</small></h2>
            <div class="posm-grid">${list.map(renderCard).join("")}</div>
          </section>`;
      })
      .join("");
    $("#posm-list").innerHTML =
      sections || `<p class="posm-empty">Không tìm thấy loại POSM phù hợp với “${escapeHtml(state.query)}”.</p>`;
  }

  /* ---------- Dễ nhầm lẫn ---------- */
  function renderConfusions() {
    const rows = confusions
      .map(
        (c) => `
        <div class="posm-vs">
          <div class="posm-vs__pair"><b>${escapeHtml(c.a)}</b><span>vs</span><b>${escapeHtml(c.b)}</b></div>
          <p>${escapeHtml(c.tip)}</p>
        </div>`,
      )
      .join("");
    $("#posm-confuse").innerHTML = `
      <h2 class="posm-h2">Dễ nhầm lẫn – phân biệt nhanh</h2>
      <div class="posm-vs-list">${rows}</div>`;
  }

  /* ---------- Hot zone ---------- */
  function renderHotZone() {
    $("#posm-hotzone").innerHTML = `
      <h2 class="posm-h2">Vị trí Hot Zone – đặt POSM ở đâu cho hiệu quả</h2>
      <div class="posm-hot">
        <button type="button" class="posm-hot__img" data-zoom="${hotZone.img}">
          <img src="${imgSrc(hotZone.img)}" alt="Sơ đồ vị trí Hot Zone trong cửa hàng" loading="lazy">
        </button>
        <ol class="posm-hot__rules">${hotZone.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ol>
      </div>`;
  }

  /* ---------- Khung chi tiết ---------- */
  function openDetail(item) {
    const g = groupById.get(item.group);
    const dlg = $("#posm-dialog");
    const thumbs =
      item.imgs.length > 1
        ? `<div class="posm-dlg__thumbs">${item.imgs
            .map(
              (name, i) =>
                `<button type="button" data-img="${name}" aria-pressed="${i === 0}"><img src="${imgSrc(name)}" alt=""></button>`,
            )
            .join("")}</div>`
        : "";
    dlg.style.setProperty("--c", g.color);
    dlg.innerHTML = `
      <div class="posm-dlg">
        <button type="button" class="posm-dlg__close" aria-label="Đóng">×</button>
        <div class="posm-dlg__media">
          <img class="posm-dlg__main" src="${imgSrc(item.imgs[0])}" alt="${escapeHtml(item.name)}">
          ${thumbs}
        </div>
        <div class="posm-dlg__info">
          <span class="posm-card__tag">${escapeHtml(g.name)}</span>
          <h3>${escapeHtml(item.name)} <small>${escapeHtml(item.en)}</small></h3>
          <dl>
            <dt>Chất liệu</dt><dd>${escapeHtml(item.material)}</dd>
            <dt>Đặt ở đâu</dt><dd>${escapeHtml(item.place)}</dd>
            <dt>Dùng để</dt><dd>${escapeHtml(item.use)}</dd>
          </dl>
          <h4>Cách nhận biết</h4>
          <ul>${item.identify.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
        </div>
      </div>`;
    dlg.showModal();
  }

  function openZoom(name) {
    const dlg = $("#posm-dialog");
    dlg.style.removeProperty("--c");
    dlg.innerHTML = `
      <div class="posm-dlg posm-dlg--zoom">
        <button type="button" class="posm-dlg__close" aria-label="Đóng">×</button>
        <img class="posm-dlg__main" src="${imgSrc(name)}" alt="">
      </div>`;
    dlg.showModal();
  }

  /* ---------- Sự kiện ---------- */
  function setGroup(id) {
    state.group = id;
    $$("#toolbar [data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
    renderGrid();
  }

  function bind() {
    $("#toolbar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (btn) setGroup(btn.dataset.filter);
    });
    $("#q").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderGrid();
    });
    $("#posm-overview").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-group]");
      if (!btn) return;
      setGroup(btn.dataset.group);
      $("#posm-list").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#posm-list").addEventListener("click", (e) => {
      const card = e.target.closest("[data-id]");
      if (card) openDetail(items.find((i) => i.id === card.dataset.id));
    });
    $("#posm-hotzone").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-zoom]");
      if (btn) openZoom(btn.dataset.zoom);
    });

    const dlg = $("#posm-dialog");
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest(".posm-dlg__close")) return dlg.close();
      const thumb = e.target.closest("[data-img]");
      if (!thumb) return;
      $(".posm-dlg__main", dlg).src = imgSrc(thumb.dataset.img);
      $$("[data-img]", dlg).forEach((b) => b.setAttribute("aria-pressed", String(b === thumb)));
    });
  }

  TL.SiteHeader.render($("#site-header"), {
    title: "POSM – Vật phẩm trưng bày tại điểm bán",
    activePage: "posm",
    metaHtml: `${items.length} loại POSM · ${groups.length} nhóm · Bấm vào từng thẻ để xem ảnh lớn và cách nhận biết`,
  });
  renderOverview();
  renderToolbar();
  renderGrid();
  renderConfusions();
  renderHotZone();
  bind();
  TL.SiteFooter.render($("#site-footer"));
})(window.TL);
