# Group Feedback Synthesis — Nhóm 3guys (Lab ngày 19)

> [!NOTE]
> **Trạng thái tổng hợp (2/3 phiên đã hoàn tất)**: Đã tổng hợp dữ liệu thực địa từ [P01 — 2A202603880](./prototype-feedback-2A202603880.md) *(Đoàn Anh Hùng dẫn, kèm video `05:05`)* và [P03 — 2A202603385](./prototype-feedback-2A202603385.md) *(Nguyễn Hoàng Anh dẫn)*. Cột `P02` ([prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md)) giữ nguyên chờ Nguyễn Quang Hiệp bổ sung dữ liệu thực địa để đối chiếu chốt cuối.

---

## 1. Bảng đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 (`P01` — Quân · Hùng dẫn) | Feedback 2 (`P02` — Thắng · Hiệp dẫn) | Feedback 3 (`P03` — Quang · Anh dẫn) | Quy luật lặp lại (Pattern) hoặc Điểm đối lập *(tạm từ 2/3 phiên)* |
| :--- | :--- | :--- | :--- | :--- |
| **First Action** *(Điểm chạm đầu tiên)* | Intro: đọc ~13s rồi bắt đầu.<br>A: lướt 3 việc rồi bấm `Kiểm tra AI` (`01:00`).<br>B: chọn ngay chip `Giao Khánh sau thi · Sáng T5` (`02:51`).<br>C: xử lý ngay mục `Tạm giữ` chọn `Khánh` (`04:21`). | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Đọc phần giới thiệu bài toán đầu tiên rồi bấm mở lựa chọn 1 (**Option A**). | **Lặp lại**: Cả 2 phiên đều đọc màn bối cảnh trước khi thao tác và đi thẳng vào các tín hiệu nổi bật (cảnh báo / chip / mục `Tạm giữ`). |
| **Major Breakdown** *(Điểm tắc nghẽn lớn nhất)* | - **Option A**: Bấm gửi khi Việc 3 còn `Chưa chốt` (`01:26`); khựng 6s ở Màn 3 hỏi *"Thế là xong à?"* do nút `Sang lượt 2 / 3` đặt thấp (`02:14–02:20`).<br>- **Option C**: Không kiểm tra Việc 2 trong hàng `Tự gửi & Nhắc` (bỏ qua chi tiết AI đoán `Code React`). | *[Chờ Nguyễn Quang Hiệp bổ sung]* | - **Option A**: Lúng túng / dừng lại ở bước *Kiểm tra độ rõ* cho trường hợp của Khánh.<br>- **Option B**: Bấm chọn liền tay trước khi kịp rà soát kỹ cảnh báo. | **Lặp lại ở Option A**: Cả 2 phiên đều vướng ở bước soát lỗi thủ công của Option A (bị động, tốn tải nhận thức để tự gỡ rối).<br>**Lặp lại về quán tính duyệt nhanh**: Người dùng có xu hướng bấm nhanh theo quán tính (bấm vội ở B ở `P03`; bỏ qua rà Việc 2 ở C ở `P01`). |
| **Control Taken** *(Cách lấy lại quyền kiểm soát)* | A: bấm `Chỉnh sửa lại phân công` (`01:41`), xem trước Email & Discord/Teams.<br>B: dùng 2 chip chọn nhanh, `Sao chép tin`.<br>C: tự chỉnh trực tiếp 5 trường ở mục `Tạm giữ` rồi `Duyệt vào hàng gửi`. | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Dùng nút **`Hoàn tác`** ở **Option B** để quay lại xem gợi ý ban đầu của AI sau khi đọc cảnh báo và nhận ra vừa bấm vội. | **Bổ trợ nhau**: `P01` dựa vào kiểm tra trực tiếp trên form `Tạm giữ` và màn xem trước trước khi gửi; `P03` dựa trực tiếp vào nút **`Hoàn tác`** ngay tại chỗ để sửa bước bấm vội. |
| **Selected Option** *(Phương án được chọn)* | **Option C** (`04:58`) | *[Chờ bổ sung]* | **Option C** | **Đồng thuận tạm thời (2/2 phiên đã có)**: Cả `P01` và `P03` đều chọn **Option C**. |
| **Key Trade-off** *(Sự đánh đổi then chốt)* | Chọn C vì **tiện lợi mà đạt độ chính xác cao** — sẵn sàng giao AI xếp sẵn hàng gửi việc rõ, chỉ tự chốt mục rủi ro `Tạm giữ` *(đánh đổi: ít rà lại các việc trong làn Tự gửi)*. | *[Chờ Nguyễn Quang Hiệp bổ sung]* | Chọn C vì **tiết kiệm thời gian mà phần việc giao vẫn đúng**; đánh giá A phải nhập thủ công và B vẫn tốn công thao tác hơn. | **Quy luật rõ rệt (2/2 phiên)**: Người điều phối ưu tiên giảm tối đa công thao tác tay sau họp, miễn là kết quả đầu ra chính xác và các ngoại lệ rủi ro được tách riêng để con người quyết. |

---

## 2. Quyết định hành động tiếp theo của cả nhóm *(Bản tạm từ 2/3 phiên `P01` & `P03` — chờ `P02` chốt cuối)*

- **Đúng MỘT Next Change duy nhất đề xuất chốt cho vòng tiếp theo**:
  > **Giữ kiến trúc phân luồng ngoại lệ của Option C (*Tự gửi việc rõ · Tạm giữ ngoại lệ*) làm hướng phát triển chính, đồng thời nâng chuẩn an toàn chống *automation bias* bằng cách đưa mọi trường AI tự suy đoán độ tin cậy trung bình (như công cụ `Code React` ở Việc 2) ra chip xác nhận 1 chạm nổi bật ngay trên danh sách (hoặc chuyển sang *Tạm giữ*) kết hợp giữ chốt chặn trùng lịch T4 và nút `Hoàn tác` nổi bật.**

- **Dữ kiện thực tế cụ thể từ các phiên đã hoàn tất dẫn đến đề xuất này**:
  - **Cả 2 phiên đã hoàn tất (`P01` và `P03`) đều chọn Option C** vì tiết kiệm thao tác thủ công và vẫn đảm bảo độ chính xác cho đầu việc chính (so với sự lúng túng/tốn công ở Option A và B).
  - **Bằng chứng chống duyệt vội / *automation bias***: Ở `P01`, người thử bấm `Gửi ngay (3)` ở Option C chỉ sau 13 giây mà không mở kiểm tra Việc 2 đang nằm trong làn `Tự gửi & Nhắc` (nơi AI tự suy đoán `Code React`); ở `P03`, người thử bấm liền tay ở Option B trước khi đọc cảnh báo và phải nhờ nút **`Hoàn tác`** để quay lại kiểm tra.
  - **Lưu ý bổ sung UI nhỏ từ `P01`**: Đưa nút hành động chuyển bước tiếp theo trên Màn 3 lên vùng đầu trang để tránh khoảng khựng *"Thế là xong à?"* (`02:14–02:19`).

- **Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven)**:
  - **Chưa đủ 3/3 phiên kiểm thử**: Phiên `P02` (Đào Hồng Thắng — do Nguyễn Quang Hiệp dẫn) chưa nộp dữ liệu, nên chưa rõ liệu có ý kiến đối lập thiên về kiểm soát chặt hơn (Option A hoặc B) hay không.
  - **Giới hạn quy trình ở `P01`**: Video phiên `P01` có sự chuyển giao ghế thao tác giữa chừng (`03:06`), nên chưa phản ánh trọn vẹn đánh giá so sánh 3 chiều của duy nhất một người xuyên suốt từ `00:00` đến `05:05`.
  - **Chưa kiểm chứng trên dữ liệu thực tế phức tạp**: Cả 2 phiên mới chạy trên kịch bản mô phỏng 3 đầu việc ngắn (*canned AI output*); chưa chứng minh độ chính xác thực của AI trong cuộc họp thực tế dài (5–10 đầu việc) có đủ cao để duy trì sự tin tưởng của trưởng nhóm với luồng tự xếp hàng của Option C hay không, cũng chưa đo được phản ứng khi người dùng thật gặp hộp thoại chặn gửi trùng lịch T4 ở Option C.

*(Lưu ý chuẩn mực khoa học: Tuyệt đối không kết luận giải pháp đã được chứng minh hoàn hảo hay sử dụng thống kê tỷ lệ % trên cỡ mẫu nhỏ.)*
