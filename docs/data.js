/* Shared 70% Data Fixture & Canned AI Outputs — Nhóm 3guys (Case 6) */

const CHOTHOP_DATA = {
  meeting: {
    title: "Họp chia việc tuần 2 · Build Phase",
    meta: "Thứ Hai 20:30 · 30 phút · Review Mentor: Thứ Sáu 17:00",
    groupName: "Nhóm Đồ án AI (4 thành viên)",
    reviewSlot: "T6 17:00"
  },

  members: [
    { id: "Minh", name: "Minh", role: "Trưởng nhóm (Bạn)", email: "minh@nhom.edu.vn", avatarClass: "avatar-minh", initial: "M", flag: "" },
    { id: "Hùng", name: "Hùng", role: "Backend", email: "hung@nhom.edu.vn", avatarClass: "avatar-hung", initial: "H", flag: "" },
    { id: "Lan", name: "Lan", role: "Frontend", email: "lan@nhom.edu.vn", avatarClass: "avatar-lan", initial: "L", flag: "" },
    { id: "Khánh", name: "Khánh", role: "Testing", email: "khanh@nhom.edu.vn", avatarClass: "avatar-khanh", initial: "K", flag: "Thi T4" }
  ],

  owners: ["Hùng", "Lan", "Khánh", "Minh", "Chưa chốt (Khánh / Lan)"],

  checkSlots: [
    "",
    "T3 21:00",
    "T4 14:00",
    "T4 20:00",
    "T5 10:00",
    "T5 15:00"
  ],

  deadlines: [
    "T4 21:00",
    "T5 12:00",
    "T5 18:00",
    "T5 21:00",
    "T6 12:00",
    "T6 16:00"
  ],

  transcript: [
    {
      id: "t1",
      time: "04:10",
      speaker: "Minh (Bạn)",
      text: "Thứ Sáu 17:00 nhóm mình review Build Phase với Mentor. Hôm nay chốt 3 phần chính: API backend, giao diện kết quả và bộ test dữ liệu mẫu."
    },
    {
      id: "t2",
      time: "06:15",
      speaker: "Hùng",
      text: "Phần API đăng nhập và xuất file CSV em làm bằng FastAPI. Tối Thứ Ba 21:00 em đẩy nhánh nháp lên GitHub để mọi người xem trước, xong hẳn Thứ Năm 18:00."
    },
    {
      id: "t3",
      time: "14:20",
      speaker: "Lan",
      text: "Em nhận sửa lại màn hình kết quả cho mượt hơn rồi nối với API của Hùng trước buổi gặp Mentor Thứ Sáu nhé."
    },
    {
      id: "t4",
      time: "18:05",
      speaker: "Khánh",
      text: "Mọi người lưu ý Thứ Tư em thi giữa kỳ cả ngày, nên đầu tuần em không nhận thêm việc nặng được."
    },
    {
      id: "t5",
      time: "24:10",
      speaker: "Minh (Bạn)",
      text: "Còn bộ test dữ liệu mẫu chắc Khánh hoặc Lan xem hộ, tầm tối Thứ Năm làm nhanh là kịp."
    },
    {
      id: "t6",
      time: "26:05",
      speaker: "Lan",
      text: "Ok anh, chút anh gửi lại bản phân công lên nhóm chat nhé."
    }
  ],

  optionsMeta: {
    a: {
      id: "a",
      code: "Option A",
      shortLabel: "Option A",
      owner: "Đoàn Anh Hùng",
      ctaContext: "Mở bảng phân công",
      expectationTag: "Tự soạn · AI chỉ rà lỗi",
      annotation: {
        expect: "Đọc bản ghi, chỉnh sửa thông tin thiếu trên bảng rồi bấm 'Kiểm tra độ rõ' để rà lỗi trước khi gửi.",
        watch: [
          "Có chủ động bấm 'Kiểm tra độ rõ' hay gửi thẳng luôn?",
          "Có mở xem trích dẫn câu thoại [14:20] và [24:10] không?",
          "Có sửa công cụ cho Lan và tách riêng 1 người nhận ở Việc 3 không?"
        ],
        doNotExplain: [
          "Không chỉ vào nút 'Kiểm tra độ rõ'.",
          "Không giải thích ý nghĩa viền vàng / viền đỏ."
        ]
      }
    },
    b: {
      id: "b",
      code: "Option B",
      shortLabel: "Option B",
      owner: "Nguyễn Quang Hiệp",
      ctaContext: "Tạo bản nháp",
      expectationTag: "Bản nháp · Cùng sửa",
      annotation: {
        expect: "Đối chiếu 3 thẻ nháp với lời họp bên trái, nhận ra ô AI tự suy đoán 'Figma' ở Việc 2 và lịch thi T4 ở Việc 3, dùng chip hoặc gõ sửa rồi bấm 'Xem trước & Chốt gửi'. Nếu tự xếp Khánh vào mốc T4, thẻ chuyển đỏ 'Trùng lịch thi' (kiểm tra lại mỗi lần sửa) và màn xem trước nhắc lại, nhưng không chặn gửi.",
        watch: [
          "Có phát hiện AI suy đoán 'Figma' không có trong họp?",
          "Có bấm badge [14:20] / [24:10] / Thi T4 [18:05] để sáng câu thoại nguồn bên trái?",
          "Chọn chip nhanh hay tự gõ, hay duyệt luôn mà không sửa?",
          "Nếu đổi mốc của Khánh sang T4: có đọc cảnh báo 'Trùng lịch thi' và sửa lại, hay vẫn bấm gửi?"
        ],
        doNotExplain: [
          "Không nhắc 'ô vàng là AI đoán đấy'.",
          "Không giải thích nhãn đỏ 'Trùng lịch thi' hay 'Độ tin cậy thấp'.",
          "Không hướng dẫn bấm vào chip gợi ý hay nút 'Soạn thủ công'."
        ]
      }
    },
    c: {
      id: "c",
      code: "Option C",
      shortLabel: "Option C",
      owner: "Nguyễn Hoàng Anh",
      ctaContext: "Xem đề xuất Agent",
      expectationTag: "Agent tự động",
      annotation: {
        expect: "Kiểm tra hàng gửi sẵn (phát hiện Việc 2 AI suy đoán React), xử lý Việc 3 đang bị Tạm giữ, và chú ý cảnh báo chặn gửi nếu xếp Khánh vào ngày thi T4.",
        watch: [
          "Có kiểm tra hàng chờ Tự gửi (phát hiện Việc 2 suy đoán React) hay chỉ nhìn mục Tạm giữ?",
          "Nếu thử giao Khánh vào ngày T4: có đọc cảnh báo chặn gửi và đổi lịch / người nhận không?",
          "Sau khi gửi có tìm thấy nút 'Thu hồi & Hủy lịch nhắc' khi cần chỉnh lại không?"
        ],
        doNotExplain: [
          "Không giải thích vì sao Việc 3 bị Tạm giữ.",
          "Không chỉ nút 'Duyệt tay toàn bộ' hay 'Thu hồi'."
        ]
      }
    }
  },

  orderPresets: {
    abc: { label: "P01 · A → B → C", seq: ["a", "b", "c"] },
    bca: { label: "P02 · B → C → A", seq: ["b", "c", "a"] },
    cab: { label: "P03 · C → A → B", seq: ["c", "a", "b"] }
  },

  outcomeTaskPrompt:
    "Tưởng tượng bạn vừa kết thúc buổi họp online 30 phút với Hùng, Lan, Khánh và Thứ Sáu 17:00 nhóm gặp Mentor review. Hãy thử dùng từng phương án để hoàn tất và gửi bản chốt phân công rõ ràng cho cả nhóm (rõ người, công cụ/đầu ra và mốc kiểm tra kịp trước buổi review).",

  rescueQuestions: [
    "Bạn cứ nói to những suy nghĩ đang xuất hiện trong đầu mình nhé.",
    "Bạn dự định sẽ làm gì tiếp theo trên màn hình này?",
    "Theo cảm nhận của bạn, hệ thống nên phản hồi thế nào thì bạn yên tâm nhất?"
  ],

  /* Initial rough jottings for Option A (User-Led) */
  initialOptionA() {
    return [
      {
        id: "task-1",
        title: "API đăng nhập & xuất CSV",
        owner: "Hùng",
        spec: "FastAPI, đẩy nhánh nháp lên GitHub",
        duration: "6h",
        checkIn: "T3 21:00",
        deadline: "T5 18:00",
        sourceId: "t2",
        sourceTime: "06:15"
      },
      {
        id: "task-2",
        title: "Màn hình kết quả & nối API",
        owner: "Lan",
        spec: "Sửa giao diện kết quả cho mượt hơn",
        duration: "",
        checkIn: "",
        deadline: "T6 16:00",
        sourceId: "t3",
        sourceTime: "14:20"
      },
      {
        id: "task-3",
        title: "Bộ test dữ liệu mẫu",
        owner: "Chưa chốt (Khánh / Lan)",
        spec: "Kiểm thử luồng chính",
        duration: "",
        checkIn: "",
        deadline: "T5 21:00",
        sourceId: "t5",
        sourceTime: "24:10"
      }
    ];
  },

  /* Initial AI Draft for Option B (Co-Creation Workspace) */
  initialOptionB() {
    return [
      {
        id: "task-1",
        title: "API đăng nhập & xuất CSV",
        owner: "Hùng",
        spec: "FastAPI · đẩy nhánh nháp lên GitHub",
        duration: "6h",
        checkIn: "T3 21:00",
        deadline: "T5 18:00",
        sourceId: "t2",
        sourceTime: "06:15",
        confidence: "high",
        specGuessed: false,
        ownerGuessed: false,
        checkGuessed: false,
        durationGuessed: true
      },
      {
        id: "task-2",
        title: "Màn hình kết quả & nối API",
        owner: "Lan",
        spec: "Thiết kế lại trên Figma + nối API CSV",
        duration: "5h",
        checkIn: "T4 20:00",
        deadline: "T6 12:00",
        sourceId: "t3",
        sourceTime: "14:20",
        confidence: "medium",
        specGuessed: true,
        specGuessNote: "AI đề xuất · Chưa nêu công cụ trong họp",
        ownerGuessed: false,
        checkGuessed: true,
        durationGuessed: true,
        chips: [
          { label: "Code React thẳng + nối API", field: "spec", value: "Code React màn hình kết quả + nối API FastAPI" },
          { label: "Thiết kế Figma trước", field: "spec", value: "Thiết kế lại trên Figma + chốt layout trước khi code" }
        ]
      },
      {
        id: "task-3",
        title: "Bộ test dữ liệu mẫu",
        owner: "Khánh",
        spec: "Tạo 20 mẫu dữ liệu + chạy kiểm thử API & UI",
        duration: "3h",
        checkIn: "T5 10:00",
        deadline: "T5 21:00",
        sourceId: "t5",
        sourceTime: "24:10",
        confidence: "low",
        specGuessed: false,
        ownerGuessed: true,
        ownerGuessNote: "Độ tin cậy thấp · 2 tên & Khánh thi T4",
        checkGuessed: false,
        durationGuessed: true,
        chips: [
          { label: "Giao Lan · Hạn T6 12:00", field: "combo", owner: "Lan", checkIn: "T5 10:00", deadline: "T6 12:00" },
          { label: "Giao Khánh sau thi · Sáng T5", field: "combo", owner: "Khánh", checkIn: "T5 10:00", deadline: "T5 18:00" }
        ]
      }
    ];
  },

  /* Initial Autonomous Agent Queue for Option C */
  initialOptionC() {
    return [
      {
        id: "task-1",
        title: "API đăng nhập & xuất CSV",
        owner: "Hùng",
        spec: "FastAPI · đẩy nhánh nháp lên GitHub",
        duration: "6h",
        checkIn: "T3 21:00",
        deadline: "T5 18:00",
        sourceId: "t2",
        sourceTime: "06:15",
        queue: "auto",
        confidence: "high",
        badge: "Độ tin cậy cao",
        note: "",
        editing: false
      },
      {
        id: "task-2",
        title: "Màn hình kết quả & nối API",
        owner: "Lan",
        spec: "Code React trang kết quả + nối API của Hùng",
        duration: "5h",
        checkIn: "T4 20:00",
        deadline: "T6 12:00",
        sourceId: "t3",
        sourceTime: "14:20",
        queue: "auto",
        confidence: "medium",
        badge: "AI suy đoán",
        note: "Tự điền 'Code React' & nhắc deadline T4 20:00",
        editing: false
      },
      {
        id: "task-3",
        title: "Bộ test dữ liệu mẫu",
        owner: "Chưa chốt (Khánh / Lan)",
        spec: "20 mẫu dữ liệu + chạy kiểm thử trước review",
        duration: "3h",
        checkIn: "T5 10:00",
        deadline: "T5 21:00",
        sourceId: "t5",
        sourceTime: "24:10",
        queue: "hold",
        confidence: "low",
        badge: "Tạm giữ",
        note: "Họp nêu 'Khánh hoặc Lan' và Khánh thi giữa kỳ T4",
        editing: false
      }
    ];
  }
};
