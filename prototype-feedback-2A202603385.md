# Prototype Feedback Note — Nguyễn Hoàng Anh (2A202603385)

- **Người điều phối (Facilitator)**: Nguyễn Hoàng Anh (`2A202603385`)
- **Tester (từ ngày 17)**: `P03` — Nguyễn Ngọc Quang (`2A202603373`)
- **Thứ tự trải nghiệm**: `C → A → B` *(Link: https://doananhhung.github.io/K5-Track1-Day19-3guys/?order=cab)*
- **Bối cảnh xác thực (Relevant Context Question — 0–2')**: Gần đây anh có từng gặp khó khăn trong việc phân chia công việc cho các thành viên trong nhóm sau khi kết thúc buổi họp không?

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (không thêm suy đoán) |
| :--- | :--- |
| **First Action** *(Tester nhìn vào đâu, bấm vào đâu đầu tiên ở C, A, B?)* | Nhìn vào phần giới thiệu bài toán đầu tiên rồi bấm mở lựa chọn 1 (**Option A**). |
| **Hesitation / Misunderstanding** *(Điểm dừng >3 giây, lúng túng hoặc hiểu nhầm cơ chế)* | Lúng túng / dừng lại ở phần **Kiểm tra độ rõ** cho trường hợp của Khánh ở **Option A** *(Option 1)*. |
| **Evidence Checking** *(Có mở trích dẫn nguồn / phát hiện AI suy đoán công cụ & lịch thi Thứ Tư không?)* | **Có** — tester có đọc các cảnh báo hiển thị. |
| **Control & Recovery** *(Tester dùng nút nào để sửa lỗi, dừng gửi hoặc lấy lại quyền kiểm soát?)* | Bấm nút **Hoàn tác** ở **Option B** *(Option 2)* để xem lại gợi ý của AI, do trước đó bấm liền tay chưa kịp rà soát lại, đến khi đọc cảnh báo mới phát hiện. |
| **Selected Option** *(Phương án được tester lựa chọn)* | **Option C** *(Option 3)* |
| **Trade-offs** *(Lý do chọn, sự đánh đổi chấp nhận; khâu muốn tự làm vs. giao AI)* | Chọn **Option C** vì tiết kiệm thời gian mà phần việc giao vẫn đúng; đánh giá **Option A** phải nhập thủ công, còn **Option B** có cải thiện hơn nhưng vẫn tốn công thao tác. |
| **Counter-evidence** *(Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm)* | Không. |

---

## 2. Bóc tách 4 Tầng Tư Duy

1. **OBSERVED (Quan sát khách quan thuần túy — thao tác & câu nói nguyên văn)**:
   - Khi mở prototype, tester nhìn đọc phần giới thiệu bối cảnh bài toán đầu tiên rồi bấm mở lựa chọn 1 (**Option A**).
   - Tại **Option A** *(Option 1)*, tester dừng lại / lúng túng ở bước **Kiểm tra độ rõ** đối với trường hợp công việc của Khánh; tester có đọc nội dung cảnh báo hiển thị trên màn hình.
   - Tại **Option B** *(Option 2)*, tester bấm chọn liền tay trước khi kịp rà soát kỹ; sau khi đọc cảnh báo mới bấm nút **Hoàn tác** để quay lại xem gợi ý ban đầu của AI.
   - Kết thúc trải nghiệm cả 3 phương án, tester chọn **Option C** *(Option 3)* và nêu lý do: tiết kiệm thời gian mà phần việc giao vẫn đúng, thay vì **Option A** phải nhập thủ công, còn **Option B** tuy có cải thiện hơn nhưng vẫn tốn công thao tác.
2. **INTERPRETED (Diễn giải nguyên nhân nhận thức / kỳ vọng)**:
   - Sự lúng túng ở phần **Kiểm tra độ rõ** cho trường hợp của Khánh (**Option A**) cho thấy khi đầu việc vừa mơ hồ người nhận vừa vướng lịch bận trong hội thoại, việc AI chỉ báo lỗi bị động mà không tách sẵn phương án xử lý khiến người điều phối tốn thêm tải nhận thức để tự gỡ rối.
   - Thao tác bấm liền tay rồi phải dùng **Hoàn tác** sau khi đọc cảnh báo ở **Option B** phản ánh quán tính muốn xử lý nhanh sau họp dễ làm người dùng bấm duyệt trước khi đọc kỹ ràng buộc; đồng thời cho thấy nút **Hoàn tác** tại chỗ là cơ chế cứu hộ thiết yếu khi người dùng nhận ra sai sót từ cảnh báo.
   - Việc chọn **Option C** cho thấy kỳ vọng rõ rệt của tester ở vai trò điều phối: ưu tiên giao cho AI tự động xử lý trọn gói các đầu việc đã rõ để giảm tối đa thao tác tay, miễn là kết quả phân công đầu ra vẫn chính xác và các ngoại lệ rủi ro được tách riêng để con người quyết định.
3. **DECIDED — NEXT CHANGE (Đề xuất thay đổi cụ thể rút ra từ phiên này)**:
   - Chọn cơ chế phân luồng tự động của **Option C** (*Tự gửi việc rõ · Tạm giữ việc vướng ngoại lệ*) làm hướng phát triển chính cho vòng tiếp theo, loại bỏ hướng bắt tự gõ/điền thủ công như **Option A**.
   - Kết hợp điểm mạnh an toàn từ quan sát ở **Option A & B** vào **Option C**: giữ nút **Hoàn tác** nổi bật để khôi phục nhanh khi bấm vội, đồng thời bổ sung chốt chặn cảnh báo trùng lịch trước khi thực sự đẩy việc (tự động khóa đếm ngược và hiện hộp thoại xác nhận kèm trích dẫn lịch bận nếu người dùng cố tình xếp việc cho thành viên vào ngày đã báo bận cả ngày như Thứ Tư của Khánh).
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh chỉ từ phiên test này)**:
   - Dữ liệu mới đến từ **1 người thử nghiệm (`P03`)** vốn ưu tiên tốc độ xử lý; chưa thể khẳng định các trưởng nhóm khác (đề cao sự kiểm soát chặt trước khi gửi vào nhóm chat) có cảm thấy áp lực hay lo ngại trước đồng hồ tự động gửi của **Option C** hay không.
   - Chưa đủ bằng chứng trong cuộc họp thực tế dài và phức tạp hơn để khẳng định liệu người dùng ưa thích sự nhanh gọn của **Option C** có kiểm tra kỹ các chi tiết AI tự suy đoán ở mức trung bình (nằm trong danh sách *Tự gửi* chứ không bị *Tạm giữ*) trước khi hệ thống đẩy tin nhắn đi hay không.
