# Group Feedback Synthesis: Nhóm 3guys (Lab ngày 19)

> [!NOTE]
> **Trạng thái tổng hợp (3/3 phiên có dữ liệu thao tác)**: Đã tổng hợp dữ liệu thực địa từ [P01 (2A202603880)](./prototype-feedback-2A202603880.md) (Đoàn Anh Hùng dẫn, video `05:05`), [P02 (2A202603509)](./prototype-feedback-2A202603509.md) (Nguyễn Quang Hiệp dẫn) và [P03 (2A202603385)](./prototype-feedback-2A202603385.md) (Nguyễn Hoàng Anh dẫn). Cả nhóm cần xác nhận lại Next Change ở mục 2.

---

## 1. Bảng đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 (`P01`: Quân, Hùng dẫn) | Feedback 2 (`P02`: Thắng, Hiệp dẫn) | Feedback 3 (`P03`: Quang, Anh dẫn) | Quy luật lặp lại hoặc điểm đối lập |
| :--- | :--- | :--- | :--- | :--- |
| **First Action** | Intro đọc ~13s rồi bắt đầu.<br>A: lướt 3 việc rồi bấm `Kiểm tra AI` (`01:00`).<br>B: chọn ngay chip `Giao Khánh sau thi · Sáng T5` (`02:51`).<br>C: xử lý ngay mục `Tạm giữ` chọn `Khánh` (`04:21`). | *(Thứ tự thực tế A → B → C, không phải `bca` như kế hoạch.)*<br>A: đọc hết lời họp rồi bấm `Kiểm tra độ rõ`.<br>B: `Tạo bản nháp`, bỏ qua chip Việc 2, mở Việc 3.<br>C: đi thẳng vào Việc 3 trong `Tạm giữ`. | Đọc phần giới thiệu bài toán đầu tiên rồi bấm mở lựa chọn 1 (**Option A**). | **Lặp lại (3/3)**: Cả 3 tester đều đọc màn bối cảnh trước khi thao tác.<br>**Lặp lại (P01, P02)**: Ở A cả hai chủ động bấm nút kiểm tra AI ngay sau lượt đọc đầu; ở C cả hai đi thẳng vào mục `Tạm giữ` (tín hiệu nổi bật nhất), bỏ qua làn `Tự gửi & Nhắc`.<br>**Đối lập ở B**: `P01` dùng chip ngay, `P02` không dùng chip nào. |
| **Major Breakdown** | **Option A**: Gửi khi Việc 3 còn `Chưa chốt` (`01:26`); khựng 6s ở Màn 3 hỏi *"Thế là xong à?"* vì nút `Sang lượt 2 / 3` đặt thấp (`02:14-02:20`).<br>**Option C**: Không rà Việc 2 trong hàng `Tự gửi & Nhắc` (bỏ qua suy đoán `Code React`). | **Option A**: thao tác lâu nhất (đổi người Việc 2 bốn lần, 3 lần xem trước); Việc 2 gửi đi vẫn thiếu công cụ, Việc 3 chưa đặt giờ nhắc.<br>**Option B**: gợi ý `Figma` của AI ở Việc 2 lọt qua và được gửi đi.<br>**Option C**: Việc 2 gửi kèm `Code React`; tester **chưa hiểu Option C**, thấy C khá giống B. *(Việc gửi 2/3 ở C là tester cố ý bấm thử, không tính là điểm gãy.)* | **Option A**: Lúng túng/dừng lại ở bước *Kiểm tra độ rõ* cho ca của Khánh.<br>**Option B**: Bấm chọn liền tay trước khi kịp đọc kỹ cảnh báo. | **Lặp lại ở Option A (3/3)**: Cả 3 phiên đều vướng ở bước soát lỗi thủ công. Ở `P01` và `P02`, cảnh báo bị động không chặn được việc gửi đi khi còn thiếu (`P01` Việc 3 `Chưa chốt`; `P02` Việc 2 thiếu công cụ, Việc 3 thiếu nhắc).<br>**Lặp lại về trường AI suy đoán (P01, P02)**: Công cụ AI tự suy đoán cho Việc 2 (không có trong lời họp) được gửi đi mà không ai sửa: `P01` ở C (`Code React`), `P02` ở cả B (`Figma`) lẫn C (`Code React`). |
| **Control Taken** | A: bấm `Chỉnh sửa lại phân công` (`01:41`), xem trước Email và Discord/Teams.<br>B: dùng 2 chip nhanh, `Sao chép tin`.<br>C: sửa 5 trường ở mục `Tạm giữ` rồi `Duyệt vào hàng gửi`. | A: tự phát hiện trùng lịch thi T4 trên lịch tuần, **mở trích dẫn lời họp** để kiểm chứng; dùng `Hoàn tác`, `Quay lại sửa`.<br>B: chọn người Việc 3 bằng dropdown (không dùng chip), thử `Soạn thủ công` rồi `Hoàn tác`.<br>C: `Hoàn tác` và `Bỏ qua việc này` nhiều lần (bấm thử). | Bấm **`Hoàn tác`** ở **Option B** để xem lại gợi ý ban đầu của AI sau khi đọc cảnh báo và nhận ra vừa bấm vội. | **Lặp lại (P02, P03)**: `Hoàn tác` là nút lấy lại quyền kiểm soát được dùng nhiều nhất; ở `P02` nó được dùng ở cả A, B và C.<br>**Điểm riêng `P02`**: là tester duy nhất mở trích dẫn lời họp gốc, và chỉ khi có cảnh báo trùng lịch (không mở trích dẫn cho cảnh báo thiếu công cụ). |
| **Selected Option** | **Option C** (`04:58`) | **Option B** | **Option C** | **Đối lập**: `P01` và `P03` chọn **Option C**, còn `P02` chọn **Option B**. Không có đồng thuận; không dùng số phiếu để kết luận. |
| **Key Trade-off** | Chọn C vì **tiện lợi mà đạt độ chính xác cao**: giao AI xếp sẵn việc rõ, chỉ chốt mục rủi ro `Tạm giữ` (đánh đổi: ít rà lại làn Tự gửi). | Chọn B vì **có sẵn bản nháp nhờ AI, chỉ cần rà soát, sửa nhẹ rồi chốt** (đỡ công hơn A); thấy C khá giống B và **chưa hiểu C** nên chọn B (đánh đổi: tự rà soát bằng tay để dùng cơ chế mình hiểu). | Chọn C vì **tiết kiệm thời gian mà phần việc giao vẫn đúng**; đánh giá A nhập thủ công và B vẫn tốn công thao tác hơn. | **Quy luật (P01, P03)**: Người điều phối ưu tiên giảm tối đa thao tác tay sau họp, miễn đầu ra chính xác và ngoại lệ rủi ro được tách riêng.<br>**`P02` một phần cùng chiều**: bỏ A vì A tốn công nhập tay hơn. Nhưng P02 không chọn C vì **chưa hiểu C**, nên phiếu B của P02 không phải bằng chứng người dùng muốn kiểm soát chặt hơn, mà là tín hiệu Option C chưa tự giải thích được cơ chế. |

---

## 2. Quyết định hành động tiếp theo

> [!IMPORTANT]
> Mục này là **bản đề xuất dựa trên hành vi quan sát được ở cả 3 phiên**. Cả nhóm cần xác nhận lại trước khi nộp.

- **Đúng một Next Change đề xuất cho vòng tiếp theo**:
  > **Mọi trường do AI tự suy đoán (thông tin không có trong lời họp, như công cụ `Figma` / `Code React` của Việc 2) phải được người điều phối xác nhận bằng 1 chạm ngay trên dòng đầu việc trước khi gửi. Trường chưa xác nhận sẽ chặn nút gửi của đầu việc đó (ở B) hoặc tự chuyển đầu việc sang *Tạm giữ* (ở C), thay vì chỉ gắn viền nét đứt `AI gợi ý`.**

- **Dữ kiện thực tế từ 3 phiên dẫn tới quyết định này**:
  - Công cụ AI suy đoán cho Việc 2 bị gửi đi mà không sửa **3 lần trong 2 phiên**: `P01` ở C (`Code React`, bấm `Gửi ngay (3)` sau 13 giây), `P02` ở B (`Figma`) và ở C (`Code React`).
  - Ở `P02`, tester thao tác kỹ (3 lần vào màn xem trước ở A, mở trích dẫn lời họp) nhưng vẫn không đụng tới trường công cụ, cho thấy nhãn `AI gợi ý` hiện tại không đủ kéo sự chú ý kể cả với người chịu rà soát.
  - Cảnh báo bị động ở A không chặn được việc gửi khi còn thiếu (`P01`, `P02`), và `P03` cũng khựng ở bước soát lỗi thủ công này, nên chỉ hiện cảnh báo là chưa đủ; cần một bước xác nhận chặn lại.
  - Thay đổi này áp dụng được cho cả **B** (`P02` chọn) và **C** (`P01`, `P03` chọn), nên không phụ thuộc vào việc nhóm chưa có đồng thuận về phương án.

- **Điều vẫn chưa thể chứng minh (Still Unproven) sau 3 phiên**:
  - **Ẩn số chính**: Chưa biết nhà điều phối thực sự muốn mức tự trị nào (B hay C) khi đã **hiểu rõ cả hai**. `P02` chọn B một phần vì chưa hiểu C, nên chưa biết P02 có còn chọn B nếu C được giải thích rõ trên giao diện.
  - Chưa biết bước xác nhận 1 chạm có thật sự giảm lỗi hay người dùng sẽ lại bấm xác nhận theo quán tính (cần test lại với vòng prototype mới).
  - `P02` chạy theo thứ tự A → B → C (không đảo như kế hoạch), trùng với `P01`, nên hiệu ứng thứ tự chưa được kiểm soát ở 2/3 phiên; `P01` còn chuyển ghế thao tác giữa chừng (`03:06`).
  - Ở C của `P02`, tester cố ý bấm thử chức năng (để Việc 3 lại `Tạm giữ`, gửi 2/3), nên chưa quan sát được P02 hoàn tất trọn bản phân công ở C trong điều kiện làm thật.
  - Cả 3 phiên chạy trên kịch bản mô phỏng 3 đầu việc ngắn; chưa chứng minh độ chính xác thực của AI trong cuộc họp dài (5-10 đầu việc) và chưa quan sát phản ứng khi người dùng gặp hộp thoại chặn gửi trùng lịch T4 ở Option C.

*(Chuẩn mực khoa học: không kết luận giải pháp đã được chứng minh hoàn hảo và không dùng tỷ lệ phần trăm trên cỡ mẫu nhỏ.)*
