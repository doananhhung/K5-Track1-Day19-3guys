/* ChốtHọp — Interactive 3-Option Prototype Controller */
(function () {
  "use strict";

  const AUTO_DISPATCH_SECONDS = 45;

  const state = {
    view: "intro", // intro | option | compare
    orderKey: "abc",
    currentOpt: "a",
    unlockAll: false,
    chosenOption: null,
    deliveryChannel: "email", // email | chat
    previewReminderIdx: 0,
    deleteAfterSend: true,
    facilitatorOpen: false,
    mobileMenuOpen: false,
    toastTimer: null,

    opts: {
      a: createOptionAState(),
      b: createOptionBState(),
      c: createOptionCState()
    }
  };

  let countdownInterval = null;

  function createOptionAState() {
    return {
      step: 1, // 1: Context, 2: Interact, 3: Result
      tasks: CHOTHOP_DATA.initialOptionA(),
      linterActive: false,
      dismissedIssues: {},
      openQuoteTaskId: null,
      showTranscript: false,
      history: [],
      resultMode: "preview", // preview | sent | recalled
      completed: false
    };
  }

  function createOptionBState() {
    return {
      step: 1,
      tasks: CHOTHOP_DATA.initialOptionB(),
      activeSourceId: null,
      manualMode: false,
      history: [],
      resultMode: "preview",
      completed: false
    };
  }

  function createOptionCState() {
    return {
      step: 1,
      tasks: CHOTHOP_DATA.initialOptionC(),
      secondsLeft: AUTO_DISPATCH_SECONDS,
      paused: false,
      manualAll: false,
      openQuoteTaskId: null,
      openQuoteSourceId: null,
      conflictDialogMode: null, // null | "approve-hold" | "send-now" | "resume-auto"
      conflictDialogTaskId: null,
      conflictOverrideConfirmed: false,
      history: [],
      resultMode: "sent", // auto-dispatched or manual send
      dispatchedByAuto: false,
      completed: false
    };
  }

  function parseQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const order = params.get("order");
    const opt = params.get("opt");
    if (order && CHOTHOP_DATA.orderPresets[order]) {
      state.orderKey = order;
      state.currentOpt = CHOTHOP_DATA.orderPresets[order].seq[0];
      state.view = "intro";
      state.unlockAll = false;
    } else if (opt && CHOTHOP_DATA.optionsMeta[opt]) {
      state.currentOpt = opt;
      state.view = "option";
      state.unlockAll = true;
    }
  }

  function getSequence() {
    return CHOTHOP_DATA.orderPresets[state.orderKey].seq;
  }

  function getCurrentTurnNumber() {
    const idx = getSequence().indexOf(state.currentOpt);
    return idx === -1 ? 1 : idx + 1;
  }

  function getCompletedCount() {
    return ["a", "b", "c"].filter((k) => state.opts[k].completed).length;
  }

  function isAllCompleted() {
    return getCompletedCount() === 3;
  }

  function canBrowseOptions() {
    return state.unlockAll || isAllCompleted();
  }

  function getNextOptionId() {
    const seq = getSequence();
    const idx = seq.indexOf(state.currentOpt);
    if (idx === -1 || idx === seq.length - 1) return null;
    return seq[idx + 1];
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function pushHistory(optKey) {
    const opt = state.opts[optKey];
    opt.history.push(clone(opt.tasks));
    if (opt.history.length > 15) opt.history.shift();
  }

  function undoOption(optKey) {
    const opt = state.opts[optKey];
    if (!opt.history.length) return;
    opt.tasks = opt.history.pop();
    showToast("Đã hoàn tác bước vừa sửa");
    render();
  }

  function showToast(message) {
    const existing = document.getElementById("chothopToast");
    if (existing) existing.remove();
    if (state.toastTimer) clearTimeout(state.toastTimer);

    const el = document.createElement("div");
    el.id = "chothopToast";
    el.className = "toast";
    el.setAttribute("role", "status");
    el.textContent = message;
    document.body.appendChild(el);

    state.toastTimer = setTimeout(() => {
      el.remove();
    }, 2400);
  }

  function stopCountdown() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function syncCountdown() {
    stopCountdown();
    const optC = state.opts.c;
    const autoTasks = optC.tasks.filter((t) => t.queue === "auto");
    const hasUnconfirmedConflict =
      !optC.conflictOverrideConfirmed &&
      autoTasks.some((t) => Boolean(getKhanhExamConflict(t)));

    if (
      state.view === "option" &&
      state.currentOpt === "c" &&
      optC.step === 2 &&
      !optC.paused &&
      !optC.manualAll &&
      !optC.conflictDialogMode &&
      !hasUnconfirmedConflict &&
      autoTasks.length > 0
    ) {
      countdownInterval = setInterval(() => {
        if (optC.secondsLeft <= 1) {
          optC.secondsLeft = 0;
          stopCountdown();
          optC.step = 3;
          optC.resultMode = "sent";
          optC.dispatchedByAuto = true;
          optC.completed = true;
          showToast("Agent đã tự gửi các việc sẵn sàng");
          render();
        } else {
          optC.secondsLeft -= 1;
          const timerEl = document.getElementById("agentCountdownValue");
          if (timerEl) timerEl.textContent = formatCountdown(optC.secondsLeft);
        }
      }, 1000);
    }
  }

  function formatCountdown(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTranscriptById(id) {
    return CHOTHOP_DATA.transcript.find((item) => item.id === id) || CHOTHOP_DATA.transcript[0];
  }

  /* Schedule conflict check: Khánh is busy all day Wednesday (thi giữa kỳ cả ngày T4) */
  function getKhanhExamConflict(task) {
    if (!task || task.owner !== "Khánh") return null;
    const checkIsT4 = Boolean(task.checkIn && task.checkIn.startsWith("T4"));
    const dueIsT4 = Boolean(task.deadline && task.deadline.startsWith("T4"));
    if (!checkIsT4 && !dueIsT4) return null;

    const slots = [];
    if (checkIsT4) slots.push(`Nhắc deadline ${task.checkIn}`);
    if (dueIsT4) slots.push(`Deadline ${task.deadline}`);
    const slotSummary = slots.join(" · ");

    return {
      checkIsT4,
      dueIsT4,
      slotSummary,
      message: `Trùng lịch bận: Khánh thi giữa kỳ cả ngày Thứ Tư (${slotSummary})`,
      sourceId: "t4",
      sourceTime: "18:05"
    };
  }

  /* Linter logic for Option A — at most 1 consolidated signal per task to avoid visual noise */
  function evaluateTaskIssuesA(task) {
    const reasons = [];
    let severity = "warning";
    let sourceId = task.sourceId;
    let sourceTime = task.sourceTime;

    const specLower = (task.spec || "").toLowerCase();
    const hasTool =
      specLower.includes("fastapi") ||
      specLower.includes("react") ||
      specLower.includes("figma") ||
      specLower.includes("github") ||
      specLower.includes("api") ||
      specLower.includes("mẫu") ||
      specLower.includes("html");

    if (!task.owner || task.owner.includes("Chưa chốt")) {
      severity = "danger";
      reasons.push("chưa chốt 1 người nhận");
    }

    if (
      (task.owner === "Khánh" && (task.checkIn.startsWith("T4") || task.deadline.startsWith("T4"))) ||
      (task.id === "task-3" && task.owner.includes("Chưa chốt"))
    ) {
      severity = "danger";
      reasons.push("Khánh thi giữa kỳ T4");
      sourceId = "t4";
      sourceTime = "18:05";
    }

    if (!hasTool || specLower.includes("cho mượt hơn")) {
      reasons.push("thiếu công cụ cụ thể (Figma / React)");
    }

    if (!task.checkIn) {
      reasons.push("thiếu thời gian nhắc deadline");
    }

    if (!reasons.length) return [];

    const text = reasons[0].charAt(0).toUpperCase() + reasons[0].slice(1) +
      (reasons.length > 1 ? ` · ${reasons.slice(1).join(" · ")}` : "");

    return [
      {
        key: `${task.id}-${reasons.length}`,
        severity,
        text,
        sourceId,
        sourceTime
      }
    ];
  }

  /* Signature Element: Week Timeline Strip computed from live task rows */
  function renderWeekTimeline(tasks) {
    const days = [
      { key: "T2", label: "Thứ Hai", extraClass: "", items: [] },
      { key: "T3", label: "Thứ Ba", extraClass: "", items: [] },
      {
        key: "T4",
        label: "Thứ Tư",
        extraClass: "day-exam",
        items: [{ kind: "exam", text: "Khánh thi giữa kỳ" }]
      },
      { key: "T5", label: "Thứ Năm", extraClass: "", items: [] },
      {
        key: "T6",
        label: "Thứ Sáu",
        extraClass: "day-mentor",
        items: [{ kind: "mentor", text: "17:00 Mentor" }]
      }
    ];

    const byKey = {};
    days.forEach((d) => {
      byKey[d.key] = d;
    });

    (tasks || []).forEach((task) => {
      if (task.queue === "skipped" || task.queue === "hold") return;
      const shortOwner = task.owner.includes("Chưa chốt") ? "Chưa chốt" : task.owner;
      if (task.checkIn) {
        const dayCode = task.checkIn.split(" ")[0];
        if (byKey[dayCode]) {
          const isExamConflict = shortOwner === "Khánh" && dayCode === "T4";
          byKey[dayCode].items.push({
            kind: isExamConflict ? "exam" : "check",
            text: `${isExamConflict ? "Trùng nhắc · " : "Nhắc · "}${shortOwner}`
          });
        }
      }
      if (task.deadline) {
        const dayCode = task.deadline.split(" ")[0];
        if (byKey[dayCode]) {
          const isExamConflict = shortOwner === "Khánh" && dayCode === "T4";
          byKey[dayCode].items.push({
            kind: isExamConflict ? "exam" : "due",
            text: `${isExamConflict ? "Trùng hạn · " : "Hạn · "}${shortOwner}`
          });
        }
      }
    });

    return `
      <section class="timeline-card" aria-label="Lịch trình tuần này">
        <div class="timeline-head">
          <span class="timeline-title">Trục tiến độ tuần 2</span>
          <div class="timeline-legend">
            <span class="legend-item"><span class="legend-dot legend-dot-check"></span>Thời gian nhắc deadline</span>
            <span class="legend-item"><span class="legend-dot legend-dot-due"></span>Deadline</span>
            <span class="legend-item"><span class="legend-dot legend-dot-exam"></span>Lịch bận</span>
          </div>
        </div>
        <div class="week-grid">
          ${days
            .map(
              (day) => `
            <div class="week-day ${day.extraClass}">
              <div class="week-day-head">
                <span>${day.label}</span>
                <span class="mono">${day.key}</span>
              </div>
              <div class="week-markers">
                ${
                  day.items.length
                    ? day.items
                        .map(
                          (item) =>
                            `<span class="week-chip week-chip-${item.kind}">${escapeHtml(item.text)}</span>`
                        )
                        .join("")
                    : `<span class="roster-meta">—</span>`
                }
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderTranscript(activeId) {
    return `
      <div class="transcript-list">
        ${CHOTHOP_DATA.transcript
          .map(
            (line) => `
          <div class="transcript-row ${activeId === line.id ? "highlighted" : ""}" data-transcript-id="${line.id}">
            <span class="transcript-time">[${line.time}]</span>
            <div class="transcript-content">
              <span class="transcript-speaker">${escapeHtml(line.speaker)}</span>
              <p class="transcript-text">${escapeHtml(line.text)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* Intro Story Screen — Character & Context Onboarding */
  function renderIntroScreen() {
    const lead = CHOTHOP_DATA.members[0];
    const teammates = CHOTHOP_DATA.members.slice(1);

    return `
      <div class="intro-head">
        <h1>Bối cảnh thử nghiệm · Nhóm Đồ án AI</h1>
        <p class="subtitle">Thứ Hai 20:30 · Buổi họp online 30 phút vừa kết thúc. Thứ Sáu 17:00 cả nhóm gặp Mentor review Build Phase.</p>
      </div>

      ${renderWeekTimeline([])}

      <div class="intro-grid">
        <section class="intro-card">
          <h2>Nhân vật của bạn & Nhóm</h2>
          <div class="persona-highlight">
            <span class="avatar ${lead.avatarClass}" aria-hidden="true">${lead.initial}</span>
            <div>
              <div class="persona-title">Bạn là ${escapeHtml(lead.name)} · Trưởng nhóm</div>
              <div class="persona-sub">Phụ trách chốt việc và bám tiến độ tuần 2</div>
            </div>
          </div>
          <ul class="intro-roster">
            ${teammates
              .map(
                (m) => `
              <li class="roster-row">
                <div class="roster-person">
                  <span class="avatar ${m.avatarClass}" aria-hidden="true">${m.initial}</span>
                  <div>
                    <div class="roster-name">${escapeHtml(m.name)}</div>
                    <div class="roster-meta">${escapeHtml(m.role)}</div>
                  </div>
                </div>
                ${m.flag ? `<span class="roster-flag">Thi giữa kỳ T4</span>` : ""}
              </li>
            `
              )
              .join("")}
          </ul>
        </section>

        <section class="intro-card">
          <h2>Nhiệm vụ của bạn</h2>
          <ol class="intro-steps">
            <li><strong>Đọc nhanh cuộc họp</strong> gồm 3 đầu việc chính: API backend, giao diện kết quả và bộ test dữ liệu mẫu.</li>
            <li><strong>Hoàn tất và gửi bản chốt phân công</strong> rõ người phụ trách, công cụ/đầu ra và thời gian nhắc deadline kịp trước Thứ Sáu 17:00.</li>
            <li><strong>Trải nghiệm lần lượt đủ 3 phương án (1 → 2 → 3)</strong>, sau đó so sánh và chọn phương án phù hợp nhất.</li>
          </ol>
          <div class="intro-card-foot">
            <span class="roster-meta">Đầu ra cần rõ</span>
            <div class="chip-row">
              <span class="pill pill-neutral">1 người nhận</span>
              <span class="pill pill-neutral">Công cụ / đầu ra</span>
              <span class="pill pill-neutral">Thời gian nhắc deadline</span>
            </div>
          </div>
        </section>
      </div>

      <div class="intro-footer">
        <div class="intro-footer-left">
          <span class="roster-meta num">3 lượt trải nghiệm · mỗi lượt ~4 phút</span>
          <button class="text-btn facilitator-trigger" data-action="open-facilitator" type="button">
            Ghi chú điều phối
          </button>
        </div>
        <button class="btn btn-primary btn-lg" data-action="begin-session" type="button">
          Bắt đầu lượt 1 / 3
        </button>
      </div>
    `;
  }

  /* Post-3/3 Comparison & Final Selection Screen */
  function renderCompareScreen() {
    const cards = [
      {
        id: "a",
        code: "Option A",
        tag: "Tự soạn · AI rà lỗi",
        desc: "Tự chỉnh bảng phân công và chủ động bấm kiểm tra lỗi mơ hồ khi cần."
      },
      {
        id: "b",
        code: "Option B",
        tag: "Bản nháp · Cùng sửa",
        desc: "AI phác nháp song song lời họp, đánh dấu vàng các ô suy đoán để rà và chốt."
      },
      {
        id: "c",
        code: "Option C",
        tag: "Agent tự động · Tạm giữ",
        desc: "Tự xếp hàng gửi có đếm ngược cho việc rõ, tạm giữ riêng mục rủi ro chờ duyệt."
      }
    ];

    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>Chọn phương án phù hợp nhất</h1>
            <span class="pill pill-positive num">Đã xong 3 / 3</span>
          </div>
          <p class="subtitle">Chọn 1 phương án cho tình huống thực tế của nhóm bạn, hoặc mở xem lại bất kỳ phương án nào.</p>
        </div>
      </div>

      <div class="compare-grid">
        ${cards
          .map((c) => {
            const isChosen = state.chosenOption === c.id;
            return `
            <article class="compare-card ${isChosen ? "is-selected" : ""}">
              <div class="compare-card-head">
                <h2>${escapeHtml(c.code)}</h2>
                <span class="pill ${isChosen ? "pill-positive" : "pill-neutral"}">${escapeHtml(isChosen ? "Đã chọn" : c.tag)}</span>
              </div>
              <p class="compare-card-desc">${escapeHtml(c.desc)}</p>
              <div class="compare-card-actions">
                <button class="btn ${isChosen ? "btn-accent" : "btn-primary"}" data-action="choose-final-opt" data-opt="${c.id}" type="button">
                  ${isChosen ? `Đã chọn ${c.code}` : `Chọn ${c.code}`}
                </button>
                <button class="btn btn-secondary btn-sm" data-action="switch-opt" data-opt="${c.id}" type="button">
                  Xem lại ${c.code}
                </button>
              </div>
            </article>
          `;
          })
          .join("")}
      </div>

      ${
        state.chosenOption
          ? `
        <div class="status-banner status-banner-sent">
          <strong>Bạn đã chọn ${CHOTHOP_DATA.optionsMeta[state.chosenOption].code} · Sẵn sàng trao đổi với người điều phối.</strong>
          <button class="btn btn-secondary btn-sm" data-action="reset-all" type="button">Đặt lại cho người thử tiếp theo</button>
        </div>
      `
          : ""
      }
    `;
  }

  /* Screen 1 — Common Context (100% invariant across A / B / C) */
  function renderScreen1(optKey) {
    const meta = CHOTHOP_DATA.optionsMeta[optKey];
    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>${escapeHtml(CHOTHOP_DATA.meeting.title)}</h1>
          </div>
          <p class="subtitle">${escapeHtml(CHOTHOP_DATA.meeting.meta)}</p>
        </div>
        <div class="action-row">
          <button class="btn btn-primary" data-action="start-interaction" type="button">
            ${escapeHtml(meta.ctaContext)}
          </button>
        </div>
      </div>

      ${renderWeekTimeline([])}

      <div class="context-grid">
        <section class="panel">
          <div class="panel-head">
            <h2>Bản chép lời cuộc họp</h2>
            <span class="mono">6 lượt · 30 phút</span>
          </div>
          ${renderTranscript(null)}
        </section>

        <div class="context-side">
          <section class="panel-muted">
            <div class="panel-head">
              <h2>Đầu việc nhắc tới</h2>
              <span class="pill pill-neutral num">3 mục</span>
            </div>
            <div class="privacy-list">
              <div class="privacy-fact">
                <span>1. API đăng nhập & xuất CSV</span>
                <span class="roster-meta">Hùng</span>
              </div>
              <div class="privacy-fact">
                <span>2. Màn hình kết quả & nối API</span>
                <span class="roster-meta">Lan</span>
              </div>
              <div class="privacy-fact">
                <span>3. Bộ test dữ liệu mẫu</span>
                <span class="roster-meta">Khánh / Lan</span>
              </div>
            </div>
          </section>

          <section class="panel-muted">
            <div class="panel-head">
              <h2>Quyền riêng tư</h2>
            </div>
            <div class="privacy-list">
              <div class="privacy-fact">
                <span>Xử lý cục bộ · Không lưu huấn luyện</span>
              </div>
              <label class="checkbox-row">
                <input type="checkbox" id="deleteAfterSendCheck" ${state.deleteAfterSend ? "checked" : ""}>
                <span>Xóa bản ghi sau khi gửi phân công</span>
              </label>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  /* Screen 2 — Option A: User-Led + In-line Clarity Linter */
  function renderScreen2A() {
    const opt = state.opts.a;
    const allIssues = opt.tasks.flatMap((t) =>
      evaluateTaskIssuesA(t).filter((iss) => !opt.dismissedIssues[iss.key])
    );

    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>Phân công tuần 2</h1>
            <span class="pill pill-neutral">Tự soạn · AI chỉ rà lỗi</span>
            ${
              opt.linterActive
                ? allIssues.length
                  ? `<span class="pill pill-warning num">${allIssues.length} điểm cần xem</span>`
                  : `<span class="pill pill-positive">Đã rõ</span>`
                : ""
            }
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn-secondary btn-sm" data-action="a-toggle-transcript" type="button">
            ${opt.showTranscript ? "Ẩn lời họp" : "Xem lời họp"}
          </button>
          ${
            opt.history.length
              ? `<button class="btn btn-secondary btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          <button class="btn ${opt.linterActive ? "btn-secondary" : "btn-accent"} btn-sm" data-action="a-toggle-linter" type="button">
            ${opt.linterActive ? "Tắt kiểm tra AI" : "Kiểm tra độ rõ"}
          </button>
          <button class="btn btn-primary btn-sm" data-action="go-preview" type="button">
            Xem trước & Gửi
          </button>
        </div>
      </div>

      ${renderWeekTimeline(opt.tasks)}

      ${
        opt.showTranscript
          ? `
        <section class="panel inline-transcript-wrap">
          <div class="panel-head">
            <h2>Bản chép lời đối chiếu</h2>
            <button class="text-btn" data-action="a-toggle-transcript" type="button">Thu gọn</button>
          </div>
          ${renderTranscript(opt.openQuoteTaskId ? opt.tasks.find((t) => t.id === opt.openQuoteTaskId)?.sourceId : null)}
        </section>
      `
          : ""
      }

      <div class="task-stack">
        ${opt.tasks
          .map((task, idx) => {
            const rawIssues = opt.linterActive ? evaluateTaskIssuesA(task) : [];
            const visibleIssues = rawIssues.filter((iss) => !opt.dismissedIssues[iss.key]);
            const hasDanger = visibleIssues.some((i) => i.severity === "danger");
            const hasWarning = visibleIssues.some((i) => i.severity === "warning");
            const cardClass = hasDanger ? "is-danger" : hasWarning ? "is-warning" : "";
            const quoteObj = opt.openQuoteTaskId === task.id ? getTranscriptById(task.sourceId) : null;

            return `
            <article class="task-card ${cardClass}">
              <div class="task-card-head">
                <div class="task-title-wrap">
                  <h3>${idx + 1}. ${escapeHtml(task.title)}</h3>
                  ${
                    opt.linterActive && !visibleIssues.length
                      ? `<span class="pill pill-positive">Đủ rõ</span>`
                      : ""
                  }
                </div>
                <button class="source-btn ${opt.openQuoteTaskId === task.id ? "active" : ""}" data-action="a-toggle-quote" data-task-id="${task.id}" type="button">
                  [${task.sourceTime}]
                </button>
              </div>

              <div class="task-fields">
                <div class="field">
                  <label for="a-owner-${task.id}">Người phụ trách</label>
                  <select class="select ${hasDanger && task.owner.includes("Chưa chốt") ? "field-flag-danger" : ""}" id="a-owner-${task.id}" data-opt="a" data-task-id="${task.id}" data-field="owner">
                    ${CHOTHOP_DATA.owners
                      .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                      .join("")}
                  </select>
                </div>

                <div class="field">
                  <label for="a-check-${task.id}">Thời gian nhắc deadline</label>
                  <select class="select ${opt.linterActive && !task.checkIn ? "field-flag-warning" : ""}" id="a-check-${task.id}" data-opt="a" data-task-id="${task.id}" data-field="checkIn">
                    ${CHOTHOP_DATA.checkSlots
                      .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                      .join("")}
                  </select>
                </div>

                <div class="field">
                  <label for="a-due-${task.id}">Deadline</label>
                  <select class="select" id="a-due-${task.id}" data-opt="a" data-task-id="${task.id}" data-field="deadline">
                    ${CHOTHOP_DATA.deadlines
                      .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                      .join("")}
                  </select>
                </div>

                <div class="field">
                  <label for="a-dur-${task.id}">Thời lượng</label>
                  <input class="input num" id="a-dur-${task.id}" type="text" value="${escapeHtml(task.duration)}" placeholder="vd. 4h" data-opt="a" data-task-id="${task.id}" data-field="duration">
                </div>

                <div class="field field-span-4">
                  <label for="a-spec-${task.id}">Mô tả & công cụ</label>
                  <input class="input ${opt.linterActive && visibleIssues.some((i) => i.text.toLowerCase().includes("công cụ")) ? "field-flag-warning" : ""}" id="a-spec-${task.id}" type="text" value="${escapeHtml(task.spec)}" data-opt="a" data-task-id="${task.id}" data-field="spec">
                </div>
              </div>

              ${
                quoteObj
                  ? `<div class="quote-drawer"><span class="mono">[${quoteObj.time}]</span> <strong>${escapeHtml(quoteObj.speaker)}:</strong> "${escapeHtml(quoteObj.text)}"</div>`
                  : ""
              }

              ${visibleIssues
                .map(
                  (iss) => `
                <div class="linter-box linter-${iss.severity}">
                  <span>${escapeHtml(iss.text)}</span>
                  <div class="linter-actions">
                    <button class="source-btn" data-action="a-show-source" data-task-id="${task.id}" data-source-id="${iss.sourceId}" type="button">[${iss.sourceTime}]</button>
                    <button class="text-btn" data-action="a-dismiss-issue" data-issue-key="${iss.key}" type="button">Bỏ qua</button>
                  </div>
                </div>
              `
                )
                .join("")}
            </article>
          `;
          })
          .join("")}
      </div>
    `;
  }

  /* Screen 2 — Option B: Co-Creation Draft Workspace (Split Sheet + Inline Chips) */
  function renderScreen2B() {
    const opt = state.opts.b;
    const unreviewedCount = opt.tasks.filter((t) => t.specGuessed || t.ownerGuessed).length;
    const conflictCount = opt.tasks.filter((t) => getKhanhExamConflict(t)).length;

    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>Phân công tuần 2</h1>
            <span class="pill ${opt.manualMode ? "pill-neutral" : unreviewedCount ? "pill-warning" : "pill-positive"} num">
              ${
                opt.manualMode
                  ? "Soạn thủ công"
                  : unreviewedCount
                  ? `Bản nháp · Chưa gửi · ${unreviewedCount} ô AI suy đoán`
                  : "Bản nháp · Chưa gửi · Đã rà soát"
              }
            </span>
            ${
              conflictCount
                ? `<span class="pill pill-negative num">${conflictCount} việc trùng lịch thi</span>`
                : ""
            }
          </div>
        </div>
        <div class="action-row">
          ${
            opt.history.length
              ? `<button class="btn btn-secondary btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          ${
            !opt.manualMode
              ? `<button class="btn btn-secondary btn-sm" data-action="b-fallback-manual" type="button">Soạn thủ công</button>`
              : ""
          }
          <button class="btn btn-primary btn-sm" data-action="go-preview" type="button">
            Xem trước & Chốt gửi
          </button>
        </div>
      </div>

      ${renderWeekTimeline(opt.tasks)}

      <div class="split-workspace">
        <section class="panel split-transcript">
          <div class="panel-head">
            <h2>Bản chép lời nguồn</h2>
            ${
              opt.activeSourceId
                ? `<button class="text-btn" data-action="b-clear-source" type="button">Bỏ chọn</button>`
                : `<span class="mono">6 lượt</span>`
            }
          </div>
          ${renderTranscript(opt.activeSourceId)}
        </section>

        <div class="task-stack">
          ${opt.tasks
            .map((task, idx) => {
              const conflict = getKhanhExamConflict(task);
              const cardClass = task.ownerGuessed || conflict
                ? "is-danger"
                : task.specGuessed
                ? "is-warning"
                : "";
              const badgeHtml = conflict
                ? `<span class="pill pill-negative">Trùng lịch thi</span>`
                : task.ownerGuessed
                ? `<span class="pill pill-negative">Độ tin cậy thấp</span>`
                : task.specGuessed
                ? `<span class="pill pill-warning">AI đề xuất</span>`
                : `<span class="pill pill-positive">Đã rõ</span>`;

              return `
              <article class="task-card ${cardClass}">
                <div class="task-card-head">
                  <div class="task-title-wrap">
                    <h3>${idx + 1}. ${escapeHtml(task.title)}</h3>
                    ${badgeHtml}
                  </div>
                  <button class="source-btn ${opt.activeSourceId === task.sourceId ? "active" : ""}" data-action="b-highlight-source" data-source-id="${task.sourceId}" type="button">
                    [${task.sourceTime}]
                  </button>
                </div>

                <div class="task-fields">
                  <div class="field field-span-2">
                    <div class="field-label-row">
                      <label for="b-owner-${task.id}">Người phụ trách</label>
                      ${
                        task.ownerGuessed || conflict
                          ? `<button class="source-btn" data-action="b-highlight-source" data-source-id="t4" type="button">Thi T4 [18:05]</button>`
                          : ""
                      }
                    </div>
                    <select class="select ${task.ownerGuessed || conflict ? "field-flag-danger" : ""}" id="b-owner-${task.id}" data-opt="b" data-task-id="${task.id}" data-field="owner">
                      ${CHOTHOP_DATA.owners
                        .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                        .join("")}
                    </select>
                  </div>

                  <div class="field">
                    <label for="b-check-${task.id}">Thời gian nhắc deadline</label>
                    <select class="select ${conflict && conflict.checkIsT4 ? "field-flag-danger" : task.checkGuessed ? "field-flag-warning" : ""}" id="b-check-${task.id}" data-opt="b" data-task-id="${task.id}" data-field="checkIn">
                      ${CHOTHOP_DATA.checkSlots
                        .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                        .join("")}
                    </select>
                  </div>

                  <div class="field">
                    <label for="b-due-${task.id}">Deadline</label>
                    <select class="select ${conflict && conflict.dueIsT4 ? "field-flag-danger" : ""}" id="b-due-${task.id}" data-opt="b" data-task-id="${task.id}" data-field="deadline">
                      ${CHOTHOP_DATA.deadlines
                        .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                        .join("")}
                    </select>
                  </div>

                  <div class="field field-span-4">
                    <div class="field-label-row">
                      <label for="b-spec-${task.id}">Mô tả & công cụ</label>
                      ${
                        task.specGuessed
                          ? `<span class="pill pill-warning">${escapeHtml(task.specGuessNote)}</span>`
                          : ""
                      }
                    </div>
                    <input class="input ${task.specGuessed ? "field-flag-warning" : ""}" id="b-spec-${task.id}" type="text" value="${escapeHtml(task.spec)}" data-opt="b" data-task-id="${task.id}" data-field="spec">
                  </div>
                </div>

                ${
                  conflict
                    ? `
                  <div class="linter-box linter-danger">
                    <span>${escapeHtml(conflict.message)} · đổi người hoặc dời mốc sang T5</span>
                  </div>
                `
                    : ""
                }

                ${
                  (task.specGuessed || task.ownerGuessed) && task.chips && task.chips.length
                    ? `
                  <div class="chip-row">
                    ${task.chips
                      .map(
                        (chip, cIdx) => `
                      <button class="chip" data-action="b-apply-chip" data-task-id="${task.id}" data-chip-idx="${cIdx}" type="button">
                        ${escapeHtml(chip.label)}
                      </button>
                    `
                      )
                      .join("")}
                    <button class="chip chip-dismiss" data-action="b-reject-guess" data-task-id="${task.id}" type="button">
                      Từ chối gợi ý
                    </button>
                  </div>
                `
                    : ""
                }
              </article>
            `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  /* Screen 2 — Option C: Autonomous Agent + Exception Hold */
  function renderScreen2C() {
    const opt = state.opts.c;
    const autoTasks = opt.tasks.filter((t) => t.queue === "auto");
    const holdTasks = opt.tasks.filter((t) => t.queue === "hold");
    const conflictingAutoTasks = autoTasks.filter((t) => Boolean(getKhanhExamConflict(t)));
    const hasBlockedAutoConflict = conflictingAutoTasks.length > 0 && !opt.conflictOverrideConfirmed;

    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>Phân công tuần 2</h1>
            <span class="pill ${opt.manualAll ? "pill-neutral" : conflictingAutoTasks.length ? "pill-negative" : "pill-positive"}">
              ${
                opt.manualAll
                  ? "Duyệt tay toàn bộ"
                  : conflictingAutoTasks.length
                  ? `${conflictingAutoTasks.length} việc trùng lịch T4`
                  : "Agent tự động"
              }
            </span>
          </div>
        </div>
        <div class="action-row">
          ${
            opt.history.length
              ? `<button class="btn btn-secondary btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          ${
            !opt.manualAll
              ? `<button class="btn btn-secondary btn-sm" data-action="c-manual-all" type="button">Duyệt tay toàn bộ</button>`
              : ""
          }
          <button class="btn btn-primary btn-sm" data-action="c-send-now" type="button" ${autoTasks.length ? "" : "disabled"}>
            Gửi ngay (${autoTasks.length})
          </button>
        </div>
      </div>

      ${
        !opt.manualAll
          ? `
        <div class="agent-bar ${hasBlockedAutoConflict ? "is-conflict" : opt.paused ? "is-paused" : ""}">
          <div class="agent-bar-left">
            <span class="countdown-box" id="agentCountdownValue">
              ${
                hasBlockedAutoConflict
                  ? "Chặn tự gửi"
                  : opt.paused
                  ? "Đã tạm dừng"
                  : formatCountdown(opt.secondsLeft)
              }
            </span>
            <strong>${
              hasBlockedAutoConflict
                ? `Phát hiện việc giao Khánh trùng lịch thi Thứ Tư · Agent đã khóa tự gửi để chờ bạn xác nhận`
                : opt.paused
                ? `Đã dừng tự gửi · ${autoTasks.length} việc sẵn sàng, ${holdTasks.length} tạm giữ`
                : `Tự gửi ${autoTasks.length} việc & cài lịch nhắc · ${holdTasks.length} việc đang tạm giữ`
            }</strong>
          </div>
          <div class="action-row">
            <button class="btn ${opt.paused || hasBlockedAutoConflict ? "btn-accent" : "btn-danger-outline"} btn-sm" data-action="c-toggle-pause" type="button">
              ${opt.paused || hasBlockedAutoConflict ? "Tiếp tục đếm ngược" : "Tạm dừng gửi"}
            </button>
          </div>
        </div>
      `
          : ""
      }

      ${renderWeekTimeline(opt.tasks)}

      <section class="queue-section">
        <div class="queue-head">
          <h2>${opt.manualAll ? `Danh sách chờ duyệt tay (${autoTasks.length})` : `Tự gửi & Nhắc deadline (${autoTasks.length})`}</h2>
        </div>

        ${
          autoTasks.length
            ? autoTasks.map((task) => renderOptionCAutoRow(task, opt)).join("")
            : `<div class="panel-muted">Chưa có đầu việc nào trong hàng chờ gửi.</div>`
        }
      </section>

      ${
        holdTasks.length
          ? `
        <section class="queue-section">
          <div class="queue-head">
            <h2>Tạm giữ · Cần bạn chốt (${holdTasks.length})</h2>
          </div>
          ${holdTasks.map((task) => renderOptionCHoldCard(task, opt)).join("")}
        </section>
      `
          : ""
      }

      ${opt.conflictDialogMode ? renderOptionCConflictModal(opt, conflictingAutoTasks) : ""}
    `;
  }

  function renderOptionCConflictModal(opt, conflictingAutoTasks) {
    const mode = opt.conflictDialogMode;
    let targetTasks = conflictingAutoTasks;
    if (mode === "approve-hold" && opt.conflictDialogTaskId) {
      const heldTask = opt.tasks.find((t) => t.id === opt.conflictDialogTaskId);
      targetTasks = heldTask ? [heldTask] : [];
    }
    if (!targetTasks.length) return "";

    const examQuote = getTranscriptById("t4");
    const headingText =
      mode === "approve-hold"
        ? "Cảnh báo trùng lịch trước khi đưa lên hàng gửi"
        : mode === "resume-auto"
        ? "Cảnh báo trùng lịch trước khi bật lại tự gửi"
        : "Cảnh báo trùng lịch trước khi đẩy phân công";

    const leadText =
      mode === "approve-hold"
        ? "Đầu việc này đang giao cho Khánh vào ngày Thứ Tư — ngày Khánh đã báo bận thi giữa kỳ cả ngày:"
        : mode === "resume-auto"
        ? "Hàng chờ tự động đang chứa đầu việc giao cho Khánh vào ngày Thứ Tư (Khánh bận thi cả ngày):"
        : "Trước khi đẩy lên nhóm chat, hệ thống phát hiện đầu việc giao cho Khánh trùng ngày bận cả ngày Thứ Tư:";

    return `
      <div class="conflict-modal-backdrop" data-action="c-backdrop-close" role="presentation">
        <section class="conflict-modal" role="alertdialog" aria-modal="true" aria-labelledby="conflictModalTitle">
          <div class="conflict-modal-head">
            <div class="title-line">
              <h2 id="conflictModalTitle">${escapeHtml(headingText)}</h2>
              <span class="pill pill-negative">Khánh bận cả ngày T4</span>
            </div>
          </div>

          <div class="conflict-modal-body">
            <p class="conflict-lead">${escapeHtml(leadText)}</p>

            <div class="conflict-task-list">
              ${targetTasks
                .map((t) => {
                  const c = getKhanhExamConflict(t);
                  return `
                    <div class="conflict-task-item">
                      <div class="chat-task-top">
                        <strong>${escapeHtml(t.title)}</strong>
                        <span class="pill pill-negative">${escapeHtml(c ? c.slotSummary : "Thứ Tư")}</span>
                      </div>
                      <div class="roster-meta">Người nhận: <strong>${escapeHtml(t.owner)}</strong> · Mô tả: ${escapeHtml(t.spec || "—")}</div>
                    </div>
                  `;
                })
                .join("")}
            </div>

            <div class="quote-drawer">
              <span class="mono">[${examQuote.time}]</span>
              <strong>${escapeHtml(examQuote.speaker)}:</strong> "${escapeHtml(examQuote.text)}"
            </div>
          </div>

          <div class="conflict-modal-actions">
            ${
              mode === "approve-hold"
                ? `
              <button class="btn btn-primary btn-sm" data-action="c-close-conflict-dialog" type="button">
                Quay lại đổi lịch / người nhận
              </button>
              <button class="btn btn-danger-outline btn-sm" data-action="c-confirm-approve-hold" type="button">
                Vẫn đưa lên hàng gửi
              </button>
            `
                : `
              <button class="btn btn-primary btn-sm" data-action="c-resolve-conflict" type="button">
                Quay lại đổi lịch / người nhận
              </button>
              <button class="btn btn-secondary btn-sm" data-action="c-hold-conflicting" type="button">
                Chuyển về Tạm giữ
              </button>
              <button class="btn btn-danger-outline btn-sm" data-action="${
                mode === "resume-auto" ? "c-confirm-force-resume" : "c-confirm-force-send"
              }" type="button">
                ${mode === "resume-auto" ? "Vẫn bật tự gửi" : "Vẫn đẩy lên nhóm chat"}
              </button>
            `
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderOptionCAutoRow(task, opt) {
    const conflict = getKhanhExamConflict(task);
    const pillClass = conflict
      ? "pill-negative"
      : task.confidence === "high"
      ? "pill-positive"
      : task.confidence === "medium"
      ? "pill-warning"
      : "pill-neutral";
    const badgeLabel = conflict ? "Trùng lịch T4" : task.badge;
    const rowStateClass = conflict
      ? "is-danger"
      : task.confidence === "medium"
      ? "is-warning"
      : "";
    const activeSourceId =
      opt.openQuoteTaskId === task.id ? opt.openQuoteSourceId || task.sourceId : null;
    const quoteObj = activeSourceId ? getTranscriptById(activeSourceId) : null;

    return `
      <article class="queue-row ${rowStateClass}" id="c-row-${task.id}">
        <div class="queue-row-top">
          <div class="queue-summary">
            <h3>${escapeHtml(task.title)}</h3>
            <span class="pill ${pillClass}">${escapeHtml(badgeLabel)}</span>
            ${
              !conflict && task.note
                ? `<span class="roster-meta">${escapeHtml(task.note)}</span>`
                : ""
            }
          </div>
          <div class="action-row">
            <button class="source-btn ${opt.openQuoteTaskId === task.id && activeSourceId === task.sourceId ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${task.sourceId}" type="button">
              [${task.sourceTime}]
            </button>
            <button class="btn btn-secondary btn-sm" data-action="c-toggle-edit" data-task-id="${task.id}" type="button">
              ${task.editing ? "Xong" : "Sửa"}
            </button>
            ${
              !opt.manualAll
                ? `<button class="text-btn" data-action="c-move-hold" data-task-id="${task.id}" type="button">Giữ lại</button>`
                : ""
            }
          </div>
        </div>

        ${
          task.editing
            ? `
          <div class="task-fields">
            <div class="field">
              <label for="c-owner-${task.id}">Người phụ trách</label>
              <select class="select ${conflict ? "field-flag-danger" : ""}" id="c-owner-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="owner">
                ${CHOTHOP_DATA.owners
                  .filter((o) => !o.includes("Chưa chốt"))
                  .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="c-check-${task.id}">Thời gian nhắc deadline</label>
              <select class="select ${conflict && conflict.checkIsT4 ? "field-flag-danger" : ""}" id="c-check-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="checkIn">
                ${CHOTHOP_DATA.checkSlots
                  .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Không nhắc —"}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="c-due-${task.id}">Deadline</label>
              <select class="select ${conflict && conflict.dueIsT4 ? "field-flag-danger" : ""}" id="c-due-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="deadline">
                ${CHOTHOP_DATA.deadlines
                  .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="c-dur-${task.id}">Thời lượng</label>
              <input class="input num" id="c-dur-${task.id}" type="text" value="${escapeHtml(task.duration)}" data-opt="c" data-task-id="${task.id}" data-field="duration">
            </div>
            <div class="field field-span-4">
              <label for="c-spec-${task.id}">Mô tả & công cụ</label>
              <input class="input" id="c-spec-${task.id}" type="text" value="${escapeHtml(task.spec)}" data-opt="c" data-task-id="${task.id}" data-field="spec">
            </div>
          </div>
        `
            : `
          <div class="queue-meta-strip">
            <span>Người nhận: <strong>${escapeHtml(task.owner)}</strong></span>
            <span>Công cụ / đầu ra: <strong>${escapeHtml(task.spec)}</strong></span>
            <span class="num">Thời gian nhắc deadline: <strong>${escapeHtml(task.checkIn || "—")}</strong></span>
            <span class="num">Hạn: <strong>${escapeHtml(task.deadline)}</strong></span>
          </div>
        `
        }

        ${
          conflict
            ? `
          <div class="linter-box linter-danger">
            <span>${escapeHtml(conflict.message)}</span>
            <div class="linter-actions">
              <button class="source-btn ${opt.openQuoteTaskId === task.id && activeSourceId === conflict.sourceId ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${conflict.sourceId}" type="button">[${conflict.sourceTime}]</button>
              ${
                !task.editing
                  ? `<button class="text-btn" data-action="c-toggle-edit" data-task-id="${task.id}" type="button">Đổi lịch</button>`
                  : ""
              }
            </div>
          </div>
        `
            : ""
        }

        ${
          quoteObj
            ? `<div class="quote-drawer"><span class="mono">[${quoteObj.time}]</span> <strong>${escapeHtml(quoteObj.speaker)}:</strong> "${escapeHtml(quoteObj.text)}"</div>`
            : ""
        }
      </article>
    `;
  }

  function renderOptionCHoldCard(task, opt) {
    const conflict = getKhanhExamConflict(task);
    const activeSourceId =
      opt.openQuoteTaskId === task.id ? opt.openQuoteSourceId || task.sourceId : null;
    const quoteObj = activeSourceId ? getTranscriptById(activeSourceId) : null;
    const ownerReady = task.owner && !task.owner.includes("Chưa chốt");

    return `
      <article class="hold-card" id="c-hold-${task.id}">
        <div class="queue-row-top">
          <div class="queue-summary">
            <h3>${escapeHtml(task.title)}</h3>
            <span class="pill pill-negative">${conflict ? "Trùng lịch T4" : "Không tự gửi"}</span>
            <span class="roster-meta">${escapeHtml(task.note)}</span>
          </div>
          <div class="action-row">
            <button class="source-btn ${opt.openQuoteTaskId === task.id && activeSourceId === task.sourceId ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${task.sourceId}" type="button">
              [${task.sourceTime}]
            </button>
          </div>
        </div>

        <div class="task-fields">
          <div class="field field-span-2">
            <label for="c-hold-owner-${task.id}">Chọn 1 người phụ trách</label>
            <select class="select ${!ownerReady || conflict ? "field-flag-danger" : ""}" id="c-hold-owner-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="owner">
              ${CHOTHOP_DATA.owners
                .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-hold-check-${task.id}">Thời gian nhắc deadline</label>
            <select class="select ${conflict && conflict.checkIsT4 ? "field-flag-danger" : ""}" id="c-hold-check-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="checkIn">
              ${CHOTHOP_DATA.checkSlots
                .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-hold-due-${task.id}">Deadline</label>
            <select class="select ${conflict && conflict.dueIsT4 ? "field-flag-danger" : ""}" id="c-hold-due-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="deadline">
              ${CHOTHOP_DATA.deadlines
                .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                .join("")}
            </select>
          </div>
        </div>

        ${
          conflict
            ? `
          <div class="linter-box linter-danger">
            <span>${escapeHtml(conflict.message)}</span>
            <div class="linter-actions">
              <button class="source-btn ${opt.openQuoteTaskId === task.id && activeSourceId === conflict.sourceId ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${conflict.sourceId}" type="button">[${conflict.sourceTime}]</button>
            </div>
          </div>
        `
            : ""
        }

        ${
          quoteObj
            ? `<div class="quote-drawer"><span class="mono">[${quoteObj.time}]</span> <strong>${escapeHtml(quoteObj.speaker)}:</strong> "${escapeHtml(quoteObj.text)}"</div>`
            : ""
        }

        <div class="action-row">
          <button class="btn ${conflict ? "btn-danger-outline" : "btn-primary"} btn-sm" data-action="c-approve-hold" data-task-id="${task.id}" type="button" ${ownerReady ? "" : "disabled"}>
            ${conflict ? "Đưa vào hàng gửi (Trùng lịch T4)" : "Duyệt vào hàng gửi"}
          </button>
          <button class="text-btn" data-action="c-skip-hold" data-task-id="${task.id}" type="button">
            Bỏ qua việc này
          </button>
        </div>
      </article>
    `;
  }

  function getMemberByName(name) {
    return (
      CHOTHOP_DATA.members.find((m) => m.name === name) || {
        name: name || "Thành viên",
        email: "nhom@nhom.edu.vn",
        avatarClass: "avatar-minh",
        initial: (name || "N").charAt(0).toUpperCase()
      }
    );
  }

  function buildPlainCopyText(tasks) {
    const lines = [
      "[Nhóm Đồ án AI] Chốt phân công tuần 2 · Review Mentor T6 17:00",
      ""
    ];
    tasks.forEach((t, idx) => {
      lines.push(
        `${idx + 1}. ${t.title} — @${t.owner} | ${t.spec || "—"} | Nhắc: ${t.checkIn || "Chưa đặt"} | Hạn: ${t.deadline}`
      );
    });
    return lines.join("\n");
  }

  function renderDeliveryCard(optKey, opt, sentTasks, heldTasks) {
    const isEmail = state.deliveryChannel === "email";
    const isAutoC = optKey === "c" && opt.dispatchedByAuto;
    const senderText = isAutoC
      ? "Bot ChốtHọp (tự động thay mặt Minh)"
      : "Minh · minh@nhom.edu.vn";
    const toEmails = CHOTHOP_DATA.members
      .slice(1)
      .map((m) => `${m.name} <${m.email}>`)
      .join(", ");

    const headTitle = isEmail
      ? "Email phân công tuần 2"
      : "#do-an-ai · Discord / Teams";

    const headerBar = `
      <div class="chat-preview-head">
        <strong>${escapeHtml(headTitle)}</strong>
        <div class="action-row">
          <div class="channel-switch" role="tablist" aria-label="Kênh gửi">
            <button class="channel-btn ${isEmail ? "active" : ""}" data-action="set-channel" data-channel="email" type="button">Email</button>
            <button class="channel-btn ${!isEmail ? "active" : ""}" data-action="set-channel" data-channel="chat" type="button">Discord / Teams</button>
          </div>
          <button class="btn btn-secondary btn-sm" data-action="copy-summary" type="button">Sao chép tin</button>
        </div>
      </div>
    `;

    const heldBanner = heldTasks.length
      ? `
        <div class="linter-box linter-danger">
          <span>Chưa gửi: ${heldTasks.map((t) => escapeHtml(t.title)).join(", ")} (đang giữ chờ chốt)</span>
          <button class="btn btn-secondary btn-sm" data-action="back-to-edit" type="button">Xử lý ngay</button>
        </div>
      `
      : "";

    if (isEmail) {
      return `
        <section class="chat-preview">
          ${headerBar}
          <div class="email-meta">
            <div class="email-meta-row">
              <span class="email-meta-label">Từ</span>
              <span class="email-meta-val">${escapeHtml(senderText)}</span>
            </div>
            <div class="email-meta-row">
              <span class="email-meta-label">Tới</span>
              <span class="email-meta-val">${escapeHtml(toEmails)}</span>
            </div>
            <div class="email-meta-row">
              <span class="email-meta-label">Tiêu đề</span>
              <span class="email-meta-val"><strong>[Đồ án AI] Chốt phân công tuần 2 · Review Mentor T6 17:00</strong></span>
            </div>
          </div>
          <div class="chat-preview-body">
            ${sentTasks
              .map(
                (t, idx) => {
                  const sentConflict = getKhanhExamConflict(t);
                  return `
              <div class="chat-task-item">
                <div class="chat-task-top">
                  <strong>${idx + 1}. ${escapeHtml(t.title)}</strong>
                  <div class="action-row">
                    ${sentConflict ? `<span class="pill pill-warning">Giao vào T4 (Khánh thi)</span>` : ""}
                    <span class="pill ${t.owner.includes("Chưa chốt") ? "pill-negative" : "pill-neutral"}">${escapeHtml(t.owner)}</span>
                  </div>
                </div>
                <div>${escapeHtml(t.spec || "—")}</div>
                <div class="chat-task-meta num">
                  <span>Thời gian nhắc deadline: <strong>${escapeHtml(t.checkIn || "Chưa đặt")}</strong></span>
                  <span>Deadline: <strong>${escapeHtml(t.deadline)}</strong></span>
                  ${t.duration ? `<span>Thời lượng: <strong>${escapeHtml(t.duration)}</strong></span>` : ""}
                </div>
              </div>
            `;
                }
              )
              .join("")}
            ${heldBanner}
          </div>
        </section>
      `;
    }

    return `
      <section class="chat-preview">
        ${headerBar}
        <div class="chat-thread">
          <div class="chat-bubble">
            <div class="chat-bubble-head">
              <span class="chat-sender">
                <span class="avatar avatar-minh" aria-hidden="true">${isAutoC ? "B" : "M"}</span>
                <span>${escapeHtml(isAutoC ? "Bot ChốtHọp" : "Minh (Bạn)")}</span>
                <span class="mono">20:32</span>
              </span>
              <span class="pill pill-neutral">Đã ghim</span>
            </div>
            ${sentTasks
              .map(
                (t, idx) => `
              <div class="chat-task-item">
                <div class="chat-task-top">
                  <span><strong>${idx + 1}. ${escapeHtml(t.title)}</strong> · <span class="mention">@${escapeHtml(t.owner)}</span></span>
                  <span class="mono">Hạn ${escapeHtml(t.deadline)}</span>
                </div>
                <div>${escapeHtml(t.spec || "—")}</div>
                <div class="chat-task-meta num">
                  <span>Nhắc tự động: <strong>${escapeHtml(t.checkIn || "Chưa đặt")}</strong></span>
                </div>
              </div>
            `
              )
              .join("")}
            <div class="reminder-reply-row">
              <button class="btn btn-secondary btn-sm" data-action="sim-reply" data-reply="Đã xác nhận nhận việc" type="button">Đã nhận việc (0/${sentTasks.length})</button>
            </div>
          </div>
          ${heldBanner}
        </div>
      </section>
    `;
  }

  function renderReminderPreviewCard(sentTasks) {
    const isEmail = state.deliveryChannel === "email";
    const scheduledCount = sentTasks.filter((t) => Boolean(t.checkIn)).length;
    const safeIdx = Math.min(state.previewReminderIdx, Math.max(0, sentTasks.length - 1));
    const task = sentTasks[safeIdx];

    if (!task) return "";

    const member = getMemberByName(task.owner);
    const hasReminder = Boolean(task.checkIn);

    const tabsHtml = `
      <div class="reminder-tabs">
        ${sentTasks
          .map((t, idx) => {
            const label = t.checkIn
              ? `${t.checkIn} · ${t.owner}`
              : `Chưa đặt · ${t.owner}`;
            return `
              <button class="reminder-tab ${idx === safeIdx ? "active" : ""} ${t.checkIn ? "" : "is-missing"}" data-action="select-reminder-tab" data-idx="${idx}" type="button">
                <span class="num">${escapeHtml(label)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;

    let bodyHtml = "";
    if (!hasReminder) {
      bodyHtml = `
        <div class="reminder-body">
          <div class="linter-box linter-warning">
            <span>Chưa đặt thời gian nhắc deadline cho <strong>${escapeHtml(task.owner)}</strong> — sẽ không gửi thông báo nhắc tự động.</span>
            <button class="btn btn-secondary btn-sm" data-action="back-to-edit" type="button">Đặt giờ nhắc</button>
          </div>
        </div>
      `;
    } else if (isEmail) {
      bodyHtml = `
        <div class="email-meta">
          <div class="email-meta-row">
            <span class="email-meta-label">Gửi lúc</span>
            <span class="email-meta-val num"><strong>${escapeHtml(task.checkIn)}</strong> · Tự động đính kèm lịch Google (.ics)</span>
          </div>
          <div class="email-meta-row">
            <span class="email-meta-label">Tới</span>
            <span class="email-meta-val">${escapeHtml(member.name)} &lt;${escapeHtml(member.email)}&gt; · CC: Minh</span>
          </div>
          <div class="email-meta-row">
            <span class="email-meta-label">Tiêu đề</span>
            <span class="email-meta-val"><strong>[Nhắc deadline] ${escapeHtml(task.title)} — Hạn ${escapeHtml(task.deadline)}</strong></span>
          </div>
        </div>
        <div class="reminder-body">
          <p class="reminder-copy">
            Chào <strong>${escapeHtml(task.owner)}</strong>, sắp tới hạn <strong>${escapeHtml(task.deadline)}</strong> cho mục <strong>${escapeHtml(task.title)}</strong> (${escapeHtml(task.spec || "—")}). Cập nhật nhanh trạng thái để nhóm bám tiến độ:
          </p>
          <div class="reminder-reply-row">
            <button class="btn btn-secondary btn-sm" data-action="sim-reply" data-reply="Đúng tiến độ" type="button">Đúng tiến độ</button>
            <button class="btn btn-danger-outline btn-sm" data-action="sim-reply" data-reply="Đang kẹt · Đã báo Minh" type="button">Đang kẹt · Báo Minh</button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="chat-thread">
          <div class="chat-bubble">
            <div class="chat-bubble-head">
              <span class="chat-sender">
                <span class="avatar avatar-minh" aria-hidden="true">B</span>
                <span>Bot ChốtHọp</span>
                <span class="mono">${escapeHtml(task.checkIn)}</span>
              </span>
              <span class="pill pill-neutral">#do-an-ai</span>
            </div>
            <p class="reminder-copy">
              <span class="mention">@${escapeHtml(task.owner)}</span> đến giờ nhắc deadline: <strong>${escapeHtml(task.title)}</strong> (${escapeHtml(task.spec || "—")}) · Hạn <strong>${escapeHtml(task.deadline)}</strong>.
            </p>
            <div class="reminder-reply-row">
              <button class="btn btn-secondary btn-sm" data-action="sim-reply" data-reply="Đúng tiến độ" type="button">Đúng tiến độ</button>
              <button class="btn btn-danger-outline btn-sm" data-action="sim-reply" data-reply="Đang kẹt · Đã báo Minh" type="button">Đang kẹt · Báo Minh</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <section class="chat-preview">
        <div class="chat-preview-head">
          <strong>${isEmail ? "Xem trước Email nhắc deadline tự động" : "Xem trước Bot nhắc deadline tự động"}</strong>
          <span class="pill ${scheduledCount === sentTasks.length ? "pill-positive" : "pill-warning"} num">
            ${scheduledCount}/${sentTasks.length} lịch nhắc
          </span>
        </div>
        ${tabsHtml}
        ${bodyHtml}
      </section>
    `;
  }

  /* Screen 3 — Result / User Decision & Recovery (Unified across A, B, C) */
  function renderScreen3(optKey) {
    const opt = state.opts[optKey];
    const nextOpt = getNextOptionId();
    const sentTasks =
      optKey === "c"
        ? opt.tasks.filter((t) => t.queue === "auto")
        : opt.tasks;
    const heldTasks =
      optKey === "c"
        ? opt.tasks.filter((t) => t.queue === "hold")
        : [];
    const scheduledCount = sentTasks.filter((t) => Boolean(t.checkIn)).length;
    const isEmail = state.deliveryChannel === "email";
    const channelLabel = isEmail ? "Email" : "kênh #do-an-ai";

    const isSent = opt.resultMode === "sent";
    const isRecalled = opt.resultMode === "recalled";

    let bannerClass = "status-banner-preview";
    let bannerText = isEmail
      ? `Xem trước Email phân công & ${scheduledCount} lịch nhắc tự động`
      : `Xem trước tin nhắn #do-an-ai & ${scheduledCount} lịch nhắc tự động`;
    if (isSent) {
      bannerClass = "status-banner-sent";
      bannerText =
        optKey === "c" && opt.dispatchedByAuto
          ? `Agent đã gửi ${sentTasks.length}/${opt.tasks.length} việc qua ${channelLabel} & đặt ${scheduledCount} lịch nhắc${heldTasks.length ? ` · ${heldTasks.length} việc đang giữ lại` : ""}`
          : `Đã gửi ${sentTasks.length} việc qua ${channelLabel} & đặt ${scheduledCount} lịch nhắc tự động`;
    } else if (isRecalled) {
      bannerClass = "status-banner-recalled";
      bannerText = `Đã thu hồi bản gửi & hủy lịch nhắc tự động`;
    }

    return `
      <div class="title-row">
        <div class="title-block">
          <div class="title-line">
            <h1>${isSent ? "Đã gửi phân công & đặt lịch nhắc" : isRecalled ? "Đã thu hồi" : "Xác nhận trước khi gửi"}</h1>
          </div>
        </div>
        <div class="action-row">
          ${
            !isSent
              ? `
            <button class="btn btn-secondary btn-sm" data-action="back-to-edit" type="button">Quay lại chỉnh sửa</button>
            <button class="btn btn-primary btn-sm" data-action="confirm-send" type="button">
              ${isEmail ? "Gửi Email & đặt lịch nhắc" : "Gửi kênh chat & đặt lịch nhắc"}
            </button>
          `
              : ""
          }
        </div>
      </div>

      <div class="status-banner ${bannerClass}">
        <strong>${escapeHtml(bannerText)}</strong>
        ${
          state.deleteAfterSend && isSent
            ? `<span class="pill pill-neutral">Đã xóa bản ghi gốc</span>`
            : ""
        }
      </div>

      <div class="result-grid">
        <div class="result-main">
          ${renderDeliveryCard(optKey, opt, sentTasks, heldTasks)}
        </div>

        <div class="result-side">
          ${renderReminderPreviewCard(sentTasks)}

          <aside class="recovery-panel">
            <h3>Kiểm soát & Phục hồi</h3>
            <div class="recovery-actions">
              ${
                isSent
                  ? `<button class="btn btn-danger-outline" data-action="recall-send" type="button">Thu hồi & Hủy lịch nhắc</button>`
                  : ""
              }
              <button class="btn btn-secondary" data-action="back-to-edit" type="button">
                Chỉnh sửa lại phân công
              </button>
              ${
                isSent && isAllCompleted()
                  ? `<button class="btn btn-primary" data-action="go-compare" type="button">
                      So sánh & Chọn A / B / C
                    </button>`
                  : isSent && nextOpt
                  ? `<button class="btn btn-primary" data-action="advance-next" data-opt="${nextOpt}" type="button">
                      Sang lượt ${getCurrentTurnNumber() + 1} / 3
                    </button>`
                  : ""
              }
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function renderSidebarAndTabs() {
    const seq = getSequence();
    const sidebar = document.getElementById("sidebar");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const sidebarNav = document.getElementById("sidebarOptNav");
    const sidebarNavLabel = document.getElementById("sidebarNavLabel");
    const mobileTabs = document.getElementById("mobileOptTabs");
    const sheet = document.getElementById("mainSheet");

    const isIntro = state.view === "intro";
    sidebar.hidden = isIntro;
    mobileMenuBtn.hidden = isIntro;
    mobileTabs.hidden = isIntro;
    sheet.classList.toggle("is-intro", isIntro);

    if (isIntro) return;

    const unlocked = canBrowseOptions();

    if (unlocked) {
      sidebarNavLabel.textContent = "Chọn & xem lại A / B / C";
      sidebarNav.innerHTML =
        seq
          .map((optId, idx) => {
            const meta = CHOTHOP_DATA.optionsMeta[optId];
            const isActive = state.view === "option" && state.currentOpt === optId;
            const isDone = state.opts[optId].completed;
            return `
              <button class="nav-item ${isActive ? "active" : ""}" data-action="switch-opt" data-opt="${optId}" type="button">
                <span class="nav-item-main">
                  <span class="nav-order-tag">${idx + 1}.</span>
                  <span>${escapeHtml(meta.code)}</span>
                </span>
                ${isDone ? `<span class="nav-done-dot" aria-label="Đã xong"></span>` : ""}
              </button>
            `;
          })
          .join("") +
        `
          <button class="nav-item ${state.view === "compare" ? "active" : ""}" data-action="go-compare" type="button">
            <span class="nav-item-main">
              <span>So sánh & Chọn</span>
            </span>
          </button>
        `;

      mobileTabs.innerHTML =
        seq
          .map((optId) => {
            const meta = CHOTHOP_DATA.optionsMeta[optId];
            const isActive = state.view === "option" && state.currentOpt === optId;
            return `
              <button class="btn btn-sm ${isActive ? "btn-primary" : "btn-secondary"}" data-action="switch-opt" data-opt="${optId}" type="button">
                ${escapeHtml(meta.code.replace("Option ", ""))}
              </button>
            `;
          })
          .join("") +
        `
          <button class="btn btn-sm ${state.view === "compare" ? "btn-primary" : "btn-secondary"}" data-action="go-compare" type="button">
            Chọn
          </button>
        `;
    } else {
      const doneCount = getCompletedCount();
      sidebarNavLabel.textContent = `Tiến độ (${doneCount}/3)`;
      sidebarNav.innerHTML = seq
        .map((optId, idx) => {
          const isCurrent = state.currentOpt === optId;
          const isDone = state.opts[optId].completed;
          const statusText = isDone ? "Xong" : isCurrent ? "Đang làm" : "Chưa mở";
          const rowClass = isCurrent ? "is-current" : isDone ? "is-done" : "";
          return `
            <div class="progress-step ${rowClass}" aria-current="${isCurrent ? "step" : "false"}">
              <span class="nav-item-main">
                <span class="nav-order-tag">${idx + 1}.</span>
                <span>Lượt ${idx + 1}</span>
              </span>
              <span class="progress-state-label">${statusText}</span>
            </div>
          `;
        })
        .join("");

      mobileTabs.innerHTML = `<span class="mobile-progress-pill num">Lượt ${getCurrentTurnNumber()} / 3</span>`;
    }

    const rosterList = document.getElementById("rosterList");
    rosterList.innerHTML = CHOTHOP_DATA.members
      .map(
        (m) => `
        <li class="roster-row">
          <div class="roster-person">
            <span class="avatar ${m.avatarClass}" aria-hidden="true">${m.initial}</span>
            <div>
              <div class="roster-name">${escapeHtml(m.name)}</div>
              <div class="roster-meta">${escapeHtml(m.role)}</div>
            </div>
          </div>
          ${m.flag ? `<span class="roster-flag">${escapeHtml(m.flag)}</span>` : ""}
        </li>
      `
      )
      .join("");
  }

  function renderStepBar() {
    const stepBar = document.getElementById("stepBar");
    if (state.view !== "option") {
      stepBar.hidden = true;
      stepBar.innerHTML = "";
      return;
    }

    stepBar.hidden = false;
    const optKey = state.currentOpt;
    const opt = state.opts[optKey];
    const meta = CHOTHOP_DATA.optionsMeta[optKey];

    const steps = [
      { id: 1, label: "1. Cuộc họp" },
      { id: 2, label: "2. Chốt việc" },
      { id: 3, label: "3. Kết quả" }
    ];

    const rightTag = canBrowseOptions()
      ? meta.code
      : `Lượt ${getCurrentTurnNumber()} / 3`;

    stepBar.innerHTML = `
      <div class="step-tabs">
        ${steps
          .map(
            (s) => `
          <button
            class="step-tab ${opt.step === s.id ? "active" : ""}"
            data-action="goto-step"
            data-step="${s.id}"
            type="button"
            ${s.id === 3 && !opt.completed && opt.step < 3 ? "disabled" : ""}
          >
            ${s.label}
          </button>
        `
          )
          .join("")}
      </div>
      <span class="step-right-tag num">${escapeHtml(rightTag)}</span>
    `;
  }

  function renderFacilitatorDrawer() {
    const backdrop = document.getElementById("facilitatorBackdrop");
    backdrop.hidden = !state.facilitatorOpen;
    if (!state.facilitatorOpen) return;

    const meta = CHOTHOP_DATA.optionsMeta[state.currentOpt];
    const body = document.getElementById("facilitatorBody");
    body.innerHTML = `
      <div class="fac-block">
        <h3>Chọn thứ tự luân phiên phiên test</h3>
        <div class="order-btn-row">
          ${Object.entries(CHOTHOP_DATA.orderPresets)
            .map(
              ([key, preset]) => `
            <button class="btn btn-sm ${state.orderKey === key ? "btn-primary" : "btn-secondary"}" data-action="set-order" data-order="${key}" type="button">
              ${escapeHtml(preset.label)}
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="fac-block">
        <h3>Chế độ điều phối</h3>
        <div class="order-btn-row">
          <button class="btn btn-sm btn-secondary" data-action="toggle-unlock" type="button">
            ${state.unlockAll ? "Khóa lại tuần tự 1→2→3" : "Mở khóa nhanh A / B / C"}
          </button>
          <button class="btn btn-sm btn-secondary" data-action="go-intro" type="button">
            Về màn dẫn dắt
          </button>
        </div>
      </div>

      <div class="fac-block">
        <h3>${escapeHtml(meta.code)} · Phụ trách: ${escapeHtml(meta.owner)}</h3>
        <p><strong>Kỳ vọng hành vi:</strong> ${escapeHtml(meta.annotation.expect)}</p>
      </div>

      <div class="fac-block">
        <h3>Điểm nóng cần quan sát</h3>
        <ul>
          ${meta.annotation.watch.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}
        </ul>
      </div>

      <div class="fac-block">
        <h3>Cấm giải thích mớm lời</h3>
        <ul>
          ${meta.annotation.doNotExplain.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </div>

      <div class="fac-block">
        <h3>Outcome Task (đọc nguyên văn cho cả A/B/C)</h3>
        <p>${escapeHtml(CHOTHOP_DATA.outcomeTaskPrompt)}</p>
      </div>

      <div class="fac-block">
        <h3>3 câu hỏi cứu hộ</h3>
        <ul>
          ${CHOTHOP_DATA.rescueQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function render() {
    renderSidebarAndTabs();
    renderStepBar();

    const root = document.getElementById("screenRoot");

    if (state.view === "intro") {
      root.innerHTML = renderIntroScreen();
    } else if (state.view === "compare") {
      root.innerHTML = renderCompareScreen();
    } else {
      const optKey = state.currentOpt;
      const opt = state.opts[optKey];
      if (opt.step === 1) {
        root.innerHTML = renderScreen1(optKey);
      } else if (opt.step === 2) {
        if (optKey === "a") root.innerHTML = renderScreen2A();
        else if (optKey === "b") root.innerHTML = renderScreen2B();
        else root.innerHTML = renderScreen2C();
      } else {
        root.innerHTML = renderScreen3(optKey);
      }
    }

    renderFacilitatorDrawer();
    syncCountdown();

    const sidebar = document.getElementById("sidebar");
    const sbBackdrop = document.getElementById("sidebarBackdrop");
    sidebar.classList.toggle("open", state.mobileMenuOpen && state.view !== "intro");
    sbBackdrop.hidden = !(state.mobileMenuOpen && state.view !== "intro");
  }

  function resetAll() {
    stopCountdown();
    state.view = "intro";
    state.unlockAll = false;
    state.chosenOption = null;
    state.deliveryChannel = "email";
    state.previewReminderIdx = 0;
    state.deleteAfterSend = true;
    state.opts = {
      a: createOptionAState(),
      b: createOptionBState(),
      c: createOptionCState()
    };
    state.currentOpt = getSequence()[0];
    state.mobileMenuOpen = false;
    showToast("Đã đặt lại về màn hình bối cảnh ban đầu");
    render();
  }

  /* Global Click Delegation */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const optKey = state.currentOpt;
    const opt = state.opts[optKey];

    if (action === "begin-session") {
      state.view = "option";
      state.currentOpt = getSequence()[0];
      state.opts[state.currentOpt].step = 1;
      render();
      return;
    }

    if (action === "open-facilitator") {
      state.facilitatorOpen = true;
      render();
      return;
    }

    if (action === "toggle-unlock") {
      state.unlockAll = !state.unlockAll;
      state.facilitatorOpen = false;
      showToast(state.unlockAll ? "Đã mở khóa chuyển tự do A / B / C" : "Đã khóa lại luồng tuần tự 1→2→3");
      render();
      return;
    }

    if (action === "go-intro") {
      stopCountdown();
      state.view = "intro";
      state.facilitatorOpen = false;
      render();
      return;
    }

    if (action === "go-compare") {
      stopCountdown();
      if (canBrowseOptions()) {
        state.view = "compare";
        state.mobileMenuOpen = false;
        render();
      }
      return;
    }

    if (action === "choose-final-opt") {
      state.chosenOption = btn.dataset.opt;
      showToast(`Đã chọn ${CHOTHOP_DATA.optionsMeta[state.chosenOption].code}`);
      render();
      return;
    }

    if (action === "advance-next") {
      if (!opt.completed) return;
      stopCountdown();
      state.currentOpt = btn.dataset.opt;
      state.view = "option";
      state.opts[state.currentOpt].step = 1;
      state.mobileMenuOpen = false;
      render();
      return;
    }

    if (action === "switch-opt") {
      if (!canBrowseOptions()) return;
      stopCountdown();
      state.currentOpt = btn.dataset.opt;
      state.view = "option";
      state.mobileMenuOpen = false;
      render();
      return;
    }

    if (action === "goto-step") {
      const targetStep = Number(btn.dataset.step);
      if (targetStep === 1 || targetStep === 2 || (targetStep === 3 && opt.completed)) {
        opt.step = targetStep;
        render();
      }
      return;
    }

    if (action === "start-interaction") {
      opt.step = 2;
      render();
      return;
    }

    if (action === "undo") {
      undoOption(optKey);
      return;
    }

    if (action === "set-channel") {
      state.deliveryChannel = btn.dataset.channel;
      render();
      return;
    }

    if (action === "select-reminder-tab") {
      state.previewReminderIdx = Number(btn.dataset.idx) || 0;
      render();
      return;
    }

    if (action === "copy-summary") {
      const sentTasks =
        optKey === "c"
          ? opt.tasks.filter((t) => t.queue === "auto")
          : opt.tasks;
      const text = buildPlainCopyText(sentTasks);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast("Đã sao chép nội dung để dán vào Zalo / Messenger");
      return;
    }

    if (action === "sim-reply") {
      showToast(`Mô phỏng phản hồi thành viên: ${btn.dataset.reply}`);
      return;
    }

    if (action === "go-preview") {
      opt.step = 3;
      opt.resultMode = "preview";
      state.previewReminderIdx = 0;
      render();
      return;
    }

    if (action === "confirm-send") {
      opt.step = 3;
      opt.resultMode = "sent";
      opt.completed = true;
      showToast(
        state.deliveryChannel === "email"
          ? "Đã gửi Email phân công & đặt lịch nhắc"
          : "Đã gửi lên kênh #do-an-ai & đặt lịch nhắc"
      );
      render();
      return;
    }

    if (action === "recall-send") {
      opt.resultMode = "recalled";
      showToast("Đã thu hồi & hủy lịch nhắc tự động");
      render();
      return;
    }

    if (action === "back-to-edit") {
      if (optKey === "c") {
        opt.paused = true;
        opt.dispatchedByAuto = false;
      }
      opt.step = 2;
      render();
      return;
    }

    if (action === "reset-all") {
      resetAll();
      return;
    }

    if (action === "set-order") {
      stopCountdown();
      state.orderKey = btn.dataset.order;
      state.view = "intro";
      state.unlockAll = false;
      state.chosenOption = null;
      state.opts = {
        a: createOptionAState(),
        b: createOptionBState(),
        c: createOptionCState()
      };
      state.currentOpt = getSequence()[0];
      state.facilitatorOpen = false;
      showToast(`Đã đặt thứ tự ${CHOTHOP_DATA.orderPresets[state.orderKey].label}`);
      render();
      return;
    }

    /* Option A Actions */
    if (action === "a-toggle-linter") {
      opt.linterActive = !opt.linterActive;
      render();
      return;
    }

    if (action === "a-toggle-transcript") {
      opt.showTranscript = !opt.showTranscript;
      render();
      return;
    }

    if (action === "a-toggle-quote") {
      const tid = btn.dataset.taskId;
      opt.openQuoteTaskId = opt.openQuoteTaskId === tid ? null : tid;
      render();
      return;
    }

    if (action === "a-show-source") {
      const tid = btn.dataset.taskId;
      const sid = btn.dataset.sourceId;
      const t = opt.tasks.find((item) => item.id === tid);
      if (t) t.sourceId = sid;
      opt.openQuoteTaskId = tid;
      render();
      return;
    }

    if (action === "a-dismiss-issue") {
      opt.dismissedIssues[btn.dataset.issueKey] = true;
      render();
      return;
    }

    /* Option B Actions */
    if (action === "b-highlight-source") {
      const sid = btn.dataset.sourceId;
      opt.activeSourceId = opt.activeSourceId === sid ? null : sid;
      render();
      const targetRow = document.querySelector(`[data-transcript-id="${sid}"]`);
      if (targetRow) targetRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (action === "b-clear-source") {
      opt.activeSourceId = null;
      render();
      return;
    }

    if (action === "b-apply-chip") {
      pushHistory("b");
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      const chip = task && task.chips[Number(btn.dataset.chipIdx)];
      if (task && chip) {
        if (chip.field === "combo") {
          task.owner = chip.owner;
          task.checkIn = chip.checkIn;
          task.deadline = chip.deadline;
          task.ownerGuessed = false;
          task.confidence = "high";
        } else {
          task[chip.field] = chip.value;
          task.specGuessed = false;
          task.checkGuessed = false;
          task.confidence = "high";
        }
      }
      render();
      return;
    }

    if (action === "b-reject-guess") {
      pushHistory("b");
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task) {
        if (task.specGuessed) {
          task.spec = "";
          task.specGuessed = false;
        }
        if (task.ownerGuessed) {
          task.owner = "Chưa chốt (Khánh / Lan)";
          task.ownerGuessed = false;
        }
      }
      render();
      return;
    }

    if (action === "b-fallback-manual") {
      pushHistory("b");
      opt.manualMode = true;
      opt.tasks.forEach((t) => {
        if (t.specGuessed) {
          t.spec = "";
          t.specGuessed = false;
        }
        if (t.ownerGuessed) {
          t.owner = "Chưa chốt (Khánh / Lan)";
          t.ownerGuessed = false;
        }
        t.checkGuessed = false;
      });
      showToast("Đã xóa phần AI suy đoán · giữ lại dữ liệu đã xác nhận");
      render();
      return;
    }

    /* Option C Actions */
    if (action === "c-backdrop-close") {
      if (e.target === btn) {
        opt.conflictDialogMode = null;
        opt.conflictDialogTaskId = null;
        render();
      }
      return;
    }

    if (action === "c-close-conflict-dialog") {
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      render();
      return;
    }

    if (action === "c-toggle-pause") {
      const conflicting = opt.tasks.filter((t) => t.queue === "auto" && getKhanhExamConflict(t));
      const blockedByConflict = conflicting.length > 0 && !opt.conflictOverrideConfirmed;
      if (opt.paused || blockedByConflict) {
        if (blockedByConflict) {
          stopCountdown();
          opt.paused = true;
          opt.conflictDialogMode = "resume-auto";
          opt.conflictDialogTaskId = null;
          render();
          return;
        }
        opt.paused = false;
      } else {
        opt.paused = true;
      }
      render();
      return;
    }

    if (action === "c-manual-all") {
      stopCountdown();
      opt.manualAll = true;
      opt.paused = true;
      opt.conflictDialogMode = null;
      showToast("Đã tắt tự gửi · chuyển sang duyệt tay");
      render();
      return;
    }

    if (action === "c-toggle-quote") {
      const tid = btn.dataset.taskId;
      const sid = btn.dataset.sourceId || null;
      if (opt.openQuoteTaskId === tid && opt.openQuoteSourceId === sid) {
        opt.openQuoteTaskId = null;
        opt.openQuoteSourceId = null;
      } else {
        opt.openQuoteTaskId = tid;
        opt.openQuoteSourceId = sid;
      }
      render();
      return;
    }

    if (action === "c-toggle-edit") {
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task) {
        if (!task.editing) opt.paused = true;
        task.editing = !task.editing;
        if (!task.editing) {
          const conflict = getKhanhExamConflict(task);
          if (conflict) {
            opt.paused = true;
            opt.conflictOverrideConfirmed = false;
            task.badge = "Trùng lịch T4";
            task.note = "Đang giao Khánh vào ngày thi giữa kỳ T4";
          } else if (task.confidence === "medium" || task.badge === "Trùng lịch T4") {
            task.confidence = "high";
            task.badge = "Đã chỉnh";
            task.note = "";
          }
        }
      }
      render();
      return;
    }

    if (action === "c-move-hold") {
      pushHistory("c");
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task) {
        task.queue = "hold";
        task.editing = false;
        task.note = getKhanhExamConflict(task)
          ? "Tạm giữ do trùng lịch thi giữa kỳ Thứ Tư của Khánh"
          : "Bạn đã tạm giữ để kiểm tra lại";
      }
      render();
      return;
    }

    if (action === "c-approve-hold") {
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task && !task.owner.includes("Chưa chốt")) {
        const conflict = getKhanhExamConflict(task);
        if (conflict) {
          stopCountdown();
          opt.paused = true;
          opt.conflictDialogMode = "approve-hold";
          opt.conflictDialogTaskId = task.id;
          render();
          return;
        }
        pushHistory("c");
        task.queue = "auto";
        task.confidence = "high";
        task.badge = "Bạn đã chốt";
        task.note = "";
      }
      render();
      return;
    }

    if (action === "c-confirm-approve-hold") {
      const task = opt.tasks.find((t) => t.id === opt.conflictDialogTaskId);
      if (task && !task.owner.includes("Chưa chốt")) {
        pushHistory("c");
        stopCountdown();
        opt.paused = true;
        opt.conflictOverrideConfirmed = false;
        task.queue = "auto";
        task.confidence = "low";
        task.badge = "Trùng lịch T4";
        task.note = "Đang giao Khánh vào ngày thi giữa kỳ T4";
        showToast("Đã đưa lên hàng gửi · Tự động khóa đếm ngược do trùng lịch T4");
      }
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      render();
      return;
    }

    if (action === "c-skip-hold") {
      pushHistory("c");
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task) task.queue = "skipped";
      render();
      return;
    }

    if (action === "c-send-now") {
      const conflicting = opt.tasks.filter((t) => t.queue === "auto" && getKhanhExamConflict(t));
      if (conflicting.length > 0) {
        stopCountdown();
        opt.paused = true;
        opt.conflictDialogMode = "send-now";
        opt.conflictDialogTaskId = null;
        render();
        return;
      }
      stopCountdown();
      opt.conflictDialogMode = null;
      opt.step = 3;
      opt.resultMode = "sent";
      opt.dispatchedByAuto = false;
      opt.completed = true;
      state.previewReminderIdx = 0;
      showToast(
        state.deliveryChannel === "email"
          ? "Đã gửi Email phân công & đặt lịch nhắc"
          : "Đã gửi lên kênh #do-an-ai & đặt lịch nhắc"
      );
      render();
      return;
    }

    if (action === "c-resolve-conflict") {
      const firstConflict = opt.tasks.find((t) => t.queue === "auto" && getKhanhExamConflict(t));
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      opt.paused = true;
      if (firstConflict) {
        firstConflict.editing = true;
      }
      render();
      if (firstConflict) {
        const rowEl = document.getElementById(`c-row-${firstConflict.id}`);
        if (rowEl) rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (action === "c-hold-conflicting") {
      pushHistory("c");
      opt.tasks.forEach((t) => {
        if (t.queue === "auto" && getKhanhExamConflict(t)) {
          t.queue = "hold";
          t.editing = false;
          t.note = "Tạm giữ do trùng lịch thi giữa kỳ Thứ Tư của Khánh";
        }
      });
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      showToast("Đã chuyển việc trùng lịch về mục Tạm giữ");
      render();
      return;
    }

    if (action === "c-confirm-force-resume") {
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      opt.conflictOverrideConfirmed = true;
      opt.paused = false;
      showToast("Đã bật lại đếm ngược theo xác nhận của bạn");
      render();
      return;
    }

    if (action === "c-confirm-force-send") {
      stopCountdown();
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      opt.conflictOverrideConfirmed = true;
      opt.step = 3;
      opt.resultMode = "sent";
      opt.dispatchedByAuto = false;
      opt.completed = true;
      showToast("Đã xác nhận đẩy bản phân công vào nhóm chat");
      render();
      return;
    }
  });

  /* Field Edits Delegation */
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.id === "deleteAfterSendCheck") {
      state.deleteAfterSend = el.checked;
      return;
    }

    if (!el.dataset.opt || !el.dataset.taskId || !el.dataset.field) return;
    const optKey = el.dataset.opt;
    const opt = state.opts[optKey];
    const task = opt.tasks.find((t) => t.id === el.dataset.taskId);
    if (!task) return;

    pushHistory(optKey);
    task[el.dataset.field] = el.value;

    if (optKey === "b") {
      if (el.dataset.field === "spec") task.specGuessed = false;
      if (el.dataset.field === "owner") task.ownerGuessed = false;
      if (el.dataset.field === "checkIn") task.checkGuessed = false;
    }
    if (optKey === "c") {
      opt.paused = true;
      opt.conflictOverrideConfirmed = false;
      if (task.queue === "auto") {
        const conflict = getKhanhExamConflict(task);
        if (conflict) {
          task.badge = "Trùng lịch T4";
          task.note = "Đang giao Khánh vào ngày thi giữa kỳ T4";
        } else if (task.badge === "Trùng lịch T4" || task.confidence === "medium") {
          task.confidence = "high";
          task.badge = "Đã chỉnh";
          task.note = "";
        }
      }
    }

    render();
  });

  /* Static Shell Controls */
  document.getElementById("resetBtn").addEventListener("click", resetAll);

  document.getElementById("facilitatorTrigger").addEventListener("click", () => {
    state.facilitatorOpen = true;
    state.mobileMenuOpen = false;
    render();
  });

  document.getElementById("closeFacilitatorBtn").addEventListener("click", () => {
    state.facilitatorOpen = false;
    render();
  });

  document.getElementById("facilitatorBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "facilitatorBackdrop") {
      state.facilitatorOpen = false;
      render();
    }
  });

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    render();
  });

  document.getElementById("sidebarBackdrop").addEventListener("click", () => {
    state.mobileMenuOpen = false;
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "f" || e.key === "F")) {
      e.preventDefault();
      state.facilitatorOpen = !state.facilitatorOpen;
      render();
    } else if (e.key === "Escape") {
      if (state.opts.c.conflictDialogMode) {
        state.opts.c.conflictDialogMode = null;
        state.opts.c.conflictDialogTaskId = null;
        render();
      } else if (state.facilitatorOpen) {
        state.facilitatorOpen = false;
        render();
      }
    }
  });

  parseQueryParams();
  render();
})();
