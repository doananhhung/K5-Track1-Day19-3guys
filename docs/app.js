/* ChốtHọp — Interactive 3-Option Prototype Controller (v8 Editorial Split Plane) */
(function () {
  "use strict";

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
    toastTimer: null,
    scanCleanupTimer: null,
    lastRouteKey: "",
    topTabMode: "",
    scanPulse: false,
    sweptQuoteKey: null,

    opts: {
      a: createOptionAState(),
      b: createOptionBState(),
      c: createOptionCState()
    }
  };

  /* =========================================================================
     Crisp Monochrome SVG Icons (1.6px Stroke — Zero Rainbow Pills / Dots)
     ========================================================================= */
  const ICONS = {
    check: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L13 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    verified: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 8.2L7.1 10.1L11 6.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ai: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.2 2.6L13.4 4.8L5.6 12.6L2.8 13.2L3.4 10.4L11.2 2.6Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    cross: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>`,
    idle: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 8H11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    user: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="5.2" r="2.7" stroke="currentColor" stroke-width="1.4"/><path d="M3.2 13.4C3.9 10.9 5.7 9.8 8 9.8C10.3 9.8 12.1 10.9 12.8 13.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    bell: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 6.8A3.8 3.8 0 0 1 11.8 6.8V9.6L13 11.2H3L4.2 9.6V6.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.6 12.6C6.9 13.2 7.4 13.5 8 13.5C8.6 13.5 9.1 13.2 9.4 12.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    flag: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 2.6V13.6M3.5 3.2H11.6L10 6.1L11.6 9H3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    clock: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.4"/><path d="M8 5.2V8.2L10.1 9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    quote: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5H13M3 8H10.5M3 11.5H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    mail: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M2.6 4.4L8 8.6L13.4 4.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chat: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3.5H13A1 1 0 0 1 14 4.5V10.5A1 1 0 0 1 13 11.5H6.8L3.5 13.8V11.5H3A1 1 0 0 1 2 10.5V4.5A1 1 0 0 1 3 3.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    send: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13.6 2.4L7.2 8.8M13.6 2.4L9.5 13.6L7.2 8.8L2.4 6.5L13.6 2.4Z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  function renderStatusIcon(kind, label) {
    const svg =
      kind === "verified"
        ? ICONS.verified
        : kind === "ok"
        ? ICONS.check
        : kind === "ai"
        ? ICONS.ai
        : kind === "alert"
        ? ICONS.cross
        : ICONS.idle;
    return `<span class="st-icon st-icon-${kind}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">${svg}</span>`;
  }

  function renderIconLegend() {
    return `
      <div class="icon-legend" aria-label="Chú giải biểu tượng">
        <span class="icon-legend-item">${ICONS.check} Đã rõ</span>
        <span class="icon-legend-item" style="color:var(--ink)">${ICONS.verified} Đã chốt</span>
        <span class="icon-legend-item" style="color:var(--ink)">${ICONS.ai} AI gợi ý</span>
        <span class="icon-legend-item" style="color:var(--conflict)">${ICONS.cross} Cần xử lý</span>
      </div>
    `;
  }

  /* =========================================================================
     Bespoke Monochrome Editorial Ink Owl Mascot (Notion / New Yorker Spot Art)
     Pure #0d0d0d strokes + light warm-stone #efefeb wash, ZERO neon/3D
     ========================================================================= */
  function renderMascot(mode, extraClass) {
    if (mode === "intro") {
      return `
        <div class="intro-art-wrap" aria-hidden="true">
          <svg class="mascot-svg mascot-intro-art" width="188" height="130" viewBox="0 0 188 130" fill="none">
            <!-- Subtle editorial desk shadow crosshatch -->
            <path d="M22 114H166M32 119H154" stroke="#e6e6e2" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Minimalist Desk Surface -->
            <path d="M12 108H176" stroke="#0d0d0d" stroke-width="1.65" stroke-linecap="round"/>

            <!-- Owl Character sitting attentively behind desk -->
            <!-- Subtle stone belly fill -->
            <path d="M38 108C38 82 44 58 64 58C84 58 90 82 90 108H38Z" fill="#f7f7f5"/>
            <!-- Owl Body & Tufted Head Silhouette -->
            <path d="M38 108C37 83 41 61 48 48L44 34L56 41C61 39 67 39 72 41L84 34L80 48C87 61 91 83 90 108" stroke="#0d0d0d" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="#ffffff"/>
            <!-- Belly Feather Ink Hatching -->
            <path d="M55 82C58 84 61 84 64 82M65 82C68 84 71 84 74 82M58 91C61 93 64 93 67 91M67 91C70 93 73 93 76 91M60 100C63 102 66 102 69 100" stroke="#cfcfca" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Left Wing resting calmly -->
            <path d="M40 72C33 80 33 95 40 104" stroke="#0d0d0d" stroke-width="1.65" stroke-linecap="round"/>
            <!-- Spectacle Facial Discs & Blinking Eyes -->
            <g class="owl-eyes">
              <circle cx="56" cy="56" r="7.5" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.6"/>
              <circle cx="72" cy="56" r="7.5" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.6"/>
              <circle cx="57.2" cy="56" r="2.3" fill="#0d0d0d"/>
              <circle cx="73.2" cy="56" r="2.3" fill="#0d0d0d"/>
              <circle cx="56.3" cy="54.9" r="0.8" fill="#ffffff"/>
              <circle cx="72.3" cy="54.9" r="0.8" fill="#ffffff"/>
            </g>
            <!-- Tiny Neat Beak -->
            <path d="M61.5 62.5L64 67L66.5 62.5Z" fill="#0d0d0d"/>
            <!-- Right Wing holding Classic Fountain Pen -->
            <path d="M84 74C93 79 97 86 96 93" stroke="#0d0d0d" stroke-width="1.65" stroke-linecap="round"/>
            <path d="M90 96L107 82" stroke="#0d0d0d" stroke-width="1.7" stroke-linecap="round"/>
            <path d="M107 82L111 79.5L109 84Z" fill="#0d0d0d"/>

            <!-- Open Minimalist Weekly Checklist Notebook -->
            <path d="M96 108L104 86H138L145 108H96Z" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.55" stroke-linejoin="round"/>
            <path d="M120.5 86V108" stroke="#cfcfca" stroke-width="1.2"/>
            <!-- Tiny check + lines on left page -->
            <path d="M106 93L108 95L111.5 91.5" stroke="#0d0d0d" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M113.5 93.5H118M106 99.5H117.5M106 104H115" stroke="#cfcfca" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Right page lines -->
            <path d="M124 93.5H135.5M124 99.5H134M124 104H131" stroke="#cfcfca" stroke-width="1.2" stroke-linecap="round"/>

            <!-- Small Pocket Timer beside notebook -->
            <circle cx="158" cy="96" r="11" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.55"/>
            <path d="M155 83H161M158 83V85" stroke="#0d0d0d" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M158 96V90.5M158 96L162 98.5" stroke="#0d0d0d" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </div>
      `;
    }

    const cls = extraClass ? ` ${extraClass}` : "";
    let propSvg = "";

    if (mode === "a") {
      // Magnifying glass inspecting clarity
      propSvg = `
        <g class="owl-prop-lens">
          <circle cx="36" cy="30" r="6" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.6"/>
          <path d="M40.3 34.4L44.5 38.6" stroke="#0d0d0d" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      `;
    } else if (mode === "b") {
      // Fountain pen co-authoring draft
      propSvg = `
        <g class="owl-prop-pen">
          <path d="M32 39L43 26.5L45.5 29L34.5 41.5L31 42.2L32 39Z" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.5" stroke-linejoin="round"/>
        </g>
      `;
    } else if (mode === "c") {
      // Autonomous dispatch paper-plane badge
      propSvg = `
        <g>
          <circle cx="37.5" cy="34" r="7" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.5"/>
          <path d="M40.8 31.1L34.3 33.7L36.8 34.8L37.9 37.3L40.8 31.1Z" stroke="#0d0d0d" stroke-width="1.35" stroke-linejoin="round" fill="none"/>
        </g>
      `;
    } else if (mode === "c-alert") {
      // Conflict hold sign (crimson cross)
      propSvg = `
        <g>
          <circle cx="37.5" cy="34" r="7" fill="#fef6f5" stroke="#b42318" stroke-width="1.55"/>
          <path d="M34.8 31.3L40.2 36.7M40.2 31.3L34.8 36.7" stroke="#b42318" stroke-width="1.65" stroke-linecap="round"/>
        </g>
      `;
    } else if (mode === "done") {
      // Verified checkmark seal
      propSvg = `
        <g>
          <circle cx="37.5" cy="34" r="7" fill="#0d0d0d"/>
          <path d="M34.4 34.1L36.5 36.2L40.8 31.8" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `;
    }

    return `
      <span class="mascot-badge${cls}" aria-hidden="true">
        <svg class="mascot-svg" width="44" height="44" viewBox="0 0 48 48" fill="none">
          <path d="M10 41C10 29 12 20 15.5 14.5L13.5 8.5L19.5 12C22 11 25 11 27.5 12L33.5 8.5L31.5 14.5C35 20 37 29 37 41" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18 33C20 34.4 22 34.4 24 33M24.5 33C26.5 34.4 28.5 34.4 30.5 33" stroke="#cfcfca" stroke-width="1.2" stroke-linecap="round"/>
          <g class="owl-eyes">
            <circle cx="19" cy="20.5" r="4.5" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.55"/>
            <circle cx="28" cy="20.5" r="4.5" fill="#ffffff" stroke="#0d0d0d" stroke-width="1.55"/>
            <circle cx="19.6" cy="20.5" r="1.45" fill="#0d0d0d"/>
            <circle cx="28.6" cy="20.5" r="1.45" fill="#0d0d0d"/>
          </g>
          <path d="M22 24.5L23.5 27.4L25 24.5Z" fill="#0d0d0d"/>
          ${propSvg}
        </svg>
      </span>
    `;
  }

  /* =========================================================================
     Option State Factories (100% logic compatibility with A, B, C)
     ========================================================================= */
  function createOptionAState() {
    return {
      step: 1,
      tasks: CHOTHOP_DATA.initialOptionA(),
      selectedTaskId: "task-1",
      linterActive: false,
      dismissedIssues: {},
      openQuoteTaskId: null,
      openQuoteSourceId: null,
      showTranscript: false,
      history: [],
      resultMode: "preview",
      completed: false
    };
  }

  function createOptionBState() {
    return {
      step: 1,
      tasks: CHOTHOP_DATA.initialOptionB(),
      selectedTaskId: "task-2",
      activeSourceId: "t3",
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
      selectedTaskId: "task-3",
      manualAll: false,
      openQuoteTaskId: null,
      openQuoteSourceId: null,
      conflictDialogMode: null, // null | "approve-hold" | "send-now"
      conflictDialogTaskId: null,
      conflictOverrideConfirmed: false,
      history: [],
      resultMode: "sent",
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

  /* Shared Schedule Conflict Check (Khánh thi giữa kỳ cả ngày T4) */
  function getKhanhExamConflict(task) {
    if (!task || task.owner !== "Khánh") return null;
    const checkIsT4 = Boolean(task.checkIn && task.checkIn.startsWith("T4"));
    const dueIsT4 = Boolean(task.deadline && task.deadline.startsWith("T4"));
    if (!checkIsT4 && !dueIsT4) return null;

    const slots = [];
    if (checkIsT4) slots.push(`Nhắc ${task.checkIn}`);
    if (dueIsT4) slots.push(`Hạn ${task.deadline}`);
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

  /* Option A Linter Logic */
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

    const text =
      reasons[0].charAt(0).toUpperCase() +
      reasons[0].slice(1) +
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

  /* =========================================================================
     5-Column Architectural Hairline Week Calendar (Live Multi-Person per Day)
     ========================================================================= */
  function renderWeekCalendar(tasks, revealCls) {
    const days = [
      { key: "T2", label: "Thứ Hai", extraClass: "", items: [] },
      { key: "T3", label: "Thứ Ba", extraClass: "", items: [] },
      {
        key: "T4",
        label: "Thứ Tư",
        extraClass: "day-exam",
        items: [{ kind: "exam", sortKey: "00:00", text: "Khánh thi giữa kỳ", tip: "Khánh bận thi giữa kỳ cả ngày Thứ Tư" }]
      },
      { key: "T5", label: "Thứ Năm", extraClass: "", items: [] },
      {
        key: "T6",
        label: "Thứ Sáu",
        extraClass: "day-mentor",
        items: [{ kind: "mentor", sortKey: "17:00", text: "17:00 · Review Mentor", tip: "Họp review Build Phase cùng Mentor" }]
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
        const parts = task.checkIn.split(" ");
        const dayCode = parts[0];
        const timePart = parts[1] || "";
        if (byKey[dayCode]) {
          const isConflict = shortOwner === "Khánh" && dayCode === "T4";
          byKey[dayCode].items.push({
            kind: isConflict ? "conflict" : "check",
            sortKey: timePart || "23:58",
            text: isConflict
              ? `Trùng nhắc ${timePart} · ${shortOwner}`
              : `${timePart} · ${shortOwner}`,
            tip: `Nhắc deadline: ${task.title} (${shortOwner})`
          });
        }
      }
      if (task.deadline) {
        const parts = task.deadline.split(" ");
        const dayCode = parts[0];
        const timePart = parts[1] || "";
        if (byKey[dayCode]) {
          const isConflict = shortOwner === "Khánh" && dayCode === "T4";
          byKey[dayCode].items.push({
            kind: isConflict ? "conflict" : "due",
            sortKey: timePart || "23:59",
            text: isConflict
              ? `Trùng hạn ${timePart} · ${shortOwner}`
              : `${timePart} · ${shortOwner}`,
            tip: `Hạn cuối: ${task.title} (${shortOwner})`
          });
        }
      }
    });

    days.forEach((d) => {
      d.items.sort((a, b) => (a.sortKey || "").localeCompare(b.sortKey || ""));
    });

    return `
      <section class="week-calendar ${revealCls || ""}" aria-label="Lịch trình tuần 2">
        <div class="week-cal-head">
          <span class="week-cal-title">Trục tiến độ tuần 2</span>
          <div class="week-cal-legend">
            <span class="meta-inline">${ICONS.bell} Nhắc deadline</span>
            <span class="meta-inline" style="color:var(--ink)">${ICONS.flag} Hạn cuối</span>
            <span class="meta-inline is-conflict">${ICONS.cross} Lịch bận / Trùng</span>
          </div>
        </div>
        <div class="week-grid">
          ${days
            .map(
              (day) => `
            <div class="week-day ${day.extraClass}">
              <div class="week-day-head">
                <strong>${day.label}</strong>
                <span class="mono">${day.key}</span>
              </div>
              <div class="week-events">
                ${
                  day.items.length
                    ? day.items
                        .map((item) => {
                          const icon =
                            item.kind === "check"
                              ? ICONS.bell
                              : item.kind === "due"
                              ? ICONS.flag
                              : item.kind === "mentor"
                              ? ICONS.verified
                              : ICONS.cross;
                          return `<div class="week-ev week-ev-${item.kind} num" title="${escapeHtml(item.tip || item.text)}">${icon}<span>${escapeHtml(item.text)}</span></div>`;
                        })
                        .join("")
                    : `<span class="week-empty">—</span>`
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
          <div class="transcript-row ${activeId === line.id ? "highlighted" : ""} ${activeId === line.id && line.id === "t4" ? "is-exam" : ""}" data-transcript-id="${line.id}">
            <span class="transcript-time">[${line.time}]</span>
            <div>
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

  /* =========================================================================
     Intro Story Screen (Editorial Hero + Ink Owl Mascot + Hairline Split)
     ========================================================================= */
  function renderIntroScreen(rv) {
    const lead = CHOTHOP_DATA.members[0];
    const teammates = CHOTHOP_DATA.members.slice(1);

    return `
      <section class="intro-hero ${rv}">
        <div class="intro-hero-copy">
          <div class="intro-eyebrow">Nhóm Đồ án AI · Tuần 2 · Build Phase</div>
          <h1>Chốt việc sau cuộc họp 30 phút</h1>
          <p class="intro-subtitle">Thứ Hai 20:30 · Buổi họp online vừa kết thúc. Thứ Sáu 17:00 cả nhóm gặp Mentor review.</p>
        </div>
        ${renderMascot("intro")}
      </section>

      ${renderWeekCalendar([], rv ? "reveal d1" : "")}

      <div class="intro-split ${rv ? "reveal d2" : ""}">
        <section class="intro-col">
          <h2 class="section-label">Nhân vật của bạn & Nhóm</h2>
          <div class="persona-lead">
            <span class="avatar avatar-lead" aria-hidden="true">${lead.initial}</span>
            <div>
              <div class="persona-title">Bạn là ${escapeHtml(lead.name)} · Trưởng nhóm</div>
              <div class="persona-sub">Phụ trách chốt việc và bám tiến độ tuần 2</div>
            </div>
          </div>
          <ul class="roster-list">
            ${teammates
              .map(
                (m) => `
              <li class="roster-row">
                <div class="roster-person">
                  <span class="avatar" aria-hidden="true">${m.initial}</span>
                  <div>
                    <div class="roster-name">${escapeHtml(m.name)}</div>
                    <div class="roster-meta">${escapeHtml(m.role)}</div>
                  </div>
                </div>
                ${
                  m.flag
                    ? `<span class="st-badge-inline is-conflict" title="Khánh bận thi giữa kỳ cả ngày Thứ Tư">${ICONS.cross} Thi T4</span>`
                    : ""
                }
              </li>
            `
              )
              .join("")}
          </ul>
        </section>

        <section class="intro-col">
          <h2 class="section-label">Nhiệm vụ của bạn</h2>
          <ol class="intro-steps">
            <li class="intro-step-item">
              <span class="intro-step-num">01</span>
              <span><strong>Đọc nhanh cuộc họp</strong> gồm 3 đầu việc: API backend, giao diện kết quả và bộ test dữ liệu mẫu.</span>
            </li>
            <li class="intro-step-item">
              <span class="intro-step-num">02</span>
              <span><strong>Hoàn tất và gửi bản phân công</strong> rõ người nhận, công cụ/đầu ra và thời gian nhắc deadline trước T6 17:00.</span>
            </li>
            <li class="intro-step-item">
              <span class="intro-step-num">03</span>
              <span><strong>Trải nghiệm lần lượt 3 phương án (1 → 2 → 3)</strong>, sau đó chọn phương án phù hợp nhất.</span>
            </li>
          </ol>

          <div class="intro-criteria">
            <span class="meta-inline">${ICONS.user} <strong>1 người nhận</strong></span>
            <span class="meta-inline">${ICONS.ai} <strong>Công cụ / đầu ra</strong></span>
            <span class="meta-inline">${ICONS.bell} <strong>Nhắc deadline</strong></span>
          </div>
        </section>
      </div>

      <div class="intro-footer ${rv ? "reveal d3" : ""}">
        <div class="intro-footer-left">
          <span class="roster-meta num">3 lượt · ~4 phút / lượt</span>
          <button class="text-btn" data-action="open-facilitator" type="button">Ghi chú điều phối</button>
        </div>
        <button class="btn btn-primary btn-lg" data-action="begin-session" type="button">
          Bắt đầu lượt 1 / 3
        </button>
      </div>
    `;
  }

  /* =========================================================================
     Screen 1 — Common Context (100% Invariant across A / B / C)
     ========================================================================= */
  function renderScreen1(optKey, rv) {
    const meta = CHOTHOP_DATA.optionsMeta[optKey];
    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot(optKey)}
          <div class="page-title-block">
            <h1>${escapeHtml(CHOTHOP_DATA.meeting.title)}</h1>
            <div class="page-meta-row">
              <span>${escapeHtml(CHOTHOP_DATA.meeting.meta)}</span>
            </div>
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn-primary" data-action="start-interaction" type="button">
            ${escapeHtml(meta.ctaContext)}
          </button>
        </div>
      </div>

      ${renderWeekCalendar([], rv ? "reveal d1" : "")}

      <div class="context-split ${rv ? "reveal d2" : ""}">
        <section class="context-main">
          <div class="pane-head">
            <h2>Bản chép lời cuộc họp</h2>
            <span class="mono roster-meta">6 lượt · 30 phút</span>
          </div>
          ${renderTranscript(null)}
        </section>

        <aside class="context-side">
          <section>
            <div class="pane-head">
              <h2>Đầu việc nhắc tới</h2>
              <span class="mono roster-meta">03</span>
            </div>
            <div class="compact-fact-list">
              <div class="compact-fact-row">
                <span><span class="row-num">01</span> API đăng nhập & xuất CSV</span>
                <span class="meta-inline">${ICONS.user} Hùng</span>
              </div>
              <div class="compact-fact-row">
                <span><span class="row-num">02</span> Màn hình kết quả & nối API</span>
                <span class="meta-inline">${ICONS.user} Lan</span>
              </div>
              <div class="compact-fact-row">
                <span><span class="row-num">03</span> Bộ test dữ liệu mẫu</span>
                <span class="meta-inline is-conflict">${ICONS.cross} Khánh / Lan</span>
              </div>
            </div>
          </section>

          <section>
            <div class="pane-head">
              <h2>Quyền riêng tư</h2>
            </div>
            <div class="roster-meta">Xử lý cục bộ · Không dùng để huấn luyện</div>
            <label class="checkbox-row">
              <input type="checkbox" id="deleteAfterSendCheck" ${state.deleteAfterSend ? "checked" : ""}>
              <span>Xóa bản ghi sau khi gửi phân công</span>
            </label>
          </section>
        </aside>
      </div>
    `;
  }

  /* =========================================================================
     Screen 2 — Option A: Editorial Split Plane + Clarity Linter
     ========================================================================= */
  function renderScreen2A(rv) {
    const opt = state.opts.a;
    const allIssues = opt.tasks.flatMap((t) =>
      evaluateTaskIssuesA(t).filter((iss) => !opt.dismissedIssues[iss.key])
    );
    const activeTask = opt.tasks.find((t) => t.id === opt.selectedTaskId) || opt.tasks[0];
    const activeRawIssues = opt.linterActive ? evaluateTaskIssuesA(activeTask) : [];
    const activeIssues = activeRawIssues.filter((iss) => !opt.dismissedIssues[iss.key]);
    const activeConflict = getKhanhExamConflict(activeTask);
    const hasDanger = activeIssues.some((i) => i.severity === "danger") || Boolean(activeConflict);
    const quoteSourceId =
      opt.openQuoteTaskId === activeTask.id ? opt.openQuoteSourceId || activeTask.sourceId : activeTask.sourceId;
    const quoteObj = getTranscriptById(quoteSourceId);
    const isSwept = state.sweptQuoteKey === `a:${activeTask.id}:${quoteSourceId}`;

    const mascotClass = opt.linterActive ? "mascot-scanning" : "";

    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot("a", mascotClass)}
          <div class="page-title-block">
            <h1>Phân công tuần 2</h1>
            <div class="page-meta-row">
              <span>Tự soạn · AI chỉ rà lỗi</span>
              ${
                opt.linterActive
                  ? allIssues.length
                    ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-conflict num">${ICONS.cross} ${allIssues.length} điểm cần xử lý</span>`
                    : `<span class="page-meta-sep">·</span><span class="st-badge-inline is-ink">${ICONS.verified} Đã rõ toàn bộ</span>`
                  : ""
              }
            </div>
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn-ghost btn-sm" data-action="a-toggle-transcript" type="button">
            ${opt.showTranscript ? "Ẩn lời họp" : "Lời họp"}
          </button>
          ${
            opt.history.length
              ? `<button class="btn btn-outline btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          <button class="btn btn-outline btn-sm" data-action="a-toggle-linter" type="button">
            ${opt.linterActive ? "Tắt kiểm tra AI" : "Kiểm tra độ rõ"}
          </button>
          <button class="btn btn-primary btn-sm" data-action="go-preview" type="button">
            Xem trước & Gửi
          </button>
        </div>
      </div>

      ${renderWeekCalendar(opt.tasks, rv ? "reveal d1" : "")}

      ${
        opt.showTranscript
          ? `
        <section class="inline-transcript-wrap">
          <div class="pane-head">
            <h2>Bản chép lời đối chiếu</h2>
            <button class="text-btn" data-action="a-toggle-transcript" type="button">Thu gọn</button>
          </div>
          ${renderTranscript(quoteSourceId)}
        </section>
      `
          : ""
      }

      <div class="editorial-split ${rv ? "reveal d2" : ""} ${state.scanPulse ? "scanning" : ""}" id="splitStage">
        <div class="split-list">
          ${opt.tasks
            .map((task, idx) => {
              const raw = opt.linterActive ? evaluateTaskIssuesA(task) : [];
              const vis = raw.filter((iss) => !opt.dismissedIssues[iss.key]);
              const isSelected = task.id === activeTask.id;
              const isFlagged = vis.length > 0;
              const statusKind = !opt.linterActive ? "idle" : isFlagged ? "alert" : "ok";
              const statusLabel = !opt.linterActive
                ? "Chưa chạy kiểm tra"
                : isFlagged
                ? vis[0].text
                : "Đã rõ";

              return `
                <button type="button" class="split-item ${isSelected ? "active" : ""} ${isFlagged ? "is-conflict" : ""}" data-action="select-task" data-opt="a" data-task-id="${task.id}">
                  <div class="split-item-top">
                    <span class="split-item-title">
                      <span class="row-num">0${idx + 1}</span>
                      <span>${escapeHtml(task.title)}</span>
                    </span>
                    ${renderStatusIcon(statusKind, statusLabel)}
                  </div>
                  <div class="split-item-meta">
                    <span class="meta-inline ${task.owner.includes("Chưa chốt") ? "is-conflict" : ""}">${ICONS.user} ${escapeHtml(task.owner.includes("Chưa chốt") ? "Chưa chốt" : task.owner)}</span>
                    <span class="meta-inline num">${ICONS.bell} ${escapeHtml(task.checkIn || "—")}</span>
                    <span class="meta-inline num">${ICONS.flag} ${escapeHtml(task.deadline)}</span>
                  </div>
                </button>
              `;
            })
            .join("")}
          ${renderIconLegend()}
        </div>

        <div class="split-detail">
          <div class="detail-head">
            <div class="detail-title-group">
              <div class="detail-title-line">
                <h2>${escapeHtml(activeTask.title)}</h2>
                ${
                  opt.linterActive
                    ? activeIssues.length
                      ? renderStatusIcon("alert", activeIssues[0].text)
                      : renderStatusIcon("ok", "Đã rõ")
                    : ""
                }
              </div>
              <div class="detail-sub-meta">
                <span class="meta-inline">${ICONS.user} <strong>${escapeHtml(activeTask.owner)}</strong></span>
                <span class="meta-inline num">${ICONS.bell} <strong>${escapeHtml(activeTask.checkIn || "Chưa đặt")}</strong></span>
                <span class="meta-inline num">${ICONS.flag} <strong>${escapeHtml(activeTask.deadline)}</strong></span>
              </div>
            </div>
            <button class="source-btn ${isSwept ? "active" : ""}" data-action="a-show-source" data-task-id="${activeTask.id}" data-source-id="${activeTask.sourceId}" type="button" title="Đối chiếu lời họp">
              ${ICONS.quote} [${activeTask.sourceTime}]
            </button>
          </div>

          <div class="task-fields">
            <div class="field">
              <label for="a-owner-${activeTask.id}">${ICONS.user} Người phụ trách</label>
              <select class="select ${opt.linterActive && (activeTask.owner.includes("Chưa chốt") || activeConflict) ? "field-flag-conflict" : ""}" id="a-owner-${activeTask.id}" data-opt="a" data-task-id="${activeTask.id}" data-field="owner">
                ${CHOTHOP_DATA.owners
                  .map((o) => `<option value="${escapeHtml(o)}" ${activeTask.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <label for="a-check-${activeTask.id}">${ICONS.bell} Thời gian nhắc deadline</label>
              <select class="select ${opt.linterActive && (!activeTask.checkIn || (activeConflict && activeConflict.checkIsT4)) ? "field-flag-conflict" : ""}" id="a-check-${activeTask.id}" data-opt="a" data-task-id="${activeTask.id}" data-field="checkIn">
                ${CHOTHOP_DATA.checkSlots
                  .map((s) => `<option value="${escapeHtml(s)}" ${activeTask.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <label for="a-due-${activeTask.id}">${ICONS.flag} Deadline</label>
              <select class="select ${opt.linterActive && activeConflict && activeConflict.dueIsT4 ? "field-flag-conflict" : ""}" id="a-due-${activeTask.id}" data-opt="a" data-task-id="${activeTask.id}" data-field="deadline">
                ${CHOTHOP_DATA.deadlines
                  .map((d) => `<option value="${escapeHtml(d)}" ${activeTask.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <label for="a-dur-${activeTask.id}">${ICONS.clock} Thời lượng</label>
              <input class="input num" id="a-dur-${activeTask.id}" type="text" value="${escapeHtml(activeTask.duration)}" placeholder="vd. 4h" data-opt="a" data-task-id="${activeTask.id}" data-field="duration">
            </div>

            <div class="field field-span-2">
              <label for="a-spec-${activeTask.id}">${ICONS.ai} Mô tả & công cụ</label>
              <input class="input ${opt.linterActive && activeIssues.some((i) => i.text.toLowerCase().includes("công cụ")) ? "field-flag-conflict" : ""}" id="a-spec-${activeTask.id}" type="text" value="${escapeHtml(activeTask.spec)}" data-opt="a" data-task-id="${activeTask.id}" data-field="spec">
            </div>
          </div>

          ${activeIssues
            .map(
              (iss) => `
            <div class="alert-strip ${iss.severity === "danger" || hasDanger ? "is-conflict" : ""}">
              <span class="alert-strip-msg">
                ${ICONS.cross}
                <span>${escapeHtml(iss.text)}</span>
              </span>
              <div class="action-row">
                <button class="source-btn ${iss.sourceId === "t4" ? "is-conflict" : ""}" data-action="a-show-source" data-task-id="${activeTask.id}" data-source-id="${iss.sourceId}" type="button">[${iss.sourceTime}]</button>
                <button class="text-btn" data-action="a-dismiss-issue" data-issue-key="${iss.key}" type="button">Bỏ qua</button>
              </div>
            </div>
          `
            )
            .join("")}

          <div class="quote-block ${quoteSourceId === "t4" ? "is-conflict" : ""} ${isSwept ? "swept" : ""}">
            <div class="quote-head">
              <span class="mono">Trích lời họp [${quoteObj.time}] · ${escapeHtml(quoteObj.speaker)}</span>
            </div>
            "${escapeHtml(quoteObj.text)}"
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================================
     Screen 2 — Option B: Editorial Split Plane + Paired Transcript + Chips
     (Preserves 100% of Quang Hiệp's dynamic Khánh T4 conflict logic)
     ========================================================================= */
  function renderScreen2B(rv) {
    const opt = state.opts.b;
    const unreviewedCount = opt.tasks.filter((t) => t.specGuessed || t.ownerGuessed).length;
    const conflictCount = opt.tasks.filter((t) => Boolean(getKhanhExamConflict(t))).length;
    const activeTask = opt.tasks.find((t) => t.id === opt.selectedTaskId) || opt.tasks[0];
    const activeConflict = getKhanhExamConflict(activeTask);
    const activeStatusKind = activeConflict
      ? "alert"
      : activeTask.ownerGuessed
      ? "alert"
      : activeTask.specGuessed
      ? "ai"
      : "verified";
    const activeStatusLabel = activeConflict
      ? "Trùng lịch thi T4"
      : activeTask.ownerGuessed
      ? "Độ tin cậy thấp · cần chốt"
      : activeTask.specGuessed
      ? "AI đề xuất"
      : "Đã rõ";

    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot("b", unreviewedCount > 0 ? "mascot-writing" : "")}
          <div class="page-title-block">
            <h1>Phân công tuần 2</h1>
            <div class="page-meta-row">
              <span>${opt.manualMode ? "Soạn thủ công" : "Bản nháp · Chưa gửi"}</span>
              ${
                !opt.manualMode && unreviewedCount
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-ink num">${ICONS.ai} ${unreviewedCount} ô AI gợi ý</span>`
                  : !opt.manualMode
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-ink">${ICONS.verified} Đã rà soát</span>`
                  : ""
              }
              ${
                conflictCount
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-conflict num">${ICONS.cross} ${conflictCount} việc trùng lịch thi</span>`
                  : ""
              }
            </div>
          </div>
        </div>
        <div class="action-row">
          ${
            opt.history.length
              ? `<button class="btn btn-outline btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          ${
            !opt.manualMode
              ? `<button class="btn btn-outline btn-sm" data-action="b-fallback-manual" type="button">Soạn thủ công</button>`
              : ""
          }
          <button class="btn btn-primary btn-sm" data-action="go-preview" type="button">
            Xem trước & Chốt gửi
          </button>
        </div>
      </div>

      ${renderWeekCalendar(opt.tasks, rv ? "reveal d1" : "")}

      <div class="editorial-split ${rv ? "reveal d2" : ""}">
        <div class="split-list">
          ${opt.tasks
            .map((task, idx) => {
              const conflict = getKhanhExamConflict(task);
              const isSelected = task.id === activeTask.id;
              const kind = conflict
                ? "alert"
                : task.ownerGuessed
                ? "alert"
                : task.specGuessed
                ? "ai"
                : "ok";
              const label = conflict
                ? "Trùng lịch thi T4"
                : task.ownerGuessed
                ? "Độ tin cậy thấp · 2 tên & Khánh thi T4"
                : task.specGuessed
                ? "AI đề xuất · chưa nêu trong họp"
                : "Đã rõ";

              return `
                <button type="button" class="split-item ${isSelected ? "active" : ""} ${conflict || task.ownerGuessed ? "is-conflict" : ""}" data-action="select-task" data-opt="b" data-task-id="${task.id}">
                  <div class="split-item-top">
                    <span class="split-item-title">
                      <span class="row-num">0${idx + 1}</span>
                      <span>${escapeHtml(task.title)}</span>
                    </span>
                    ${renderStatusIcon(kind, label)}
                  </div>
                  <div class="split-item-meta">
                    <span class="meta-inline ${conflict || task.owner.includes("Chưa chốt") ? "is-conflict" : ""}">${ICONS.user} ${escapeHtml(task.owner.includes("Chưa chốt") ? "Chưa chốt" : task.owner)}</span>
                    <span class="meta-inline num">${ICONS.bell} ${escapeHtml(task.checkIn || "—")}</span>
                    <span class="meta-inline num">${ICONS.flag} ${escapeHtml(task.deadline)}</span>
                  </div>
                </button>
              `;
            })
            .join("")}

          ${renderIconLegend()}

          <!-- Paired Transcript Source Rail for Instant Verification -->
          <div class="split-transcript-rail">
            <div class="rail-head">
              <span>Bản chép lời nguồn</span>
              ${
                opt.activeSourceId
                  ? `<button class="text-btn" data-action="b-clear-source" type="button">Bỏ chọn</button>`
                  : `<span class="mono">6 lượt</span>`
              }
            </div>
            <div class="rail-scroll">
              ${renderTranscript(opt.activeSourceId)}
            </div>
          </div>
        </div>

        <div class="split-detail">
          <div class="detail-head">
            <div class="detail-title-group">
              <div class="detail-title-line">
                <h2>${escapeHtml(activeTask.title)}</h2>
                ${renderStatusIcon(activeStatusKind, activeStatusLabel)}
              </div>
              <div class="detail-sub-meta">
                <span class="meta-inline ${activeConflict ? "is-conflict" : ""}">${ICONS.user} <strong>${escapeHtml(activeTask.owner)}</strong></span>
                <span class="meta-inline num">${ICONS.bell} <strong>${escapeHtml(activeTask.checkIn || "Chưa đặt")}</strong></span>
                <span class="meta-inline num">${ICONS.flag} <strong>${escapeHtml(activeTask.deadline)}</strong></span>
                ${
                  activeTask.duration
                    ? `<span class="meta-inline num">${ICONS.clock} <strong>${escapeHtml(activeTask.duration)}</strong></span>`
                    : ""
                }
              </div>
            </div>
            <div class="action-row">
              ${
                activeTask.ownerGuessed || activeConflict
                  ? `<button class="source-btn is-conflict ${opt.activeSourceId === "t4" ? "active" : ""}" data-action="b-highlight-source" data-source-id="t4" type="button">Thi T4 [18:05]</button>`
                  : ""
              }
              <button class="source-btn ${opt.activeSourceId === activeTask.sourceId ? "active" : ""}" data-action="b-highlight-source" data-source-id="${activeTask.sourceId}" type="button" title="Soi lời họp nguồn">
                ${ICONS.quote} [${activeTask.sourceTime}]
              </button>
            </div>
          </div>

          <div class="task-fields">
            <div class="field">
              <label for="b-owner-${activeTask.id}">${ICONS.user} Người phụ trách</label>
              <select class="select ${activeTask.ownerGuessed || activeConflict ? "field-flag-conflict" : ""}" id="b-owner-${activeTask.id}" data-opt="b" data-task-id="${activeTask.id}" data-field="owner">
                ${CHOTHOP_DATA.owners
                  .map((o) => `<option value="${escapeHtml(o)}" ${activeTask.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <label for="b-check-${activeTask.id}">${ICONS.bell} Thời gian nhắc deadline</label>
              <select class="select ${activeConflict && activeConflict.checkIsT4 ? "field-flag-conflict" : activeTask.checkGuessed ? "field-flag-ai" : ""}" id="b-check-${activeTask.id}" data-opt="b" data-task-id="${activeTask.id}" data-field="checkIn">
                ${CHOTHOP_DATA.checkSlots
                  .map((s) => `<option value="${escapeHtml(s)}" ${activeTask.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <label for="b-due-${activeTask.id}">${ICONS.flag} Deadline</label>
              <select class="select ${activeConflict && activeConflict.dueIsT4 ? "field-flag-conflict" : ""}" id="b-due-${activeTask.id}" data-opt="b" data-task-id="${activeTask.id}" data-field="deadline">
                ${CHOTHOP_DATA.deadlines
                  .map((d) => `<option value="${escapeHtml(d)}" ${activeTask.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field">
              <div class="field-label-row">
                <label for="b-dur-${activeTask.id}">${ICONS.clock} Thời lượng</label>
                ${
                  activeTask.durationGuessed
                    ? `<span class="st-badge-inline is-ink">${ICONS.ai} AI gợi ý</span>`
                    : ""
                }
              </div>
              <input class="input num ${activeTask.durationGuessed ? "field-flag-ai" : ""}" id="b-dur-${activeTask.id}" type="text" value="${escapeHtml(activeTask.duration || "")}" placeholder="vd. 4h" data-opt="b" data-task-id="${activeTask.id}" data-field="duration">
            </div>

            <div class="field field-span-2">
              <div class="field-label-row">
                <label for="b-spec-${activeTask.id}">${ICONS.ai} Mô tả & công cụ</label>
                ${
                  activeTask.specGuessed
                    ? `<span class="st-badge-inline is-ink">${ICONS.ai} AI đề xuất · chưa nêu công cụ</span>`
                    : ""
                }
              </div>
              <input class="input ${activeTask.specGuessed ? "field-flag-ai" : ""}" id="b-spec-${activeTask.id}" type="text" value="${escapeHtml(activeTask.spec)}" data-opt="b" data-task-id="${activeTask.id}" data-field="spec">
            </div>
          </div>

          ${
            activeConflict
              ? `
            <div class="alert-strip is-conflict">
              <span class="alert-strip-msg">
                ${ICONS.cross}
                <span>${escapeHtml(activeConflict.message)} · đổi người hoặc dời mốc sang T5</span>
              </span>
            </div>
          `
              : ""
          }

          ${
            (activeTask.specGuessed || activeTask.ownerGuessed) && activeTask.chips && activeTask.chips.length
              ? `
            <div class="chip-row">
              ${activeTask.chips
                .map(
                  (chip, cIdx) => `
                <button class="choice-chip" data-action="b-apply-chip" data-task-id="${activeTask.id}" data-chip-idx="${cIdx}" type="button">
                  ${escapeHtml(chip.label)}
                </button>
              `
                )
                .join("")}
              <button class="choice-chip is-dismiss" data-action="b-reject-guess" data-task-id="${activeTask.id}" type="button">
                Từ chối gợi ý
              </button>
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;
  }

  /* =========================================================================
     Screen 2 — Option C: Editorial Split Plane + Live Validation + Conflict Modal
     (Preserves 100% of Hoàng Anh's 0baef64 Conflict Protection Logic)
     ========================================================================= */
  function evaluateHoldTaskC(task) {
    const conflict = getKhanhExamConflict(task);
    const missingOwner = !task.owner || task.owner.includes("Chưa chốt");
    const missingCheckIn = !task.checkIn;
    const missingSpec = !task.spec || !task.spec.trim();
    const reasons = [];
    if (missingOwner) reasons.push("chưa chốt 1 người phụ trách");
    if (conflict) reasons.push("trùng lịch thi giữa kỳ T4 của Khánh");
    if (missingCheckIn) reasons.push("chưa đặt thời gian nhắc deadline");
    if (missingSpec) reasons.push("chưa ghi mô tả & công cụ");
    return {
      conflict,
      missingOwner,
      missingCheckIn,
      missingSpec,
      hasIssue: reasons.length > 0,
      reasons
    };
  }

  function renderScreen2C(rv) {
    const opt = state.opts.c;
    const autoTasks = opt.tasks.filter((t) => t.queue === "auto");
    const holdTasks = opt.tasks.filter((t) => t.queue === "hold");
    const visibleTasks = [...autoTasks, ...holdTasks];
    const conflictingAutoTasks = autoTasks.filter((t) => Boolean(getKhanhExamConflict(t)));
    const holdIssueTasks = holdTasks.filter((t) => evaluateHoldTaskC(t).hasIssue);
    const hasBlockedAutoConflict = conflictingAutoTasks.length > 0 && !opt.conflictOverrideConfirmed;

    const activeTask =
      visibleTasks.find((t) => t.id === opt.selectedTaskId) ||
      holdTasks[0] ||
      autoTasks[0] ||
      null;

    const mascotMode = hasBlockedAutoConflict ? "c-alert" : "c";

    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot(mascotMode)}
          <div class="page-title-block">
            <h1>Phân công tuần 2</h1>
            <div class="page-meta-row">
              <span>${opt.manualAll ? "Duyệt tay toàn bộ" : "Agent xếp sẵn hàng gửi"}</span>
              ${
                conflictingAutoTasks.length
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-conflict num">${ICONS.cross} ${conflictingAutoTasks.length} việc trùng lịch T4</span>`
                  : holdIssueTasks.length
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-conflict num">${ICONS.cross} ${holdIssueTasks.length} việc tạm giữ cần chốt</span>`
                  : holdTasks.length
                  ? `<span class="page-meta-sep">·</span><span class="st-badge-inline is-ink num">${ICONS.check} ${holdTasks.length} việc tạm giữ đã hợp lệ</span>`
                  : `<span class="page-meta-sep">·</span><span class="st-badge-inline is-ink">${ICONS.verified} Sẵn sàng gửi</span>`
              }
            </div>
          </div>
        </div>
        <div class="action-row">
          ${
            opt.history.length
              ? `<button class="btn btn-outline btn-sm" data-action="undo" type="button">Hoàn tác</button>`
              : ""
          }
          ${
            !opt.manualAll
              ? `<button class="btn btn-outline btn-sm" data-action="c-manual-all" type="button">Duyệt tay toàn bộ</button>`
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
        <div class="agent-strip ${hasBlockedAutoConflict ? "is-conflict" : ""} ${rv ? "reveal d1" : ""}">
          <div class="agent-strip-left">
            <span>${hasBlockedAutoConflict ? ICONS.cross : ICONS.send}</span>
            <span>
              ${
                hasBlockedAutoConflict
                  ? "Phát hiện giao Khánh vào ngày thi T4 · Hàng gửi đang khóa chờ bạn xác nhận"
                  : `Agent đã xếp sẵn ${autoTasks.length} việc vào hàng gửi & lịch nhắc${
                      holdIssueTasks.length
                        ? ` · Tạm giữ ${holdIssueTasks.length} việc cần bạn chốt`
                        : holdTasks.length
                        ? ` · ${holdTasks.length} việc tạm giữ đã đủ thông tin, sẵn sàng duyệt`
                        : ""
                    }`
              }
            </span>
          </div>
        </div>
      `
          : ""
      }

      ${renderWeekCalendar(opt.tasks, rv ? "reveal d1" : "")}

      <div class="editorial-split ${rv ? "reveal d2" : ""}">
        <div class="split-list">
          <div class="split-group-label">
            <span>${opt.manualAll ? "Chờ duyệt tay" : "Tự gửi & Nhắc"}</span>
            <span class="mono">${autoTasks.length}</span>
          </div>
          ${
            autoTasks.length
              ? autoTasks.map((task, idx) => renderOptionCSplitRow(task, idx, activeTask)).join("")
              : `<div class="roster-meta" style="padding:14px 16px">Chưa có việc nào trong hàng gửi.</div>`
          }

          ${
            holdTasks.length
              ? `
            <div class="split-group-label" ${holdIssueTasks.length ? 'style="color:var(--conflict)"' : ""}>
              <span>${holdIssueTasks.length ? "Tạm giữ · Cần bạn chốt" : "Tạm giữ · Sẵn sàng duyệt"}</span>
              <span class="mono">${holdTasks.length}</span>
            </div>
            ${holdTasks.map((task, idx) => renderOptionCSplitRow(task, autoTasks.length + idx, activeTask)).join("")}
          `
              : ""
          }
          ${renderIconLegend()}
        </div>

        <div class="split-detail">
          ${activeTask ? renderOptionCDetail(activeTask, opt) : `<div class="roster-meta">Không còn đầu việc nào để xử lý.</div>`}
        </div>
      </div>

      ${opt.conflictDialogMode ? renderOptionCConflictModal(opt, conflictingAutoTasks) : ""}
    `;
  }

  function renderOptionCSplitRow(task, idx, activeTask) {
    const conflict = getKhanhExamConflict(task);
    const isHold = task.queue === "hold";
    const holdEval = isHold ? evaluateHoldTaskC(task) : null;
    const isSelected = activeTask && activeTask.id === task.id;
    const hasAlert = Boolean(conflict) || Boolean(holdEval && holdEval.hasIssue);
    const kind = hasAlert
      ? "alert"
      : isHold
      ? "ok"
      : task.badge === "Bạn đã chốt" || task.badge === "Đã chỉnh"
      ? "verified"
      : task.confidence === "medium"
      ? "ai"
      : "ok";
    const label = conflict
      ? "Trùng lịch thi T4"
      : isHold
      ? holdEval.hasIssue
        ? `Cần xử lý: ${holdEval.reasons.join(", ")}`
        : "Đã hợp lệ · sẵn sàng duyệt vào hàng gửi"
      : task.badge || "Sẵn sàng gửi";

    return `
      <button type="button" class="split-item ${isSelected ? "active" : ""} ${hasAlert ? "is-conflict" : ""}" data-action="select-task" data-opt="c" data-task-id="${task.id}">
        <div class="split-item-top">
          <span class="split-item-title">
            <span class="row-num">0${idx + 1}</span>
            <span>${escapeHtml(task.title)}</span>
          </span>
          ${renderStatusIcon(kind, label)}
        </div>
        <div class="split-item-meta">
          <span class="meta-inline ${conflict || task.owner.includes("Chưa chốt") ? "is-conflict" : ""}">${ICONS.user} ${escapeHtml(task.owner.includes("Chưa chốt") ? "Chưa chốt" : task.owner)}</span>
          <span class="meta-inline num">${ICONS.bell} ${escapeHtml(task.checkIn || "—")}</span>
          <span class="meta-inline num">${ICONS.flag} ${escapeHtml(task.deadline)}</span>
        </div>
      </button>
    `;
  }

  function renderOptionCDetail(task, opt) {
    const conflict = getKhanhExamConflict(task);
    const isHold = task.queue === "hold";
    const activeSourceId =
      opt.openQuoteTaskId === task.id ? opt.openQuoteSourceId || task.sourceId : task.sourceId;
    const quoteObj = getTranscriptById(activeSourceId);
    const isSwept = state.sweptQuoteKey === `c:${task.id}:${activeSourceId}`;

    if (isHold) {
      const holdEval = evaluateHoldTaskC(task);
      const ownerReady = !holdEval.missingOwner;
      const holdStatusKind = holdEval.hasIssue ? "alert" : "ok";
      const holdStatusLabel = holdEval.hasIssue
        ? holdEval.conflict
          ? "Trùng lịch T4"
          : `Cần xử lý: ${holdEval.reasons.join(", ")}`
        : "Đã hợp lệ · sẵn sàng duyệt vào hàng gửi";
      const holdSubtitle = !holdEval.hasIssue
        ? "Đã đủ thông tin & không trùng lịch T4 · Bấm 'Duyệt vào hàng gửi' để đưa vào lịch gửi"
        : holdEval.conflict
        ? "Đang trùng ngày thi giữa kỳ Thứ Tư của Khánh · đổi người hoặc dời mốc sang T5"
        : holdEval.missingOwner
        ? task.note || "Agent tạm giữ để bạn chốt trực tiếp"
        : `Còn thiếu: ${holdEval.reasons.join(", ")}`;

      return `
        <div class="detail-head" id="c-hold-${task.id}">
          <div class="detail-title-group">
            <div class="detail-title-line">
              <h2>${escapeHtml(task.title)}</h2>
              ${renderStatusIcon(holdStatusKind, holdStatusLabel)}
            </div>
            <div class="roster-meta">${escapeHtml(holdSubtitle)}</div>
          </div>
          <button class="source-btn ${isSwept ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${task.sourceId}" type="button">
            ${ICONS.quote} [${task.sourceTime}]
          </button>
        </div>

        <div class="task-fields">
          <div class="field">
            <label for="c-hold-owner-${task.id}">${ICONS.user} Chọn 1 người phụ trách</label>
            <select class="select ${!ownerReady || conflict ? "field-flag-conflict" : ""}" id="c-hold-owner-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="owner">
              ${CHOTHOP_DATA.owners
                .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-hold-check-${task.id}">${ICONS.bell} Thời gian nhắc deadline</label>
            <select class="select ${(conflict && conflict.checkIsT4) || holdEval.missingCheckIn ? "field-flag-conflict" : ""}" id="c-hold-check-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="checkIn">
              ${CHOTHOP_DATA.checkSlots
                .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-hold-due-${task.id}">${ICONS.flag} Deadline</label>
            <select class="select ${conflict && conflict.dueIsT4 ? "field-flag-conflict" : ""}" id="c-hold-due-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="deadline">
              ${CHOTHOP_DATA.deadlines
                .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-hold-dur-${task.id}">${ICONS.clock} Thời lượng</label>
            <input class="input num" id="c-hold-dur-${task.id}" type="text" value="${escapeHtml(task.duration)}" placeholder="vd. 3h" data-opt="c" data-task-id="${task.id}" data-field="duration">
          </div>
          <div class="field field-span-2">
            <label for="c-hold-spec-${task.id}">${ICONS.ai} Mô tả & công cụ</label>
            <input class="input ${holdEval.missingSpec ? "field-flag-conflict" : ""}" id="c-hold-spec-${task.id}" type="text" value="${escapeHtml(task.spec)}" placeholder="Ghi rõ công cụ / đầu ra cụ thể..." data-opt="c" data-task-id="${task.id}" data-field="spec">
          </div>
        </div>

        ${
          conflict
            ? `
          <div class="alert-strip is-conflict">
            <span class="alert-strip-msg">${ICONS.cross} <span>${escapeHtml(conflict.message)}</span></span>
            <button class="source-btn is-conflict" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${conflict.sourceId}" type="button">[${conflict.sourceTime}]</button>
          </div>
        `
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

        <div class="quote-block ${activeSourceId === "t4" ? "is-conflict" : ""} ${isSwept ? "swept" : ""}">
          <div class="quote-head">
            <span class="mono">Trích lời họp [${quoteObj.time}] · ${escapeHtml(quoteObj.speaker)}</span>
          </div>
          "${escapeHtml(quoteObj.text)}"
        </div>
      `;
    }

    // Auto-queue task detail view / inline edit
    const statusKind = conflict
      ? "alert"
      : task.badge === "Bạn đã chốt" || task.badge === "Đã chỉnh"
      ? "verified"
      : task.confidence === "medium"
      ? "ai"
      : "ok";

    return `
      <div class="detail-head" id="c-row-${task.id}">
        <div class="detail-title-group">
          <div class="detail-title-line">
            <h2>${escapeHtml(task.title)}</h2>
            ${renderStatusIcon(statusKind, conflict ? "Trùng lịch T4" : task.badge)}
          </div>
          <div class="detail-sub-meta">
            <span class="meta-inline ${conflict ? "is-conflict" : ""}">${ICONS.user} <strong>${escapeHtml(task.owner)}</strong></span>
            <span class="meta-inline num">${ICONS.bell} <strong>${escapeHtml(task.checkIn || "—")}</strong></span>
            <span class="meta-inline num">${ICONS.flag} <strong>${escapeHtml(task.deadline)}</strong></span>
          </div>
        </div>
        <div class="action-row">
          <button class="source-btn ${isSwept ? "active" : ""}" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${task.sourceId}" type="button">
            ${ICONS.quote} [${task.sourceTime}]
          </button>
          <button class="btn btn-outline btn-sm" data-action="c-toggle-edit" data-task-id="${task.id}" type="button">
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
            <label for="c-owner-${task.id}">${ICONS.user} Người phụ trách</label>
            <select class="select ${conflict ? "field-flag-conflict" : ""}" id="c-owner-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="owner">
              ${CHOTHOP_DATA.owners
                .filter((o) => !o.includes("Chưa chốt"))
                .map((o) => `<option value="${escapeHtml(o)}" ${task.owner === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-check-${task.id}">${ICONS.bell} Thời gian nhắc deadline</label>
            <select class="select ${conflict && conflict.checkIsT4 ? "field-flag-conflict" : ""}" id="c-check-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="checkIn">
              ${CHOTHOP_DATA.checkSlots
                .map((s) => `<option value="${escapeHtml(s)}" ${task.checkIn === s ? "selected" : ""}>${s || "— Chưa đặt —"}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-due-${task.id}">${ICONS.flag} Deadline</label>
            <select class="select ${conflict && conflict.dueIsT4 ? "field-flag-conflict" : ""}" id="c-due-${task.id}" data-opt="c" data-task-id="${task.id}" data-field="deadline">
              ${CHOTHOP_DATA.deadlines
                .map((d) => `<option value="${escapeHtml(d)}" ${task.deadline === d ? "selected" : ""}>${escapeHtml(d)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="c-dur-${task.id}">${ICONS.clock} Thời lượng</label>
            <input class="input num" id="c-dur-${task.id}" type="text" value="${escapeHtml(task.duration)}" data-opt="c" data-task-id="${task.id}" data-field="duration">
          </div>
          <div class="field field-span-2">
            <label for="c-spec-${task.id}">${ICONS.ai} Mô tả & công cụ</label>
            <input class="input" id="c-spec-${task.id}" type="text" value="${escapeHtml(task.spec)}" data-opt="c" data-task-id="${task.id}" data-field="spec">
          </div>
        </div>
      `
          : `
        <div class="spec-readout">${escapeHtml(task.spec)}</div>
        ${
          !conflict && task.note
            ? `<div class="alert-strip"><span class="alert-strip-msg">${ICONS.ai} <span>${escapeHtml(task.note)}</span></span></div>`
            : ""
        }
      `
      }

      ${
        conflict
          ? `
        <div class="alert-strip is-conflict">
          <span class="alert-strip-msg">${ICONS.cross} <span>${escapeHtml(conflict.message)}</span></span>
          <div class="action-row">
            <button class="source-btn is-conflict" data-action="c-toggle-quote" data-task-id="${task.id}" data-source-id="${conflict.sourceId}" type="button">[${conflict.sourceTime}]</button>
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

      <div class="quote-block ${activeSourceId === "t4" ? "is-conflict" : ""} ${isSwept ? "swept" : ""}">
        <div class="quote-head">
          <span class="mono">Trích lời họp [${quoteObj.time}] · ${escapeHtml(quoteObj.speaker)}</span>
        </div>
        "${escapeHtml(quoteObj.text)}"
      </div>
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
        ? "Trùng lịch trước khi đưa lên hàng gửi"
        : "Trùng lịch trước khi gửi phân công";

    const leadText =
      mode === "approve-hold"
        ? "Đầu việc này đang giao cho Khánh vào ngày Thứ Tư — ngày Khánh đã báo thi giữa kỳ cả ngày:"
        : "Hệ thống phát hiện đầu việc giao cho Khánh trùng ngày thi giữa kỳ cả ngày Thứ Tư:";

    return `
      <div class="conflict-modal-backdrop" data-action="c-backdrop-close" role="presentation">
        <section class="conflict-modal" role="alertdialog" aria-modal="true" aria-labelledby="conflictModalTitle">
          <div class="conflict-modal-head">
            <h2 id="conflictModalTitle"><span style="color:var(--conflict)">${ICONS.cross}</span> ${escapeHtml(headingText)}</h2>
            <span class="st-badge-inline is-conflict">Khánh bận T4</span>
          </div>

          <div class="conflict-modal-body">
            <p class="conflict-lead">${escapeHtml(leadText)}</p>

            ${targetTasks
              .map((t) => {
                const c = getKhanhExamConflict(t);
                return `
                  <div class="conflict-task-item">
                    <div class="delivery-task-top">
                      <strong>${escapeHtml(t.title)}</strong>
                      <span class="st-badge-inline is-conflict num">${escapeHtml(c ? c.slotSummary : "Thứ Tư")}</span>
                    </div>
                    <div class="roster-meta">${escapeHtml(t.owner)} · ${escapeHtml(t.spec || "—")}</div>
                  </div>
                `;
              })
              .join("")}

            <div class="quote-block is-conflict">
              <div class="quote-head">
                <span class="mono">[${examQuote.time}] · ${escapeHtml(examQuote.speaker)}</span>
              </div>
              "${escapeHtml(examQuote.text)}"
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
              <button class="btn btn-outline btn-sm" data-action="c-hold-conflicting" type="button">
                Chuyển về Tạm giữ
              </button>
              <button class="btn btn-danger-outline btn-sm" data-action="c-confirm-force-send" type="button">
                Vẫn gửi phân công
              </button>
            `
            }
          </div>
        </section>
      </div>
    `;
  }

  /* =========================================================================
     Screen 3 — Email & Discord/Teams Delivery + Automated Reminder Preview
     ========================================================================= */
  function getMemberByName(name) {
    return (
      CHOTHOP_DATA.members.find((m) => m.name === name) || {
        name: name || "Thành viên",
        email: "nhom@nhom.edu.vn",
        initial: (name || "N").charAt(0).toUpperCase()
      }
    );
  }

  function buildPlainCopyText(tasks) {
    const lines = ["[Nhóm Đồ án AI] Chốt phân công tuần 2 · Review Mentor T6 17:00", ""];
    tasks.forEach((t, idx) => {
      lines.push(
        `${idx + 1}. ${t.title} — @${t.owner} | ${t.spec || "—"} | Nhắc: ${t.checkIn || "Chưa đặt"} | Hạn: ${t.deadline}`
      );
    });
    return lines.join("\n");
  }

  function renderDeliveryCard(optKey, opt, sentTasks, heldTasks) {
    const isEmail = state.deliveryChannel === "email";
    const isAgentBatchC = optKey === "c" && !opt.manualAll;
    const senderText = isAgentBatchC
      ? "Bot ChốtHọp (gửi hàng loạt thay mặt Minh)"
      : "Minh · minh@nhom.edu.vn";
    const toEmails = CHOTHOP_DATA.members
      .slice(1)
      .map((m) => `${m.name} <${m.email}>`)
      .join(", ");

    const headerBar = `
      <div class="delivery-head">
        <div class="hairline-tabs hairline-tabs-sm" id="channelTabs" role="tablist" aria-label="Kênh gửi">
          <div class="hairline-bar"></div>
          <button class="hairline-tab ${isEmail ? "active" : ""}" data-action="set-channel" data-channel="email" type="button">
            ${ICONS.mail} Email
          </button>
          <button class="hairline-tab ${!isEmail ? "active" : ""}" data-action="set-channel" data-channel="chat" type="button">
            ${ICONS.chat} Discord / Teams
          </button>
        </div>
        <button class="btn btn-outline btn-sm" data-action="copy-summary" type="button" style="margin-bottom:6px">
          Sao chép tin
        </button>
      </div>
    `;

    const heldBanner = heldTasks.length
      ? `
        <div class="alert-strip is-conflict" style="margin-top:12px">
          <span class="alert-strip-msg">${ICONS.cross} <span>Chưa gửi: ${heldTasks.map((t) => escapeHtml(t.title)).join(", ")} (đang giữ)</span></span>
          <button class="btn btn-outline btn-sm" data-action="back-to-edit" type="button">Xử lý ngay</button>
        </div>
      `
      : "";

    if (isEmail) {
      return `
        <section>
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

          <div class="delivery-list">
            ${sentTasks
              .map((t, idx) => {
                const sentConflict = getKhanhExamConflict(t);
                const missingOwner = t.owner.includes("Chưa chốt");
                const stKind = sentConflict || missingOwner ? "alert" : "verified";
                const stLabel = sentConflict
                  ? "Trùng lịch thi T4 của Khánh"
                  : missingOwner
                  ? "Chưa chốt 1 người nhận"
                  : "Đã chốt";
                return `
                  <div class="delivery-task-row">
                    <div class="delivery-task-top">
                      <strong><span class="row-num">0${idx + 1}</span> ${escapeHtml(t.title)}</strong>
                      <div class="action-row">
                        ${sentConflict ? `<span class="st-badge-inline is-conflict">Thi T4</span>` : ""}
                        ${renderStatusIcon(stKind, stLabel)}
                      </div>
                    </div>
                    <div class="delivery-task-spec">${escapeHtml(t.spec || "—")}</div>
                    <div class="delivery-task-meta">
                      <span class="meta-inline ${missingOwner || sentConflict ? "is-conflict" : ""}">${ICONS.user} <strong>${escapeHtml(t.owner)}</strong></span>
                      <span class="meta-inline num">${ICONS.bell} <strong>${escapeHtml(t.checkIn || "Chưa đặt")}</strong></span>
                      <span class="meta-inline num">${ICONS.flag} <strong>${escapeHtml(t.deadline)}</strong></span>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
          ${heldBanner}
        </section>
      `;
    }

    return `
      <section>
        ${headerBar}
        <div class="chat-bubble">
          <div class="chat-bubble-head">
            <span class="chat-sender">
              <span class="avatar avatar-lead" aria-hidden="true">${isAgentBatchC ? "B" : "M"}</span>
              <span>${escapeHtml(isAgentBatchC ? "Bot ChốtHọp" : "Minh (Bạn)")}</span>
              <span class="mono roster-meta">20:32 · #do-an-ai</span>
            </span>
            ${renderStatusIcon("verified", "Đã ghim trong kênh")}
          </div>

          <div class="delivery-list">
            ${sentTasks
              .map(
                (t, idx) => `
              <div class="delivery-task-row">
                <div class="delivery-task-top">
                  <span><strong>0${idx + 1}. ${escapeHtml(t.title)}</strong> · <span class="mention">@${escapeHtml(t.owner)}</span></span>
                  <span class="meta-inline num">${ICONS.flag} ${escapeHtml(t.deadline)}</span>
                </div>
                <div class="delivery-task-spec">${escapeHtml(t.spec || "—")}</div>
                <div class="delivery-task-meta">
                  <span class="meta-inline num">${ICONS.bell} ${escapeHtml(t.checkIn || "Chưa đặt")}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div>
            <button class="btn btn-outline btn-sm" data-action="sim-reply" data-reply="Đã xác nhận nhận việc" type="button">
              Đã nhận việc (0/${sentTasks.length})
            </button>
          </div>
        </div>
        ${heldBanner}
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
            const shortOwner = t.owner.includes("Chưa chốt") ? "Chưa chốt" : t.owner;
            const label = t.checkIn ? `${t.checkIn} · ${shortOwner}` : `Chưa đặt · ${shortOwner}`;
            return `
              <button class="reminder-tab ${idx === safeIdx ? "active" : ""} ${t.checkIn ? "" : "is-missing"}" data-action="select-reminder-tab" data-idx="${idx}" type="button">
                ${t.checkIn ? ICONS.bell : ICONS.cross}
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
        <div class="alert-strip is-conflict">
          <span class="alert-strip-msg">${ICONS.cross} <span>Chưa đặt giờ nhắc cho <strong>${escapeHtml(task.owner)}</strong> — sẽ không gửi thông báo tự động.</span></span>
          <button class="btn btn-outline btn-sm" data-action="back-to-edit" type="button">Đặt giờ nhắc</button>
        </div>
      `;
    } else if (isEmail) {
      bodyHtml = `
        <div class="email-meta">
          <div class="email-meta-row">
            <span class="email-meta-label">Gửi lúc</span>
            <span class="email-meta-val num"><strong>${escapeHtml(task.checkIn)}</strong> · Đính kèm lịch (.ics)</span>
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
        <p class="reminder-copy">
          Chào <strong>${escapeHtml(task.owner)}</strong>, sắp tới hạn <strong>${escapeHtml(task.deadline)}</strong> cho mục <strong>${escapeHtml(task.title)}</strong> (${escapeHtml(task.spec || "—")}). Cập nhật nhanh trạng thái:
        </p>
        <div class="action-row">
          <button class="btn btn-outline btn-sm" data-action="sim-reply" data-reply="Đúng tiến độ" type="button">${ICONS.check} Đúng tiến độ</button>
          <button class="btn btn-danger-outline btn-sm" data-action="sim-reply" data-reply="Đang kẹt · Đã báo Minh" type="button">${ICONS.cross} Đang kẹt · Báo Minh</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="chat-bubble">
          <div class="chat-bubble-head">
            <span class="chat-sender">
              <span class="avatar avatar-lead" aria-hidden="true">B</span>
              <span>Bot ChốtHọp</span>
              <span class="mono roster-meta">${escapeHtml(task.checkIn)} · #do-an-ai</span>
            </span>
          </div>
          <p class="reminder-copy" style="margin:4px 0">
            <span class="mention">@${escapeHtml(task.owner)}</span> đến giờ nhắc deadline: <strong>${escapeHtml(task.title)}</strong> (${escapeHtml(task.spec || "—")}) · Hạn <strong>${escapeHtml(task.deadline)}</strong>.
          </p>
          <div class="action-row">
            <button class="btn btn-outline btn-sm" data-action="sim-reply" data-reply="Đúng tiến độ" type="button">${ICONS.check} Đúng tiến độ</button>
            <button class="btn btn-danger-outline btn-sm" data-action="sim-reply" data-reply="Đang kẹt · Đã báo Minh" type="button">${ICONS.cross} Đang kẹt · Báo Minh</button>
          </div>
        </div>
      `;
    }

    return `
      <section>
        <div class="pane-head">
          <h2>${isEmail ? "Email nhắc deadline tự động" : "Bot nhắc deadline tự động"}</h2>
          <span class="st-badge-inline ${scheduledCount === sentTasks.length ? "is-ink" : "is-conflict"} num">
            ${scheduledCount === sentTasks.length ? ICONS.check : ICONS.cross} ${scheduledCount}/${sentTasks.length} lịch nhắc
          </span>
        </div>
        ${tabsHtml}
        ${bodyHtml}
      </section>
    `;
  }

  function renderScreen3(optKey, rv) {
    const opt = state.opts[optKey];
    const nextOpt = getNextOptionId();
    const sentTasks = optKey === "c" ? opt.tasks.filter((t) => t.queue === "auto") : opt.tasks;
    const heldTasks = optKey === "c" ? opt.tasks.filter((t) => t.queue === "hold") : [];
    const scheduledCount = sentTasks.filter((t) => Boolean(t.checkIn)).length;
    const isEmail = state.deliveryChannel === "email";
    const channelLabel = isEmail ? "Email" : "kênh #do-an-ai";

    const isSent = opt.resultMode === "sent";
    const isRecalled = opt.resultMode === "recalled";

    let statusText = isEmail
      ? `Xem trước Email phân công & ${scheduledCount} lịch nhắc tự động`
      : `Xem trước tin nhắn #do-an-ai & ${scheduledCount} lịch nhắc tự động`;
    let statusIcon = ICONS.mail;

    if (isSent) {
      statusIcon = ICONS.verified;
      statusText =
        optKey === "c" && !opt.manualAll
          ? `Agent đã gửi ${sentTasks.length}/${opt.tasks.length} việc qua ${channelLabel} & đặt ${scheduledCount} lịch nhắc${heldTasks.length ? ` · ${heldTasks.length} việc đang giữ` : ""}`
          : `Đã gửi ${sentTasks.length} việc qua ${channelLabel} & đặt ${scheduledCount} lịch nhắc tự động${heldTasks.length ? ` · ${heldTasks.length} việc đang giữ` : ""}`;
    } else if (isRecalled) {
      statusIcon = ICONS.cross;
      statusText = "Đã thu hồi bản gửi & hủy lịch nhắc tự động";
    }

    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot(isSent ? "done" : optKey)}
          <div class="page-title-block">
            <h1>${isSent ? "Đã gửi phân công & đặt lịch nhắc" : isRecalled ? "Đã thu hồi" : "Xác nhận trước khi gửi"}</h1>
            <div class="page-meta-row">
              <span>${escapeHtml(CHOTHOP_DATA.optionsMeta[optKey].expectationTag)}</span>
            </div>
          </div>
        </div>
        <div class="action-row">
          ${
            !isSent
              ? `
            <button class="btn btn-outline btn-sm" data-action="back-to-edit" type="button">Quay lại sửa</button>
            <button class="btn btn-primary btn-sm" data-action="confirm-send" type="button">
              ${isEmail ? "Gửi Email & đặt lịch nhắc" : "Gửi kênh chat & đặt lịch nhắc"}
            </button>
          `
              : ""
          }
        </div>
      </div>

      <div class="status-strip ${isRecalled ? "is-conflict" : ""} ${rv ? "reveal d1" : ""}">
        <div class="status-strip-left">
          <span>${statusIcon}</span>
          <span>${escapeHtml(statusText)}</span>
        </div>
        ${
          state.deleteAfterSend && isSent
            ? `<span class="meta-inline">${ICONS.check} Đã xóa bản ghi gốc</span>`
            : ""
        }
      </div>

      <div class="result-split ${rv ? "reveal d2" : ""}">
        <div class="result-col">
          ${renderDeliveryCard(optKey, opt, sentTasks, heldTasks)}
        </div>

        <div class="result-col">
          ${renderReminderPreviewCard(sentTasks)}

          <aside class="recovery-section">
            <h2 class="section-label" style="margin-bottom:4px">Kiểm soát & Phục hồi</h2>
            <div class="recovery-actions">
              ${
                isSent
                  ? `<button class="btn btn-danger-outline" data-action="recall-send" type="button">Thu hồi & Hủy lịch nhắc</button>`
                  : ""
              }
              <button class="btn btn-outline" data-action="back-to-edit" type="button">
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

  /* =========================================================================
     Post-3/3 Comparison & Final Selection Screen (Swiss 3-Column Hairline)
     ========================================================================= */
  function renderCompareScreen(rv) {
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
        desc: "AI phác nháp song song lời họp, đánh dấu các ô suy đoán để rà và chốt."
      },
      {
        id: "c",
        code: "Option C",
        tag: "Agent tự động · Tạm giữ",
        desc: "Agent tự xếp sẵn hàng gửi cho việc rõ, tạm giữ riêng mục rủi ro chờ duyệt."
      }
    ];

    return `
      <div class="page-head ${rv}">
        <div class="page-head-left">
          ${renderMascot("done")}
          <div class="page-title-block">
            <h1>Chọn phương án phù hợp nhất</h1>
            <div class="page-meta-row">
              <span class="st-badge-inline is-ink num">${ICONS.verified} Đã xong 3 / 3</span>
              <span class="page-meta-sep">·</span>
              <span>Chọn 1 phương án cho nhóm bạn hoặc mở xem lại bất kỳ phương án nào</span>
            </div>
          </div>
        </div>
      </div>

      <div class="compare-cols ${rv ? "reveal d1" : ""}">
        ${cards
          .map((c) => {
            const isChosen = state.chosenOption === c.id;
            return `
              <article class="compare-col ${isChosen ? "is-selected" : ""}">
                <div class="compare-col-head">
                  ${renderMascot(isChosen ? "done" : c.id)}
                  ${isChosen ? renderStatusIcon("verified", "Đã chọn") : ""}
                </div>
                <div>
                  <h2>${escapeHtml(c.code)}</h2>
                  <div class="roster-meta" style="margin-top:2px">${escapeHtml(c.tag)}</div>
                </div>
                <p class="compare-desc">${escapeHtml(c.desc)}</p>
                <div class="compare-actions">
                  <button class="btn ${isChosen ? "btn-primary" : "btn-outline"} btn-sm" data-action="choose-final-opt" data-opt="${c.id}" type="button">
                    ${isChosen ? `Đã chọn ${c.code}` : `Chọn ${c.code}`}
                  </button>
                  <button class="btn btn-ghost btn-sm" data-action="switch-opt" data-opt="${c.id}" type="button">
                    Xem lại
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
        <div class="status-strip" style="margin-top:20px">
          <div class="status-strip-left">
            ${ICONS.verified}
            <span>Bạn đã chọn <strong>${CHOTHOP_DATA.optionsMeta[state.chosenOption].code}</strong> · Sẵn sàng trao đổi với người điều phối.</span>
          </div>
          <button class="btn btn-outline btn-sm" data-action="reset-all" type="button">
            Đặt lại cho người thử tiếp theo
          </button>
        </div>
      `
          : ""
      }
    `;
  }

  /* =========================================================================
     Topbar Hairline Tabs & Gliding 1.5px Ink Bar Measurement
     ========================================================================= */
  function renderTopBar() {
    const topTabs = document.getElementById("topTabs");
    const topNavSlot = document.getElementById("topNavSlot");
    const mainSheet = document.getElementById("mainSheet");
    const seq = getSequence();
    const unlocked = canBrowseOptions();

    mainSheet.classList.toggle("is-intro", state.view === "intro");

    if (state.view === "intro") {
      if (state.topTabMode !== "intro") {
        topTabs.innerHTML = "";
        state.topTabMode = "intro";
      }
      topNavSlot.innerHTML = `<span class="turn-tag">Mentor: T6 17:00</span>`;
      return;
    }

    if (state.view === "compare") {
      if (state.topTabMode !== "compare") {
        topTabs.innerHTML = `
          <div class="hairline-bar"></div>
          ${seq
            .map(
              (optId) => `
            <button class="hairline-tab" data-action="switch-opt" data-opt="${optId}" type="button">
              ${escapeHtml(CHOTHOP_DATA.optionsMeta[optId].code)}
            </button>
          `
            )
            .join("")}
          <button class="hairline-tab active" data-action="go-compare" type="button">So sánh & Chọn</button>
        `;
        state.topTabMode = "compare";
      } else {
        topTabs.querySelectorAll(".hairline-tab").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.action === "go-compare");
        });
      }
      topNavSlot.innerHTML = `<span class="turn-tag">3 / 3</span>`;
      return;
    }

    // state.view === "option"
    const opt = state.opts[state.currentOpt];
    if (state.topTabMode !== "option") {
      topTabs.innerHTML = `
        <div class="hairline-bar"></div>
        <button class="hairline-tab" data-action="goto-step" data-step="1" type="button"><span class="tab-idx">01</span> Cuộc họp</button>
        <button class="hairline-tab" data-action="goto-step" data-step="2" type="button"><span class="tab-idx">02</span> Chốt việc</button>
        <button class="hairline-tab" data-action="goto-step" data-step="3" type="button"><span class="tab-idx">03</span> Kết quả</button>
      `;
      state.topTabMode = "option";
    }

    topTabs.querySelectorAll(".hairline-tab").forEach((btn) => {
      const stepNum = Number(btn.dataset.step);
      btn.classList.toggle("active", opt.step === stepNum);
      btn.disabled = stepNum === 3 && !opt.completed && opt.step < 3;
    });

    if (unlocked) {
      topNavSlot.innerHTML = `
        <div class="opt-mini-switch" aria-label="Chuyển phương án">
          ${seq
            .map((optId) => {
              const isAct = state.currentOpt === optId;
              return `<button class="opt-mini-btn ${isAct ? "active" : ""}" data-action="switch-opt" data-opt="${optId}" type="button">${optId.toUpperCase()}</button>`;
            })
            .join("")}
          <button class="opt-mini-btn" data-action="go-compare" type="button">Chọn</button>
        </div>
      `;
    } else {
      topNavSlot.innerHTML = `<span class="turn-tag">Lượt ${getCurrentTurnNumber()} / 3</span>`;
    }
  }

  function syncHairlineBars() {
    document.querySelectorAll(".hairline-tabs").forEach((nav) => {
      const bar = nav.querySelector(".hairline-bar");
      const active = nav.querySelector(".hairline-tab.active");
      if (!bar) return;
      if (active) {
        bar.style.width = `${active.offsetWidth}px`;
        bar.style.transform = `translateX(${active.offsetLeft}px)`;
      } else {
        bar.style.width = "0px";
      }
    });
  }

  /* =========================================================================
     Facilitator Drawer (Alt + F — Unchanged Pedagogical Content)
     ========================================================================= */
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
            <button class="btn btn-sm ${state.orderKey === key ? "btn-primary" : "btn-outline"}" data-action="set-order" data-order="${key}" type="button">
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
          <button class="btn btn-sm btn-outline" data-action="toggle-unlock" type="button">
            ${state.unlockAll ? "Khóa lại tuần tự 1→2→3" : "Mở khóa nhanh A / B / C"}
          </button>
          <button class="btn btn-sm btn-outline" data-action="go-intro" type="button">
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

  /* =========================================================================
     Master Render Loop (Route-Aware Reveal — No Flashing on Micro-Edits)
     ========================================================================= */
  function render() {
    renderTopBar();

    const routeKey =
      state.view === "option"
        ? `option:${state.currentOpt}:${state.opts[state.currentOpt].step}`
        : state.view;
    const shouldReveal = routeKey !== state.lastRouteKey;
    state.lastRouteKey = routeKey;
    const rv = shouldReveal ? "reveal" : "";

    const root = document.getElementById("screenRoot");

    if (state.view === "intro") {
      root.innerHTML = renderIntroScreen(rv);
    } else if (state.view === "compare") {
      root.innerHTML = renderCompareScreen(rv);
    } else {
      const optKey = state.currentOpt;
      const opt = state.opts[optKey];
      if (opt.step === 1) {
        root.innerHTML = renderScreen1(optKey, rv);
      } else if (opt.step === 2) {
        if (optKey === "a") root.innerHTML = renderScreen2A(rv);
        else if (optKey === "b") root.innerHTML = renderScreen2B(rv);
        else root.innerHTML = renderScreen2C(rv);
      } else {
        root.innerHTML = renderScreen3(optKey, rv);
      }
    }

    renderFacilitatorDrawer();

    if (state.scanPulse) {
      state.scanPulse = false;
      if (state.scanCleanupTimer) {
        clearTimeout(state.scanCleanupTimer);
      }
      state.scanCleanupTimer = window.setTimeout(() => {
        const stage = document.getElementById("splitStage");
        if (stage) stage.classList.remove("scanning");
        state.scanCleanupTimer = null;
      }, 600);
    }

    requestAnimationFrame(syncHairlineBars);
  }

  function resetAll() {
    state.view = "intro";
    state.unlockAll = false;
    state.chosenOption = null;
    state.deliveryChannel = "email";
    state.previewReminderIdx = 0;
    state.deleteAfterSend = true;
    state.sweptQuoteKey = null;
    state.opts = {
      a: createOptionAState(),
      b: createOptionBState(),
      c: createOptionCState()
    };
    state.currentOpt = getSequence()[0];
    showToast("Đã đặt lại về màn hình bối cảnh ban đầu");
    render();
  }

  /* =========================================================================
     Global Click Delegation
     ========================================================================= */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const optKey = state.currentOpt;
    const opt = state.opts[optKey];

    if (action === "select-task") {
      const targetOpt = state.opts[btn.dataset.opt];
      if (targetOpt) {
        targetOpt.selectedTaskId = btn.dataset.taskId;
        state.sweptQuoteKey = null;
        if (btn.dataset.opt === "b") {
          const picked = targetOpt.tasks.find((t) => t.id === btn.dataset.taskId);
          if (picked) targetOpt.activeSourceId = picked.sourceId;
        }
        render();
      }
      return;
    }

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
      state.view = "intro";
      state.facilitatorOpen = false;
      render();
      return;
    }

    if (action === "go-compare") {
      if (canBrowseOptions()) {
        state.view = "compare";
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
      state.currentOpt = btn.dataset.opt;
      state.view = "option";
      state.opts[state.currentOpt].step = 1;
      render();
      return;
    }

    if (action === "switch-opt") {
      if (!canBrowseOptions()) return;
      state.currentOpt = btn.dataset.opt;
      state.view = "option";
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
      const sentTasks = optKey === "c" ? opt.tasks.filter((t) => t.queue === "auto") : opt.tasks;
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
      opt.step = 2;
      render();
      return;
    }

    if (action === "reset-all") {
      resetAll();
      return;
    }

    if (action === "set-order") {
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
      if (opt.linterActive) {
        state.scanPulse = true;
        const firstFlagged = opt.tasks.find(
          (t) => evaluateTaskIssuesA(t).filter((iss) => !opt.dismissedIssues[iss.key]).length > 0
        );
        if (firstFlagged) opt.selectedTaskId = firstFlagged.id;
      }
      render();
      return;
    }

    if (action === "a-toggle-transcript") {
      opt.showTranscript = !opt.showTranscript;
      render();
      return;
    }

    if (action === "a-show-source") {
      const tid = btn.dataset.taskId;
      const sid = btn.dataset.sourceId;
      opt.openQuoteTaskId = tid;
      opt.openQuoteSourceId = sid;
      state.sweptQuoteKey = `a:${tid}:${sid}`;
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
      if (opt.activeSourceId) {
        const targetRow = document.querySelector(`[data-transcript-id="${sid}"]`);
        if (targetRow) targetRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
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
        if (t.durationGuessed) {
          t.duration = "";
          t.durationGuessed = false;
        }
        t.checkGuessed = false;
      });
      showToast("Đã xóa phần AI suy đoán · giữ lại dữ liệu đã xác nhận");
      render();
      return;
    }

    /* Option C Actions (100% Preserved from Hoàng Anh's 0baef64) */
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

    if (action === "c-manual-all") {
      opt.manualAll = true;
      opt.conflictDialogMode = null;
      showToast("Đã chuyển toàn bộ sang duyệt tay");
      render();
      return;
    }

    if (action === "c-toggle-quote") {
      const tid = btn.dataset.taskId;
      const sid = btn.dataset.sourceId || null;
      opt.openQuoteTaskId = tid;
      opt.openQuoteSourceId = sid;
      state.sweptQuoteKey = `c:${tid}:${sid}`;
      render();
      return;
    }

    if (action === "c-toggle-edit") {
      const task = opt.tasks.find((t) => t.id === btn.dataset.taskId);
      if (task) {
        task.editing = !task.editing;
        if (!task.editing) {
          const conflict = getKhanhExamConflict(task);
          if (conflict) {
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
        opt.conflictOverrideConfirmed = false;
        task.queue = "auto";
        task.confidence = "low";
        task.badge = "Trùng lịch T4";
        task.note = "Đang giao Khánh vào ngày thi giữa kỳ T4";
        showToast("Đã đưa lên hàng gửi · Đang gắn cảnh báo trùng lịch T4");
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
      const remaining = opt.tasks.find((t) => t.queue === "hold" || t.queue === "auto");
      opt.selectedTaskId = remaining ? remaining.id : null;
      render();
      return;
    }

    if (action === "c-send-now") {
      const conflicting = opt.tasks.filter((t) => t.queue === "auto" && getKhanhExamConflict(t));
      if (conflicting.length > 0) {
        opt.conflictDialogMode = "send-now";
        opt.conflictDialogTaskId = null;
        render();
        return;
      }
      opt.conflictDialogMode = null;
      opt.step = 3;
      opt.resultMode = "sent";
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
      if (firstConflict) {
        opt.selectedTaskId = firstConflict.id;
        firstConflict.editing = true;
      }
      render();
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

    if (action === "c-confirm-force-send") {
      opt.conflictDialogMode = null;
      opt.conflictDialogTaskId = null;
      opt.conflictOverrideConfirmed = true;
      opt.step = 3;
      opt.resultMode = "sent";
      opt.completed = true;
      showToast("Đã xác nhận gửi bản phân công");
      render();
      return;
    }
  });

  /* Field Edits Delegation */
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.dataset.opt || !el.dataset.taskId || !el.dataset.field) return;
    if (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA") return;
    if (el.dataset.opt !== "c") return;
    const opt = state.opts.c;
    const task = opt && opt.tasks.find((t) => t.id === el.dataset.taskId);
    if (!task) return;
    const wasMissingSpec = !task.spec || !task.spec.trim();
    task[el.dataset.field] = el.value;
    if (el.dataset.field === "spec" && task.queue === "hold") {
      const nowMissingSpec = !task.spec || !task.spec.trim();
      if (wasMissingSpec !== nowMissingSpec) {
        const activeId = el.id;
        const pos = el.selectionStart;
        render();
        const restored = document.getElementById(activeId);
        if (restored) {
          restored.focus();
          if (typeof pos === "number") restored.setSelectionRange(pos, pos);
        }
      }
    }
  });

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

    if (optKey === "c" && (el.dataset.field === "spec" || el.dataset.field === "duration")) {
      task[el.dataset.field] = el.value;
      return;
    }

    pushHistory(optKey);
    task[el.dataset.field] = el.value;

    if (optKey === "b") {
      if (el.dataset.field === "spec") task.specGuessed = false;
      if (el.dataset.field === "owner") task.ownerGuessed = false;
      if (el.dataset.field === "checkIn") task.checkGuessed = false;
      if (el.dataset.field === "duration") task.durationGuessed = false;
    }
    if (optKey === "c") {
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

  window.addEventListener("resize", syncHairlineBars);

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
