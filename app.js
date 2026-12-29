const STORAGE_KEY_HOUSEHOLD = "wells_selected_household";
const STORAGE_KEY_FAMILY_DATA = "wells_family_directory_v1";
const STORAGE_KEY_EVENTS = "wells_events_v1";
const STORAGE_KEY_ACTIVE_EVENT_ID = "wells_active_event_id";
const STORAGE_KEY_COLOR_MODE = "wells_color_mode";

const ALL_THEMES = {
  thanksgiving: { label: "Thanksgiving" },
  christmas: { label: "Christmas" },
  july4: { label: "4th of July" },
  camping: { label: "Camping" },
  summer: { label: "Summer" },
  lake: { label: "Lake" },
  birthday: { label: "Birthday" },
  baptism: { label: "Baptism" },
  orangeday: { label: "Orange Day" }
};

const ICONS = {
  calendar: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  users: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  edit: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  close: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  up: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`,
  down: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  chevron: `<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  pin: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  mapPin: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
};

const THEME_WATERMARKS = {
  thanksgiving: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  christmas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><polygon points="12 2 19 10 15 10 20 17 4 17 9 10 5 10 12 2"/><line x1="12" y1="17" x2="12" y2="22"/></svg>`,
  july4: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  camping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M2 21h20"/></svg>`,
  summer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
  lake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 8c2 2 4-2 6 0s4-2 6 0 4-2 6 0"/><path d="M2 16c2 2 4-2 6 0s4-2 6 0 4-2 6 0"/></svg>`,
  birthday: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M2 21h20"/><path d="M12 7v4"/></svg>`,
  baptism: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  orangeday: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="13" r="8"/><path d="M12 5V2"/></svg>`
};

let households = [];
let events = [];
let activeEventId = "";
let selectedHouseholdName = "";
let colorMode = "dark";
let currentTab = "home";

let setupMode = "edit";
let selectedSetupTheme = "thanksgiving";
let draftMealDays = [];
let draftPotluckLists = [];

let selectedMealDay = "all";
let potluckFilter = "all";
let openMealEditorKey = null;
let openPotluckAccordions = {};
let newPotluckItemDietary = {};

let itinerarySubview = "schedule";
let selectedItineraryDay = "all";
let openTravelEditorHouseholdId = null;
let openAddActivityDay = null;
let openEditActivityKey = null;
let openScheduleIdeaId = null;

let listsSubview = "grocery";
let packingFilter = "all";
let openIngredientDishKey = null;
let openGearAccordions = {};
let openGearSubItemKey = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function cleanTitleText(str) {
  return String(str || "").replace(/^[\p{Emoji}\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\s]+/u, "").trim() || String(str || "");
}
function formatFamilyTitle(rawName) {
  const base = String(rawName || "Wells").split("(")[0].trim();
  return base.toLowerCase().endsWith("family") ? base : `${base} Family`;
}
const BADGE_COLOR_PALETTE = [
  "#c98a2c", "#10b981", "#3b82f6", "#8b5cf6",
  "#06b6d4", "#e11d48", "#f97316", "#64748b"
];

function inferDefaultBadge(h, idx) {
  const s = `${h.name || ""} ${h.shortName || ""}`.toLowerCase();
  if (s.includes("lance") || s.includes("original")) return { badge: "OG", color: "#c98a2c" };
  if (s.includes("steck") || s.includes("kenley")) return { badge: "STCK", color: "#10b981" };
  if (s.includes("anderson") || s.includes("lacey")) return { badge: "AND", color: "#3b82f6" };
  if (s.includes("landon") || s.includes("tall") || s.includes("huge")) return { badge: "TALL", color: "#8b5cf6" };
  if (s.includes("peterson") || s.includes("loni")) return { badge: "PETE", color: "#06b6d4" };
  if (s.includes("luke") || s.includes("josie")) return { badge: "LUKE", color: "#e11d48" };
  if (s.includes("allen") || s.includes("larissa")) return { badge: "ALLN", color: "#f97316" };
  const fallback = String(h.name || "WF").replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase() || "WF";
  return { badge: fallback, color: BADGE_COLOR_PALETTE[idx % BADGE_COLOR_PALETTE.length] };
}

function ensureHouseholdBadgeFields() {
  households.forEach((h, idx) => {
    const def = inferDefaultBadge(h, idx);
    if (!h.badge) h.badge = def.badge;
    if (!h.badgeColor) h.badgeColor = def.color;
  });
}

function getHouseholdInitials(h) {
  if (!h) return "WF";
  if (!h.badge) ensureHouseholdBadgeFields();
  return h.badge || "WF";
}

function getHouseholdByShortName(shortName) {
  return households.find((h) => h.shortName === shortName) || null;
}

function renderChefPillHtml(shortName, isMine = false) {
  if (!shortName) return `<span class="chef-pill">Open</span>`;
  const hh = getHouseholdByShortName(shortName);
  const dot = hh ? `<span class="hh-dot" style="background:${escapeHtml(hh.badgeColor)};"></span>` : "";
  const label = hh ? `${hh.badge} · ${shortName}` : shortName;
  return `<span class="chef-pill ${isMine ? "mine" : ""}">${dot}<span>${escapeHtml(label)}</span></span>`;
}
function parseLocalDate(dateStr) {
  const [y, m, d] = String(dateStr || "2026-01-01").split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDaysStr(dateStr, days) {
  const dt = parseLocalDate(dateStr);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}
function todayIsoStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function formatShortDay(dateStr) {
  return parseLocalDate(dateStr).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
function formatDateRangeDisplay(startStr, endStr) {
  return `${formatShortDay(startStr)} – ${formatShortDay(endStr)}`;
}
function buildDateList(startStr, endStr) {
  if (!startStr || !endStr) return [];
  const start = parseLocalDate(startStr), end = parseLocalDate(endStr);
  if (end < start) return [startStr];
  const out = [], cur = new Date(start);
  while (cur <= end && out.length < 14) {
    out.push(`${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`);
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}
function calculateAge(birthdateStr) {
  const [y, m, d] = birthdateStr.split("-").map(Number);
  const today = new Date();
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
  return age;
}
function formatBirthdate(birthdateStr) {
  return parseLocalDate(birthdateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
function getNextBirthdayInfo(birthdateStr) {
  const [y, m, d] = birthdateStr.split("-").map(Number);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let nextYear = today.getFullYear(), nextDate = new Date(nextYear, m - 1, d);
  if (nextDate < today) { nextYear++; nextDate = new Date(nextYear, m - 1, d); }
  return {
    daysUntil: Math.round((nextDate - today) / 86400000),
    turningAge: nextYear - y,
    shortDate: nextDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  };
}
function getCountdownText(startStr, endStr) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = parseLocalDate(startStr), end = parseLocalDate(endStr); end.setHours(23, 59, 59, 999);
  if (today < start) return `In ${Math.ceil((start - today) / 86400000)}d`;
  if (today <= end) return "Live Now";
  return "Archived";
}

// ===== ARCHIVE & CHRONOLOGICAL SORTING =====
function isEventAutoArchived(ev) {
  const archiveAfter = parseLocalDate(ev.endDate);
  archiveAfter.setDate(archiveAfter.getDate() + 7);
  archiveAfter.setHours(23, 59, 59, 999);
  return new Date() > archiveAfter;
}
function isEventArchived(ev) {
  return Boolean(ev?.archived) || isEventAutoArchived(ev);
}
function getSortedEvents(includeArchived = true) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const list = includeArchived ? [...events] : events.filter((e) => !isEventArchived(e));
  return list.sort((a, b) => {
    const aArch = isEventArchived(a), bArch = isEventArchived(b);
    if (aArch !== bArch) return aArch ? 1 : -1;
    const aEnd = parseLocalDate(a.endDate), bEnd = parseLocalDate(b.endDate);
    const aPast = aEnd < today, bPast = bEnd < today;
    if (aPast !== bPast) return aPast ? 1 : -1;
    if (!aPast) return parseLocalDate(a.startDate) - parseLocalDate(b.startDate);
    return bEnd - aEnd;
  });
}

// ===== FIXED-POSITION TOOLTIPS =====
function positionTooltip(btnEl) {
  const portal = document.getElementById("tooltip-portal");
  if (!portal) return;
  const isSame = portal.dataset.ownerId === btnEl.dataset.tipKey && portal.classList.contains("open");
  portal.classList.remove("open");
  if (isSame) return;

  portal.innerHTML = btnEl.dataset.tip || "";
  portal.dataset.ownerId = btnEl.dataset.tipKey || "";
  portal.classList.add("open");

  const r = btnEl.getBoundingClientRect();
  const pr = portal.getBoundingClientRect();
  let left = Math.min(window.innerWidth - pr.width - 12, Math.max(12, r.right - pr.width));
  let top = r.top - pr.height - 8;
  if (top < 66) top = Math.min(window.innerHeight - pr.height - 82, r.bottom + 8);
  portal.style.left = `${left}px`;
  portal.style.top = `${top}px`;
}

// ===== SWIPE-TO-DELETE & UNDO TOAST HELPER =====
let pendingUndoAction = null;
let undoToastTimer = null;
let suppressNextSwipeClick = false;

function showUndoToast(label, restoreFn) {
  pendingUndoAction = restoreFn;
  const toast = document.getElementById("undo-toast");
  const msg = document.getElementById("undo-toast-msg");
  if (!toast || !msg) return;
  msg.textContent = `Removed "${label}"`;
  toast.classList.add("open");
  clearTimeout(undoToastTimer);
  undoToastTimer = setTimeout(() => {
    toast.classList.remove("open");
    pendingUndoAction = null;
  }, 6000);
}

function undoLastDelete() {
  if (typeof pendingUndoAction === "function") {
    const fn = pendingUndoAction;
    pendingUndoAction = null;
    clearTimeout(undoToastTimer);
    document.getElementById("undo-toast")?.classList.remove("open");
    fn();
  }
}

function closeOpenSwipes(exceptEl = null) {
  document.querySelectorAll(".swipe-fg").forEach((fg) => {
    if (fg !== exceptEl && fg.dataset.openSwipe === "1") {
      fg.style.transform = "";
      fg.dataset.openSwipe = "0";
    }
  });
}

function triggerSwipeRowDelete(el) {
  const kind = el.dataset.swipeKind;
  if (kind === "potluck") deletePotluckItem(Number(el.dataset.listIdx), Number(el.dataset.itemIdx));
  else if (kind === "grocery") deleteCustomGroceryItem(el.dataset.id);
  else if (kind === "ingredient") delIng(el.dataset.dishKey, el.dataset.id);
  else if (kind === "gear") deleteGearItem(Number(el.dataset.catIdx), Number(el.dataset.itemIdx));
  else if (kind === "gearsub") delGearSubItem(el.dataset.gearKey, el.dataset.id);
  else if (kind === "pack") deletePersonalPackItem(el.dataset.id);
  else if (kind === "idea") deleteIdea(el.dataset.id);
  else if (kind === "activity") deleteItineraryActivity(Number(el.dataset.dayIdx), Number(el.dataset.actIdx));
}

function bindSwipeToDelete(el) {
  let startX = 0, startY = 0, currentX = 0, baseOffset = 0;
  let tracking = false, lockedAxis = null;

  const begin = (x, y) => {
    closeOpenSwipes(el);
    startX = x;
    startY = y;
    baseOffset = el.dataset.openSwipe === "1" ? -78 : 0;
    currentX = baseOffset;
    tracking = true;
    lockedAxis = null;
  };

  const move = (x, y, ev) => {
    if (!tracking) return;
    const dx = x - startX;
    const dy = y - startY;
    if (!lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (lockedAxis === "x") el.classList.add("dragging");
    }
    if (lockedAxis !== "x") return;
    if (ev && ev.cancelable) ev.preventDefault();
    currentX = Math.min(0, baseOffset + dx);
    el.style.transform = `translateX(${currentX}px)`;
  };

  const finish = () => {
    if (!tracking) return;
    tracking = false;
    el.classList.remove("dragging");
    if (lockedAxis !== "x") return;
    suppressNextSwipeClick = true;
    setTimeout(() => { suppressNextSwipeClick = false; }, 140);

    if (currentX < -115) {
      el.style.transform = "translateX(-100%)";
      el.dataset.openSwipe = "0";
      setTimeout(() => triggerSwipeRowDelete(el), 130);
    } else if (currentX < -46) {
      el.style.transform = "translateX(-78px)";
      el.dataset.openSwipe = "1";
    } else {
      el.style.transform = "";
      el.dataset.openSwipe = "0";
    }
  };

  el.addEventListener("touchstart", (e) => begin(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  el.addEventListener("touchmove", (e) => move(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
  el.addEventListener("touchend", finish);
  el.addEventListener("touchcancel", finish);

  el.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || e.target.closest("button, select, input[type='text']")) return;
    begin(e.clientX, e.clientY);
    const onMove = (me) => move(me.clientX, me.clientY, me);
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      finish();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });

  el.addEventListener("click", (e) => {
    if (suppressNextSwipeClick) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  const bg = el.parentElement?.querySelector(".swipe-bg");
  if (bg && !bg.dataset.boundBg) {
    bg.dataset.boundBg = "1";
    bg.addEventListener("click", (e) => {
      e.stopPropagation();
      el.style.transform = "translateX(-100%)";
      setTimeout(() => triggerSwipeRowDelete(el), 120);
    });
  }
}

function attachSwipeHandlers() {
  document.querySelectorAll(".swipe-fg[data-swipe-kind]").forEach((el) => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    bindSwipeToDelete(el);
  });
}

// ===== COLOR MODE =====
function loadColorMode() {
  colorMode = localStorage.getItem(STORAGE_KEY_COLOR_MODE) === "light" ? "light" : "dark";
  applyColorMode();
}
function applyColorMode() {
  document.documentElement.setAttribute("data-mode", colorMode);
  const desc = document.getElementById("settings-mode-desc");
  const btn = document.getElementById("settings-mode-toggle");
  if (desc) desc.textContent = colorMode === "dark" ? "Dark mode active" : "Light mode active";
  if (btn) btn.textContent = colorMode === "dark" ? "Switch to Light" : "Switch to Dark";
}
function toggleColorMode() {
  colorMode = colorMode === "dark" ? "light" : "dark";
  localStorage.setItem(STORAGE_KEY_COLOR_MODE, colorMode);
  applyColorMode();
}

// ===== DATA LOADING & MIGRATION =====
function loadFamilyData() {
  const saved = localStorage.getItem(STORAGE_KEY_FAMILY_DATA);
  households = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_HOUSEHOLDS));
  if (!saved) saveFamilyData();
  const savedH = localStorage.getItem(STORAGE_KEY_HOUSEHOLD);
  selectedHouseholdName = (savedH && households.some((h) => h.name === savedH)) ? savedH : households[0].name;
}
function saveFamilyData() { localStorage.setItem(STORAGE_KEY_FAMILY_DATA, JSON.stringify(households)); }

function loadEventsData() {
  const saved = localStorage.getItem(STORAGE_KEY_EVENTS);
  events = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_EVENTS));
  events.forEach((ev) => ensureEventLogisticsFields(ev));
  if (!saved) saveEventsData();

  const savedActive = localStorage.getItem(STORAGE_KEY_ACTIVE_EVENT_ID);
  const visible = getSortedEvents(false);
  activeEventId = (savedActive && visible.some((e) => e.id === savedActive))
    ? savedActive
    : (visible[0]?.id || (savedActive && events.some((e) => e.id === savedActive) ? savedActive : events[0].id));
  localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
}

function ensureEventLogisticsFields(ev) {
  let touched = false;
  if (!ALL_THEMES[ev.theme]) { ev.theme = "thanksgiving"; touched = true; }
  if (ev.wifiSsid === undefined) {
    const raw = String(ev.wifiInfo || "");
    const [ssid, pass] = raw.split("/").map((s) => s.trim());
    ev.wifiSsid = ssid || "";
    ev.wifiPassword = pass || "";
    touched = true;
  }
  if (ev.checkinUrl === undefined) { ev.checkinUrl = ""; touched = true; }

  const dates = buildDateList(ev.startDate, ev.endDate);
  if (!Array.isArray(ev.itineraryDays)) {
    ev.itineraryDays = dates.map((d) => ({ date: d, items: [] }));
    touched = true;
  }
  ev.itineraryDays.forEach((d) => {
    (d.items || []).forEach((act) => {
      if (act.important === undefined) act.important = false;
      if (act.address === undefined) act.address = "";
    });
  });
  if (!ev.travelPlans) { ev.travelPlans = {}; touched = true; }
  households.forEach((h) => {
    if (!ev.travelPlans[h.id]) {
      ev.travelPlans[h.id] = { attending: true, arrivalDate: ev.startDate, arrivalNote: "", departureDate: addDaysStr(ev.startDate, 1) <= ev.endDate ? addDaysStr(ev.startDate, 1) : ev.endDate, departureNote: "" };
      touched = true;
    }
  });
  if (!ev.roomAssignments) { ev.roomAssignments = {}; touched = true; }
  if (!Array.isArray(ev.ideasBoard)) { ev.ideasBoard = []; touched = true; }
  ev.ideasBoard.forEach((idea) => {
    if (!Array.isArray(idea.votes)) idea.votes = [];
    if (!Array.isArray(idea.downvotes)) { idea.downvotes = []; touched = true; }
  });
  if (!Array.isArray(ev.packingCategories)) {
    ev.packingCategories = [
      { id: "pack-games", title: "Games & Entertainment", items: [] },
      { id: "pack-gear", title: "Bedding & Misc Gear", items: [] }
    ];
    touched = true;
  }
  if (!ev.householdLists) { ev.householdLists = {}; touched = true; }
  households.forEach((h) => {
    if (!ev.householdLists[h.id]) {
      ev.householdLists[h.id] = { checkedAutoKeys: {}, dishIngredients: {}, customGroceries: [], personalPacking: [] };
      touched = true;
    }
  });
  return touched;
}
function saveEventsData() { localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events)); }
function getActiveEvent() { return events.find((e) => e.id === activeEventId) || events[0]; }
function getCurrentHousehold() { return households.find((h) => h.name === selectedHouseholdName) || households[0]; }
function getHouseholdListState(ev, id) { ensureEventLogisticsFields(ev); return ev.householdLists[id]; }

function getAttendanceStats(ev, specificDate = null) {
  const activeHouseholds = [];
  const inactiveHouseholds = [];
  households.forEach((h) => {
    const p = ev.travelPlans?.[h.id];
    let here = true;
    if (p) {
      if (p.attending === false) here = false;
      else if (specificDate && specificDate !== "all") {
        here = specificDate >= p.arrivalDate && specificDate <= p.departureDate;
      }
    }
    if (here) activeHouseholds.push(h);
    else inactiveHouseholds.push(h);
  });

  const members = activeHouseholds.flatMap((h) => h.members.map((m) => ({ ...m, age: calculateAge(m.birthdate) })));
  const adults = members.filter((m) => m.age >= 18).length;
  const kids = members.filter((m) => m.age >= 3 && m.age < 18).length;
  const toddlers = members.filter((m) => m.age < 3).length;
  return {
    householdCount: activeHouseholds.length,
    activeHouseholds,
    inactiveHouseholds,
    total: members.length,
    adults,
    kids,
    toddlers,
    adultEquiv: Math.round((adults + kids * 0.7 + toddlers * 0.25) * 10) / 10,
    members
  };
}

// ===== NAVIGATION & DROPDOWNS =====
function navigateToView(tabKey, setupArg = null, skipScrollTop = false) {
  currentTab = tabKey;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabKey}`));
  document.querySelectorAll(".bottom-nav .nav-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-tab") === tabKey));
  document.querySelectorAll("#nav-dropdown .dropdown-item").forEach((i) => i.classList.toggle("active", i.getAttribute("data-jump") === tabKey));

  if (tabKey !== "setup") document.documentElement.setAttribute("data-theme", getActiveEvent().theme);
  if (tabKey === "setup") initEventSetupPage(setupArg || "edit");
  if (tabKey === "events") renderManageEventsTab();
  if (tabKey === "admin") renderAdminControlsTab();

  closeAllDropdowns();
  if (!skipScrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
}
function closeAllDropdowns() {
  document.getElementById("profile-dropdown")?.classList.remove("open");
  document.getElementById("nav-dropdown")?.classList.remove("open");
  document.getElementById("tooltip-portal")?.classList.remove("open");
}

function flashElement(getterFn) {
  setTimeout(() => {
    const el = typeof getterFn === "function" ? getterFn() : getterFn;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("flash-target");
    void el.offsetWidth;
    el.classList.add("flash-target");
  }, 60);
}

function jumpToCommitment(kind, a = "", b = 0, c = 0) {
  if (kind === "travel") {
    itinerarySubview = "travel";
    renderItineraryTab();
    navigateToView("itinerary", null, true);
    flashElement(() => document.querySelector("#itin-arrivals-list .travel-card.mine"));
  } else if (kind === "meal") {
    selectedMealDay = a;
    renderMealsTab();
    navigateToView("meals", null, true);
    flashElement(() => document.querySelectorAll("#meals-daily-list .meal-slot-row")[b]);
  } else if (kind === "potluck") {
    potluckFilter = "all";
    openPotluckAccordions[a] = true;
    renderMealsTab();
    navigateToView("meals", null, true);
    flashElement(() => {
      const card = document.querySelectorAll("#meals-communal-lists .accordion-card")[b];
      return (card && card.querySelectorAll(".potluck-item-row")[c]) || card;
    });
  } else if (kind === "gear") {
    listsSubview = "packing";
    packingFilter = "all";
    if (a) openGearAccordions[a] = true;
    renderListsTab();
    navigateToView("lists", null, true);
    flashElement(() => {
      const card = document.querySelectorAll("#shared-packing-categories .accordion-card")[b];
      return (card && card.querySelectorAll(".potluck-item-row")[c]) || card;
    });
  } else if (kind === "schedule") {
    itinerarySubview = "schedule";
    selectedItineraryDay = a || "all";
    renderItineraryTab();
    navigateToView("itinerary", null, true);
    flashElement(() => document.getElementById(`act-row-${b}`));
  }
}

function renderProfileDropdown() {
  ensureHouseholdBadgeFields();
  const my = getCurrentHousehold();
  const btn = document.getElementById("profile-menu-btn");
  btn.textContent = my.badge;
  btn.style.background = my.badgeColor;

  const isAdmin = my.role === "Admin";
  const adminItem = document.getElementById("menu-admin-item");
  if (adminItem) adminItem.style.display = isAdmin ? "flex" : "none";
  if (!isAdmin && currentTab === "admin") navigateToView("home");

  document.getElementById("profile-dropdown-list").innerHTML = households.map((h) => `
    <button type="button" class="dropdown-item ${h.id === my.id ? "active" : ""}" onclick="selectHouseholdProfile('${escapeHtml(h.name)}')">
      <span class="dropdown-item-left">
        <span class="hh-mini-badge" style="background:${escapeHtml(h.badgeColor)};">${escapeHtml(h.badge)}</span>
        <span>${escapeHtml(formatFamilyTitle(h.name))}</span>
      </span>
      <span class="muted-text" style="font-size:11px;">${escapeHtml(h.shortName)}</span>
    </button>
  `).join("");
}
function selectHouseholdProfile(name) {
  selectedHouseholdName = name;
  localStorage.setItem(STORAGE_KEY_HOUSEHOLD, name);
  openIngredientDishKey = null;
  closeAllDropdowns();
  renderActiveEvent();
}

// ===== HOME HUB =====
function renderEventSwitcher() {
  const visible = getSortedEvents(false);
  const activeEv = getActiveEvent();
  const list = [...visible];
  if (activeEv && !list.some((e) => e.id === activeEv.id)) {
    list.push(activeEv);
  }
  document.getElementById("event-switcher").innerHTML = list
    .map((ev) => {
      const label = isEventArchived(ev) ? `${ev.title} (Archived)` : ev.title;
      return `<option value="${ev.id}" ${ev.id === activeEventId ? "selected" : ""}>${escapeHtml(label)}</option>`;
    })
    .join("");
}
function renderHomeImportantHighlights(ev, attending) {
  const container = document.getElementById("home-important-section");
  if (!container) return;
  if (!attending) {
    container.innerHTML = "";
    return;
  }
  const highlights = [];
  (ev.itineraryDays || []).forEach((day, dIdx) => {
    (day.items || []).forEach((act, aIdx) => {
      if (act.important) highlights.push({ date: day.date, act, rowKey: act.id || `${dIdx}-${aIdx}` });
    });
  });

  if (!highlights.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `<div class="important-stack">${highlights.map(({ date, act, rowKey }) => {
    const when = [formatShortDay(date), act.time].filter(Boolean).join(" · ");
    const sub = [act.note, act.address].filter(Boolean).join(" · ");
    if (act.address) {
      const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(act.address)}`;
      return `
        <a class="important-card" href="${mapUrl}" target="_blank" rel="noopener">
          <div>
            <div class="important-badge">${ICONS.pin} <span>Important · ${escapeHtml(when)}</span></div>
            <div class="important-title">${escapeHtml(cleanTitleText(act.title))}</div>
            ${sub ? `<div class="important-sub">${escapeHtml(sub)}</div>` : ""}
          </div>
          <span class="important-action-pill">${ICONS.mapPin} Map</span>
        </a>
      `;
    }
    return `
      <button type="button" class="important-card" onclick="jumpToCommitment('schedule','${date}','${escapeHtml(rowKey)}')">
        <div>
          <div class="important-badge">${ICONS.pin} <span>Important · ${escapeHtml(when)}</span></div>
          <div class="important-title">${escapeHtml(cleanTitleText(act.title))}</div>
          ${sub ? `<div class="important-sub">${escapeHtml(sub)}</div>` : ""}
        </div>
        <span class="important-action-pill">Schedule</span>
      </button>
    `;
  }).join("")}</div>`;
}
function renderActiveEvent() {
  const ev = getActiveEvent();
  ensureEventLogisticsFields(ev);
  const my = getCurrentHousehold();
  const stats = getAttendanceStats(ev, null);
  const totalFamily = households.reduce((s, h) => s + h.members.length, 0);
  const themeObj = ALL_THEMES[ev.theme] || ALL_THEMES.thanksgiving;

  document.documentElement.setAttribute("data-theme", ev.theme);
  document.getElementById("nav-family-count").textContent = totalFamily;
  document.getElementById("welcome-family-heading").textContent = `Welcome, ${formatFamilyTitle(my.name)}`;
  document.getElementById("role-badge").textContent = my.role;

  document.getElementById("hero-watermark").innerHTML = THEME_WATERMARKS[ev.theme] || THEME_WATERMARKS.thanksgiving;
  document.getElementById("event-theme-badge").textContent = themeObj.label;
  document.getElementById("event-title").textContent = ev.title;
  document.getElementById("event-countdown").textContent = ev.archived ? "Archived" : getCountdownText(ev.startDate, ev.endDate);
  document.getElementById("event-meta").innerHTML = `
    <span class="hero-meta-item">${ICONS.calendar} ${formatDateRangeDisplay(ev.startDate, ev.endDate)}</span>
    <span class="hero-meta-item">${ICONS.users} ${stats.total}/${totalFamily}</span>
  `;

  const attending = ev.travelPlans?.[my.id]?.attending !== false;
  document.getElementById("hero-rsvp-status").textContent =
    `${attending ? "Attending" : "Not Attending"} · Tap for RSVP & Calendar`;

  renderHomeImportantHighlights(ev, attending);

  document.getElementById("location-name").textContent = ev.locationName || ev.address || "Set Location";
  document.getElementById("wifi-ssid-label").textContent = ev.wifiSsid || "Wi-Fi";
  document.getElementById("wifi-password-val").textContent = ev.wifiPassword || "No password";
  document.getElementById("location-rooms").textContent = ev.roomAssignments?.[my.id] || ev.roomNotes || "TBD";

  const checkTile = document.getElementById("checkin-tile-link");
  document.getElementById("location-notes").textContent = ev.checkinNotes || "Standard arrival";
  if (ev.checkinUrl) {
    checkTile.href = ev.checkinUrl;
    checkTile.style.pointerEvents = "auto";
    document.getElementById("checkin-tile-label").textContent = "Check-In · Open";
  } else {
    checkTile.removeAttribute("href");
    checkTile.style.pointerEvents = "none";
    document.getElementById("checkin-tile-label").textContent = "Check-In";
  }

  document.getElementById("navigate-btn").href = `https://maps.google.com/?q=${encodeURIComponent(ev.address || ev.locationName || "Utah")}`;

  renderProfileDropdown();
  renderEventSwitcher();
  renderHouseholdCommitments();
  renderMealsTab();
  renderItineraryTab();
  renderListsTab();
  renderFamilyDirectory(document.getElementById("family-search")?.value || "");
  if (currentTab === "events") renderManageEventsTab();
  if (currentTab === "admin") renderAdminControlsTab();
}

function copyWifiPassword() {
  const pass = getActiveEvent().wifiPassword || "";
  if (!pass) return;
  navigator.clipboard?.writeText(pass);
  const el = document.getElementById("wifi-password-val");
  const prev = el.textContent;
  el.textContent = "Password copied";
  setTimeout(() => { el.textContent = prev; }, 1400);
}

// Hero RSVP & Calendar Modal
function openRsvpModal() {
  const ev = getActiveEvent(), my = getCurrentHousehold();
  const attending = ev.travelPlans?.[my.id]?.attending !== false;
  document.getElementById("rsvp-modal-title").textContent = `${formatFamilyTitle(my.name)} · ${ev.title}`;
  document.getElementById("rsvp-modal-meta").textContent = formatDateRangeDisplay(ev.startDate, ev.endDate);
  document.getElementById("rsvp-yes-btn").classList.toggle("primary", attending);
  document.getElementById("rsvp-no-btn").classList.toggle("primary", !attending);
  document.getElementById("rsvp-modal").classList.add("open");
}
function closeRsvpModal() { document.getElementById("rsvp-modal").classList.remove("open"); }
function setHomeAttendance(attending) {
  const ev = getActiveEvent(), my = getCurrentHousehold();
  ev.travelPlans[my.id] = {
    ...(ev.travelPlans[my.id] || { arrivalDate: ev.startDate, departureDate: ev.endDate, arrivalNote: "", departureNote: "" }),
    attending
  };
  saveEventsData();
  renderActiveEvent();
  openRsvpModal();
}

// One-tap .ics export
function exportGatheringIcs() {
  const ev = getActiveEvent();
  if (!ev) return;
  const fmt = (s, add = 0) => addDaysStr(s, add).replace(/-/g, "");
  const esc = (t) => String(t || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const desc = [
    ev.locationName ? `Location: ${ev.locationName}` : "",
    ev.checkinUrl ? `Link: ${ev.checkinUrl}` : "",
    ev.wifiSsid ? `Wi-Fi: ${ev.wifiSsid}` : ""
  ].filter(Boolean).join(" | ");

  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wells Family Gathering App//EN", "BEGIN:VEVENT",
    `UID:${ev.id}@wells-family-app`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART;VALUE=DATE:${fmt(ev.startDate, 0)}`,
    `DTEND;VALUE=DATE:${fmt(ev.endDate, 1)}`,
    `SUMMARY:${esc(ev.title)}`,
    (ev.address || ev.locationName) ? `LOCATION:${esc(ev.address || ev.locationName)}` : "",
    desc ? `DESCRIPTION:${esc(desc)}` : "",
    "END:VEVENT", "END:VCALENDAR"
  ].filter(Boolean).join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${ev.id}.ics`; a.click();
  URL.revokeObjectURL(url);
}

function renderHouseholdCommitments() {
  const ev = getActiveEvent(), h = getCurrentHousehold();
  if (!h) return;
  const short = h.shortName, rows = [];
  let mC = 0, pC = 0, gC = 0;

  const p = ev.travelPlans?.[h.id];
  if (p) {
    rows.push({
      html: p.attending === false
        ? `<span class="tag-label">RSVP</span><span class="muted-text">Not attending</span>`
        : `<span class="tag-label">Travel</span><strong>${formatShortDay(p.arrivalDate)} – ${formatShortDay(p.departureDate)}</strong>`,
      onclick: `jumpToCommitment('travel')`
    });
  }

  (ev.mealDays || []).forEach((d) => ["breakfast", "lunch", "dinner"].forEach((k, slotIdx) => {
    if (d[k]?.mode === "single" && d[k].chef === short) {
      mC++;
      rows.push({
        html: `<span class="tag-label">${k}</span><strong>${escapeHtml(d[k].dish || "Assigned")}</strong> <span class="muted-text">· ${formatShortDay(d.date)}</span>`,
        onclick: `jumpToCommitment('meal','${d.date}',${slotIdx})`
      });
    }
  }));

  (ev.communalLists || []).forEach((l, lIdx) => l.items.forEach((i, iIdx) => {
    if (i.claimedBy === short) {
      pC++;
      rows.push({
        html: `<span class="tag-label">Potluck</span><strong>${escapeHtml(i.name)}</strong>`,
        onclick: `jumpToCommitment('potluck','${l.id}',${lIdx},${iIdx})`
      });
    }
  }));

  (ev.packingCategories || []).forEach((c, cIdx) => (c.items || []).forEach((g, gIdx) => {
    if (g.claimedBy === short) {
      gC++;
      rows.push({
        html: `<span class="tag-label">Gear</span><strong>${escapeHtml(g.name)}</strong> ${g.packed ? `<span class="packed-pill">Packed</span>` : ""}`,
        onclick: `jumpToCommitment('gear','${c.id}',${cIdx},${gIdx})`
      });
    }
  }));

  document.getElementById("commitments-chips").innerHTML = `<span class="metric-chip accent">${mC} Meals</span><span class="metric-chip accent">${pC} Potluck</span><span class="metric-chip accent">${gC} Gear</span>`;
  document.getElementById("commitments-list").innerHTML = rows.map((r) => `
    <button type="button" class="commitment-btn" onclick="${r.onclick}">
      <span>${r.html}</span>
      <span class="commitment-chevron">›</span>
    </button>
  `).join("");
}

function openWhosComingModal(e, dateOverride = null) {
  if (e && e.target && e.target.closest(".tip-btn")) return;
  const ev = getActiveEvent();
  const targetDay = dateOverride || selectedMealDay;
  const stats = getAttendanceStats(ev, targetDay);
  const dayLabel = targetDay === "all" ? "All Gathering Days" : formatShortDay(targetDay);

  document.getElementById("whos-coming-title").textContent = "Who's Coming";
  document.getElementById("whos-coming-subtitle").textContent = `${ev.title} · ${dayLabel}`;
  document.getElementById("whos-coming-chips").innerHTML = `
    <span class="metric-chip accent">~${stats.adultEquiv} Servings</span>
    <span class="metric-chip">${stats.total} People</span>
    <span class="metric-chip">${stats.householdCount} Families</span>
  `;

  const attendingHtml = stats.activeHouseholds.map((h) => {
    const ages = h.members.map((m) => calculateAge(m.birthdate));
    const a = ages.filter((x) => x >= 18).length;
    const k = ages.filter((x) => x >= 3 && x < 18).length;
    const t = ages.filter((x) => x < 3).length;
    const srv = Math.round((a + k * 0.7 + t * 0.25) * 10) / 10;
    const plan = ev.travelPlans?.[h.id];
    const stay = plan ? `${formatShortDay(plan.arrivalDate)} – ${formatShortDay(plan.departureDate)}` : "";
    return `
      <div class="potluck-item-row">
        <div style="display:flex;align-items:center;gap:9px;">
          <span class="hh-mini-badge" style="background:${escapeHtml(h.badgeColor)};">${escapeHtml(h.badge)}</span>
          <div>
            <div class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</div>
            <div class="member-sub">${h.members.length} ppl (${a}A · ${k}K${t ? ` · ${t}T` : ""})${stay ? ` · ${stay}` : ""}</div>
          </div>
        </div>
        <span class="metric-chip accent">~${srv} srv</span>
      </div>
    `;
  }).join("");

  const absentHtml = stats.inactiveHouseholds.length ? `
    <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);">
      <div class="dropdown-label" style="padding-left:0;">Not On-Site / Not Attending</div>
      <div class="muted-text">${stats.inactiveHouseholds.map((h) => escapeHtml(formatFamilyTitle(h.name))).join(", ")}</div>
    </div>
  ` : "";

  document.getElementById("whos-coming-list").innerHTML =
    (attendingHtml || `<p class="muted-text">No households attending on this day.</p>`) + absentHtml;
  document.getElementById("whos-coming-modal").classList.add("open");
}
function closeWhosComingModal() {
  document.getElementById("whos-coming-modal").classList.remove("open");
}

// ===== MEALS & COLLAPSIBLE POTLUCK ACCORDIONS =====
function renderDietBadgesHtml(tags) {
  return tags?.length ? `<span class="diet-badges-inline">${tags.map((t) => `<span class="diet-mini">${escapeHtml(t)}</span>`).join("")}</span>` : "";
}
function renderMealsTab() {
  const ev = getActiveEvent(); if (!ev) return;
  const valid = (ev.mealDays || []).map((d) => d.date);
  if (selectedMealDay !== "all" && !valid.includes(selectedMealDay)) selectedMealDay = "all";
  renderMealsSummaryBanner(ev); renderMealsDayStrip(ev); renderDailyMealCards(ev); renderCommunalPotluckLists(ev);
  attachSwipeHandlers();
}
function renderMealsSummaryBanner(ev) {
  const stats = getAttendanceStats(ev, selectedMealDay);
  const counts = {}; DIETARY_OPTIONS.forEach((d) => (counts[d] = 0));
  stats.members.forEach((m) => (m.dietary || []).forEach((t) => { if (counts[t] !== undefined) counts[t]++; }));
  const dietChips = DIETARY_OPTIONS.filter((t) => counts[t] > 0).map((t) => `<span class="metric-chip">${counts[t]} ${t}</span>`).join("");

  document.getElementById("meals-headcount-summary").innerHTML = `
    <div class="card-head" style="margin-bottom:8px;">
      <h2>Portion Target <span class="muted-text" style="font-weight:600;">· Tap for Who's Coming</span></h2>
      <button type="button" class="tip-btn" data-tip-key="portions" data-tip="<strong>Serving Formula:</strong> Adult = 1.0 · Kid (3–17) = 0.7 · Under 3 = 0.25<br><strong>Dietary:</strong> GF Gluten-Free · DF Dairy-Free · NF Nut-Free · V Vegetarian">?</button>
    </div>
    <div class="chip-row">
      <span class="metric-chip accent">~${stats.adultEquiv} Servings</span>
      <span class="metric-chip">${stats.total} People (${stats.adults}A · ${stats.kids}K · ${stats.toddlers}T)</span>
      ${dietChips}
    </div>
  `;
}
function renderMealsDayStrip(ev) {
  const days = ev.mealDays || [];
  document.getElementById("meals-day-strip").innerHTML = [
    `<button type="button" class="day-pill ${selectedMealDay === "all" ? "active" : ""}" onclick="setMealDayFilter('all')">All (${days.length})</button>`,
    ...days.map((d) => `<button type="button" class="day-pill ${selectedMealDay === d.date ? "active" : ""}" onclick="setMealDayFilter('${d.date}')">${formatShortDay(d.date)}</button>`)
  ].join("");
}
function setMealDayFilter(v) { selectedMealDay = v; renderMealsTab(); }

function renderDailyMealCards(ev) {
  const h = getCurrentHousehold(), myShort = h.shortName, isAdmin = h.role === "Admin";
  const labels = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };
  document.getElementById("meals-daily-list").innerHTML = (ev.mealDays || []).map((day, dayIdx) => {
    if (selectedMealDay !== "all" && day.date !== selectedMealDay) return "";
    const st = getAttendanceStats(ev, day.date);
    const slots = ["breakfast", "lunch", "dinner"].map((k) => {
      const slot = day[k], key = `${dayIdx}-${k}`, editing = openMealEditorKey === key;
      if (slot.mode === "none") return `<div class="meal-slot-row"><div class="meal-slot-top"><div><div class="meal-type-label">${labels[k]}</div><div class="muted-text">${escapeHtml(slot.dish || "On your own")}</div></div><span class="chef-pill">Free</span></div></div>`;
      if (slot.mode === "communal") return `<div class="meal-slot-row"><div class="meal-slot-top"><div><div class="meal-type-label">${labels[k]}</div><div class="meal-dish-title">${escapeHtml(slot.dish || "Potluck")}</div></div><button type="button" class="btn-small" onclick="document.getElementById('potluck-lists-anchor')?.scrollIntoView({behavior:'smooth'})">Potluck</button></div>${slot.note ? `<div class="portion-note-box">${escapeHtml(slot.note)}</div>` : ""}</div>`;
      const isMine = slot.chef === myShort, isOpen = !slot.chef;
      return `
        <div class="meal-slot-row ${isMine ? "mine" : ""}">
          <div class="meal-slot-top">
            <div><div class="meal-type-label">${labels[k]}</div><div class="meal-dish-title">${escapeHtml(slot.dish || (isOpen ? "Open Slot" : "Dish TBD"))}${renderDietBadgesHtml(slot.dietary)}</div></div>
            ${renderChefPillHtml(slot.chef, isMine)}
          </div>
          ${slot.note ? `<div class="portion-note-box">${escapeHtml(slot.note)}</div>` : ""}
          <div class="meal-actions-row">
            ${isOpen ? `<button type="button" class="btn-small primary" onclick="claimSingleMeal(${dayIdx},'${k}')">Claim</button>` : ""}
            ${(isMine || isAdmin || isOpen) ? `<button type="button" class="btn-small" onclick="toggleMealEditor('${key}')">${editing ? "Close" : "Edit"}</button>` : ""}
            ${isMine ? `<button type="button" class="btn-small danger" onclick="releaseSingleMeal(${dayIdx},'${k}')">Release</button>` : ""}
          </div>
          ${editing ? renderMealSlotEditorHtml(dayIdx, k, slot, isAdmin) : ""}
        </div>
      `;
    }).join("");
    return `<div class="card"><div class="card-head"><h2>${formatShortDay(day.date)}</h2><span class="metric-chip" style="cursor:pointer;" onclick="openWhosComingModal(event,'${day.date}')">${st.total} here · ~${st.adultEquiv} srv</span></div>${slots}</div>`;
  }).join("");
}
function renderMealSlotEditorHtml(dayIdx, slotKey, slot, isAdmin) {
  const opts = [`<option value="">-- Open Slot --</option>`, ...households.map((h) => `<option value="${escapeHtml(h.shortName)}" ${slot.chef === h.shortName ? "selected" : ""}>${escapeHtml(h.name)}</option>`)].join("");
  const diets = DIETARY_OPTIONS.map((t) => `<button type="button" class="diet-tag ${(slot.dietary || []).includes(t) ? "active" : ""}" onclick="toggleSingleMealDiet(${dayIdx},'${slotKey}','${t}')">${t}</button>`).join("");
  return `<div class="meal-editor-box"><input type="text" id="edit-dish-${dayIdx}-${slotKey}" value="${escapeHtml(slot.dish || "")}" placeholder="Dish name..." />${isAdmin ? `<select id="edit-chef-${dayIdx}-${slotKey}">${opts}</select>` : ""}<div class="dietary-row">${diets}</div><textarea id="edit-note-${dayIdx}-${slotKey}" rows="2" placeholder="Portion note...">${escapeHtml(slot.note || "")}</textarea><button type="button" class="btn-small primary" onclick="saveSingleMealEdits(${dayIdx},'${slotKey}')">Save</button></div>`;
}
function claimSingleMeal(i, k) { getActiveEvent().mealDays[i][k].chef = getCurrentHousehold().shortName; openMealEditorKey = `${i}-${k}`; saveEventsData(); renderActiveEvent(); }
function releaseSingleMeal(i, k) { getActiveEvent().mealDays[i][k].chef = ""; if (openMealEditorKey === `${i}-${k}`) openMealEditorKey = null; saveEventsData(); renderActiveEvent(); }
function toggleMealEditor(k) { openMealEditorKey = openMealEditorKey === k ? null : k; renderMealsTab(); }
function toggleSingleMealDiet(i, k, t) {
  const s = getActiveEvent().mealDays[i][k];
  const d = document.getElementById(`edit-dish-${i}-${k}`), n = document.getElementById(`edit-note-${i}-${k}`);
  if (d) s.dish = d.value; if (n) s.note = n.value;
  s.dietary = (s.dietary || []).includes(t) ? s.dietary.filter((x) => x !== t) : [...(s.dietary || []), t];
  saveEventsData(); renderMealsTab();
}
function saveSingleMealEdits(i, k) {
  const s = getActiveEvent().mealDays[i][k], h = getCurrentHousehold();
  s.dish = document.getElementById(`edit-dish-${i}-${k}`)?.value.trim() || "";
  s.note = document.getElementById(`edit-note-${i}-${k}`)?.value.trim() || "";
  const ch = document.getElementById(`edit-chef-${i}-${k}`);
  if (ch) s.chef = ch.value; else if (!s.chef) s.chef = h.shortName;
  openMealEditorKey = null; saveEventsData(); renderActiveEvent();
}

function renderCommunalPotluckLists(ev) {
  document.getElementById("potluck-filter-pills").innerHTML = [
    { key: "all", label: "All" }, { key: "open", label: "Open" }, { key: "mine", label: "Mine" }
  ].map((f) => `<button type="button" class="day-pill ${potluckFilter === f.key ? "active" : ""}" style="padding:4px 10px;" onclick="potluckFilter='${f.key}';renderMealsTab();">${f.label}</button>`).join("");

  const lists = ev.communalLists || [], myShort = getCurrentHousehold().shortName, isAdmin = getCurrentHousehold().role === "Admin";
  document.getElementById("meals-communal-lists").innerHTML = lists.map((list, lIdx) => {
    const isOpenAcc = Boolean(openPotluckAccordions[list.id]);
    const claimed = list.items.filter((i) => i.claimedBy).length, pct = list.items.length ? Math.round((claimed / list.items.length) * 100) : 0;
    const draftTags = newPotluckItemDietary[list.id] || [];

    const rows = list.items.map((item, iIdx) => {
      const openSlot = !item.claimedBy, mine = item.claimedBy === myShort;
      if (potluckFilter === "open" && !openSlot) return "";
      if (potluckFilter === "mine" && !mine) return "";
      const claimControls = openSlot
        ? `<button type="button" class="btn-small primary" onclick="claimPotluckItem(${lIdx},${iIdx})">Claim</button>`
        : mine
          ? `${renderChefPillHtml(item.claimedBy, true)}<button type="button" class="btn-small danger" onclick="releasePotluckItem(${lIdx},${iIdx})">Release</button>`
          : `${renderChefPillHtml(item.claimedBy, false)}${isAdmin ? `<button type="button" class="btn-small" onclick="releasePotluckItem(${lIdx},${iIdx})">Unclaim</button>` : ""}`;

      return `
        <div class="swipe-wrap">
          <div class="swipe-bg">Delete</div>
          <div class="swipe-fg" data-swipe-kind="potluck" data-list-idx="${lIdx}" data-item-idx="${iIdx}">
            <div class="potluck-item-row">
              <div style="flex:1;min-width:0;"><div class="potluck-item-name">${escapeHtml(item.name)}${renderDietBadgesHtml(item.dietary)}</div></div>
              <div style="display:flex;align-items:center;gap:4px;">
                ${claimControls}
                ${(isAdmin || openSlot || mine) ? `<button type="button" class="btn-small icon-only" title="Remove item" onclick="deletePotluckItem(${lIdx},${iIdx})">${ICONS.close}</button>` : ""}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card accordion-card ${isOpenAcc ? "open" : ""}">
        <button type="button" class="accordion-head" onclick="togglePotluckAccordion('${list.id}')">
          <h2>${escapeHtml(cleanTitleText(list.title))}</h2>
          <span class="accordion-right"><span class="metric-chip">${claimed}/${list.items.length}</span>${ICONS.chevron}</span>
        </button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div class="accordion-body">
          <div>${rows || `<p class="muted-text" style="padding:6px 0;">No items in filter.</p>`}</div>
          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input type="text" id="new-item-name-${lIdx}" data-enter-action="addPotluckItem(${lIdx},true)" placeholder="Add item & press Enter..." />
              <button type="button" class="btn-small primary" onclick="addPotluckItem(${lIdx},true)">Claim</button>
              <button type="button" class="btn-small" onclick="addPotluckItem(${lIdx},false)">Open</button>
            </div>
            <div class="dietary-row">${DIETARY_OPTIONS.map((t) => `<button type="button" class="diet-tag ${draftTags.includes(t) ? "active" : ""}" onclick="toggleDraftPotluckDiet('${list.id}','${t}',${lIdx})">${t}</button>`).join("")}</div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}
function togglePotluckAccordion(id) { openPotluckAccordions[id] = !openPotluckAccordions[id]; renderMealsTab(); }
function claimPotluckItem(l, i) { getActiveEvent().communalLists[l].items[i].claimedBy = getCurrentHousehold().shortName; saveEventsData(); renderActiveEvent(); }
function releasePotluckItem(l, i) { getActiveEvent().communalLists[l].items[i].claimedBy = ""; saveEventsData(); renderActiveEvent(); }
function deletePotluckItem(lIdx, iIdx) {
  const list = getActiveEvent().communalLists?.[lIdx];
  if (!list || !list.items[iIdx]) return;
  const removed = JSON.parse(JSON.stringify(list.items[iIdx]));
  list.items.splice(iIdx, 1);
  saveEventsData();
  renderActiveEvent();
  showUndoToast(removed.name, () => {
    const target = getActiveEvent().communalLists?.[lIdx];
    if (!target) return;
    target.items.splice(Math.min(iIdx, target.items.length), 0, removed);
    saveEventsData();
    renderActiveEvent();
  });
}
function toggleDraftPotluckDiet(id, t, lIdx) {
  const inp = document.getElementById(`new-item-name-${lIdx}`), val = inp?.value || "";
  const cur = newPotluckItemDietary[id] || [];
  newPotluckItemDietary[id] = cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t];
  renderMealsTab();
  const r = document.getElementById(`new-item-name-${lIdx}`); if (r) { r.value = val; r.focus(); }
}
function addPotluckItem(lIdx, claimNow) {
  const list = getActiveEvent().communalLists?.[lIdx], inp = document.getElementById(`new-item-name-${lIdx}`);
  const name = inp?.value.trim(); if (!list || !name) return;
  list.items.push({ id: "pi_" + Date.now(), name, claimedBy: claimNow ? getCurrentHousehold().shortName : "", dietary: [...(newPotluckItemDietary[list.id] || [])] });
  newPotluckItemDietary[list.id] = []; saveEventsData(); renderActiveEvent();
  document.getElementById(`new-item-name-${lIdx}`)?.focus();
}

// ===== ITINERARY (Schedule -> Ideas -> Travel -> Rooms) =====
function setItinerarySubview(v) { itinerarySubview = v; renderItineraryTab(); }
function renderItineraryTab() {
  const ev = getActiveEvent(); if (!ev) return;
  const keys = ["schedule", "ideas", "travel", "rooms"];
  document.querySelectorAll("#itinerary-subnav .subnav-btn").forEach((b, i) => b.classList.toggle("active", keys[i] === itinerarySubview));
  keys.forEach((k) => document.getElementById(`itin-panel-${k}`)?.classList.toggle("active", k === itinerarySubview));

  renderItinerarySchedule(ev);
  renderIdeasBoard(ev);
  renderArrivalsSection(ev);
  renderRoomsSection(ev);
  attachSwipeHandlers();
}
function renderItinerarySchedule(ev) {
  const days = ev.itineraryDays || [], isAdmin = getCurrentHousehold().role === "Admin";
  document.getElementById("itin-day-strip").innerHTML = [
    `<button type="button" class="day-pill ${selectedItineraryDay === "all" ? "active" : ""}" onclick="selectedItineraryDay='all';renderItineraryTab();">All (${days.length})</button>`,
    ...days.map((d) => `<button type="button" class="day-pill ${selectedItineraryDay === d.date ? "active" : ""}" onclick="selectedItineraryDay='${d.date}';renderItineraryTab();">${formatShortDay(d.date)}</button>`)
  ].join("");

  document.getElementById("itin-schedule-list").innerHTML = days.map((day, dIdx) => {
    if (selectedItineraryDay !== "all" && day.date !== selectedItineraryDay) return "";
    const st = getAttendanceStats(ev, day.date), adding = openAddActivityDay === day.date;
    const rows = (day.items || []).map((act, aIdx) => {
      const editKey = `${dIdx}-${aIdx}`;
      const rowKey = act.id || editKey;
      const isEditing = openEditActivityKey === editKey;
      const mapChip = act.address
        ? `<a class="map-link-chip" href="https://maps.google.com/?q=${encodeURIComponent(act.address)}" target="_blank" rel="noopener">${ICONS.mapPin} ${escapeHtml(act.address)}</a>`
        : "";

      return `
        <div class="swipe-wrap" id="act-row-${escapeHtml(rowKey)}">
          <div class="swipe-bg">Delete</div>
          <div class="swipe-fg" data-swipe-kind="activity" data-day-idx="${dIdx}" data-act-idx="${aIdx}">
            <div class="activity-row">
              ${act.time ? `<span class="activity-time">${escapeHtml(act.time)}</span>` : ""}
              <div class="activity-body">
                <div class="activity-title">
                  ${escapeHtml(cleanTitleText(act.title))}
                  ${act.important ? `<span class="important-flag-pill">Important</span>` : ""}
                </div>
                ${act.note ? `<div class="activity-note">${escapeHtml(act.note)}</div>` : ""}
                ${mapChip}
              </div>
              ${isAdmin ? `
                <div style="display:flex;gap:4px;">
                  <button type="button" class="btn-small icon-only" title="Edit activity" onclick="openEditActivityKey=openEditActivityKey==='${editKey}'?null:'${editKey}';renderItineraryTab();">${ICONS.edit}</button>
                  <button type="button" class="btn-small icon-only" title="Delete activity" onclick="deleteItineraryActivity(${dIdx},${aIdx})">${ICONS.close}</button>
                </div>
              ` : ""}
            </div>
            ${isEditing ? `
              <div class="inline-add-box" style="margin-bottom:10px;">
                <div class="inline-add-row">
                  <input type="text" id="edit-act-time-${editKey}" value="${escapeHtml(act.time || "")}" placeholder="Time" style="max-width:110px;" />
                  <input type="text" id="edit-act-title-${editKey}" value="${escapeHtml(act.title || "")}" placeholder="Activity..." />
                </div>
                <input type="text" id="edit-act-note-${editKey}" value="${escapeHtml(act.note || "")}" placeholder="Optional note..." />
                <input type="text" id="edit-act-addr-${editKey}" value="${escapeHtml(act.address || "")}" placeholder="Map address or place (optional)..." />
                <label class="check-label-wrap" style="align-items:center;">
                  <input type="checkbox" id="edit-act-imp-${editKey}" ${act.important ? "checked" : ""} />
                  <span style="font-size:12px;font-weight:700;">Mark as Important (show on Home page)</span>
                </label>
                <div class="meal-actions-row">
                  <button type="button" class="btn-small primary" onclick="saveEditedActivity(${dIdx},${aIdx})">Save</button>
                  <button type="button" class="btn-small" onclick="openEditActivityKey=null;renderItineraryTab();">Cancel</button>
                </div>
              </div>
            ` : ""}
          </div>
        </div>
      `;
    }).join("");

    const addBox = isAdmin ? (adding ? `
      <div class="inline-add-box">
        <div class="inline-add-row"><input type="text" id="new-act-time-${dIdx}" placeholder="Time" style="max-width:110px;" /><input type="text" id="new-act-title-${dIdx}" data-enter-action="addItineraryActivity(${dIdx})" placeholder="Activity..." /></div>
        <input type="text" id="new-act-note-${dIdx}" placeholder="Optional note..." />
        <input type="text" id="new-act-addr-${dIdx}" placeholder="Map address or place (optional)..." />
        <label class="check-label-wrap" style="align-items:center;">
          <input type="checkbox" id="new-act-imp-${dIdx}" />
          <span style="font-size:12px;font-weight:700;">Mark as Important (show on Home page)</span>
        </label>
        <div class="meal-actions-row"><button type="button" class="btn-small primary" onclick="addItineraryActivity(${dIdx})">Save</button><button type="button" class="btn-small" onclick="openAddActivityDay=null;renderItineraryTab();">Cancel</button></div>
      </div>
    ` : `<button type="button" class="add-member-toggle" onclick="openAddActivityDay='${day.date}';renderItineraryTab();">Add Activity</button>`) : "";

    return `<div class="card"><div class="card-head"><h2>${formatShortDay(day.date)}</h2><span class="metric-chip">${st.total} on-site</span></div>${rows || `<p class="muted-text">Open schedule</p>`}${addBox}</div>`;
  }).join("");
}
function addItineraryActivity(dIdx) {
  const day = getActiveEvent().itineraryDays?.[dIdx], title = document.getElementById(`new-act-title-${dIdx}`)?.value.trim();
  if (!day || !title) return;
  day.items.push({
    id: "it-" + Date.now(),
    time: document.getElementById(`new-act-time-${dIdx}`)?.value.trim() || "",
    title,
    note: document.getElementById(`new-act-note-${dIdx}`)?.value.trim() || "",
    address: document.getElementById(`new-act-addr-${dIdx}`)?.value.trim() || "",
    important: Boolean(document.getElementById(`new-act-imp-${dIdx}`)?.checked)
  });
  saveEventsData(); renderActiveEvent();
  document.getElementById(`new-act-title-${dIdx}`)?.focus();
}
function saveEditedActivity(dIdx, aIdx) {
  const editKey = `${dIdx}-${aIdx}`;
  const act = getActiveEvent().itineraryDays?.[dIdx]?.items?.[aIdx];
  const title = document.getElementById(`edit-act-title-${editKey}`)?.value.trim();
  if (!act || !title) return;
  act.time = document.getElementById(`edit-act-time-${editKey}`)?.value.trim() || "";
  act.title = title;
  act.note = document.getElementById(`edit-act-note-${editKey}`)?.value.trim() || "";
  act.address = document.getElementById(`edit-act-addr-${editKey}`)?.value.trim() || "";
  act.important = Boolean(document.getElementById(`edit-act-imp-${editKey}`)?.checked);
  openEditActivityKey = null;
  saveEventsData();
  renderActiveEvent();
}
function deleteItineraryActivity(dIdx, aIdx) {
  const items = getActiveEvent().itineraryDays?.[dIdx]?.items;
  if (!items || !items[aIdx]) return;
  const removed = JSON.parse(JSON.stringify(items[aIdx]));
  items.splice(aIdx, 1);
  saveEventsData();
  renderActiveEvent();
  showUndoToast(cleanTitleText(removed.title), () => {
    const target = getActiveEvent().itineraryDays?.[dIdx]?.items;
    if (!target) return;
    target.splice(Math.min(aIdx, target.length), 0, removed);
    saveEventsData();
    renderActiveEvent();
  });
}

function renderIdeasBoard(ev) {
  const my = getCurrentHousehold(), myShort = my.shortName, isAdmin = my.role === "Admin";
  const ideas = [...(ev.ideasBoard || [])].sort((a, b) => ((b.votes?.length || 0) - (b.downvotes?.length || 0)) - ((a.votes?.length || 0) - (a.downvotes?.length || 0)));
  const dayOpts = (ev.itineraryDays || []).map((d) => `<option value="${d.date}">${formatShortDay(d.date)}</option>`).join("");

  document.getElementById("itin-ideas-list").innerHTML = ideas.length ? ideas.map((idea) => {
    const up = idea.votes || [], down = idea.downvotes || [], score = up.length - down.length;
    const vUp = up.includes(myShort), vDown = down.includes(myShort), sched = openScheduleIdeaId === idea.id;
    return `
      <div class="swipe-wrap">
        <div class="swipe-bg">Delete</div>
        <div class="swipe-fg" data-swipe-kind="idea" data-id="${idea.id}">
          <div class="idea-row">
            <div class="idea-top">
              <div><div class="idea-text">${escapeHtml(cleanTitleText(idea.text))}</div><div class="idea-meta">by ${escapeHtml(idea.addedBy)}</div></div>
              <div style="display:flex;align-items:center;gap:4px;">
                <button type="button" class="vote-btn ${vUp ? "voted-up" : ""}" onclick="voteIdea('${idea.id}','up')">${ICONS.up}<span>${up.length}</span></button>
                <button type="button" class="vote-btn ${vDown ? "voted-down" : ""}" onclick="voteIdea('${idea.id}','down')">${ICONS.down}<span>${down.length}</span></button>
                <span class="score-pill">${score >= 0 ? `+${score}` : score}</span>
              </div>
            </div>
            ${isAdmin ? `<div class="meal-actions-row"><button type="button" class="btn-small" onclick="openScheduleIdeaId=openScheduleIdeaId==='${idea.id}'?null:'${idea.id}';renderItineraryTab();">${sched ? "Close" : "Schedule"}</button><button type="button" class="btn-small icon-only danger" onclick="deleteIdea('${idea.id}')">${ICONS.close}</button></div>` : ""}
            ${sched ? `<div class="inline-add-box"><div class="inline-add-row"><select id="sched-idea-date-${idea.id}">${dayOpts}</select><input type="text" id="sched-idea-time-${idea.id}" placeholder="Time" /></div><button type="button" class="btn-small primary" onclick="promoteIdeaToSchedule('${idea.id}')">Add to Schedule</button></div>` : ""}
          </div>
        </div>
      </div>
    `;
  }).join("") : `<p class="muted-text">No ideas posted yet.</p>`;
}
function addIdeaToBoard() {
  const inp = document.getElementById("new-idea-input"), text = inp?.value.trim(); if (!text) return;
  const myShort = getCurrentHousehold().shortName;
  getActiveEvent().ideasBoard.push({ id: "idea-" + Date.now(), text, addedBy: myShort, votes: [myShort], downvotes: [] });
  inp.value = ""; saveEventsData(); renderItineraryTab(); inp.focus();
}
function voteIdea(id, dir) {
  const idea = (getActiveEvent().ideasBoard || []).find((i) => i.id === id); if (!idea) return;
  const myShort = getCurrentHousehold().shortName;
  idea.votes = idea.votes || []; idea.downvotes = idea.downvotes || [];
  if (dir === "up") {
    idea.downvotes = idea.downvotes.filter((x) => x !== myShort);
    idea.votes = idea.votes.includes(myShort) ? idea.votes.filter((x) => x !== myShort) : [...idea.votes, myShort];
  } else {
    idea.votes = idea.votes.filter((x) => x !== myShort);
    idea.downvotes = idea.downvotes.includes(myShort) ? idea.downvotes.filter((x) => x !== myShort) : [...idea.downvotes, myShort];
  }
  saveEventsData(); renderItineraryTab();
}
function promoteIdeaToSchedule(id) {
  const ev = getActiveEvent(), idea = ev.ideasBoard.find((i) => i.id === id); if (!idea) return;
  const dateVal = document.getElementById(`sched-idea-date-${id}`).value;
  const day = ev.itineraryDays.find((d) => d.date === dateVal); if (!day) return;
  day.items.push({ id: "it-" + Date.now(), time: document.getElementById(`sched-idea-time-${id}`).value.trim(), title: cleanTitleText(idea.text), note: `Idea from ${idea.addedBy}` });
  openScheduleIdeaId = null; itinerarySubview = "schedule"; selectedItineraryDay = dateVal; saveEventsData(); renderItineraryTab();
}
function deleteIdea(id) {
  const ev = getActiveEvent();
  const idx = (ev.ideasBoard || []).findIndex((i) => i.id === id);
  if (idx === -1) return;
  const removed = JSON.parse(JSON.stringify(ev.ideasBoard[idx]));
  ev.ideasBoard.splice(idx, 1);
  saveEventsData(); renderItineraryTab();
  showUndoToast(cleanTitleText(removed.text), () => {
    const cur = getActiveEvent();
    cur.ideasBoard.splice(Math.min(idx, cur.ideasBoard.length), 0, removed);
    saveEventsData(); renderItineraryTab();
  });
}

function renderArrivalsSection(ev) {
  const my = getCurrentHousehold(), isAdmin = my.role === "Admin", dates = buildDateList(ev.startDate, ev.endDate);
  document.getElementById("itin-arrivals-list").innerHTML = households.map((h) => {
    const p = ev.travelPlans?.[h.id] || { attending: true, arrivalDate: ev.startDate, departureDate: ev.endDate, arrivalNote: "", departureNote: "" };
    const mine = h.id === my.id, editing = openTravelEditorHouseholdId === h.id;
    const opts = (sel) => dates.map((d) => `<option value="${d}" ${d === sel ? "selected" : ""}>${formatShortDay(d)}</option>`).join("");
    return `
      <div class="travel-card ${mine ? "mine" : ""}">
        <div class="meal-slot-top">
          <div><div class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</div><div class="member-sub">${p.attending === false ? "Not attending" : `${formatShortDay(p.arrivalDate)} – ${formatShortDay(p.departureDate)}`}</div></div>
          ${(mine || isAdmin) && !editing ? `<button type="button" class="btn-small icon-only" onclick="openTravelEditorHouseholdId='${h.id}';renderItineraryTab();">${ICONS.edit}</button>` : ""}
        </div>
        ${editing ? `
          <div class="meal-editor-box">
            <select id="travel-attending-${h.id}"><option value="yes" ${p.attending !== false ? "selected" : ""}>Attending</option><option value="no" ${p.attending === false ? "selected" : ""}>Not Attending</option></select>
            <div class="travel-edit-grid">
              <select id="travel-arr-date-${h.id}" onchange="syncDepartureToArrival('${h.id}')">${opts(p.arrivalDate)}</select>
              <select id="travel-dep-date-${h.id}">${opts(p.departureDate)}</select>
            </div>
            <div class="meal-actions-row"><button type="button" class="btn-small primary" onclick="saveHouseholdTravel('${h.id}')">Save</button><button type="button" class="btn-small" onclick="openTravelEditorHouseholdId=null;renderItineraryTab();">Cancel</button></div>
          </div>` : ""}
      </div>
    `;
  }).join("");
}
function syncDepartureToArrival(hId) {
  const ev = getActiveEvent(), arr = document.getElementById(`travel-arr-date-${hId}`)?.value, depEl = document.getElementById(`travel-dep-date-${hId}`);
  if (!arr || !depEl) return;
  const next = addDaysStr(arr, 1);
  depEl.value = next <= ev.endDate ? next : arr;
}
function saveHouseholdTravel(hId) {
  const ev = getActiveEvent(), attending = document.getElementById(`travel-attending-${hId}`).value === "yes";
  const arrivalDate = document.getElementById(`travel-arr-date-${hId}`).value, departureDate = document.getElementById(`travel-dep-date-${hId}`).value;
  if (attending && departureDate < arrivalDate) { alert("Departure must be on or after arrival."); return; }
  ev.travelPlans[hId] = { ...(ev.travelPlans[hId] || {}), attending, arrivalDate, departureDate };
  openTravelEditorHouseholdId = null; saveEventsData(); renderActiveEvent();
}

function renderRoomsSection(ev) {
  const isAdmin = getCurrentHousehold().role === "Admin";
  document.getElementById("itin-room-overview").textContent = ev.roomNotes || "No overview notes.";
  document.getElementById("itin-room-overview-editor").innerHTML = isAdmin ? `<div class="room-input-row"><input type="text" id="general-room-notes-input" value="${escapeHtml(ev.roomNotes || "")}" /><button type="button" class="btn-small primary" onclick="getActiveEvent().roomNotes=document.getElementById('general-room-notes-input').value.trim();saveEventsData();renderActiveEvent();">Save</button></div>` : "";
  document.getElementById("itin-rooms-list").innerHTML = households.map((h) => `
    <div class="room-row">
      <div class="meal-slot-top" style="margin-bottom:4px;"><span class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</span><span class="muted-text">${h.members.length}</span></div>
      ${isAdmin ? `<div class="room-input-row"><input type="text" id="room-assign-${h.id}" value="${escapeHtml(ev.roomAssignments?.[h.id] || "TBD")}" /><button type="button" class="btn-small" onclick="getActiveEvent().roomAssignments['${h.id}']=document.getElementById('room-assign-${h.id}').value.trim()||'TBD';saveEventsData();renderActiveEvent();">Save</button></div>` : `<div class="muted-text">${escapeHtml(ev.roomAssignments?.[h.id] || "TBD")}</div>`}
    </div>
  `).join("");
}

// ===== LISTS (ENTER-TO-ADD + SWIPE-TO-DELETE) =====
function setListsSubview(v) { listsSubview = v; renderListsTab(); }
function renderListsTab() {
  const ev = getActiveEvent(); if (!ev) return;
  const keys = ["grocery", "packing"];
  document.querySelectorAll("#lists-subnav .subnav-btn").forEach((b, i) => b.classList.toggle("active", keys[i] === listsSubview));
  keys.forEach((k) => document.getElementById(`lists-panel-${k}`)?.classList.toggle("active", k === listsSubview));
  renderSmartGrocerySection(ev); renderPackingAndGearSection(ev); attachSwipeHandlers();
}
function collectClaimedFoodItems(ev, short) {
  const out = [];
  (ev.mealDays || []).forEach((d) => ["breakfast", "lunch", "dinner"].forEach((k) => {
    if (d[k]?.mode === "single" && d[k].chef === short) out.push({ key: `meal_${d.date}_${k}`, title: d[k].dish || `${k} (TBD)`, subtitle: `${formatShortDay(d.date)} ${k}` });
  }));
  (ev.communalLists || []).forEach((l) => (l.items || []).forEach((i) => { if (i.claimedBy === short) out.push({ key: `potluck_${l.id}_${i.id}`, title: i.name, subtitle: cleanTitleText(l.title) }); }));
  return out;
}
function renderSmartGrocerySection(ev) {
  const h = getCurrentHousehold(), hLists = getHouseholdListState(ev, h.id), claimed = collectClaimedFoodItems(ev, h.shortName);
  document.getElementById("grocery-claimed-heading").textContent = `${h.badge} · ${h.shortName} Menu Items`;
  let total = 0, done = 0;

  document.getElementById("grocery-claimed-list").innerHTML = claimed.length ? claimed.map((dish) => {
    const topChk = Boolean(hLists.checkedAutoKeys[dish.key]), ings = hLists.dishIngredients[dish.key] || [], adding = openIngredientDishKey === dish.key;
    total += 1 + ings.length; if (topChk) done++; done += ings.filter((x) => x.checked).length;
    return `
      <div class="check-row" style="flex-direction:column;align-items:stretch;border-top:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <label class="check-label-wrap"><input type="checkbox" ${topChk ? "checked" : ""} onchange="getHouseholdListState(getActiveEvent(),'${h.id}').checkedAutoKeys['${dish.key}']=!${topChk};saveEventsData();renderListsTab();" /><div><div class="check-title ${topChk ? "done" : ""}">${escapeHtml(dish.title)}</div><div class="check-meta">${escapeHtml(dish.subtitle)}</div></div></label>
          <button type="button" class="btn-small" onclick="openIngredientDishKey=openIngredientDishKey==='${dish.key}'?null:'${dish.key}';renderListsTab();">${adding ? "Done" : "Ingredients"}</button>
        </div>
        ${ings.length ? `<div class="ingredients-nest">${ings.map((ing) => `
          <div class="swipe-wrap">
            <div class="swipe-bg">Delete</div>
            <div class="swipe-fg" data-swipe-kind="ingredient" data-dish-key="${dish.key}" data-id="${ing.id}">
              <div class="ingredient-item">
                <label class="check-label-wrap"><input type="checkbox" ${ing.checked ? "checked" : ""} onchange="toggleIng('${dish.key}','${ing.id}')" /><span class="check-title ${ing.checked ? "done" : ""}" style="font-size:13px;">${escapeHtml(ing.text)}</span></label>
                <button type="button" class="btn-small icon-only" onclick="delIng('${dish.key}','${ing.id}')">${ICONS.close}</button>
              </div>
            </div>
          </div>
        `).join("")}</div>` : ""}
        ${adding ? `<div class="inline-add-box" style="margin-left:24px;"><div class="inline-add-row"><input type="text" id="ing-input-${dish.key}" data-enter-action="addIng('${dish.key}')" placeholder="Ingredient & press Enter..." /><button type="button" class="btn-small primary" onclick="addIng('${dish.key}')">Add</button></div></div>` : ""}
      </div>
    `;
  }).join("") : `<p class="muted-text">No claimed dishes yet.</p>`;

  const custom = hLists.customGroceries || [];
  total += custom.length; done += custom.filter((g) => g.checked).length;
  document.getElementById("grocery-custom-list").innerHTML = custom.length ? custom.map((item) => `
    <div class="swipe-wrap"><div class="swipe-bg">Delete</div><div class="swipe-fg" data-swipe-kind="grocery" data-id="${item.id}">
      <div class="check-row"><label class="check-label-wrap"><input type="checkbox" ${item.checked ? "checked" : ""} onchange="toggleCustomGroceryItem('${item.id}')" /><span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span></label><button type="button" class="btn-small icon-only" onclick="deleteCustomGroceryItem('${item.id}')">${ICONS.close}</button></div>
    </div></div>
  `).join("") : `<p class="muted-text">None added.</p>`;

  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("grocery-progress-banner").innerHTML = `<div class="card-head" style="margin-bottom:2px;"><h2>Cart Progress</h2><span class="metric-chip accent">${done}/${total} (${pct}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>`;
}
function addIng(key) { const inp = document.getElementById(`ing-input-${key}`), text = inp?.value.trim(); if (!text) return; const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); (hLists.dishIngredients[key] = hLists.dishIngredients[key] || []).push({ id: "ing_" + Date.now(), text, checked: false }); saveEventsData(); renderListsTab(); document.getElementById(`ing-input-${key}`)?.focus(); }
function toggleIng(key, id) { const list = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).dishIngredients[key] || []; const it = list.find((x) => x.id === id); if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); } }
function delIng(key, id) {
  const hId = getCurrentHousehold().id, hLists = getHouseholdListState(getActiveEvent(), hId);
  const arr = hLists.dishIngredients[key] || [], idx = arr.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const removed = JSON.parse(JSON.stringify(arr[idx]));
  arr.splice(idx, 1); saveEventsData(); renderListsTab();
  showUndoToast(removed.text, () => {
    const target = getHouseholdListState(getActiveEvent(), hId).dishIngredients[key] || [];
    target.splice(Math.min(idx, target.length), 0, removed);
    saveEventsData(); renderListsTab();
  });
}
function addCustomGroceryItem() { const inp = document.getElementById("new-custom-grocery-input"), text = inp?.value.trim(); if (!text) return; getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).customGroceries.push({ id: "cg_" + Date.now(), text, checked: false }); inp.value = ""; saveEventsData(); renderListsTab(); document.getElementById("new-custom-grocery-input")?.focus(); }
function toggleCustomGroceryItem(id) { const it = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).customGroceries.find((x) => x.id === id); if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); } }
function deleteCustomGroceryItem(id) {
  const hId = getCurrentHousehold().id, hLists = getHouseholdListState(getActiveEvent(), hId);
  const idx = hLists.customGroceries.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const removed = JSON.parse(JSON.stringify(hLists.customGroceries[idx]));
  hLists.customGroceries.splice(idx, 1); saveEventsData(); renderListsTab();
  showUndoToast(removed.text, () => {
    const target = getHouseholdListState(getActiveEvent(), hId).customGroceries;
    target.splice(Math.min(idx, target.length), 0, removed);
    saveEventsData(); renderListsTab();
  });
}
function clearCheckedCustomGroceries() { const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); hLists.customGroceries = hLists.customGroceries.filter((x) => !x.checked); saveEventsData(); renderListsTab(); }

function collectClaimedGearItems(ev, short) {
  const out = [];
  (ev.packingCategories || []).forEach((cat, cIdx) => {
    (cat.items || []).forEach((item, iIdx) => {
      if (item.claimedBy === short) {
        out.push({
          key: `gear_${cat.id}_${item.id}`,
          cIdx,
          iIdx,
          title: item.name,
          subtitle: cleanTitleText(cat.title),
          packed: Boolean(item.packed)
        });
      }
    });
  });
  return out;
}

function renderPackingAndGearSection(ev) {
  const h = getCurrentHousehold(), myShort = h.shortName, isAdmin = h.role === "Admin", hLists = getHouseholdListState(ev, h.id);
  if (!hLists.gearSubItems) hLists.gearSubItems = {};

  document.getElementById("packing-filter-pills").innerHTML = [
    { key: "all", label: "All" }, { key: "open", label: "Open" }, { key: "mine", label: "Mine" }
  ].map((f) => `<button type="button" class="day-pill ${packingFilter === f.key ? "active" : ""}" style="padding:4px 10px;" onclick="packingFilter='${f.key}';renderListsTab();">${f.label}</button>`).join("");

  // 1. Shared Event Gear Sign-Ups (matches Potluck Sign-Ups)
  document.getElementById("shared-packing-categories").innerHTML = (ev.packingCategories || []).map((cat, cIdx) => {
    const isOpenAcc = Boolean(openGearAccordions[cat.id]);
    const items = cat.items || [];
    const claimed = items.filter((i) => i.claimedBy).length;
    const pct = items.length ? Math.round((claimed / items.length) * 100) : 0;

    const rows = items.map((item, iIdx) => {
      const openSlot = !item.claimedBy, mine = item.claimedBy === myShort;
      if (packingFilter === "open" && !openSlot) return "";
      if (packingFilter === "mine" && !mine) return "";

      const packedBadge = item.packed ? `<span class="packed-pill" style="margin-left:6px;">Packed</span>` : "";
      const claimControls = openSlot
        ? `<button type="button" class="btn-small primary" onclick="claimGearItem(${cIdx},${iIdx})">Claim</button>`
        : mine
          ? `${renderChefPillHtml(item.claimedBy, true)}<button type="button" class="btn-small danger" onclick="releaseGearItem(${cIdx},${iIdx})">Release</button>`
          : `${renderChefPillHtml(item.claimedBy, false)}${isAdmin ? `<button type="button" class="btn-small" onclick="releaseGearItem(${cIdx},${iIdx})">Unclaim</button>` : ""}`;

      return `
        <div class="swipe-wrap">
          <div class="swipe-bg">Delete</div>
          <div class="swipe-fg" data-swipe-kind="gear" data-cat-idx="${cIdx}" data-item-idx="${iIdx}">
            <div class="potluck-item-row">
              <div style="flex:1;min-width:0;"><div class="potluck-item-name">${escapeHtml(item.name)}${packedBadge}</div></div>
              <div style="display:flex;align-items:center;gap:4px;">
                ${claimControls}
                ${(isAdmin || openSlot || mine) ? `<button type="button" class="btn-small icon-only" title="Remove item" onclick="deleteGearItem(${cIdx},${iIdx})">${ICONS.close}</button>` : ""}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card accordion-card ${isOpenAcc ? "open" : ""}">
        <button type="button" class="accordion-head" onclick="toggleGearAccordion('${cat.id}')">
          <h2>${escapeHtml(cleanTitleText(cat.title))}</h2>
          <span class="accordion-right"><span class="metric-chip">${claimed}/${items.length}</span>${ICONS.chevron}</span>
        </button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div class="accordion-body">
          <div>${rows || `<p class="muted-text" style="padding:6px 0;">No items in filter.</p>`}</div>
          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input type="text" id="new-gear-input-${cIdx}" data-enter-action="addGearItem(${cIdx},true)" placeholder="Add gear & press Enter..." />
              <button type="button" class="btn-small primary" onclick="addGearItem(${cIdx},true)">Claim</button>
              <button type="button" class="btn-small" onclick="addGearItem(${cIdx},false)">Open</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // 2. Auto-Pulled Claimed Gear Checklist (matches Menu Items in Groceries)
  const claimedGear = collectClaimedGearItems(ev, myShort);
  document.getElementById("packing-claimed-heading").textContent = `${h.badge} · ${h.shortName} Claimed Gear`;
  let total = 0, done = 0;

  document.getElementById("packing-claimed-list").innerHTML = claimedGear.length ? claimedGear.map((g) => {
    const subs = hLists.gearSubItems[g.key] || [];
    const adding = openGearSubItemKey === g.key;
    total += 1 + subs.length;
    if (g.packed) done++;
    done += subs.filter((s) => s.checked).length;

    return `
      <div class="check-row" style="flex-direction:column;align-items:stretch;border-top:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <label class="check-label-wrap">
            <input type="checkbox" ${g.packed ? "checked" : ""} onchange="toggleGearPacked(${g.cIdx},${g.iIdx})" />
            <div>
              <div class="check-title ${g.packed ? "done" : ""}">${escapeHtml(g.title)}</div>
              <div class="check-meta">${escapeHtml(g.subtitle)}</div>
            </div>
          </label>
          <button type="button" class="btn-small" onclick="openGearSubItemKey=openGearSubItemKey==='${g.key}'?null:'${g.key}';renderListsTab();">${adding ? "Done" : "Sub-items"}</button>
        </div>
        ${subs.length ? `<div class="ingredients-nest">${subs.map((sub) => `
          <div class="swipe-wrap">
            <div class="swipe-bg">Delete</div>
            <div class="swipe-fg" data-swipe-kind="gearsub" data-gear-key="${g.key}" data-id="${sub.id}">
              <div class="ingredient-item">
                <label class="check-label-wrap"><input type="checkbox" ${sub.checked ? "checked" : ""} onchange="toggleGearSubItem('${g.key}','${sub.id}')" /><span class="check-title ${sub.checked ? "done" : ""}" style="font-size:13px;">${escapeHtml(sub.text)}</span></label>
                <button type="button" class="btn-small icon-only" onclick="delGearSubItem('${g.key}','${sub.id}')">${ICONS.close}</button>
              </div>
            </div>
          </div>
        `).join("")}</div>` : ""}
        ${adding ? `<div class="inline-add-box" style="margin-left:24px;"><div class="inline-add-row"><input type="text" id="gearsub-input-${g.key}" data-enter-action="addGearSubItem('${g.key}')" placeholder="Cords, pump, pieces & press Enter..." /><button type="button" class="btn-small primary" onclick="addGearSubItem('${g.key}')">Add</button></div></div>` : ""}
      </div>
    `;
  }).join("") : `<p class="muted-text">No shared gear claimed yet.</p>`;

  // 3. Personal Packing + Overall Packing Progress Banner (matches Extra Groceries + Cart Progress)
  document.getElementById("personal-packing-heading").textContent = `${h.badge} · ${h.shortName} Personal Packing`;
  const personal = hLists.personalPacking || [];
  total += personal.length;
  done += personal.filter((p) => p.checked).length;

  document.getElementById("personal-packing-list").innerHTML = personal.length ? personal.map((item) => `
    <div class="swipe-wrap"><div class="swipe-bg">Delete</div><div class="swipe-fg" data-swipe-kind="pack" data-id="${item.id}">
      <div class="check-row"><label class="check-label-wrap"><input type="checkbox" ${item.checked ? "checked" : ""} onchange="togglePersonalPackItem('${item.id}')" /><span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span></label><button type="button" class="btn-small icon-only" onclick="deletePersonalPackItem('${item.id}')">${ICONS.close}</button></div>
    </div></div>
  `).join("") : `<p class="muted-text">Personal list empty.</p>`;

  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("packing-progress-banner").innerHTML = `<div class="card-head" style="margin-bottom:2px;"><h2>Packing Progress</h2><span class="metric-chip accent">${done}/${total} (${pct}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>`;
}

function toggleGearAccordion(id) { openGearAccordions[id] = !openGearAccordions[id]; renderListsTab(); }
function claimGearItem(c, i) { getActiveEvent().packingCategories[c].items[i].claimedBy = getCurrentHousehold().shortName; saveEventsData(); renderActiveEvent(); }
function releaseGearItem(c, i) { const it = getActiveEvent().packingCategories[c].items[i]; it.claimedBy = ""; it.packed = false; saveEventsData(); renderActiveEvent(); }
function toggleGearPacked(c, i) { const it = getActiveEvent().packingCategories[c].items[i]; if (!it.claimedBy) it.claimedBy = getCurrentHousehold().shortName; it.packed = !it.packed; saveEventsData(); renderActiveEvent(); }
function addGearItem(cIdx, claimNow) { const cat = getActiveEvent().packingCategories?.[cIdx], inp = document.getElementById(`new-gear-input-${cIdx}`); const name = inp?.value.trim(); if (!cat || !name) return; cat.items.push({ id: "gear_" + Date.now(), name, claimedBy: claimNow ? getCurrentHousehold().shortName : "", packed: false }); saveEventsData(); renderActiveEvent(); document.getElementById(`new-gear-input-${cIdx}`)?.focus(); }
function deleteGearItem(cIdx, iIdx) {
  const cat = getActiveEvent().packingCategories?.[cIdx];
  if (!cat || !cat.items[iIdx]) return;
  const removed = JSON.parse(JSON.stringify(cat.items[iIdx]));
  cat.items.splice(iIdx, 1); saveEventsData(); renderActiveEvent();
  showUndoToast(removed.name, () => {
    const target = getActiveEvent().packingCategories?.[cIdx];
    if (!target) return;
    target.items.splice(Math.min(iIdx, target.items.length), 0, removed);
    saveEventsData(); renderActiveEvent();
  });
}

function addGearSubItem(key) {
  const inp = document.getElementById(`gearsub-input-${key}`), text = inp?.value.trim();
  if (!text) return;
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  if (!hLists.gearSubItems) hLists.gearSubItems = {};
  (hLists.gearSubItems[key] = hLists.gearSubItems[key] || []).push({ id: "gsub_" + Date.now(), text, checked: false });
  saveEventsData(); renderListsTab(); document.getElementById(`gearsub-input-${key}`)?.focus();
}
function toggleGearSubItem(key, id) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  const it = (hLists.gearSubItems?.[key] || []).find((x) => x.id === id);
  if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); }
}
function delGearSubItem(key, id) {
  const hId = getCurrentHousehold().id, hLists = getHouseholdListState(getActiveEvent(), hId);
  const arr = hLists.gearSubItems?.[key] || [], idx = arr.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const removed = JSON.parse(JSON.stringify(arr[idx]));
  arr.splice(idx, 1); saveEventsData(); renderListsTab();
  showUndoToast(removed.text, () => {
    const targetLists = getHouseholdListState(getActiveEvent(), hId);
    if (!targetLists.gearSubItems) targetLists.gearSubItems = {};
    const target = targetLists.gearSubItems[key] = targetLists.gearSubItems[key] || [];
    target.splice(Math.min(idx, target.length), 0, removed);
    saveEventsData(); renderListsTab();
  });
}

function addPersonalPackItem() { const inp = document.getElementById("new-personal-pack-input"), text = inp?.value.trim(); if (!text) return; getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).personalPacking.push({ id: "pp_" + Date.now(), text, checked: false }); inp.value = ""; saveEventsData(); renderListsTab(); document.getElementById("new-personal-pack-input")?.focus(); }
function togglePersonalPackItem(id) { const it = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).personalPacking.find((x) => x.id === id); if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); } }
function deletePersonalPackItem(id) {
  const hId = getCurrentHousehold().id, hLists = getHouseholdListState(getActiveEvent(), hId);
  const idx = hLists.personalPacking.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const removed = JSON.parse(JSON.stringify(hLists.personalPacking[idx]));
  hLists.personalPacking.splice(idx, 1); saveEventsData(); renderListsTab();
  showUndoToast(removed.text, () => {
    const target = getHouseholdListState(getActiveEvent(), hId).personalPacking;
    target.splice(Math.min(idx, target.length), 0, removed);
    saveEventsData(); renderListsTab();
  });
}
function clearCheckedPersonalPacking() {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.personalPacking = (hLists.personalPacking || []).filter((x) => !x.checked);
  saveEventsData(); renderListsTab();
}

// ===== FAMILY DIRECTORY =====
function renderFamilyDirectory(q = "") {
  const all = households.flatMap((h) => h.members.map((m) => ({ ...m, householdName: h.shortName, age: calculateAge(m.birthdate) })));
  const total = all.length || 1, adults = all.filter((m) => m.age >= 18).length, kids = all.filter((m) => m.age >= 3 && m.age < 18).length, toddlers = all.filter((m) => m.age < 3).length;
  document.getElementById("family-visual-stats").innerHTML = `
    <div class="card-head" style="margin-bottom:4px;"><h2>Wells Family (${all.length})</h2><button type="button" class="tip-btn" data-tip-key="diet" data-tip="<strong>Dietary:</strong> GF Gluten-Free · DF Dairy-Free · NF Nut-Free · V Vegetarian">?</button></div>
    <div class="age-bar-track"><div class="age-seg-adults" style="width:${(adults / total) * 100}%"></div><div class="age-seg-kids" style="width:${(kids / total) * 100}%"></div><div class="age-seg-toddlers" style="width:${(toddlers / total) * 100}%"></div></div>
    <div class="chip-row"><span class="metric-chip accent">${adults} Adults</span><span class="metric-chip">${kids} Kids (3–17)</span><span class="metric-chip">${toddlers} Under 3</span></div>
  `;
  const up = all.map((m) => ({ ...m, bday: getNextBirthdayInfo(m.birthdate) })).sort((a, b) => a.bday.daysUntil - b.bday.daysUntil).slice(0, 5);
  document.getElementById("upcoming-birthdays-list").innerHTML = up.map((m) => `<div class="birthday-row"><span><strong>${escapeHtml(m.name)}</strong> <span class="muted-text">· ${escapeHtml(m.householdName)}</span></span><span class="metric-chip accent">Turns ${m.bday.turningAge} · ${m.bday.shortDate}</span></div>`).join("");
  const counts = {}; SHIRT_SIZES.forEach((s) => (counts[s] = 0)); all.forEach((m) => { if (counts[m.shirt] !== undefined) counts[m.shirt]++; });
  document.getElementById("shirt-totals-grid").innerHTML = SHIRT_SIZES.map((s) => `<div class="shirt-chip ${counts[s] === 0 ? "zero" : ""}"><div class="shirt-size-label">${s}</div><div class="shirt-size-count">${counts[s]}</div></div>`).join("");

  const ql = q.trim().toLowerCase();
  document.getElementById("households-directory").innerHTML = households.map((h) => {
    const members = h.members.filter((m) => !ql || h.name.toLowerCase().includes(ql) || m.name.toLowerCase().includes(ql) || m.shirt.toLowerCase() === ql);
    if (ql && !members.length) return "";
    return `<div class="card"><div class="card-head"><h2>${escapeHtml(formatFamilyTitle(h.name))}</h2><span class="metric-chip">${h.members.length}</span></div>${members.map((m) => `<div class="member-row"><div class="member-main"><div><div class="member-name">${escapeHtml(m.name)}</div><div class="member-sub">${calculateAge(m.birthdate)} yrs · ${formatBirthdate(m.birthdate)}</div></div><select class="shirt-select" onchange="changeMemberShirt('${h.id}','${m.id}',this.value)">${SHIRT_SIZES.map((s) => `<option value="${s}" ${m.shirt === s ? "selected" : ""}>${s}</option>`).join("")}</select></div><div class="dietary-row" style="margin-top:6px;">${DIETARY_OPTIONS.map((t) => `<button type="button" class="diet-tag ${(m.dietary || []).includes(t) ? "active" : ""}" onclick="toggleDietary('${h.id}','${m.id}','${t}')">${t}</button>`).join("")}</div></div>`).join("")}<button type="button" class="add-member-toggle" onclick="document.getElementById('add-form-${h.id}').classList.toggle('open')">Add Member</button><div class="add-member-form" id="add-form-${h.id}"><input type="text" id="new-name-${h.id}" placeholder="Full Name" /><input type="date" id="new-bday-${h.id}" /><select id="new-shirt-${h.id}">${SHIRT_SIZES.map((s) => `<option value="${s}">Shirt: ${s}</option>`).join("")}</select><button type="button" class="btn-primary" onclick="addFamilyMember('${h.id}')">Save Member</button></div></div>`;
  }).join("");
}
function changeMemberShirt(hId, mId, s) { const m = households.find((x) => x.id === hId)?.members.find((x) => x.id === mId); if (m) { m.shirt = s; saveFamilyData(); renderFamilyDirectory(document.getElementById("family-search").value); } }
function toggleDietary(hId, mId, t) { const m = households.find((x) => x.id === hId)?.members.find((x) => x.id === mId); if (!m) return; m.dietary = (m.dietary || []).includes(t) ? m.dietary.filter((x) => x !== t) : [...(m.dietary || []), t]; saveFamilyData(); renderFamilyDirectory(document.getElementById("family-search").value); renderMealsTab(); }
function addFamilyMember(hId) { const name = document.getElementById(`new-name-${hId}`).value.trim(), bday = document.getElementById(`new-bday-${hId}`).value, shirt = document.getElementById(`new-shirt-${hId}`).value; if (!name || !bday) return; households.find((x) => x.id === hId).members.push({ id: "m" + Date.now(), name, birthdate: bday, shirt, dietary: [] }); saveFamilyData(); renderActiveEvent(); }

// ===== MANAGE EVENTS =====
function renderManageEventCard(ev) {
  const manualArch = Boolean(ev.archived);
  const autoArch = isEventAutoArchived(ev);
  const isArch = manualArch || autoArch;
  const isCurrent = ev.id === activeEventId;
  const statusBadges = [
    isCurrent ? `<span class="diet-mini">${isArch ? "Viewing" : "Active"}</span>` : "",
    isArch ? `<span class="archived-badge">${manualArch ? "Archived" : "Auto-Archived"}</span>` : ""
  ].filter(Boolean).join(" ");
  const archMeta = isArch
    ? `<div class="event-archived-note">Hidden from event dropdown${!manualArch && autoArch ? " · Ended 7+ days ago" : ""}</div>`
    : "";
  return `
    <div class="event-manage-card ${isArch ? "is-archived" : ""} ${isCurrent ? "is-current" : ""}">
      <div class="meal-slot-top">
        <div class="event-manage-info">
          <div class="event-manage-title-row">
            <span class="member-name">${escapeHtml(ev.title)}</span>
            ${statusBadges}
          </div>
          <div class="member-sub">${formatDateRangeDisplay(ev.startDate, ev.endDate)} · ${ALL_THEMES[ev.theme]?.label || ev.theme}</div>
          ${archMeta}
        </div>
      </div>
      <div class="meal-actions-row">
        <button type="button" class="btn-small" onclick="activeEventId='${ev.id}';localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID,'${ev.id}');renderActiveEvent();navigateToView('home');">Open</button>
        <button type="button" class="btn-small" onclick="duplicateEventById('${ev.id}')">Duplicate</button>
        <button type="button" class="btn-small" onclick="toggleArchiveEvent('${ev.id}')">${manualArch ? "Unarchive" : "Archive"}</button>
        ${events.length > 1 ? `<button type="button" class="btn-small danger" onclick="deleteEventById('${ev.id}')">Delete</button>` : ""}
      </div>
    </div>
  `;
}
function renderManageEventsTab() {
  const sorted = getSortedEvents(true);
  const activeEvents = sorted.filter((ev) => !isEventArchived(ev));
  const archivedEvents = sorted.filter((ev) => isEventArchived(ev));
  const parts = [];
  if (activeEvents.length) {
    parts.push(`<div class="events-section-label">Active Events (${activeEvents.length})</div>`);
    parts.push(activeEvents.map(renderManageEventCard).join(""));
  } else {
    parts.push(`<div class="events-section-label">Active Events (0)</div>`);
    parts.push(`<p class="muted-text" style="padding:4px 0 8px;">No active events. Create a new event or unarchive one below.</p>`);
  }
  if (archivedEvents.length) {
    parts.push(`<div class="events-section-divider"></div>`);
    parts.push(`<div class="events-section-label is-archived">Archived Events (${archivedEvents.length})</div>`);
    parts.push(archivedEvents.map(renderManageEventCard).join(""));
  }
  document.getElementById("manage-events-list").innerHTML = parts.join("");
}
function duplicateEventById(id) {
  const src = events.find((e) => e.id === id); if (!src) return;
  const copy = JSON.parse(JSON.stringify(src));
  copy.id = "evt-" + Date.now(); copy.title = `${src.title} (Copy)`; copy.archived = false;
  (copy.mealDays || []).forEach((d) => ["breakfast", "lunch", "dinner"].forEach((k) => { if (d[k]) d[k].chef = d[k].mode === "communal" ? "Potluck" : ""; }));
  (copy.communalLists || []).forEach((l) => l.items.forEach((i) => (i.claimedBy = "")));
  (copy.packingCategories || []).forEach((c) => (c.items || []).forEach((i) => { i.claimedBy = ""; i.packed = false; }));
  copy.ideasBoard = (copy.ideasBoard || []).map((i) => ({ ...i, votes: [], downvotes: [] }));
  copy.householdLists = {};
  ensureEventLogisticsFields(copy); events.push(copy); activeEventId = copy.id;
  localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
  saveEventsData(); renderActiveEvent(); navigateToView("events");
}
function toggleArchiveEvent(id) {
  const ev = events.find((e) => e.id === id); if (!ev) return;
  ev.archived = !ev.archived;
  if (ev.archived && activeEventId === id) {
    const nextActive = getSortedEvents(false)[0];
    if (nextActive) {
      activeEventId = nextActive.id;
      localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
    }
  }
  saveEventsData(); renderActiveEvent();
}
function deleteEventById(id) {
  if (events.length <= 1 || !confirm("Delete this gathering permanently?")) return;
  events = events.filter((e) => e.id !== id);
  if (activeEventId === id) {
    activeEventId = getSortedEvents(false)[0]?.id || getSortedEvents(true)[0].id;
    localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
  }
  saveEventsData(); renderActiveEvent();
}

// ===== EVENT SETUP (WITH POTLUCK CATEGORIES & SMART DATES) =====
function renderThemeSwatchPicker() {
  document.getElementById("setup-theme-grid").innerHTML = Object.entries(ALL_THEMES).map(([k, info]) => `<button type="button" class="theme-swatch ${selectedSetupTheme === k ? "selected" : ""}" onclick="selectedSetupTheme='${k}';document.documentElement.setAttribute('data-theme','${k}');renderThemeSwatchPicker();"><span class="swatch-bar" data-swatch="${k}"></span><span>${escapeHtml(info.label)}</span></button>`).join("");
}
function initEventSetupPage(mode = "edit") {
  setupMode = mode;
  document.querySelectorAll(".setup-mode-bar .subnav-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-mode") === mode));
  const cloneGroup = document.getElementById("clone-source-group"), cloneSel = document.getElementById("clone-source-select");
  cloneSel.innerHTML = getSortedEvents(true).map((ev) => `<option value="${ev.id}">${escapeHtml(ev.title)}${isEventArchived(ev) || ev.archived ? " (Archived)" : ""}</option>`).join("");

  if (mode === "edit") { cloneGroup.style.display = "none"; populateSetupFormFromEvent(getActiveEvent(), false); }
  else if (mode === "clone") { cloneGroup.style.display = "block"; cloneSel.value = activeEventId; populateSetupFormFromEvent(getActiveEvent(), true); }
  else { cloneGroup.style.display = "none"; populateBlankSetupForm(); }
}
function populateSetupFormFromEvent(src, isClone) {
  document.getElementById("setup-title").value = isClone ? `${src.title} (Copy)` : src.title;
  selectedSetupTheme = src.theme || "thanksgiving"; document.documentElement.setAttribute("data-theme", selectedSetupTheme); renderThemeSwatchPicker();
  document.getElementById("setup-start").value = src.startDate; document.getElementById("setup-end").value = src.endDate;
  document.getElementById("setup-location-name").value = src.locationName || ""; document.getElementById("setup-address").value = src.address || "";
  document.getElementById("setup-wifi-ssid").value = isClone ? "" : (src.wifiSsid || ""); document.getElementById("setup-wifi-pass").value = isClone ? "" : (src.wifiPassword || "");
  document.getElementById("setup-checkin-url").value = isClone ? "" : (src.checkinUrl || "");
  document.getElementById("setup-notes").value = src.checkinNotes || ""; document.getElementById("setup-rooms").value = src.roomNotes || "";
  draftMealDays = JSON.parse(JSON.stringify(src.mealDays || []));
  draftPotluckLists = JSON.parse(JSON.stringify(src.communalLists || []));
  if (isClone) {
    draftMealDays.forEach((d) => ["breakfast", "lunch", "dinner"].forEach((k) => { if (d[k]) d[k].chef = d[k].mode === "communal" ? "Potluck" : ""; }));
    draftPotluckLists.forEach((l) => l.items.forEach((i) => (i.claimedBy = "")));
  }
  renderSetupPotluckCategories(); syncDraftMealDaysToDates();
}
function populateBlankSetupForm() {
  const start = todayIsoStr(), end = addDaysStr(start, 1);
  document.getElementById("setup-title").value = "";
  selectedSetupTheme = "summer"; document.documentElement.setAttribute("data-theme", selectedSetupTheme); renderThemeSwatchPicker();
  document.getElementById("setup-start").value = start; document.getElementById("setup-end").value = end;
  document.getElementById("setup-location-name").value = ""; document.getElementById("setup-address").value = "";
  document.getElementById("setup-wifi-ssid").value = ""; document.getElementById("setup-wifi-pass").value = "";
  document.getElementById("setup-checkin-url").value = ""; document.getElementById("setup-notes").value = ""; document.getElementById("setup-rooms").value = "";
  draftMealDays = []; draftPotluckLists = []; renderSetupPotluckCategories(); syncDraftMealDaysToDates();
}
function renderSetupPotluckCategories() {
  document.getElementById("setup-potluck-categories").innerHTML = draftPotluckLists.length ? draftPotluckLists.map((l, i) => `<div class="potluck-item-row"><span class="potluck-item-name">${escapeHtml(cleanTitleText(l.title))} <span class="muted-text">(${l.items.length})</span></span><button type="button" class="btn-small danger" onclick="draftPotluckLists.splice(${i},1);renderSetupPotluckCategories();">Remove</button></div>`).join("") : `<p class="muted-text">No potluck categories yet.</p>`;
}
function addSetupPotluckCategory() {
  const inp = document.getElementById("setup-new-potluck-title"), title = inp?.value.trim(); if (!title) return;
  draftPotluckLists.push({ id: "comm-" + Date.now(), title, items: [] }); inp.value = ""; renderSetupPotluckCategories(); inp.focus();
}
function syncDraftMealDaysToDates() {
  const start = document.getElementById("setup-start").value, end = document.getElementById("setup-end").value;
  draftMealDays = buildDateList(start, end).map((d, idx) => {
    const t = draftMealDays.find((x) => x.date === d) || draftMealDays[idx];
    return t ? { date: d, breakfast: { note: "", ...t.breakfast }, lunch: { note: "", ...t.lunch }, dinner: { note: "", ...t.dinner } }
      : { date: d, breakfast: { mode: "single", dish: "", chef: "", dietary: [], note: "" }, lunch: { mode: "communal", dish: "", chef: "Potluck", dietary: [], note: "" }, dinner: { mode: "single", dish: "", chef: "", dietary: [], note: "" } };
  });
  document.getElementById("setup-meal-days").innerHTML = draftMealDays.map((day, idx) => {
    const opts = (sel) => MEAL_MODES.map((m) => `<option value="${m.value}" ${m.value === sel ? "selected" : ""}>${m.label}</option>`).join("");
    return `<div class="meal-day-setup"><div class="meal-day-title">${formatShortDay(day.date)}</div><div class="meal-slot-grid"><select onchange="draftMealDays[${idx}].breakfast.mode=this.value">${opts(day.breakfast.mode)}</select><select onchange="draftMealDays[${idx}].lunch.mode=this.value">${opts(day.lunch.mode)}</select><select onchange="draftMealDays[${idx}].dinner.mode=this.value">${opts(day.dinner.mode)}</select></div></div>`;
  }).join("");
}
function saveEventFromPage() {
  const title = document.getElementById("setup-title").value.trim(), startDate = document.getElementById("setup-start").value, endDate = document.getElementById("setup-end").value;
  if (!title || !startDate || !endDate) { alert("Enter a name and dates."); return; }
  if (parseLocalDate(endDate) < parseLocalDate(startDate)) { alert("End date must be on or after start date."); return; }

  const fields = {
    title, theme: selectedSetupTheme, startDate, endDate,
    locationName: document.getElementById("setup-location-name").value.trim(),
    address: document.getElementById("setup-address").value.trim(),
    wifiSsid: document.getElementById("setup-wifi-ssid").value.trim(),
    wifiPassword: document.getElementById("setup-wifi-pass").value.trim(),
    wifiInfo: [document.getElementById("setup-wifi-ssid").value.trim(), document.getElementById("setup-wifi-pass").value.trim()].filter(Boolean).join(" / "),
    checkinUrl: document.getElementById("setup-checkin-url").value.trim(),
    checkinNotes: document.getElementById("setup-notes").value.trim(),
    roomNotes: document.getElementById("setup-rooms").value.trim(),
    mealDays: JSON.parse(JSON.stringify(draftMealDays)),
    communalLists: JSON.parse(JSON.stringify(draftPotluckLists))
  };

  if (setupMode === "edit") {
    const idx = events.findIndex((e) => e.id === activeEventId);
    if (idx !== -1) { events[idx] = { ...events[idx], ...fields }; ensureEventLogisticsFields(events[idx]); }
  } else {
    const src = setupMode === "clone" ? (events.find((e) => e.id === document.getElementById("clone-source-select").value) || getActiveEvent()) : null;
    const packing = src ? JSON.parse(JSON.stringify(src.packingCategories || [])) : [{ id: "pack-games", title: "Games & Entertainment", items: [] }, { id: "pack-gear", title: "Bedding & Misc Gear", items: [] }];
    packing.forEach((c) => (c.items || []).forEach((i) => { i.claimedBy = ""; i.packed = false; }));
    const newEv = { id: "evt-" + Date.now(), archived: false, ...fields, packingCategories: packing, ideasBoard: [], householdLists: {} };
    ensureEventLogisticsFields(newEv); events.push(newEv); activeEventId = newEv.id;
  }
  saveEventsData(); localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId); renderActiveEvent(); navigateToView("home");
}

// ===== ADMIN CONTROLS =====
function renderAdminControlsTab() {
  ensureHouseholdBadgeFields();
  document.getElementById("admin-roles-list").innerHTML = households.map((h) => {
    const colorDots = BADGE_COLOR_PALETTE.map((c) => `
      <button type="button" class="color-dot-btn ${h.badgeColor === c ? "selected" : ""}" style="background:${c};" onclick="changeHouseholdColor('${h.id}','${c}')" aria-label="Color ${c}"></button>
    `).join("");

    return `
      <div class="admin-hh-row">
        <div class="meal-slot-top">
          <div style="display:flex;align-items:center;gap:9px;">
            <span class="hh-mini-badge" style="background:${escapeHtml(h.badgeColor)};">${escapeHtml(h.badge)}</span>
            <div>
              <div class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</div>
              <div class="member-sub">${escapeHtml(h.shortName)}</div>
            </div>
          </div>
          <select style="width:auto;padding:5px 10px;font-weight:700;" onchange="changeHouseholdRole('${h.id}',this.value)">
            <option value="Admin" ${h.role === "Admin" ? "selected" : ""}>Admin</option>
            <option value="Member" ${h.role === "Member" ? "selected" : ""}>Member</option>
          </select>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:6px;">
            <input type="text" id="badge-input-${h.id}" maxlength="4" value="${escapeHtml(h.badge)}" style="width:74px;text-transform:uppercase;font-weight:800;text-align:center;padding:5px 8px;" />
            <button type="button" class="btn-small" onclick="saveHouseholdBadge('${h.id}')">Set Code</button>
          </div>
          <div class="color-dots-row">${colorDots}</div>
        </div>
      </div>
    `;
  }).join("");
  if (typeof updateAdminPinCard === "function") updateAdminPinCard();
}
function saveHouseholdBadge(hId) {
  const h = households.find((x) => x.id === hId);
  const raw = document.getElementById(`badge-input-${hId}`)?.value.trim().toUpperCase().slice(0, 4);
  if (!h || !raw) return;
  h.badge = raw;
  saveFamilyData();
  renderActiveEvent();
}
function changeHouseholdColor(hId, color) {
  const h = households.find((x) => x.id === hId);
  if (!h) return;
  h.badgeColor = color;
  saveFamilyData();
  renderActiveEvent();
}
function changeHouseholdRole(hId, role) { const h = households.find((x) => x.id === hId); if (h) { h.role = role; saveFamilyData(); renderActiveEvent(); } }
function exportBackupJson() { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), households, events }, null, 2)], { type: "application/json" }); const u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = "wells-family-app-backup.json"; a.click(); URL.revokeObjectURL(u); }
function resetLocalDemoData() { if (!confirm("Reset local browser data back to defaults?")) return; localStorage.removeItem(STORAGE_KEY_EVENTS); localStorage.removeItem(STORAGE_KEY_FAMILY_DATA); localStorage.removeItem(STORAGE_KEY_ACTIVE_EVENT_ID); loadFamilyData(); loadEventsData(); renderActiveEvent(); navigateToView("home"); }

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  loadColorMode(); loadFamilyData(); loadEventsData(); renderActiveEvent();

  document.getElementById("hero-rsvp-btn").addEventListener("click", openRsvpModal);
  document.getElementById("profile-menu-btn").addEventListener("click", (e) => { e.stopPropagation(); document.getElementById("nav-dropdown").classList.remove("open"); document.getElementById("profile-dropdown").classList.toggle("open"); });
  document.getElementById("top-menu-btn").addEventListener("click", (e) => { e.stopPropagation(); document.getElementById("profile-dropdown").classList.remove("open"); document.getElementById("nav-dropdown").classList.toggle("open"); });
  document.addEventListener("click", (e) => {
    const tip = e.target.closest(".tip-btn");
    if (tip) { e.stopPropagation(); positionTooltip(tip); return; }
    closeAllDropdowns();
  });

  document.querySelectorAll(".bottom-nav .nav-btn").forEach((b) => b.addEventListener("click", () => navigateToView(b.getAttribute("data-tab"))));
  document.querySelectorAll("#nav-dropdown .dropdown-item").forEach((i) => i.addEventListener("click", (e) => { e.stopPropagation(); navigateToView(i.getAttribute("data-jump")); }));

  document.getElementById("event-switcher").addEventListener("change", (e) => {
    activeEventId = e.target.value; localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
    openMealEditorKey = null; openIngredientDishKey = null; selectedMealDay = "all"; selectedItineraryDay = "all";
    renderActiveEvent(); if (currentTab === "setup") initEventSetupPage("edit");
  });

  document.querySelectorAll(".setup-mode-bar .subnav-btn").forEach((b) => b.addEventListener("click", () => initEventSetupPage(b.getAttribute("data-mode"))));
  document.getElementById("clone-source-select").addEventListener("change", (e) => { const src = events.find((x) => x.id === e.target.value); if (src) populateSetupFormFromEvent(src, true); });
  document.getElementById("setup-start").addEventListener("change", (e) => {
    const endEl = document.getElementById("setup-end");
    if (e.target.value) endEl.value = addDaysStr(e.target.value, 1);
    syncDraftMealDaysToDates();
  });
  document.getElementById("setup-end").addEventListener("change", syncDraftMealDaysToDates);
  document.getElementById("save-event-btn").addEventListener("click", saveEventFromPage);
  document.getElementById("family-search").addEventListener("input", (e) => renderFamilyDirectory(e.target.value));

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const staticActions = {
      "new-custom-grocery-input": addCustomGroceryItem,
      "new-personal-pack-input": addPersonalPackItem,
      "new-idea-input": addIdeaToBoard,
      "setup-new-potluck-title": addSetupPotluckCategory
    };
    if (e.target?.id && staticActions[e.target.id]) {
      e.preventDefault();
      staticActions[e.target.id]();
      return;
    }
    const inp = e.target.closest("input[data-enter-action]");
    if (!inp) return;
    e.preventDefault();
    new Function(inp.getAttribute("data-enter-action"))();
  });
});