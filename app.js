/* ══════════════════════════════════════════════════════════
   BARKada+ App — Enhanced with:
   • Login / Registration Module
   • Program Category Filter
   • Student Dashboard
   • Create Group (enhanced with program category)
   • Schedule Session (enhanced with link, duration)
   • Review Button (enhanced with suggestions & experience)
══════════════════════════════════════════════════════════ */

// ── DATA STORE ─────────────────────────────────────────────

const PROGRAM_META = {
  BSIT:   { name: "BS Information Technology",        college: "College of Computing & IT",          category: "CCIT",         tags: ["Networks","Programming","Databases"] },
  BSCS:   { name: "BS Computer Science",              college: "College of Computing & IT",          category: "CCIT",         tags: ["Algorithms","AI","Math"] },
  BSIS:   { name: "BS Information Systems",           college: "College of Computing & IT",          category: "CCIT",         tags: ["Systems","Business","IT"] },
  BSEMC:  { name: "BS Entertainment & Multimedia Computing", college: "College of Computing & IT",  category: "CCIT",         tags: ["Design","Game Dev","Media"] },
  BSCE:   { name: "BS Civil Engineering",             college: "College of Engineering",             category: "Engineering",  tags: ["Structures","Construction","Math"] },
  BSEE:   { name: "BS Electrical Engineering",        college: "College of Engineering",             category: "Engineering",  tags: ["Circuits","Electronics","Power"] },
  BSME:   { name: "BS Mechanical Engineering",        college: "College of Engineering",             category: "Engineering",  tags: ["Thermodynamics","Mechanics","CAD"] },
  BSCpE:  { name: "BS Computer Engineering",          college: "College of Engineering",             category: "Engineering",  tags: ["Hardware","Embedded Systems"] },
  BSECE:  { name: "BS Electronics Engineering",       college: "College of Engineering",             category: "Engineering",  tags: ["Signals","Electronics"] },
  BSIE:   { name: "BS Industrial Engineering",        college: "College of Engineering",             category: "Engineering",  tags: ["Operations","Lean","Quality"] },
  BSA:    { name: "BS Accountancy",                   college: "College of Business & Accountancy",  category: "Business",     tags: ["Auditing","Taxation","Finance"] },
  BSBA:   { name: "BS Business Administration",       college: "College of Business & Accountancy",  category: "Business",     tags: ["Management","Marketing","Finance"] },
  BSM:    { name: "BS Management",                    college: "College of Business & Accountancy",  category: "Business",     tags: ["Leadership","Strategy","HR"] },
  BSMA:   { name: "BS Management Accounting",         college: "College of Business & Accountancy",  category: "Business",     tags: ["Accounting","Finance","Control"] },
  BSTM:   { name: "BS Tourism Management",            college: "College of Tourism & Hospitality",   category: "Tourism",      tags: ["Travel","Events","Culture"] },
  BSHM:   { name: "BS Hospitality Management",        college: "College of Tourism & Hospitality",   category: "Tourism",      tags: ["Food","Service","Hotel"] },
  BSN:    { name: "BS Nursing",                       college: "College of Health Sciences",          category: "Health",       tags: ["Anatomy","Clinical","Care"] },
  BSPT:   { name: "BS Physical Therapy",              college: "College of Health Sciences",          category: "Health",       tags: ["Kinesiology","Rehab","Anatomy"] },
  BSMT:   { name: "BS Medical Technology",            college: "College of Health Sciences",          category: "Health",       tags: ["Lab","Diagnostics","Biology"] },
  BAPS:   { name: "BA Political Science",             college: "College of Arts & Sciences",          category: "Arts",         tags: ["Politics","Law","Governance"] },
  BAComm: { name: "BA Communication",                 college: "College of Arts & Sciences",          category: "Arts",         tags: ["Media","Journalism","PR"] },
  BSPsych:{ name: "BS Psychology",                    college: "College of Arts & Sciences",          category: "Arts",         tags: ["Behavior","Research","Counseling"] },
  BEED:   { name: "Bachelor of Elementary Education", college: "College of Education",               category: "Education",    tags: ["Pedagogy","Child Dev","Curriculum"] },
  BSED:   { name: "Bachelor of Secondary Education",  college: "College of Education",               category: "Education",    tags: ["Teaching","Subject Area","Methods"] },
  BSArch: { name: "BS Architecture",                  college: "College of Architecture & Fine Arts", category: "Architecture", tags: ["Design","Structures","History"] },
  BSID:   { name: "BS Interior Design",               college: "College of Architecture & Fine Arts", category: "Architecture", tags: ["Space","Aesthetics","Materials"] },
  BFA:    { name: "Bachelor of Fine Arts",             college: "College of Architecture & Fine Arts", category: "Architecture", tags: ["Art","Creativity","History"] },
  JD:     { name: "Juris Doctor",                     college: "College of Law",                      category: "Law",          tags: ["Jurisprudence","Legal Writing","Cases"] },
};

let groups = [
  { id: 1, name: "CCQUAMET – Quantitative Methods",  course: "CCQUAMET", subject: "Quantitative",      year: "2nd Year", topic: "Sample and Population",       members: 5, maxMembers: 8,  schedule: "Mon & Wed, 6PM", mode: "Virtual",   rating: 4.8, reviews: 12, tags: ["Data","Problem-solving"], programCategory: "CCIT",    reviewList: [] },
  { id: 2, name: "CTBASNTL - Basic Networking",      course: "CTBASNTL", subject: "Computer Science",  year: "2nd Year", topic: "IP Addressing and Subnetting", members: 4, maxMembers: 6,  schedule: "Fri, 4PM",       mode: "In-Person", rating: 4.5, reviews: 8,  tags: ["IPv4","IPv6","Subnetting"], programCategory: "CCIT", reviewList: [] },
  { id: 3, name: "CTWBDEVL - Web Development",       course: "CTWBDEVL", subject: "Web Dev",           year: "2nd Year", topic: "HTML and CSS",                 members: 7, maxMembers: 10, schedule: "Tue & Thu, 5PM", mode: "Virtual",   rating: 4.2, reviews: 15, tags: ["HTML","CSS"], programCategory: "CCIT",              reviewList: [] },
  { id: 4, name: "GENAT01 - Nationalian Course",     course: "GENAT01",  subject: "Nationalian",       year: "1st Year", topic: "National University History",  members: 3, maxMembers: 6,  schedule: "Sat, 10AM",      mode: "In-Person", rating: 4.7, reviews: 6,  tags: ["History"], programCategory: "All",               reviewList: [] },
  { id: 5, name: "GERIZ01X - Life and Works of Rizal",course:"GERIZ01X", subject: "Rizal",             year: "2nd Year", topic: "Rizal Life",                   members: 6, maxMembers: 8,  schedule: "Wed, 7PM",       mode: "Virtual",   rating: 4.0, reviews: 9,  tags: ["History"], programCategory: "All",               reviewList: [] },
  { id: 6, name: "BSBA Marketing Strategy",          course: "MKTG101",  subject: "Marketing",         year: "3rd Year", topic: "Digital Marketing Fundamentals",members: 5, maxMembers: 8,  schedule: "Thu, 5PM",       mode: "Virtual",   rating: 4.6, reviews: 7,  tags: ["Marketing","Strategy"], programCategory: "Business",          reviewList: [] },
  { id: 7, name: "Engineering Math Review",          course: "MATH201",  subject: "Mathematics",       year: "2nd Year", topic: "Differential Equations",       members: 8, maxMembers: 12, schedule: "Mon, 4PM",       mode: "In-Person", rating: 4.3, reviews: 11, tags: ["Calculus","Engineering"], programCategory: "Engineering",        reviewList: [] },
];

let sessions = [
  { id: 1, groupName: "CCQUAMET – Quantitative Methods", date: "2026-05-15", time: "18:00", mode: "Virtual",   notes: "Bring practice problems from Ch. 5", link: "https://zoom.us/j/example", duration: "2", sharedNotes: "Integration by parts: ∫u dv = uv − ∫v du" },
  { id: 2, groupName: "GENAT01 - Nationalian Course",     date: "2026-05-18", time: "16:00", mode: "In-Person", notes: "Library Room 204",                   link: "", duration: "1.5", sharedNotes: "BFS uses queue; DFS uses stack or recursion." },
];

let myGroups   = [1];
let chats      = { 1: ["Alex: Hey everyone, ready for Monday?", "You: Yes! Bringing my notes."], 2: ["Sam: Anyone done problem set 3?"] };
let activeChat = 1;
let currentPage = "home";

// Filters
let filterSubject  = "All";
let filterMode     = "All";
let filterYear     = "All";
let filterProgram  = "All";

// Review state
let reviewTargetId   = null;
let reviewRating     = 5;

// Activity log (for dashboard)
let activityLog = [
  { text: "Joined <strong>CCQUAMET – Quantitative Methods</strong>", time: "2 days ago" },
  { text: "Session scheduled for <strong>May 15</strong>",           time: "Yesterday" },
];

// ── AUTH STATE ─────────────────────────────────────────────
let currentUser = null;

// ── AUTH FUNCTIONS ─────────────────────────────────────────
function switchAuthTab(tab) {
  document.getElementById("auth-login").classList.toggle("hidden",    tab !== "login");
  document.getElementById("auth-register").classList.toggle("hidden", tab !== "register");
  document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
  document.getElementById(`tab-${tab}`).classList.add("active");
}

function doLogin() {
  const id  = document.getElementById("login-id").value.trim();
  const pwd = document.getElementById("login-password").value.trim();

  if (!id || !pwd) {
    return showToast("Please enter your Student ID and password.", "#f85149");
  }

  // Try to find registered user in localStorage
  const users = JSON.parse(localStorage.getItem("barkada_users") || "[]");
  const found = users.find(u => (u.studentId === id || u.email === id) && u.password === pwd);

  if (found) {
    currentUser = found;
  } else if (id && pwd) {
    // Demo login fallback
    currentUser = {
      firstName: "Demo",
      lastName: "Student",
      studentId: id,
      email: id.includes("@") ? id : `${id}@students.national-u.edu.ph`,
      program: "BSIT",
      year: "2nd Year",
      section: "IT-201",
    };
  }

  localStorage.setItem("barkada_session", JSON.stringify(currentUser));
  launchApp();
}

function doRegister() {
  const firstName = document.getElementById("reg-firstname").value.trim();
  const lastName  = document.getElementById("reg-lastname").value.trim();
  const studentId = document.getElementById("reg-id").value.trim();
  const email     = document.getElementById("reg-email").value.trim();
  const program   = document.getElementById("reg-program").value;
  const year      = document.getElementById("reg-year").value;
  const section   = document.getElementById("reg-section").value.trim();
  const password  = document.getElementById("reg-password").value;
  const confirm   = document.getElementById("reg-confirm").value;

  if (!firstName || !lastName || !studentId || !email || !program || !year || !password) {
    return showToast("Please fill in all required fields.", "#f85149");
  }
  if (password.length < 8) {
    return showToast("Password must be at least 8 characters.", "#f85149");
  }
  if (password !== confirm) {
    return showToast("Passwords do not match.", "#f85149");
  }
  if (!email.endsWith("@students.national-u.edu.ph")) {
    return showToast("Please use your NU email address.", "#d29922");
  }

  const users = JSON.parse(localStorage.getItem("barkada_users") || "[]");
  if (users.find(u => u.studentId === studentId || u.email === email)) {
    return showToast("Account already exists. Please sign in.", "#d29922");
  }

  currentUser = { firstName, lastName, studentId, email, program, year, section, password };
  users.push(currentUser);
  localStorage.setItem("barkada_users", JSON.stringify(users));
  localStorage.setItem("barkada_session", JSON.stringify(currentUser));

  activityLog.unshift({ text: `Welcome to BARKada+, <strong>${firstName}!</strong>`, time: "Just now" });
  showToast(`Welcome, ${firstName}!`);
  launchApp();
}

function launchApp() {
  document.getElementById("auth-gate").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  // Set navbar user display
  const initials = (currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase();
  document.getElementById("nav-display-name").textContent = `${currentUser.firstName} ${currentUser.lastName}`;
  document.getElementById("nav-avatar").textContent = initials;

  renderHome();
  setPage("home");
}

function doLogout() {
  localStorage.removeItem("barkada_session");
  currentUser = null;
  document.getElementById("app").classList.add("hidden");
  document.getElementById("auth-gate").classList.remove("hidden");
  // Clear login fields
  document.getElementById("login-id").value = "";
  document.getElementById("login-password").value = "";
}

// Auto-login from session
(function checkSession() {
  const saved = localStorage.getItem("barkada_session");
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      // Defer to after DOM ready
      setTimeout(launchApp, 0);
    } catch(e) {}
  }
})();

// ── NAVIGATION ─────────────────────────────────────────────
function setPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.getElementById(`page-${page}`).classList.add("active");
  const navBtn = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add("active");
  currentPage = page;

  if (page === "home")      renderHome();
  if (page === "dashboard") renderDashboard();
  if (page === "discover")  renderDiscover();
  if (page === "mygroups")  renderMyGroups();
  if (page === "sessions")  renderSessions();
  if (page === "chat")      renderChat();
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => setPage(btn.dataset.page));
});

// Make nav avatar+name clickable → dashboard (no nav-item highlight needed)
document.addEventListener("DOMContentLoaded", () => {
  const profileBtn = document.getElementById("nav-user-area");
  if (profileBtn) {
    profileBtn.querySelector(".nav-user-profile")?.addEventListener("click", () => setPage("dashboard"));
  }
});

// ── TOAST ──────────────────────────────────────────────────
function showToast(msg, color = "#3fb950") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.background = color;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2800);
}

// ── HELPERS ────────────────────────────────────────────────
function stars(rating) {
  return "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
}
function progressPct(members, max) {
  return Math.round((members / max) * 100);
}
function formatTime(t) {
  if (!t) return "";
  const [h, m] = t.split(":");
  const hNum = parseInt(h);
  return `${hNum > 12 ? hNum - 12 : hNum || 12}:${m} ${hNum >= 12 ? "PM" : "AM"}`;
}

// ── GROUP CARD HTML ────────────────────────────────────────
function groupCardHTML(g) {
  const joined    = myGroups.includes(g.id);
  const modeClass = g.mode === "Virtual" ? "mode-virtual" : "mode-inperson";
  const tagHTML   = g.tags.map(t => `<span class="tag">${t}</span>`).join("");
  const actionBtn = joined
    ? `<button class="btn-secondary" style="font-size:12px;flex:1" onclick="openChat(${g.id})">Chat</button>`
    : `<button class="btn-green"     style="font-size:12px;flex:1" onclick="joinGroup(${g.id})">Join Group</button>`;
  const progLabel = g.programCategory && g.programCategory !== "All"
    ? `<div class="card-program">${g.programCategory}</div>` : "";

  return `
    <div class="group-card" id="group-card-${g.id}">
      ${joined ? `<span class="badge joined-badge">Joined</span>` : ""}
      <div class="card-name" style="${joined ? "padding-right:60px" : ""}">${g.name}</div>
      <div class="card-meta">${g.subject} · ${g.year}</div>
      ${progLabel}
      <div class="card-topic">${g.topic}</div>
      <div class="card-tags">${tagHTML}</div>
      <div class="card-members">
        <div class="member-row"><span>Members</span><span>${g.members}/${g.maxMembers}</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progressPct(g.members, g.maxMembers)}%"></div></div>
      </div>
      <div class="card-rating">
        <span class="rating-stars">${stars(g.rating)}</span>
        <span class="rating-score">${g.rating} (${g.reviews})</span>
        <span class="${modeClass}">${g.mode}</span>
      </div>
      <div class="card-schedule">${g.schedule}</div>
      ${g.reviewList && g.reviewList.length > 0 ? renderLatestReview(g) : ""}
      <div class="card-actions">
        ${actionBtn}
        <button class="btn-secondary btn-review" style="font-size:12px" onclick="openReview(${g.id})">Review</button>
      </div>
    </div>`;
}

function renderLatestReview(g) {
  const r = g.reviewList[g.reviewList.length - 1];
  return `<div class="review-display">
    <span class="rev-stars">${stars(r.rating)}</span>
    ${r.text ? `<div class="rev-text">"${r.text}"</div>` : ""}
    <div class="rev-exp">${r.experience || ""} · Just now</div>
  </div>`;
}

// ── JOIN GROUP ─────────────────────────────────────────────
function joinGroup(id) {
  if (myGroups.includes(id)) return showToast("Already a member!", "#d29922");
  myGroups.push(id);
  const g = groups.find(g => g.id === id);
  g.members++;
  if (!chats[id]) chats[id] = [];
  activityLog.unshift({ text: `Joined <strong>${g.name}</strong>`, time: "Just now" });
  showToast("Joined group successfully!");
  if (currentPage === "home")     renderHome();
  if (currentPage === "discover") renderDiscover();
}

// ── HOME ───────────────────────────────────────────────────
function renderHome() {
  document.getElementById("featured-groups").innerHTML = groups.slice(0, 3).map(groupCardHTML).join("");

  const bannerEl = document.getElementById("next-session-banner");
  const upcoming = sessions.filter(s => s.date >= new Date().toISOString().slice(0, 10));
  bannerEl.innerHTML = `<h3>Next Scheduled Session</h3>` + (upcoming[0]
    ? `<div class="session-group">${upcoming[0].groupName}</div>
       <div class="session-meta">${upcoming[0].date} · ${formatTime(upcoming[0].time)} · ${upcoming[0].mode}</div>
       ${upcoming[0].notes ? `<div class="session-notes">${upcoming[0].notes}</div>` : ""}`
    : `<div class="muted">No upcoming sessions. Schedule one!</div>`);
}

// ── DASHBOARD ──────────────────────────────────────────────
function renderDashboard() {
  if (!currentUser) return;
  const u = currentUser;
  const pm = PROGRAM_META[u.program] || {};
  const initials = (u.firstName[0] + u.lastName[0]).toUpperCase();

  // Profile
  document.getElementById("dash-profile").innerHTML = `
    <div class="dash-avatar">${initials}</div>
    <div class="dash-info">
      <div class="dash-name">${u.firstName} ${u.lastName}</div>
      <div class="dash-id">ID: ${u.studentId}</div>
      <div class="dash-meta">
        <span class="dash-meta-item">${u.email}</span>
        <span class="dash-meta-item">${u.year}</span>
        ${u.section ? `<span class="dash-meta-item">${u.section}</span>` : ""}
        ${pm.name ? `<span class="dash-meta-item">${u.program}</span>` : ""}
      </div>
    </div>`;

  document.getElementById("dash-stats").innerHTML = `
    <div class="stat-box"><div class="stat-value">${myGroups.length}</div><div class="stat-label">My Groups</div></div>
    <div class="stat-box"><div class="stat-value">${sessions.length}</div><div class="stat-label">Sessions</div></div>
    <div class="stat-box"><div class="stat-value">${Object.values(chats).flat().filter(m=>m.startsWith("You:")).length}</div><div class="stat-label">Messages Sent</div></div>
    <div class="stat-box"><div class="stat-value">${groups.reduce((a,g)=>a+g.reviewList.length,0)}</div><div class="stat-label">Reviews Given</div></div>`;

  // Program card
  renderProgramCard(pm, u.program);

  // Activity
  document.getElementById("dash-activity").innerHTML = activityLog.length
    ? activityLog.slice(0, 5).map(a => `
        <div class="activity-item">
          <div class="activity-text">${a.text}</div>
          <span class="activity-time">${a.time}</span>
        </div>`).join("")
    : `<div class="muted small">No recent activity yet.</div>`;

  const mySessions = sessions.filter(s => myGroups.some(gid => groups.find(g=>g.id===gid)?.name === s.groupName));
  const dashSL = document.getElementById("dash-sessions-list");
  dashSL.innerHTML = mySessions.length
    ? mySessions.map(s => `
        <div class="session-card" style="margin-bottom:12px;">
          <div class="session-top">
            <div>
              <div class="session-name">${s.groupName}</div>
              <div class="session-meta">${s.date} · ${formatTime(s.time)} · ${s.mode}</div>
            </div>
            <span class="session-status">Upcoming</span>
          </div>
          ${s.notes ? `<div class="session-notes">${s.notes}</div>` : ""}
          ${s.link ? `<div style="font-size:12px;margin-top:8px;color:var(--nu-blue);"><a href="${s.link}" target="_blank" style="color:var(--nu-blue)">${s.link}</a></div>` : ""}
        </div>`).join("")
    : `<div class="muted small" style="padding:12px 0;">No upcoming sessions for your groups.</div>`;
}

function renderProgramCard(pm, code) {
  if (!pm || !pm.name) {
    document.getElementById("dash-program").innerHTML = `<div class="muted">Program information not available.</div>`;
    return;
  }

  // Suggested groups for same program category
  const suggested = groups
    .filter(g => (g.programCategory === pm.category || g.programCategory === "All") && !myGroups.includes(g.id))
    .slice(0, 3);

  document.getElementById("dash-program").innerHTML = `
    <div class="program-card-header">
      <div>
        <div class="program-name">${pm.name}</div>
        <div class="program-code">${code}</div>
        <div class="program-college">${pm.college}</div>
      </div>
    </div>
    <div class="program-tags">
      ${(pm.tags || []).map(t => `<span class="tag">${t}</span>`).join("")}
    </div>
    ${suggested.length ? `
    <div class="program-suggested">Suggested Groups for your Program</div>
    <div class="program-suggested-list">
      ${suggested.map(g => `
        <button class="filter-btn" onclick="setPage('discover')" style="margin-bottom:4px;">
          ${g.name.split(" – ")[0].split(" - ")[0]}
        </button>`).join("")}
    </div>` : ""}`;
}

// ── DISCOVER ───────────────────────────────────────────────
function renderDiscover() {
  // Program category chips
  const categories = ["All", "CCIT", "Engineering", "Business", "Tourism", "Health", "Arts", "Education", "Architecture", "Law"];
  const chipEl = document.getElementById("filter-program-chips");
  chipEl.innerHTML = categories.map(c => `
    <button class="program-chip ${filterProgram === c ? "active" : ""}"
            onclick="setFilterProgram('${c}')">${c}</button>`).join("");

  const subjects = ["All", ...new Set(groups.map(g => g.subject))];
  const modes    = ["All", "Virtual", "In-Person"];
  const years    = ["All", "1st Year", "2nd Year", "3rd Year", "4th Year"];

  const makeFilters = (containerId, items, current, setter) => {
    const el = document.getElementById(containerId);
    const label = containerId === "filter-subject" ? "SUBJECT" : containerId === "filter-mode" ? "MODE" : "YEAR";
    el.innerHTML = `<span class="filter-label">${label}:</span>` +
      items.map(item => `<button class="filter-btn ${current === item ? "active" : ""}"
              onclick="${setter}('${item}')">${item}</button>`).join("");
  };

  makeFilters("filter-subject", subjects, filterSubject, "setFilterSubject");
  makeFilters("filter-mode",    modes,    filterMode,    "setFilterMode");
  makeFilters("filter-year",    years,    filterYear,    "setFilterYear");

  const filtered = groups.filter(g =>
    (filterProgram  === "All" || g.programCategory === filterProgram || g.programCategory === "All") &&
    (filterSubject  === "All" || g.subject === filterSubject) &&
    (filterMode     === "All" || g.mode    === filterMode)    &&
    (filterYear     === "All" || g.year    === filterYear)
  );

  document.getElementById("result-count").textContent =
    `${filtered.length} group${filtered.length !== 1 ? "s" : ""} found`;

  const grid = document.getElementById("discover-groups");
  grid.innerHTML = filtered.length
    ? filtered.map(groupCardHTML).join("")
    : `<div class="empty-state" style="grid-column:1/-1">
         <p>No groups found. Try adjusting filters or create one!</p>
       </div>`;
}

function setFilterProgram(v)  { filterProgram  = v; renderDiscover(); }
function setFilterSubject(v)  { filterSubject  = v; renderDiscover(); }
function setFilterMode(v)     { filterMode     = v; renderDiscover(); }
function setFilterYear(v)     { filterYear     = v; renderDiscover(); }

// ── MY GROUPS ──────────────────────────────────────────────
function renderMyGroups() {
  const mine  = groups.filter(g => myGroups.includes(g.id));
  const grid  = document.getElementById("my-groups-grid");
  const empty = document.getElementById("my-groups-empty");

  if (mine.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");
  grid.innerHTML = mine.map(g => `
    <div class="group-card">
      <div class="card-name">${g.name}</div>
      <div class="card-meta">${g.subject} · ${g.year}</div>
      ${g.programCategory && g.programCategory !== "All" ? `<div class="card-program">${g.programCategory}</div>` : ""}
      <div style="font-size:12px;margin-bottom:14px">
        <div class="muted" style="margin-bottom:6px">${g.topic}</div>
        <div class="muted">${g.schedule}</div>
      </div>
      <div class="card-members">
        <div class="member-row"><span>Members</span><span>${g.members}/${g.maxMembers}</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progressPct(g.members,g.maxMembers)}%"></div></div>
      </div>
      <div class="card-actions">
        <button class="btn-secondary" style="font-size:12px;flex:1" onclick="openChat(${g.id})">Chat</button>
        <button class="btn-secondary" style="font-size:12px;flex:1" onclick="openScheduleSessionFor(${g.id})">Schedule</button>
        <button class="btn-secondary" style="font-size:12px" onclick="openReview(${g.id})">Review</button>
      </div>
    </div>`).join("");
}

// ── SESSIONS ───────────────────────────────────────────────
function renderSessions() {
  const list  = document.getElementById("sessions-list");
  const empty = document.getElementById("sessions-empty");

  if (sessions.length === 0) {
    list.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");
  list.innerHTML = sessions.map(s => `
    <div class="session-card">
      <div class="session-top">
        <div>
          <div class="session-name">${s.groupName}</div>
          <div class="session-meta">${s.date} · ${formatTime(s.time)} · ${s.mode}${s.duration ? ` · ${s.duration}h` : ""}</div>
        </div>
        <span class="session-status">Upcoming</span>
      </div>
      ${s.notes ? `<div class="session-notes"><span class="muted">Notes: </span>${s.notes}</div>` : ""}
      ${s.link  ? `<div class="session-notes"><span class="muted">Link: </span><a href="${s.link}" target="_blank" style="color:var(--nu-blue)">${s.link}</a></div>` : ""}
      ${s.sharedNotes ? `<div class="session-shared"><span class="session-shared-label">Shared Notes: </span>${s.sharedNotes}</div>` : ""}
    </div>`).join("");
}

// ── CHAT ───────────────────────────────────────────────────
function openChat(groupId) {
  activeChat = groupId;
  setPage("chat");
}

function renderChat() {
  const myGroupObjs = groups.filter(g => myGroups.includes(g.id));
  const listEl      = document.getElementById("chat-group-list");
  const emptyEl     = document.getElementById("chat-sidebar-empty");

  if (myGroupObjs.length === 0) {
    listEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
  } else {
    emptyEl.classList.add("hidden");
    listEl.innerHTML = myGroupObjs.map(g => `
      <div class="chat-group-item ${activeChat === g.id ? "active" : ""}"
           onclick="switchChat(${g.id})">
        ${g.name.split(" – ")[0].split(" - ")[0]}
      </div>`).join("");
  }

  const currentGroup = groups.find(g => g.id === activeChat);
  const headerEl     = document.getElementById("chat-header");
  const messagesEl   = document.getElementById("chat-messages");

  if (!currentGroup) {
    headerEl.innerHTML   = "";
    messagesEl.innerHTML = `<div class="muted" style="text-align:center;margin-top:40px">Select a group to start chatting.</div>`;
    return;
  }

  headerEl.innerHTML = `${currentGroup.name}`;
  const msgs = chats[activeChat] || [];
  messagesEl.innerHTML = msgs.length === 0
    ? `<div class="muted small" style="text-align:center;margin-top:20px">No messages yet. Start the conversation!</div>`
    : msgs.map(m => {
        const mine = m.startsWith("You:");
        return `<div style="display:flex;justify-content:${mine ? "flex-end" : "flex-start"}">
          <div class="chat-bubble ${mine ? "mine" : "other"}">${mine ? m.slice(4) : m}</div>
        </div>`;
      }).join("");

  messagesEl.scrollTop = messagesEl.scrollHeight;
  const input = document.getElementById("chat-input");
  input.onkeydown = (e) => { if (e.key === "Enter") sendChat(); };
}

function switchChat(id) { activeChat = id; renderChat(); }

function sendChat() {
  const input = document.getElementById("chat-input");
  const msg   = input.value.trim();
  if (!msg) return;
  if (!chats[activeChat]) chats[activeChat] = [];
  chats[activeChat].push(`You: ${msg}`);
  activityLog.unshift({ text: `Sent a message in <strong>${groups.find(g=>g.id===activeChat)?.name || "a group"}</strong>`, time: "Just now" });
  input.value = "";
  renderChat();
}

// ── CREATE GROUP ───────────────────────────────────────────
function openCreateGroup() {
  document.getElementById("modal-create-group").classList.remove("hidden");
}

function createGroup() {
  const name     = document.getElementById("cg-name").value.trim();
  const course   = document.getElementById("cg-course").value.trim();
  const subject  = document.getElementById("cg-subject").value;
  const year     = document.getElementById("cg-year").value;
  const max      = parseInt(document.getElementById("cg-max").value) || 6;
  const topic    = document.getElementById("cg-topic").value.trim();
  const mode     = document.getElementById("cg-mode").value;
  const progCat  = document.getElementById("cg-program-category").value;
  const timeStart= document.getElementById("cg-time-start").value;

  if (!name || !course) return showToast("Fill in at least Group Name and Course Code.", "#f85149");

  // Build schedule string from date + time inputs
  const schedDate  = document.getElementById("cg-schedule-date").value;
  const scheduleStr = schedDate
    ? `${schedDate}, ${formatTime(timeStart)}`
    : formatTime(timeStart) || "TBD";

  // Build tags from checkboxes
  const checkedTags = [...document.querySelectorAll("#cg-tag-picker input[type=checkbox]:checked")]
    .map(cb => cb.value)
    .filter(v => v !== "__others__");
  const othersRaw = document.getElementById("cg-tag-others-input").value;
  const otherTags = document.getElementById("cg-tag-others-chk").checked && othersRaw
    ? othersRaw.split(",").map(t => t.trim()).filter(Boolean)
    : [];
  const tags = [...checkedTags, ...otherTags];

  const id = groups.length + 1;
  groups.push({ id, name, course, subject: subject || "General", year, topic, members: 1, maxMembers: max, schedule: scheduleStr, mode, rating: 5.0, reviews: 0, tags, programCategory: progCat, reviewList: [] });
  myGroups.push(id);
  if (!chats[id]) chats[id] = [];

  activityLog.unshift({ text: `Created group <strong>${name}</strong>`, time: "Just now" });

  closeModal("modal-create-group");
  // Reset fields
  ["cg-name","cg-course","cg-topic","cg-tag-others-input"].forEach(fid => document.getElementById(fid).value = "");
  document.getElementById("cg-max").value = 6;
  document.getElementById("cg-subject").value = "";
  document.getElementById("cg-schedule-date").value = "";
  document.querySelectorAll("#cg-tag-picker input[type=checkbox]").forEach(cb => cb.checked = false);
  document.getElementById("cg-tag-others-input").classList.add("hidden");

  showToast("Group created!");
  setPage("mygroups");
}

// ── SCHEDULE SESSION ───────────────────────────────────────
function openScheduleSession() {
  populateSessionGroupSelect();
  document.getElementById("modal-schedule").classList.remove("hidden");
}

function openScheduleSessionFor(groupId) {
  populateSessionGroupSelect(groupId);
  document.getElementById("modal-schedule").classList.remove("hidden");
}

function populateSessionGroupSelect(selectedId = null) {
  const sel = document.getElementById("ss-group");
  sel.innerHTML = groups
    .filter(g => myGroups.includes(g.id))
    .map(g => `<option value="${g.id}" ${selectedId === g.id ? "selected" : ""}>${g.name}</option>`)
    .join("");
}

function scheduleSession() {
  const groupId  = parseInt(document.getElementById("ss-group").value);
  const date     = document.getElementById("ss-date").value;
  const time     = document.getElementById("ss-time").value;
  const notes    = document.getElementById("ss-notes").value.trim();
  const link     = document.getElementById("ss-link").value.trim();
  const duration = document.getElementById("ss-duration").value;

  if (!date || !time) return showToast("Please fill in date and time.", "#f85149");

  const group = groups.find(g => g.id === groupId);
  sessions.push({ id: sessions.length + 1, groupName: group.name, date, time, mode: group.mode, notes, link, duration, sharedNotes: "" });

  activityLog.unshift({ text: `Scheduled session for <strong>${group.name}</strong>`, time: "Just now" });

  closeModal("modal-schedule");
  document.getElementById("ss-date").value  = "";
  document.getElementById("ss-time").value  = "";
  document.getElementById("ss-notes").value = "";
  document.getElementById("ss-link").value  = "";

  showToast("Session scheduled!");
  setPage("sessions");
}

// ── REVIEW ─────────────────────────────────────────────────
function openReview(id) {
  reviewTargetId = id;
  reviewRating   = 5;
  const g = groups.find(g => g.id === id);
  document.getElementById("review-group-name").textContent = g.name;
  document.getElementById("review-text").value        = "";
  document.getElementById("review-suggestions").value = "";
  renderStars();
  document.getElementById("modal-review").classList.remove("hidden");
}

function renderStars() {
  const row = document.getElementById("star-row");
  row.innerHTML = [1,2,3,4,5].map(n => `
    <button class="star-btn ${n <= reviewRating ? "active" : ""}"
            onclick="setReviewRating(${n})">★</button>`
  ).join("") + `<span class="star-rating-value">${reviewRating}/5</span>`;
}

function setReviewRating(n) { reviewRating = n; renderStars(); }

function submitReview() {
  const g          = groups.find(g => g.id === reviewTargetId);
  const text       = document.getElementById("review-text").value.trim();
  const suggestions= document.getElementById("review-suggestions").value.trim();
  const experience = document.getElementById("review-experience").value;

  g.rating  = parseFloat(((g.rating * g.reviews + reviewRating) / (g.reviews + 1)).toFixed(1));
  g.reviews += 1;
  if (!g.reviewList) g.reviewList = [];
  g.reviewList.push({ rating: reviewRating, text, suggestions, experience });

  activityLog.unshift({ text: `Reviewed <strong>${g.name}</strong> — ${reviewRating}/5`, time: "Just now" });

  closeModal("modal-review");
  showToast("Review submitted!");

  if (currentPage === "home")     renderHome();
  if (currentPage === "discover") renderDiscover();
  if (currentPage === "mygroups") renderMyGroups();
}

// ── MODALS ─────────────────────────────────────────────────
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}
function closeModalOnOverlay(event, id) {
  if (event.target === document.getElementById(id)) closeModal(id);
}

// ── CREATE GROUP HELPERS ────────────────────────────────────
function toggleOthersInput() {
  const chk   = document.getElementById("cg-tag-others-chk");
  const input = document.getElementById("cg-tag-others-input");
  input.classList.toggle("hidden", !chk.checked);
  if (chk.checked) input.focus();
}

// Wire nav profile click → dashboard
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("nav-user-area")?.querySelector(".nav-user-profile")
    ?.addEventListener("click", () => setPage("dashboard"));
});

// ── INIT ───────────────────────────────────────────────────
// renderHome() is called after login; auth gate handles initial display