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
  chevron: `<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`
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
let openScheduleIdeaId = null;

let listsSubview = "grocery";
let packingFilter = "all";
let openIngredientDishKey = null;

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
function getHouseholdInitials(h) {
  if (!h) return "WF";
  const parts = h.shortName.split("/");
  return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : h.name.slice(0, 2).toUpperCase();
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
function isEventArchived(ev) {
  const archiveAfter = parseLocalDate(ev.endDate);
  archiveAfter.setDate(archiveAfter.getDate() + 7);
  archiveAfter.setHours(23, 59, 59, 999);
  return new Date() > archiveAfter;
}
function getSortedEvents(includeArchived = true) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const list = includeArchived ? [...events] : events.filter((e) => !isEventArchived(e));
  return list.sort((a, b) => {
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

// ===== SWIPE-TO-DELETE HELPER =====
function bindSwipeToDelete(el, onDelete) {
  let startX = 0, currentX = 0, tracking = false;
  el.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    currentX = 0;
    tracking = true;
    el.classList.add("dragging");
  }, { passive: true });
  el.addEventListener("touchmove", (e) => {
    if (!tracking) return;
    currentX = Math.min(0, e.touches[0].clientX - startX);
    el.style.transform = `translateX(${currentX}px)`;
  }, { passive: true });
  el.addEventListener("touchend", () => {
    if (!tracking) return;
    tracking = false;
    el.classList.remove("dragging");
    if (currentX < -130) {
      el.style.transform = "translateX(-100%)";
      setTimeout(onDelete, 140);
    } else if (currentX < -55) {
      el.style.transform = "translateX(-76px)";
    } else {
      el.style.transform = "";
    }
  });
}
function attachSwipeHandlers() {
  document.querySelectorAll(".swipe-fg[data-swipe-kind]").forEach((el) => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    const kind = el.dataset.swipeKind;
    bindSwipeToDelete(el, () => {
      if (kind === "grocery") deleteCustomGroceryItem(el.dataset.id);
      else if (kind === "pack") deletePersonalPackItem(el.dataset.id);
      else if (kind === "idea") deleteIdea(el.dataset.id);
      else if (kind === "activity") deleteItineraryActivity(Number(el.dataset.dayIdx), Number(el.dataset.actIdx));
    });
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
  activeEventId = (savedActive && events.some((e) => e.id === savedActive))
    ? savedActive
    : (visible[0]?.id || events[0].id);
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
  const active = households.filter((h) => {
    const p = ev.travelPlans?.[h.id];
    if (!p) return true;
    if (p.attending === false) return false;
    if (specificDate && specificDate !== "all") return specificDate >= p.arrivalDate && specificDate <= p.departureDate;
    return true;
  });
  const members = active.flatMap((h) => h.members.map((m) => ({ ...m, age: calculateAge(m.birthdate) })));
  const adults = members.filter((m) => m.age >= 18).length;
  const kids = members.filter((m) => m.age >= 3 && m.age < 18).length;
  const toddlers = members.filter((m) => m.age < 3).length;
  return {
    householdCount: active.length, total: members.length, adults, kids, toddlers,
    adultEquiv: Math.round((adults + kids * 0.7 + toddlers * 0.25) * 10) / 10, members
  };
}

// ===== NAVIGATION & DROPDOWNS =====
function navigateToView(tabKey, setupArg = null) {
  currentTab = tabKey;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabKey}`));
  document.querySelectorAll(".bottom-nav .nav-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-tab") === tabKey));
  document.querySelectorAll("#nav-dropdown .dropdown-item").forEach((i) => i.classList.toggle("active", i.getAttribute("data-jump") === tabKey));

  if (tabKey !== "setup") document.documentElement.setAttribute("data-theme", getActiveEvent().theme);
  if (tabKey === "setup") initEventSetupPage(setupArg || "edit");
  if (tabKey === "events") renderManageEventsTab();
  if (tabKey === "admin") renderAdminControlsTab();

  closeAllDropdowns();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function closeAllDropdowns() {
  document.getElementById("profile-dropdown")?.classList.remove("open");
  document.getElementById("nav-dropdown")?.classList.remove("open");
  document.getElementById("tooltip-portal")?.classList.remove("open");
}

function renderProfileDropdown() {
  const my = getCurrentHousehold();
  document.getElementById("profile-menu-btn").textContent = getHouseholdInitials(my);
  const isAdmin = my.role === "Admin";
  document.getElementById("admin-menu-items").style.display = isAdmin ? "block" : "none";
  if (!isAdmin && ["setup", "events", "admin"].includes(currentTab)) navigateToView("home");

  document.getElementById("profile-dropdown-list").innerHTML = households.map((h) => `
    <button type="button" class="dropdown-item ${h.id === my.id ? "active" : ""}" onclick="selectHouseholdProfile('${escapeHtml(h.name)}')">
      <span class="dropdown-item-left"><span class="status-dot"></span><span>${escapeHtml(formatFamilyTitle(h.name))}</span></span>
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
  const list = visible.some((e) => e.id === activeEventId) ? visible : getSortedEvents(true);
  document.getElementById("event-switcher").innerHTML = list
    .map((ev) => `<option value="${ev.id}" ${ev.id === activeEventId ? "selected" : ""}>${escapeHtml(ev.title)}</option>`)
    .join("");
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
  document.getElementById("event-countdown").textContent = getCountdownText(ev.startDate, ev.endDate);
  document.getElementById("event-meta").innerHTML = `
    <span class="hero-meta-item">${ICONS.calendar} ${formatDateRangeDisplay(ev.startDate, ev.endDate)}</span>
    <span class="hero-meta-item">${ICONS.users} ${stats.total}/${totalFamily}</span>
  `;

  const attending = ev.travelPlans?.[my.id]?.attending !== false;
  document.getElementById("hero-rsvp-status").textContent =
    `${attending ? "Attending" : "Not Attending"} · Tap for RSVP & Calendar`;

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
  if (p) rows.push(p.attending === false ? `<span class="tag-label">RSVP</span><span class="muted-text">Not attending</span>` : `<span class="tag-label">Travel</span><strong>${formatShortDay(p.arrivalDate)} – ${formatShortDay(p.departureDate)}</strong>`);
  (ev.mealDays || []).forEach((d) => ["breakfast", "lunch", "dinner"].forEach((k) => {
    if (d[k]?.mode === "single" && d[k].chef === short) { mC++; rows.push(`<span class="tag-label">${k}</span><strong>${escapeHtml(d[k].dish || "Assigned")}</strong> <span class="muted-text">· ${formatShortDay(d.date)}</span>`); }
  }));
  (ev.communalLists || []).forEach((l) => l.items.forEach((i) => {
    if (i.claimedBy === short) { pC++; rows.push(`<span class="tag-label">Potluck</span><strong>${escapeHtml(i.name)}</strong>`); }
  }));
  (ev.packingCategories || []).forEach((c) => (c.items || []).forEach((g) => {
    if (g.claimedBy === short) { gC++; rows.push(`<span class="tag-label">Gear</span><strong>${escapeHtml(g.name)}</strong> ${g.packed ? `<span class="packed-pill">Packed</span>` : ""}`); }
  }));

  document.getElementById("commitments-chips").innerHTML = `<span class="metric-chip accent">${mC} Meals</span><span class="metric-chip accent">${pC} Potluck</span><span class="metric-chip accent">${gC} Gear</span>`;
  document.getElementById("commitments-list").innerHTML = rows.map((r) => `<div class="commitment-item" style="font-size:13px;">${r}</div>`).join("");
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
}
function renderMealsSummaryBanner(ev) {
  const stats = getAttendanceStats(ev, selectedMealDay);
  const counts = {}; DIETARY_OPTIONS.forEach((d) => (counts[d] = 0));
  stats.members.forEach((m) => (m.dietary || []).forEach((t) => { if (counts[t] !== undefined) counts[t]++; }));
  const dietChips = DIETARY_OPTIONS.filter((t) => counts[t] > 0).map((t) => `<span class="metric-chip">${counts[t]} ${t}</span>`).join("");

  document.getElementById("meals-headcount-summary").innerHTML = `
    <div class="card-head" style="margin-bottom:8px;">
      <h2>Portion Target</h2>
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
            <span class="chef-pill ${isMine ? "mine" : ""}">${isOpen ? "Open" : escapeHtml(slot.chef)}</span>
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
    return `<div class="card"><div class="card-head"><h2>${formatShortDay(day.date)}</h2><span class="metric-chip">${st.total} here · ~${st.adultEquiv} srv</span></div>${slots}</div>`;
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
      const right = openSlot
        ? `<button type="button" class="btn-small primary" onclick="claimPotluckItem(${lIdx},${iIdx})">Claim</button>`
        : mine
          ? `<button type="button" class="btn-small danger" onclick="releasePotluckItem(${lIdx},${iIdx})">Release</button>`
          : `<span class="chef-pill">${escapeHtml(item.claimedBy)}</span>${isAdmin ? `<button type="button" class="btn-small icon-only" onclick="releasePotluckItem(${lIdx},${iIdx})">${ICONS.close}</button>` : ""}`;
      return `<div class="potluck-item-row"><div style="flex:1;"><div class="potluck-item-name">${escapeHtml(item.name)}${renderDietBadgesHtml(item.dietary)}</div></div><div style="display:flex;gap:4px;">${right}</div></div>`;
    }).join("");

    return `
      <div class="card accordion-card ${isOpenAcc ? "open" : ""}">
        <button type="button" class="accordion-head" onclick="togglePotluckAccordion('${list.id}')">
          <h2>${escapeHtml(cleanTitleText(list.title))}</h2>
          <span class="accordion-right"><span class="metric-chip">${claimed}/${list.items.length}</span>${ICONS.chevron}</span>
        </button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div class="accordion-body">
          ${rows || `<p class="muted-text" style="padding:6px 0;">No items in filter.</p>`}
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
    const rows = (day.items || []).map((act, aIdx) => `
      <div class="swipe-wrap">
        <div class="swipe-bg">Delete</div>
        <div class="swipe-fg" data-swipe-kind="activity" data-day-idx="${dIdx}" data-act-idx="${aIdx}">
          <div class="activity-row">
            ${act.time ? `<span class="activity-time">${escapeHtml(act.time)}</span>` : ""}
            <div class="activity-body"><div class="activity-title">${escapeHtml(cleanTitleText(act.title))}</div>${act.note ? `<div class="activity-note">${escapeHtml(act.note)}</div>` : ""}</div>
            ${isAdmin ? `<button type="button" class="btn-small icon-only" onclick="deleteItineraryActivity(${dIdx},${aIdx})">${ICONS.close}</button>` : ""}
          </div>
        </div>
      </div>
    `).join("");

    const addBox = isAdmin ? (adding ? `
      <div class="inline-add-box">
        <div class="inline-add-row"><input type="text" id="new-act-time-${dIdx}" placeholder="Time" style="max-width:110px;" /><input type="text" id="new-act-title-${dIdx}" data-enter-action="addItineraryActivity(${dIdx})" placeholder="Activity..." /></div>
        <input type="text" id="new-act-note-${dIdx}" placeholder="Optional note..." />
        <div class="meal-actions-row"><button type="button" class="btn-small primary" onclick="addItineraryActivity(${dIdx})">Save</button><button type="button" class="btn-small" onclick="openAddActivityDay=null;renderItineraryTab();">Cancel</button></div>
      </div>
    ` : `<button type="button" class="add-member-toggle" onclick="openAddActivityDay='${day.date}';renderItineraryTab();">Add Activity</button>`) : "";

    return `<div class="card"><div class="card-head"><h2>${formatShortDay(day.date)}</h2><span class="metric-chip">${st.total} on-site</span></div>${rows || `<p class="muted-text">Open schedule</p>`}${addBox}</div>`;
  }).join("");
}
function addItineraryActivity(dIdx) {
  const day = getActiveEvent().itineraryDays?.[dIdx], title = document.getElementById(`new-act-title-${dIdx}`)?.value.trim();
  if (!day || !title) return;
  day.items.push({ id: "it-" + Date.now(), time: document.getElementById(`new-act-time-${dIdx}`)?.value.trim() || "", title, note: document.getElementById(`new-act-note-${dIdx}`)?.value.trim() || "" });
  saveEventsData(); renderItineraryTab();
  document.getElementById(`new-act-title-${dIdx}`)?.focus();
}
function deleteItineraryActivity(dIdx, aIdx) { getActiveEvent().itineraryDays?.[dIdx]?.items.splice(aIdx, 1); saveEventsData(); renderItineraryTab(); }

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
function deleteIdea(id) { const ev = getActiveEvent(); ev.ideasBoard = ev.ideasBoard.filter((i) => i.id !== id); saveEventsData(); renderItineraryTab(); }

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
  document.getElementById("grocery-claimed-heading").textContent = `${h.shortName} Menu Items`;
  let total = 0, done = 0;

  document.getElementById("grocery-claimed-list").innerHTML = claimed.length ? claimed.map((dish) => {
    const topChk = Boolean(hLists.checkedAutoKeys[dish.key]), ings = hLists.dishIngredients[dish.key] || [], adding = openIngredientDishKey === dish.key;
    total += 1 + ings.length; if (topChk) done++; done += ings.filter((x) => x.checked).length;
    return `
      <div class="check-row" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <label class="check-label-wrap"><input type="checkbox" ${topChk ? "checked" : ""} onchange="getHouseholdListState(getActiveEvent(),'${h.id}').checkedAutoKeys['${dish.key}']=!${topChk};saveEventsData();renderListsTab();" /><div><div class="check-title ${topChk ? "done" : ""}">${escapeHtml(dish.title)}</div><div class="check-meta">${escapeHtml(dish.subtitle)}</div></div></label>
          <button type="button" class="btn-small" onclick="openIngredientDishKey=openIngredientDishKey==='${dish.key}'?null:'${dish.key}';renderListsTab();">${adding ? "Done" : "Ingredients"}</button>
        </div>
        ${ings.length ? `<div class="ingredients-nest">${ings.map((ing) => `<div class="ingredient-item"><label class="check-label-wrap"><input type="checkbox" ${ing.checked ? "checked" : ""} onchange="toggleIng('${dish.key}','${ing.id}')" /><span class="check-title ${ing.checked ? "done" : ""}" style="font-size:13px;">${escapeHtml(ing.text)}</span></label><button type="button" class="btn-small icon-only" onclick="delIng('${dish.key}','${ing.id}')">${ICONS.close}</button></div>`).join("")}</div>` : ""}
        ${adding ? `<div class="inline-add-box" style="margin-left:28px;"><div class="inline-add-row"><input type="text" id="ing-input-${dish.key}" data-enter-action="addIng('${dish.key}')" placeholder="Ingredient & press Enter..." /><button type="button" class="btn-small primary" onclick="addIng('${dish.key}')">Add</button></div></div>` : ""}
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
function delIng(key, id) { const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); hLists.dishIngredients[key] = (hLists.dishIngredients[key] || []).filter((x) => x.id !== id); saveEventsData(); renderListsTab(); }
function addCustomGroceryItem() { const inp = document.getElementById("new-custom-grocery-input"), text = inp?.value.trim(); if (!text) return; getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).customGroceries.push({ id: "cg_" + Date.now(), text, checked: false }); inp.value = ""; saveEventsData(); renderListsTab(); document.getElementById("new-custom-grocery-input")?.focus(); }
function toggleCustomGroceryItem(id) { const it = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).customGroceries.find((x) => x.id === id); if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); } }
function deleteCustomGroceryItem(id) { const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); hLists.customGroceries = hLists.customGroceries.filter((x) => x.id !== id); saveEventsData(); renderListsTab(); }
function clearCheckedCustomGroceries() { const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); hLists.customGroceries = hLists.customGroceries.filter((x) => !x.checked); saveEventsData(); renderListsTab(); }

function renderPackingAndGearSection(ev) {
  const h = getCurrentHousehold(), myShort = h.shortName, isAdmin = h.role === "Admin", hLists = getHouseholdListState(ev, h.id);
  document.getElementById("packing-filter-pills").innerHTML = [{ key: "all", label: "All" }, { key: "mine", label: "Mine" }, { key: "open", label: "Open" }].map((f) => `<button type="button" class="day-pill ${packingFilter === f.key ? "active" : ""}" style="padding:4px 10px;" onclick="packingFilter='${f.key}';renderListsTab();">${f.label}</button>`).join("");

  document.getElementById("shared-packing-categories").innerHTML = (ev.packingCategories || []).map((cat, cIdx) => {
    const total = (cat.items || []).length, packed = (cat.items || []).filter((i) => i.packed).length, pct = total ? Math.round((packed / total) * 100) : 0;
    const rows = (cat.items || []).map((item, iIdx) => {
      const openSlot = !item.claimedBy, mine = item.claimedBy === myShort;
      if (packingFilter === "mine" && !mine) return ""; if (packingFilter === "open" && !openSlot) return "";
      const right = openSlot ? `<button type="button" class="btn-small primary" onclick="claimGearItem(${cIdx},${iIdx})">Bring</button>` : mine ? `${item.packed ? `<span class="packed-pill">Packed</span>` : ""}<button type="button" class="btn-small danger" onclick="releaseGearItem(${cIdx},${iIdx})">Release</button>` : `${item.packed ? `<span class="packed-pill">Packed</span>` : ""}<span class="chef-pill">${escapeHtml(item.claimedBy)}</span>`;
      return `<div class="check-row"><label class="check-label-wrap"><input type="checkbox" ${item.packed ? "checked" : ""} ${!mine && !isAdmin ? "disabled" : ""} onchange="toggleGearPacked(${cIdx},${iIdx})" /><span class="check-title ${item.packed ? "done" : ""}">${escapeHtml(item.name)}</span></label><div style="display:flex;gap:6px;">${right}</div></div>`;
    }).join("");
    return `<div class="card"><div class="card-head" style="margin-bottom:4px;"><h2>${escapeHtml(cleanTitleText(cat.title))}</h2><span class="metric-chip">${packed}/${total} packed</span></div><div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${pct}%;"></div></div><div>${rows || `<p class="muted-text">None in filter.</p>`}</div><div class="add-potluck-form"><div class="add-potluck-row"><input type="text" id="new-gear-input-${cIdx}" data-enter-action="addGearItem(${cIdx},true)" placeholder="Add gear & press Enter..." /><button type="button" class="btn-small primary" onclick="addGearItem(${cIdx},true)">Bring</button><button type="button" class="btn-small" onclick="addGearItem(${cIdx},false)">Need</button></div></div></div>`;
  }).join("");

  document.getElementById("personal-packing-heading").textContent = `${h.shortName} Personal Packing`;
  const personal = hLists.personalPacking || [];
  document.getElementById("personal-packing-list").innerHTML = personal.length ? personal.map((item) => `
    <div class="swipe-wrap"><div class="swipe-bg">Delete</div><div class="swipe-fg" data-swipe-kind="pack" data-id="${item.id}">
      <div class="check-row"><label class="check-label-wrap"><input type="checkbox" ${item.checked ? "checked" : ""} onchange="togglePersonalPackItem('${item.id}')" /><span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span></label><button type="button" class="btn-small icon-only" onclick="deletePersonalPackItem('${item.id}')">${ICONS.close}</button></div>
    </div></div>
  `).join("") : `<p class="muted-text">Personal list empty.</p>`;
}
function claimGearItem(c, i) { getActiveEvent().packingCategories[c].items[i].claimedBy = getCurrentHousehold().shortName; saveEventsData(); renderActiveEvent(); }
function releaseGearItem(c, i) { const it = getActiveEvent().packingCategories[c].items[i]; it.claimedBy = ""; it.packed = false; saveEventsData(); renderActiveEvent(); }
function toggleGearPacked(c, i) { const it = getActiveEvent().packingCategories[c].items[i]; if (!it.claimedBy) it.claimedBy = getCurrentHousehold().shortName; it.packed = !it.packed; saveEventsData(); renderActiveEvent(); }
function addGearItem(cIdx, claimNow) { const cat = getActiveEvent().packingCategories?.[cIdx], inp = document.getElementById(`new-gear-input-${cIdx}`); const name = inp?.value.trim(); if (!cat || !name) return; cat.items.push({ id: "gear_" + Date.now(), name, claimedBy: claimNow ? getCurrentHousehold().shortName : "", packed: false }); saveEventsData(); renderActiveEvent(); document.getElementById(`new-gear-input-${cIdx}`)?.focus(); }
function addPersonalPackItem() { const inp = document.getElementById("new-personal-pack-input"), text = inp?.value.trim(); if (!text) return; getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).personalPacking.push({ id: "pp_" + Date.now(), text, checked: false }); inp.value = ""; saveEventsData(); renderListsTab(); document.getElementById("new-personal-pack-input")?.focus(); }
function togglePersonalPackItem(id) { const it = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id).personalPacking.find((x) => x.id === id); if (it) { it.checked = !it.checked; saveEventsData(); renderListsTab(); } }
function deletePersonalPackItem(id) { const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id); hLists.personalPacking = hLists.personalPacking.filter((x) => x.id !== id); saveEventsData(); renderListsTab(); }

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
function renderManageEventsTab() {
  const sorted = getSortedEvents(true);
  document.getElementById("manage-events-list").innerHTML = sorted.map((ev) => {
    const manualArch = Boolean(ev.archived), autoArch = isEventArchived(ev), isArch = manualArch || autoArch;
    return `
      <div class="travel-card">
        <div class="meal-slot-top">
          <div>
            <div class="member-name">${escapeHtml(ev.title)} ${ev.id === activeEventId ? `<span class="diet-mini">Active</span>` : ""} ${isArch ? `<span class="chef-pill">${manualArch ? "Archived" : "Auto-Archived"}</span>` : ""}</div>
            <div class="member-sub">${formatDateRangeDisplay(ev.startDate, ev.endDate)} · ${ALL_THEMES[ev.theme]?.label || ev.theme}</div>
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
  }).join("");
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
  ev.archived = !ev.archived; saveEventsData(); renderActiveEvent();
}
function deleteEventById(id) {
  if (events.length <= 1 || !confirm("Delete this gathering permanently?")) return;
  events = events.filter((e) => e.id !== id);
  if (activeEventId === id) { activeEventId = getSortedEvents(true)[0].id; localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId); }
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
  document.getElementById("admin-roles-list").innerHTML = households.map((h) => `
    <div class="potluck-item-row">
      <div><div class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</div><div class="member-sub">${escapeHtml(h.shortName)}</div></div>
      <select style="width:auto;padding:5px 10px;font-weight:700;" onchange="changeHouseholdRole('${h.id}',this.value)"><option value="Admin" ${h.role === "Admin" ? "selected" : ""}>Admin</option><option value="Member" ${h.role === "Member" ? "selected" : ""}>Member</option></select>
    </div>
  `).join("");
  if (typeof updateAdminPinCard === "function") updateAdminPinCard();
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
    const inp = e.target.closest("input[data-enter-action]");
    if (!inp) return;
    e.preventDefault();
    new Function(inp.getAttribute("data-enter-action"))();
  });
});