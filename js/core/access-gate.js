/**
 * Màn hình mật khẩu – nạp trong <head> của MỌI trang, ngay sau js/config/access.js.
 * Khoá nhẹ phía trình duyệt: che nội dung tới khi nhập đúng mật khẩu (so sánh mã băm SHA-256).
 * Không phải bảo mật thật – người rành kỹ thuật vẫn đọc được file dữ liệu.
 *
 * Cũng dùng chung cho tools/password.html: TLAccess.hash("mật khẩu") → Promise<chuỗi hash>.
 * Khoá lại trang (đăng xuất): nút "🔒 Khoá" góc dưới phải, hoặc TLAccess.lock().
 * Mặc định phải nhập lại khi đóng tab/trình duyệt, và tự khoá sau idleMinutes phút không thao tác.
 */
(function () {
  "use strict";

  var cfg = window.TL_ACCESS || {};
  var SALT = "tl-catalogue|"; // đổi SALT thì mọi hash cũ mất hiệu lực
  var KEY = "tl-access";
  var root = document.documentElement;

  /* ---------- SHA-256 ---------- */

  function hash(password) {
    var text = SALT + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle
        .digest("SHA-256", new TextEncoder().encode(text))
        .then(function (buf) {
          return Array.prototype.map.call(new Uint8Array(buf), function (b) {
            return (b < 16 ? "0" : "") + b.toString(16);
          }).join("");
        })
        .catch(function () {
          return sha256Js(text);
        });
    }
    return Promise.resolve(sha256Js(text));
  }

  /** Dự phòng khi trình duyệt không có crypto.subtle (mở qua http thường, không phải https/localhost). */
  function sha256Js(str) {
    var ascii = unescape(encodeURIComponent(str)); // UTF-8 → chuỗi byte
    var rr = function (v, n) { return (v >>> n) | (v << (32 - n)); };
    var maxWord = Math.pow(2, 32), bitLen = ascii.length * 8;
    var words = [], h = [], k = [], found = 0, composite = {}, i, j, out = "";
    for (var c = 2; found < 64; c++) {
      if (composite[c]) continue;
      for (i = 0; i < 313; i += c) composite[i] = c;
      h[found] = (Math.pow(c, 0.5) * maxWord) | 0;
      k[found++] = (Math.pow(c, 1 / 3) * maxWord) | 0;
    }
    h = h.slice(0, 8);
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii.length; i++) words[i >> 2] |= ascii.charCodeAt(i) << (((3 - i) % 4) * 8);
    words[words.length] = (bitLen / maxWord) | 0;
    words[words.length] = bitLen;
    for (j = 0; j < words.length; ) {
      var w = words.slice(j, (j += 16)), old = h;
      h = h.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = h[0], e = h[4];
        var t1 = h[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(t1 + t2) | 0].concat(h);
        h[4] = (h[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + old[i]) | 0;
    }
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (h[i] >> (j * 8)) & 255; out += (b < 16 ? "0" : "") + b.toString(16); }
    return out;
  }

  /* ---------- Lưu trạng thái đã mở khoá ---------- */

  // remember: true → localStorage (nhớ mãi) · mặc định → sessionStorage (đóng tab/trình duyệt là mất)
  var KEY_AT = "tl-access-at"; // thời điểm thao tác gần nhất (để tự khoá khi bỏ máy)
  var IDLE_MS = (cfg.idleMinutes || 0) * 60 * 1000;

  function store() {
    try { return cfg.remember === true ? window.localStorage : window.sessionStorage; } catch (_) { return null; }
  }
  function get(key) {
    try { var s = store(); return s ? s.getItem(key) : null; } catch (_) { return null; }
  }
  function set(key, value) {
    try { var s = store(); if (s) s.setItem(key, value); } catch (_) { /* trình duyệt chặn lưu → chỉ mở cho lần xem này */ }
  }
  function clearAll() {
    [KEY, KEY_AT].forEach(function (k) {
      try { window.localStorage.removeItem(k); window.sessionStorage.removeItem(k); } catch (_) {}
    });
  }
  function lock() {
    clearAll();
    window.location.reload();
  }
  function touch() {
    set(KEY_AT, String(Date.now()));
  }
  function idleTooLong() {
    return IDLE_MS > 0 && Date.now() - Number(get(KEY_AT) || 0) > IDLE_MS;
  }
  function unlocked() {
    return get(KEY) === cfg.hash && !idleTooLong();
  }


  // WINDOW LOG NAME
  window.TLAccess = { hash: hash, lock: lock };

  // Trang công cụ (tools/password.html) chỉ cần hàm hash, không khoá.
  if (!cfg.hash || window.TL_ACCESS_SKIP_GATE) return;

  // Bản cũ lưu "nhớ mãi" trong localStorage → xoá khi đã chuyển sang chế độ phiên
  if (cfg.remember !== true) {
    try { window.localStorage.removeItem(KEY); window.localStorage.removeItem(KEY_AT); } catch (_) {}
  }

  function onReady(fn) {
    if (document.body) fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* ---------- Sau khi mở khoá: nút Khoá + tự khoá khi không thao tác ---------- */

  function startSession() {
    touch();
    onReady(function () {
      if (document.querySelector(".tl-lock-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tl-lock-btn";
      btn.title = "Khoá trang – lần sau phải nhập lại mật khẩu";
      btn.innerHTML = '<span aria-hidden="true">🔒</span> Khoá';
      btn.addEventListener("click", lock);
      document.body.appendChild(btn);
    });
    if (!IDLE_MS) return;
    var last = 0;
    ["click", "keydown", "scroll", "touchstart", "mousemove"].forEach(function (type) {
      window.addEventListener(type, function () {
        var now = Date.now();
        if (now - last > 15000) { last = now; touch(); } // ghi tối đa 15 giây/lần
      }, { passive: true });
    });
    setInterval(function () {
      if (idleTooLong()) lock();
    }, 30000);
  }

  if (unlocked()) {
    startSession();
    return;
  }
  clearAll();

  /* ---------- Màn hình khoá ---------- */

  root.classList.add("tl-locked"); // CSS ẩn toàn bộ nội dung trang ngay từ đầu

  function text(s) {
    var div = document.createElement("div");
    div.textContent = s || "";
    return div.innerHTML;
  }

  function showGate() {
    var gate = document.createElement("div");
    gate.className = "tl-gate";
    gate.innerHTML =
      '<form class="tl-gate__box" autocomplete="off">' +
      '<div class="tl-gate__icon" aria-hidden="true">🔒</div>' +
      '<h1 class="tl-gate__title">' + text(cfg.title || "Trang nội bộ") + "</h1>" +
      '<p class="tl-gate__msg">' + text(cfg.message || "Vui lòng nhập mật khẩu.") + "</p>" +
      '<input class="tl-gate__input" type="password" placeholder="Mật khẩu" aria-label="Mật khẩu" required>' +
      '<button class="tl-gate__btn" type="submit">Mở khoá</button>' +
      '<p class="tl-gate__err" role="alert" hidden>Mật khẩu chưa đúng, vui lòng thử lại.</p>' +
      "</form>";
    document.body.appendChild(gate);

    var form = gate.querySelector("form");
    var input = gate.querySelector("input");
    var err = gate.querySelector(".tl-gate__err");
    input.focus();

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      hash(input.value).then(function (value) {
        if (value === cfg.hash) {
          set(KEY, value);
          root.classList.remove("tl-locked");
          gate.remove();
          startSession();
          // Thành phần vẽ lúc bị ẩn có thể sai kích thước → báo trình duyệt tính lại
          window.dispatchEvent(new Event("resize"));
        } else {
          err.hidden = false;
          input.value = "";
          input.focus();
          form.classList.remove("is-shake");
          void form.offsetWidth; // chạy lại hiệu ứng rung
          form.classList.add("is-shake");
        }
      });
    });
  }

  onReady(showGate);
})();
