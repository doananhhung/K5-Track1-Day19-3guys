# Lab ngày 19 — Solution Space, Human–AI Micro-Prototypes & User Testing (Nhóm 3guys)

> [!NOTE]
> **Trạng thái hiện tại**: Đã hoàn thành **Chặng 1 → Chặng 5** (đồng bộ tài liệu khớp bản live **`v16`**). Ở **Chặng 6**, đã hoàn thành **2/3 phiếu kiểm thử thực địa** ([P01 — Đoàn Anh Hùng](./prototype-feedback-2A202603880.md) kèm video ghi hình `05:05` và [P03 — Nguyễn Hoàng Anh](./prototype-feedback-2A202603385.md)) cùng bản tổng hợp tạm [group-feedback-synthesis.md](./group-feedback-synthesis.md); đang chờ Nguyễn Quang Hiệp bổ sung [P02 — 2A202603509](./prototype-feedback-2A202603509.md) để khóa tổng hợp 3/3.

- **Danh sách thành viên**: [TEAM.md](./TEAM.md)
- **Tài liệu thiết kế đầy đủ (Chặng 1, 2, 3, 5)**: [three-option-design-sheet.md](./three-option-design-sheet.md)
- **Đường link trải nghiệm 3 Prototype & Video test**: [prototype-link.md](./prototype-link.md) · Live Demo (`v16`): https://doananhhung.github.io/K5-Track1-Day19-3guys/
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
- **Ẩn số then chốt cần kiểm thử**: Mức độ tự trị AI nào giúp trưởng nhóm vừa giảm công sức làm rõ đầu việc & cài mốc nhắc deadline tự động, vừa giữ được quyền kiểm soát mà không lo duyệt nhầm hay gửi sai cho nhóm.

---

## 3. Three Solution Options & Prototype Links (Bản live `v16`)

Cả ba phương án chia sẻ **70% bối cảnh, dữ liệu cuộc họp mẫu 3 đầu việc, nhiệm vụ đầu ra và hệ giao diện đơn sắc *Achromatic Editorial Split Plane*** (lịch tuần 5 cột `T2–T6`, hệ icon `✓` / `✎` / `✕`, linh vật cú nét mực, xem trước gửi **Email / Discord & Teams** kèm nhắc deadline tự động), chỉ khác biệt ở **30% cơ chế phân quyền Người – AI**:

| Phương án | Mức tự trị | Cơ chế cốt lõi | Link trải nghiệm trực tiếp |
| :--- | :--- | :--- | :--- |
| **Option A** *(Đoàn Anh Hùng)* | Thấp (*User-Led + In-line Linter*) | Trưởng nhóm tự chỉnh/điền khung phân công 5 trường từ ghi chú họp; chủ động bấm *Kiểm tra AI* để soi thiếu sót & rủi ro lịch kèm trích dẫn nguồn `[timestamp]`. AI không tự sửa hay tự gửi. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=a |
| **Option B** *(Nguyễn Quang Hiệp)* | Trung bình (*Co-Creation Draft Workspace*) | AI tạo bản nháp 3 thẻ việc (*Bản nháp · Cùng sửa*) song song cùng bản chép lời nguồn, đánh dấu viền nét đứt `AI gợi ý` cho công cụ, mốc nhắc và thời lượng (`6h`/`5h`/`3h`) kèm chip chọn nhanh & cảnh báo khi xếp Khánh trùng lịch thi T4; người dùng xem trước rồi tự bấm gửi. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=b |
| **Option C** *(Nguyễn Hoàng Anh)* | Cao (*Autonomous Agent + Exception Hold*) | Agent tự xếp sẵn việc đủ rõ vào hàng *Tự gửi & Nhắc* (đã gỡ đồng hồ đếm ngược từ `v8`), tách riêng việc mơ hồ/đụng lịch vào mục *Tạm giữ* có đủ 5 ô tự sửa, tự kiểm tra hợp lệ trực tiếp (`✕` → `✓`), hộp thoại chặn gửi khi trùng lịch thi T4 và nút *Duyệt tay toàn bộ* / *Thu hồi*. | https://doananhhung.github.io/K5-Track1-Day19-3guys/?opt=c |

Xem chi tiết ma trận 4 trụ cột (*Expectation, Agency, Evidence, Control & Recovery*) tại [three-option-design-sheet.md](./three-option-design-sheet.md) và link đảo thứ tự phiên test tại [prototype-link.md](./prototype-link.md).

---

## 4. Đóng góp của từng thành viên

> [!IMPORTANT]
> Mỗi thành viên tự kiểm tra và bổ sung phần phản ánh đóng góp cá nhân của mình sau khi hoàn tất phiên kiểm thử Chặng 6 (không dùng AI viết hộ nhận định cá nhân).

- **Đoàn Anh Hùng (`2A202603880`)**: Phụ trách chính **Option A** (*User-Led + In-line Clarity Linter*), trực tiếp điều phối dựng mã nguồn giao diện chung 70/30, liên tục tinh chỉnh bản web từ `v1` → `v16` (nâng cấp bố cục *Achromatic Editorial Split Plane*, lịch tuần 5 cột sắp xếp theo giờ, luồng gửi **Email + Discord/Teams** & nhắc deadline tự động, đồng bộ 5 trường nhập + tự kiểm tra hợp lệ) và triển khai công khai lên GitHub Pages; hoàn tất dẫn kiểm thử `A → B → C` với `P01` (Nguyễn Minh Quân, có video ghi hình [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing)), hoàn thiện [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md) và cập nhật đồng bộ tài liệu Chặng 5–6.
- **Nguyễn Quang Hiệp (`2A202603509`)**: Phụ trách chính **Option B** (*Co-Creation Draft Workspace*), trực tiếp tham gia thảo luận chốt Chặng 1–5, góp ý tối giản chữ thừa, bổ sung kiểm tra xung đột lịch thi T4 của Khánh và chuẩn hóa nhãn `Bản nháp · Cùng sửa` (`v14`); phụ trách dẫn phiên kiểm thử `B → C → A` với `P02` (Đào Hồng Thắng). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*
- **Nguyễn Hoàng Anh (`2A202603385`)**: Phụ trách chính **Option C** (*Autonomous Agent + Exception Hold*), trực tiếp tham gia thảo luận chốt Chặng 1–5, xây dựng cơ chế hộp thoại bảo vệ trùng lịch thi T4 ở Option C và đã hoàn tất phiên kiểm thử `C → A → B` với `P03` (Nguyễn Ngọc Quang) tại [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*

---

## 5. Dữ liệu kiểm thử & Bài học (Chặng 6)

### 5.1. Hồ sơ 3 phiên kiểm thử độc lập

- **Phiên 1 (`P01` — Nguyễn Minh Quân, do Đoàn Anh Hùng điều phối — Đã hoàn thành)**: [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md) · Video: [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing)
- **Phiên 2 (`P02` — Đào Hồng Thắng, do Nguyễn Quang Hiệp điều phối — Đang chờ bổ sung)**: [prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md)
- **Phiên 3 (`P03` — Nguyễn Ngọc Quang, do Nguyễn Hoàng Anh điều phối — Đã hoàn thành)**: [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md)

### 5.2. Tổng hợp toàn đội & Quyết định Next Change *(Bản tạm từ 2/3 phiên `P01` & `P03`, chờ `P02`)*

Xem bảng đối chiếu chi tiết tại [group-feedback-synthesis.md](./group-feedback-synthesis.md).

- **Quy luật hành vi lặp lại / Điểm đối lập**: Cả **2/2 phiên đã hoàn tất (`P01` và `P03`) đều chọn Option C** vì tiện lợi, ít thao tác thủ công hơn A/B nhưng vẫn giữ đúng các việc chính; cả 2 phiên đều vướng ở bước soát lỗi thủ công của Option A và cho thấy xu hướng duyệt nhanh theo quán tính (bấm vội ở B ở `P03` phải dùng `Hoàn tác`; bỏ qua không mở rà Việc 2 suy đoán `Code React` ở C ở `P01`).
- **Đề xuất MỘT Group Next Change cho vòng tiếp theo *(chờ đối chiếu `P02` để chốt cuối)***: Lấy kiến trúc phân luồng ngoại lệ của **Option C** (*Tự gửi việc rõ · Tạm giữ việc rủi ro*) làm hướng chính, đồng thời đưa mọi trường AI tự suy đoán độ tin cậy trung bình (như công cụ chưa nêu trong họp ở Việc 2) ra chip xác nhận 1 chạm nổi bật (hoặc chuyển sang *Tạm giữ*) kết hợp giữ chốt chặn trùng lịch T4 và nút `Hoàn tác` nổi bật.
- **Điều vẫn chưa thể chứng minh (Still Unproven)**: Chưa có dữ liệu phiên `P02` (Đào Hồng Thắng); video phiên `P01` có sự chuyển ghế thao tác giữa chừng ở `03:06`; chưa kiểm chứng được hiệu quả thực tế của AI trên cuộc họp dài 5–10 đầu việc hay phản ứng thật của tester khi bị chặn bởi hộp thoại trùng lịch T4 ở Option C.

---

## 6. AI Support Log (Tóm tắt)

- **Công cụ sử dụng**: Antigravity (AI Coding Assistant) hỗ trợ quá trình xây dựng và kiểm thử giao diện (thao tác chính trên máy của Đoàn Anh Hùng với sự góp ý và commit trực tiếp của Nguyễn Quang Hiệp và Nguyễn Hoàng Anh).
- **Khâu AI hỗ trợ hiệu quả**: Đối chiếu 5 tài liệu từ Lab ngày 17, đề xuất 3 cơ chế đối lập từ Solution Parking Lot, xây dựng & lặp cải tiến 3 micro-prototype (`v1` → `v16`), kiểm chứng giao diện tự động (Playwright/CDP + `inspect.mjs`), triển khai GitHub Pages và trích xuất dòng thời gian hành vi thực tế từ video kiểm thử do nhóm tự quay (`VideoTraiNghiemSanPhamDay19.mp4`).
- **Điểm nhóm đã tự tay chỉnh sửa / kiểm soát lại**: Chủ động loại bỏ phong cách màu mè *AI slop* sang đơn sắc *Achromatic Editorial*, khôi phục lịch tuần 5 cột theo giờ, bỏ bộ đếm ngược ở Option C, bổ sung cảnh báo trùng lịch thi T4 (Hiệp & Hoàng Anh), thêm tự kiểm tra hợp lệ ở mục Tạm giữ (`v16`), và giữ nguyên tắc **tuyệt đối không dùng AI bịa đặt dữ liệu kiểm thử Chặng 6** (chưa điền cột `P02` khi Hiệp chưa nộp).
- Xem nhật ký chi tiết tại [ai-support-log.md](./ai-support-log.md).
