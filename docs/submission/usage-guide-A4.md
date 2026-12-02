# FinPilot AI · Hướng dẫn sử dụng (1 trang A4)

**Đường dẫn trực tuyến:** `https://<vercel-domain>.vercel.app` *(điền sau khi deploy Vercel)* · Dùng trực tiếp trên trình duyệt điện thoại hoặc máy tính, không cần cài đặt.
**Chủ đề dự thi:** Trợ lý AI — Trợ lý tài chính cá nhân cho sinh viên & người mới đi làm tại Việt Nam.

## Cách 1: Trải nghiệm nhanh 1 chạm (Khuyên dùng cho Ban giám khảo)
1. Mở đường dẫn trên, bấm **Trải nghiệm demo**.
2. Chọn 1 trong 3 hồ sơ mẫu: **Sinh viên**, **Người mới đi làm** hoặc **Dòng tiền cần chú ý**.
3. Hệ thống tạo phiên khách cô lập với dữ liệu mẫu riêng; thao tác của bạn không ảnh hưởng người khác.

## Cách 2: Đăng nhập bằng tài khoản dùng thử cố định
1. Tại màn hình chính, bấm **Đăng nhập**.
2. Nhập tài khoản dùng thử:
   - **Email:** `<DEMO_EMAIL>` *(inject từ `.tmp/demo-accounts.env` khi xuất PDF)*
   - **Mật khẩu:** `<DEMO_PASSWORD>` *(inject từ `.tmp/demo-accounts.env` khi xuất PDF)*

## Năm trang chính
| Trang | Dùng để |
|---|---|
| **Tổng quan** | Số dư ước tính, thu/chi tháng, dự báo 45 ngày, cảnh báo dưới mức dự phòng |
| **Thu chi** | Thêm thủ công, nhập CSV (xem trước rồi mới lưu), quét biên lai bằng AI (sửa rồi tự lưu) |
| **Trợ lý AI** | Hỏi về dòng tiền; trợ lý tra dữ liệu thật và chỉ đề xuất thay đổi, bạn bấm Xác nhận mới áp dụng |
| **Mô phỏng** | So sánh mua ngay và mua sau trong 45 ngày, kiểm tra mức dự phòng mỗi ngày |
| **Cài đặt** | Số dư, ngày lương, mức dự phòng, khoản định kỳ, một mục tiêu tiết kiệm, đặt lại dữ liệu demo |

## Giới hạn và lưu ý
- Mỗi người dùng: **20 lượt trò chuyện** và **5 lượt quét biên lai** mỗi ngày (giờ Việt Nam).
- Dữ liệu là **dữ liệu mẫu tổng hợp**. Không kết nối ngân hàng, không chuyển tiền. Mọi dự báo là **ước tính**, không phải lời khuyên tài chính.
- Đăng xuất khỏi phiên khách sẽ mất dữ liệu demo của phiên đó.
