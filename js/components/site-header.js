/**
 * Header dùng chung: thanh điều hướng (Catalogue + dropdown thị trường + nút xem/tải PDF) + tiêu đề trang.
 * Dùng: TL.SiteHeader.render(element, { title, metaHtml, activeCountryId })
 * Trang tiếng Anh (structure.html): thêm lang: "en" → chữ Anh ở trên, chữ Việt nhỏ ở dưới.
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  /**
   * Catalogue PDF lưu trên Google Drive (file > 100 MB không đưa lên GitHub/Cloudflare được).
   * Đổi file → chỉ thay ID: phần giữa "/file/d/" và "/view" trong link chia sẻ Drive.
   * File trên Drive phải để chế độ "Bất kỳ ai có đường liên kết" thì người xem mới mở được.
   */
  const PDF_DRIVE_ID = "1yv-2VAnHjqjPGRV9dSrzcg8e7HobWzG3";
  const PDF = {
    view: `https://drive.google.com/file/d/${PDF_DRIVE_ID}/view`,
    // File > 100 MB: link "uc?export=download" chỉ mở trang cảnh báo "không quét được virus".
    // "confirm=t" bỏ qua trang đó → trình duyệt tải file về ngay.
    download: `https://drive.usercontent.google.com/download?id=${PDF_DRIVE_ID}&export=download&confirm=t`,
  };

  /** Logo FlexOffice ở góc trái header. Đổi logo → thay file này (PNG/SVG/WebP đều được, nhớ sửa đuôi). */
  const LOGO_SRC = "image/brand/FlexOFF_main.png";

  /** Chữ trên thanh điều hướng. "en" luôn kèm dòng tiếng Việt lấy từ "vi". */
  const NAV_TEXT = {
    vi: {
      market: "Thị trường:",
      choose: "Chọn thị trường",
      posm: "POSM · Kệ trưng bày",
      structure: "Cấu trúc sản phẩm",
      view: "Xem Catalogue (PDF)",
      download: "Tải PDF",
    },
    en: {
      market: "Market:",
      choose: "Choose a market",
      posm: "POSM · Display racks",
      structure: "Product structure",
      view: "View Catalogue (PDF)",
      download: "Download PDF",
    },
  };

  /** Nhãn của 1 ô nav theo ngôn ngữ trang. */
  function navLabel(key, lang) {
    if (lang !== "en") return escapeHtml(NAV_TEXT.vi[key]);
    return `<span class="site-nav__text">${escapeHtml(NAV_TEXT.en[key])}<small lang="vi">${escapeHtml(NAV_TEXT.vi[key])}</small></span>`;
  }

  const countryName = (country, lang) => (lang === "en" && country.nameEn) || country.name;

  function currentAttr(isCurrent) {
    return isCurrent ? ' aria-current="page"' : "";
  }

  /** Một khu vực trong dropdown: tiêu đề + danh sách nước. */
  function renderRegion(region, activeCountryId, lang) {
    const links = region.countries
      .map(
        (country) =>
          `<li><a href="${url(TL.markets.pagePath(region, country))}"${currentAttr(country.id === activeCountryId)}>` +
          `${escapeHtml(countryName(country, lang))}</a></li>`,
      )
      .join("");
    return `
      <div class="market-menu__region">
        <div class="market-menu__region-name">${escapeHtml(region.name)}</div>
        <ul>${links}</ul>
      </div>`;
  }

  function renderMarketMenu(activeCountryId, lang) {
    const active = activeCountryId ? TL.markets.findCountry(activeCountryId) : null;
    const label = active ? escapeHtml(countryName(active.country, lang)) : navLabel("choose", lang);
    return `
      <details class="market-menu">
        <summary class="market-menu__toggle${active ? " is-active" : ""}">
          <span class="market-menu__label">${escapeHtml(NAV_TEXT[lang].market)}</span>
          <span class="market-menu__current">${label}</span>
          <span class="market-menu__caret" aria-hidden="true">▾</span>
        </summary>
        <div class="market-menu__panel">
          ${TL.MARKETS.map((region) => renderRegion(region, activeCountryId, lang)).join("")}
        </div>
      </details>`;
  }

  function renderNav(activeCountryId, activePage, lang) {
    return `
      <nav class="site-nav" aria-label="Điều hướng chính">
        <a class="site-nav__home site-nav__logo" href="${url("index.html")}"${currentAttr(!activeCountryId && !activePage)}
           title="FlexOffice – về trang chủ">
          <img src="${url(LOGO_SRC)}" alt="FlexOffice" width="624" height="143"
               onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'site-nav__logo-text',textContent:'FlexOffice'}))">
        </a>
        ${renderMarketMenu(activeCountryId, lang)}
        <a class="site-nav__page site-nav__page--posm" href="${url("posm.html")}"${currentAttr(activePage === "posm")}
           title="Các loại kệ, khay, bảng thông tin tại điểm bán">${navLabel("posm", lang)}</a>
        <a class="site-nav__page site-nav__page--structure" href="${url("structure.html")}"${currentAttr(activePage === "structure")}
           title="Cấu tạo, thông số và so sánh các loại bút, màu vẽ">${navLabel("structure", lang)}</a>
        <div class="pdf-actions">
          <a class="pdf-btn" href="${PDF.view}" target="_blank" rel="noopener"
             title="Mở catalogue trên Google Drive">
            <span aria-hidden="true">↗</span> ${navLabel("view", lang)}
          </a>
          <a class="pdf-btn pdf-btn--ghost" href="${PDF.download}" rel="noopener" download
             title="Tải file PDF catalogue về máy">
            <span aria-hidden="true">↓</span> ${navLabel("download", lang)}
          </a>
        </div>
      </nav>`;
  }

  /** Đóng dropdown khi bấm ra ngoài hoặc nhấn Esc. */
  function bindMarketMenu(target) {
    const menu = target.querySelector(".market-menu");
    if (!menu) return;
    document.addEventListener("click", (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  }

  /**
   * @param {HTMLElement} target   phần tử <header id="site-header">
   * @param {object} options
   * @param {string} options.title             tiêu đề H1 (text thuần)
   * @param {string} [options.metaHtml]        dòng mô tả (HTML đã escape)
   * @param {string} [options.activeCountryId] id nước đang xem
   * @param {string} [options.activePage]      trang đặc biệt đang xem ("posm" | "structure")
   * @param {string} [options.lang]            "vi" (mặc định) | "en" (Anh trên, Việt dưới)
   * @param {string} [options.titleVi]         tiêu đề tiếng Việt dưới H1, dùng với lang "en"
   */
  function render(target, { title, titleVi = "", metaHtml = "", activeCountryId = "", activePage = "", lang = "vi" }) {
    target.innerHTML = `
      ${renderNav(activeCountryId, activePage, lang)}
      <h1>${titleVi ? TL.bi([title, titleVi]) : escapeHtml(title)}</h1>
      <div class="meta">${metaHtml}</div>`;
    bindMarketMenu(target);
  }

  /** Cập nhật dòng mô tả sau khi tải xong dữ liệu. */
  function setMeta(target, metaHtml) {
    target.querySelector(".meta").innerHTML = metaHtml;
  }

  TL.SiteHeader = { render, setMeta };
})(window.TL);
