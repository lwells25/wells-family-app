const STORAGE_KEY_HOUSEHOLD = "wells_selected_household";
const STORAGE_KEY_FAMILY_DATA = "wells_family_directory_v1";
const STORAGE_KEY_EVENTS = "wells_events_v1";
const STORAGE_KEY_ACTIVE_EVENT_ID = "wells_active_event_id";

let households = [];
let events = [];
let activeEventId = "";

// Draft state while Event Setup modal is open
let setupMode = "edit";
let draftMealDays = [];

// Meals tab UI state
let selectedMealDay = "all";
let potluckFilter = "all";
let openMealEditorKey = null;
let newPotluckItemDietary = {};

// Itinerary tab UI state
let itinerarySubview = "schedule";
let selectedItineraryDay = "all";
let openTravelEditorHouseholdId = null;
let openAddActivityDay = null;
let openScheduleIdeaId = null;

// Milestone 4C: Lists tab UI state
let listsSubview = "grocery"; // "grocery" | "packing"
let packingFilter = "all"; // "all" | "mine" | "open"
let openIngredientDishKey = null;

// ===== SAFE HTML ESCAPING =====
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ===== DATA LOADING & SAVING =====
function loadFamilyData() {
  const saved = localStorage.getItem(STORAGE_KEY_FAMILY_DATA);
  if (saved) {
    households = JSON.parse(saved);
  } else {
    households = JSON.parse(JSON.stringify(DEFAULT_HOUSEHOLDS));
    saveFamilyData();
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

// Upgrades browser localStorage from earlier milestones without losing user edits
function upgradeSavedEventsData() {
  let changed = false;
  const defaultTg = DEFAULT_EVENTS[0];

  events.forEach((ev) => {
    if (ev.id === "evt-thanksgiving-2026" && defaultTg) {
      ev.communalLists = ev.communalLists || [];
      if (!ev.communalLists.some((l) => l.id === "comm-lunch-goods")) {
        const lunchList = defaultTg.communalLists.find((l) => l.id === "comm-lunch-goods");
        if (lunchList) {
          ev.communalLists.push(JSON.parse(JSON.stringify(lunchList)));
          changed = true;
        }
      }

      (ev.mealDays || []).forEach((day, idx) => {
        const defDay = defaultTg.mealDays[idx];
        ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
          if (day[slotKey] && day[slotKey].note === undefined) {
            day[slotKey].note = defDay?.[slotKey]?.note || "";
            changed = true;
          }
        });
      });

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

    if (ensureEventLogisticsFields(ev)) {
      changed = true;
    }
  });

  if (changed) saveEventsData();
}

// Ensures every event has valid schedule, travel, room, idea, grocery & packing structures
function ensureEventLogisticsFields(ev) {
  let touched = false;
  const dates = buildDateList(ev.startDate, ev.endDate);

  // Ensure every potluck item has a stable ID for grocery checklist tracking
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
    ev.itineraryDays.forEach((d) => {
      existingMap[d.date] = d.items || [];
    });
    if (
      ev.itineraryDays.length !== dates.length ||
      ev.itineraryDays.some((d, i) => d.date !== dates[i])
    ) {
      ev.itineraryDays = dates.map((d) => ({
        date: d,
        items: existingMap[d] || []
      }));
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
      { id: "pack-games", title: "🎲 Games & Entertainment", items: [] },
      { id: "pack-gear", title: "🛏️ Bedding, Towels & Misc Gear", items: [] }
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
  const select = document.getElementById("household-select");
  return households.find((h) => h.name === select.value) || households[0];
}

function getHouseholdListState(ev, householdId) {
  ensureEventLogisticsFields(ev);
  return ev.householdLists[householdId];
}

// ===== DATE, AGE & ATTENDANCE HEADCOUNT HELPERS =====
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
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
    age--;
  }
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
  const shortDate = nextDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });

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
    return `⏳ Starts in ${diffDays} day${diffDays === 1 ? "" : "s"}`;
  } else if (today <= end) {
    return "🎉 Happening right now!";
  } else {
    return "📋 Past Gathering • Ready to clone for next trip";
  }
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

// ===== ACTIVE EVENT & HOME HUB RENDERING =====
function renderEventSwitcher() {
  const switcher = document.getElementById("event-switcher");
  switcher.innerHTML = events
    .map(
      (ev) =>
        `<option value="${ev.id}" ${ev.id === activeEventId ? "selected" : ""}>📅 Gathering: ${escapeHtml(ev.title)} (${formatDateRangeDisplay(ev.startDate, ev.endDate)})</option>`
    )
    .join("");
}

function renderActiveEvent() {
  const ev = getActiveEvent();
  ensureEventLogisticsFields(ev);

  const stats = getAttendanceStats(ev, null);
  const themeObj = EVENT_THEMES[ev.theme] || EVENT_THEMES.thanksgiving;

  document.documentElement.setAttribute("data-theme", ev.theme);
  document.getElementById("event-theme-badge").textContent = themeObj.label;
  document.getElementById("event-title").textContent = ev.title;
  document.getElementById("event-meta").textContent =
    `${formatDateRangeDisplay(ev.startDate, ev.endDate)} • ${stats.householdCount} Households (${stats.total} Attending)`;
  document.getElementById("event-countdown").textContent =
    getCountdownText(ev.startDate, ev.endDate);

  document.getElementById("location-name").textContent =
    ev.locationName || "Location TBD";
  document.getElementById("location-address").textContent =
    ev.address || "Add an address in Event Setup";
  document.getElementById("location-wifi").textContent =
    ev.wifiInfo || "Not added yet";
  document.getElementById("location-notes").textContent =
    ev.checkinNotes || "No check-in notes yet";

  const myHousehold = getCurrentHousehold();
  const myRoom = ev.roomAssignments?.[myHousehold.id];
  const baseRoomNotes = ev.roomNotes || "No room notes yet";
  document.getElementById("location-rooms").textContent = myRoom
    ? `${myHousehold.shortName} Room: ${myRoom} • (${baseRoomNotes})`
    : baseRoomNotes;

  const mapQuery = encodeURIComponent(ev.address || ev.locationName || "Utah");
  document.getElementById("navigate-btn").href =
    `https://maps.google.com/?q=${mapQuery}`;

  renderEventSwitcher();
  renderHouseholdCommitments();
  renderMealsTab();
  renderItineraryTab();
  renderListsTab();
}

function renderHouseholdCommitments() {
  const ev = getActiveEvent();
  const household = getCurrentHousehold();
  if (!household) return;

  const shortName = household.shortName;
  const items = [];

  const plan = ev.travelPlans?.[household.id];
  if (plan) {
    if (plan.attending === false) {
      items.push(`🚗 <strong>Travel Status:</strong> Marked as not attending this trip`);
    } else {
      items.push(
        `🚗 <strong>Travel:</strong> ${formatShortDay(plan.arrivalDate)} – ${formatShortDay(plan.departureDate)}${plan.arrivalNote ? ` (${escapeHtml(plan.arrivalNote)})` : ""}`
      );
    }
  }

  (ev.mealDays || []).forEach((day) => {
    ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
      const slot = day[slotKey];
      if (slot && slot.mode === "single" && slot.chef === shortName) {
        const label = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
        items.push(
          `🍳 <strong>${formatShortDay(day.date)} ${label}:</strong> ${escapeHtml(slot.dish || "Assigned Chef")}`
        );
      }
    });
  });

  (ev.communalLists || []).forEach((list) => {
    list.items.forEach((item) => {
      if (item.claimedBy === shortName) {
        items.push(
          `🥧 <strong>${escapeHtml(list.title)}:</strong> ${escapeHtml(item.name)}`
        );
      }
    });
  });

  (ev.packingCategories || []).forEach((cat) => {
    (cat.items || []).forEach((gear) => {
      if (gear.claimedBy === shortName) {
        const statusText = gear.packed ? " ✅ Packed" : "";
        items.push(
          `🎒 <strong>Shared Gear:</strong> ${escapeHtml(gear.name)}${statusText}`
        );
      }
    });
  });

  const listEl = document.getElementById("commitments-list");
  if (items.length === 0) {
    listEl.innerHTML = `<div class="commitment-item muted-text">No meals, potluck items, or gear claimed for ${escapeHtml(shortName)} yet.</div>`;
  } else {
    listEl.innerHTML = items
      .map((html) => `<div class="commitment-item">${html}</div>`)
      .join("");
  }
}

// ===== HOUSEHOLD PICKER & ADMIN PERMISSION CHECK =====
function setupHouseholdPicker() {
  const select = document.getElementById("household-select");
  const savedHousehold = localStorage.getItem(STORAGE_KEY_HOUSEHOLD);

  select.innerHTML = households
    .map((h) => `<option value="${escapeHtml(h.name)}">${escapeHtml(h.name)}</option>`)
    .join("");

  if (savedHousehold && households.some((h) => h.name === savedHousehold)) {
    select.value = savedHousehold;
  }

  updateSelectedHouseholdUI(select.value);

  select.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_HOUSEHOLD, select.value);
    openIngredientDishKey = null;
    updateSelectedHouseholdUI(select.value);
  });
}

function updateSelectedHouseholdUI(householdName) {
  document.getElementById("commitments-title").textContent =
    `${householdName} Commitments`;

  const match = households.find((h) => h.name === householdName);
  const setupBtn = document.getElementById("open-setup-btn");
  const newCommCard = document.getElementById("new-communal-list-card");

  if (match) {
    document.getElementById("role-badge").textContent = match.role;
    const isAdmin = match.role === "Admin";
    setupBtn.style.display = isAdmin ? "inline-block" : "none";
    if (newCommCard) newCommCard.style.display = isAdmin ? "block" : "none";
  }

  renderActiveEvent();
}

// ===== MILESTONE 4A: MEALS & POTLUCK SIGN-UPS =====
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
  const scopeLabel =
    selectedMealDay === "all"
      ? "Full Trip Target"
      : `${formatShortDay(selectedMealDay)} On-Site Target`;

  const dietCounts = {};
  DIETARY_OPTIONS.forEach((d) => (dietCounts[d] = 0));
  stats.members.forEach((m) => {
    (m.dietary || []).forEach((tag) => {
      if (dietCounts[tag] !== undefined) dietCounts[tag]++;
    });
  });

  const activeDietSummary = DIETARY_OPTIONS
    .filter((tag) => dietCounts[tag] > 0)
    .map((tag) => `${dietCounts[tag]} ${tag}`)
    .join(", ");

  const dietLine = activeDietSummary
    ? `Dietary needs attending: <strong>${activeDietSummary}</strong>`
    : `Tip: Update arrival/departure days in Itinerary or tag GF/DF in Family.`;

  document.getElementById("meals-headcount-summary").innerHTML = `
    <strong>🍽️ ${scopeLabel}: ~${stats.adultEquiv} Adult-Equivalent Servings</strong>
    <p>${stats.total} people on-site (${stats.adults} adults, ${stats.kids} kids 3–17, ${stats.toddlers} under 3). ${dietLine}</p>
  `;
}

function renderMealsDayStrip(ev) {
  const days = ev.mealDays || [];
  const pills = [
    `<button type="button" class="day-pill ${selectedMealDay === "all" ? "active" : ""}" onclick="setMealDayFilter('all')">All Days (${days.length})</button>`
  ].concat(
    days.map(
      (d) =>
        `<button type="button" class="day-pill ${selectedMealDay === d.date ? "active" : ""}" onclick="setMealDayFilter('${d.date}')">${formatShortDay(d.date)}</button>`
    )
  );

  document.getElementById("meals-day-strip").innerHTML = pills.join("");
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
  if (days.length === 0) {
    container.innerHTML = `<div class="card"><p class="muted-text">No meal days configured yet. Open ⚙️ Event Setup to set dates.</p></div>`;
    return;
  }

  const slotLabels = {
    breakfast: "🌅 Breakfast",
    lunch: "🥪 Lunch",
    dinner: "🍲 Dinner"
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
                    <div class="meal-type-label">${slotLabels[slotKey]}</div>
                    <div class="muted-text" style="font-size: 14px; margin-top: 2px;">
                      ${escapeHtml(slot.dish || "On your own / No assigned meal")}
                    </div>
                  </div>
                  <span class="chef-pill">Free / Leftovers</span>
                </div>
              </div>
            `;
          }

          if (slot.mode === "communal") {
            return `
              <div class="meal-slot-row">
                <div class="meal-slot-top">
                  <div>
                    <div class="meal-type-label">${slotLabels[slotKey]}</div>
                    <div class="meal-dish-title">${escapeHtml(slot.dish || "Communal Potluck Meal")}</div>
                  </div>
                  <span class="chef-pill">🥧 Potluck</span>
                </div>
                ${slot.note ? `<div class="portion-note-box">📝 ${escapeHtml(slot.note)}</div>` : ""}
                <div class="meal-actions-row">
                  <button type="button" class="btn-small" onclick="scrollToPotluckLists()">
                    Jump to Potluck Lists ↓
                  </button>
                  ${
                    isAdmin
                      ? `<button type="button" class="btn-small" onclick="toggleMealEditor('${editorKey}')">${isEditing ? "Close" : "✏️ Edit Title / Note"}</button>`
                      : ""
                  }
                </div>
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
                  <div class="meal-type-label">${slotLabels[slotKey]}</div>
                  <div class="meal-dish-title">
                    ${escapeHtml(slot.dish || (isOpen ? "Open Meal Slot — Needs a Chef" : "Dish TBD"))}
                    ${renderDietBadgesHtml(slot.dietary)}
                  </div>
                </div>
                <span class="chef-pill ${isMine ? "mine" : ""}">
                  ${isOpen ? "Open" : isMine ? `✓ You (${escapeHtml(slot.chef)})` : escapeHtml(slot.chef)}
                </span>
              </div>

              ${slot.note ? `<div class="portion-note-box">📝 <strong>Portion / Cook Note:</strong> ${escapeHtml(slot.note)}</div>` : ""}

              <div class="meal-actions-row">
                ${
                  isOpen
                    ? `<button type="button" class="btn-small primary" onclick="claimSingleMeal(${dayIdx}, '${slotKey}')">🙋 Claim as ${escapeHtml(myShort)}</button>`
                    : ""
                }
                ${
                  isMine || isAdmin || isOpen
                    ? `<button type="button" class="btn-small" onclick="toggleMealEditor('${editorKey}')">${isEditing ? "Close Editor" : "✏️ Dish, Dietary & Note"}</button>`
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
          <div class="day-head-row">
            <h2 style="margin-bottom: 0;">${formatShortDay(day.date)}</h2>
            <span class="headcount-chip">${dayStats.total} here (~${dayStats.adultEquiv} srv)</span>
          </div>
          ${slotsHtml}
        </div>
      `;
    })
    .join("");
}

function renderMealSlotEditorHtml(dayIdx, slotKey, slot, isAdmin, isCommunal) {
  const householdOptions = [
    `<option value="">-- Unassigned (Open) --</option>`,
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
        placeholder="${isCommunal ? "Potluck meal title (e.g., Taco Bar)" : "What are you cooking? (e.g., Carnitas)"}"
      />

      ${
        !isCommunal && isAdmin
          ? `<select id="edit-chef-${dayIdx}-${slotKey}">${householdOptions}</select>`
          : ""
      }

      ${
        !isCommunal
          ? `<div class="dietary-row"><span class="dietary-label">Dietary Tags:</span>${dietToggles}</div>`
          : ""
      }

      <textarea
        id="edit-note-${dayIdx}-${slotKey}"
        rows="2"
        placeholder="Portion history or cook's note (e.g., Used 5 lbs ground beef last time, barely enough)"
      >${escapeHtml(slot.note || "")}</textarea>

      <button type="button" class="btn-small primary" onclick="saveSingleMealEdits(${dayIdx}, '${slotKey}', ${isCommunal})">
        Save Meal Details
      </button>
    </div>
  `;
}

function claimSingleMeal(dayIdx, slotKey) {
  const ev = getActiveEvent();
  const slot = ev.mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;

  slot.chef = getCurrentHousehold().shortName;
  openMealEditorKey = `${dayIdx}-${slotKey}`;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function releaseSingleMeal(dayIdx, slotKey) {
  const ev = getActiveEvent();
  const slot = ev.mealDays?.[dayIdx]?.[slotKey];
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
  const ev = getActiveEvent();
  const slot = ev.mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;

  const dishEl = document.getElementById(`edit-dish-${dayIdx}-${slotKey}`);
  const noteEl = document.getElementById(`edit-note-${dayIdx}-${slotKey}`);
  if (dishEl) slot.dish = dishEl.value;
  if (noteEl) slot.note = noteEl.value;

  slot.dietary = slot.dietary || [];
  if (slot.dietary.includes(tag)) {
    slot.dietary = slot.dietary.filter((t) => t !== tag);
  } else {
    slot.dietary.push(tag);
  }
  saveEventsData();
  renderMealsTab();
}

function saveSingleMealEdits(dayIdx, slotKey, isCommunal) {
  const ev = getActiveEvent();
  const slot = ev.mealDays?.[dayIdx]?.[slotKey];
  if (!slot) return;

  const dishEl = document.getElementById(`edit-dish-${dayIdx}-${slotKey}`);
  const noteEl = document.getElementById(`edit-note-${dayIdx}-${slotKey}`);
  const chefEl = document.getElementById(`edit-chef-${dayIdx}-${slotKey}`);

  if (dishEl) slot.dish = dishEl.value.trim();
  if (noteEl) slot.note = noteEl.value.trim();

  if (!isCommunal) {
    if (chefEl) {
      slot.chef = chefEl.value;
    } else if (!slot.chef) {
      slot.chef = getCurrentHousehold().shortName;
    }
  }

  openMealEditorKey = null;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function scrollToPotluckLists() {
  const anchor = document.getElementById("potluck-lists-anchor");
  if (anchor) anchor.scrollIntoView({ behavior: "smooth" });
}

// ===== COMMUNAL / POTLUCK LISTS =====
function renderCommunalPotluckLists(ev) {
  const filterBar = document.getElementById("potluck-filter-pills");
  filterBar.innerHTML = [
    { key: "all", label: "All" },
    { key: "open", label: "Open" },
    { key: "mine", label: "Mine" }
  ]
    .map(
      (f) =>
        `<button type="button" class="day-pill ${potluckFilter === f.key ? "active" : ""}" style="padding: 5px 10px;" onclick="setPotluckFilter('${f.key}')">${f.label}</button>`
    )
    .join("");

  const lists = ev.communalLists || [];
  const container = document.getElementById("meals-communal-lists");
  const household = getCurrentHousehold();
  const myShort = household.shortName;
  const isAdmin = household.role === "Admin";

  if (lists.length === 0) {
    container.innerHTML = `<div class="card"><p class="muted-text">No communal sign-up lists on this gathering yet. Add one below!</p></div>`;
    return;
  }

  container.innerHTML = lists
    .map((list, listIdx) => {
      const claimedCount = list.items.filter((i) => i.claimedBy).length;
      const draftTags = newPotluckItemDietary[list.id] || [];

      const visibleItemsHtml = list.items
        .map((item, itemIdx) => {
          const isOpen = !item.claimedBy;
          const isMine = item.claimedBy === myShort;

          if (potluckFilter === "open" && !isOpen) return "";
          if (potluckFilter === "mine" && !isMine) return "";

          let actionHtml = "";
          if (isOpen) {
            actionHtml = `<button type="button" class="btn-small primary" onclick="claimPotluckItem(${listIdx}, ${itemIdx})">Claim</button>`;
          } else if (isMine) {
            actionHtml = `
              <button type="button" class="btn-small danger" onclick="releasePotluckItem(${listIdx}, ${itemIdx})">
                ✓ You • Release
              </button>
            `;
          } else {
            actionHtml = `
              <span class="chef-pill">${escapeHtml(item.claimedBy)}</span>
              ${
                isAdmin
                  ? `<button type="button" class="btn-small" title="Clear sign-up" onclick="releasePotluckItem(${listIdx}, ${itemIdx})">✕</button>`
                  : ""
              }
            `;
          }

          const itemDietRow =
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
              <div class="potluck-item-main">
                <div class="potluck-item-name">
                  ${escapeHtml(item.name)}
                  ${renderDietBadgesHtml(item.dietary)}
                </div>
                ${itemDietRow}
              </div>
              <div style="display: flex; align-items: center; gap: 4px;">
                ${actionHtml}
              </div>
            </div>
          `;
        })
        .join("");

      const emptyFilterMsg =
        !visibleItemsHtml
          ? `<p class="muted-text" style="padding: 10px 0; font-size: 13px;">No matching items in this filter.</p>`
          : visibleItemsHtml;

      return `
        <div class="card">
          <div class="household-header">
            <div>
              <h2 style="margin-bottom: 2px;">${escapeHtml(list.title)}</h2>
              <p class="muted-text" style="font-size: 12px;">
                ${claimedCount} of ${list.items.length} items claimed
              </p>
            </div>
          </div>

          <div>${emptyFilterMsg}</div>

          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input
                type="text"
                id="new-item-name-${listIdx}"
                placeholder="Add item (e.g., Deviled Eggs, Ice, Cups)..."
              />
            </div>
            <div class="dietary-row">
              <span class="dietary-label">Dietary:</span>
              ${DIETARY_OPTIONS.map((tag) => {
                const active = draftTags.includes(tag);
                return `<button type="button" class="diet-tag ${active ? "active" : ""}" onclick="toggleDraftPotluckDiet('${list.id}', '${tag}', ${listIdx})">${tag}</button>`;
              }).join("")}
            </div>
            <div class="meal-actions-row" style="margin-top: 2px;">
              <button type="button" class="btn-small primary" onclick="addPotluckItem(${listIdx}, true)">
                + Add & Claim for ${escapeHtml(myShort)}
              </button>
              <button type="button" class="btn-small" onclick="addPotluckItem(${listIdx}, false)">
                + Add as Open Slot
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function setPotluckFilter(filterVal) {
  potluckFilter = filterVal;
  renderMealsTab();
}

function claimPotluckItem(listIdx, itemIdx) {
  const ev = getActiveEvent();
  const item = ev.communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;

  item.claimedBy = getCurrentHousehold().shortName;
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function releasePotluckItem(listIdx, itemIdx) {
  const ev = getActiveEvent();
  const item = ev.communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;

  item.claimedBy = "";
  saveEventsData();
  renderHouseholdCommitments();
  renderMealsTab();
  renderListsTab();
}

function togglePotluckItemDiet(listIdx, itemIdx, tag) {
  const ev = getActiveEvent();
  const item = ev.communalLists?.[listIdx]?.items?.[itemIdx];
  if (!item) return;

  item.dietary = item.dietary || [];
  if (item.dietary.includes(tag)) {
    item.dietary = item.dietary.filter((t) => t !== tag);
  } else {
    item.dietary.push(tag);
  }
  saveEventsData();
  renderMealsTab();
}

function toggleDraftPotluckDiet(listId, tag, listIdx) {
  const inputEl = document.getElementById(`new-item-name-${listIdx}`);
  const typedVal = inputEl ? inputEl.value : "";

  const current = newPotluckItemDietary[listId] || [];
  if (current.includes(tag)) {
    newPotluckItemDietary[listId] = current.filter((t) => t !== tag);
  } else {
    newPotluckItemDietary[listId] = [...current, tag];
  }
  renderMealsTab();

  const restoredInput = document.getElementById(`new-item-name-${listIdx}`);
  if (restoredInput) restoredInput.value = typedVal;
}

function addPotluckItem(listIdx, claimImmediately) {
  const ev = getActiveEvent();
  const list = ev.communalLists?.[listIdx];
  const inputEl = document.getElementById(`new-item-name-${listIdx}`);
  if (!list || !inputEl) return;

  const name = inputEl.value.trim();
  if (!name) {
    alert("Please enter an item name first.");
    return;
  }

  const dietary = [...(newPotluckItemDietary[list.id] || [])];
  list.items.push({
    id: "pi_" + Date.now(),
    name,
    claimedBy: claimImmediately ? getCurrentHousehold().shortName : "",
    dietary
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
  const title = inputEl.value.trim();
  if (!title) {
    alert("Please enter a category title (for example: Taco Bar Toppings).");
    return;
  }

  const ev = getActiveEvent();
  ev.communalLists = ev.communalLists || [];
  ev.communalLists.push({
    id: "comm-" + Date.now(),
    title,
    items: []
  });

  inputEl.value = "";
  saveEventsData();
  renderMealsTab();
}

// ===== MILESTONE 4B: ITINERARY, ARRIVALS, ROOMS & IDEAS BOARD =====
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

  const buttons = document.querySelectorAll("#itinerary-subnav .subnav-btn");
  const keys = ["schedule", "arrivals", "rooms", "ideas"];
  buttons.forEach((btn, idx) => {
    btn.classList.toggle("active", keys[idx] === itinerarySubview);
  });

  keys.forEach((key) => {
    const panel = document.getElementById(`itin-panel-${key}`);
    if (panel) panel.classList.toggle("active", key === itinerarySubview);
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

  const pills = [
    `<button type="button" class="day-pill ${selectedItineraryDay === "all" ? "active" : ""}" onclick="setItineraryDayFilter('all')">All Days (${days.length})</button>`
  ].concat(
    days.map(
      (d) =>
        `<button type="button" class="day-pill ${selectedItineraryDay === d.date ? "active" : ""}" onclick="setItineraryDayFilter('${d.date}')">${formatShortDay(d.date)}</button>`
    )
  );
  document.getElementById("itin-day-strip").innerHTML = pills.join("");

  const listEl = document.getElementById("itin-schedule-list");
  if (days.length === 0) {
    listEl.innerHTML = `<div class="card"><p class="muted-text">No dates configured yet.</p></div>`;
    return;
  }

  listEl.innerHTML = days
    .map((day, dayIdx) => {
      if (selectedItineraryDay !== "all" && day.date !== selectedItineraryDay) return "";

      const dayStats = getAttendanceStats(ev, day.date);
      const isAdding = openAddActivityDay === day.date;

      const itemsHtml =
        (day.items || []).length === 0
          ? `<p class="muted-text" style="padding: 8px 0; font-size: 13px;">No scheduled activities yet — wide open for relaxing or games!</p>`
          : day.items
              .map(
                (act, actIdx) => `
                <div class="activity-row">
                  ${act.time ? `<span class="activity-time">${escapeHtml(act.time)}</span>` : ""}
                  <div class="activity-body">
                    <div class="activity-title">${escapeHtml(act.title)}</div>
                    ${act.note ? `<div class="activity-note">${escapeHtml(act.note)}</div>` : ""}
                  </div>
                  ${
                    isAdmin
                      ? `<button type="button" class="btn-small" title="Remove activity" onclick="deleteItineraryActivity(${dayIdx}, ${actIdx})">✕</button>`
                      : ""
                  }
                </div>
              `
              )
              .join("");

      const addSectionHtml = isAdmin
        ? isAdding
          ? `
            <div class="inline-add-box">
              <div class="inline-add-row">
                <input type="text" id="new-act-time-${dayIdx}" placeholder="Time (e.g., 10:00 AM)" style="max-width: 135px;" />
                <input type="text" id="new-act-title-${dayIdx}" placeholder="Activity name..." />
              </div>
              <input type="text" id="new-act-note-${dayIdx}" placeholder="Optional note or host (e.g., Weather permitting)" />
              <div class="meal-actions-row" style="margin-top: 2px;">
                <button type="button" class="btn-small primary" onclick="addItineraryActivity(${dayIdx})">Save Activity</button>
                <button type="button" class="btn-small" onclick="toggleAddActivityForm(null)">Cancel</button>
              </div>
            </div>
          `
          : `<button type="button" class="add-member-toggle" onclick="toggleAddActivityForm('${day.date}')">+ Add Activity to ${formatShortDay(day.date)}</button>`
        : "";

      return `
        <div class="card">
          <div class="day-head-row">
            <h2 style="margin-bottom: 0;">${formatShortDay(day.date)}</h2>
            <span class="headcount-chip">👥 ${dayStats.total} on-site</span>
          </div>
          <div>${itemsHtml}</div>
          ${addSectionHtml}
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
  const ev = getActiveEvent();
  const day = ev.itineraryDays?.[dayIdx];
  if (!day) return;

  const time = document.getElementById(`new-act-time-${dayIdx}`)?.value.trim() || "";
  const title = document.getElementById(`new-act-title-${dayIdx}`)?.value.trim() || "";
  const note = document.getElementById(`new-act-note-${dayIdx}`)?.value.trim() || "";

  if (!title) {
    alert("Please enter an activity title.");
    return;
  }

  day.items.push({
    id: "it-" + Date.now(),
    time,
    title,
    note
  });

  openAddActivityDay = null;
  saveEventsData();
  renderItineraryTab();
}

function deleteItineraryActivity(dayIdx, actIdx) {
  const ev = getActiveEvent();
  const day = ev.itineraryDays?.[dayIdx];
  if (!day) return;

  day.items.splice(actIdx, 1);
  saveEventsData();
  renderItineraryTab();
}

function renderArrivalsSection(ev) {
  const myHousehold = getCurrentHousehold();
  const isAdmin = myHousehold.role === "Admin";
  const dates = buildDateList(ev.startDate, ev.endDate);
  const container = document.getElementById("itin-arrivals-list");

  container.innerHTML = households
    .map((h) => {
      const plan = ev.travelPlans?.[h.id] || {
        attending: true,
        arrivalDate: ev.startDate,
        arrivalNote: "",
        departureDate: ev.endDate,
        departureNote: ""
      };
      const isMine = h.id === myHousehold.id;
      const canEdit = isMine || isAdmin;
      const isEditing = openTravelEditorHouseholdId === h.id;

      const dateOptionsHtml = (selectedVal) =>
        dates
          .map(
            (d) =>
              `<option value="${d}" ${d === selectedVal ? "selected" : ""}>${formatShortDay(d)}</option>`
          )
          .join("");

      const statusSummary =
        plan.attending === false
          ? `<div class="travel-dates-line muted-text">Not attending this gathering</div>`
          : `
            <div class="travel-dates-line">
              <strong>Arrive:</strong> ${formatShortDay(plan.arrivalDate)} • <strong>Depart:</strong> ${formatShortDay(plan.departureDate)}
            </div>
            ${
              plan.arrivalNote || plan.departureNote
                ? `<div class="travel-notes-line">📝 ${escapeHtml([plan.arrivalNote, plan.departureNote].filter(Boolean).join(" • "))}</div>`
                : ""
            }
          `;

      const editorHtml = isEditing
        ? `
          <div class="meal-editor-box">
            <select id="travel-attending-${h.id}">
              <option value="yes" ${plan.attending !== false ? "selected" : ""}>✅ Attending Gathering (${h.members.length} members)</option>
              <option value="no" ${plan.attending === false ? "selected" : ""}>❌ Unable to Attend</option>
            </select>

            <div class="travel-edit-grid">
              <div>
                <label style="font-size: 11px; font-weight: 700; color: var(--muted);">Arrival Day</label>
                <select id="travel-arr-date-${h.id}">${dateOptionsHtml(plan.arrivalDate)}</select>
              </div>
              <div>
                <label style="font-size: 11px; font-weight: 700; color: var(--muted);">Departure Day</label>
                <select id="travel-dep-date-${h.id}">${dateOptionsHtml(plan.departureDate)}</select>
              </div>
            </div>

            <input
              type="text"
              id="travel-arr-note-${h.id}"
              value="${escapeHtml(plan.arrivalNote || "")}"
              placeholder="Arrival note (e.g., Morning, With RV in tow)"
            />
            <input
              type="text"
              id="travel-dep-note-${h.id}"
              value="${escapeHtml(plan.departureNote || "")}"
              placeholder="Departure note (e.g., Heading home after church)"
            />

            <div class="meal-actions-row">
              <button type="button" class="btn-small primary" onclick="saveHouseholdTravel('${h.id}')">Save Travel Plan</button>
              <button type="button" class="btn-small" onclick="toggleTravelEditor(null)">Cancel</button>
            </div>
          </div>
        `
        : "";

      return `
        <div class="travel-card ${isMine ? "mine" : ""}">
          <div class="meal-slot-top">
            <div>
              <div class="member-name">${escapeHtml(h.name)} (${h.members.length})</div>
              ${statusSummary}
            </div>
            ${
              canEdit && !isEditing
                ? `<button type="button" class="btn-small ${isMine ? "primary" : ""}" onclick="toggleTravelEditor('${h.id}')">✏️ Update</button>`
                : ""
            }
          </div>
          ${editorHtml}
        </div>
      `;
    })
    .join("");
}

function toggleTravelEditor(householdId) {
  openTravelEditorHouseholdId =
    openTravelEditorHouseholdId === householdId ? null : householdId;
  renderItineraryTab();
}

function saveHouseholdTravel(householdId) {
  const ev = getActiveEvent();
  const attending =
    document.getElementById(`travel-attending-${householdId}`).value === "yes";
  const arrivalDate = document.getElementById(`travel-arr-date-${householdId}`).value;
  const departureDate = document.getElementById(`travel-dep-date-${householdId}`).value;
  const arrivalNote = document.getElementById(`travel-arr-note-${householdId}`).value.trim();
  const departureNote = document.getElementById(`travel-dep-note-${householdId}`).value.trim();

  if (attending && departureDate < arrivalDate) {
    alert("Departure day needs to be on or after arrival day.");
    return;
  }

  ev.travelPlans[householdId] = {
    attending,
    arrivalDate,
    arrivalNote,
    departureDate,
    departureNote
  };

  openTravelEditorHouseholdId = null;
  saveEventsData();
  renderActiveEvent();
}

function renderRoomsSection(ev) {
  const myHousehold = getCurrentHousehold();
  const isAdmin = myHousehold.role === "Admin";

  document.getElementById("itin-room-overview").textContent =
    ev.roomNotes || "No general sleeping notes added yet.";

  document.getElementById("itin-room-overview-editor").innerHTML = isAdmin
    ? `
      <div class="room-input-row">
        <input
          type="text"
          id="general-room-notes-input"
          value="${escapeHtml(ev.roomNotes || "")}"
          placeholder="General room/RV notes..."
        />
        <button type="button" class="btn-small primary" onclick="saveGeneralRoomNotes()">Save Note</button>
      </div>
    `
    : "";

  document.getElementById("itin-rooms-list").innerHTML = households
    .map((h) => {
      const assigned = ev.roomAssignments?.[h.id] || "TBD";
      const isMine = h.id === myHousehold.id;

      return `
        <div class="room-row">
          <div class="meal-slot-top">
            <div class="member-name">
              ${escapeHtml(h.name)} ${isMine ? `<span class="diet-mini">You</span>` : ""}
            </div>
            <span class="muted-text" style="font-size: 12px;">${h.members.length} ppl</span>
          </div>
          ${
            isAdmin
              ? `
                <div class="room-input-row">
                  <input
                    type="text"
                    id="room-assign-${h.id}"
                    value="${escapeHtml(assigned)}"
                    placeholder="Assign bedroom, bunk room, or RV spot..."
                  />
                  <button type="button" class="btn-small" onclick="saveHouseholdRoom('${h.id}')">Save</button>
                </div>
              `
              : `<div class="muted-text" style="font-size: 13px;">🛏️ ${escapeHtml(assigned)}</div>`
          }
        </div>
      `;
    })
    .join("");
}

function saveGeneralRoomNotes() {
  const ev = getActiveEvent();
  const val = document.getElementById("general-room-notes-input").value.trim();
  ev.roomNotes = val;
  saveEventsData();
  renderActiveEvent();
}

function saveHouseholdRoom(householdId) {
  const ev = getActiveEvent();
  const val = document.getElementById(`room-assign-${householdId}`).value.trim();
  ev.roomAssignments[householdId] = val || "TBD";
  saveEventsData();
  renderActiveEvent();
}

function renderIdeasBoard(ev) {
  const myHousehold = getCurrentHousehold();
  const myShort = myHousehold.shortName;
  const isAdmin = myHousehold.role === "Admin";
  const container = document.getElementById("itin-ideas-list");

  const ideas = [...(ev.ideasBoard || [])].sort(
    (a, b) => (b.votes?.length || 0) - (a.votes?.length || 0)
  );

  if (ideas.length === 0) {
    container.innerHTML = `<p class="muted-text">No activity ideas pitched yet — post the first one above!</p>`;
    return;
  }

  const dayOptions = (ev.itineraryDays || [])
    .map((d) => `<option value="${d.date}">${formatShortDay(d.date)}</option>`)
    .join("");

  container.innerHTML = ideas
    .map((idea) => {
      const votes = idea.votes || [];
      const hasVoted = votes.includes(myShort);
      const isScheduling = openScheduleIdeaId === idea.id;

      return `
        <div class="idea-row">
          <div class="idea-top">
            <div>
              <div class="idea-text">${escapeHtml(idea.text)}</div>
              <div class="idea-meta">
                Pitched by ${escapeHtml(idea.addedBy)}${votes.length ? ` • Liked by ${votes.map(escapeHtml).join(", ")}` : ""}
              </div>
            </div>
            <button
              type="button"
              class="vote-btn ${hasVoted ? "voted" : ""}"
              onclick="toggleIdeaVote('${idea.id}')"
            >
              👍 ${votes.length}
            </button>
          </div>

          ${
            isAdmin
              ? `
                <div class="meal-actions-row">
                  <button type="button" class="btn-small" onclick="toggleScheduleIdea('${idea.id}')">
                    ${isScheduling ? "Close" : "📅 Add to Schedule"}
                  </button>
                  <button type="button" class="btn-small danger" onclick="deleteIdea('${idea.id}')">Remove</button>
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
                    <input type="text" id="sched-idea-time-${idea.id}" placeholder="Time (e.g., 8:00 PM)" />
                  </div>
                  <button type="button" class="btn-small primary" onclick="promoteIdeaToSchedule('${idea.id}')">
                    Confirm on Itinerary
                  </button>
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
  if (!text) {
    alert("Type an activity or game idea first.");
    return;
  }

  const ev = getActiveEvent();
  const myShort = getCurrentHousehold().shortName;
  ev.ideasBoard.push({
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
  const ev = getActiveEvent();
  const idea = (ev.ideasBoard || []).find((i) => i.id === ideaId);
  if (!idea) return;

  const myShort = getCurrentHousehold().shortName;
  idea.votes = idea.votes || [];
  if (idea.votes.includes(myShort)) {
    idea.votes = idea.votes.filter((v) => v !== myShort);
  } else {
    idea.votes.push(myShort);
  }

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
    title: idea.text,
    note: `From Ideas Board (pitched by ${idea.addedBy})`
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

// ===== MILESTONE 4C: SMART GROCERY CHECKLIST & SHARED PACKING LISTS =====
function setListsSubview(subview) {
  listsSubview = subview;
  renderListsTab();
}

function setPackingFilter(filterVal) {
  packingFilter = filterVal;
  renderListsTab();
}

function renderListsTab() {
  const ev = getActiveEvent();
  if (!ev) return;

  const btns = document.querySelectorAll("#lists-subnav .subnav-btn");
  const keys = ["grocery", "packing"];
  btns.forEach((btn, idx) => {
    btn.classList.toggle("active", keys[idx] === listsSubview);
  });

  keys.forEach((key) => {
    const panel = document.getElementById(`lists-panel-${key}`);
    if (panel) panel.classList.toggle("active", key === listsSubview);
  });

  renderSmartGrocerySection(ev);
  renderPackingAndGearSection(ev);
}

// Pulls all single-household meals & potluck items claimed by the selected household
function collectClaimedFoodItems(ev, shortName) {
  const claimed = [];

  (ev.mealDays || []).forEach((day) => {
    ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
      const slot = day[slotKey];
      if (slot && slot.mode === "single" && slot.chef === shortName) {
        const mealLabel = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
        claimed.push({
          key: `meal_${day.date}_${slotKey}`,
          title: slot.dish || `${mealLabel} (Dish TBD)`,
          subtitle: `${formatShortDay(day.date)} ${mealLabel}${slot.note ? ` • Note: ${slot.note}` : ""}`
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
          subtitle: list.title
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
    `${household.shortName}'s Meal & Potluck Items`;

  let totalGroceryTasks = 0;
  let checkedGroceryTasks = 0;

  // Render auto-pulled dishes & their custom ingredient breakdowns
  const claimedContainer = document.getElementById("grocery-claimed-list");
  if (claimedFood.length === 0) {
    claimedContainer.innerHTML = `<p class="muted-text" style="padding: 6px 0; font-size: 13px;">No meals or potluck items claimed for ${escapeHtml(household.shortName)} yet. Claim dishes on the Meals tab and they appear here automatically!</p>`;
  } else {
    claimedContainer.innerHTML = claimedFood
      .map((dish) => {
        const isTopChecked = Boolean(hLists.checkedAutoKeys[dish.key]);
        const ingredients = hLists.dishIngredients[dish.key] || [];
        const isAddingIng = openIngredientDishKey === dish.key;

        totalGroceryTasks += 1 + ingredients.length;
        if (isTopChecked) checkedGroceryTasks += 1;
        checkedGroceryTasks += ingredients.filter((i) => i.checked).length;

        const ingredientsHtml =
          ingredients.length > 0
            ? `
              <div class="ingredients-nest">
                ${ingredients
                  .map(
                    (ing) => `
                    <div class="ingredient-item">
                      <label class="check-label-wrap">
                        <input
                          type="checkbox"
                          ${ing.checked ? "checked" : ""}
                          onchange="toggleDishIngredientCheck('${dish.key}', '${ing.id}')"
                        />
                        <span class="check-title ${ing.checked ? "done" : ""}" style="font-size: 13px; font-weight: 600;">
                          ${escapeHtml(ing.text)}
                        </span>
                      </label>
                      <button
                        type="button"
                        class="btn-small"
                        style="padding: 2px 7px;"
                        onclick="deleteDishIngredient('${dish.key}', '${ing.id}')"
                      >✕</button>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            `
            : "";

        const addIngredientFormHtml = isAddingIng
          ? `
            <div class="inline-add-box" style="margin-left: 28px;">
              <div class="inline-add-row">
                <input
                  type="text"
                  id="ing-input-${dish.key}"
                  placeholder="Ingredient & qty (e.g., 6 lbs pork shoulder)..."
                />
                <button type="button" class="btn-small primary" onclick="addDishIngredient('${dish.key}')">
                  Add
                </button>
              </div>
            </div>
          `
          : "";

        return `
          <div class="check-row" style="flex-direction: column; align-items: stretch;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
              <label class="check-label-wrap">
                <input
                  type="checkbox"
                  ${isTopChecked ? "checked" : ""}
                  onchange="toggleAutoGroceryCheck('${dish.key}')"
                />
                <div>
                  <div class="check-title ${isTopChecked ? "done" : ""}">${escapeHtml(dish.title)}</div>
                  <div class="check-meta">${escapeHtml(dish.subtitle)}</div>
                </div>
              </label>
              <button
                type="button"
                class="btn-small"
                onclick="toggleDishIngredientBox('${dish.key}')"
              >
                ${isAddingIng ? "Done" : "+ Ingredients"}
              </button>
            </div>
            ${ingredientsHtml}
            ${addIngredientFormHtml}
          </div>
        `;
      })
      .join("");
  }

  // Render extra custom household groceries
  const customGroceries = hLists.customGroceries || [];
  totalGroceryTasks += customGroceries.length;
  checkedGroceryTasks += customGroceries.filter((g) => g.checked).length;

  const customContainer = document.getElementById("grocery-custom-list");
  if (customGroceries.length === 0) {
    customContainer.innerHTML = `<p class="muted-text" style="padding: 6px 0; font-size: 13px;">No extra groceries added for ${escapeHtml(household.shortName)} yet.</p>`;
  } else {
    customContainer.innerHTML = customGroceries
      .map(
        (item) => `
          <div class="check-row">
            <label class="check-label-wrap">
              <input
                type="checkbox"
                ${item.checked ? "checked" : ""}
                onchange="toggleCustomGroceryItem('${item.id}')"
              />
              <span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span>
            </label>
            <button type="button" class="btn-small" onclick="deleteCustomGroceryItem('${item.id}')">✕</button>
          </div>
        `
      )
      .join("");
  }

  document.getElementById("grocery-progress-banner").innerHTML = `
    <strong>🛒 ${escapeHtml(household.shortName)} Grocery Progress: ${checkedGroceryTasks} of ${totalGroceryTasks} Checked</strong>
    <p>Check items off right in the store aisle — your progress saves automatically.</p>
  `;
}

function toggleAutoGroceryCheck(dishKey) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.checkedAutoKeys[dishKey] = !hLists.checkedAutoKeys[dishKey];
  saveEventsData();
  renderListsTab();
}

function toggleDishIngredientBox(dishKey) {
  openIngredientDishKey = openIngredientDishKey === dishKey ? null : dishKey;
  renderListsTab();
}

function addDishIngredient(dishKey) {
  const input = document.getElementById(`ing-input-${dishKey}`);
  const text = input?.value.trim() || "";
  if (!text) {
    alert("Type an ingredient and quantity first.");
    return;
  }

  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.dishIngredients[dishKey] = hLists.dishIngredients[dishKey] || [];
  hLists.dishIngredients[dishKey].push({
    id: "ing_" + Date.now(),
    text,
    checked: false
  });

  saveEventsData();
  renderListsTab();
}

function toggleDishIngredientCheck(dishKey, ingId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  const ing = (hLists.dishIngredients[dishKey] || []).find((i) => i.id === ingId);
  if (!ing) return;

  ing.checked = !ing.checked;
  saveEventsData();
  renderListsTab();
}

function deleteDishIngredient(dishKey, ingId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.dishIngredients[dishKey] = (hLists.dishIngredients[dishKey] || []).filter(
    (i) => i.id !== ingId
  );
  saveEventsData();
  renderListsTab();
}

function addCustomGroceryItem() {
  const input = document.getElementById("new-custom-grocery-input");
  const text = input.value.trim();
  if (!text) {
    alert("Enter a grocery item first.");
    return;
  }

  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.customGroceries.push({
    id: "cg_" + Date.now(),
    text,
    checked: false
  });

  input.value = "";
  saveEventsData();
  renderListsTab();
}

function toggleCustomGroceryItem(itemId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  const item = hLists.customGroceries.find((i) => i.id === itemId);
  if (!item) return;

  item.checked = !item.checked;
  saveEventsData();
  renderListsTab();
}

function deleteCustomGroceryItem(itemId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.customGroceries = hLists.customGroceries.filter((i) => i.id !== itemId);
  saveEventsData();
  renderListsTab();
}

function clearCheckedCustomGroceries() {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.customGroceries = hLists.customGroceries.filter((i) => !i.checked);
  saveEventsData();
  renderListsTab();
}

// ===== SHARED PACKING, GAMES & PERSONAL SUITCASE CHECKLIST =====
function renderPackingAndGearSection(ev) {
  const household = getCurrentHousehold();
  const myShort = household.shortName;
  const isAdmin = household.role === "Admin";
  const hLists = getHouseholdListState(ev, household.id);

  // Filter pills: All / Mine / Needed
  document.getElementById("packing-filter-pills").innerHTML = [
    { key: "all", label: "All" },
    { key: "mine", label: "My Gear" },
    { key: "open", label: "Needed" }
  ]
    .map(
      (f) =>
        `<button type="button" class="day-pill ${packingFilter === f.key ? "active" : ""}" style="padding: 5px 10px;" onclick="setPackingFilter('${f.key}')">${f.label}</button>`
    )
    .join("");

  const categories = ev.packingCategories || [];
  document.getElementById("shared-packing-categories").innerHTML = categories
    .map((cat, catIdx) => {
      const rowsHtml = (cat.items || [])
        .map((item, itemIdx) => {
          const isOpen = !item.claimedBy;
          const isMine = item.claimedBy === myShort;

          if (packingFilter === "mine" && !isMine) return "";
          if (packingFilter === "open" && !isOpen) return "";

          let rightControls = "";
          if (isOpen) {
            rightControls = `<button type="button" class="btn-small primary" onclick="claimGearItem(${catIdx}, ${itemIdx})">I'll Bring</button>`;
          } else if (isMine) {
            rightControls = `
              ${item.packed ? `<span class="packed-pill">✓ Packed</span>` : ""}
              <button type="button" class="btn-small danger" onclick="releaseGearItem(${catIdx}, ${itemIdx})">Release</button>
            `;
          } else {
            rightControls = `
              ${item.packed ? `<span class="packed-pill">✓ Packed</span>` : ""}
              <span class="chef-pill">${escapeHtml(item.claimedBy)}</span>
              ${
                isAdmin
                  ? `<button type="button" class="btn-small" title="Unassign" onclick="releaseGearItem(${catIdx}, ${itemIdx})">✕</button>`
                  : ""
              }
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
                <div>
                  <div class="check-title ${item.packed ? "done" : ""}">${escapeHtml(item.name)}</div>
                  <div class="check-meta">
                    ${
                      isOpen
                        ? "Needs someone to bring"
                        : isMine
                        ? "Assigned to your household — check box when loaded in car"
                        : `Bringing: ${escapeHtml(item.claimedBy)}`
                    }
                  </div>
                </div>
              </label>
              <div style="display: flex; align-items: center; gap: 4px;">
                ${rightControls}
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="card">
          <h2>${escapeHtml(cat.title)}</h2>
          <div>
            ${
              rowsHtml ||
              `<p class="muted-text" style="padding: 8px 0; font-size: 13px;">No items in this filter.</p>`
            }
          </div>

          <div class="add-potluck-form">
            <div class="add-potluck-row">
              <input
                type="text"
                id="new-gear-input-${catIdx}"
                placeholder="Add game, cooler, folding table, sleeping pad..."
              />
            </div>
            <div class="meal-actions-row" style="margin-top: 2px;">
              <button type="button" class="btn-small primary" onclick="addGearItem(${catIdx}, true)">
                + I'm Bringing This (${escapeHtml(myShort)})
              </button>
              <button type="button" class="btn-small" onclick="addGearItem(${catIdx}, false)">
                + Request as Needed
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  // Personal Household Packing List
  document.getElementById("personal-packing-heading").textContent =
    `🧳 ${household.shortName}'s Personal Packing List`;

  const personalItems = hLists.personalPacking || [];
  const personalContainer = document.getElementById("personal-packing-list");
  if (personalItems.length === 0) {
    personalContainer.innerHTML = `<p class="muted-text" style="padding: 6px 0; font-size: 13px;">Add your family's suitcases, kid gear, or chargers below.</p>`;
  } else {
    personalContainer.innerHTML = personalItems
      .map(
        (item) => `
          <div class="check-row">
            <label class="check-label-wrap">
              <input
                type="checkbox"
                ${item.checked ? "checked" : ""}
                onchange="togglePersonalPackItem('${item.id}')"
              />
              <span class="check-title ${item.checked ? "done" : ""}">${escapeHtml(item.text)}</span>
            </label>
            <button type="button" class="btn-small" onclick="deletePersonalPackItem('${item.id}')">✕</button>
          </div>
        `
      )
      .join("");
  }
}

function claimGearItem(catIdx, itemIdx) {
  const ev = getActiveEvent();
  const item = ev.packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;

  item.claimedBy = getCurrentHousehold().shortName;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function releaseGearItem(catIdx, itemIdx) {
  const ev = getActiveEvent();
  const item = ev.packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;

  item.claimedBy = "";
  item.packed = false;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function toggleGearPacked(catIdx, itemIdx) {
  const ev = getActiveEvent();
  const item = ev.packingCategories?.[catIdx]?.items?.[itemIdx];
  if (!item) return;

  if (!item.claimedBy) {
    item.claimedBy = getCurrentHousehold().shortName;
  }
  item.packed = !item.packed;
  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function addGearItem(catIdx, claimImmediately) {
  const ev = getActiveEvent();
  const cat = ev.packingCategories?.[catIdx];
  const input = document.getElementById(`new-gear-input-${catIdx}`);
  if (!cat || !input) return;

  const name = input.value.trim();
  if (!name) {
    alert("Enter a game or gear item name first.");
    return;
  }

  cat.items.push({
    id: "gear_" + Date.now(),
    name,
    claimedBy: claimImmediately ? getCurrentHousehold().shortName : "",
    packed: false
  });

  if (packingFilter === "open" && claimImmediately) packingFilter = "all";

  saveEventsData();
  renderHouseholdCommitments();
  renderListsTab();
}

function addPersonalPackItem() {
  const input = document.getElementById("new-personal-pack-input");
  const text = input.value.trim();
  if (!text) {
    alert("Enter a personal packing item first.");
    return;
  }

  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.personalPacking.push({
    id: "pp_" + Date.now(),
    text,
    checked: false
  });

  input.value = "";
  saveEventsData();
  renderListsTab();
}

function togglePersonalPackItem(itemId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  const item = hLists.personalPacking.find((i) => i.id === itemId);
  if (!item) return;

  item.checked = !item.checked;
  saveEventsData();
  renderListsTab();
}

function deletePersonalPackItem(itemId) {
  const ev = getActiveEvent();
  const hLists = getHouseholdListState(ev, getCurrentHousehold().id);
  hLists.personalPacking = hLists.personalPacking.filter((i) => i.id !== itemId);
  saveEventsData();
  renderListsTab();
}

// ===== EVENT SETUP MODAL & CLONING LOGIC =====
function openEventSetupModal(mode = "edit") {
  setupMode = mode;
  document.getElementById("event-setup-modal").classList.add("open");

  document.querySelectorAll(".mode-btn").forEach((btn) => {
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

function closeEventSetupModal() {
  document.getElementById("event-setup-modal").classList.remove("open");
}

function populateSetupFormFromEvent(sourceEvent, isClone) {
  document.getElementById("setup-title").value = isClone
    ? `${sourceEvent.title} (Copy)`
    : sourceEvent.title;
  document.getElementById("setup-theme").value = sourceEvent.theme;
  document.getElementById("setup-start").value = sourceEvent.startDate;
  document.getElementById("setup-end").value = sourceEvent.endDate;
  document.getElementById("setup-location-name").value = sourceEvent.locationName || "";
  document.getElementById("setup-address").value = sourceEvent.address || "";
  document.getElementById("setup-wifi").value = isClone ? "" : (sourceEvent.wifiInfo || "");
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
  document.getElementById("setup-theme").value = "summer";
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
    const existingByDate = draftMealDays.find((d) => d.date === dateStr);
    const existingByIndex = draftMealDays[idx];
    const template = existingByDate || existingByIndex;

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

  renderDraftMealDaysSetup();
}

function renderDraftMealDaysSetup() {
  const container = document.getElementById("setup-meal-days");
  if (draftMealDays.length === 0) {
    container.innerHTML = `<p class="muted-text">Pick a start and end date above to configure daily meals.</p>`;
    return;
  }

  container.innerHTML = draftMealDays
    .map((day, idx) => {
      const renderOptions = (selectedMode) =>
        MEAL_MODES.map(
          (m) =>
            `<option value="${m.value}" ${m.value === selectedMode ? "selected" : ""}>${m.label}</option>`
        ).join("");

      return `
        <div class="meal-day-setup">
          <div class="meal-day-title">Day ${idx + 1} • ${formatShortDay(day.date)}</div>
          <div class="meal-slot-grid">
            <div>
              <label>Breakfast</label>
              <select onchange="updateDraftMealMode(${idx}, 'breakfast', this.value)">
                ${renderOptions(day.breakfast.mode)}
              </select>
            </div>
            <div>
              <label>Lunch</label>
              <select onchange="updateDraftMealMode(${idx}, 'lunch', this.value)">
                ${renderOptions(day.lunch.mode)}
              </select>
            </div>
            <div>
              <label>Dinner</label>
              <select onchange="updateDraftMealMode(${idx}, 'dinner', this.value)">
                ${renderOptions(day.dinner.mode)}
              </select>
            </div>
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
  if (newMode === "none") {
    slot.chef = "";
  } else if (newMode === "communal") {
    slot.chef = "Potluck";
  }
}

function saveEventFromModal() {
  const title = document.getElementById("setup-title").value.trim();
  const theme = document.getElementById("setup-theme").value;
  const startDate = document.getElementById("setup-start").value;
  const endDate = document.getElementById("setup-end").value;

  if (!title || !startDate || !endDate) {
    alert("Please enter a gathering name, start date, and end date.");
    return;
  }

  if (parseLocalDate(endDate) < parseLocalDate(startDate)) {
    alert("End date needs to be on or after the start date.");
    return;
  }

  const commonFields = {
    title,
    theme,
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
    clonedCommunal.forEach((list) => {
      list.items.forEach((item) => {
        item.claimedBy = "";
      });
    });

    const clonedPacking = JSON.parse(JSON.stringify(sourceEv.packingCategories || []));
    clonedPacking.forEach((cat) => {
      (cat.items || []).forEach((item) => {
        item.claimedBy = "";
        item.packed = false;
      });
    });

    const clonedIdeas = JSON.parse(JSON.stringify(sourceEv.ideasBoard || [])).map(
      (idea) => ({ ...idea, votes: [] })
    );

    const newEvent = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: clonedCommunal,
      packingCategories: clonedPacking,
      ideasBoard: clonedIdeas,
      householdLists: {}
    };
    ensureEventLogisticsFields(newEvent);
    events.push(newEvent);
    activeEventId = newEvent.id;
  } else {
    const newEvent = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: [],
      householdLists: {}
    };
    ensureEventLogisticsFields(newEvent);
    events.push(newEvent);
    activeEventId = newEvent.id;
  }

  openMealEditorKey = null;
  openIngredientDishKey = null;
  saveEventsData();
  localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
  renderActiveEvent();
  closeEventSetupModal();
}

// ===== FAMILY DIRECTORY RENDERING & UPDATES =====
function renderFamilyDirectory(searchTerm = "") {
  const allMembers = households.flatMap((h) =>
    h.members.map((m) => ({
      ...m,
      householdName: h.shortName,
      age: calculateAge(m.birthdate)
    }))
  );

  const adults = allMembers.filter((m) => m.age >= 18).length;
  const kids = allMembers.filter((m) => m.age >= 3 && m.age < 18).length;
  const underThree = allMembers.filter((m) => m.age < 3).length;

  document.getElementById("family-stats-grid").innerHTML = `
    <div class="stat-box"><div class="stat-num">${allMembers.length}</div><div class="stat-label">Total</div></div>
    <div class="stat-box"><div class="stat-num">${adults}</div><div class="stat-label">Adults 18+</div></div>
    <div class="stat-box"><div class="stat-num">${kids}</div><div class="stat-label">Kids 3–17</div></div>
    <div class="stat-box"><div class="stat-num">${underThree}</div><div class="stat-label">Under 3</div></div>
  `;

  const upcoming = allMembers
    .map((m) => ({ ...m, bday: getNextBirthdayInfo(m.birthdate) }))
    .sort((a, b) => a.bday.daysUntil - b.bday.daysUntil)
    .slice(0, 5);

  document.getElementById("upcoming-birthdays-list").innerHTML = upcoming
    .map((m) => {
      const whenText =
        m.bday.daysUntil === 0
          ? "🎉 Today!"
          : `in ${m.bday.daysUntil}d (${m.bday.shortDate})`;
      return `
        <div class="birthday-row">
          <div>
            <strong>${escapeHtml(m.name)}</strong>
            <span class="muted-text"> • ${escapeHtml(m.householdName)}</span>
          </div>
          <span class="bday-pill">Turns ${m.bday.turningAge} ${whenText}</span>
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
      <div class="shirt-chip">
        <div class="shirt-size-label">${size}</div>
        <div class="shirt-size-count">${sizeCounts[size]}</div>
      </div>
    `
  ).join("");

  const q = searchTerm.trim().toLowerCase();
  const container = document.getElementById("households-directory");

  container.innerHTML = households
    .map((h) => {
      const matchingMembers = h.members.filter((m) => {
        if (!q) return true;
        return (
          h.name.toLowerCase().includes(q) ||
          m.name.toLowerCase().includes(q) ||
          m.shirt.toLowerCase() === q
        );
      });

      if (q && matchingMembers.length === 0) return "";

      const combinedAge = h.members.reduce(
        (sum, m) => sum + calculateAge(m.birthdate),
        0
      );

      return `
        <div class="card">
          <div class="household-header">
            <div>
              <h2 style="margin-bottom: 2px;">${escapeHtml(h.name)}</h2>
              <p class="muted-text" style="font-size: 12px;">
                ${h.members.length} members • Combined age: ${combinedAge}
              </p>
            </div>
            <select class="role-select" onchange="changeHouseholdRole('${h.id}', this.value)">
              <option value="Admin" ${h.role === "Admin" ? "selected" : ""}>Admin</option>
              <option value="Member" ${h.role === "Member" ? "selected" : ""}>Member</option>
            </select>
          </div>

          <div>
            ${matchingMembers
              .map((m) => {
                const age = calculateAge(m.birthdate);
                const shirtOptions = SHIRT_SIZES.map(
                  (s) =>
                    `<option value="${s}" ${m.shirt === s ? "selected" : ""}>👕 ${s}</option>`
                ).join("");

                const dietButtons = DIETARY_OPTIONS.map((tag) => {
                  const isActive = (m.dietary || []).includes(tag);
                  return `<button type="button" class="diet-tag ${isActive ? "active" : ""}" onclick="toggleDietary('${h.id}', '${m.id}', '${tag}')">${tag}</button>`;
                }).join("");

                return `
                  <div class="member-row">
                    <div class="member-main">
                      <div>
                        <div class="member-name">${escapeHtml(m.name)}</div>
                        <div class="member-sub">Age ${age} • ${formatBirthdate(m.birthdate)}</div>
                      </div>
                      <select class="shirt-select" onchange="changeMemberShirt('${h.id}', '${m.id}', this.value)">
                        ${shirtOptions}
                      </select>
                    </div>
                    <div class="dietary-row">
                      <span class="dietary-label">Dietary:</span>
                      ${dietButtons}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <button type="button" class="add-member-toggle" onclick="toggleAddMemberForm('${h.id}')">
            + Add Member to ${escapeHtml(h.shortName)}
          </button>

          <div class="add-member-form" id="add-form-${h.id}">
            <input type="text" id="new-name-${h.id}" placeholder="Full Name (e.g., Baby Wells)" />
            <input type="date" id="new-bday-${h.id}" />
            <select id="new-shirt-${h.id}">
              ${SHIRT_SIZES.map((s) => `<option value="${s}">Shirt Size: ${s}</option>`).join("")}
            </select>
            <button type="button" class="btn-primary" style="margin-top: 4px;" onclick="addFamilyMember('${h.id}')">
              Save Family Member
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

function changeMemberShirt(householdId, memberId, newSize) {
  const household = households.find((h) => h.id === householdId);
  const member = household?.members.find((m) => m.id === memberId);
  if (member) {
    member.shirt = newSize;
    saveFamilyData();
    renderFamilyDirectory(document.getElementById("family-search").value);
  }
}

function toggleDietary(householdId, memberId, tag) {
  const household = households.find((h) => h.id === householdId);
  const member = household?.members.find((m) => m.id === memberId);
  if (!member) return;

  member.dietary = member.dietary || [];
  if (member.dietary.includes(tag)) {
    member.dietary = member.dietary.filter((t) => t !== tag);
  } else {
    member.dietary.push(tag);
  }
  saveFamilyData();
  renderFamilyDirectory(document.getElementById("family-search").value);
  renderMealsTab();
}

function changeHouseholdRole(householdId, newRole) {
  const household = households.find((h) => h.id === householdId);
  if (household) {
    household.role = newRole;
    saveFamilyData();
    updateSelectedHouseholdUI(document.getElementById("household-select").value);
  }
}

function toggleAddMemberForm(householdId) {
  document.getElementById(`add-form-${householdId}`).classList.toggle("open");
}

function addFamilyMember(householdId) {
  const nameInput = document.getElementById(`new-name-${householdId}`);
  const bdayInput = document.getElementById(`new-bday-${householdId}`);
  const shirtInput = document.getElementById(`new-shirt-${householdId}`);

  const name = nameInput.value.trim();
  const birthdate = bdayInput.value;

  if (!name || !birthdate) {
    alert("Please enter both a name and a birthdate.");
    return;
  }

  const household = households.find((h) => h.id === householdId);
  if (household) {
    household.members.push({
      id: "m" + Date.now(),
      name,
      birthdate,
      shirt: shirtInput.value,
      dietary: []
    });
    saveFamilyData();
    renderActiveEvent();
    renderFamilyDirectory(document.getElementById("family-search").value);
  }
}

// ===== TAB NAVIGATION & INITIALIZATION =====
function setupTabNavigation() {
  const navButtons = document.querySelectorAll(".nav-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");

      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${targetTab}`);
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function setupEventModalListeners() {
  document.getElementById("open-setup-btn").addEventListener("click", () => {
    openEventSetupModal("edit");
  });

  document.getElementById("close-setup-btn").addEventListener("click", closeEventSetupModal);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openEventSetupModal(btn.getAttribute("data-mode"));
    });
  });

  document.getElementById("clone-source-select").addEventListener("change", (e) => {
    const source = events.find((ev) => ev.id === e.target.value);
    if (source) populateSetupFormFromEvent(source, true);
  });

  document.getElementById("setup-start").addEventListener("change", syncDraftMealDaysToDates);
  document.getElementById("setup-end").addEventListener("change", syncDraftMealDaysToDates);
  document.getElementById("save-event-btn").addEventListener("click", saveEventFromModal);

  document.getElementById("event-switcher").addEventListener("change", (e) => {
    activeEventId = e.target.value;
    localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
    openMealEditorKey = null;
    openIngredientDishKey = null;
    selectedMealDay = "all";
    selectedItineraryDay = "all";
    openTravelEditorHouseholdId = null;
    renderActiveEvent();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadFamilyData();
  loadEventsData();
  setupHouseholdPicker();
  renderActiveEvent();
  renderFamilyDirectory();
  setupTabNavigation();
  setupEventModalListeners();

  document.getElementById("family-search").addEventListener("input", (e) => {
    renderFamilyDirectory(e.target.value);
  });
});