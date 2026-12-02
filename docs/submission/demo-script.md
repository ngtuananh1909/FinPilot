# Demo video script (≤ 3 minutes, target 2:45, real running app)

Record on the **public Vercel URL** (`https://finpilot-five-theta.vercel.app`) after the approved release, desktop (`1280px`) or phone-sized window (`375px`). Every number on screen comes from the running app; nothing is mocked. Prerequisite: `npm run ai:probe` passes (`tools=true vision=true`).

| Time | Screen | Say (Vietnamese) |
|---|---|---|
| 0:00–0:15 | Welcome (`https://finpilot-five-theta.vercel.app`) | Sinh viên và người mới đi làm khó biết tiền có đủ đến kỳ lương không. FinPilot dự báo dòng tiền 45 ngày và đồng hành ra quyết định mua sắm an toàn bằng AI. |
| 0:15–0:35 | Chọn "Dòng tiền cần chú ý" → Tổng quan | Không cần đăng ký: mỗi khách có dữ liệu mẫu riêng. Đây là số dư ước tính, điểm thấp nhất 45 ngày và cảnh báo dưới mức dự phòng. |
| 0:35–1:05 | Thu chi → Quét biên lai AI & xem trước CSV | Quét ảnh biên lai: Gemini Vision bóc tách thành bản nháp có thể sửa rồi mới lưu. Nhập CSV cũng xem trước và gắn cờ dòng nghi trùng trước khi ghi. |
| 1:05–1:40 | Mô phỏng: `1.500.000 ₫`, mua sau = ngày lương | Cùng một dự báo 45 ngày. Mua ngay làm số dư rơi dưới mức dự phòng nên không an toàn, dù cuối kỳ dương. Mua sau giữ vững mức dự phòng mọi ngày. |
| 1:40–2:25 | Trợ lý AI: "Tại sao mua ngay 1,5 triệu lại rủi ro?" → "Gợi ý ngân sách ăn uống hợp lý hơn" | Trợ lý gọi công cụ thật (mở thẻ "Dữ liệu đã tra cứu"). Nó chỉ đề xuất thay đổi ngân sách/mục tiêu; người dùng bấm Xác nhận mới áp dụng. |
| 2:25–2:45 | Cài đặt: mức dự phòng, mục tiêu, Đặt lại dữ liệu demo | Có mức dự phòng, một mục tiêu tiết kiệm và nút đặt lại dữ liệu demo. Mời Ban giám khảo trải nghiệm trực tiếp tại `https://finpilot-five-theta.vercel.app`. |

Do not claim bank integration, fraud detection, guaranteed safety or measured accuracy. Verify final `.mp4` duration ≤ `02:55` via `ffprobe`.
