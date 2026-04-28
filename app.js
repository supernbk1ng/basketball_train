const trainingPlan = [
  {
    day: "周一",
    weekdayIndex: 1,
    type: "健身房",
    theme: "下肢力量 + 核心 + 爆发",
    intensity: "高",
    duration: "75–90分钟",
    color: "#ff5d73",
    goal: "提升第一步、起跳、对抗、落地稳定性。",
    sections: [
      {
        title: "热身，10–12分钟",
        note: "动态拉伸 + 激活。",
        headers: ["动作", "组数"],
        rows: [
          ["慢跑或划船机", "5分钟"],
          ["髋关节绕环", "2×10/侧"],
          ["弓步转体", "2×8/侧"],
          ["弹力带侧走", "2×12/侧"],
          ["原地小跳 + 落地稳定", "3×5"],
        ],
      },
      {
        title: "主训练",
        headers: ["动作", "组数 × 次数", "重点"],
        rows: [
          ["前蹲或高脚杯深蹲", "4×5–6", "控制下蹲，快速起身"],
          ["罗马尼亚硬拉", "4×6–8", "练臀腿后链"],
          ["保加利亚分腿蹲", "3×8/侧", "单腿力量和平衡"],
          ["箱跳", "4×4", "每次都追求高质量爆发"],
          ["侧向跨步登箱", "3×8/侧", "模拟横向移动"],
          ["Pallof Press 抗旋转", "3×10/侧", "核心稳定"],
          ["平板支撑 + 触肩", "3×30–40秒", "防止身体晃动"],
        ],
      },
      {
        title: "收尾",
        text: "轻松拉伸8分钟，重点拉伸小腿、臀部、股四头肌、髋屈肌。",
      },
    ],
  },
  {
    day: "周二",
    weekdayIndex: 2,
    type: "球场",
    theme: "投篮基本功 + 中强度运球终结",
    intensity: "中",
    duration: "75–90分钟",
    color: "#ffd166",
    goal: "建立稳定投篮动作，提升命中率和节奏感。",
    sections: [
      {
        title: "1. 近距离手感，15分钟",
        headers: ["内容", "要求"],
        rows: [
          ["篮下单手投篮", "每侧进20个"],
          ["近距离定点投篮", "5点，每点进10个"],
          ["罚球", "20个，记录命中"],
        ],
      },
      {
        title: "2. 中距离 + 三分基础，25分钟",
        headers: ["训练", "目标"],
        rows: [
          ["5点中距离", "每点进8个"],
          ["5点三分或长两分", "每点进5个"],
          ["接球投篮，1-2步", "50次出手"],
          ["接球投篮，hop step", "50次出手"],
        ],
      },
      {
        title: "3. 运球 + 终结，25分钟",
        headers: ["动作", "次数"],
        rows: [
          ["右手变向突破上篮", "10进"],
          ["左手变向突破上篮", "10进"],
          ["急停跳投", "30次出手"],
          ["后撤步中投或三分", "30次出手"],
          ["欧洲步/抛投/反手上篮", "每项10进"],
        ],
      },
      {
        title: "4. 罚球压力测试",
        text: "连续罚球20个，目标至少15中。每次训练都记录。",
      },
    ],
  },
  {
    day: "周三",
    weekdayIndex: 3,
    type: "健身房",
    theme: "上肢稳定 + 单腿平衡 + 横移敏捷",
    intensity: "中高",
    duration: "70–85分钟",
    color: "#ff9f1c",
    goal: "增强对抗、护球、肩部稳定、防守滑步能力。",
    sections: [
      {
        title: "热身",
        headers: ["动作", "组数"],
        rows: [
          ["跳绳", "5分钟"],
          ["肩胛俯卧撑", "2×12"],
          ["弹力带外旋", "2×15"],
          ["熊爬", "2×15米"],
          ["侧滑步", "3×15米"],
        ],
      },
      {
        title: "主训练",
        headers: ["动作", "组数 × 次数", "重点"],
        rows: [
          ["哑铃卧推", "4×6–8", "上肢推力"],
          ["引体向上或高位下拉", "4×6–10", "背部和对抗稳定"],
          ["单臂哑铃划船", "3×8/侧", "身体抗旋转"],
          ["地雷管旋转推", "3×8/侧", "核心旋转爆发"],
          ["单腿罗马尼亚硬拉", "3×8/侧", "平衡和后链"],
          ["侧向弓步", "3×8/侧", "防守横移"],
          ["药球砸地或旋转抛球", "4×5", "爆发力"],
          ["死虫 + Bird Dog", "各3×10/侧", "核心控制"],
        ],
      },
    ],
  },
  {
    day: "周四",
    weekdayIndex: 4,
    type: "球场",
    theme: "比赛速度投篮 + 防守脚步 + 体能",
    intensity: "高",
    duration: "90分钟",
    color: "#ff5d73",
    goal: "把投篮从“站着准”变成“跑动、疲劳、接球后也准”。",
    sections: [
      {
        title: "1. 热身，10分钟",
        text: "慢跑、动态拉伸、运球绕场、左右手上篮各10进。",
      },
      {
        title: "2. 比赛速度投篮，35分钟",
        headers: ["训练", "要求"],
        rows: [
          ["45度接球投篮", "左右各25次"],
          ["底角接球投篮", "左右各25次"],
          ["运一步急停跳投", "左右各20次"],
          ["绕锥接球投篮", "50次"],
          ["快攻拖车三分/中投", "30次"],
        ],
      },
      {
        title: "3. 防守脚步，20分钟",
        headers: ["动作", "组数"],
        rows: [
          ["罚球线到底线防守滑步", "5组"],
          ["Z字形滑步", "5组"],
          ["Closeout 冲刺急停举手", "4×5"],
          ["滑步 + 转身冲刺", "4×4"],
        ],
      },
      {
        title: "4. 篮球专项体能，15分钟",
        note: "做8轮，结束后罚球20个，目标是在心率高时仍能稳定出手。",
        headers: ["内容", "时间"],
        rows: [
          ["底线折返跑", "20秒"],
          ["休息", "40秒"],
        ],
      },
    ],
  },
  {
    day: "周五",
    weekdayIndex: 5,
    type: "主动恢复",
    theme: "轻投篮 + 拉伸 + 灵活性",
    intensity: "低",
    duration: "45–60分钟",
    color: "#43d17a",
    goal: "恢复身体，同时保持手感，为周六高质量实战做准备。",
    sections: [
      {
        title: "恢复训练",
        headers: ["内容", "时间"],
        rows: [
          ["轻松慢跑或骑车", "10分钟"],
          ["髋、踝、胸椎灵活性", "15分钟"],
          ["近距离投篮", "50次"],
          ["罚球", "30个"],
          ["中低强度定点投篮", "100次以内"],
          ["泡沫轴/拉伸", "10分钟"],
        ],
      },
      {
        title: "注意",
        text: "周五不要练狠：不要做大重量深蹲、硬拉、冲刺折返，也不要打太激烈的野球。",
      },
    ],
  },
  {
    day: "周六",
    weekdayIndex: 6,
    type: "球场",
    theme: "实战模拟 + 高压投篮 + 小比赛",
    intensity: "高",
    duration: "90–120分钟",
    color: "#ff5d73",
    goal: "把这一周的力量、脚步、投篮转化到比赛表现。",
    sections: [
      {
        title: "1. 热身，15分钟",
        text: "动态热身 + 上篮 + 近距离投篮。",
      },
      {
        title: "2. 技术组合，30分钟",
        headers: ["训练", "要求"],
        rows: [
          ["变向突破 + 急停投篮", "30次"],
          ["接球三威胁 + 突破终结", "30次"],
          ["挡拆后投篮或突破", "30次"],
          ["Closeout阅读：投/突/传", "30次"],
        ],
      },
      {
        title: "3. 高压投篮，20分钟",
        note: "选择3个测试。",
        headers: ["测试", "目标"],
        rows: [
          ["5点投篮，每点10球", "记录命中率"],
          ["100球投篮挑战", "目标≥60中"],
          ["连续罚球", "目标连续进8个"],
          ["跑动后三分/中投", "50球记录命中"],
        ],
      },
      {
        title: "4. 实战，30–60分钟",
        headers: ["任务", "目标"],
        rows: [
          ["每次接球先看篮筐", "增强威胁"],
          ["至少完成5次无球跑位接球", "练空切和接球投"],
          ["防守端每回合保持低重心", "提升比赛习惯"],
          ["每节后记录失误和投篮选择", "复盘决策"],
        ],
      },
    ],
  },
  {
    day: "周日",
    weekdayIndex: 0,
    type: "休息",
    theme: "完整休息",
    intensity: "低",
    duration: "不训练",
    color: "#43d17a",
    goal: "让力量和技术真正吸收，补足恢复。",
    sections: [
      {
        title: "完整休息",
        text: "不安排正式训练。可以散步、轻拉伸、补睡眠。备赛期间，休息不是偷懒，而是让力量和技术真正吸收。",
      },
    ],
  },
];

const shootingVolume = {
  headers: ["训练日", "投篮出手量"],
  rows: [
    ["周二", "250–350球"],
    ["周四", "250–400球"],
    ["周五", "100–150球，轻量"],
    ["周六", "300–500球，含实战"],
    ["每周总量", "900–1400球"],
  ],
};

const metrics = [
  ["罚球命中率", "≥75%"],
  ["空位中投", "≥60%"],
  ["空位三分", "≥35% 起步"],
  ["疲劳后三分/中投", "逐周提升"],
  ["100球挑战", "每周记录一次"],
];

const progression = [
  ["适应周", "按计划执行，重点是动作标准和记录数据。"],
  ["加量周", "健身房每个主动动作加1组，投篮每次多50球。"],
  ["高强度周", "球场训练加入更多比赛速度、closeout、对抗和疲劳投篮，力量训练保持爆发速度。"],
  ["减量备赛周", "如果比赛就在第4周，训练量减少20%–40%，保留手感和轻爆发。"],
];

const pregame = {
  headers: ["日期", "安排"],
  rows: [
    ["周一", "轻中等力量，全身激活，不练到酸"],
    ["周二", "投篮 + 战术跑位，中等量"],
    ["周三", "轻球场训练 + 罚球"],
    ["周四", "比赛速度短训练，时间控制在60分钟内"],
    ["周五", "只投篮、拉伸、早点睡"],
    ["周六", "比赛"],
    ["周日", "恢复"],
  ],
};

const standards = [
  "力量训练不追求练废，追求移动更快、跳得更稳。",
  "投篮训练先动作质量，再速度，再对抗。",
  "每周至少一次记录投篮数据。",
  "下肢大强度训练之间至少隔48小时。",
  "周五低强度，周日真休息。",
];

const state = {
  selectedDay: getTodayPlan().day,
};

const elements = {
  today: document.querySelector("#today"),
  scheduleGrid: document.querySelector("#schedule-grid"),
  detail: document.querySelector("#detail"),
  shootingVolume: document.querySelector("#shooting-volume"),
  metrics: document.querySelector("#metrics"),
  recordForm: document.querySelector("#record-form"),
  recordDate: document.querySelector("#record-date"),
  recordDay: document.querySelector("#record-day"),
  recordList: document.querySelector("#record-list"),
  progression: document.querySelector("#progression"),
  pregame: document.querySelector("#pregame"),
  standards: document.querySelector("#standards"),
};

function getTodayPlan() {
  const day = new Date().getDay();
  return trainingPlan.find((item) => item.weekdayIndex === day) ?? trainingPlan[0];
}

function getIntensityClass(intensity) {
  if (intensity === "高") return "high";
  if (intensity === "低") return "low";
  return "medium";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTable({ headers, rows }) {
  return `
    <div class="data-table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderToday() {
  const todayPlan = getTodayPlan();
  elements.today.style.setProperty("--day-color", todayPlan.color);
  elements.today.innerHTML = `
    <div>
      <div class="today-title">
        <span class="badge">今天 · ${escapeHtml(todayPlan.day)}</span>
        <span class="badge ${getIntensityClass(todayPlan.intensity)}">强度 ${escapeHtml(todayPlan.intensity)}</span>
        <span class="badge">${escapeHtml(todayPlan.duration)}</span>
      </div>
      <h2>${escapeHtml(todayPlan.type)}：${escapeHtml(todayPlan.theme)}</h2>
      <p>${escapeHtml(todayPlan.goal)}</p>
    </div>
    <button class="button primary" type="button" data-select-day="${escapeHtml(todayPlan.day)}">打开今天训练</button>
  `;
}

function renderScheduleGrid() {
  const todayPlan = getTodayPlan();
  elements.scheduleGrid.innerHTML = trainingPlan
    .map(
      (plan) => `
        <button
          class="day-card ${plan.day === state.selectedDay ? "active" : ""} ${plan.day === todayPlan.day ? "today" : ""}"
          type="button"
          style="--day-color: ${plan.color}"
          data-select-day="${escapeHtml(plan.day)}"
          aria-pressed="${plan.day === state.selectedDay}"
        >
          <div class="day-label">
            <span>${escapeHtml(plan.day)}</span>
            <span>${plan.day === todayPlan.day ? "今天" : escapeHtml(plan.type)}</span>
          </div>
          <h3>${escapeHtml(plan.theme)}</h3>
          <div class="badges">
            <span class="badge ${getIntensityClass(plan.intensity)}">${escapeHtml(plan.intensity)}</span>
            <span class="badge">${escapeHtml(plan.type)}</span>
          </div>
          <div class="duration">${escapeHtml(plan.duration)}</div>
        </button>
      `,
    )
    .join("");
}

function getChecklistItems(plan) {
  return plan.sections.flatMap((section) => {
    if (section.rows) {
      return section.rows.map((row) => ({
        id: `${section.title}-${row[0]}`,
        label: `${row[0]} · ${row[1] ?? ""}`,
      }));
    }

    return [
      {
        id: section.title,
        label: section.title,
      },
    ];
  });
}

function getChecklistState(day) {
  try {
    return JSON.parse(localStorage.getItem(`basketball-checks-${day}`)) ?? {};
  } catch {
    return {};
  }
}

function saveChecklistState(day, checks) {
  localStorage.setItem(`basketball-checks-${day}`, JSON.stringify(checks));
}

function renderChecklist(plan) {
  const checklistItems = getChecklistItems(plan);
  const checks = getChecklistState(plan.day);
  const checkedCount = checklistItems.filter((item) => checks[item.id]).length;
  const percent = checklistItems.length ? Math.round((checkedCount / checklistItems.length) * 100) : 0;

  return {
    checkedCount,
    total: checklistItems.length,
    percent,
    html: checklistItems
      .map(
        (item) => `
          <label class="check-item">
            <input
              type="checkbox"
              data-check-day="${escapeHtml(plan.day)}"
              data-check-id="${escapeHtml(item.id)}"
              ${checks[item.id] ? "checked" : ""}
            />
            <span>${escapeHtml(item.label)}</span>
          </label>
        `,
      )
      .join(""),
  };
}

function renderDetail() {
  const plan = trainingPlan.find((item) => item.day === state.selectedDay) ?? trainingPlan[0];
  const checklist = renderChecklist(plan);

  elements.detail.style.setProperty("--day-color", plan.color);
  elements.detail.innerHTML = `
    <div class="detail-header">
      <article class="detail-title-card">
        <div class="badges">
          <span class="badge">${escapeHtml(plan.day)}</span>
          <span class="badge ${getIntensityClass(plan.intensity)}">强度 ${escapeHtml(plan.intensity)}</span>
          <span class="badge">${escapeHtml(plan.duration)}</span>
        </div>
        <h2>${escapeHtml(plan.type)}：${escapeHtml(plan.theme)}</h2>
        <p>${escapeHtml(plan.goal)}</p>
      </article>
      <aside class="progress-card">
        <span class="card-kicker">今日打卡</span>
        <div class="progress-number">
          <strong>${checklist.percent}</strong>
          <span>%</span>
        </div>
        <p>${checklist.checkedCount}/${checklist.total} 项完成</p>
        <div class="progress-bar" aria-hidden="true">
          <span style="width: ${checklist.percent}%"></span>
        </div>
      </aside>
    </div>
    <div class="checklist">${checklist.html}</div>
    <div class="section-list">
      ${plan.sections
        .map(
          (section) => `
          <article class="workout-section">
            <div class="workout-section-header">
              <h3>${escapeHtml(section.title)}</h3>
              ${section.note ? `<p>${escapeHtml(section.note)}</p>` : ""}
            </div>
            ${section.rows ? renderTable(section) : `<p class="note-box">${escapeHtml(section.text)}</p>`}
          </article>
        `,
        )
        .join("")}
    </div>
  `;
}

function renderInsights() {
  elements.shootingVolume.innerHTML = renderTable(shootingVolume);
  elements.metrics.innerHTML = metrics
    .map(
      ([name, target]) => `
        <div class="metric-item">
          <strong>${escapeHtml(name)}</strong>
          <span>${escapeHtml(target)}</span>
        </div>
      `,
    )
    .join("");
  elements.progression.innerHTML = progression
    .map(
      ([title, text], index) => `
        <div class="timeline-item" data-step="${index + 1}">
          <strong>${escapeHtml(title)}</strong>
          <p>${escapeHtml(text)}</p>
        </div>
      `,
    )
    .join("");
  elements.pregame.innerHTML = renderTable(pregame);
  elements.standards.innerHTML = standards.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function initializeRecordForm() {
  elements.recordDate.valueAsDate = new Date();
  elements.recordDay.innerHTML = trainingPlan
    .map((plan) => `<option value="${escapeHtml(plan.day)}">${escapeHtml(plan.day)} · ${escapeHtml(plan.theme)}</option>`)
    .join("");
  elements.recordDay.value = state.selectedDay;
  renderRecords();
}

function getRecords() {
  try {
    return JSON.parse(localStorage.getItem("basketball-training-records")) ?? [];
  } catch {
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem("basketball-training-records", JSON.stringify(records));
}

function formatPercent(made, attempted) {
  const madeNumber = Number(made);
  const attemptedNumber = Number(attempted);
  if (!attemptedNumber) return "";
  return `${Math.round((madeNumber / attemptedNumber) * 100)}%`;
}

function renderRecords() {
  const records = getRecords();
  if (!records.length) {
    elements.recordList.innerHTML = `<div class="note-box">还没有记录。训练后保存一次，就能在这里看到最近表现。</div>`;
    return;
  }

  elements.recordList.innerHTML = records
    .slice(0, 6)
    .map((record) => {
      const freeThrowPercent = formatPercent(record.freeThrowsMade, record.freeThrowsAttempted);
      return `
        <article class="record-card">
          <div>
            <strong>${escapeHtml(record.date)} · ${escapeHtml(record.day)}</strong>
            <div class="record-stats">
              ${
                record.freeThrowsMade || record.freeThrowsAttempted
                  ? `<span class="badge">罚球 ${escapeHtml(record.freeThrowsMade || 0)}/${escapeHtml(record.freeThrowsAttempted || 0)} ${freeThrowPercent}</span>`
                  : ""
              }
              ${record.challengeMade ? `<span class="badge">100球 ${escapeHtml(record.challengeMade)}中</span>` : ""}
            </div>
            ${record.note ? `<p>${escapeHtml(record.note)}</p>` : ""}
          </div>
          <button class="icon-button" type="button" aria-label="删除记录" data-delete-record="${escapeHtml(record.id)}">×</button>
        </article>
      `;
    })
    .join("");
}

function selectDay(day, shouldScroll = false) {
  state.selectedDay = day;
  elements.recordDay.value = day;
  renderScheduleGrid();
  renderDetail();

  if (shouldScroll) {
    document.querySelector("#detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.addEventListener("click", (event) => {
  const selectButton = event.target.closest("[data-select-day]");
  if (selectButton) {
    selectDay(selectButton.dataset.selectDay, true);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-record]");
  if (deleteButton) {
    const records = getRecords().filter((record) => record.id !== deleteButton.dataset.deleteRecord);
    saveRecords(records);
    renderRecords();
  }
});

document.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-check-id]");
  if (!checkbox) return;

  const day = checkbox.dataset.checkDay;
  const checks = getChecklistState(day);
  checks[checkbox.dataset.checkId] = checkbox.checked;
  saveChecklistState(day, checks);
  renderDetail();
});

elements.recordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(elements.recordForm);
  const record = {
    id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}`,
    date: formData.get("date"),
    day: formData.get("day"),
    freeThrowsMade: formData.get("freeThrowsMade"),
    freeThrowsAttempted: formData.get("freeThrowsAttempted"),
    challengeMade: formData.get("challengeMade"),
    note: formData.get("note")?.toString().trim(),
  };

  saveRecords([record, ...getRecords()]);
  elements.recordForm.reset();
  elements.recordDate.valueAsDate = new Date();
  elements.recordDay.value = state.selectedDay;
  renderRecords();
});

renderToday();
renderScheduleGrid();
renderDetail();
renderInsights();
initializeRecordForm();
