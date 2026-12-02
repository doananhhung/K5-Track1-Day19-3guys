# AI Support Log — Nhóm 3guys (Lab ngày 19)

Tệp này khai báo minh bạch toàn bộ các khâu nhóm đã sử dụng công cụ AI hỗ trợ trong buổi Lab ngày 19, tách bạch rõ phần AI gợi ý/sinh mã với phần cả 3 thành viên trực tiếp thảo luận, ra quyết định và chỉnh sửa.

> [!IMPORTANT]
> **Cam kết trung thực dữ liệu**: Nhóm **tuyệt đối không** dùng AI để bịa đặt trích dẫn, giả mạo hành vi người dùng thử nghiệm, làm đẹp dữ liệu kiểm thử thô hay viết hộ phần phản tư/đóng góp cá nhân. Mọi dữ kiện ở Chặng 6 đều do từng thành viên trực tiếp quan sát và tự ghi nhận.

## 1. Bảng nhật ký sử dụng AI

| Thời điểm / Chặng | Thành viên thao tác | Công cụ AI | Mục đích sử dụng (phạm vi được phép) | Phần nhóm tự rà soát & chỉnh sửa lại |
| :--- | :--- | :--- | :--- | :--- |
| **Chặng 1 — Khóa giả thuyết** | Đoàn Anh Hùng, Nguyễn Quang Hiệp, Nguyễn Hoàng Anh | Antigravity (AI Coding Assistant) | Đọc lại [repo Lab ngày 17](https://github.com/doananhhung/K5-Track1-Day17-3guys) và 3 bản Practice Notes để phác thảo khung Hypothesis Problem 5 thành tố. | Cả 3 thành viên cùng rà soát lần lượt từng chặng, đối chiếu nguyên văn trích dẫn `P01`/`P02`/`P03` và chốt trọng tâm gom *đặc tả rõ + mốc check giữa kỳ* ngay bước chốt sau họp. |
| **Chặng 2 & 3 — 3 Options & Human–AI Pass** | Đoàn Anh Hùng (A), Nguyễn Quang Hiệp (B), Nguyễn Hoàng Anh (C) | Antigravity + Tra cứu tham khảo Awwwards | Đề xuất 3 cơ chế đối lập trên phổ tự trị tái sử dụng Parking Lot ngày 17, tra cứu mẫu bố cục ứng dụng tối giản trên Awwwards và lập bảng 4 trụ cột Human–AI. | Nhóm tự chốt phân vai Option Owner (Hùng A, Hiệp B, Anh C), kiểm tra điều kiện 70/30 để giữ chung 1 hệ giao diện nền sáng (tránh lệch thẩm mỹ giữa 3 option) và siết quy tắc chống AI slop. |
| **Chặng 4 — Build 3 Micro-prototypes** | Đoàn Anh Hùng (dựng chính với sự góp ý trực tiếp của Nguyễn Quang Hiệp và Nguyễn Hoàng Anh) | Antigravity | Sinh mã HTML/CSS/JS tĩnh cho 3 micro-prototype A/B/C dùng chung 70% bối cảnh, sinh bộ dữ liệu cuộc họp mẫu (*data fixture*) và phản hồi AI giả lập (*canned AI output*), đồng thời hỗ trợ kiểm định giao diện tự động và triển khai GitHub Pages. | **Chỉnh sửa quan trọng do nhóm yêu cầu**: Cắt bỏ toàn bộ các dòng chữ nhỏ mô tả cách dùng tính năng gây rối mắt người dùng; kiểm tra thủ công từng luồng *Edit / Stop / Undo / Fallback / Reset* và cân bằng độ sáng đẹp, dễ đọc giữa cả 3 phương án. |
| **Chặng 5 — Chuẩn bị Test Prompt** | Cả nhóm (3 thành viên) | Antigravity | Soạn và rà soát câu hỏi *Relevant Context Question*, *Outcome Task* và 7 tiêu điểm quan sát để loại bỏ câu hỏi dẫn dắt hoặc làm lộ tính năng. | Cả 3 thành viên đối chiếu với lỗi đặt câu hỏi đóng ở ngày 17, chốt lịch đảo thứ tự luân phiên `A→B→C`, `B→C→A`, `C→A→B` cho `P01`, `P02`, `P03`. |
| **Chặng 6 — Kiểm thử & Tổng hợp** | Từng thành viên tự thực hiện độc lập | **Không dùng AI tạo dữ liệu test** | Không sử dụng AI để sinh hay sửa dữ kiện quan sát từ 3 tester. | Mỗi thành viên tự dẫn test, tự hoàn thiện phiếu `prototype-feedback-MãHọcViên.md` và cả nhóm tự họp 20 phút chốt `group-feedback-synthesis.md`. |
