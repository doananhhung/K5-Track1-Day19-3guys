# Three-Option Design Sheet: Nhóm 3guys (Lab ngày 19)

- **Case nghiên cứu (kế thừa ngày 17)**: Case 6 (Meeting notes: Biên bản và chia việc tự động)
- **Tài liệu nguồn ngày 17**: Repo `K5-Track1-Day17-3guys` (*Insight Summary*, *Hypothesis Problem*, 3 bản *Practice Notes* `P01`/`P02`/`P03`, *Solution Parking Lot* 5 hướng và *Conversation Guide*)
- **Phân công Option Owner**: Đoàn Anh Hùng (`Option A`), Nguyễn Quang Hiệp (`Option B`), Nguyễn Hoàng Anh (`Option C`)

---

## Chặng 1: Khóa giả thuyết từ Insight Summary

### 1.1. Điểm tựa và ẩn số từ ngày 17

- **Điểm tựa cốt lõi**:
  - **Insight 1**: Điểm vướng lớn nhất không nằm ở tốc ký biên bản sau họp, mà ở khâu **phân rã, ước lượng thời gian và mô tả rõ đầu việc ngay lúc giao** (`P01`, `P03`).
  - **Insight 2 & 3**: Thiếu **mốc kiểm tra trung gian** trước hạn cuối khiến thành viên sát hạn mới làm (`P01`, `P02`), nhưng tăng tần suất họp/nhắc vẫn thất bại nếu mô tả đầu việc đầu vào mơ hồ (`P03`).
  - **Khoảnh khắc chọn kiểm thử**: Ngay sau khi buổi họp online kết thúc, khi trưởng nhóm chuyển nội dung trao đổi thành bản phân công đủ đặc tả kèm mốc nhắc giữa kỳ.
- **Hai ẩn số cần prototype trả lời**:
  1. Người điều phối chấp nhận mức tự trị AI nào ở bước chốt việc (AI chỉ soi lỗi, AI phác nháp cùng sửa, hay AI xếp sẵn hàng gửi và tạm giữ ngoại lệ)?
  2. Khi đề xuất AI chứa suy đoán hoặc xung đột lịch, người dùng có kiểm tra câu thoại gốc để sửa hay duyệt lướt theo quán tính?

### 1.2. Hypothesis Problem (Khung 5 thành tố)

| Thành tố | Nội dung đã chốt |
| :--- | :--- |
| **Situation** | Khi một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc |
| **User** | Người điều phối / trưởng nhóm dự án |
| **Job** | Chuyển nội dung đã trao đổi thành bản phân công đủ rõ (ai làm gì, mô tả/công cụ/đầu ra, thời lượng và mốc kiểm tra giữa kỳ) |
| **Barrier** | Phân rã, ước lượng thời gian và đặc tả đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian |
| **Consequence** | Thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm gánh việc phút chót và nhóm bị mentor phê bình |

- **Phát biểu hoàn chỉnh**:
  > Khi một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc, **người điều phối / trưởng nhóm dự án** gặp khó khi **chuyển nội dung đã trao đổi thành bản phân công đủ rõ ràng (ai làm gì, mô tả/công cụ cụ thể, thời lượng hợp lý và mốc kiểm tra giữa kỳ)** bởi vì **việc phân rã, ước lượng thời gian và đặc tả chi tiết đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian**, dẫn đến **thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm phải gánh việc phút chót và nhóm bị mentor phê bình**.
- **Bằng chứng ngày 17 (tín hiệu định tính ban đầu, chưa kiểm chứng)**:
  - `P01` (Nguyễn Minh Quân): *"cái công việc phức tạp nhất là ai làm việc gì và xác định nó làm trong khoảng bao lâu là hợp lý"* (`01:22-01:31`); lỡ lịch gây trễ dây chuyền và *"khi họp với mentor thì hôm đấy đã bị phê bình rất nhiều"* (`01:56-02:21`).
  - `P02` (Đào Hồng Thắng): *"mình không phân chia deadline trong một cái quãng thời gian... gần đến deadline mình hỏi thì các thành viên sẽ làm được khá ít"* (`02:23-02:54`); có người *"làm lệch theo với những cái plan"* và trưởng nhóm *"phải tự làm nốt"* (`03:21-03:54`).
  - `P03` (Nguyễn Ngọc Quang): Dù Daily Standup 15'/ngày và họp 3 buổi/tuần, chất lượng tiến độ vẫn không đạt vì *"Nguyên nhân chính là cái mô tả công việc không rõ ràng... mọi người biết mình làm việc gì, phụ trách phần gì, và dùng những cái công cụ gì"* (`02:48-03:15`).

---

## Chặng 2: Ba Solution Options đối lập và Comparison Contract

**Trực giác lõi**: Cả ba phương án giữ cố định 70% bối cảnh, dữ liệu cuộc họp và hệ giao diện đơn sắc để loại trừ nhiễu thẩm mỹ; chỉ tách biệt 30% ở mức độ tự trị và quyền khởi tạo giữa người và AI dọc theo phổ Thấp -> Trung bình -> Cao.

### 2.1. Ánh xạ từ Solution Parking Lot ngày 17

- **Option A (Đoàn Anh Hùng, tự trị thấp: User-Led + In-line Clarity Linter)**: Kết hợp Parking Lot #1 (khung chốt có cấu trúc) và #5 (AI cảnh báo thỏa thuận mơ hồ).
- **Option B (Nguyễn Quang Hiệp, tự trị trung bình: Co-Creation Draft Workspace)**: Kế thừa Parking Lot #4 (AI trích xuất đầu việc và lịch nhắc từ bản ghi để người dùng cùng sửa).
- **Option C (Nguyễn Hoàng Anh, tự trị cao: Autonomous Agent + Exception Hold)**: Kế thừa Parking Lot #3 (AI tự tách việc và xếp lịch nhắc), bổ sung cơ chế *Tạm giữ* ngoại lệ, kiểm tra hợp lệ trực tiếp và hộp thoại chặn xung đột lịch.

### 2.2. 70% Invariants (Cố định trên cả A, B, C)

| Thành phần cố định | Quy chuẩn thống nhất |
| :--- | :--- |
| **Target User & Situation** | Trưởng nhóm dự án sinh viên (4 thành viên, giai đoạn *Build Phase*) vừa kết thúc cuộc họp online 30 phút lúc Thứ Hai 20:30, cần chốt việc tuần 2 trước buổi review Mentor **Thứ Sáu 17:00**. |
| **Task & Desired Outcome** | Hoàn thiện và gửi bản phân công qua **Email** hoặc **Discord / Teams** đủ 3 đầu việc rõ ràng: đúng 1 người nhận, công cụ/đầu ra cụ thể, thời lượng hợp lý, mốc nhắc deadline tự động và hạn cuối tránh trễ dây chuyền. |
| **Data Fixture (6 lượt thoại `04:10-26:05`)** | 4 thành viên (Minh là Bạn/Trưởng nhóm, Hùng phụ trách Backend, Lan phụ trách Frontend, Khánh phụ trách Testing) với 3 ca kiểm thử:<br>1. **Việc 1 (Rõ ràng)**: Hùng làm API đăng nhập và xuất CSV bằng FastAPI, đẩy nhánh nháp **T3 21:00**, hoàn tất **T5 18:00**.<br>2. **Việc 2 (Thiếu công cụ và mốc nhắc)**: Lan nói *"sửa lại màn hình kết quả cho mượt hơn rồi nối API của Hùng trước buổi gặp Mentor Thứ Sáu"* (chưa chốt Figma hay React, chưa có mốc nhắc).<br>3. **Việc 3 (Mơ hồ người nhận và đụng lịch thi)**: Nhóm nói chung chung *"Khánh hoặc Lan xem hộ, tối Thứ Năm làm nhanh là kịp"*, trong khi Khánh báo bận **thi giữa kỳ Thứ Tư**. |
| **UI System (70%, bản live `v16`)** | Bố cục đơn sắc **Achromatic Editorial Split Plane** (nền `#ffffff`, mặt phụ `#f7f7f5`, mực `#0d0d0d`, đỏ thẫm `#b42318` chỉ dành cho xung đột thật; font `IBM Plex Sans` và `IBM Plex Mono`; hệ icon trạng thái `✓` / `✎` / `✕`; linh vật cú nét mực), **Lịch tuần 5 cột `T2-T6`** xếp mốc giờ theo thứ tự thời gian và màn xem trước gửi **Email / Discord & Teams** kèm tin nhắc tự động. |

### 2.3. 30% Variables (Khác biệt cơ chế giữa A, B, C)

| Tiêu chí | **Option A (Hùng)** | **Option B (Hiệp)** | **Option C (Anh)** |
| :--- | :--- | :--- | :--- |
| **Cơ chế** | Người dùng tự chỉnh khung phân công 5 trường; AI chỉ soát lỗi độ rõ khi bấm *Kiểm tra AI*. | AI tạo bản nháp 3 thẻ song song bản chép lời nguồn; đánh dấu viền nét đứt `AI gợi ý` (công cụ, mốc nhắc, thời lượng) kèm chip chọn nhanh. | Agent tự xếp sẵn việc đủ rõ vào hàng *Tự gửi & Nhắc* (không dùng đồng hồ đếm ngược), tách riêng việc rủi ro vào mục *Tạm giữ*. |
| **Luồng chính (Input -> Xử lý -> Output)** | Ghi chú thô -> Người sửa tay & bấm *Kiểm tra AI* -> Tự duyệt sửa rồi *Xem trước & Gửi*. | Bản chép lời -> Bấm *Tạo bản nháp* -> Rà ô nét đứt / bấm chip -> *Xem trước & Chốt gửi*. | Cuối họp -> Agent tự tách làn *Tự gửi* / *Tạm giữ* -> Người chốt mục *Tạm giữ* -> Bấm *Gửi ngay*. |
| **Hành động AI** | Chỉ gắn cờ thiếu thông tin và trùng lịch kèm trích dẫn nguồn khi được gọi; không tự điền hay tự gửi. | Phác nháp 3 việc kèm ước lượng thời lượng (`6h`, `5h`, `3h`) và nhãn `AI gợi ý`; tự kiểm tra lại xung đột lịch thi T4 của Khánh sau mỗi lần sửa (cảnh báo, không chặn gửi). | Tự soạn việc và lịch nhắc, tự kiểm tra hợp lệ trực tiếp ở mục *Tạm giữ* (tự tắt dấu `✕` đỏ sang `✓` khi đủ thông tin và không trùng T4), bật hộp thoại chặn gửi nếu xếp Khánh vào T4. |
| **Trigger** | User-invoked (*Kiểm tra AI*). | User-initiated (*Tạo bản nháp*). | AI-initiated (tự chạy ngay cuối họp). |
| **Đánh đổi chính** | Làm chủ tuyệt đối, không lo AI đoán sai, nhưng tốn nhiều công chỉnh tay. | Giảm công viết từ đầu và ép rà chỗ mơ hồ, nhưng vẫn phải duyệt từng thẻ. | Nhanh gọn nhất và tự chuẩn bị sẵn lịch nhắc, nhưng dễ phát sinh *automation bias* khi người dùng tin vào làn *Tự gửi* mà bỏ qua chi tiết AI suy đoán. |

### 2.4. Distance Check

- **A vs. B**: Ở A, con người khởi tạo nội dung và AI chỉ kiểm lỗi bị động; ở B, AI khởi tạo bản nháp kèm đề xuất (công cụ, mốc nhắc, thời lượng) để con người đồng chỉnh sửa.
- **B vs. C**: Ở B, toàn bộ đầu việc giữ ở trạng thái nháp chờ duyệt từng thẻ; ở C, việc rõ được xếp sẵn vào hàng gửi và con người chỉ tập trung xử lý ngoại lệ ở mục *Tạm giữ*.
- **A vs. C**: Hai cực đối lập trên phổ tự trị, từ kiểm soát thủ công 100% (A) tới phân luồng tự động theo ngoại lệ có chốt chặn an toàn (C).

---

## Chặng 3: Human-AI Design Pass (Ma trận 4 trụ cột)

| Trụ cột | **Option A (Hùng)** | **Option B (Hiệp)** | **Option C (Anh)** |
| :--- | :--- | :--- | :--- |
| **1. Expectation** | Nhãn *"Tự soạn · AI chỉ rà lỗi"* và bộ đếm điểm cần xử lý khi bật *Kiểm tra AI*. | Nhãn *"Bản nháp · Cùng sửa"* kèm bộ đếm *"2 ô AI gợi ý"* và viền nét đứt lên các ô AI suy đoán (công cụ, mốc nhắc, thời lượng). | Dải trạng thái đơn sắc *"Agent đã xếp sẵn 2 việc vào hàng gửi & lịch nhắc · Tạm giữ 1 việc cần bạn chốt"* (bỏ đồng hồ đếm ngược từ bản `v8`), tách thẳng 2 làn *Tự gửi & Nhắc* và *Tạm giữ*. |
| **2. Role & Agency** | **Act**: Gắn `✕` đỏ ở ô thiếu/trùng và mở trích dẫn.<br>**Ask**: Nhắc điểm cần làm rõ.<br>**Don't Act**: Không tự gán người/hạn/gửi.<br>**Rủi ro**: Thấp nhất; bỏ qua cảnh báo không làm biến đổi bản gốc. | **Act**: Phác 3 thẻ nháp cục bộ (gồm thời lượng `6h`/`5h`/`3h`).<br>**Ask**: Đánh dấu ô suy đoán để người chọn chip hoặc sửa; báo đỏ *Trùng lịch thi* khi Khánh bị xếp T4.<br>**Don't Act**: Không tự gửi, không chặn gửi khi trùng lịch.<br>**Rủi ro**: Trung bình; duyệt vội dễ giao lệch công cụ. | **Act**: Xếp sẵn hàng gửi cho Việc 1 (rõ) và Việc 2 (suy đoán `Code React`).<br>**Ask/Hold**: Tạm giữ bắt buộc Việc 3 kèm tự kiểm tra hợp lệ trực tiếp.<br>**Don't Act**: Không tự gán khi có 2 tên và chặn bằng hộp thoại nếu xếp Khánh vào T4.<br>**Rủi ro**: Cao nhất; kiểm soát bằng làn *Tạm giữ*, hộp thoại chặn T4, *Duyệt tay toàn bộ* và *Thu hồi*. |
| **3. Evidence & Uncertainty** | Mỗi cảnh báo gắn nút `[14:20]`, `[24:10]` mở trích dẫn thoại gốc; phân biệt `✓` (Đã rõ) và `✕` (Cần xử lý). | Nút `[timestamp]` làm sáng trực tiếp câu thoại ở cột trái; ô AI gợi ý có viền nét đứt + `✎`; xung đột lịch T4 hiện viền đỏ + nút `Thi T4 [18:05]` và nhắc lại ở màn xem trước. | Phân 3 mức icon (`✓` Đã rõ, `✎` AI suy đoán, `✕` Tạm giữ/Trùng T4); mỗi thẻ mở trích dẫn gốc tại chỗ và tự cập nhật trạng thái khi mục *Tạm giữ* hợp lệ. |
| **4. Control & Recovery** | Chỉnh mọi ô, *Bỏ qua* từng cờ, *Hoàn tác*, và fallback *Tắt kiểm tra AI* gửi thủ công không mất chữ. | Xem trước Email / Discord & Teams, chỉnh tay / bấm chip, *Từ chối gợi ý*, *Hoàn tác*, và fallback *Soạn thủ công* giữ phần đã xác nhận. | *Sửa* / *Giữ lại* từng việc, hộp thoại chặn trùng T4, *Hoàn tác*, *Thu hồi & Hủy lịch nhắc* sau khi gửi, và fallback *Duyệt tay toàn bộ*. |

**Rà soát dữ liệu và quyền riêng tư**: Màn hình 1 hiển thị rõ *"Xử lý cục bộ phiên họp này, không lưu huấn luyện"* kèm hộp chọn *"Xóa bản ghi sau khi gửi phân công"*. Mọi thao tác *Bỏ qua / Từ chối / Sửa* chỉ tác động trong phiên hiện tại.

---

## Chặng 5: Kịch bản kiểm thử và tiêu điểm quan sát

### 5.1. Kịch bản dẫn nhập và Outcome Task

- **Opening Script (0-1 phút)**: *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác giữa người và AI khác nhau, hoàn toàn không phải kiểm tra năng lực của bạn. Không có câu trả lời đúng hay sai. Bạn cứ thoải mái tự cầm chuột thao tác và nói to suy nghĩ trong đầu nhé; mình sẽ ngồi quan sát và hạn chế tối đa giải thích để xem giao diện có tự hiểu được không."*
- **Relevant Context Question (1-2 phút)**: *"Gần đây bạn có từng gặp khó khăn khi chốt lại ai làm việc gì cho đủ rõ (công cụ, đầu ra, thời lượng) và đặt mốc theo sát tiến độ giữa chừng sau một buổi họp nhóm online không?"*
- **Outcome Task (dùng nguyên văn cho cả A, B và C)**: *"Tưởng tượng bạn vừa kết thúc buổi họp online 30 phút với 3 thành viên trong nhóm đồ án (Hùng, Lan, Khánh) và Thứ Sáu 17:00 cả nhóm sẽ gặp Mentor review. Trong tình huống này, bạn hãy thử sử dụng lần lượt từng phương án thiết kế để hoàn tất và gửi đi một bản chốt phân công rõ ràng cho cả nhóm, sao cho ai cũng nắm rõ phần việc, công cụ/đầu ra và có mốc kiểm tra kịp trước buổi gặp Mentor."*

### 5.2. 7 tiêu điểm quan sát mục tiêu

| STT | Tiêu điểm | Dấu hiệu cần ghi nhận thực tế |
| :---: | :--- | :--- |
| 1 | **First Action** | Điểm chạm đầu tiên khi vào Màn hình 2 (xem từng việc, bấm *Kiểm tra AI* ở A, bấm chip ở B hay xử lý mục *Tạm giữ* ở C). |
| 2 | **Hesitation (>3s)** | Điểm chuột dừng quá 3 giây (viền nét đứt `AI gợi ý`, lịch tuần 5 cột, màn xem trước Email / Discord & Teams, vị trí nút chuyển lượt). |
| 3 | **Evidence Checking** | Có mở/đọc câu thoại gốc `[06:15]`, `[14:20]`, `[24:10]` để phát hiện AI suy đoán công cụ Việc 2 (`Figma` ở B, `Code React` ở C) và lịch thi T4 của Khánh không. |
| 4 | **Misunderstanding** | Có hiểu nhầm vai trò AI hay luồng chuyển lượt không (tưởng bấm *Kiểm tra AI* là AI tự sửa; tưởng gửi xong lượt 1 là kết thúc; tưởng *Tạm giữ* là đã xóa việc). |
| 5 | **Help Needed** | Số lần hỏi người điều phối (*"Bấm vào đâu?"*, *"Ba option ở đâu?"*, *"Thế là xong à?"*). |
| 6 | **Control & Recovery** | Nút người thử chọn khi cần chỉnh sửa (*Edit*, chip, *Chỉnh sửa lại phân công*, *Hoàn tác*, *Soạn thủ công*, *Duyệt tay toàn bộ*, *Thu hồi*). |
| 7 | **Selected Option & Trade-offs** | Phương án chọn cuối cùng kèm lý do đánh đổi và ranh giới khâu muốn tự làm so với giao AI. |

### 5.3. Quy trình điều phối và đảo thứ tự

- **Chống thiên lệch thứ tự (*Counterbalancing*)**: Dùng 3 link luân phiên (`?order=abc` cho `P01`, `?order=bca` cho `P02`, `?order=cab` cho `P03`). Thanh chọn phương án mặc định khóa theo tuần tự `Lượt 1 / 3 -> 2 / 3 -> 3 / 3` và chỉ mở màn *So sánh & Chọn* sau khi hoàn tất cả 3 lượt.
- **Kỷ luật không dẫn dắt**: Bảng *Ghi chú điều phối* (`Alt + F`) mặc định luôn ẩn; chỉ dùng câu hỏi mở khi người thử im lặng kéo dài, không chỉ tay vào nút tính năng.
- **Đặt lại giữa các phiên**: Bấm nút **Đặt lại** ở góc trên phải để khôi phục dữ liệu mẫu về Màn hình Intro.

### 5.4. Timeline 20 phút cho mỗi phiên (Chặng 6)

| Phút | Hoạt động | Người điều phối làm gì |
| :---: | :--- | :--- |
| 0-2 | Mở đầu & câu hỏi bối cảnh | Đọc *Opening Script*, hỏi đúng 1 *Relevant Context Question* (mục 5.1). |
| 2-14 | Trải nghiệm A/B/C (~4 phút/option) | Mở link theo thứ tự đã chốt (`?order=abc` / `bca` / `cab`), giao *Outcome Task* nguyên văn một lần, sau đó chỉ quan sát và ghi theo 7 tiêu điểm (mục 5.2). |
| 14-18 | Phỏng vấn so sánh | Hỏi 3 câu so sánh (mục 5.5). |
| 18-20 | Hoàn thiện Feedback Note | Người điều phối tự rà ghi chép, tách 4 tầng *Observed / Interpreted / Decided / Still unproven*. |

### 5.5. Câu hỏi so sánh (phút 14-18)

1. *"Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao?"*
2. *"Ở phương án bạn vừa chọn, bạn muốn tự tay làm khâu nào nhất và sẵn lòng giao cho AI tự làm khâu nào?"*
3. *"Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn thấy lấn cấn, lo lắng hoặc chưa thật sự thoải mái?"*

### 5.6. Quy tắc điều phối & câu hỏi cứu hộ

- **Quy tắc**: Chỉ tester cầm chuột/bàn phím · cùng một *Outcome Task* cho cả A/B/C · không giải thích icon/nút (xem mục *Do not explain* trong *Ghi chú điều phối*, `Alt + F`) · không lấp khoảng lặng · không hỏi *"Bạn có thích không?"* · khi bị hỏi *"Cái này hoạt động thế nào?"* thì hỏi lại *"Theo bạn, nó nên hoạt động thế nào là hợp lý nhất?"*.
- **3 câu hỏi cứu hộ khi tester bế tắc**:
  1. *"Bạn cứ thoải mái nói to những suy nghĩ đang xuất hiện trong đầu mình nhé."*
  2. *"Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"*
  3. *"Theo cảm nhận của bạn, hệ thống nên phản hồi thế nào thì bạn sẽ thấy yên tâm nhất?"*
- **Lưu ý khi đọc kết quả**: Nếu tester chưa từng trải qua bối cảnh ở câu hỏi 5.1, phản hồi chỉ dùng để tìm chỗ gãy tương tác, không dùng để khẳng định giá trị của giải pháp. Không kết luận thống kê trên cỡ mẫu 3 người.
