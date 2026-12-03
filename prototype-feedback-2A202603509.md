# Prototype Feedback Note — Nguyễn Quang Hiệp (2A202603509)

- **Người phỏng vấn**: Nguyễn Quang Hiệp (`2A202603509`)
- **Tester**: `P02` — Đào Hồng Thắng (`2A202604076`), người mình đã phỏng vấn hôm ngày 17
- **Thứ tự test**: dự định là B → C → A (link `?order=bca`) nhưng lúc test lại chạy theo thứ tự mặc định A → B → C, nên bị trùng thứ tự với phiên của `P01`.
- **Câu hỏi bối cảnh**: *"Gần đây bạn có từng gặp khó khăn khi chốt lại ai làm việc gì cho đủ rõ (công cụ, đầu ra, thời lượng) và đặt mốc theo sát tiến độ giữa chừng sau một buổi họp nhóm online không?"* → Thắng trả lời là **có**. Cũng khớp với hôm ngày 17, Thắng kể nhóm hay chỉ chốt deadline cuối, sát hạn mới làm, cuối cùng trưởng nhóm phải làm nốt.

---

## 1. Ghi chép hành vi thực tế

| Tiêu điểm quan sát | Ghi chép |
| :--- | :--- |
| **First Action** | - **A**: Thắng đọc hết phần lời họp trước, sang màn chia việc thì bấm vào ô mô tả Việc 1 rồi bấm `Kiểm tra độ rõ`.<br>- **B**: bấm `Tạo bản nháp`, không đụng vào chip gợi ý của Việc 2 mà sang luôn Việc 3.<br>- **C**: bấm `Xem đề xuất Agent` rồi vào thẳng Việc 3 đang nằm trong mục `Tạm giữ`. |
| **Hesitation / Misunderstanding** | - **A** là chỗ Thắng làm lâu nhất: đổi người làm Việc 2 tới 4 lần (Lan → Khánh → `Chưa chốt` → Minh), vào màn xem trước 3 lần rồi mới gửi. Lúc thấy đầu việc bị báo đỏ, Thắng tự hỏi sao nó lại báo đỏ, xong tự nhìn lên lịch tuần và phát hiện ra là trùng lịch thi của Khánh hôm thứ Tư.<br>- **B**: chọn người cho Việc 3 bằng dropdown chứ không dùng chip, có bấm thử `Soạn thủ công` rồi `Hoàn tác`.<br>- **C**: bấm `Duyệt`, `Hoàn tác`, `Bỏ qua việc này`, rồi lại `Hoàn tác` mấy lần liền. Hỏi ra thì Thắng bảo là cố ý bấm thử chức năng chứ không phải bị kẹt.<br>- Cả buổi Thắng không quay sang hỏi mình câu nào kiểu "bấm vào đâu" hay "xong chưa". |
| **Evidence Checking** | - **A**: Thắng có đọc cảnh báo, có bấm mở câu trích lời họp của Khánh để xem lại, nên cuối cùng không giao việc trùng ngày thi cho Khánh. Nhưng Việc 2 bị báo thiếu công cụ thì Thắng lại không sửa.<br>- **B**: AI tự đoán Việc 2 làm bằng `Figma` (trong buổi họp không ai nói vậy), Thắng không để ý và gửi đi luôn.<br>- **C**: không mở Việc 2 trong làn `Tự gửi & Nhắc`, nên chữ `Code React` do AI tự đoán cũng được gửi đi luôn. |
| **Control & Recovery** | - **A**: dùng `Hoàn tác` và `Quay lại sửa` từ màn xem trước. Bản gửi cuối: Việc 2 giao Minh, Việc 3 giao Khánh nhưng quên đặt giờ nhắc.<br>- **B**: chọn Minh cho Việc 3, xem trước rồi gửi.<br>- **C**: chọn Minh ở mục `Tạm giữ`, bấm `Hoàn tác` mấy lần, cuối cùng để Việc 3 nằm lại ở `Tạm giữ` và chỉ gửi 2/3 việc. Không dùng tới `Duyệt tay toàn bộ` hay `Thu hồi`. |
| **Selected Option** | **Option B** |
| **Trade-offs** | Thắng chọn B vì so với A thì B có sẵn bản nháp do AI gợi ý, chỉ việc rà lại, sửa một chút rồi chốt. Còn so với C thì Thắng thấy cũng khá giống B, với lại nói chung là chưa hiểu option C lắm, nên cuối cùng chọn B. Tức là Thắng chịu tự rà và sửa tay thêm một chút để dùng cái mình hiểu.<br>Câu hỏi 2 (muốn tự làm khâu nào, giao AI khâu nào) và câu 3 (còn lấn cấn gì ở B) thì không có. |
| **Counter-evidence** | - Thắng chọn B, trong khi tester của Hùng và Anh đều chọn C.<br>- Thắng chưa hiểu C và thấy C giống B. Nhóm mình cứ nghĩ B (bản nháp cùng sửa) với C (agent tự gửi, việc rủi ro thì tạm giữ) khác nhau rõ rồi, nhưng thực tế người dùng không thấy vậy.<br>- Ở A Thắng rà khá kỹ, vậy mà công cụ do AI tự đoán ở Việc 2 vẫn lọt qua ở cả B lẫn C. |

---

## 2. Bóc tách 4 tầng tư duy

1. **OBSERVED**:
   - A làm lâu nhất (đổi người 4 lần, xem trước 3 lần), B với C thì nhanh hơn hẳn.
   - Ở A, Thắng tự hỏi sao bị báo đỏ, tự tìm ra trùng lịch thi trên lịch tuần, rồi mở câu trích lời họp ra xem lại cho chắc.
   - Công cụ AI tự đoán cho Việc 2 (`Figma` ở B, `Code React` ở C) được gửi đi mà không ai sửa.
   - Thắng không hỏi mình câu nào; chọn B vì có bản nháp sẵn để rà và chưa hiểu C.
2. **INTERPRETED**:
   - Mình nghĩ Thắng chọn B một phần là do chưa hiểu C, tức là giao diện C chưa tự nói được nó khác B ở đâu, chứ không hẳn là Thắng muốn tự kiểm soát nhiều hơn.
   - Thắng chịu kiểm tra khi có báo đỏ, nhưng mấy ô AI tự đoán chỉ có viền nét đứt `AI gợi ý` thì Thắng lướt qua luôn.
3. **DECIDED: NEXT CHANGE**:
   - Ô nào AI tự đoán mà trong lời họp không có (như công cụ của Việc 2) thì phải hiện nút **Xác nhận** ngay trên dòng đầu việc. Chưa bấm xác nhận thì không gửi được việc đó (ở B), hoặc việc đó tự chuyển sang `Tạm giữ` (ở C).
4. **STILL UNPROVEN**:
   - Phiên này chạy A → B → C chứ không phải B → C → A, nên B với C nhanh hơn có thể một phần là vì Thắng đã quen dữ liệu từ lượt A.
   - Nếu Thắng hiểu rõ C thì có còn chọn B không? Chưa biết. Vòng sau nên thử thêm một dòng giải thích ở đầu màn C.
   - Chưa có câu trả lời cho câu hỏi so sánh 2 và 3.
   - Ở C Thắng chỉ bấm thử, nên chưa thấy được lúc làm thật Thắng có chốt đủ cả 3 việc ở C không.
