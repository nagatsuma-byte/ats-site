// ===== Sample Job Data =====
const jobData = [
  {
    id: 1,
    title: "【未経験歓迎】一般事務スタッフ／土日祝休み・残業ほぼなし",
    employment: "派遣社員",
    jobType: "事務・オフィスワーク",
    location: "東京都",
    area: "東京都新宿区",
    salary: "時給 1,500円〜1,700円",
    salaryNum: 1500,
    highlights: ["未経験OK", "土日祝休み", "残業なし", "駅チカ", "社保完備"],
    date: "2026-04-07",
    badge: "new",
  },
  {
    id: 2,
    title: "コールセンター受信スタッフ／週3日〜OK・シフト自由",
    employment: "パート・アルバイト",
    jobType: "コールセンター",
    location: "大阪府",
    area: "大阪府大阪市北区",
    salary: "時給 1,400円〜1,600円",
    salaryNum: 1400,
    highlights: ["週3日〜OK", "シフト自由", "髪色自由", "研修あり"],
    date: "2026-04-06",
    badge: "new",
  },
  {
    id: 3,
    title: "倉庫内ピッキング・梱包作業／日払いOK・即日勤務可",
    employment: "派遣社員",
    jobType: "物流・倉庫",
    location: "埼玉県",
    area: "埼玉県川越市",
    salary: "時給 1,300円〜1,500円",
    salaryNum: 1300,
    highlights: ["日払いOK", "即日勤務可", "未経験OK", "送迎あり", "週払いOK"],
    date: "2026-04-05",
    badge: "urgent",
  },
  {
    id: 4,
    title: "【高時給】IT企業でのヘルプデスク業務／経験者優遇",
    employment: "派遣社員",
    jobType: "IT・エンジニア",
    location: "東京都",
    area: "東京都港区",
    salary: "時給 2,000円〜2,500円",
    salaryNum: 2000,
    highlights: ["高時給", "経験者優遇", "土日祝休み", "大手企業", "交通費支給"],
    date: "2026-04-04",
    badge: "popular",
  },
  {
    id: 5,
    title: "介護施設スタッフ／資格取得支援あり・夜勤なし",
    employment: "正社員",
    jobType: "医療・介護",
    location: "神奈川県",
    area: "神奈川県横浜市",
    salary: "月給 250,000円〜320,000円",
    salaryNum: 250000,
    highlights: ["資格支援", "夜勤なし", "賞与あり", "社保完備", "車通勤OK"],
    date: "2026-04-03",
    badge: "",
  },
  {
    id: 6,
    title: "飲食店ホールスタッフ／まかない付き・学生歓迎",
    employment: "パート・アルバイト",
    jobType: "飲食",
    location: "東京都",
    area: "東京都渋谷区",
    salary: "時給 1,200円〜1,400円",
    salaryNum: 1200,
    highlights: ["まかない付き", "学生歓迎", "週2日〜OK", "駅チカ", "髪色自由"],
    date: "2026-04-02",
    badge: "",
  },
  {
    id: 7,
    title: "法人営業職／インセンティブあり・年収600万円以上可",
    employment: "正社員",
    jobType: "営業",
    location: "東京都",
    area: "東京都千代田区",
    salary: "月給 300,000円〜500,000円",
    salaryNum: 300000,
    highlights: ["インセンティブ", "年収600万", "土日祝休み", "研修充実"],
    date: "2026-04-01",
    badge: "popular",
  },
  {
    id: 8,
    title: "製造ラインオペレーター／寮完備・入社祝い金あり",
    employment: "契約社員",
    jobType: "製造・工場",
    location: "愛知県",
    area: "愛知県豊田市",
    salary: "時給 1,600円〜1,800円",
    salaryNum: 1600,
    highlights: ["寮完備", "入社祝い金", "交通費支給", "未経験OK", "食堂あり"],
    date: "2026-03-31",
    badge: "urgent",
  },
  {
    id: 9,
    title: "保育園スタッフ／残業少なめ・ブランクOK",
    employment: "派遣社員",
    jobType: "教育・保育",
    location: "千葉県",
    area: "千葉県船橋市",
    salary: "時給 1,400円〜1,600円",
    salaryNum: 1400,
    highlights: ["ブランクOK", "残業少なめ", "交通費全額", "社保完備"],
    date: "2026-03-30",
    badge: "",
  },
  {
    id: 10,
    title: "Webデザイナー／リモートワーク可・フレックス",
    employment: "業務委託",
    jobType: "クリエイティブ",
    location: "東京都",
    area: "東京都目黒区",
    salary: "月額 400,000円〜600,000円",
    salaryNum: 400000,
    highlights: ["リモートOK", "フレックス", "服装自由", "高収入"],
    date: "2026-03-29",
    badge: "",
  },
  {
    id: 11,
    title: "大型トラックドライバー／長距離なし・日帰り配送",
    employment: "正社員",
    jobType: "ドライバー",
    location: "大阪府",
    area: "大阪府堺市",
    salary: "月給 280,000円〜380,000円",
    salaryNum: 280000,
    highlights: ["日帰り配送", "賞与年2回", "社保完備", "退職金あり"],
    date: "2026-03-28",
    badge: "",
  },
  {
    id: 12,
    title: "アパレル販売スタッフ／社員割引あり・未経験歓迎",
    employment: "派遣社員",
    jobType: "販売・接客",
    location: "東京都",
    area: "東京都中央区銀座",
    salary: "時給 1,350円〜1,550円",
    salaryNum: 1350,
    highlights: ["社員割引", "未経験OK", "交通費支給", "研修あり", "制服貸与"],
    date: "2026-03-27",
    badge: "new",
  },
  {
    id: 13,
    title: "建設現場施工管理／資格手当あり・キャリアアップ可能",
    employment: "正社員",
    jobType: "建設・土木",
    location: "神奈川県",
    area: "神奈川県川崎市",
    salary: "月給 350,000円〜500,000円",
    salaryNum: 350000,
    highlights: ["資格手当", "昇給年1回", "賞与年2回", "社用車あり"],
    date: "2026-03-26",
    badge: "",
  },
  {
    id: 14,
    title: "オフィスビル清掃スタッフ／朝のみ短時間・Wワーク歓迎",
    employment: "パート・アルバイト",
    jobType: "清掃・ビルメンテナンス",
    location: "東京都",
    area: "東京都品川区",
    salary: "時給 1,200円〜1,300円",
    salaryNum: 1200,
    highlights: ["短時間", "Wワーク歓迎", "未経験OK", "シニア歓迎", "制服貸与"],
    date: "2026-03-25",
    badge: "",
  },
  {
    id: 15,
    title: "経理事務／簿記2級以上・紹介予定派遣で正社員化可能",
    employment: "紹介予定派遣",
    jobType: "事務・オフィスワーク",
    location: "東京都",
    area: "東京都中央区",
    salary: "時給 1,700円〜1,900円",
    salaryNum: 1700,
    highlights: ["正社員化可能", "土日祝休み", "駅チカ", "賞与あり"],
    date: "2026-03-24",
    badge: "popular",
  },
  {
    id: 16,
    title: "【急募】食品工場での検品・パック詰め作業",
    employment: "派遣社員",
    jobType: "製造・工場",
    location: "千葉県",
    area: "千葉県柏市",
    salary: "時給 1,250円〜1,400円",
    salaryNum: 1250,
    highlights: ["急募", "未経験OK", "送迎あり", "週払いOK", "食堂あり"],
    date: "2026-03-23",
    badge: "urgent",
  },
];

// ===== State =====
let filteredJobs = [...jobData];
let displayedCount = 0;
const PER_PAGE = 6;

// ===== DOM Elements =====
const jobsList = document.getElementById("jobsList");
const jobCount = document.getElementById("jobCount");
const jobsMore = document.getElementById("jobsMore");
const btnMore = document.getElementById("btnMore");
const searchToggle = document.getElementById("searchToggle");
const searchForm = document.getElementById("searchForm");
const toggleIcon = searchToggle.querySelector(".toggle-icon");
const btnSearch = document.getElementById("btnSearch");
const btnReset = document.getElementById("btnReset");
const sortSelect = document.getElementById("sortSelect");
const locationSelect = document.getElementById("locationSelect");
const employmentSelect = document.getElementById("employmentSelect");
const jobTypeSelect = document.getElementById("jobTypeSelect");
const keywordInput = document.getElementById("keywordInput");
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

// ===== Badge Config =====
const badgeConfig = {
  new: { label: "NEW", class: "tag-new" },
  urgent: { label: "急募", class: "tag-urgent" },
  popular: { label: "人気", class: "tag-popular" },
};

// ===== Functions =====

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()} 掲載`;
}

function createJobCard(job) {
  const badges = [];
  if (job.badge && badgeConfig[job.badge]) {
    const b = badgeConfig[job.badge];
    badges.push(`<span class="job-tag ${b.class}">${b.label}</span>`);
  }
  badges.push(`<span class="job-tag tag-employment">${job.employment}</span>`);

  const highlights = job.highlights
    .map(
      (h) =>
        `<span class="job-highlight"><span class="material-icons">check_circle</span>${h}</span>`
    )
    .join("");

  return `
    <div class="job-card">
      <div class="job-card-inner">
        <div class="job-card-top">
          <div class="job-tags">${badges.join("")}</div>
          <span class="job-date">${formatDate(job.date)}</span>
        </div>
        <h3 class="job-title">${job.title}</h3>
        <div class="job-meta">
          <span class="job-meta-item"><span class="material-icons">location_on</span>${job.area}</span>
          <span class="job-meta-item"><span class="material-icons">work</span>${job.jobType}</span>
          <span class="job-meta-item job-salary"><span class="material-icons">payments</span>${job.salary}</span>
        </div>
        <div class="job-highlights">${highlights}</div>
      </div>
    </div>
  `;
}

function renderJobs(reset = false) {
  if (reset) {
    jobsList.innerHTML = "";
    displayedCount = 0;
  }

  const nextBatch = filteredJobs.slice(displayedCount, displayedCount + PER_PAGE);
  nextBatch.forEach((job) => {
    jobsList.insertAdjacentHTML("beforeend", createJobCard(job));
  });
  displayedCount += nextBatch.length;

  jobCount.textContent = filteredJobs.length;
  jobsMore.style.display = displayedCount < filteredJobs.length ? "block" : "none";
}

function filterJobs() {
  const location = locationSelect.value;
  const employment = employmentSelect.value;
  const jobType = jobTypeSelect.value;
  const keyword = keywordInput.value.trim().toLowerCase();

  filteredJobs = jobData.filter((job) => {
    if (location && job.location !== location) return false;
    if (employment && job.employment !== employment) return false;
    if (jobType && job.jobType !== jobType) return false;
    if (keyword) {
      const text = `${job.title} ${job.area} ${job.employment} ${job.jobType} ${job.highlights.join(" ")}`.toLowerCase();
      if (!text.includes(keyword)) return false;
    }
    return true;
  });

  sortJobs();
  renderJobs(true);
}

function sortJobs() {
  const sortBy = sortSelect.value;
  if (sortBy === "new") {
    filteredJobs.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortBy === "salary-high") {
    filteredJobs.sort((a, b) => b.salaryNum - a.salaryNum);
  } else if (sortBy === "salary-low") {
    filteredJobs.sort((a, b) => a.salaryNum - b.salaryNum);
  }
}

// ===== Stat Counter Animation =====
function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number[data-target]");
  statNumbers.forEach((el) => {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ===== IntersectionObserver for stats =====
const statsBar = document.querySelector(".stats-bar");
let statsAnimated = false;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateStats();
      }
    });
  },
  { threshold: 0.3 }
);

if (statsBar) observer.observe(statsBar);

// ===== Event Listeners =====

// Search toggle
searchToggle.addEventListener("click", () => {
  searchForm.classList.toggle("active");
  toggleIcon.classList.toggle("rotated");
});

// Search
btnSearch.addEventListener("click", filterJobs);

// Reset
btnReset.addEventListener("click", () => {
  locationSelect.value = "";
  employmentSelect.value = "";
  jobTypeSelect.value = "";
  keywordInput.value = "";
  filteredJobs = [...jobData];
  sortJobs();
  renderJobs(true);
});

// Sort
sortSelect.addEventListener("change", () => {
  sortJobs();
  renderJobs(true);
});

// Load more
btnMore.addEventListener("click", () => {
  renderJobs(false);
});

// Hamburger
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileNav.classList.toggle("active");
});

// Close mobile nav on link click
document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileNav.classList.remove("active");
  });
});

// Enter key on keyword input
keywordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    filterJobs();
  }
});

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  sortJobs();
  renderJobs(true);

  // Open search form by default
  searchForm.classList.add("active");
  toggleIcon.classList.add("rotated");
});
