# Không gian Toán học

Website học liệu Toán học tĩnh, có thể xuất bản miễn phí bằng GitHub Pages.

## Cấu trúc
- `index.html`: nội dung và cấu trúc trang chủ
- `css/style.css`: giao diện, màu sắc, bố cục và responsive
- `js/main.js`: menu trên điện thoại và tìm kiếm học liệu
- `documents/`: nơi đặt các file PDF của bạn

## Đưa lên GitHub
1. Giải nén thư mục.
2. Mở repository GitHub `math-website`.
3. Chọn Add file → Upload files.
4. Tải lên toàn bộ nội dung bên trong thư mục `math-website` (không tải file ZIP).
5. Commit changes.
6. Vào Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Thêm tài liệu PDF
Tải PDF vào `documents/`, sau đó sửa đường dẫn `href` trong `index.html` cho đúng tên file.
Ví dụ: `documents/dai-so-tuyen-tinh.pdf`.

Các liên kết PDF trong bản mẫu chưa có tài liệu thật; hãy thay bằng file của bạn.
