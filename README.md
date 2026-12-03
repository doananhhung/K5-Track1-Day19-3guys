# Lab ngày 19: Solution Space, Human-AI Micro-Prototypes & User Testing (Nhóm 3guys)

> [!NOTE]
> **Trạng thái hiện tại**: Đã hoàn thành **Chặng 1-5** (đồng bộ tài liệu khớp bản live `v16`). Ở **Chặng 6**, đã nộp **2/3 phiếu kiểm thử thực địa**: [P01 (Đoàn Anh Hùng)](./prototype-feedback-2A202603880.md) kèm video `05:05` và [P03 (Nguyễn Hoàng Anh)](./prototype-feedback-2A202603385.md), cùng bản tổng hợp tạm [group-feedback-synthesis.md](./group-feedback-synthesis.md); đang chờ Nguyễn Quang Hiệp bổ sung [P02 (2A202603509)](./prototype-feedback-2A202603509.md) để khóa tổng hợp 3/3.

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

> [!IMPORTANT]
> Mỗi thành viên tự kiểm tra và bổ sung phần phản ánh đóng góp cá nhân của mình sau khi hoàn tất phiên kiểm thử Chặng 6 (không dùng AI viết hộ nhận định cá nhân).

- **Đoàn Anh Hùng (`2A202603880`)**: Phụ trách chính **Option A** (*User-Led + In-line Clarity Linter*); điều phối dựng mã nguồn giao diện chung 70/30 từ `v1` đến `v16` (bố cục đơn sắc *Achromatic Editorial Split Plane*, lịch tuần 5 cột xếp theo giờ, luồng gửi **Email + Discord/Teams** kèm tin nhắc tự động, đồng bộ 5 trường nhập và tự kiểm tra hợp lệ) và deploy công khai GitHub Pages; dẫn kiểm thử `A -> B -> C` với `P01` (Nguyễn Minh Quân, video [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing)), hoàn thiện [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md) và đồng bộ tài liệu Chặng 5-6.
- **Nguyễn Quang Hiệp (`2A202603509`)**: Phụ trách chính **Option B** (*Co-Creation Draft Workspace*); tham gia chốt Chặng 1-5, góp ý tối giản chữ thừa, bổ sung kiểm tra xung đột lịch thi T4 của Khánh và chuẩn hóa nhãn `Bản nháp · Cùng sửa` (`v14`); phụ trách dẫn phiên kiểm thử `B -> C -> A` với `P02` (Đào Hồng Thắng). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*
- **Nguyễn Hoàng Anh (`2A202603385`)**: Phụ trách chính **Option C** (*Autonomous Agent + Exception Hold*); tham gia chốt Chặng 1-5, xây dựng hộp thoại bảo vệ trùng lịch thi T4 ở Option C và đã hoàn tất phiên kiểm thử `C -> A -> B` với `P03` (Nguyễn Ngọc Quang) tại [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md). *[Thành viên tự bổ sung ghi nhận cá nhân sau Chặng 6]*

---

## 5. Dữ liệu kiểm thử và bài học (Chặng 6)

### 5.1. Hồ sơ 3 phiên kiểm thử độc lập

- **Phiên 1 (`P01`: Nguyễn Minh Quân, Đoàn Anh Hùng dẫn, đã hoàn thành)**: [prototype-feedback-2A202603880.md](./prototype-feedback-2A202603880.md) (Video: [VideoTraiNghiemSanPhamDay19.mp4](https://drive.google.com/file/d/1v03UzQeBFEGEsbYnKfMX2lQsv6nKB_FF/view?usp=sharing))
- **Phiên 2 (`P02`: Đào Hồng Thắng, Nguyễn Quang Hiệp dẫn, đang chờ bổ sung)**: [prototype-feedback-2A202603509.md](./prototype-feedback-2A202603509.md)
- **Phiên 3 (`P03`: Nguyễn Ngọc Quang, Nguyễn Hoàng Anh dẫn, đã hoàn thành)**: [prototype-feedback-2A202603385.md](./prototype-feedback-2A202603385.md)

### 5.2. Tổng hợp toàn đội và đề xuất Next Change (Bản tạm 2/3 phiên `P01` & `P03`)

Xem bảng đối chiếu tại [group-feedback-synthesis.md](./group-feedback-synthesis.md).

- **Quy luật lặp lại**: Cả **2/2 phiên đã hoàn tất (`P01`, `P03`) đều chọn Option C** vì tiện lợi, giảm thao tác tay so với A và B mà đầu ra vẫn đúng; cả 2 phiên đều vướng ở bước soát lỗi thủ công của Option A và lộ quán tính duyệt nhanh (`P03` bấm vội ở B phải dùng `Hoàn tác`; `P01` bỏ qua không rà Việc 2 suy đoán `Code React` ở C).
- **Một Group Next Change đề xuất (chờ đối chiếu `P02` để chốt cuối)**: Giữ kiến trúc phân luồng ngoại lệ của **Option C** (*Tự gửi việc rõ, Tạm giữ rủi ro*), nhưng đưa mọi trường AI suy đoán độ tin cậy trung bình (công cụ chưa nêu trong họp ở Việc 2) ra chip xác nhận 1 chạm nổi bật hoặc chuyển sang *Tạm giữ*, đồng thời giữ chốt chặn trùng lịch T4 và nút `Hoàn tác` nổi bật.
- **Điều vẫn chưa thể chứng minh (Still Unproven)**: Thiếu dữ liệu `P02` (Đào Hồng Thắng); video `P01` có chuyển ghế thao tác giữa chừng ở `03:06`; chưa kiểm chứng hiệu quả AI trên cuộc họp dài 5-10 đầu việc và phản ứng thật trước hộp thoại chặn trùng lịch T4 ở Option C.

---

## 6. AI Support Log (Tóm tắt)

- **Công cụ sử dụng**: Antigravity (AI Coding Assistant) thao tác chính trên máy Đoàn Anh Hùng cùng các commit trực tiếp từ Nguyễn Quang Hiệp và Nguyễn Hoàng Anh.
- **Khâu AI hỗ trợ**: Đối chiếu tài liệu ngày 17, đề xuất 3 cơ chế đối lập, dựng và kiểm thử giao diện tự động (`v1` đến `v16`), triển khai GitHub Pages và trích xuất mốc thời gian thao tác từ video kiểm thử do nhóm tự quay (`VideoTraiNghiemSanPhamDay19.mp4`).
- **Phần nhóm tự quyết và kiểm soát**: Loại bỏ giao diện *AI slop* sang đơn sắc *Achromatic Editorial*, khôi phục lịch tuần 5 cột theo giờ, bỏ đếm ngược ở Option C, bổ sung cảnh báo trùng lịch thi T4 và tự kiểm tra mục tạm giữ (`v16`), giữ nguyên tắc không dùng AI bịa đặt dữ liệu Chặng 6 (giữ trống trung thực cột `P02`).
- Chi tiết xem tại [ai-support-log.md](./ai-support-log.md).
