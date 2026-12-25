/**
 * Từ khoá bấm được trên structure.html: gạch chân chữ (Dye, Pigment, Viscosity…) và mở khung giải thích.
 * Máy tính: rê chuột là hiện, bấm để giữ lại. Điện thoại: chạm là hiện khung ở cuối màn hình.
 *
 *   TL.StructureTerms.decorate(element, skipId)   gạch chân từ khoá trong element (bỏ qua từ skipId)
 *   TL.StructureTerms.productsOf(term)            [{ product, value }] – value: thông số khớp từ khoá
 *   TL.StructureTerms.relatedOf(term)             các từ khoá nối với nó (2 chiều)
 */
(function (TL) {
  "use strict";

  const { $, $$ } = TL.utils;
  const { bi } = TL;
  const { products } = TL.STRUCTURE;
  const terms = TL.STRUCTURE_TERMS;
  const { btn } = TL.StructureView;
  const byId = new Map(terms.map((t) => [t.id, t]));

  const english = (value) => {
    const text = value.t || value;
    return (Array.isArray(text) ? text[0] : text).toLowerCase();
  };

  /* ---------- Từ khoá ↔ sản phẩm ---------- */
  function matchOne(p, rule) {
    if (rule.ids) return rule.ids.includes(p.id) ? { product: p, value: null } : null;
    if (rule.spec) {
      const value = p.specs[rule.spec];
      return value && (!rule.has || english(value).includes(rule.has)) ? { product: p, value } : null;
    }
    const part = p.inside && p.inside.parts.find((x) => english(x.name).split(/\W+/).join(" ").includes(rule.part));
    return part ? { product: p, value: null } : null;
  }

  const matchAny = (p, term) => term.find.reduce((found, rule) => found || matchOne(p, rule), null);
  const productsOf = (term) => products.map((p) => matchAny(p, term)).filter(Boolean);
  const termsOf = (p) => terms.filter((t) => t.tag && matchAny(p, t));
  const relatedOf = (term) => terms.filter((t) => t !== term && (term.related.includes(t.id) || t.related.includes(term.id)));

  /* ---------- Gạch chân từ khoá trong bài ---------- */
  const SKIP = "a, button, summary, label, h1, h2, .st-hook, .st-group > h3, .st-group__no";
  const lookup = new Map(terms.flatMap((t) => t.words.map((w) => [w.toLowerCase(), t.id])));
  const exact = new Map(terms.flatMap((t) => (t.exact || []).map((w) => [w, t.id])));
  // cụm dài đứng trước để "tube code" được chọn trước "tube"
  const pattern = new RegExp(`(?<![\\w-])(${[...lookup.keys()].sort((a, b) => b.length - a.length).join("|")})(?![\\w-])`, "gi");

  function makeButton(text, id) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "st-term";
    button.dataset.term = id;
    button.setAttribute("aria-haspopup", "dialog");
    button.textContent = text;
    return button;
  }

  /** Mỗi từ chỉ gạch chân 1 lần trong 1 ô bảng hoặc 1 mục, để bài không rối. */
  function decorate(root, skipId) {
    const seen = new Map();
    $$(".bi__en", root).forEach((line) => {
      if (line.closest(SKIP)) return;
      const unit = line.closest("td, th, dt, dd, .st-section") || root;
      if (!seen.has(unit)) seen.set(unit, new Set([skipId]));
      const used = seen.get(unit);
      const text = line.textContent;
      const whole = exact.get(text.trim().toLowerCase());
      const hits = whole ? [{ 0: text, index: 0, id: whole }] : [...text.matchAll(pattern)].map((m) => ({ 0: m[0], index: m.index, id: lookup.get(m[0].toLowerCase()) }));
      const nodes = [];
      let from = 0;
      hits.forEach((hit) => {
        if (used.has(hit.id)) return;
        used.add(hit.id);
        nodes.push(text.slice(from, hit.index), makeButton(hit[0], hit.id));
        from = hit.index + hit[0].length;
      });
      if (nodes.length) line.replaceChildren(...nodes, text.slice(from));
    });
  }

  /* ---------- Khung giải thích ---------- */
  const OPEN_DELAY = 140;
  const CLOSE_DELAY = 220;
  const isSheet = () => window.matchMedia("(max-width: 760px)").matches;
  const pop = document.createElement("div");
  pop.id = "st-pop";
  pop.className = "st-pop";
  pop.hidden = true;
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Keyword / Từ khoá");
  let anchor = null;
  let pinned = false;
  let timer = 0;

  function place() {
    pop.style.cssText = "";
    if (isSheet()) return; // điện thoại: CSS ghim ở cuối màn hình
    const a = anchor.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = pop;
    const left = Math.max(12, Math.min(a.left + a.width / 2 - w / 2, document.documentElement.clientWidth - w - 12));
    const below = a.bottom + 10 + h <= window.innerHeight || a.top - 10 - h < 0;
    pop.style.left = `${left}px`;
    pop.style.top = `${Math.max(12, Math.min(below ? a.bottom + 10 : a.top - 10 - h, window.innerHeight - h - 12))}px`;
  }

  function open(target, pin) {
    clearTimeout(timer);
    if (anchor !== target) {
      close();
      anchor = target;
      const term = byId.get(target.dataset.term);
      const count = productsOf(term).length;
      pop.innerHTML = `
        <button type="button" class="st-pop__close" data-pop-close aria-label="Close / Đóng">${TL.icon("close")}</button>
        <h3>${bi(term.name)}</h3>
        <div class="st-pop__what">${bi(term.what)}</div>
        <div class="st-pop__means"><b>${bi(["For the product", "Với sản phẩm"])}</b>${bi({ t: term.means, added: term.added })}</div>
        <a class="st-btn st-btn--main" href="#term-${term.id}" data-pop-close>${btn([`See ${count} product${count > 1 ? "s" : ""}`, `Xem ${count} sản phẩm`], "", "arrow")}</a>`;
      // trong cửa sổ <dialog> thì khung phải nằm trong đó mới nổi lên trên được
      (target.closest("dialog") || document.body).append(pop);
      pop.hidden = false;
      target.setAttribute("aria-expanded", "true");
      place();
    }
    pinned = pinned || pin;
  }

  function close(returnFocus) {
    clearTimeout(timer);
    if (!anchor) return;
    anchor.removeAttribute("aria-expanded");
    if (returnFocus) anchor.focus();
    anchor = null;
    pinned = false;
    pop.hidden = true;
  }

  const later = (action, delay) => {
    clearTimeout(timer);
    timer = setTimeout(action, delay);
  };

  document.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse" || isSheet()) return;
    const term = event.target.closest(".st-term");
    if (term) later(() => open(term, false), OPEN_DELAY);
    else if (event.target.closest("#st-pop")) clearTimeout(timer);
    else if (!pinned) later(close, CLOSE_DELAY);
  });

  document.addEventListener("click", (event) => {
    const term = event.target.closest(".st-term");
    if (term) {
      if (term === anchor && pinned) return close();
      open(term, true);
      if (event.detail === 0) $("a", pop).focus(); // mở bằng bàn phím
      return;
    }
    if (!event.target.closest("#st-pop")) return close();
    if (event.target.closest("[data-pop-close]")) {
      const dialog = pop.closest("dialog");
      const leaving = event.target.closest("a");
      close(!leaving);
      if (leaving && dialog) dialog.close();
    }
  });

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || !anchor) return;
      event.preventDefault(); // Esc đóng khung này trước, chưa đóng cửa sổ so sánh
      event.stopPropagation();
      close(true);
    },
    true,
  );
  document.addEventListener("scroll", (event) => anchor && !isSheet() && !pop.contains(event.target) && close(), { passive: true, capture: true });
  window.addEventListener("resize", () => anchor && place());
  window.addEventListener("hashchange", () => close());

  TL.StructureTerms = { byId, decorate, productsOf, termsOf, relatedOf };
})(window.TL);
