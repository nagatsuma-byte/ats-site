// ===== Admin Job Data =====
const adminJobs = [
  { id: 1, title: "【未経験歓迎】一般事務スタッフ／土日祝休み・残業ほぼなし", status: "公開中", employment: "派遣社員", location: "東京都", area: "東京都新宿区", salary: "時給 1,500円〜1,700円", applicants: 24, date: "2026-04-07", jobType: "事務・オフィスワーク", tags: "未経験OK, 土日祝休み, 残業なし, 駅チカ" },
  { id: 2, title: "コールセンター受信スタッフ／週3日〜OK", status: "公開中", employment: "パート・アルバイト", location: "大阪府", area: "大阪府大阪市北区", salary: "時給 1,400円〜1,600円", applicants: 18, date: "2026-04-06", jobType: "コールセンター", tags: "週3日〜OK, シフト自由" },
  { id: 3, title: "倉庫内ピッキング・梱包作業／日払いOK", status: "公開中", employment: "派遣社員", location: "埼玉県", area: "埼玉県川越市", salary: "時給 1,300円〜1,500円", applicants: 31, date: "2026-04-05", jobType: "物流・倉庫", tags: "日払いOK, 即日勤務可" },
  { id: 4, title: "【高時給】IT企業でのヘルプデスク業務", status: "公開中", employment: "派遣社員", location: "東京都", area: "東京都港区", salary: "時給 2,000円〜2,500円", applicants: 12, date: "2026-04-04", jobType: "IT・エンジニア", tags: "高時給, 経験者優遇" },
  { id: 5, title: "介護施設スタッフ／資格取得支援あり", status: "公開中", employment: "正社員", location: "神奈川県", area: "神奈川県横浜市", salary: "月給 250,000円〜320,000円", applicants: 9, date: "2026-04-03", jobType: "医療・介護", tags: "資格支援, 夜勤なし" },
  { id: 6, title: "飲食店ホールスタッフ／まかない付き", status: "下書き", employment: "パート・アルバイト", location: "東京都", area: "東京都渋谷区", salary: "時給 1,200円〜1,400円", applicants: 0, date: "2026-04-02", jobType: "飲食", tags: "まかない付き, 学生歓迎" },
  { id: 7, title: "法人営業職／インセンティブあり", status: "公開中", employment: "正社員", location: "東京都", area: "東京都千代田区", salary: "月給 300,000円〜500,000円", applicants: 15, date: "2026-04-01", jobType: "営業", tags: "インセンティブ, 年収600万" },
  { id: 8, title: "製造ラインオペレーター／寮完備", status: "終了", employment: "契約社員", location: "愛知県", area: "愛知県豊田市", salary: "時給 1,600円〜1,800円", applicants: 22, date: "2026-03-31", jobType: "製造・工場", tags: "寮完備, 入社祝い金" },
  { id: 9, title: "Webデザイナー／リモートワーク可", status: "公開中", employment: "業務委託", location: "東京都", area: "東京都目黒区", salary: "月額 400,000円〜600,000円", applicants: 8, date: "2026-03-29", jobType: "クリエイティブ", tags: "リモートOK, フレックス" },
  { id: 10, title: "経理事務／簿記2級以上", status: "下書き", employment: "紹介予定派遣", location: "東京都", area: "東京都中央区", salary: "時給 1,700円〜1,900円", applicants: 0, date: "2026-03-24", jobType: "事務・オフィスワーク", tags: "正社員化可能, 土日祝休み" },
];

// ===== Applicant Data =====
const applicants = [
  { id: 1, name: "田中 太郎", email: "tanaka@example.com", phone: "090-1234-5678", jobId: 1, jobTitle: "一般事務スタッフ", stage: "new", date: "2026-04-08", note: "未経験だが意欲あり。前職は販売業。" },
  { id: 2, name: "佐藤 花子", email: "sato@example.com", phone: "090-2345-6789", jobId: 1, jobTitle: "一般事務スタッフ", stage: "interview", date: "2026-04-07", note: "事務経験3年。Excel中級。面接日4/10。" },
  { id: 3, name: "鈴木 一郎", email: "suzuki@example.com", phone: "080-3456-7890", jobId: 3, jobTitle: "倉庫内ピッキング", stage: "hired", date: "2026-04-06", note: "4/15入社予定。前職は物流倉庫経験者。" },
  { id: 4, name: "高橋 美咲", email: "takahashi@example.com", phone: "070-4567-8901", jobId: 2, jobTitle: "コールセンタースタッフ", stage: "screening", date: "2026-04-06", note: "接客経験豊富。週4日希望。" },
  { id: 5, name: "伊藤 健太", email: "ito@example.com", phone: "090-5678-9012", jobId: 4, jobTitle: "ヘルプデスク業務", stage: "new", date: "2026-04-05", note: "IT系経験2年。情報処理資格あり。" },
  { id: 6, name: "渡辺 あかり", email: "watanabe@example.com", phone: "080-6789-0123", jobId: 7, jobTitle: "法人営業職", stage: "interview", date: "2026-04-05", note: "営業経験5年。面接日4/11。高評価。" },
  { id: 7, name: "山本 大輔", email: "yamamoto@example.com", phone: "070-7890-1234", jobId: 3, jobTitle: "倉庫内ピッキング", stage: "offer", date: "2026-04-04", note: "内定通知済み。4/12回答期限。" },
  { id: 8, name: "中村 さくら", email: "nakamura@example.com", phone: "090-8901-2345", jobId: 5, jobTitle: "介護施設スタッフ", stage: "screening", date: "2026-04-04", note: "介護福祉士資格あり。夜勤NG。" },
  { id: 9, name: "小林 翔", email: "kobayashi@example.com", phone: "080-9012-3456", jobId: 9, jobTitle: "Webデザイナー", stage: "new", date: "2026-04-03", note: "ポートフォリオ確認中。デザイン経験4年。" },
  { id: 10, name: "加藤 由美", email: "kato@example.com", phone: "070-0123-4567", jobId: 1, jobTitle: "一般事務スタッフ", stage: "new", date: "2026-04-03", note: "事務経験1年。Word/Excel基本操作可。" },
  { id: 11, name: "吉田 拓也", email: "yoshida@example.com", phone: "090-1111-2222", jobId: 3, jobTitle: "倉庫内ピッキング", stage: "hired", date: "2026-04-02", note: "4/10入社済み。" },
  { id: 12, name: "松本 恵", email: "matsumoto@example.com", phone: "080-3333-4444", jobId: 7, jobTitle: "法人営業職", stage: "offer", date: "2026-04-02", note: "内定承諾。5/1入社予定。" },
  { id: 13, name: "井上 航", email: "inoue@example.com", phone: "070-5555-6666", jobId: 4, jobTitle: "ヘルプデスク業務", stage: "screening", date: "2026-04-01", note: "ITパスポート取得。経験浅いが成長意欲高い。" },
  { id: 14, name: "木村 麻衣", email: "kimura@example.com", phone: "090-7777-8888", jobId: 2, jobTitle: "コールセンタースタッフ", stage: "interview", date: "2026-03-31", note: "2次面接通過。最終面接4/9。" },
  { id: 15, name: "林 雄太", email: "hayashi@example.com", phone: "080-9999-0000", jobId: 8, jobTitle: "製造ラインオペレーター", stage: "hired", date: "2026-03-30", note: "3/30入社済み。研修中。" },
];

// ===== DOM Elements =====
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const navItems = document.querySelectorAll(".nav-item");

// ===== Page Navigation =====
function showPage(pageName) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(`page-${pageName}`).classList.add("active");
  navItems.forEach((n) => {
    n.classList.toggle("active", n.dataset.page === pageName);
  });
  // Close mobile sidebar
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
}

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

// Mobile sidebar
menuBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("active");
});
sidebarOverlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
});

// ===== Toast =====
function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// ===== Jobs Table =====
function renderJobsTable() {
  const tbody = document.getElementById("jobsTableBody");
  const searchVal = document.getElementById("jobSearchInput").value.toLowerCase();
  const statusVal = document.getElementById("jobStatusFilter").value;

  const filtered = adminJobs.filter((j) => {
    if (searchVal && !j.title.toLowerCase().includes(searchVal)) return false;
    if (statusVal && j.status !== statusVal) return false;
    return true;
  });

  tbody.innerHTML = filtered
    .map((j) => {
      const statusClass = j.status === "公開中" ? "status-active" : j.status === "下書き" ? "status-draft" : "status-closed";
      return `
      <tr>
        <td><strong>${j.title}</strong></td>
        <td><span class="status-badge ${statusClass}">${j.status}</span></td>
        <td>${j.employment}</td>
        <td>${j.area}</td>
        <td>${j.applicants}件</td>
        <td>${j.date}</td>
        <td>
          <div class="table-actions">
            <button class="icon-btn" title="編集" onclick="editJob(${j.id})"><span class="material-icons">edit</span></button>
            <button class="icon-btn" title="複製" onclick="duplicateJob(${j.id})"><span class="material-icons">content_copy</span></button>
            <button class="icon-btn" title="削除" onclick="deleteJob(${j.id})"><span class="material-icons">delete</span></button>
          </div>
        </td>
      </tr>`;
    })
    .join("");
}

document.getElementById("jobSearchInput").addEventListener("input", renderJobsTable);
document.getElementById("jobStatusFilter").addEventListener("change", renderJobsTable);

// ===== Job Modal =====
function openJobModal(job = null) {
  const modal = document.getElementById("jobModal");
  if (job) {
    document.getElementById("modalJobTitle").value = job.title;
    document.getElementById("modalEmployment").value = job.employment;
    document.getElementById("modalJobType").value = job.jobType;
    document.getElementById("modalLocation").value = job.location;
    document.getElementById("modalArea").value = job.area;
    document.getElementById("modalSalary").value = job.salary;
    document.getElementById("modalStatus").value = job.status;
    document.getElementById("modalTags").value = job.tags;
    document.querySelector(".modal-title").textContent = "求人編集";
  } else {
    document.getElementById("modalJobTitle").value = "";
    document.getElementById("modalEmployment").value = "";
    document.getElementById("modalJobType").value = "";
    document.getElementById("modalLocation").value = "";
    document.getElementById("modalArea").value = "";
    document.getElementById("modalSalary").value = "";
    document.getElementById("modalStatus").value = "下書き";
    document.getElementById("modalTags").value = "";
    document.getElementById("modalDescription").value = "";
    document.querySelector(".modal-title").textContent = "新規求人作成";
  }
  modal.classList.add("active");
}

function closeJobModal() {
  document.getElementById("jobModal").classList.remove("active");
}

function saveJob() {
  const title = document.getElementById("modalJobTitle").value;
  if (!title) {
    alert("求人タイトルを入力してください");
    return;
  }
  closeJobModal();
  showToast("求人を保存しました");
  // In a real app, save to backend
}

function editJob(id) {
  const job = adminJobs.find((j) => j.id === id);
  if (job) openJobModal(job);
}

function duplicateJob(id) {
  const job = adminJobs.find((j) => j.id === id);
  if (job) {
    const newJob = { ...job, id: adminJobs.length + 1, title: job.title + "（コピー）", status: "下書き", applicants: 0 };
    adminJobs.push(newJob);
    renderJobsTable();
    showToast("求人を複製しました");
  }
}

function deleteJob(id) {
  if (!confirm("この求人を削除しますか？")) return;
  const idx = adminJobs.findIndex((j) => j.id === id);
  if (idx !== -1) {
    adminJobs.splice(idx, 1);
    renderJobsTable();
    showToast("求人を削除しました");
  }
}

// ===== Applicant Pipeline =====
function renderPipeline() {
  const stages = { new: [], screening: [], interview: [], offer: [], hired: [] };
  applicants.forEach((a) => {
    if (stages[a.stage]) stages[a.stage].push(a);
  });

  Object.keys(stages).forEach((stage) => {
    const container = document.getElementById(`stage${stage.charAt(0).toUpperCase() + stage.slice(1)}`);
    const countEl = document.getElementById(`count${stage.charAt(0).toUpperCase() + stage.slice(1)}`);
    countEl.textContent = stages[stage].length;

    container.innerHTML = stages[stage]
      .map(
        (a) => `
      <div class="applicant-card" onclick="openApplicantModal(${a.id})">
        <p class="applicant-name">${a.name}</p>
        <p class="applicant-job">${a.jobTitle}</p>
        <div class="applicant-meta">
          <span class="applicant-date">${a.date}</span>
          <div class="stage-action-btns">
            ${stage !== "hired" ? `<button class="stage-btn" title="次のステージへ" onclick="event.stopPropagation(); advanceApplicant(${a.id})"><span class="material-icons">arrow_forward</span></button>` : ""}
          </div>
        </div>
      </div>`
      )
      .join("");
  });
}

function advanceApplicant(id) {
  const stageOrder = ["new", "screening", "interview", "offer", "hired"];
  const applicant = applicants.find((a) => a.id === id);
  if (!applicant) return;
  const currentIdx = stageOrder.indexOf(applicant.stage);
  if (currentIdx < stageOrder.length - 1) {
    applicant.stage = stageOrder[currentIdx + 1];
    renderPipeline();
    showToast(`${applicant.name}さんのステージを変更しました`);
  }
}

function openApplicantModal(id) {
  const a = applicants.find((ap) => ap.id === id);
  if (!a) return;

  document.getElementById("applicantModalTitle").textContent = a.name;
  document.getElementById("applicantModalBody").innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
      <div class="form-group-admin">
        <label>メールアドレス</label>
        <p style="font-size:0.9rem;">${a.email}</p>
      </div>
      <div class="form-group-admin">
        <label>電話番号</label>
        <p style="font-size:0.9rem;">${a.phone}</p>
      </div>
      <div class="form-group-admin">
        <label>応募求人</label>
        <p style="font-size:0.9rem;">${a.jobTitle}</p>
      </div>
      <div class="form-group-admin">
        <label>応募日</label>
        <p style="font-size:0.9rem;">${a.date}</p>
      </div>
    </div>
    <div class="form-group-admin">
      <label>現在のステージ</label>
      <select class="admin-select" id="applicantStageSelect">
        <option value="new" ${a.stage === "new" ? "selected" : ""}>新規応募</option>
        <option value="screening" ${a.stage === "screening" ? "selected" : ""}>書類選考</option>
        <option value="interview" ${a.stage === "interview" ? "selected" : ""}>面接</option>
        <option value="offer" ${a.stage === "offer" ? "selected" : ""}>内定</option>
        <option value="hired" ${a.stage === "hired" ? "selected" : ""}>採用</option>
      </select>
    </div>
    <div class="form-group-admin" style="margin-top:12px;">
      <label>メモ</label>
      <textarea class="admin-textarea" id="applicantNote" rows="3">${a.note}</textarea>
    </div>
  `;

  document.getElementById("applicantModalFooter").innerHTML = `
    <button class="btn btn-outline" onclick="closeApplicantModal()">閉じる</button>
    <button class="btn btn-primary" onclick="saveApplicant(${a.id})">
      <span class="material-icons">save</span> 保存
    </button>
  `;

  document.getElementById("applicantModal").classList.add("active");
}

function closeApplicantModal() {
  document.getElementById("applicantModal").classList.remove("active");
}

function saveApplicant(id) {
  const a = applicants.find((ap) => ap.id === id);
  if (!a) return;
  a.stage = document.getElementById("applicantStageSelect").value;
  a.note = document.getElementById("applicantNote").value;
  closeApplicantModal();
  renderPipeline();
  showToast("応募者情報を更新しました");
}

function exportCSV() {
  showToast("CSVファイルを出力しました");
}

// ===== Bar Chart (Pure CSS/JS) =====
function renderBarChart() {
  const data = [
    { label: "11月", value: 68 },
    { label: "12月", value: 52 },
    { label: "1月", value: 78 },
    { label: "2月", value: 95 },
    { label: "3月", value: 121 },
    { label: "4月", value: 142 },
  ];
  const maxVal = Math.max(...data.map((d) => d.value));
  const container = document.getElementById("barChart");

  container.innerHTML = `<div class="bar-chart">
    ${data
      .map(
        (d) => `
      <div class="bar-group">
        <div class="bar" style="height: ${(d.value / maxVal) * 180}px">
          <span class="bar-value">${d.value}</span>
        </div>
        <span class="bar-label">${d.label}</span>
      </div>`
      )
      .join("")}
  </div>`;
}

// ===== Pie Chart (SVG) =====
function renderPieChart() {
  const data = [
    { label: "Indeed", value: 42, color: "#3b82f6" },
    { label: "自社サイト", value: 28, color: "#f5c518" },
    { label: "紹介", value: 18, color: "#22c55e" },
    { label: "その他", value: 12, color: "#8b5cf6" },
  ];

  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulativePercent = 0;

  function getCoordinatesForPercent(percent) {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  }

  let paths = "";
  data.forEach((slice) => {
    const slicePercent = slice.value / total;
    const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
    cumulativePercent += slicePercent;
    const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
    const largeArcFlag = slicePercent > 0.5 ? 1 : 0;
    paths += `<path d="M ${startX} ${startY} A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY} L 0 0" fill="${slice.color}"/>`;
  });

  const legend = data
    .map(
      (d) =>
        `<div class="pie-legend-item"><span class="pie-dot" style="background:${d.color}"></span>${d.label} (${d.value}%)</div>`
    )
    .join("");

  document.getElementById("pieChart").innerHTML = `
    <div class="pie-chart-wrap">
      <svg class="pie-svg" viewBox="-1 -1 2 2" style="transform: rotate(-90deg)">
        ${paths}
      </svg>
      <div class="pie-legend">${legend}</div>
    </div>
  `;
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  renderJobsTable();
  renderPipeline();
  renderBarChart();
  renderPieChart();
});
