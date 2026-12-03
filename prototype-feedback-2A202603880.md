# Prototype Feedback Note: Đoàn Anh Hùng (2A202603880)

- **Người điều phối (Facilitator)**: Đoàn Anh Hùng (`2A202603880`)
- **Tester (từ ngày 17)**: `P01`, Nguyễn Minh Quân (`2A202603794`)
- **Thứ tự trải nghiệm**: `A -> B -> C` (link: https://doananhhung.github.io/K5-Track1-Day19-3guys/?order=abc)
- **Video ghi hình thực nghiệm**: [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing) (thời lượng `05:05`, bản live `v16`)
- **Bối cảnh xác thực (đối chiếu ngày 17)**: Trong phỏng vấn ngày 17, `P01` xác định điểm vướng chính khi điều phối nhóm là phân chia ai làm việc gì, ước lượng thời gian hợp lý và theo sát tiến độ khi thành viên bận lịch học, từng dẫn tới trễ dây chuyền và bị mentor phê bình.
- **Lưu ý điều kiện ghi hình**: Phiên quay trên lớp có chuyển ghế thao tác giữa chừng (từ `00:00` đến `03:05` thao tác Lượt 1 Option A và chỉnh chip Option B; từ `03:06` đến `05:05` tiếp nối phần chốt gửi Option B, hoàn tất Lượt 3 Option C và chọn kết quả cuối ở màn *So sánh & Chọn*).

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (đối chiếu timestamp video `00:00-05:05`) |
| :--- | :--- |
| **First Action** | - **Intro (`00:00-00:13`)**: Đọc màn bối cảnh ~13 giây rồi bấm `Bắt đầu lượt 1 / 3`.<br>- **Option A (`00:29-01:02`)**: Lướt qua 3 đầu việc (`01`, `02`, `03`), mở thử dropdown `Người phụ trách` và `Deadline` của Việc 1 (`00:45-00:48`), rồi chủ động bấm **`Kiểm tra AI`** tại `01:00-01:02`.<br>- **Option B (`02:41-02:51`)**: Xem Việc 2 (có ô nét đứt `AI gợi ý`), sau đó sang Việc 3 chọn ngay chip **`Giao Khánh sau thi · Sáng T5`** (`02:51`).<br>- **Option C (`04:16-04:21`)**: Đi thẳng vào mục **`03 Bộ test dữ liệu mẫu`** đang `Tạm giữ`, mở dropdown chọn ngay **`Khánh`** (`04:21`). |
| **Hesitation / Misunderstanding** | - **Option A (`01:26-01:28`, `02:14-02:20`)**: Dù `Kiểm tra AI` đã báo `✕` đỏ ở cả Việc 2 và Việc 3, người thử chỉ sửa Việc 2 rồi bấm `Xem trước & Gửi` khi Việc 3 vẫn `Chưa chốt`. Sau khi gửi xong ở Màn 3 (`02:09`), dừng ~6 giây hỏi *"Thế là xong à?"* vì chưa thấy nút **`Sang lượt 2 / 3`** ở cuối cột phải (người điều phối chỉ vị trí nút tại `02:20`).<br>- **Option B (`03:06-03:35`)**: Lúc đổi người ngồi thao tác giữa chừng, người ngồi tiếp dừng lại hỏi *"Bây giờ làm gì, em hướng dẫn cho anh xem nào?"* và *"Ba cái option ở đâu?"* do chưa biết cơ chế khóa chuyển lượt tuần tự (người điều phối chỉ giải thích ngắn cơ chế chuyển lượt, không chỉ tay nút chức năng).<br>- **Option C (`04:16-04:29`)**: Gần như không chần chừ ở mục `Tạm giữ`, hoàn tất duyệt và bấm `Gửi ngay (3)` trong ~13 giây. |
| **Evidence Checking** | - **Option A**: Đọc cảnh báo thiếu công cụ ở Việc 2 rồi tự gõ `figma` (`01:20-01:24`) và đặt mốc nhắc `T3 21:00` (`01:04`), nhưng không mở trích dẫn `[24:10]` và bỏ sót việc chọn 1 người nhận cho Việc 3.<br>- **Option B**: Dựa trực tiếp vào nhãn `AI gợi ý` và bấm liên tiếp 2 chip đề xuất (`02:51`, `03:04`), không bấm mở thêm trích dẫn timestamp.<br>- **Option C**: **Không mở kiểm tra Việc 2** trong hàng `Tự gửi & Nhắc` nên bỏ qua chi tiết AI tự suy đoán `"Code React"`; chỉ kiểm tra mục `Tạm giữ` (Việc 3), thấy hệ thống tự tắt `✕` đỏ sang `✓` ngay khi chọn `Khánh` ở `T5` (`04:21`). |
| **Control & Recovery** | - **Option A**: Bấm `Chỉnh sửa lại phân công` từ Màn 3 (`01:41`) để quay lại kiểm tra trước khi gửi; chuyển qua lại giữa tab **Email** và **Discord / Teams** (`02:00-02:08`) xem trước tin nhắc tự động trước khi gửi lên `#do-an-ai` (`02:09`).<br>- **Option B**: Dùng 2 chip chọn nhanh (`02:51`, `03:04`), mở thử dropdown `Thời gian nhắc deadline` (`03:22`), bấm `Sao chép tin` ở Màn 3 (`03:51`) rồi bấm `Gửi Email & đặt lịch nhắc` (`03:55`).<br>- **Option C**: Chỉnh trực tiếp người phụ trách (`Khánh`), mốc nhắc (`04:23`) và deadline (`04:25`) trên form `Tạm giữ`, bấm `Duyệt vào hàng gửi` (`04:26`) rồi `Gửi ngay (3)` (`04:29`); không dùng `Duyệt tay toàn bộ` hay `Thu hồi`. |
| **Selected Option** | **Option C** (bấm chọn tại `04:58` sau ~20 giây đọc đối chiếu 3 cột). |
| **Trade-offs** | Chọn **Option C** vì **tiện lợi mà đạt độ chính xác cao**: sẵn sàng giao AI xếp sẵn hàng gửi và lịch nhắc cho các việc rõ để giảm thao tác lặp, chỉ tự xử lý các việc rủi ro/mơ hồ tách riêng ở mục `Tạm giữ`. |
| **Counter-evidence** | 1. **Cảnh báo bị động ở Option A chưa đủ chặn lỗi**: Dù Việc 3 có `✕` đỏ, người thử vẫn bấm `Xem trước & Gửi` khi còn `Chưa chốt` (`01:26`).<br>2. **Tín hiệu *automation bias* ở Option C**: Người thao tác bấm `Gửi ngay (3)` sau 13 giây mà không mở rà Việc 2 trong làn `Tự gửi & Nhắc` (nơi AI tự suy đoán `Code React`).<br>3. **Điểm khựng điều hướng ở Màn 3**: Nút `Sang lượt 2 / 3` đặt thấp ở cột phải gây câu hỏi *"Thế là xong à?"* (`02:14-02:19`). |

---

## 2. Bóc tách 4 tầng tư duy

1. **OBSERVED (Quan sát khách quan kèm mốc thời gian)**:
   - **Intro (`00:00-00:13`)**: Đọc nhanh ~13 giây rồi bấm `Bắt đầu lượt 1 / 3`.
   - **Option A (`00:30-02:20`)**: Chủ động bấm `Kiểm tra AI` (`01:00`), đặt mốc nhắc `T3 21:00` và gõ `figma` cho Việc 2 (`01:20-01:24`), nhưng bấm `Xem trước & Gửi` khi Việc 3 còn `Chưa chốt` (`01:26`). Xem trước tab `Discord / Teams` (`02:00-02:08`), gửi xong (`02:09`) thì dừng hỏi *"Thế là xong à?"* (`02:14`) trước khi được chỉ nút `Sang lượt 2 / 3` (`02:20`).
   - **Option B (`02:41-03:58`)**: Bấm ngay 2 chip gợi ý (`02:51`, `03:04`). Sau khi đổi ghế thao tác (`03:06`), người ngồi tiếp hỏi *"Bây giờ làm gì, em hướng dẫn cho anh xem nào?"* và *"Ba cái option ở đâu?"*, sau đó mở thử dropdown mốc nhắc (`03:22`), bấm `Xem trước & Chốt gửi` (`03:36`), thử `Sao chép tin` (`03:51`) và gửi Email (`03:55`).
   - **Option C (`04:16-04:34`)**: Xử lý thẳng mục `03 Bộ test dữ liệu mẫu` đang `Tạm giữ` (chọn `Khánh` tại `04:21`, hệ thống tự tắt `✕` đỏ sang `✓`; chỉnh mốc nhắc và deadline tại `04:23-04:25`), bấm `Duyệt vào hàng gửi` (`04:26`) rồi `Gửi ngay (3)` (`04:29`) mà không mở xem Việc 2 trong làn `Tự gửi & Nhắc`.
   - **So sánh & Chọn (`04:35-05:05`)**: Đọc đối chiếu 3 cột ~20 giây, bấm **`Chọn Option C`** (`04:58`) với lý do **tiện lợi mà đạt độ chính xác cao**.

2. **INTERPRETED (Diễn giải cơ chế nhận thức)**:
   - **Lực hút của Option C**: Tách thẳng 2 làn *Tự gửi & Nhắc* và *Tạm giữ* giúp người điều phối dồn chú ý vào đúng 1 điểm rủi ro thay vì tự rà mọi trường như Option A hay duyệt toàn bộ thẻ như Option B. Phản hồi tự kiểm tra (`✕` -> `✓`) khi sửa xong củng cố cảm giác chắc chắn.
   - **Nguồn gốc hai điểm bỏ sót**: Ở Option A, cảnh báo bị động không chặn lúc gửi khiến đầu việc `Chưa chốt` lọt qua. Ở Option C, nhãn *Tự gửi & Nhắc* tạo niềm tin mặc định cao nên người dùng bỏ qua các trường AI suy đoán độ tin cậy trung bình (`Code React` ở Việc 2).
   - **Điểm khựng ở Màn 3 Option A**: Sau khi bấm nút gửi ở góc trên phải, vùng chú ý của mắt ở nửa trên trang nên nút `Sang lượt 2 / 3` đặt ở cuối cột phải bị bỏ sót.

3. **DECIDED: NEXT CHANGE (Thay đổi đề xuất từ phiên này)**:
   - Chọn kiến trúc phân luồng ngoại lệ của **Option C** làm hướng chính, nhưng **siết điều kiện vào làn *Tự gửi & Nhắc***: chỉ xếp tự động các đầu việc bám chắc 100% lời họp; mọi trường AI suy đoán trung bình (như công cụ `Code React` ở Việc 2) phải gắn chip xác nhận 1 chạm nổi trên dòng danh sách hoặc đẩy sang *Tạm giữ* để chống *automation bias*.
   - Đưa nút chuyển bước tiếp theo trên Màn 3 lên thanh hành động đầu trang.

4. **STILL UNPROVEN (Điều chưa chứng minh được)**:
   - Phiên quay có sự chuyển giao giữa 2 người thao tác (`00:00-03:05` và `03:06-05:05`), nên trải nghiệm đối chiếu xuyên suốt `A -> B -> C` chưa trọn vẹn trên duy nhất một người.
   - Chưa quan sát được phản ứng thật khi tester xếp `Khánh` vào ngày thi `T4` ở Option C để đánh giá hộp thoại chặn gửi.
   - Kịch bản mới dùng dữ liệu giả lập 3 đầu việc ngắn; chưa chứng minh độ chính xác thực tế của AI trong cuộc họp phức tạp (5-10 đầu việc) có đủ cao để giữ niềm tin vào cơ chế tự xếp hàng của Option C.
