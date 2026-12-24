# Ôn tập LTNC COMP294 — Web Luyện Code Thực Hành & Chấm Tự Động

Ứng dụng web tĩnh (chạy Python 3 ngay trên trình duyệt bằng **Pyodide**, không cần backend) giúp sinh viên ôn tập thực hành môn **[26-27-1] COMP294 Lập trình nâng cao**, từ mức cơ bản đến mục tiêu **7.0 – 7.5 điểm**.

## Điểm nổi bật
- **14 bài tập sát đề thi thật** (từ đề thi thử giữa kì, đề thi thử cuối kì, Tuần 4/7/12 OOP) sắp xếp theo trình tự **đơn giản → phức tạp**.
- **Chấm code tự động 2 tầng**:
  - **80% điểm**: Chạy test case thực tế với Python 3 (hỗ trợ cả `input()/print()` và đọc/ghi file `.inp` / `.out` ảo trong trình duyệt).
  - **20% điểm**: Phân tích cú pháp AST để kiểm tra yêu cầu **giao tiếp người dùng** của giảng viên (mọi lệnh `input(...)` đều phải có chuỗi hướng dẫn như `input("Nhập n: ")`).
- **Tự lưu code và tiến độ** vào `localStorage`.
- **Tích hợp Hướng ôn 7.0 – 7.5đ** và checklist nộp bài.

## Danh sách 14 bài (theo thứ tự từ dễ đến khó)
| # | Mức | Bài | Nguồn |
|---|---|---|---|
| 1 | Cơ bản | Tính tổng biểu thức S | Giữa kì - Bài 01 |
| 2 | Cơ bản | In hình kim cương số | Cuối kì - Bài 1 |
| 3 | Cơ bản | Tam giác sao từ file (`tamgiac.inp`) | Tuần 7 - Bài 1 |
| 4 | Cơ bản | Bộ hàm kiểm tra số nguyên | Tuần 4 - Bài 4.2 |
| 5 | List & File | Hòn đảo kho báu | Giữa kì - Bài 02 |
| 6 | List & File | Đếm chính phương & nguyên tố (`magic.inp`) | Tuần 7 - Bài 2 |
| 7 | List & File | Số nguyên kì bí (`SONGUYEN.INP`) | Giữa kì - Bài 03 |
| 8 | List & File | Dãy số dương, đối xứng & NTCN (`numbers.inp`) | Cuối kì - Bài 2 |
| 9 | Dict & Xâu | Thống kê phân loại kí tự (`mahoa.inp`) | Tuần 7 - Bài 3 |
| 10 | Dict & Xâu | Seagames 32 dùng Dictionary (`seagames.inp`) | Cuối kì - Bài 3 |
| 11 | Dict & Xâu | Tổng kết Marathon (`MARATHON.INP`) | Giữa kì - Bài 04 |
| 12 | OOP | Quản lý tài khoản ngân hàng | Ôn tập OOP - Bài 1 |
| 13 | OOP | Kế thừa & Đa hình: Người xuất sắc | Ôn tập OOP - Bài 3 |
| 14 | OOP | Kế thừa: Siêu xe `VEHICLE / MOTOR / CAR` | Cuối kì - Bài 4 |

## Cách chạy cục bộ
Mở terminal tại thư mục dự án và chạy:
```bash
python -m http.server 8000
```
Sau đó mở `http://localhost:8000` trên trình duyệt.

## Triển khai miễn phí lên GitHub Pages
1. Push repository lên GitHub.
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main`, `/root`)**.
3. Sau ~1 phút, web sẽ chạy trực tuyến 100% không cần server.
