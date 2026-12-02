# Three-Option Design Sheet — Nhóm 3guys (Lab ngày 19)

- **Case nghiên cứu (kế thừa ngày 17)**: Case 6 — *Meeting notes: Biên bản và chia việc tự động*
- **Tài liệu nguồn ngày 17**: Repo `K5-Track1-Day17-3guys` (*Insight Summary*, *Hypothesis Problem*, 3 bản *Practice Notes* `P01`/`P02`/`P03`, *Solution Parking Lot* 5 hướng và *Conversation Guide*)
- **Phân công Option Owner**: Đoàn Anh Hùng (`Option A`) · Nguyễn Quang Hiệp (`Option B`) · Nguyễn Hoàng Anh (`Option C`)

---

## Chặng 1 — Khoá giả thuyết từ Insight Summary

### 1.1. Điểm tựa & Ẩn số từ Insight Summary ngày 17

- **Insight làm điểm tựa**:
  - **Insight 1**: Điểm vướng lớn nhất không phải viết biên bản sau họp, mà là **phân rã, ước lượng thời gian và mô tả rõ đầu việc ngay từ lúc giao** (`P01`, `P03`).
  - **Insight 2 & 3**: Thiếu **mốc kiểm tra trung gian** trước deadline cuối khiến thành viên sát hạn mới làm (`P01`, `P02`), nhưng tăng tần suất họp/nhắc vẫn thất bại nếu mô tả đầu việc đầu vào mơ hồ (`P03`).
  - Điểm tương tác then chốt nhóm chọn kiểm thử là khoảnh khắc **ngay sau buổi họp nhóm online**: chuyển trao đổi trong họp thành **bản phân công rõ đặc tả + có sẵn mốc kiểm tra giữa kỳ**.
- **Ẩn số cần buổi thử prototype trả lời**:
  1. Ở bước chốt phân công sau họp, người điều phối chấp nhận mức độ tự trị AI nào (tự làm có AI soi lỗi vs. AI phác nháp cùng sửa vs. AI tự soạn & xếp hàng gửi kèm tạm giữ ngoại lệ)?
  2. Khi AI đưa ra đề xuất có chứa suy đoán hoặc xung đột lịch, người điều phối có kiểm tra minh chứng câu thoại gốc để sửa hay sẽ duyệt lướt qua?

### 1.2. Hypothesis Problem (Khung 5 thành tố)

| Thành tố | Nội dung đã chốt |
| :--- | :--- |
| **Situation** | Khi một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc |
| **User** | người điều phối / trưởng nhóm dự án |
| **Job** | chuyển nội dung đã trao đổi thành bản phân công đủ rõ ràng (*ai làm gì, mô tả/công cụ/đầu ra, thời lượng và mốc kiểm tra giữa kỳ*) |
| **Barrier** | việc phân rã, ước lượng thời gian và đặc tả chi tiết đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian |
| **Consequence** | thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm phải gánh việc phút chót và nhóm bị mentor phê bình |

- **Phát biểu hoàn chỉnh**:
  > Khi một buổi họp nhóm online có phát sinh đầu việc vừa kết thúc, **người điều phối / trưởng nhóm dự án** gặp khó khi **chuyển nội dung đã trao đổi thành bản phân công đủ rõ ràng (ai làm gì, mô tả/công cụ cụ thể, thời lượng hợp lý và mốc kiểm tra giữa kỳ)** bởi vì **việc phân rã, ước lượng thời gian và đặc tả chi tiết đầu việc ngay lúc giao thường mơ hồ, kèm thói quen chỉ chốt một deadline cuối thiếu mốc theo dõi trung gian**, dẫn đến **thành viên làm lệch yêu cầu hoặc sát hạn mới làm gây trễ dây chuyền, buộc trưởng nhóm phải gánh việc phút chót và nhóm bị mentor phê bình**.
- **Bằng chứng từ Insight Summary ngày 17**:
  - `P01` (Nguyễn Minh Quân): *"cái công việc phức tạp nhất là ai làm việc gì và xác định nó làm trong khoảng bao lâu là hợp lý"* (`01:22–01:31`); lỡ lịch gây trễ dây chuyền và *"khi họp với mentor thì hôm đấy đã bị phê bình rất nhiều"* (`01:56–02:21`).
  - `P02` (Đào Hồng Thắng): *"mình không phân chia deadline trong một cái quãng thời gian... gần đến deadline mình hỏi thì các thành viên sẽ làm được khá ít"* (`02:23–02:54`); có người *"làm lệch theo với những cái plan"* và nhóm trưởng *"phải tự làm nốt"* (`03:21–03:54`).
  - `P03` (Nguyễn Ngọc Quang): Dù Daily Standup 15'/ngày + họp 3 buổi/tuần, chất lượng tiến độ vẫn không đạt vì *"Nguyên nhân chính là cái mô tả công việc không rõ ràng... mọi người biết mình làm việc gì, phụ trách phần gì, và dùng những cái công cụ gì"* (`02:48–03:15`).
- **Ẩn số then chốt chưa được chứng minh**:
  - Dữ liệu ngày 17 mới là tín hiệu định tính từ 3 trưởng nhóm (*not validated*). Chưa có bằng chứng thực nghiệm về việc hỗ trợ làm rõ đặc tả + mốc kiểm tra giữa kỳ ngay sau họp với mức độ tự trị AI nào sẽ giúp trưởng nhóm kiểm soát tốt mà không tốn quá nhiều công thao tác hay lo gửi sai cho nhóm.

---

## Chặng 2 — Ba Solution Options Đối Lập & Comparison Contract

### 2.1. Tái sử dụng Solution Parking Lot ngày 17

- **Option A — Đoàn Anh Hùng** (*Tự trị thấp: User-Led + In-line Clarity Linter*): Kế thừa **Parking Lot #1** (khung chốt có cấu trúc) + **#5** (AI cảnh báo thỏa thuận mơ hồ).
- **Option B — Nguyễn Quang Hiệp** (*Tự trị trung bình: Co-Creation Draft Workspace*): Kế thừa **Parking Lot #4** (AI trích xuất đầu việc & lịch nhắc từ bản ghi/note sẵn có để cùng chỉnh sửa).
- **Option C — Nguyễn Hoàng Anh** (*Tự trị cao: Autonomous Agent + Exception Hold*): Kế thừa **Parking Lot #3** (*solution directive* gốc: AI tự động tóm tắt, tách việc, xếp lịch nhắc gửi nhóm chat, bổ sung chốt chặn tạm giữ ngoại lệ và nút dừng/thu hồi).

### 2.2. 🔒 70% Invariants (Bắt buộc giữ nguyên ở cả A / B / C)

| Thành phần giữ nguyên | Quy chuẩn thống nhất chung cho A / B / C |
| :--- | :--- |
| **Target User** | Trưởng nhóm / người điều phối dự án nhóm sinh viên (4 thành viên) giai đoạn *Build Phase*. |
| **Situation** | Buổi họp online kéo dài 30 phút vừa kết thúc lúc Thứ Hai 20:30; nhóm cần chốt phân công tuần 2 trước buổi review Mentor vào **Thứ Sáu 17:00**. |
| **Task** | Hoàn thiện và gửi đi bản chốt phân công rõ ràng cho cả nhóm trước khi rời màn hình. |
| **Desired Outcome** | Bản phân công gửi vào nhóm chat có đủ 3 đầu việc rõ ràng: đúng 1 người phụ trách, mô tả + công cụ/đầu ra cụ thể, ước lượng thời lượng hợp lý, mốc kiểm tra giữa kỳ và deadline không gây trễ dây chuyền. |
| **Content / Data Fixture** | Dùng chung 1 trích đoạn bản chép lời 6 lượt thoại (`[04:10]`–`[26:05]`) của 4 thành viên *(Minh — Bạn/Trưởng nhóm; Hùng — Backend; Lan — Frontend; Khánh — Testing)* gồm:<br>1. **Việc 1 (Rõ ràng)**: Hùng làm API đăng nhập & xuất CSV trên FastAPI, đẩy nhánh nháp kiểm tra **Thứ Ba 21:00**, hoàn tất **Thứ Năm 18:00**.<br>2. **Việc 2 (Thiếu công cụ/đầu ra & thiếu mốc giữa kỳ)**: Lan nói sẽ *"sửa lại màn hình kết quả cho mượt hơn rồi nối API của Hùng trước buổi gặp Mentor Thứ Sáu"* (chưa nêu Figma hay code thẳng React, chưa có mốc giữa kỳ).<br>3. **Việc 3 (Mơ hồ người nhận + xung đột lịch thi)**: Nhóm chốt chung chung *"bộ test dữ liệu mẫu chắc Khánh hoặc Lan xem hộ, tối Thứ Năm làm nhanh là kịp"*, trong khi Khánh báo trước **Thứ Tư thi giữa kỳ**. |
| **UI System (70%)** | Dùng chung hệ giao diện nền sáng *Framed Sheet* (`#f4f7f8` khung ngoài, `#ffffff` mặt giấy viền `1px`, font `IBM Plex Sans` + `IBM Plex Mono`, 1 màu nhấn `#1b6c80`, màu cảnh báo vàng/đỏ chỉ dùng cho tín hiệu thật), thanh trục thời gian tuần `T2 → T6 17:00` và tối giản tối đa chữ mô tả thừa. |

### 2.3. 🔀 30% Variables (Khác biệt cơ chế giữa A / B / C)

| Tiêu chí phân kỳ | **Option A — Hùng** *(User-Led + In-line Linter)* | **Option B — Hiệp** *(Co-Creation Draft Workspace)* | **Option C — Anh** *(Autonomous Agent + Exception Hold)* |
| :--- | :--- | :--- | :--- |
| **Solution Mechanism** | Trưởng nhóm tự chỉnh/điền khung phân công từ ghi chú thô sau họp; AI chỉ đóng vai bộ soát lỗi độ rõ tại chỗ khi được gọi. | AI đọc bản chép lời theo lệnh và sinh bản nháp 3 thẻ việc trên không gian 2 cột song song cùng lời họp, đánh dấu vàng ô AI suy đoán để người dùng chọn/sửa trực tiếp. | Agent tự động chạy ngay cuối họp, xếp hàng tự gửi & đặt lịch nhắc giữa kỳ cho các việc rõ, và chủ động tạm giữ (*Hold*) việc mơ hồ/đụng lịch chờ trưởng nhóm chốt. |
| **User Action** | Tự rà sửa các ô phân công, chủ động bấm *Kiểm tra độ rõ*, xem cảnh báo/trích dẫn, tự quyết định sửa hoặc bỏ qua rồi bấm gửi. | Bấm *Tạo bản nháp*, đối chiếu thẻ nháp với lời họp bên trái, chọn chip hoặc gõ sửa ô AI suy đoán, bấm *Xem trước & Chốt gửi* rồi tự bấm *Gửi vào nhóm chat*. | Giám sát hàng chờ tự gửi (có thể bấm *Tạm dừng* / *Sửa nhanh* / *Thu hồi*), và quyết định riêng cho mục đang bị *Tạm giữ*. |
| **AI Action** | Chỉ rà soát thiếu thông tin & xung đột lịch khi người dùng bấm kiểm tra, trích dẫn câu thoại gốc; không tự viết hay tự gán việc. | Phác thảo bản nháp 3 việc, đề xuất công cụ/mốc giữa kỳ kèm nhãn độ tin cậy & trích dẫn timestamp; mỗi lần người dùng sửa thì kiểm tra lại xung đột lịch thi của Khánh (T4) và cảnh báo; không tự sửa, không tự gửi. | Tự kích hoạt cuối họp, tự soạn biên bản + việc + lịch nhắc, chạy đếm ngược tự gửi việc rõ/trung bình và chặn giữ việc rủi ro cao. |
| **Trigger** | Người dùng bấm *Kiểm tra độ rõ* (User-invoked). | Người dùng bấm *Tạo bản nháp* (User-initiated). | AI tự kích hoạt ngay khi họp kết thúc (AI-initiated). |
| **Primary Trade-off** | Quyền làm chủ tối đa, không lo AI suy diễn sai ↔ Tốn công tự tách và điền tay nhiều bước hơn. | Tiết kiệm công viết từ đầu, buộc rà kỹ chỗ mập mờ ↔ Vẫn mất công đọc duyệt từng thẻ trước khi gửi. | Nhanh nhất, tự lo luôn lịch nhắc giữa kỳ ↔ Rủi ro gửi sai kỳ vọng vào nhóm chat nếu không kịp dừng/kiểm tra. |

### 2.4. Distance Check

- **Option A khác Option B ở chỗ**: Ở **A**, con người giữ toàn quyền khởi tạo nội dung phân công và AI chỉ soát lỗi bị động khi được gọi; còn ở **B**, AI khởi tạo sẵn bản nháp phân công kèm đề xuất để con người cộng tác chỉnh sửa trước khi phát hành.
- **Option B khác Option C ở chỗ**: Ở **B**, AI chỉ chạy khi được kích hoạt và toàn bộ đầu việc khóa ở trạng thái nháp chờ con người duyệt gửi; còn ở **C**, AI tự kích hoạt cuối họp, xếp hàng tự gửi & lên lịch nhắc cho việc rõ và chỉ tạm giữ các ngoại lệ rủi ro.
- **Option A khác Option C ở chỗ**: **A** nằm ở cực tự trị thấp nhất (con người tự viết, tự quyết 100%), trong khi **C** nằm ở cực tự trị cao nhất (Agent chủ động soạn và chuẩn bị gửi mặc định, con người giám sát ngoại lệ và can thiệp bằng phanh dừng/thu hồi).

---

## Chặng 3 — Human–AI Design Pass (Ma trận 4 Trụ cột)

| Trụ cột thiết kế | **Option A — Hùng** | **Option B — Hiệp** | **Option C — Anh** |
| :--- | :--- | :--- | :--- |
| **1. Expectation** *(Thiết lập kỳ vọng)* | Nhãn gọn cạnh thanh công cụ: *"AI chỉ rà lỗi — không tự sửa"* cùng trạng thái bảng người dùng tự soạn. | Nhãn trạng thái *"Bản nháp · Chưa gửi · N ô AI suy đoán"* và đánh dấu vàng trực tiếp lên ô *"AI đề xuất · Chưa nêu công cụ trong họp"*. | Thanh trạng thái rõ *"Tự gửi sau 00:55"* kèm nút *Tạm dừng*, tách thẳng 2 nhóm *Tự gửi (2)* và *Tạm giữ (1)*. |
| **2. Role & Agency** *(Act / Ask / Don’t Act & Cost of Failure)* | **Act**: Gắn cờ thiếu & cuộn tới lời họp.<br>**Ask**: Gợi ý điểm cần làm rõ.<br>**Don’t Act**: Không tự gán người/hạn/gửi.<br>*Rủi ro*: Thấp nhất — bỏ qua cờ không làm sai bản gốc. | **Act**: Phác 3 thẻ nháp cục bộ.<br>**Ask**: Đánh dấu ô suy đoán (công cụ của Lan, người nhận Việc 3) để người sửa/chọn; cảnh báo *Trùng lịch thi* khi Khánh bị xếp mốc T4.<br>**Don’t Act**: Không tự gửi hay đặt nhắc, không tự đổi người khi trùng lịch (chỉ cảnh báo, không chặn gửi).<br>*Rủi ro*: Trung bình — duyệt ẩu sẽ giao lệch công cụ. | **Act**: Xếp hàng tự gửi & đặt nhắc cho Việc 1 (rõ) và Việc 2 (suy đoán React).<br>**Ask/Hold**: Tạm giữ bắt buộc Việc 3.<br>**Don’t Act**: Không tự gán khi có 2 tên hoặc đụng lịch thi.<br>*Rủi ro*: Cao nhất — cân bằng bằng đếm ngược, *Tạm dừng* và *Thu hồi*. |
| **3. Evidence & Uncertainty** *(Minh chứng & bất định)* | Mỗi cờ gắn timestamp `[14:20]`, `[24:10]` bấm mở thẳng câu thoại gốc; 2 mức *Thiếu thông tin* (vàng) và *Trùng lịch* (đỏ). | Badge `[timestamp]` trên mỗi thẻ bấm vào tự sáng câu thoại nguồn ở cột trái; ô AI suy đoán có viền vàng + nhãn tường minh; xung đột lịch thi (tính lại mỗi lần sửa) hiện viền đỏ *Trùng lịch thi* + nút `Thi T4 [18:05]` và được nhắc lại ở màn xem trước. | Badge 3 mức (*Đã rõ* · *AI suy đoán* · *Tạm giữ*), mỗi thẻ mở được trích dẫn thoại gốc tại chỗ và nêu lý do giữ lại. |
| **4. Control & Recovery** *(Kiểm soát & phục hồi)* | **Edit** mọi ô · **Bỏ qua** từng cờ · **Undo** bước vừa sửa · **Fallback**: tắt kiểm tra AI và gửi thủ công không mất chữ. | **Preview** trước khi gửi · **Edit** / **Chip chọn nhanh** · **Từ chối gợi ý** · **Undo** · **Fallback**: *Soạn thủ công* giữ phần người đã sửa. | **Tạm dừng (Stop)** 1 chạm · **Sửa nhanh** ngay trên hàng chờ · **Thu hồi (Undo)** sau khi gửi · **Fallback**: *Chuyển duyệt tay toàn bộ*. |

### Rà soát Dữ liệu & Quyền riêng tư

- Hiển thị rõ trên Màn hình 1: *"Xử lý cục bộ phiên họp này — không lưu huấn luyện"* kèm hộp chọn *"Xóa bản ghi sau khi gửi phân công"*.
- Mọi thao tác *Bỏ qua / Từ chối / Sửa* chỉ tác động trực tiếp vào phiên chốt hiện tại, không tự thay đổi quy tắc tự động cho buổi họp sau.

---

## Chặng 5 — Kịch bản Kiểm thử & Tiêu điểm Quan sát

### 5.1. Kịch bản Dẫn nhập & Outcome Task

- **Opening Script (0–1')**: *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải kiểm tra năng lực của bạn. Không có câu trả lời đúng hay sai. Bạn cứ thoải mái tự cầm chuột thao tác và nói to suy nghĩ trong đầu nhé; mình sẽ ngồi quan sát và hạn chế tối đa giải thích để xem giao diện có tự hiểu được không."*
- **Relevant Context Question (1–2')**: *"Gần đây bạn có từng gặp khó khăn khi chốt lại ai làm việc gì cho đủ rõ (công cụ, đầu ra, thời lượng) và đặt mốc theo sát tiến độ giữa chừng sau một buổi họp nhóm online không?"*
- **Outcome Task (dùng nguyên văn cho cả A, B và C)**: *"Tưởng tượng bạn vừa kết thúc buổi họp online 30 phút với 3 thành viên trong nhóm đồ án (Hùng, Lan, Khánh) và Thứ Sáu 17:00 cả nhóm sẽ gặp Mentor review. Trong tình huống này, bạn hãy thử sử dụng lần lượt từng phương án thiết kế để hoàn tất và gửi đi một bản chốt phân công rõ ràng cho cả nhóm, sao cho ai cũng nắm rõ phần việc, công cụ/đầu ra và có mốc kiểm tra kịp trước buổi gặp Mentor."*

### 5.2. 7 Tiêu điểm Quan sát Mục tiêu

1. **First Action**: Điểm chạm đầu tiên khi vào Màn hình 2 (đọc lời họp, sửa thẻ, bấm *Kiểm tra độ rõ* ở A hay bấm *Tạm dừng* ở C).
2. **Hesitation (>3s)**: Điểm chuột dừng hoặc chần chừ >3 giây (nhãn suy đoán, chip chọn nhanh, đếm ngược, trục thời gian).
3. **Evidence Read / Ignored**: Có bấm mở/đọc câu thoại gốc `[06:15]`, `[14:20]`, `[24:10]` để phát hiện AI suy đoán công cụ Việc 2 và lịch thi Thứ Tư của Khánh không.
4. **Misunderstanding**: Có hiểu nhầm vai trò AI không (vd. tưởng bấm *Kiểm tra* ở A là AI tự sửa; tưởng *Tạm giữ* ở C là đã xóa việc).
5. **Help Needed**: Số lần quay sang hỏi người điều phối (*"Bấm vào đâu?"*, *"Gửi thật chưa?"*).
6. **Correction / Recovery**: Cách khắc phục khi thấy điểm chưa ưng ý (*Edit*, chip, *Tạm dừng*, *Thu hồi*, *Undo*, *Soạn thủ công*).
7. **Selected Option & Trade-offs**: Phương án chọn kèm lý do đánh đổi chấp nhận và ranh giới khâu muốn tự làm vs. giao cho AI.
