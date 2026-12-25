# MẬT KHẨU TRANG (chỉ lưu trên máy – KHÔNG đưa lên Git)

Mật khẩu hiện tại: **flex2026**

## Đổi mật khẩu

1. Mở `tools/password.html`, gõ mật khẩu mới → bấm **Tạo mã**.
2. Copy dòng `hash: "..."`, dán thay dòng `hash` trong `js/config/access.js`, lưu file, đẩy lên Git như bình thường.
3. Sửa dòng "Mật khẩu hiện tại" ở trên.

- Tắt khoá: trong `js/config/access.js` đặt `hash: ""`.
- Mặc định (`remember: false`): đóng tab / trình duyệt là phải nhập lại. Đặt `true` nếu muốn máy nhớ mãi.
- Tự khoá khi rời máy: `idleMinutes: 15` (phút không thao tác). `0` = tắt.
- Khoá ngay: bấm nút **🔒 Khoá** ở góc dưới bên phải trang.

Lưu ý: đây là khoá nhẹ cho người xem yên tâm, không phải bảo mật thật.
