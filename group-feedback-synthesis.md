# Group Feedback Synthesis: Nhóm 3guys (Lab ngày 19)

> [!NOTE]
> **Trạng thái tổng hợp (2/3 phiên đã hoàn tất)**: Đã tổng hợp dữ liệu thực địa từ [P01 (2A202603880)](./prototype-feedback-2A202603880.md) (Đoàn Anh Hùng dẫn, kèm video `05:05`) và [P03 (2A202603385)](./prototype-feedback-2A202603385.md) (Nguyễn Hoàng Anh dẫn). Cột `P02` ([prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md)) giữ trống chờ Nguyễn Quang Hiệp bổ sung để chốt bản cuối 3/3.

---

## 1. Bảng đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 (`P01`: Quân, Hùng dẫn) | Feedback 2 (`P02`: Thắng, Hiệp dẫn) | Feedback 3 (`P03`: Quang, Anh dẫn) | Quy luật lặp lại hoặc điểm đối lập (tạm từ 2/3 phiên) |
| :--- | :--- | :--- | :--- | :--- |
| **First Action** | Intro đọc ~13s rồi bắt đầu.<br>A: lướt 3 việc rồi bấm `Kiểm tra AI` (`01:00`).<br>B: chọn ngay chip `Giao Khánh sau thi · Sáng T5` (`02:51`).<br>C: xử lý ngay mục `Tạm giữ` chọn `Khánh` (`04:21`). | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Đọc phần giới thiệu bài toán đầu tiên rồi bấm mở lựa chọn 1 (**Option A**). | **Lặp lại**: Cả 2 phiên đều đọc màn bối cảnh trước khi thao tác và đi thẳng vào tín hiệu nổi bật (cảnh báo, chip, mục `Tạm giữ`). |
| **Major Breakdown** | **Option A**: Gửi khi Việc 3 còn `Chưa chốt` (`01:26`); khựng 6s ở Màn 3 hỏi *"Thế là xong à?"* vì nút `Sang lượt 2 / 3` đặt thấp (`02:14-02:20`).<br>**Option C**: Không rà Việc 2 trong hàng `Tự gửi & Nhắc` (bỏ qua suy đoán `Code React`). | *[Chờ Nguyễn Quang Hiệp bổ sung]* | **Option A**: Lúng túng/dừng lại ở bước *Kiểm tra độ rõ* cho ca của Khánh.<br>**Option B**: Bấm chọn liền tay trước khi kịp đọc kỹ cảnh báo. | **Lặp lại ở Option A**: Cả 2 phiên đều vướng ở bước soát lỗi thủ công bị động.<br>**Lặp lại về quán tính duyệt nhanh**: Người dùng bấm nhanh trước khi rà hết chi tiết (`P03` bấm vội ở B phải dùng `Hoàn tác`; `P01` bỏ qua rà Việc 2 ở C). |
| **Control Taken** | A: bấm `Chỉnh sửa lại phân công` (`01:41`), xem trước Email và Discord/Teams.<br>B: dùng 2 chip nhanh, `Sao chép tin`.<br>C: sửa 5 trường ở mục `Tạm giữ` rồi `Duyệt vào hàng gửi`. | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Bấm **`Hoàn tác`** ở **Option B** để xem lại gợi ý ban đầu của AI sau khi đọc cảnh báo và nhận ra vừa bấm vội. | **Bổ trợ nhau**: `P01` kiểm soát trước lúc gửi qua form `Tạm giữ` và màn xem trước; `P03` phụ thuộc nút **`Hoàn tác`** tại chỗ để cứu bước bấm vội. |
| **Selected Option** | **Option C** (`04:58`) | *[Chờ bổ sung]* | **Option C** | **Đồng thuận tạm thời (2/2 phiên đã nộp)**: Cả `P01` và `P03` chọn **Option C**. |
| **Key Trade-off** | Chọn C vì **tiện lợi mà đạt độ chính xác cao**: giao AI xếp sẵn việc rõ, chỉ chốt mục rủi ro `Tạm giữ` (đánh đổi: ít rà lại làn Tự gửi). | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Chọn C vì **tiết kiệm thời gian mà phần việc giao vẫn đúng**; đánh giá A nhập thủ công và B vẫn tốn công thao tác hơn. | **Quy luật rõ rệt (2/2 phiên)**: Người điều phối ưu tiên giảm tối đa thao tác tay sau họp, miễn đầu ra chính xác và ngoại lệ rủi ro được tách riêng. |

---

## 2. Quyết định hành động tiếp theo (Bản tạm từ `P01` và `P03`, chờ `P02` chốt cuối)

- **Một Group Next Change đề xuất cho vòng tiếp theo**:
  > **Giữ kiến trúc phân luồng ngoại lệ của Option C (*Tự gửi việc rõ, Tạm giữ ngoại lệ*) làm hướng chính, đồng thời chống *automation bias* bằng cách đưa mọi trường AI suy đoán độ tin cậy trung bình (như công cụ `Code React` ở Việc 2) ra chip xác nhận 1 chạm nổi bật ngay trên danh sách (hoặc chuyển sang *Tạm giữ*), giữ chốt chặn trùng lịch T4 và nút `Hoàn tác` nổi bật.**

- **Bằng chứng thực tế dẫn tới đề xuất**:
  - Cả 2 phiên đã hoàn tất (`P01`, `P03`) chọn **Option C** vì ít thao tác thủ công hơn A và B nhưng vẫn đúng đầu việc chính.
  - Cả 2 phiên đều lộ rủi ro duyệt nhanh theo quán tính: `P01` bấm `Gửi ngay (3)` ở C sau 13 giây mà không rà Việc 2 (`Code React`); `P03` bấm liền tay ở B trước khi đọc cảnh báo và phải dùng `Hoàn tác` để quay lại.
  - Bổ sung UI nhỏ từ `P01`: đưa nút chuyển bước tiếp theo trên Màn 3 lên đầu trang để tránh khoảng khựng *"Thế là xong à?"* (`02:14-02:19`).

- **Điều vẫn chưa thể chứng minh (Still Unproven)**:
  - Chưa có dữ liệu phiên `P02` (Đào Hồng Thắng, do Nguyễn Quang Hiệp dẫn) nên chưa loại trừ khả năng xuất hiện quan điểm ưu tiên kiểm soát chặt hơn (Option A hoặc B).
  - Phiên `P01` có chuyển ghế thao tác giữa chừng (`03:06`), nên chưa phản ánh trọn vẹn đánh giá đối chiếu 3 chiều của một người duy nhất từ đầu tới cuối.
  - Cả 2 phiên mới chạy trên kịch bản mô phỏng 3 đầu việc ngắn; chưa chứng minh độ chính xác thực của AI trong cuộc họp dài (5-10 đầu việc) và chưa quan sát phản ứng thực tế khi người dùng gặp hộp thoại chặn gửi trùng lịch T4 ở Option C.

*(Chuẩn mực khoa học: không kết luận giải pháp đã được chứng minh hoàn hảo và không dùng tỷ lệ phần trăm trên cỡ mẫu nhỏ.)*
