/**
 * Thanh mục lục dính trên đầu trang structure.html: liệt kê các mục, tô mục đang đọc.
 * Dùng: TL.StructureToc.mount(container) sau khi vẽ xong các .st-section trong container.
 */
(function (TL) {
  "use strict";

  const { $, $$ } = TL.utils;
  const { bi } = TL;
  /** Mục được coi là "đang đọc" khi đầu mục đã lên tới khoảng này (px, tính từ mép trên màn hình). */
  const READ_LINE = 160;

  function mount(container) {
    const sections = $$(".st-section", container);
    const nav = document.createElement("nav");
    nav.className = "st-toc";
    nav.setAttribute("aria-label", "On this page / Trong trang này");
    nav.innerHTML = `
      <ol>${sections
        .map((s, i) => `<li><button type="button" data-toc="${i}" data-tone="${s.dataset.tone}">${bi([s.dataset.en, s.dataset.vi])}</button></li>`)
        .join("")}</ol>`;
    nav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-toc]");
      if (button) sections[Number(button.dataset.toc)].scrollIntoView();
    });
    sections[0].before(nav);
    update();
  }

  /** Tìm mục đang đọc và kéo thanh mục lục (điện thoại) tới đúng nút. */
  function update() {
    const nav = $$(".st-toc").find((el) => el.getClientRects().length);
    if (!nav) return;
    const sections = $$(".st-section", nav.parentElement);
    const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? sections.length - 1 : sections.filter((s) => s.getBoundingClientRect().top <= READ_LINE).length - 1;
    nav.classList.toggle("is-idle", current < 0); // chưa tới mục nào
    $$("[data-toc]", nav).forEach((button, i) => {
      if (i !== current) return button.removeAttribute("aria-current");
      if (button.hasAttribute("aria-current")) return;
      button.setAttribute("aria-current", "true");
      const list = $("ol", nav);
      list.scrollTo({ left: button.offsetLeft - list.offsetLeft - 40 });
    });
  }

  let waiting = false;
  window.addEventListener(
    "scroll",
    () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        update();
      });
    },
    { passive: true },
  );

  TL.StructureToc = { mount, update };
})(window.TL);
