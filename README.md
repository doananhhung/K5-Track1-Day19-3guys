# Lab ngày 19: Solution Space, Human-AI Micro-Prototypes & User Testing (Nhóm 3guys)

> [!NOTE]
> **Trạng thái hoàn thành (đủ Chặng 1-6, 3/3 phiên kiểm thử và đã chốt Group Next Change)**: Toàn bộ thiết kế, bản live `v16` của 3 micro-prototype A/B/C, 3 phiếu kiểm thử độc lập ([P01](./prototype-feedback-2A202603880.md), [P02](./prototype-feedback-2A202603509.md), [P03](./prototype-feedback-2A202603385.md)), bảng tổng hợp [group-feedback-synthesis.md](./group-feedback-synthesis.md) và nhật ký [ai-support-log.md](./ai-support-log.md) đã sẵn sàng nộp bài.

- **Danh sách thành viên**: [TEAM.md](./TEAM.md)
- **Tài liệu thiết kế (Chặng 1, 2, 3, 5)**: [three-option-design-sheet.md](./three-option-design-sheet.md)
- **Link trải nghiệm Prototype và Video test**: [prototype-link.md](./prototype-link.md) (Live Demo `v16`: https://doananhhung.github.io/K5-Track1-Day19-3guys/)
- **Nhật ký dùng AI minh bạch**: [ai-support-log.md](./ai-support-log.md)

---

## 1. Case của nhóm

- **Case (kế thừa từ Lab ngày 17)**: Case 6 (Meeting notes: Biên bản và chia việc tự động)
- **Repo đầu vào ngày 17**: https://github.com/doananhhung/K5-Track1-Day17-3guys
- **Thành viên nhóm (`3guys`)**: Xem tại [TEAM.md](./TEAM.md)

---

## 2. Hypothesis Problem (Khung 5 thành tố)

> **Khi** một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc, **người điều phối / trưởng nhóm dự án** gặp khó khi **chuyển nội dung đã trao đổi thành bản phân công đủ rõ ràng (ai làm gì, mô tả/công cụ cụ thể, thời lượng hợp lý và mốc kiểm tra giữa kỳ)** **bởi vì** việc phân rã, ước lượng thời gian và đặc tả chi tiết đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian, **dẫn đến** thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm phải gánh việc phút chót và nhóm bị mentor phê bình.

- **Bằng chứng kế thừa từ ngày 17**:
  - `P01` (Nguyễn Minh Quân): Khó nhất là *"ai làm việc gì và xác định nó làm trong khoảng bao lâu là hợp lý"*; lỡ lịch gây trễ dây chuyền và bị mentor phê bình.
  - `P02` (Đào Hồng Thắng): Chỉ chốt một deadline cuối không chia mốc giữa kỳ nên sát hạn hỏi thì làm được ít, có người làm lệch plan, trưởng nhóm phải tự làm nốt.
  - `P03` (Nguyễn Ngọc Quang): Dù Daily Standup 15'/ngày và họp 3 buổi/tuần, tiến độ vẫn không đạt vì *"mô tả công việc không rõ ràng"* (ai làm gì, phần gì, dùng công cụ gì).
- **Ẩn số cần kiểm thử**: Mức tự trị AI nào giúp trưởng nhóm giảm công làm rõ đầu việc và cài mốc nhắc tự động, nhưng vẫn giữ quyền kiểm soát mà không lo duyệt nhầm hay gửi sai.

---

## 3. Three Solution Options & Prototype Links (Bản live `v16`)

Cả ba phương án giữ cố định **70% bối cảnh, dữ liệu họp mẫu 3 đầu việc và hệ giao diện đơn sắc *Achromatic Editorial Split Plane*** (lịch tuần 5 cột `T2-T6`, hệ icon `✓` / `✎` / `✕`, linh vật cú nét mực, xem trước gửi **Email / Discord & Teams** kèm tin nhắc deadline tự động), chỉ tách biệt **30% cơ chế phân quyền giữa người và AI**:

| Phương án | Mức tự trị | Cơ chế cốt lõi | Link trải nghiệm trực tiếp |
| :--- | :--- | :--- | :--- |
| **Option A (Đoàn Anh Hùng)** | Thấp (*User-Led + In-line Linter*) | Trưởng nhóm tự chỉnh khung phân công 5 trường; chủ động bấm *Kiểm tra AI* để soi thiếu sót và rủi ro lịch kèm trích dẫn `[timestamp]`. AI không tự sửa hay tự gửi. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=a |
| **Option B (Nguyễn Quang Hiệp)** | Trung bình (*Co-Creation Draft Workspace*) | AI tạo bản nháp 3 thẻ (*Bản nháp · Cùng sửa*) song song bản chép lời nguồn, gắn viền nét đứt `AI gợi ý` cho công cụ, mốc nhắc và thời lượng (`6h`/`5h`/`3h`) kèm chip nhanh và cảnh báo trùng lịch thi T4 của Khánh; người dùng xem trước rồi tự gửi. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=b |
| **Option C (Nguyễn Hoàng Anh)** | Cao (*Autonomous Agent + Exception Hold*) | Agent xếp sẵn việc đủ rõ vào hàng *Tự gửi & Nhắc* (đã bỏ đồng hồ đếm ngược từ `v8`), tách việc mơ hồ/đụng lịch vào mục *Tạm giữ* có đủ 5 ô sửa, tự kiểm tra hợp lệ trực tiếp (`✕` -> `✓`), hộp thoại chặn gửi khi trùng T4 và nút *Duyệt tay toàn bộ* / *Thu hồi*. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=c |

Chi tiết ma trận 4 trụ cột xem tại [three-option-design-sheet.md](./three-option-design-sheet.md) và link đảo thứ tự test tại [prototype-link.md](./prototype-link.md).

---

## 4. Đóng góp của từng thành viên

- **Đoàn Anh Hùng (`2A202603880`)**: Phụ trách chính **Option A** (*User-Led + In-line Clarity Linter*); thiết kế 4 trụ cột *Human-AI Decision Table* cho Option A (*Expectation*: AI chỉ rà lỗi không tự sửa; *Agency*: chỉ gắn cờ thiếu/trùng kèm trích dẫn; *Control & Recovery*: sửa tự do, bỏ qua cờ, hoàn tác và tắt kiểm tra AI gửi thủ công). Hỗ trợ cả nhóm dựng và tinh chỉnh khung web chung 70/30 từ `v1` đến `v16` (bố cục đơn sắc *Achromatic Editorial Split Plane*, lịch tuần 5 cột, luồng gửi **Email + Discord/Teams** & tin nhắc tự động, đồng bộ 5 ô sửa cho C, ô *Thời lượng* AI gợi ý cho B, tự kiểm tra mục *Tạm giữ* C) và triển khai GitHub Pages. Trực tiếp dẫn kiểm thử `A -> B -> C` với `P01` (Nguyễn Minh Quân, video [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing)), hoàn thiện [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md) và đồng bộ tài liệu nộp bài.
- **Nguyễn Quang Hiệp (`2A202603509`)**: Phụ trách chính **Option B** (*Co-Creation Draft Workspace*); thiết kế 4 trụ cột *Human-AI Decision Table* cho Option B (*Expectation*: `Bản nháp · Cùng sửa` và viền nét đứt `AI gợi ý`; *Agency*: phác nháp kèm cảnh báo trùng lịch T4 không chặn gửi; *Evidence*: đối chiếu 2 cột với bản chép lời nguồn + `Thi T4 [18:05]`; *Control & Recovery*: chip chọn nhanh, hoàn tác, `Soạn thủ công`). Hỗ trợ đồng đội tối giản chữ thừa, trực tiếp commit cảnh báo xung đột lịch thi T4 (`ee23392`), chuẩn hóa nhãn `Bản nháp · Cùng sửa` (`ed9a09b`) và bổ sung đầy đủ timeline 20', 3 câu hỏi so sánh, 6 quy tắc điều phối Chặng 5 (`791df04`). Dẫn phiên kiểm thử với `P02` (Đào Hồng Thắng; kế hoạch `B -> C -> A`, thực tế chạy `A -> B -> C`), hoàn thiện [prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md), tổng hợp 3/3 phiên và đề xuất *Group Next Change* được cả nhóm chốt.
- **Nguyễn Hoàng Anh (`2A202603385`)**: Phụ trách chính **Option C** (*Autonomous Agent + Exception Hold*); thiết kế 4 trụ cột *Human-AI Decision Table* cho Option C (*Expectation*: tách thẳng 2 làn *Tự gửi & Nhắc* và *Tạm giữ*; *Agency*: tự xếp việc rõ và buộc tạm giữ ngoại lệ rủi ro; *Evidence*: 3 mức icon kèm trích dẫn tại chỗ; *Control & Recovery*: hộp thoại chặn trùng lịch T4, sửa/giữ lại, duyệt tay toàn bộ, thu hồi). Hỗ trợ đồng đội chốt Chặng 1-5 và trực tiếp commit chỉnh sửa logic **Option C** (`0baef64`: +498/-52 dòng trên `docs/app.js`, `docs/styles.css`, `docs/index.html` xây dựng cơ chế kiểm tra trùng lịch thi T4 của Khánh và hộp thoại xác nhận bảo vệ trước khi duyệt/gửi). Dẫn phiên kiểm thử `C -> A -> B` với `P03` (Nguyễn Ngọc Quang) và tự viết tay hoàn thiện [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md) (`f9f2e16`).

---

## 5. Dữ liệu kiểm thử và bài học (Chặng 6)

### 5.1. Tóm tắt 3 phiên kiểm thử độc lập

| Phiên | Facilitator -> Tester | Thứ tự chạy | Hành vi nổi bật và điểm vướng chính | Lựa chọn & Lý do | Hồ sơ chi tiết |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Phiên 1 (`P01`)** | Đoàn Anh Hùng -> Nguyễn Minh Quân (`2A202603794`) | `A -> B -> C` | Ở A chủ động bấm `Kiểm tra AI` nhưng vẫn gửi khi Việc 3 còn `Chưa chốt`, khựng 6s ở Màn 3 tìm nút `Sang lượt 2 / 3`; ở B dùng ngay 2 chip nhanh; ở C chốt thẳng mục `Tạm giữ` trong 13s và không rà Việc 2 (`Code React`). | **Option C**: tiện lợi mà đạt độ chính xác cao. | [2A202603880](./prototype-feedback-2A202603880.md) ([Video](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing)) |
| **Phiên 2 (`P02`)** | Nguyễn Quang Hiệp -> Đào Hồng Thắng (`2A202604076`) | `A -> B -> C` *(kế hoạch `bca`)* | Ở A làm lâu nhất (đổi người 4 lần, tự soi lịch tuần + trích dẫn mở để tránh T4 nhưng vẫn gửi thiếu công cụ Việc 2, thiếu giờ nhắc Việc 3); ở B và C đều gửi lọt công cụ AI tự đoán (`Figma`, `Code React`); dùng `Hoàn tác` ở cả A, B, C; chưa hiểu rõ Option C khác B ở đâu. | **Option B**: có sẵn bản nháp để rà sửa nhẹ, dễ hiểu hơn Option C. | [2A202603509](./prototype-feedback-2A202603509.md) |
| **Phiên 3 (`P03`)** | Nguyễn Hoàng Anh -> Nguyễn Ngọc Quang (`2A202603373`) | `C -> A -> B` | Ở A lúng túng/dừng lại ở bước *Kiểm tra độ rõ* cho ca của Khánh; ở B bấm liền tay trước khi đọc cảnh báo nên phải dùng nút **`Hoàn tác`** để quay lại xem gợi ý của AI. | **Option C**: tiết kiệm thời gian mà phần việc giao vẫn đúng; A nhập thủ công, B vẫn tốn thao tác. | [2A202603385](./prototype-feedback-2A202603385.md) |

### 5.2. Tổng hợp toàn đội và quyết định Next Change (Đã chốt)

Xem bảng đối chiếu đầy đủ 5 tiêu chí tại [group-feedback-synthesis.md](./group-feedback-synthesis.md).

- **Quy luật lặp lại và điểm đối lập**: `P01` và `P03` chọn **Option C** (tiện lợi, giảm thao tác tay mà đầu ra vẫn đúng), còn `P02` chọn **Option B** vì có sẵn bản nháp dễ rà và chưa hiểu Option C. Cả 3/3 phiên đều vướng ở bước soát lỗi thủ công của Option A; công cụ AI tự suy đoán cho Việc 2 bị gửi đi mà không sửa 3 lần trong 2 phiên (`P01` ở C `Code React`; `P02` ở B `Figma` và C `Code React`). Nút **`Hoàn tác`** được dùng lặp lại ở cả `P02` và `P03`.
- **Một Group Next Change nhóm đã chốt cho vòng tiếp theo**: Mọi trường do AI tự suy đoán (thông tin không có trong lời họp, như công cụ `Figma` / `Code React` của Việc 2) phải được người điều phối xác nhận bằng **1 chạm ngay trên dòng đầu việc** trước khi gửi; trường chưa xác nhận sẽ **chặn nút gửi của đầu việc đó (ở B)** hoặc **tự chuyển đầu việc sang *Tạm giữ* (ở C)**, thay vì chỉ gắn viền nét đứt `AI gợi ý`.
- **Điều vẫn chưa thể chứng minh (Still Unproven)**: Mức tự trị người điều phối thực sự chọn (B hay C) khi đã hiểu rõ cả hai (`P02` chọn B một phần vì chưa hiểu C); bước xác nhận 1 chạm có thật sự giảm lỗi hay lại bị bấm theo quán tính; sai lệch quy trình thực địa (`P02` chạy `A -> B -> C` trùng `P01`; `P01` chuyển ghế thao tác ở `03:06`); hiệu quả AI trên cuộc họp dài 5-10 đầu việc và phản ứng thật khi gặp hộp thoại chặn gửi trùng lịch T4 ở Option C.

---

## 6. AI Support Log (Tóm tắt)

- **Công cụ sử dụng**: **Antigravity** (Đoàn Anh Hùng sử dụng cho thiết kế, dựng/kiểm thử prototype `v1-v16`, đọc mốc thao tác video `P01` và chuẩn hóa tài liệu) và **Claude Code** (Nguyễn Quang Hiệp sử dụng để đọc khung hình video thao tác `P02` và soạn nháp câu chữ từ ghi chép của Hiệp). **Nguyễn Hoàng Anh** tự viết tay hoàn toàn phiếu kiểm thử Chặng 6 (`f9f2e16`), không dùng AI ở Chặng 6.
- **Khâu AI hỗ trợ hiệu quả**: Đối chiếu 5 tài liệu từ ngày 17, đề xuất 3 cơ chế đối lập, dựng và kiểm thử tự động giao diện (`v1-v16`), deploy GitHub Pages, trích xuất mốc thao tác màn hình từ video kiểm thử do nhóm tự quay.
- **Phần nhóm tự kiểm soát và chỉnh sửa**: Loại bỏ giao diện *AI slop* sang đơn sắc *Achromatic Editorial*, khôi phục lịch tuần 5 cột xếp theo giờ, gỡ đếm ngược Option C, tự code cảnh báo và hộp thoại chặn trùng lịch thi T4 (Hiệp & Hoàng Anh), thêm tự kiểm tra mục *Tạm giữ* (`v16`), tự nghe ghi âm/xác nhận lời nói thực tế của tester và không dùng AI bịa đặt bất kỳ dữ kiện nào ở Chặng 6.
- Xem bảng khai báo chi tiết theo từng chặng và từng thành viên tại [ai-support-log.md](./ai-support-log.md).
