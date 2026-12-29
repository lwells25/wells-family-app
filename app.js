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

// Crisp monochrome SVG icons & subtle hero watermarks
const ICONS = {
  calendar: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  users: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  edit: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  close: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  thumb: `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>`
};

const THEME_WATERMARKS = {
  thanksgiving: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  christmas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 19 10 15 10 20 17 4 17 9 10 5 10 12 2"/><line x1="12" y1="17" x2="12" y2="22"/></svg>`,
  july4: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  camping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/></svg>`,
  summer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>`,
  lake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
  birthday: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3"/></svg>`,
  baptism: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  orangeday: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 5V2"/><path d="M12 5c2.5-2 5-1.5 6 0-1.5 1.5-3.5 1.5-6 0Z"/></svg>`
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

let selectedMealDay = "all";
let potluckFilter = "all";
let openMealEditorKey = null;
let newPotluckItemDietary = {};

let itinerarySubview = "schedule";
let selectedItineraryDay = "all";
let openTravelEditorHouseholdId = null;
let openAddActivityDay = null;
let openScheduleIdeaId = null;

let listsSubview = "grocery";
let packingFilter = "all";
let openIngredientDishKey = null;

// ===== HELPERS =====
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Strips leading emoji prefixes from any legacy saved category titles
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
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return h.name.slice(0, 2).toUpperCase();
}

function toggleTooltip(event, wrapEl) {
  event.stopPropagation();
  const wasOpen = wrapEl.classList.contains("open");
  document.querySelectorAll(".tip-wrap.open").forEach((el) => el.classList.remove("open"));
  if (!wasOpen) wrapEl.classList.add("open");
}

function renderTipHtml(htmlText) {
  return `
    <span class="tip-wrap" onclick="toggleTooltip(event, this)">
      <button type="button" class="tip-btn" aria-label="Info">?</button>
      <span class="tip-bubble">${htmlText}</span>
    </span>
  `;
}

// ===== DARK / LIGHT MODE =====
function loadColorMode() {
  const saved = localStorage.getItem(STORAGE_KEY_COLOR_MODE);
  colorMode = saved === "light" ? "light" : "dark";
  applyColorMode();
}

function applyColorMode() {
  document.documentElement.setAttribute("data-mode", colorMode);
  const btn = document.getElementById("mode-toggle-btn");
  if (!btn) return;

  if (colorMode === "dark") {
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2m-7.07-14.93 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
      </svg>
    `;
    btn.title = "Switch to Light Mode";
  } else {
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
      </svg>
    `;
    btn.title = "Switch to Dark Mode";
  }
}

function toggleColorMode() {
  colorMode = colorMode === "dark" ? "light" : "dark";
  localStorage.setItem(STORAGE_KEY_COLOR_MODE, colorMode);
  applyColorMode();
}

// ===== DATA LOADING & MIGRATION =====
function loadFamilyData() {
  const saved = localStorage.getItem(STORAGE_KEY_FAMILY_DATA);
  if (saved) {
    households = JSON.parse(saved);
  } else {
    households = JSON.parse(JSON.stringify(DEFAULT_HOUSEHOLDS));
    saveFamilyData();
  }

  const savedHousehold = localStorage.getItem(STORAGE_KEY_HOUSEHOLD);
  if (savedHousehold && households.some((h) => h.name === savedHousehold)) {
    selectedHouseholdName = savedHousehold;
  } else {
    selectedHouseholdName = households[0].name;
  }
}

function saveFamilyData() {
  localStorage.setItem(STORAGE_KEY_FAMILY_DATA, JSON.stringify(households));
}

function loadEventsData() {
  const saved = localStorage.getItem(STORAGE_KEY_EVENTS);
  if (saved) {
    events = JSON.parse(saved);
    upgradeSavedEventsData();
  } else {
    events = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
    events.forEach((ev) => ensureEventLogisticsFields(ev));
    saveEventsData();
  }

  const savedActiveId = localStorage.getItem(STORAGE_KEY_ACTIVE_EVENT_ID);
  if (savedActiveId && events.some((e) => e.id === savedActiveId)) {
    activeEventId = savedActiveId;
  } else {
    activeEventId = events[0].id;
    localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
  }
}

function upgradeSavedEventsData() {
  let changed = false;
  const defaultTg = DEFAULT_EVENTS[0];

  events.forEach((ev) => {
    if (ev.id === "evt-thanksgiving-2026" && defaultTg) {
      if (!ev.itineraryDays) {
        ev.itineraryDays = JSON.parse(JSON.stringify(defaultTg.itineraryDays));
        changed = true;
      }
      if (!ev.travelPlans) {
        ev.travelPlans = JSON.parse(JSON.stringify(defaultTg.travelPlans));
        changed = true;
      }
      if (!ev.roomAssignments) {
        ev.roomAssignments = JSON.parse(JSON.stringify(defaultTg.roomAssignments));
        changed = true;
      }
      if (!ev.ideasBoard) {
        ev.ideasBoard = JSON.parse(JSON.stringify(defaultTg.ideasBoard));
        changed = true;
      }
      if (!ev.packingCategories) {
        ev.packingCategories = JSON.parse(JSON.stringify(defaultTg.packingCategories));
        changed = true;
      }
    }
    if (ensureEventLogisticsFields(ev)) changed = true;
  });

  if (changed) saveEventsData();
}

function ensureEventLogisticsFields(ev) {
  let touched = false;
  const dates = buildDateList(ev.startDate, ev.endDate);

  if (!ALL_THEMES[ev.theme]) {
    ev.theme = "thanksgiving";
    touched = true;
  }

  (ev.communalLists || []).forEach((list, lIdx) => {
    (list.items || []).forEach((item, iIdx) => {
      if (!item.id) {
        item.id = `pi_${lIdx}_${iIdx}_${Date.now()}`;
        touched = true;
      }
    });
  });

  if (!Array.isArray(ev.itineraryDays)) {
    ev.itineraryDays = dates.map((d) => ({ date: d, items: [] }));
    touched = true;
  } else {
    const existingMap = {};
    ev.itineraryDays.forEach((d) => (existingMap[d.date] = d.items || []));
    if (
      ev.itineraryDays.length !== dates.length ||
      ev.itineraryDays.some((d, i) => d.date !== dates[i])
    ) {
      ev.itineraryDays = dates.map((d) => ({ date: d, items: existingMap[d] || [] }));
      touched = true;
    }
  }

  if (!ev.travelPlans || typeof ev.travelPlans !== "object") {
    ev.travelPlans = {};
    touched = true;
  }

  households.forEach((h) => {
    const plan = ev.travelPlans[h.id];
    if (!plan) {
      ev.travelPlans[h.id] = {
        attending: true,
        arrivalDate: ev.startDate,
        arrivalNote: "",
        departureDate: ev.endDate,
        departureNote: ""
      };
      touched = true;
    } else {
      if (plan.arrivalDate < ev.startDate || plan.arrivalDate > ev.endDate) {
        plan.arrivalDate = ev.startDate;
        touched = true;
      }
      if (plan.departureDate < plan.arrivalDate || plan.departureDate > ev.endDate) {
        plan.departureDate = ev.endDate;
        touched = true;
      }
    }
  });

  if (!ev.roomAssignments || typeof ev.roomAssignments !== "object") {
    ev.roomAssignments = {};
    touched = true;
  }
  households.forEach((h) => {
    if (ev.roomAssignments[h.id] === undefined) {
      ev.roomAssignments[h.id] = "TBD";
      touched = true;
    }
  });

  if (!Array.isArray(ev.ideasBoard)) {
    ev.ideasBoard = [];
    touched = true;
  }

  if (!Array.isArray(ev.packingCategories)) {
    ev.packingCategories = [
      { id: "pack-games", title: "Games & Entertainment", items: [] },
      { id: "pack-gear", title: "Bedding & Misc Gear", items: [] }
    ];
    touched = true;
  }

  if (!ev.householdLists || typeof ev.householdLists !== "object") {
    ev.householdLists = {};
    touched = true;
  }

  households.forEach((h) => {
    if (!ev.householdLists[h.id]) {
      ev.householdLists[h.id] = {
        checkedAutoKeys: {},
        dishIngredients: {},
        customGroceries: [],
        personalPacking: []
      };
      touched = true;
    }
  });

  return touched;
}

function saveEventsData() {
  localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
}

function getActiveEvent() {
  return events.find((e) => e.id === activeEventId) || events[0];
}

function getCurrentHousehold() {
  return households.find((h) => h.name === selectedHouseholdName) || households[0];
}

function getHouseholdListState(ev, householdId) {
  ensureEventLogisticsFields(ev);
  return ev.householdLists[householdId];
}

// ===== DATE, AGE & ATTENDANCE HELPERS =====
function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatShortDay(dateStr) {
  return parseLocalDate(dateStr).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function formatDateRangeDisplay(startStr, endStr) {
  return `${formatShortDay(startStr)} – ${formatShortDay(endStr)}`;
}

function buildDateList(startStr, endStr) {
  if (!startStr || !endStr) return [];
  const start = parseLocalDate(startStr);
  const end = parseLocalDate(endStr);
  if (end < start) return [startStr];

  const dates = [];
  const cursor = new Date(start);
  while (cursor <= end && dates.length < 14) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const d = String(cursor.getDate()).padStart(2, "0");
    dates.push(`${y}-${m}-${d}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function calculateAge(birthdateStr) {
  const [y, m, d] = birthdateStr.split("-").map(Number);
  const today = new Date();
  let age = today.getFullYear() - y;
  const monthDiff = today.getMonth() + 1 - m;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) age--;
  return age;
}

function formatBirthdate(birthdateStr) {
  return parseLocalDate(birthdateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getNextBirthdayInfo(birthdateStr) {
  const [y, m, d] = birthdateStr.split("-").map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let nextYear = today.getFullYear();
  let nextDate = new Date(nextYear, m - 1, d);
  if (nextDate < today) {
    nextYear++;
    nextDate = new Date(nextYear, m - 1, d);
  }

  const daysUntil = Math.round((nextDate - today) / (1000 * 60 * 60 * 24));
  const turningAge = nextYear - y;
  const shortDate = nextDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return { daysUntil, turningAge, shortDate };
}

function getCountdownText(startStr, endStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = parseLocalDate(startStr);
  const end = parseLocalDate(endStr);
  end.setHours(23, 59, 59, 999);

  if (today < start) {
    const diffDays = Math.ceil((start - today) / (1000 * 60 * 60 * 24));
    return `In ${diffDays}d`;
  } else if (today <= end) {
    return "Live Now";
  }
  return "Past Trip";
}

function getAttendanceStats(ev, specificDate = null) {
  const activeHouseholds = households.filter((h) => {
    const plan = ev.travelPlans?.[h.id];
    if (!plan) return true;
    if (plan.attending === false) return false;
    if (specificDate && specificDate !== "all") {
      return specificDate >= plan.arrivalDate && specificDate <= plan.departureDate;
    }
    return true;
  });

  const members = activeHouseholds.flatMap((h) =>
    h.members.map((m) => ({ ...m, age: calculateAge(m.birthdate) }))
  );

  const adults = members.filter((m) => m.age >= 18).length;
  const kids = members.filter((m) => m.age >= 3 && m.age < 18).length;
  const toddlers = members.filter((m) => m.age < 3).length;
  const adultEquiv = Math.round((adults * 1.0 + kids * 0.7 + toddlers * 0.25) * 10) / 10;

  return {
    householdCount: activeHouseholds.length,
    total: members.length,
    adults,
    kids,
    toddlers,
    adultEquiv,
    members
  };
}

// ===== NAVIGATION & TOP DROPDOWNS =====
function navigateToView(tabKey) {
  currentTab = tabKey;

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabKey}`);
  });

  document.querySelectorAll(".bottom-nav .nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabKey);
  });

  document.querySelectorAll("#nav-dropdown .dropdown-item").forEach((item) => {
    item.classList.toggle("active", item.getAttribute("data-jump") === tabKey);
  });

  // Restore saved event theme if leaving Setup without saving a live preview
  if (tabKey !== "setup") {
    document.documentElement.setAttribute("data-theme", getActiveEvent().theme);
  }

  if (tabKey === "setup") {
    initEventSetupPage("edit");
  } else if (tabKey === "admin") {
    renderAdminControlsTab();
  }

  closeAllDropdowns();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeAllDropdowns() {
  document.getElementById("profile-dropdown")?.classList.remove("open");
  document.getElementById("nav-dropdown")?.classList.remove("open");
  document.querySelectorAll(".tip-wrap.open").forEach((el) => el.classList.remove("open"));
}

function renderProfileDropdown() {
  const myHousehold = getCurrentHousehold();
  document.getElementById("profile-menu-btn").textContent = getHouseholdInitials(myHousehold);

  const isAdmin = myHousehold.role === "Admin";
  const adminMenu = document.getElementById("admin-menu-items");
  if (adminMenu) adminMenu.style.display = isAdmin ? "block" : "none";

  if (!isAdmin && (currentTab === "setup" || currentTab === "admin")) {
    navigateToView("home");
  }

  document.getElementById("profile-dropdown-list").innerHTML = households
    .map((h) => {
      const isSelected = h.id === myHousehold.id;
      return `
        <button
          type="button"
          class="dropdown-item ${isSelected ? "active" : ""}"
          onclick="selectHouseholdProfile('${escapeHtml(h.name)}')"
        >
          <span class="dropdown-item-left">
            <span class="status-dot"></span>
            <span>${escapeHtml(formatFamilyTitle(h.name))}</span>
          </span>
          <span class="muted-text" style="font-size: 11px;">${escapeHtml(h.shortName)}</span>
        </button>
      `;
    })
    .join("");
}

function selectHouseholdProfile(householdName) {
  selectedHouseholdName = householdName;
  localStorage.setItem(STORAGE_KEY_HOUSEHOLD, householdName);
  openIngredientDishKey = null;
  closeAllDropdowns();
  renderActiveEvent();
}

// ===== HOME HUB & EVENT SWITCHER =====
function renderEventSwitcher() {
  const switcher = document.getElementById("event-switcher");
  switcher.innerHTML = events
    .map(
      (ev) =>
        `<option value="${ev.id}" ${ev.id === activeEventId ? "selected" : ""}>${escapeHtml(ev.title)}</option>`
    )
    .join("");
}

function renderActiveEvent() {
  const ev = getActiveEvent();
  ensureEventLogisticsFields(ev);

  const myHousehold = getCurrentHousehold();
  const stats = getAttendanceStats(ev, null);
  const totalFamily = households.reduce((s, h) => s + h.members.length, 0);
  const themeObj = ALL_THEMES[ev.theme] || ALL_THEMES.thanksgiving;

  document.documentElement.setAttribute("data-theme", ev.theme);
  document.getElementById("nav-family-count").textContent = totalFamily;

  document.getElementById("welcome-family-heading").textContent =
    `Welcome, ${formatFamilyTitle(myHousehold.name)}`;
  document.getElementById("role-badge").textContent = myHousehold.role;

  // Hero Card with subtle vector watermark
  document.getElementById("hero-watermark").innerHTML =
    THEME_WATERMARKS[ev.theme] || THEME_WATERMARKS.thanksgiving;
  document.getElementById("event-theme-badge").textContent = themeObj.label;
  document.getElementById("event-title").textContent = ev.title;
  document.getElementById("event-countdown").textContent =
    getCountdownText(ev.startDate, ev.endDate);
  document.getElementById("event-meta").innerHTML = `
    <span class="hero-meta-item">${ICONS.calendar} ${formatDateRangeDisplay(ev.startDate, ev.endDate)}</span>
    <span class="hero-meta-item">${ICONS.users} ${stats.total}/${totalFamily}</span>
  `;

  // 2x2 Logistics Tiles
  document.getElementById("location-name").textContent =
    ev.locationName || ev.address || "Set Location";
  document.getElementById("location-wifi").textContent =
    ev.wifiInfo || "None listed";
  document.getElementById("location-notes").textContent =
    ev.checkinNotes || "Standard arrival";
  document.getElementById("location-rooms").textContent =
    ev.roomAssignments?.[myHousehold.id] || ev.roomNotes || "TBD";

  const mapQuery = encodeURIComponent(ev.address || ev.locationName || "Utah");
  document.getElementById("navigate-btn").href =
    `https://maps.google.com/?q=${mapQuery}`;

  renderProfileDropdown();
  renderEventSwitcher();
  renderHouseholdCommitments();
  renderMealsTab();
  renderItineraryTab();
  renderListsTab();
  renderFamilyDirectory(document.getElementById("family-search")?.value || "");
  if (currentTab === "admin") renderAdminControlsTab();
}

function copyWifiInfo() {
  const ev = getActiveEvent();
  if (!ev.wifiInfo) return;
  navigator.clipboard?.writeText(ev.wifiInfo);
  const label = document.getElementById("wifi-tile-label");
  label.textContent = "Copied";
  setTimeout(() => {
    label.textContent = "Wi-Fi";
  }, 1600);
}

function renderHouseholdCommitments() {
  const ev = getActiveEvent();
  const household = getCurrentHousehold();
  if (!household) return;

  const shortName = household.shortName;
  const rows = [];
  let mealCount = 0;
  let potluckCount = 0;
  let gearCount = 0;

  const plan = ev.travelPlans?.[household.id];
  if (plan) {
    rows.push(
      plan.attending === false
        ? `<span class="tag-label">Travel</span><span class="muted-text">Not attending</span>`
        : `<span class="tag-label">Travel</span><strong>${formatShortDay(plan.arrivalDate)} – ${formatShortDay(plan.departureDate)}</strong>${plan.arrivalNote ? ` <span class="muted-text">· ${escapeHtml(plan.arrivalNote)}</span>` : ""}`
    );
  }

  (ev.mealDays || []).forEach((day) => {
    ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
      const slot = day[slotKey];
      if (slot && slot.mode === "single" && slot.chef === shortName) {
        mealCount++;
        const label = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
        rows.push(
          `<span class="tag-label">${label}</span><strong>${escapeHtml(slot.dish || "Assigned Meal")}</strong> <span class="muted-text">· ${formatShortDay(day.date)}</span>`
        );
      }
    });
  });

  (ev.communalLists || []).forEach((list) => {
    list.items.forEach((item) => {
      if (item.claimedBy === shortName) {
        potluckCount++;
        rows.push(
          `<span class="tag-label">Potluck</span><strong>${escapeHtml(item.name)}</strong> <span class="muted-text">· ${escapeHtml(list.title)}</span>`
        );
      }
    });
  });

  (ev.packingCategories || []).forEach((cat) => {
    (cat.items || []).forEach((gear) => {
      if (gear.claimedBy === shortName) {
        gearCount++;
        rows.push(
          `<span class="tag-label">Gear</span><strong>${escapeHtml(gear.name)}</strong> ${gear.packed ? `<span class="packed-pill">Packed</span>` : ""}`
        );
      }
    });
  });

  document.getElementById("commitments-chips").innerHTML = `
    <span class="metric-chip accent">${mealCount} Meals</span>
    <span class="metric-chip accent">${potluckCount} Potluck</span>
    <span class="metric-chip accent">${gearCount} Gear</span>
  `;

  document.getElementById("commitments-list").innerHTML = rows
    .map((r) => `<div class="commitment-item" style="font-size: 13px;">${r}</div>`)
    .join("");
}

// ===== MEALS & POTLUCK TAB =====
function renderDietBadgesHtml(tags) {
  if (!tags || tags.length === 0) return "";
  return `<span class="diet-badges-inline">${tags
    .map((t) => `<span class="diet-mini">${escapeHtml(t)}</span>`)
    .join("")}</span>`;
}

function renderMealsTab() {
  const ev = getActiveEvent();
  if (!ev) return;

  const validDates = (ev.mealDays || []).map((d) => d.date);
  if (selectedMealDay !== "all" && !validDates.includes(selectedMealDay)) {
    selectedMealDay = "all";
  }

  renderMealsSummaryBanner(ev);
  renderMealsDayStrip(ev);
  renderDailyMealCards(ev);
  renderCommunalPotluckLists(ev);
}

function renderMealsSummaryBanner(ev) {
  const stats = getAttendanceStats(ev, selectedMealDay);
  const dietCounts = {};
  DIETARY_OPTIONS.forEach((d) => (dietCounts[d] = 0));
  stats.members.forEach((m) => {
    (m.dietary || []).forEach((tag) => {
      if (dietCounts[tag] !== undefined) dietCounts[tag]++;
    });
  });

  const dietChips = DIETARY_OPTIONS.filter((t) => dietCounts[t] > 0)
    .map((t) => `<span class="metric-chip">${dietCounts[t]} ${t}</span>`)
    .join("");

  const tipHtml = renderTipHtml(
    `<strong>Serving Formula:</strong><br>Adult (18+) = 1.0 · Kid (3–17) = 0.7 · Under 3 = 0.25<br><br><strong>Dietary Key:</strong><br>GF Gluten-Free · DF Dairy-Free · NF Nut-Free · V Vegetarian`
  );

  document.getElementById("meals-headcount-summary").innerHTML = `
    <div class="card-head" style="margin-bottom: 8px;">
      <h2>Portion Target</h2>
      ${tipHtml}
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
    ...days.map(
      (d) =>
        `<button type="button" class="day-pill ${selectedMealDay === d.date ? "active" : ""}" onclick="setMealDayFilter('${d.date}')">${formatShortDay(d.date)}</button>`
    )
  ].join("");
}

function setMealDayFilter(dayVal) {
  selectedMealDay = dayVal;
  renderMealsTab();
}

function renderDailyMealCards(ev) {
  const household = getCurrentHousehold();
  const myShort = household.shortName;
  const isAdmin = household.role === "Admin";
  const container = document.getElementById("meals-daily-list");
  const days = ev.mealDays || [];

  const slotTitles = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner"
  };

  container.innerHTML = days
    .map((day, dayIdx) => {
      if (selectedMealDay !== "all" && day.date !== selectedMealDay) return "";
      const dayStats = getAttendanceStats(ev, day.date);

      const slotsHtml = ["breakfast", "lunch", "dinner"]
        .map((slotKey) => {
          const slot = day[slotKey];
          const editorKey = `${dayIdx}-${slotKey}`;
          const isEditing = openMealEditorKey === editorKey;

          if (slot.mode === "none") {
            return `
              <div class="meal-slot-row">
                <div class="meal-slot-top">
                  <div>
                    <div class="meal-type-label">${slotTitles[slotKey]}</div>
                    <div class="muted-text">${escapeHtml(slot.dish || "On your own")}</div>
                  </div>
                  <span class="chef-pill">Free</span>
                </div>
              </div>
            `;
          }

          if (slot.mode === "communal") {
            return `
              <div class="meal-slot-row">
                <div class="meal-slot-top">
                  <div>
                    <div class="meal-type-label">${slotTitles[slotKey]}</div>
                    <div class="meal-dish-title">${escapeHtml(slot.dish || "Potluck")}</div>
                  </div>
                  <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn-small" onclick="scrollToPotluckLists()">Potluck List</button>
                    ${
                      isAdmin
                        ? `<button type="button" class="btn-small icon-only" title="Edit" onclick="toggleMealEditor('${editorKey}')">${isEditing ? ICONS.close : ICONS.edit}</button>`
                        : ""
                    }
                  </div>
                </div>
                ${slot.note ? `<div class="portion-note-box">${escapeHtml(slot.note)}</div>` : ""}
                ${isEditing ? renderMealSlotEditorHtml(dayIdx, slotKey, slot, isAdmin, true) : ""}
              </div>
            `;
          }

          const isMine = slot.chef === myShort;
          const isOpen = !slot.chef;

          return `
            <div class="meal-slot-row ${isMine ? "mine" : ""}">
              <div class="meal-slot-top">
                <div>
                  <div class="meal-type-label">${slotTitles[slotKey]}</div>
                  <div class="meal-dish-title">
                    ${escapeHtml(slot.dish || (isOpen ? "Open Slot" : "Dish TBD"))}
                    ${renderDietBadgesHtml(slot.dietary)}
                  </div>
                </div>
                <span class="chef-pill ${isMine ? "mine" : ""}">
                  ${isOpen ? "Open" : escapeHtml(slot.chef)}
                </span>
              </div>

              ${slot.note ? `<div class="portion-note-box">${escapeHtml(slot.note)}</div>` : ""}

              <div class="meal-actions-row">
                ${
                  isOpen
                    ? `<button type="button" class="btn-small primary" onclick="claimSingleMeal(${dayIdx}, '${slotKey}')">Claim</button>`
                    : ""
                }
                ${
                  isMine || isAdmin || isOpen
                    ? `<button type="button" class="btn-small" onclick="toggleMealEditor('${editorKey}')">${isEditing ? "Close" : "Edit"}</button>`
                    : ""
                }
                ${
                  isMine
                    ? `<button type="button" class="btn-small danger" onclick="releaseSingleMeal(${dayIdx}, '${slotKey}')">Release</button>`
                    : ""
                }
              </div>
              ${isEditing ? renderMealSlotEditorHtml(dayIdx, slotKey, slot, isAdmin, false) : ""}
            </div>
          `;
        })
        .join("");

      return `
        <div class="card">
          <div class="card-head">
            <h2>${formatShortDay(day.date)}</h2>
            <span class="metric-chip">${dayStats.total} here · ~${dayStats.adultEquiv} srv</span>
          </div>
          ${slotsHtml}
        </div>
      `;
    })
    .join("");
}

function renderMealSlotEditorHtml(dayIdx, slotKey, slot, isAdmin, isCommunal) {
  const householdOptions = [
    `<option value="">-- Open Slot --</option>`,
    ...households.map(
      (h) =>
        `<option value="${escapeHtml(h.shortName)}" ${slot.chef === h.shortName ? "selected" : ""}>${escapeHtml(h.name)}</option>`
    )
  ].join("");

  const dietToggles = DIETARY_OPTIONS.map((tag) => {
    const active = (slot.dietary || []).includes(tag);
    return `<button type="button" class="diet-tag ${active ? "active" : ""}" onclick="toggleSingleMealDiet(${dayIdx}, '${slotKey}', '${tag}')">${tag}</button>`;
  }).join("");

  return `
    <div class="meal-editor-box">
      <input
        type="text"
        id="edit-dish-${dayIdx}-${slotKey}"
        value="${escapeHtml(slot.dish || "")}"
        placeholder="Dish name..."
      />
      ${!isCommunal && isAdmin ? `<select id="edit-chef-${dayIdx}-${slotKey}">${householdOptions}</select>` : ""}
      ${!isCommunal ? `<div class="dietary-row">${dietToggles}</div>` : ""}
      <textarea
        id="edit-note-${dayIdx}-${slotKey}"
        rows="2"
        placeholder="Portion note (e.g., 5 lbs beef worked well)..."
      >${escapeHtml(slot.note || "")}</textarea>
      <button type="button" class="btn-small primary" onclick="saveSingleMealEdits(${dayIdx}, '${slotKey}', ${isCommunal})">Save</button>
    </div>
  `;
}

function claimSingleMeal(dayIdx, slotKey) {
  const slot = getActiveEvent().mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;
  slot.chef = getCurrentHousehold().shortName;
  openMealEditorKey = `${dayIdx}-${slotKey}`;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function releaseSingleMeal(dayIdx, slotKey) {
  const slot = getActiveEvent().mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;
  slot.chef = "";
  if (openMealEditorKey === `${dayIdx}-${slotKey}`) openMealEditorKey = null;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function toggleMealEditor(editorKey) {
  openMealEditorKey = openMealEditorKey === editorKey ? null : editorKey;
  renderMealsTab();
}

function toggleSingleMealDiet(dayIdx, slotKey, tag) {
  const slot = getActiveEvent().mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;

  const dishEl = document.getElementById(`edit-dish-${dayIdx}-${slotKey}`);
  const noteEl = document.getElementById(`edit-note-${dayIdx}-${slotKey}`);
  if (dishEl) slot.dish = dishEl.value;
  if (noteEl) slot.note = noteEl.value;

  slot.dietary = slot.dietary || [];
  slot.dietary = slot.dietary.includes(tag)
    ? slot.dietary.filter((t) => t !== tag)
    : [...slot.dietary, tag];

  saveEventsData();
  renderMealsTab();
}

function saveSingleMealEdits(dayIdx, slotKey, isCommunal) {
  const slot = getActiveEvent().mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;

  const dishEl = document.getElementById(`edit-dish-${dayIdx}-${slotKey}`);
  const noteEl = document.getElementById(`edit-note-${dayIdx}-${slotKey}`);
  const chefEl = document.getElementById(`edit-chef-${dayIdx}-${slotKey}`);

  if (dishEl) slot.dish = dishEl.value.trim();
  if (noteEl) slot.note = noteEl.value.trim();
  if (!isCommunal) {
    if (chefEl) slot.chef = chefEl.value;
    else if (!slot.chef) slot.chef = getCurrentHousehold().shortName;
  }

  openMealEditorKey = null;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function scrollToPotluckLists() {
  document.getElementById("potluck-lists-anchor")?.scrollIntoView({ behavior: "smooth" });
}

// ===== COMMUNAL POTLUCK LISTS =====
function renderCommunalPotluckLists(ev) {
  document.getElementById("potluck-filter-pills").innerHTML = [
    { key: "all", label: "All" },
    { key: "open", label: "Open" },
    { key: "mine", label: "Mine" }
  ]
    .map(
      (f) =>
        `<button type="button" class="day-pill ${potluckFilter === f.key ? "active" : ""}" style="padding: 4px 10px;" onclick="setPotluckFilter('${f.key}')">${f.label}</button>`
    )
    .join("");

  const lists = ev.communalLists || [];
  const container = document.getElementById("meals-communal-lists");
  const household = getCurrentHousehold();
  const myShort = household.shortName;
  const isAdmin = household.role === "Admin";

  if (lists.length === 0) {
    container.innerHTML = `<div class="card"><p class="muted-text">No potluck categories yet. Add one in Admin Controls.</p></div>`;
    return;
  }

  container.innerHTML = lists
    .map((list, listIdx) => {
      const total = list.items.length;
      const claimedCount = list.items.filter((i) => i.claimedBy).length;
      const pct = total ? Math.round((claimedCount / total) * 100) : 0;
      const draftTags = newPotluckItemDietary[list.id] || [];

      const rowsHtml = list.items
        .map((item, itemIdx) => {
          const isOpen = !item.claimedBy;
          const isMine = item.claimedBy === myShort;

          if (potluckFilter === "open" && !isOpen) return "";
          if (potluckFilter === "mine" && !isMine) return "";

          let rightHtml = "";
          if (isOpen) {
            rightHtml = `<button type="button" class="btn-small primary" onclick="claimPotluckItem(${listIdx}, ${itemIdx})">Claim</button>`;
          } else if (isMine) {
            rightHtml = `<button type="button" class="btn-small danger" onclick="releasePotluckItem(${listIdx}, ${itemIdx})">Release</button>`;
          } else {
            rightHtml = `
              <span class="chef-pill">${escapeHtml(item.claimedBy)}</span>
              ${isAdmin ? `<button type="button" class="btn-small icon-only" title="Clear" onclick="releasePotluckItem(${listIdx}, ${itemIdx})">${ICONS.close}</button>` : ""}
            `;
          }

          const dietToggles =
            isMine || isAdmin
              ? `<div class="dietary-row" style="margin-top: 4px;">
                  ${DIETARY_OPTIONS.map((tag) => {
                    const active = (item.dietary || []).includes(tag);
                    return `<button type="button" class="diet-tag ${active ? "active" : ""}" onclick="togglePotluckItemDiet(${listIdx}, ${itemIdx}, '${tag}')">${tag}</button>`;
                  }).join("")}
                </div>`
              : "";

          return `
            <div class="potluck-item-row">
              <div style="flex: 1;">
                <div class="potluck-item-name">
                  ${escapeHtml(item.name)}
                  ${renderDietBadgesHtml(item.dietary)}
                </div>
                ${dietToggles}
              </div>
              <div style="display: flex; align-items: center; gap: 4px;">${rightHtml}</div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="card">
          <div class="card-head" style="margin-bottom: 4px;">
            <h2>${escapeHtml(cleanTitleText(list.title))}</h2>
            <span class="metric-chip">${claimedCount}/${total}</span>
          </div>
          <div class="progress-track" style="margin-bottom: 10px;">
            <div class="progress-fill" style="width: ${pct}%;"></div>
          </div>

          <div>${rowsHtml || `<p class="muted-text" style="padding: 8px 0;">No items in filter.</p>`}</div>

          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input type="text" id="new-item-name-${listIdx}" placeholder="Add item..." />
              <button type="button" class="btn-small primary" onclick="addPotluckItem(${listIdx}, true)">Claim</button>
              <button type="button" class="btn-small" onclick="addPotluckItem(${listIdx}, false)">Add Open</button>
            </div>
            <div class="dietary-row">
              ${DIETARY_OPTIONS.map((tag) => {
                const active = draftTags.includes(tag);
                return `<button type="button" class="diet-tag ${active ? "active" : ""}" onclick="toggleDraftPotluckDiet('${list.id}', '${tag}', ${listIdx})">${tag}</button>`;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function setPotluckFilter(val) {
  potluckFilter = val;
  renderMealsTab();
}

function claimPotluckItem(listIdx, itemIdx) {
  const item = getActiveEvent().communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;
  item.claimedBy = getCurrentHousehold().shortName;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function releasePotluckItem(listIdx, itemIdx) {
  const item = getActiveEvent().communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;
  item.claimedBy = "";
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function togglePotluckItemDiet(listIdx, itemIdx, tag) {
  const item = getActiveEvent().communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;
  item.dietary = item.dietary || [];
  item.dietary = item.dietary.includes(tag)
    ? item.dietary.filter((t) => t !== tag)
    : [...item.dietary, tag];
  saveEventsData();
  renderMealsTab();
}

function toggleDraftPotluckDiet(listId, tag, listIdx) {
  const inputEl = document.getElementById(`new-item-name-${listIdx}`);
  const typedVal = inputEl ? inputEl.value : "";
  const cur = newPotluckItemDietary[listId] || [];
  newPotluckItemDietary[listId] = cur.includes(tag)
    ? cur.filter((t) => t !== tag)
    : [...cur, tag];
  renderMealsTab();
  const restored = document.getElementById(`new-item-name-${listIdx}`);
  if (restored) restored.value = typedVal;
}

function addPotluckItem(listIdx, claimImmediately) {
  const list = getActiveEvent().communalLists?.[listIdx];
  const inputEl = document.getElementById(`new-item-name-${listIdx}`);
  const name = inputEl?.value.trim();
  if (!list || !name) return;

  list.items.push({
    id: "pi_" + Date.now(),
    name,
    claimedBy: claimImmediately ? getCurrentHousehold().shortName : "",
    dietary: [...(newPotluckItemDietary[list.id] || [])]
  });

  newPotluckItemDietary[list.id] = [];
  if (potluckFilter === "open" && claimImmediately) potluckFilter = "all";
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function createCommunalList() {
  const inputEl = document.getElementById("new-communal-title");
  const title = inputEl?.value.trim();
  if (!title) return;

  const ev = getActiveEvent();
  ev.communalLists = ev.communalLists || [];
  ev.communalLists.push({ id: "comm-" + Date.now(), title, items: [] });
  inputEl.value = "";
  saveEventsData();
  renderMealsTab();
  renderAdminControlsTab();
}

function deleteCommunalList(listIdx) {
  const ev = getActiveEvent();
  ev.communalLists.splice(listIdx, 1);
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
  renderAdminControlsTab();
}

// ===== ITINERARY TAB =====
function setItinerarySubview(subview) {
  itinerarySubview = subview;
  renderItineraryTab();
}

function setItineraryDayFilter(dayVal) {
  selectedItineraryDay = dayVal;
  renderItineraryTab();
}

function renderItineraryTab() {
  const ev = getActiveEvent();
  if (!ev) return;

  const keys = ["schedule", "arrivals", "rooms", "ideas"];
  document.querySelectorAll("#itinerary-subnav .subnav-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", keys[idx] === itinerarySubview);
  });
  keys.forEach((k) => {
    document.getElementById(`itin-panel-${k}`)?.classList.toggle("active", k === itinerarySubview);
  });

  const validDates = (ev.itineraryDays || []).map((d) => d.date);
  if (selectedItineraryDay !== "all" && !validDates.includes(selectedItineraryDay)) {
    selectedItineraryDay = "all";
  }

  renderItinerarySchedule(ev);
  renderArrivalsSection(ev);
  renderRoomsSection(ev);
  renderIdeasBoard(ev);
}

function renderItinerarySchedule(ev) {
  const days = ev.itineraryDays || [];
  const isAdmin = getCurrentHousehold().role === "Admin";

  document.getElementById("itin-day-strip").innerHTML = [
    `<button type="button" class="day-pill ${selectedItineraryDay === "all" ? "active" : ""}" onclick="setItineraryDayFilter('all')">All (${days.length})</button>`,
    ...days.map(
      (d) =>
        `<button type="button" class="day-pill ${selectedItineraryDay === d.date ? "active" : ""}" onclick="setItineraryDayFilter('${d.date}')">${formatShortDay(d.date)}</button>`
    )
  ].join("");

  document.getElementById("itin-schedule-list").innerHTML = days
    .map((day, dayIdx) => {
      if (selectedItineraryDay !== "all" && day.date !== selectedItineraryDay) return "";
      const dayStats = getAttendanceStats(ev, day.date);
      const isAdding = openAddActivityDay === day.date;

      const itemsHtml =
        (day.items || []).length === 0
          ? `<p class="muted-text" style="padding: 6px 0;">Open schedule</p>`
          : day.items
              .map(
                (act, actIdx) => `
                <div class="activity-row">
                  ${act.time ? `<span class="activity-time">${escapeHtml(act.time)}</span>` : ""}
                  <div class="activity-body">
                    <div class="activity-title">${escapeHtml(cleanTitleText(act.title))}</div>
                    ${act.note ? `<div class="activity-note">${escapeHtml(act.note)}</div>` : ""}
                  </div>
                  ${isAdmin ? `<button type="button" class="btn-small icon-only" title="Remove" onclick="deleteItineraryActivity(${dayIdx}, ${actIdx})">${ICONS.close}</button>` : ""}
                </div>
              `
              )
              .join("");

      const addHtml = isAdmin
        ? isAdding
          ? `
            <div class="inline-add-box">
              <div class="inline-add-row">
                <input type="text" id="new-act-time-${dayIdx}" placeholder="Time" style="max-width: 110px;" />
                <input type="text" id="new-act-title-${dayIdx}" placeholder="Activity..." />
              </div>
              <input type="text" id="new-act-note-${dayIdx}" placeholder="Optional note..." />
              <div class="meal-actions-row">
                <button type="button" class="btn-small primary" onclick="addItineraryActivity(${dayIdx})">Save</button>
                <button type="button" class="btn-small" onclick="toggleAddActivityForm(null)">Cancel</button>
              </div>
            </div>
          `
          : `<button type="button" class="add-member-toggle" onclick="toggleAddActivityForm('${day.date}')">Add Activity</button>`
        : "";

      return `
        <div class="card">
          <div class="card-head">
            <h2>${formatShortDay(day.date)}</h2>
            <span class="metric-chip">${dayStats.total} on-site</span>
          </div>
          ${itemsHtml}
          ${addHtml}
        </div>
      `;
    })
    .join("");
}

function toggleAddActivityForm(dateStr) {
  openAddActivityDay = openAddActivityDay === dateStr ? null : dateStr;
  renderItineraryTab();
}

function addItineraryActivity(dayIdx) {
  const day = getActiveEvent().itineraryDays?.[dayIdx];
  const title = document.getElementById(`new-act-title-${dayIdx}`)?.value.trim();
  if (!day || !title) return;

  day.items.push({
    id: "it-" + Date.now(),
    time: document.getElementById(`new-act-time-${dayIdx}`)?.value.trim() || "",
    title,
    note: document.getElementById(`new-act-note-${dayIdx}`)?.value.trim() || ""
  });

  openAddActivityDay = null;
  saveEventsData();
  renderItineraryTab();
}

function deleteItineraryActivity(dayIdx, actIdx) {
  getActiveEvent().itineraryDays?.[dayIdx]?.items.splice(actIdx, 1);
  saveEventsData();
  renderItineraryTab();
}

function renderArrivalsSection(ev) {
  const myHousehold = getCurrentHousehold();
  const isAdmin = myHousehold.role === "Admin";
  const dates = buildDateList(ev.startDate, ev.endDate);

  document.getElementById("itin-arrivals-list").innerHTML = households
    .map((h) => {
      const plan = ev.travelPlans?.[h.id] || {
        attending: true,
        arrivalDate: ev.startDate,
        arrivalNote: "",
        departureDate: ev.endDate,
        departureNote: ""
      };
      const isMine = h.id === myHousehold.id;
      const isEditing = openTravelEditorHouseholdId === h.id;
      const dateOpts = (sel) =>
        dates
          .map((d) => `<option value="${d}" ${d === sel ? "selected" : ""}>${formatShortDay(d)}</option>`)
          .join("");

      return `
        <div class="travel-card ${isMine ? "mine" : ""}">
          <div class="meal-slot-top">
            <div>
              <div class="member-name">${escapeHtml(formatFamilyTitle(h.name))} <span class="muted-text">(${h.members.length})</span></div>
              <div class="member-sub">
                ${
                  plan.attending === false
                    ? "Not attending"
                    : `${formatShortDay(plan.arrivalDate)} – ${formatShortDay(plan.departureDate)}${plan.arrivalNote ? ` · ${escapeHtml(plan.arrivalNote)}` : ""}`
                }
              </div>
            </div>
            ${
              (isMine || isAdmin) && !isEditing
                ? `<button type="button" class="btn-small icon-only" title="Edit travel" onclick="toggleTravelEditor('${h.id}')">${ICONS.edit}</button>`
                : ""
            }
          </div>
          ${
            isEditing
              ? `
                <div class="meal-editor-box">
                  <select id="travel-attending-${h.id}">
                    <option value="yes" ${plan.attending !== false ? "selected" : ""}>Attending</option>
                    <option value="no" ${plan.attending === false ? "selected" : ""}>Not Attending</option>
                  </select>
                  <div class="travel-edit-grid">
                    <select id="travel-arr-date-${h.id}">${dateOpts(plan.arrivalDate)}</select>
                    <select id="travel-dep-date-${h.id}">${dateOpts(plan.departureDate)}</select>
                  </div>
                  <input type="text" id="travel-arr-note-${h.id}" value="${escapeHtml(plan.arrivalNote || "")}" placeholder="Arrival note..." />
                  <input type="text" id="travel-dep-note-${h.id}" value="${escapeHtml(plan.departureNote || "")}" placeholder="Departure note..." />
                  <div class="meal-actions-row">
                    <button type="button" class="btn-small primary" onclick="saveHouseholdTravel('${h.id}')">Save</button>
                    <button type="button" class="btn-small" onclick="toggleTravelEditor(null)">Cancel</button>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      `;
    })
    .join("");
}

function toggleTravelEditor(householdId) {
  openTravelEditorHouseholdId = openTravelEditorHouseholdId === householdId ? null : householdId;
  renderItineraryTab();
}

function saveHouseholdTravel(householdId) {
  const ev = getActiveEvent();
  const attending = document.getElementById(`travel-attending-${householdId}`).value === "yes";
  const arrivalDate = document.getElementById(`travel-arr-date-${householdId}`).value;
  const departureDate = document.getElementById(`travel-dep-date-${householdId}`).value;

  if (attending && departureDate < arrivalDate) {
    alert("Departure must be on or after arrival.");
    return;
  }

  ev.travelPlans[householdId] = {
    attending,
    arrivalDate,
    arrivalNote: document.getElementById(`travel-arr-note-${householdId}`).value.trim(),
    departureDate,
    departureNote: document.getElementById(`travel-dep-note-${householdId}`).value.trim()
  };

  openTravelEditorHouseholdId = null;
  saveEventsData();
  renderActiveEvent();
}

function renderRoomsSection(ev) {
  const myHousehold = getCurrentHousehold();
  const isAdmin = myHousehold.role === "Admin";

  document.getElementById("itin-room-overview").textContent = ev.roomNotes || "No overview notes.";
  document.getElementById("itin-room-overview-editor").innerHTML = isAdmin
    ? `
      <div class="room-input-row">
        <input type="text" id="general-room-notes-input" value="${escapeHtml(ev.roomNotes || "")}" placeholder="Sleeping overview..." />
        <button type="button" class="btn-small primary" onclick="saveGeneralRoomNotes()">Save</button>
      </div>
    `
    : "";

  document.getElementById("itin-rooms-list").innerHTML = households
    .map((h) => {
      const assigned = ev.roomAssignments?.[h.id] || "TBD";
      return `
        <div class="room-row">
          <div class="meal-slot-top" style="margin-bottom: 4px;">
            <span class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</span>
            <span class="muted-text">${h.members.length} members</span>
          </div>
          ${
            isAdmin
              ? `
                <div class="room-input-row">
                  <input type="text" id="room-assign-${h.id}" value="${escapeHtml(assigned)}" placeholder="Room or RV spot..." />
                  <button type="button" class="btn-small" onclick="saveHouseholdRoom('${h.id}')">Save</button>
                </div>
              `
              : `<div class="muted-text">${escapeHtml(assigned)}</div>`
          }
        </div>
      `;
    })
    .join("");
}

function saveGeneralRoomNotes() {
  getActiveEvent().roomNotes = document.getElementById("general-room-notes-input").value.trim();
  saveEventsData();
  renderActiveEvent();
}

function saveHouseholdRoom(householdId) {
  getActiveEvent().roomAssignments[householdId] =
    document.getElementById(`room-assign-${householdId}`).value.trim() || "TBD";
  saveEventsData();
  renderActiveEvent();
}

function renderIdeasBoard(ev) {
  const myHousehold = getCurrentHousehold();
  const myShort = myHousehold.shortName;
  const isAdmin = myHousehold.role === "Admin";
  const ideas = [...(ev.ideasBoard || [])].sort(
    (a, b) => (b.votes?.length || 0) - (a.votes?.length || 0)
  );

  if (ideas.length === 0) {
    document.getElementById("itin-ideas-list").innerHTML = `<p class="muted-text">No ideas posted yet.</p>`;
    return;
  }

  const dayOptions = (ev.itineraryDays || [])
    .map((d) => `<option value="${d.date}">${formatShortDay(d.date)}</option>`)
    .join("");

  document.getElementById("itin-ideas-list").innerHTML = ideas
    .map((idea) => {
      const votes = idea.votes || [];
      const hasVoted = votes.includes(myShort);
      const isScheduling = openScheduleIdeaId === idea.id;

      return `
        <div class="idea-row">
          <div class="idea-top">
            <div>
              <div class="idea-text">${escapeHtml(cleanTitleText(idea.text))}</div>
              <div class="idea-meta">Added by ${escapeHtml(idea.addedBy)}</div>
            </div>
            <button type="button" class="vote-btn ${hasVoted ? "voted" : ""}" onclick="toggleIdeaVote('${idea.id}')">
              ${ICONS.thumb}
              <span>${votes.length}</span>
            </button>
          </div>
          ${
            isAdmin
              ? `
                <div class="meal-actions-row">
                  <button type="button" class="btn-small" onclick="toggleScheduleIdea('${idea.id}')">${isScheduling ? "Close" : "Schedule"}</button>
                  <button type="button" class="btn-small icon-only danger" title="Remove" onclick="deleteIdea('${idea.id}')">${ICONS.close}</button>
                </div>
              `
              : ""
          }
          ${
            isScheduling
              ? `
                <div class="inline-add-box">
                  <div class="inline-add-row">
                    <select id="sched-idea-date-${idea.id}">${dayOptions}</select>
                    <input type="text" id="sched-idea-time-${idea.id}" placeholder="Time" />
                  </div>
                  <button type="button" class="btn-small primary" onclick="promoteIdeaToSchedule('${idea.id}')">Add to Schedule</button>
                </div>
              `
              : ""
          }
        </div>
      `;
    })
    .join("");
}

function addIdeaToBoard() {
  const input = document.getElementById("new-idea-input");
  const text = input.value.trim();
  if (!text) return;
  const myShort = getCurrentHousehold().shortName;
  getActiveEvent().ideasBoard.push({
    id: "idea-" + Date.now(),
    text,
    addedBy: myShort,
    votes: [myShort]
  });
  input.value = "";
  saveEventsData();
  renderItineraryTab();
}

function toggleIdeaVote(ideaId) {
  const idea = (getActiveEvent().ideasBoard || []).find((i) => i.id === ideaId);
  if (!idea) return;
  const myShort = getCurrentHousehold().shortName;
  idea.votes = idea.votes || [];
  idea.votes = idea.votes.includes(myShort)
    ? idea.votes.filter((v) => v !== myShort)
    : [...idea.votes, myShort];
  saveEventsData();
  renderItineraryTab();
}

function toggleScheduleIdea(ideaId) {
  openScheduleIdeaId = openScheduleIdeaId === ideaId ? null : ideaId;
  renderItineraryTab();
}

function promoteIdeaToSchedule(ideaId) {
  const ev = getActiveEvent();
  const idea = (ev.ideasBoard || []).find((i) => i.id === ideaId);
  if (!idea) return;
  const dateVal = document.getElementById(`sched-idea-date-${ideaId}`).value;
  const timeVal = document.getElementById(`sched-idea-time-${ideaId}`).value.trim();
  const day = (ev.itineraryDays || []).find((d) => d.date === dateVal);
  if (!day) return;

  day.items.push({
    id: "it-" + Date.now(),
    time: timeVal,
    title: cleanTitleText(idea.text),
    note: `Suggested by ${idea.addedBy}`
  });

  openScheduleIdeaId = null;
  itinerarySubview = "schedule";
  selectedItineraryDay = dateVal;
  saveEventsData();
  renderItineraryTab();
}

function deleteIdea(ideaId) {
  const ev = getActiveEvent();
  ev.ideasBoard = (ev.ideasBoard || []).filter((i) => i.id !== ideaId);
  saveEventsData();
  renderItineraryTab();
}

// ===== LISTS TAB =====
function setListsSubview(subview) {
  listsSubview = subview;
  renderListsTab();
}

function setPackingFilter(val) {
  packingFilter = val;
  renderListsTab();
}

function renderListsTab() {
  const ev = getActiveEvent();
  if (!ev) return;

  const keys = ["grocery", "packing"];
  document.querySelectorAll("#lists-subnav .subnav-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", keys[idx] === listsSubview);
  });
  keys.forEach((k) => {
    document.getElementById(`lists-panel-${k}`)?.classList.toggle("active", k === listsSubview);
  });

  renderSmartGrocerySection(ev);
  renderPackingAndGearSection(ev);
}

function collectClaimedFoodItems(ev, shortName) {
  const claimed = [];
  (ev.mealDays || []).forEach((day) => {
    ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
      const slot = day[slotKey];
      if (slot && slot.mode === "single" && slot.chef === shortName) {
        const label = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
        claimed.push({
          key: `meal_${day.date}_${slotKey}`,
          title: slot.dish || `${label} (TBD)`,
          subtitle: `${formatShortDay(day.date)} ${label}${slot.note ? ` · ${slot.note}` : ""}`
        });
      }
    });
  });

  (ev.communalLists || []).forEach((list) => {
    (list.items || []).forEach((item) => {
      if (item.claimedBy === shortName) {
        claimed.push({
          key: `potluck_${list.id}_${item.id}`,
          title: item.name,
          subtitle: cleanTitleText(list.title)
        });
      }
    });
  });
  return claimed;
}

function renderSmartGrocerySection(ev) {
  const household = getCurrentHousehold();
  const hLists = getHouseholdListState(ev, household.id);
  const claimedFood = collectClaimedFoodItems(ev, household.shortName);

  document.getElementById("grocery-claimed-heading").textContent =
    `${household.shortName} Menu Items`;

  let total = 0;
  let done = 0;

  const claimedContainer = document.getElementById("grocery-claimed-list");
  if (claimedFood.length === 0) {
    claimedContainer.innerHTML = `<p class="muted-text">No claimed dishes yet.</p>`;
  } else {
    claimedContainer.innerHTML = claimedFood
      .map((dish) => {
        const isTopChecked = Boolean(hLists.checkedAutoKeys[dish.key]);
        const ingredients = hLists.dishIngredients[dish.key] || [];
        const isAddingIng = openIngredientDishKey === dish.key;

        total += 1 + ingredients.length;
        if (isTopChecked) done += 1;
        done += ingredients.filter((i) => i.checked).length;

        const ingHtml = ingredients.length
          ? `<div class="ingredients-nest">
              ${ingredients
                .map(
                  (ing) => `
                  <div class="ingredient-item">
                    <label class="check-label-wrap">
                      <input type="checkbox" ${ing.checked ? "checked" : ""} onchange="toggleDishIngredientCheck('${dish.key}', '${ing.id}')" />
                      <span class="check-title ${ing.checked ? "done" : ""}" style="font-size: 13px;">${escapeHtml(ing.text)}</span>
                    </label>
                    <button type="button" class="btn-small icon-only" onclick="deleteDishIngredient('${dish.key}', '${ing.id}')">${ICONS.close}</button>
                  </div>`
                )
                .join("")}
            </div>`
          : "";

        return `
          <div class="check-row" style="flex-direction: column; align-items: stretch;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
              <label class="check-label-wrap">
                <input type="checkbox" ${isTopChecked ? "checked" : ""} onchange="toggleAutoGroceryCheck('${dish.key}')" />
                <div>
                  <div class="check-title ${isTopChecked ? "done" : ""}">${escapeHtml(dish.title)}</div>
                  <div class="check-meta">${escapeHtml(dish.subtitle)}</div>
                </div>
              </label>
              <button type="button" class="btn-small" onclick="toggleDishIngredientBox('${dish.key}')">
                ${isAddingIng ? "Done" : "Ingredients"}
              </button>
            </div>
            ${ingHtml}
            ${
              isAddingIng
                ? `<div class="inline-add-box" style="margin-left: 28px;">
                    <div class="inline-add-row">
                      <input type="text" id="ing-input-${dish.key}" placeholder="Ingredient & quantity..." />
                      <button type="button" class="btn-small primary" onclick="addDishIngredient('${dish.key}')">Add</button>
                    </div>
                  </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  }

  const customGroceries = hLists.customGroceries || [];
  total += customGroceries.length;
  done += customGroceries.filter((g) => g.checked).length;

  document.getElementById("grocery-custom-list").innerHTML = customGroceries.length
    ? customGroceries
        .map(
          (item) => `
          <div class="check-row">
            <label class="check-label-wrap">
              <input type="checkbox" ${item.checked ? "checked" : ""} onchange="toggleCustomGroceryItem('${item.id}')" />
              <span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span>
            </label>
            <button type="button" class="btn-small icon-only" onclick="deleteCustomGroceryItem('${item.id}')">${ICONS.close}</button>
          </div>`
        )
        .join("")
    : `<p class="muted-text">None added.</p>`;

  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("grocery-progress-banner").innerHTML = `
    <div class="card-head" style="margin-bottom: 2px;">
      <h2>Cart Progress</h2>
      <span class="metric-chip accent">${done}/${total} (${pct}%)</span>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width: ${pct}%;"></div></div>
  `;
}

function toggleAutoGroceryCheck(dishKey) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.checkedAutoKeys[dishKey] = !hLists.checkedAutoKeys[dishKey];
  saveEventsData();
  renderListsTab();
}

function toggleDishIngredientBox(dishKey) {
  openIngredientDishKey = openIngredientDishKey === dishKey ? null : dishKey;
  renderListsTab();
}

function addDishIngredient(dishKey) {
  const text = document.getElementById(`ing-input-${dishKey}`)?.value.trim();
  if (!text) return;
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.dishIngredients[dishKey] = hLists.dishIngredients[dishKey] || [];
  hLists.dishIngredients[dishKey].push({ id: "ing_" + Date.now(), text, checked: false });
  saveEventsData();
  renderListsTab();
}

function toggleDishIngredientCheck(dishKey, ingId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  const ing = (hLists.dishIngredients[dishKey] || []).find((i) => i.id === ingId);
  if (!ing) return;
  ing.checked = !ing.checked;
  saveEventsData();
  renderListsTab();
}

function deleteDishIngredient(dishKey, ingId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.dishIngredients[dishKey] = (hLists.dishIngredients[dishKey] || []).filter(
    (i) => i.id !== ingId
  );
  saveEventsData();
  renderListsTab();
}

function addCustomGroceryItem() {
  const input = document.getElementById("new-custom-grocery-input");
  const text = input.value.trim();
  if (!text) return;
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.customGroceries.push({ id: "cg_" + Date.now(), text, checked: false });
  input.value = "";
  saveEventsData();
  renderListsTab();
}

function toggleCustomGroceryItem(itemId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  const item = hLists.customGroceries.find((i) => i.id === itemId);
  if (!item) return;
  item.checked = !item.checked;
  saveEventsData();
  renderListsTab();
}

function deleteCustomGroceryItem(itemId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.customGroceries = hLists.customGroceries.filter((i) => i.id !== itemId);
  saveEventsData();
  renderListsTab();
}

function clearCheckedCustomGroceries() {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.customGroceries = hLists.customGroceries.filter((i) => !i.checked);
  saveEventsData();
  renderListsTab();
}

function renderPackingAndGearSection(ev) {
  const household = getCurrentHousehold();
  const myShort = household.shortName;
  const isAdmin = household.role === "Admin";
  const hLists = getHouseholdListState(ev, household.id);

  document.getElementById("packing-filter-pills").innerHTML = [
    { key: "all", label: "All" },
    { key: "mine", label: "Mine" },
    { key: "open", label: "Open" }
  ]
    .map(
      (f) =>
        `<button type="button" class="day-pill ${packingFilter === f.key ? "active" : ""}" style="padding: 4px 10px;" onclick="setPackingFilter('${f.key}')">${f.label}</button>`
    )
    .join("");

  document.getElementById("shared-packing-categories").innerHTML = (ev.packingCategories || [])
    .map((cat, catIdx) => {
      const total = (cat.items || []).length;
      const packedCount = (cat.items || []).filter((i) => i.packed).length;
      const pct = total ? Math.round((packedCount / total) * 100) : 0;

      const rowsHtml = (cat.items || [])
        .map((item, itemIdx) => {
          const isOpen = !item.claimedBy;
          const isMine = item.claimedBy === myShort;
          if (packingFilter === "mine" && !isMine) return "";
          if (packingFilter === "open" && !isOpen) return "";

          let right = "";
          if (isOpen) {
            right = `<button type="button" class="btn-small primary" onclick="claimGearItem(${catIdx}, ${itemIdx})">Bring</button>`;
          } else if (isMine) {
            right = `
              ${item.packed ? `<span class="packed-pill">Packed</span>` : ""}
              <button type="button" class="btn-small danger" onclick="releaseGearItem(${catIdx}, ${itemIdx})">Release</button>
            `;
          } else {
            right = `
              ${item.packed ? `<span class="packed-pill">Packed</span>` : ""}
              <span class="chef-pill">${escapeHtml(item.claimedBy)}</span>
            `;
          }

          return `
            <div class="check-row">
              <label class="check-label-wrap">
                <input
                  type="checkbox"
                  ${item.packed ? "checked" : ""}
                  ${!isMine && !isAdmin ? "disabled" : ""}
                  onchange="toggleGearPacked(${catIdx}, ${itemIdx})"
                />
                <span class="check-title ${item.packed ? "done" : ""}">${escapeHtml(item.name)}</span>
              </label>
              <div style="display: flex; align-items: center; gap: 6px;">${right}</div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="card">
          <div class="card-head" style="margin-bottom: 4px;">
            <h2>${escapeHtml(cleanTitleText(cat.title))}</h2>
            <span class="metric-chip">${packedCount}/${total} packed</span>
          </div>
          <div class="progress-track" style="margin-bottom: 10px;">
            <div class="progress-fill" style="width: ${pct}%;"></div>
          </div>
          <div>${rowsHtml || `<p class="muted-text">No items in filter.</p>`}</div>
          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input type="text" id="new-gear-input-${catIdx}" placeholder="Add gear or game..." />
              <button type="button" class="btn-small primary" onclick="addGearItem(${catIdx}, true)">Bring</button>
              <button type="button" class="btn-small" onclick="addGearItem(${catIdx}, false)">Need</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("personal-packing-heading").textContent =
    `${household.shortName} Personal Packing`;

  const personalItems = hLists.personalPacking || [];
  document.getElementById("personal-packing-list").innerHTML = personalItems.length
    ? personalItems
        .map(
          (item) => `
          <div class="check-row">
            <label class="check-label-wrap">
              <input type="checkbox" ${item.checked ? "checked" : ""} onchange="togglePersonalPackItem('${item.id}')" />
              <span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span>
            </label>
            <button type="button" class="btn-small icon-only" onclick="deletePersonalPackItem('${item.id}')">${ICONS.close}</button>
          </div>`
        )
        .join("")
    : `<p class="muted-text">Personal list empty.</p>`;
}

function claimGearItem(catIdx, itemIdx) {
  const item = getActiveEvent().packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;
  item.claimedBy = getCurrentHousehold().shortName;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function releaseGearItem(catIdx, itemIdx) {
  const item = getActiveEvent().packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;
  item.claimedBy = "";
  item.packed = false;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function toggleGearPacked(catIdx, itemIdx) {
  const item = getActiveEvent().packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;
  if (!item.claimedBy) item.claimedBy = getCurrentHousehold().shortName;
  item.packed = !item.packed;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function addGearItem(catIdx, claimImmediately) {
  const cat = getActiveEvent().packingCategories?.[catIdx];
  const input = document.getElementById(`new-gear-input-${catIdx}`);
  const name = input?.value.trim();
  if (!cat || !name) return;

  cat.items.push({
    id: "gear_" + Date.now(),
    name,
    claimedBy: claimImmediately ? getCurrentHousehold().shortName : "",
    packed: false
  });
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function addPersonalPackItem() {
  const input = document.getElementById("new-personal-pack-input");
  const text = input.value.trim();
  if (!text) return;
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.personalPacking.push({ id: "pp_" + Date.now(), text, checked: false });
  input.value = "";
  saveEventsData();
  renderListsTab();
}

function togglePersonalPackItem(itemId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  const item = hLists.personalPacking.find((i) => i.id === itemId);
  if (!item) return;
  item.checked = !item.checked;
  saveEventsData();
  renderListsTab();
}

function deletePersonalPackItem(itemId) {
  const hLists = getHouseholdListState(getActiveEvent(), getCurrentHousehold().id);
  hLists.personalPacking = hLists.personalPacking.filter((i) => i.id !== itemId);
  saveEventsData();
  renderListsTab();
}

// ===== VISUAL FAMILY DIRECTORY =====
function renderFamilyDirectory(searchTerm = "") {
  const allMembers = households.flatMap((h) =>
    h.members.map((m) => ({
      ...m,
      householdName: h.shortName,
      age: calculateAge(m.birthdate)
    }))
  );

  const total = allMembers.length || 1;
  const adults = allMembers.filter((m) => m.age >= 18).length;
  const kids = allMembers.filter((m) => m.age >= 3 && m.age < 18).length;
  const toddlers = allMembers.filter((m) => m.age < 3).length;

  const dietTip = renderTipHtml(
    `<strong>Dietary Badges:</strong><br>GF = Gluten-Free<br>DF = Dairy-Free<br>NF = Nut-Free<br>V = Vegetarian`
  );

  document.getElementById("family-visual-stats").innerHTML = `
    <div class="card-head" style="margin-bottom: 4px;">
      <h2>Wells Family (${allMembers.length})</h2>
      ${dietTip}
    </div>
    <div class="age-bar-track">
      <div class="age-seg-adults" style="width: ${(adults / total) * 100}%"></div>
      <div class="age-seg-kids" style="width: ${(kids / total) * 100}%"></div>
      <div class="age-seg-toddlers" style="width: ${(toddlers / total) * 100}%"></div>
    </div>
    <div class="chip-row">
      <span class="metric-chip accent">${adults} Adults</span>
      <span class="metric-chip">${kids} Kids (3–17)</span>
      <span class="metric-chip">${toddlers} Under 3</span>
    </div>
  `;

  const upcoming = allMembers
    .map((m) => ({ ...m, bday: getNextBirthdayInfo(m.birthdate) }))
    .sort((a, b) => a.bday.daysUntil - b.bday.daysUntil)
    .slice(0, 5);

  document.getElementById("upcoming-birthdays-list").innerHTML = upcoming
    .map((m) => {
      const when = m.bday.daysUntil === 0 ? "Today" : `${m.bday.shortDate} · ${m.bday.daysUntil}d`;
      return `
        <div class="birthday-row">
          <span><strong>${escapeHtml(m.name)}</strong> <span class="muted-text">· ${escapeHtml(m.householdName)}</span></span>
          <span class="metric-chip accent">Turns ${m.bday.turningAge} · ${when}</span>
        </div>
      `;
    })
    .join("");

  const sizeCounts = {};
  SHIRT_SIZES.forEach((s) => (sizeCounts[s] = 0));
  allMembers.forEach((m) => {
    if (sizeCounts[m.shirt] !== undefined) sizeCounts[m.shirt]++;
  });

  document.getElementById("shirt-totals-grid").innerHTML = SHIRT_SIZES.map(
    (size) => `
      <div class="shirt-chip ${sizeCounts[size] === 0 ? "zero" : ""}">
        <div class="shirt-size-label">${size}</div>
        <div class="shirt-size-count">${sizeCounts[size]}</div>
      </div>
    `
  ).join("");

  const q = searchTerm.trim().toLowerCase();
  document.getElementById("households-directory").innerHTML = households
    .map((h) => {
      const matching = h.members.filter(
        (m) =>
          !q ||
          h.name.toLowerCase().includes(q) ||
          m.name.toLowerCase().includes(q) ||
          m.shirt.toLowerCase() === q
      );
      if (q && matching.length === 0) return "";

      return `
        <div class="card">
          <div class="card-head">
            <h2>${escapeHtml(formatFamilyTitle(h.name))}</h2>
            <span class="metric-chip">${h.members.length}</span>
          </div>
          <div>
            ${matching
              .map((m) => {
                const age = calculateAge(m.birthdate);
                const shirtOpts = SHIRT_SIZES.map(
                  (s) => `<option value="${s}" ${m.shirt === s ? "selected" : ""}>${s}</option>`
                ).join("");
                const dietBtns = DIETARY_OPTIONS.map((tag) => {
                  const active = (m.dietary || []).includes(tag);
                  return `<button type="button" class="diet-tag ${active ? "active" : ""}" onclick="toggleDietary('${h.id}', '${m.id}', '${tag}')">${tag}</button>`;
                }).join("");

                return `
                  <div class="member-row">
                    <div class="member-main">
                      <div>
                        <div class="member-name">${escapeHtml(m.name)}</div>
                        <div class="member-sub">${age} yrs · ${formatBirthdate(m.birthdate)}</div>
                      </div>
                      <select class="shirt-select" aria-label="Shirt size" onchange="changeMemberShirt('${h.id}', '${m.id}', this.value)">${shirtOpts}</select>
                    </div>
                    <div class="dietary-row" style="margin-top: 6px;">${dietBtns}</div>
                  </div>
                `;
              })
              .join("")}
          </div>
          <button type="button" class="add-member-toggle" onclick="toggleAddMemberForm('${h.id}')">Add Member</button>
          <div class="add-member-form" id="add-form-${h.id}">
            <input type="text" id="new-name-${h.id}" placeholder="Full Name" />
            <input type="date" id="new-bday-${h.id}" />
            <select id="new-shirt-${h.id}">
              ${SHIRT_SIZES.map((s) => `<option value="${s}">Shirt: ${s}</option>`).join("")}
            </select>
            <button type="button" class="btn-primary" onclick="addFamilyMember('${h.id}')">Save Member</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function changeMemberShirt(householdId, memberId, newSize) {
  const member = households.find((h) => h.id === householdId)?.members.find((m) => m.id === memberId);
  if (!member) return;
  member.shirt = newSize;
  saveFamilyData();
  renderFamilyDirectory(document.getElementById("family-search").value);
}

function toggleDietary(householdId, memberId, tag) {
  const member = households.find((h) => h.id === householdId)?.members.find((m) => m.id === memberId);
  if (!member) return;
  member.dietary = member.dietary || [];
  member.dietary = member.dietary.includes(tag)
    ? member.dietary.filter((t) => t !== tag)
    : [...member.dietary, tag];
  saveFamilyData();
  renderFamilyDirectory(document.getElementById("family-search").value);
  renderMealsTab();
}

function toggleAddMemberForm(householdId) {
  document.getElementById(`add-form-${householdId}`)?.classList.toggle("open");
}

function addFamilyMember(householdId) {
  const name = document.getElementById(`new-name-${householdId}`)?.value.trim();
  const birthdate = document.getElementById(`new-bday-${householdId}`)?.value;
  const shirt = document.getElementById(`new-shirt-${householdId}`)?.value;
  if (!name || !birthdate) return;

  const household = households.find((h) => h.id === householdId);
  if (!household) return;
  household.members.push({ id: "m" + Date.now(), name, birthdate, shirt, dietary: [] });
  saveFamilyData();
  renderActiveEvent();
}

// ===== EVENT SETUP PAGE (LIVE GRADIENT SWATCHES) =====
function renderThemeSwatchPicker() {
  document.getElementById("setup-theme-grid").innerHTML = Object.entries(ALL_THEMES)
    .map(
      ([key, info]) => `
      <button
        type="button"
        class="theme-swatch ${selectedSetupTheme === key ? "selected" : ""}"
        onclick="selectSetupTheme('${key}')"
      >
        <span class="swatch-bar" data-swatch="${key}"></span>
        <span>${escapeHtml(info.label)}</span>
      </button>
    `
    )
    .join("");
}

function selectSetupTheme(themeKey) {
  selectedSetupTheme = themeKey;
  document.documentElement.setAttribute("data-theme", themeKey);
  renderThemeSwatchPicker();
}

function initEventSetupPage(mode = "edit") {
  setupMode = mode;
  document.querySelectorAll(".setup-mode-bar .subnav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
  });

  const cloneGroup = document.getElementById("clone-source-group");
  const cloneSelect = document.getElementById("clone-source-select");
  cloneSelect.innerHTML = events
    .map((ev) => `<option value="${ev.id}">${escapeHtml(ev.title)}</option>`)
    .join("");

  if (mode === "edit") {
    cloneGroup.style.display = "none";
    populateSetupFormFromEvent(getActiveEvent(), false);
  } else if (mode === "clone") {
    cloneGroup.style.display = "block";
    cloneSelect.value = activeEventId;
    populateSetupFormFromEvent(getActiveEvent(), true);
  } else {
    cloneGroup.style.display = "none";
    populateBlankSetupForm();
  }
}

function populateSetupFormFromEvent(sourceEvent, isClone) {
  document.getElementById("setup-title").value = isClone
    ? `${sourceEvent.title} (Copy)`
    : sourceEvent.title;
  selectedSetupTheme = sourceEvent.theme || "thanksgiving";
  document.documentElement.setAttribute("data-theme", selectedSetupTheme);
  renderThemeSwatchPicker();

  document.getElementById("setup-start").value = sourceEvent.startDate;
  document.getElementById("setup-end").value = sourceEvent.endDate;
  document.getElementById("setup-location-name").value = sourceEvent.locationName || "";
  document.getElementById("setup-address").value = sourceEvent.address || "";
  document.getElementById("setup-wifi").value = isClone ? "" : sourceEvent.wifiInfo || "";
  document.getElementById("setup-notes").value = sourceEvent.checkinNotes || "";
  document.getElementById("setup-rooms").value = sourceEvent.roomNotes || "";

  draftMealDays = JSON.parse(JSON.stringify(sourceEvent.mealDays || []));
  if (isClone) {
    draftMealDays.forEach((day) => {
      ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
        day[slotKey].chef = day[slotKey].mode === "communal" ? "Potluck" : "";
      });
    });
  }
  syncDraftMealDaysToDates();
}

function populateBlankSetupForm() {
  const todayStr = new Date().toISOString().slice(0, 10);
  document.getElementById("setup-title").value = "";
  selectedSetupTheme = "summer";
  document.documentElement.setAttribute("data-theme", selectedSetupTheme);
  renderThemeSwatchPicker();

  document.getElementById("setup-start").value = todayStr;
  document.getElementById("setup-end").value = todayStr;
  document.getElementById("setup-location-name").value = "";
  document.getElementById("setup-address").value = "";
  document.getElementById("setup-wifi").value = "";
  document.getElementById("setup-notes").value = "";
  document.getElementById("setup-rooms").value = "";

  draftMealDays = [];
  syncDraftMealDaysToDates();
}

function syncDraftMealDaysToDates() {
  const startStr = document.getElementById("setup-start").value;
  const endStr = document.getElementById("setup-end").value;
  const dates = buildDateList(startStr, endStr);

  draftMealDays = dates.map((dateStr, idx) => {
    const template = draftMealDays.find((d) => d.date === dateStr) || draftMealDays[idx];
    if (template) {
      return {
        date: dateStr,
        breakfast: { note: "", ...template.breakfast },
        lunch: { note: "", ...template.lunch },
        dinner: { note: "", ...template.dinner }
      };
    }
    return {
      date: dateStr,
      breakfast: { mode: "single", dish: "", chef: "", dietary: [], note: "" },
      lunch: { mode: "communal", dish: "", chef: "Potluck", dietary: [], note: "" },
      dinner: { mode: "single", dish: "", chef: "", dietary: [], note: "" }
    };
  });

  const container = document.getElementById("setup-meal-days");
  container.innerHTML = draftMealDays
    .map((day, idx) => {
      const opts = (sel) =>
        MEAL_MODES.map(
          (m) => `<option value="${m.value}" ${m.value === sel ? "selected" : ""}>${m.label}</option>`
        ).join("");

      return `
        <div class="meal-day-setup">
          <div class="meal-day-title">${formatShortDay(day.date)}</div>
          <div class="meal-slot-grid">
            <select onchange="updateDraftMealMode(${idx}, 'breakfast', this.value)">${opts(day.breakfast.mode)}</select>
            <select onchange="updateDraftMealMode(${idx}, 'lunch', this.value)">${opts(day.lunch.mode)}</select>
            <select onchange="updateDraftMealMode(${idx}, 'dinner', this.value)">${opts(day.dinner.mode)}</select>
          </div>
        </div>
      `;
    })
    .join("");
}

function updateDraftMealMode(dayIndex, slotKey, newMode) {
  const slot = draftMealDays[dayIndex]?.[slotKey];
  if (!slot) return;
  slot.mode = newMode;
  if (newMode === "none") slot.chef = "";
  else if (newMode === "communal") slot.chef = "Potluck";
}

function saveEventFromPage() {
  const title = document.getElementById("setup-title").value.trim();
  const startDate = document.getElementById("setup-start").value;
  const endDate = document.getElementById("setup-end").value;

  if (!title || !startDate || !endDate) {
    alert("Enter a name, start date, and end date.");
    return;
  }
  if (parseLocalDate(endDate) < parseLocalDate(startDate)) {
    alert("End date must be on or after start date.");
    return;
  }

  const commonFields = {
    title,
    theme: selectedSetupTheme,
    startDate,
    endDate,
    locationName: document.getElementById("setup-location-name").value.trim(),
    address: document.getElementById("setup-address").value.trim(),
    wifiInfo: document.getElementById("setup-wifi").value.trim(),
    checkinNotes: document.getElementById("setup-notes").value.trim(),
    roomNotes: document.getElementById("setup-rooms").value.trim(),
    mealDays: JSON.parse(JSON.stringify(draftMealDays))
  };

  if (setupMode === "edit") {
    const idx = events.findIndex((e) => e.id === activeEventId);
    if (idx !== -1) {
      events[idx] = { ...events[idx], ...commonFields };
      ensureEventLogisticsFields(events[idx]);
    }
  } else if (setupMode === "clone") {
    const sourceId = document.getElementById("clone-source-select").value;
    const sourceEv = events.find((e) => e.id === sourceId) || getActiveEvent();

    const clonedCommunal = JSON.parse(JSON.stringify(sourceEv.communalLists || []));
    clonedCommunal.forEach((l) => l.items.forEach((i) => (i.claimedBy = "")));

    const clonedPacking = JSON.parse(JSON.stringify(sourceEv.packingCategories || []));
    clonedPacking.forEach((c) =>
      (c.items || []).forEach((i) => {
        i.claimedBy = "";
        i.packed = false;
      })
    );

    const newEv = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: clonedCommunal,
      packingCategories: clonedPacking,
      ideasBoard: JSON.parse(JSON.stringify(sourceEv.ideasBoard || [])).map((i) => ({ ...i, votes: [] })),
      householdLists: {}
    };
    ensureEventLogisticsFields(newEv);
    events.push(newEv);
    activeEventId = newEv.id;
  } else {
    const newEv = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: [],
      householdLists: {}
    };
    ensureEventLogisticsFields(newEv);
    events.push(newEv);
    activeEventId = newEv.id;
  }

  saveEventsData();
  localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
  renderActiveEvent();
  navigateToView("home");
}

// ===== ADMIN CONTROLS =====
function renderAdminControlsTab() {
  const ev = getActiveEvent();

  document.getElementById("admin-roles-list").innerHTML = households
    .map(
      (h) => `
      <div class="potluck-item-row">
        <div>
          <div class="member-name">${escapeHtml(formatFamilyTitle(h.name))}</div>
          <div class="member-sub">${escapeHtml(h.shortName)}</div>
        </div>
        <select
          style="width: auto; padding: 5px 10px; font-weight: 700;"
          onchange="changeHouseholdRole('${h.id}', this.value)"
        >
          <option value="Admin" ${h.role === "Admin" ? "selected" : ""}>Admin</option>
          <option value="Member" ${h.role === "Member" ? "selected" : ""}>Member</option>
        </select>
      </div>
    `
    )
    .join("");

  const lists = ev.communalLists || [];
  document.getElementById("admin-potluck-categories").innerHTML = lists.length
    ? lists
        .map(
          (l, idx) => `
          <div class="potluck-item-row">
            <span class="potluck-item-name">${escapeHtml(cleanTitleText(l.title))} <span class="muted-text">(${l.items.length})</span></span>
            <button type="button" class="btn-small danger" onclick="deleteCommunalList(${idx})">Remove</button>
          </div>`
        )
        .join("")
    : `<p class="muted-text">No potluck categories on this event.</p>`;
}

function changeHouseholdRole(householdId, newRole) {
  const household = households.find((h) => h.id === householdId);
  if (!household) return;
  household.role = newRole;
  saveFamilyData();
  renderActiveEvent();
}

function exportBackupJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    households,
    events
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "wells-family-app-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

function resetLocalDemoData() {
  if (!confirm("Reset local browser data back to the original Thanksgiving 2026 & Family defaults?")) {
    return;
  }
  localStorage.removeItem(STORAGE_KEY_EVENTS);
  localStorage.removeItem(STORAGE_KEY_FAMILY_DATA);
  localStorage.removeItem(STORAGE_KEY_ACTIVE_EVENT_ID);
  loadFamilyData();
  loadEventsData();
  renderActiveEvent();
  navigateToView("home");
}

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  loadColorMode();
  loadFamilyData();
  loadEventsData();
  renderActiveEvent();

  document.getElementById("mode-toggle-btn").addEventListener("click", toggleColorMode);

  document.getElementById("profile-menu-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("nav-dropdown").classList.remove("open");
    document.getElementById("profile-dropdown").classList.toggle("open");
  });

  document.getElementById("top-menu-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("profile-dropdown").classList.remove("open");
    document.getElementById("nav-dropdown").classList.toggle("open");
  });

  document.addEventListener("click", () => closeAllDropdowns());

  document.querySelectorAll(".bottom-nav .nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => navigateToView(btn.getAttribute("data-tab")));
  });

  document.querySelectorAll("#nav-dropdown .dropdown-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      navigateToView(item.getAttribute("data-jump"));
    });
  });

  document.getElementById("event-switcher").addEventListener("change", (e) => {
    activeEventId = e.target.value;
    localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
    openMealEditorKey = null;
    openIngredientDishKey = null;
    selectedMealDay = "all";
    selectedItineraryDay = "all";
    renderActiveEvent();
    if (currentTab === "setup") initEventSetupPage("edit");
  });

  document.querySelectorAll(".setup-mode-bar .subnav-btn").forEach((btn) => {
    btn.addEventListener("click", () => initEventSetupPage(btn.getAttribute("data-mode")));
  });

  document.getElementById("clone-source-select").addEventListener("change", (e) => {
    const source = events.find((ev) => ev.id === e.target.value);
    if (source) populateSetupFormFromEvent(source, true);
  });

  document.getElementById("setup-start").addEventListener("change", syncDraftMealDaysToDates);
  document.getElementById("setup-end").addEventListener("change", syncDraftMealDaysToDates);
  document.getElementById("save-event-btn").addEventListener("click", saveEventFromPage);

  document.getElementById("family-search").addEventListener("input", (e) => {
    renderFamilyDirectory(e.target.value);
  });
});