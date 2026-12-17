/**
 * Cấu hình MÀN HÌNH MẬT KHẨU (khoá nhẹ, chỉ để người xem yên tâm – KHÔNG phải bảo mật thật).
 *
 * File này chỉ chứa MÃ BĂM (hash) của mật khẩu, không chứa mật khẩu thật → đưa lên Git vẫn không lộ mật khẩu.
 * Mật khẩu thật ghi nhớ trong prompt/_password.local.md (file này KHÔNG lên Git – xem .gitignore).
 *
 * ĐỔI MẬT KHẨU:
 *   1. Mở tools/password.html (qua Live Server hoặc mở trực tiếp file), gõ mật khẩu mới.
 *   2. Copy chuỗi "hash" hiện ra, dán thay giá trị hash bên dưới, lưu file.
 *   3. Ghi mật khẩu mới vào prompt/_password.local.md để khỏi quên.
 *   → Mọi máy đã mở khoá bằng mật khẩu cũ sẽ phải nhập lại mật khẩu mới.
 *
 * TẮT KHOÁ: đặt hash: "" (chuỗi rỗng).
 */
window.TL_ACCESS = {
  hash: "0d4361a1937d91c65426b9aba58e5d09b1aa073eb477ef9d84f00332c546ac0e",
  // false (khuyên dùng): đóng tab / trình duyệt là phải nhập lại · true: nhớ mãi trên máy
  remember: false,
  // Tự khoá sau N phút không thao tác (phòng khi rời máy). 0 = không tự khoá.
  idleMinutes: 15,
  title: "Catalogue 2026 · Nội bộ",
  message: "Trang dành cho nội bộ Thiên Long / FlexOffice. Vui lòng nhập mật khẩu để xem.",
};
