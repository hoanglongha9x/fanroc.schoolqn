# FAnRoC 2026–2027 · FSchool Quy Nhơn

Mã nguồn giao diện một trang cho hai luồng đăng ký tại Trường THPT FPT Quy Nhơn:

| Hạng mục | Bảng thi | Đối tượng |
| --- | --- | --- |
| FPT Category | Drone Soccer | Học sinh lớp 10–12 THPT FPT Quy Nhơn |
| Open Category | Robotics | Học sinh lớp 6–9 trường THCS ngoài FPT Schools |

Website đang hoạt động: https://fanroc-tham-khao-2026.goldenglobe132.chatgpt.site/

## Chạy thử trên máy cá nhân

Ứng dụng là HTML, CSS và JavaScript thuần, không có bước build. Từ thư mục gốc của kho mã:

```bash
cd dist
python3 -m http.server 8080
```

Mở http://localhost:8080/ trong trình duyệt. Các đường dẫn Google Form trên website là biểu mẫu tiếp nhận hiện có; kho mã không chứa câu trả lời của học sinh hay liên kết quản trị biểu mẫu.

## Cấu trúc

- `dist/index.html`: nội dung và liên kết điều hướng.
- `dist/styles.css`: giao diện đáp ứng và hiệu ứng.
- `dist/app.js`: bộ tìm bảng thi, đồng hồ đếm ngược, ảnh, tab và hỏi đáp.

Ảnh/logo hiện được tải trực tiếp từ `fanroc.vn` như trên bản website đã triển khai. Việc đưa mã nguồn lên GitHub không chuyển quyền sử dụng các tài nguyên đó; cần có quyền phù hợp khi sử dụng lại hoặc phân phối hình ảnh.

Mốc tiếp nhận **23:59 ngày 25/12/2026 (UTC+07:00)** là thời hạn của FSchool Quy Nhơn, được trình bày riêng với lộ trình toàn quốc.
