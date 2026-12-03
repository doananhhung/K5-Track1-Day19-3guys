# Lab ngày 19 — Solution Space, Human–AI Micro-Prototypes & User Testing (Nhóm 3guys)

> [!NOTE]
> **Trạng thái hiện tại**: Đã hoàn thành **Chặng 1 → Chặng 5** (khóa giả thuyết từ ngày 17, thiết kế 3 cơ chế A/B/C đối lập, bảng Human–AI 4 trụ cột, triển khai công khai 3 micro-prototype test-ready và chuẩn bị kịch bản test). Các tệp kết quả **Chặng 6** đang sẵn khung chờ 3 thành viên điền dữ liệu thực địa sau khi test với `P01`, `P02`, `P03`.

- **Danh sách thành viên**: [TEAM.md](./TEAM.md)
- **Tài liệu thiết kế đầy đủ (Chặng 1, 2, 3, 5)**: [three-option-design-sheet.md](./three-option-design-sheet.md)
- **Đường link trải nghiệm 3 Prototype**: [prototype-link.md](./prototype-link.md) · Live Demo: https://doananhhung.github.io/K5-Track1-Day19-3guys/
- **Nhật ký dùng AI minh bạch**: [ai-support-log.md](./ai-support-log.md)

---

## 1. Case của nhóm

- **Case (kế thừa nguyên vẹn từ Lab ngày 17)**: **Case 6 — Meeting notes: Biên bản và chia việc tự động**
- **Repo đầu vào ngày 17**: https://github.com/doananhhung/K5-Track1-Day17-3guys
- **Thành viên nhóm (`3guys`)**: Xem chi tiết tại [TEAM.md](./TEAM.md)

---

## 2. Hypothesis Problem (Khung chuẩn 5 thành tố)

> **Khi** một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc, **người điều phối / trưởng nhóm dự án** gặp khó khi **chuyển nội dung đã trao đổi thành bản phân công đủ rõ ràng (ai làm gì, mô tả/công cụ cụ thể, thời lượng hợp lý và mốc kiểm tra giữa kỳ)** **bởi vì** việc phân rã, ước lượng thời gian và đặc tả chi tiết đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian, **dẫn đến** thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm phải gánh việc phút chót và nhóm bị mentor phê bình.

- **Bằng chứng kế thừa từ Insight Summary ngày 17**:
  - `P01` (Nguyễn Minh Quân): Khó nhất là *"ai làm việc gì và xác định nó làm trong khoảng bao lâu là hợp lý"*; lỡ lịch gây trễ dây chuyền và bị mentor phê bình.
  - `P02` (Đào Hồng Thắng): Chỉ chốt một deadline cuối không chia mốc giữa kỳ → sát hạn hỏi thì làm được ít, có người làm lệch plan → trưởng nhóm phải tự làm nốt.
  - `P03` (Nguyễn Ngọc Quang): Dù Daily Standup 15'/ngày + họp 3 buổi/tuần, chất lượng tiến độ vẫn không đạt vì *"mô tả công việc không rõ ràng"* (ai làm gì, phần gì, dùng công cụ gì).
- **Ẩn số then chốt cần kiểm thử**: Mức độ tự trị AI nào giúp trưởng nhóm vừa giảm công sức làm rõ đầu việc & cài mốc giữa kỳ, vừa giữ được quyền kiểm soát mà không lo duyệt nhầm hay gửi sai cho nhóm.

---

## 3. Three Solution Options & Prototype Links

Cả ba phương án chia sẻ **70% bối cảnh, dữ liệu cuộc họp mẫu 3 đầu việc, nhiệm vụ đầu ra và hệ giao diện nền sáng tối giản**, chỉ khác biệt ở **30% cơ chế phân quyền Người – AI**:

| Phương án | Mức tự trị | Cơ chế cốt lõi | Link trải nghiệm trực tiếp |
| :--- | :--- | :--- | :--- |
| **Option A** *(Đoàn Anh Hùng)* | Thấp (*User-Led + In-line Linter*) | Trưởng nhóm tự chỉnh/điền khung phân công từ ghi chú họp; chủ động bấm *Kiểm tra độ rõ* để AI soi thiếu sót & rủi ro lịch kèm trích dẫn nguồn. AI không tự sửa hay tự gửi. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=a |
| **Option B** *(Nguyễn Quang Hiệp)* | Trung bình (*Co-Creation Draft Workspace*) | AI tạo bản nháp 3 thẻ việc trên không gian 2 cột song song cùng lời họp, đánh dấu vàng ô AI suy đoán (kèm chip chọn nhanh & trích dẫn nguồn) để trưởng nhóm rà sửa (có cảnh báo khi xếp Khánh trùng lịch thi T4), xem trước rồi tự bấm *Gửi vào nhóm chat*. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=b |
| **Option C** *(Nguyễn Hoàng Anh)* | Cao (*Autonomous Agent + Exception Hold*) | Agent tự chạy ngay khi họp kết thúc, xếp hàng tự gửi & đặt lịch nhắc giữa kỳ cho các việc rõ kèm đồng hồ đếm ngược (*Tạm dừng / Thu hồi*), và chủ động *Tạm giữ* việc mơ hồ/đụng lịch thi chờ trưởng nhóm quyết định. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=c |

Xem chi tiết ma trận 4 trụ cột (*Expectation, Agency, Evidence, Control & Recovery*) tại [three-option-design-sheet.md](./three-option-design-sheet.md) và link đảo thứ tự phiên test tại [prototype-link.md](./prototype-link.md).

---

## 4. Đóng góp của từng thành viên

> [!IMPORTANT]
> Mỗi thành viên tự kiểm tra và bổ sung phần phản ánh đóng góp cá nhân của mình sau khi hoàn tất phiên kiểm thử Chặng 6 (không dùng AI viết hộ nhận định cá nhân).

- **Đoàn Anh Hùng (`2A202603880`)**: Phụ trách chính **Option A** (*User-Led + In-line Clarity Linter*), trực tiếp điều phối dựng mã nguồn giao diện chung 70/30 cùng đồng đội và triển khai bản web công khai lên GitHub Pages; đóng góp thiết kế 4 trụ cột cho Option A (*Expectation: AI chỉ rà lỗi không tự sửa; Fallback: tắt kiểm tra để gửi thủ công*); phụ trách dẫn phiên kiểm thử `A → B → C` với `P01` (Nguyễn Minh Quân). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*
- **Nguyễn Quang Hiệp (`2A202603509`)**: Phụ trách chính **Option B** (*Co-Creation Draft Workspace*), trực tiếp tham gia thảo luận chốt Chặng 1–5, góp ý tối giản chữ thừa và hoàn thiện cơ chế đồng chỉnh sửa 2 cột (đối chiếu trích dẫn `[timestamp]` + chip chọn nhanh ở ô AI suy đoán); phụ trách dẫn phiên kiểm thử `B → C → A` với `P02` (Đào Hồng Thắng). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*
- **Nguyễn Hoàng Anh (`2A202603385`)**: Phụ trách chính **Option C** (*Autonomous Agent + Exception Hold*), trực tiếp tham gia thảo luận chốt Chặng 1–5, góp ý cơ chế cân bằng rủi ro tự gửi bằng bộ đếm ngược, *Tạm dừng*, *Thu hồi* và phân tách hàng chờ *Tạm giữ* đối với việc đụng lịch thi; phụ trách dẫn phiên kiểm thử `C → A → B` với `P03` (Nguyễn Ngọc Quang). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*

---

## 5. Dữ liệu kiểm thử & Bài học (Chặng 6)

### 5.1. Hồ sơ 3 phiên kiểm thử độc lập

- **Phiên 1 (`P01` — Nguyễn Minh Quân, do Đoàn Anh Hùng điều phối)**: [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md)
- **Phiên 2 (`P02` — Đào Hồng Thắng, do Nguyễn Quang Hiệp điều phối)**: [prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md)
- **Phiên 3 (`P03` — Nguyễn Ngọc Quang, do Nguyễn Hoàng Anh điều phối)**: [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md)

### 5.2. Tổng hợp toàn đội & Quyết định Next Change

Xem bảng đối chiếu chi tiết tại [group-feedback-synthesis.md](./group-feedback-synthesis.md).

- **Quy luật hành vi lặp lại / Điểm đối lập**: *[Điền sau phiên tổng hợp 20 phút của Chặng 6]*
- **Đúng MỘT Group Next Change cho vòng tiếp theo**: *[Điền sau phiên tổng hợp 20 phút của Chặng 6]*
- **Điều vẫn chưa thể chứng minh (Still Unproven)**: *[Điền sau phiên tổng hợp 20 phút của Chặng 6]*

---

## 6. AI Support Log (Tóm tắt)

- **Công cụ sử dụng**: Antigravity (AI Coding Assistant) hỗ trợ cả 3 thành viên (thao tác chính trên máy của Đoàn Anh Hùng với sự góp ý trực tiếp của Nguyễn Quang Hiệp và Nguyễn Hoàng Anh).
- **Khâu AI hỗ trợ hiệu quả**: Đối chiếu nhanh 5 tài liệu đầu vào từ Lab ngày 17, đề xuất 3 cơ chế đối lập từ Solution Parking Lot, sinh dữ liệu cuộc họp mẫu (*data fixture*) + phản hồi AI giả lập (*canned output*), xây dựng bộ 3 micro-prototype HTML/CSS/JS tĩnh và triển khai GitHub Pages.
- **Điểm nhóm đã tự tay chỉnh sửa / kiểm soát lại**: Cả nhóm chủ động yêu cầu cắt bỏ các dòng text nhỏ giải thích tính năng gây rối mắt trên giao diện AI sinh ra ban đầu, siết chặt tỷ lệ 70/30 dùng chung 1 bảng màu sáng sạch để tránh lệch thẩm mỹ giữa 3 option, và giữ nguyên tắc không dùng AI tạo hay sửa dữ liệu kiểm thử Chặng 6.
- Xem nhật ký chi tiết tại [ai-support-log.md](./ai-support-log.md).
