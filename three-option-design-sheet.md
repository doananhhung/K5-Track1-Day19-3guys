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
| **Desired Outcome** | Bản phân công gửi qua **Email** hoặc **Discord / Teams** có đủ 3 đầu việc rõ ràng: đúng 1 người phụ trách, mô tả + công cụ/đầu ra cụ thể, ước lượng thời lượng hợp lý, mốc nhắc deadline tự động và hạn cuối không gây trễ dây chuyền. |
| **Content / Data Fixture** | Dùng chung 1 trích đoạn bản chép lời 6 lượt thoại (`[04:10]`–`[26:05]`) của 4 thành viên *(Minh — Bạn/Trưởng nhóm; Hùng — Backend; Lan — Frontend; Khánh — Testing)* gồm:<br>1. **Việc 1 (Rõ ràng)**: Hùng làm API đăng nhập & xuất CSV trên FastAPI, đẩy nhánh nháp kiểm tra **Thứ Ba 21:00**, hoàn tất **Thứ Năm 18:00**.<br>2. **Việc 2 (Thiếu công cụ/đầu ra & thiếu mốc nhắc)**: Lan nói sẽ *"sửa lại màn hình kết quả cho mượt hơn rồi nối API của Hùng trước buổi gặp Mentor Thứ Sáu"* (chưa nêu Figma hay code thẳng React, chưa có mốc nhắc giữa kỳ).<br>3. **Việc 3 (Mơ hồ người nhận + xung đột lịch thi)**: Nhóm chốt chung chung *"bộ test dữ liệu mẫu chắc Khánh hoặc Lan xem hộ, tối Thứ Năm làm nhanh là kịp"*, trong khi Khánh báo trước **Thứ Tư thi giữa kỳ**. |
| **UI System (70%)** | Dùng chung hệ giao diện nền sáng tối giản **Achromatic Editorial Split Plane** (bản live `v16`: nền trắng `#ffffff`, mặt phụ `#f7f7f5`, mực `#0d0d0d`, đỏ thẫm `#b42318` chỉ dùng cho cảnh báo/xung đột thật, font `IBM Plex Sans` + `IBM Plex Mono`, hệ icon trạng thái `✓` / `✎` / `✕` thay thế nhãn màu thừa, linh vật cú nét mực), **Lịch tuần 5 cột `T2–T6`** sắp xếp mốc giờ theo thứ tự thời gian và màn xem trước gửi **Email / Discord & Teams** kèm tin nhắn nhắc deadline tự động. |

### 2.3. 🔀 30% Variables (Khác biệt cơ chế giữa A / B / C)

| Tiêu chí phân kỳ | **Option A — Hùng** *(User-Led + In-line Linter)* | **Option B — Hiệp** *(Co-Creation Draft Workspace)* | **Option C — Anh** *(Autonomous Agent + Exception Hold)* |
| :--- | :--- | :--- | :--- |
| **Solution Mechanism** | Trưởng nhóm tự chỉnh/điền khung phân công 5 trường từ ghi chú thô sau họp; AI chỉ đóng vai bộ soát lỗi độ rõ tại chỗ khi bấm *Kiểm tra AI*. | AI đọc bản chép lời theo lệnh và sinh bản nháp 3 thẻ việc trên không gian 2 cột song song cùng bản chép lời nguồn, đánh dấu viền nét đứt (`AI gợi ý`) cho các trường AI tự ước lượng/suy đoán (công cụ, mốc nhắc, thời lượng) để người dùng chọn chip hoặc sửa trực tiếp. | Agent tự động chạy ngay cuối họp, xếp sẵn các việc đủ rõ vào hàng *Tự gửi & Nhắc* (không dùng đồng hồ đếm ngược gây áp lực), tách riêng việc mơ hồ/đụng lịch vào mục *Tạm giữ* có tự kiểm tra trực tiếp và hộp thoại chặn gửi nếu xếp trùng lịch thi T4. |
| **User Action** | Tự rà sửa 5 trường phân công, chủ động bấm *Kiểm tra AI*, xem cảnh báo/trích dẫn, tự quyết định sửa hoặc bỏ qua rồi bấm *Xem trước & Gửi*. | Bấm *Tạo bản nháp*, đối chiếu thẻ nháp với lời họp nguồn bên trái, chọn chip nhanh hoặc gõ sửa ô AI gợi ý, bấm *Xem trước & Chốt gửi* rồi tự xác nhận gửi Email / Discord & Teams. | Rà soát danh sách *Tự gửi & Nhắc* (có thể bấm *Sửa* / *Giữ lại*), hoàn thiện trực tiếp 5 trường ở mục *Tạm giữ* rồi bấm *Duyệt vào hàng gửi* và *Gửi ngay* (hoặc *Duyệt tay toàn bộ* / *Thu hồi*). |
| **AI Action** | Chỉ rà soát thiếu thông tin & xung đột lịch khi người dùng bấm *Kiểm tra AI*, trích dẫn câu thoại gốc; không tự viết hay tự gán việc. | Phác thảo bản nháp 3 việc, đề xuất công cụ/mốc nhắc/thời lượng (`6h`, `5h`, `3h`) kèm nhãn `AI gợi ý` & trích dẫn timestamp; mỗi lần người dùng sửa thì kiểm tra lại xung đột lịch thi T4 của Khánh và cảnh báo (không chặn gửi); không tự gửi. | Tự kích hoạt cuối họp, tự soạn biên bản + việc + lịch nhắc, xếp sẵn hàng gửi cho việc rõ/trung bình, tự kiểm tra hợp lệ trực tiếp ở mục *Tạm giữ* (tự tắt dấu `✕` đỏ sang `✓` khi điền đủ và không trùng lịch T4), và bật hộp thoại cảnh báo chặn gửi nếu cố xếp Khánh vào T4. |
| **Trigger** | Người dùng bấm *Kiểm tra AI* (User-invoked). | Người dùng bấm *Tạo bản nháp* (User-initiated). | AI tự kích hoạt ngay khi họp kết thúc (AI-initiated). |
| **Primary Trade-off** | Quyền làm chủ tối đa, không lo AI suy diễn sai ↔ Tốn công tự tách và điền tay nhiều bước hơn. | Tiết kiệm công viết từ đầu, buộc rà kỹ chỗ mập mờ ↔ Vẫn mất công đọc duyệt từng thẻ trước khi gửi. | Nhanh gọn nhất, tự chuẩn bị sẵn hàng gửi & lịch nhắc ↔ Rủi ro người dùng tin vào nhóm *Tự gửi* mà bỏ qua chi tiết AI suy đoán (automation bias). |

### 2.4. Distance Check

- **Option A khác Option B ở chỗ**: Ở **A**, con người giữ toàn quyền khởi tạo nội dung phân công và AI chỉ soát lỗi bị động khi được gọi; còn ở **B**, AI khởi tạo sẵn bản nháp phân công kèm đề xuất (công cụ, mốc nhắc, thời lượng) để con người cộng tác chỉnh sửa trước khi phát hành.
- **Option B khác Option C ở chỗ**: Ở **B**, AI chỉ chạy khi được kích hoạt và toàn bộ đầu việc khóa ở trạng thái nháp chờ con người duyệt sửa từng thẻ; còn ở **C**, AI tự kích hoạt cuối họp, xếp sẵn hàng gửi & lịch nhắc cho việc rõ và chỉ tách riêng ngoại lệ rủi ro vào mục *Tạm giữ*.
- **Option A khác Option C ở chỗ**: **A** nằm ở cực tự trị thấp nhất (con người tự viết, tự quyết 100%), trong khi **C** nằm ở cực tự trị cao nhất (Agent chủ động soạn sẵn hàng gửi trọn gói, con người tập trung duyệt ngoại lệ và can thiệp bằng chốt chặn trùng lịch / duyệt tay / thu hồi).

---

## Chặng 3 — Human–AI Design Pass (Ma trận 4 Trụ cột)

| Trụ cột thiết kế | **Option A — Hùng** | **Option B — Hiệp** | **Option C — Anh** |
| :--- | :--- | :--- | :--- |
| **1. Expectation** *(Thiết lập kỳ vọng)* | Nhãn gọn dưới tiêu đề: *"Tự soạn · AI chỉ rà lỗi"* kèm bộ đếm lỗi cần xử lý khi bật *Kiểm tra AI*. | Nhãn trạng thái *"Bản nháp · Cùng sửa"* kèm bộ đếm *"2 ô AI gợi ý"* và viền nét đứt trực tiếp lên ô `AI đề xuất` / `AI gợi ý` (công cụ, mốc nhắc, thời lượng). | Dải thông báo đơn sắc *"Agent đã xếp sẵn 2 việc vào hàng gửi & lịch nhắc · Tạm giữ 1 việc cần bạn chốt"* (bỏ đồng hồ đếm ngược từ bản `v8`), tách thẳng 2 nhóm *Tự gửi & Nhắc* và *Tạm giữ*. |
| **2. Role & Agency** *(Act / Ask / Don’t Act & Cost of Failure)* | **Act**: Gắn cờ `✕` đỏ ở ô thiếu/trùng và mở trích dẫn lời họp.<br>**Ask**: Gợi ý điểm cần làm rõ.<br>**Don’t Act**: Không tự gán người/hạn/gửi.<br>*Rủi ro*: Thấp nhất — bỏ qua cờ không làm sai bản gốc. | **Act**: Phác 3 thẻ nháp cục bộ (gồm ước lượng thời lượng `6h`/`5h`/`3h`).<br>**Ask**: Đánh dấu viền nét đứt ô suy đoán để người sửa/chọn chip; cảnh báo đỏ *Trùng lịch thi* khi Khánh bị xếp mốc T4.<br>**Don’t Act**: Không tự gửi hay đặt nhắc, không tự đổi người khi trùng lịch (cảnh báo nhưng không chặn gửi).<br>*Rủi ro*: Trung bình — duyệt ẩu sẽ giao lệch công cụ. | **Act**: Xếp sẵn hàng gửi & lịch nhắc cho Việc 1 (rõ) và Việc 2 (suy đoán `Code React`).<br>**Ask/Hold**: Tạm giữ bắt buộc Việc 3 kèm kiểm tra hợp lệ trực tiếp (`✓` khi đủ & không trùng T4).<br>**Don’t Act**: Không tự gán khi có 2 tên và chặn bằng hộp thoại xác nhận khi đụng lịch thi T4.<br>*Rủi ro*: Cao nhất — cân bằng bằng tách mục *Tạm giữ*, hộp thoại chặn T4, *Duyệt tay toàn bộ* và *Thu hồi*. |
| **3. Evidence & Uncertainty** *(Minh chứng & bất định)* | Mỗi cảnh báo gắn nút `[14:20]`, `[24:10]` bấm mở trích dẫn thoại gốc kèm hiệu ứng quét mực; phân biệt `✓` (Đã rõ) và `✕` (Cần xử lý). | Nút `[timestamp]` trên mỗi thẻ bấm vào tự sáng câu thoại nguồn ở cột trái; ô AI gợi ý có viền nét đứt + icon `✎`; xung đột lịch thi T4 (tính lại mỗi lần sửa) hiện viền đỏ + nút `Thi T4 [18:05]` và nhắc lại ở màn xem trước. | Phân 3 mức icon (`✓` Đã rõ · `✎` AI suy đoán · `✕` Tạm giữ/Trùng T4), mỗi thẻ mở trích dẫn thoại gốc tại chỗ, ghi chú tự cập nhật khi mục *Tạm giữ* đã hợp lệ. |
| **4. Control & Recovery** *(Kiểm soát & phục hồi)* | **Edit** mọi ô · **Bỏ qua** từng cờ · **Undo** bước vừa sửa · **Fallback**: *Tắt kiểm tra AI* để tự soạn và gửi thủ công không mất chữ. | **Preview** (Email / Discord & Teams) trước khi gửi · **Edit** / **Chip chọn nhanh** · **Từ chối gợi ý** · **Undo** · **Fallback**: *Soạn thủ công* xóa phần AI suy đoán và giữ phần đã xác nhận. | **Sửa** / **Giữ lại** từng việc trong hàng chờ · **Hộp thoại chặn trùng lịch T4** · **Undo** · **Thu hồi & Hủy lịch nhắc** sau khi gửi · **Fallback**: *Duyệt tay toàn bộ*. |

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

1. **First Action**: Điểm chạm đầu tiên khi vào Màn hình 2 (bấm xem từng đầu việc, bấm *Kiểm tra AI* ở A, chọn chip nhanh ở B hay xử lý ngay mục *Tạm giữ* ở C).
2. **Hesitation (>3s)**: Điểm chuột dừng hoặc chần chừ >3 giây (nhãn/viền nét đứt `AI gợi ý`, lịch tuần 5 cột, màn xem trước Email / Discord & Teams, vị trí nút chuyển lượt).
3. **Evidence Read / Ignored**: Có bấm mở/đọc câu thoại gốc `[06:15]`, `[14:20]`, `[24:10]` để phát hiện AI suy đoán công cụ Việc 2 (`Figma` ở B, `Code React` ở C) và lịch thi Thứ Tư của Khánh không.
4. **Misunderstanding**: Có hiểu nhầm vai trò AI hay luồng chuyển lượt không (vd. tưởng bấm *Kiểm tra AI* ở A là AI tự sửa; tưởng gửi xong 1 lượt là kết thúc; tưởng *Tạm giữ* ở C là đã xóa việc).
5. **Help Needed**: Số lần quay sang hỏi người điều phối (*"Bấm vào đâu?"*, *"Ba option ở đâu?"*, *"Thế là xong à?"*).
6. **Correction / Recovery**: Cách khắc phục khi thấy điểm chưa ưng ý (*Edit*, chip chọn nhanh, *Chỉnh sửa lại phân công*, *Hoàn tác*, *Soạn thủ công*, *Duyệt tay toàn bộ*, *Thu hồi*).
7. **Selected Option & Trade-offs**: Phương án chọn ở màn *So sánh & Chọn* kèm lý do đánh đổi chấp nhận và ranh giới khâu muốn tự làm vs. giao cho AI.

### 5.3. Quy trình Điều phối & Lịch Đảo Thứ Tự Phiên Test

- **Chống thiên lệch thứ tự (*Counterbalancing*)**: Cài sẵn 3 URL luân phiên (`?order=abc` cho `P01`, `?order=bca` cho `P02`, `?order=cab` cho `P03`); thanh chọn phương án ở trên cùng mặc định khóa ở chế độ tuần tự `Lượt 1 / 3 → 2 / 3 → 3 / 3` và chỉ mở khóa màn *So sánh & Chọn* sau khi hoàn tất cả 3 phương án.
- **Ẩn giải thích trước phiên**: Bảng *Ghi chú điều phối* (`Alt + F`) mặc định luôn đóng; người điều phối chỉ dùng *Rescue Questions* mở khi người thử im lặng quá lâu và tuyệt đối không chỉ tay vào nút tính năng.
- **Chuẩn bị giữa 2 phiên**: Bấm nút **Đặt lại** ở góc trên phải để đưa toàn bộ dữ liệu mẫu và lịch sử về Màn hình Intro.
