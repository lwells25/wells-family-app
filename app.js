const STORAGE_KEY_HOUSEHOLD = "wells_selected_household";
const STORAGE_KEY_FAMILY_DATA = "wells_family_directory_v1";
const STORAGE_KEY_EVENTS = "wells_events_v1";
const STORAGE_KEY_ACTIVE_EVENT_ID = "wells_active_event_id";

let households = [];
let events = [];
let activeEventId = "";

// Draft state while Event Setup modal is open
let setupMode = "edit"; // "edit" | "clone" | "new"
let draftMealDays = [];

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
  } else {
    events = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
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

function saveEventsData() {
  localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
}

function getActiveEvent() {
  return events.find((e) => e.id === activeEventId) || events[0];
}

// ===== DATE & AGE HELPERS =====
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
  // Cap at 14 days so an accidental typo doesn't create hundreds of rows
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

// ===== ACTIVE EVENT & HOME HUB RENDERING =====
function renderEventSwitcher() {
  const switcher = document.getElementById("event-switcher");
  switcher.innerHTML = events
    .map(
      (ev) =>
        `<option value="${ev.id}" ${ev.id === activeEventId ? "selected" : ""}>📅 Gathering: ${ev.title} (${formatDateRangeDisplay(ev.startDate, ev.endDate)})</option>`
    )
    .join("");
}

function renderActiveEvent() {
  const ev = getActiveEvent();
  const totalMembers = households.reduce((sum, h) => sum + h.members.length, 0);
  const themeObj = EVENT_THEMES[ev.theme] || EVENT_THEMES.thanksgiving;

  document.documentElement.setAttribute("data-theme", ev.theme);
  document.getElementById("event-theme-badge").textContent = themeObj.label;
  document.getElementById("event-title").textContent = ev.title;
  document.getElementById("event-meta").textContent =
    `${formatDateRangeDisplay(ev.startDate, ev.endDate)} • ${households.length} Households (${totalMembers} Total)`;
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
  document.getElementById("location-rooms").textContent =
    ev.roomNotes || "No room notes yet";

  const mapQuery = encodeURIComponent(ev.address || ev.locationName || "Utah");
  document.getElementById("navigate-btn").href =
    `https://maps.google.com/?q=${mapQuery}`;

  renderEventSwitcher();
  renderHouseholdCommitments();
}

function renderHouseholdCommitments() {
  const ev = getActiveEvent();
  const selectedName = document.getElementById("household-select").value;
  const household = households.find((h) => h.name === selectedName);
  if (!household) return;

  const shortName = household.shortName;
  const items = [];

  // Pull Single-Household meals assigned to this household
  (ev.mealDays || []).forEach((day) => {
    ["breakfast", "lunch", "dinner"].forEach((slotKey) => {
      const slot = day[slotKey];
      if (slot && slot.mode === "single" && slot.chef === shortName) {
        const label = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
        items.push(`🍳 <strong>${formatShortDay(day.date)} ${label}:</strong> ${slot.dish || "Assigned Chef"}`);
      }
    });
  });

  // Pull Communal / Potluck items claimed by this household
  (ev.communalLists || []).forEach((list) => {
    list.items.forEach((item) => {
      if (item.claimedBy === shortName) {
        items.push(`🥧 <strong>${list.title}:</strong> ${item.name}`);
      }
    });
  });

  const listEl = document.getElementById("commitments-list");
  if (items.length === 0) {
    listEl.innerHTML = `<div class="commitment-item muted-text">No meals or potluck items claimed for ${shortName} on this event yet.</div>`;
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
    .map((h) => `<option value="${h.name}">${h.name}</option>`)
    .join("");

  if (savedHousehold && households.some((h) => h.name === savedHousehold)) {
    select.value = savedHousehold;
  }

  updateSelectedHouseholdUI(select.value);

  select.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_HOUSEHOLD, select.value);
    updateSelectedHouseholdUI(select.value);
  });
}

function updateSelectedHouseholdUI(householdName) {
  document.getElementById("commitments-title").textContent =
    `${householdName} Commitments`;

  const match = households.find((h) => h.name === householdName);
  const setupBtn = document.getElementById("open-setup-btn");

  if (match) {
    document.getElementById("role-badge").textContent = match.role;
    // Only Admins see the Event Setup button
    setupBtn.style.display = match.role === "Admin" ? "inline-block" : "none";
  }

  renderHouseholdCommitments();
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
    .map((ev) => `<option value="${ev.id}">${ev.title}</option>`)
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
    // Keep meal modes & dish ideas, clear previous chef assignments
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
        breakfast: { ...template.breakfast },
        lunch: { ...template.lunch },
        dinner: { ...template.dinner }
      };
    }

    return {
      date: dateStr,
      breakfast: { mode: "single", dish: "", chef: "", dietary: [] },
      lunch: { mode: "communal", dish: "", chef: "Potluck", dietary: [] },
      dinner: { mode: "single", dish: "", chef: "", dietary: [] }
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
    }
  } else if (setupMode === "clone") {
    const sourceId = document.getElementById("clone-source-select").value;
    const sourceEv = events.find((e) => e.id === sourceId) || getActiveEvent();
    const clonedCommunal = JSON.parse(JSON.stringify(sourceEv.communalLists || []));
    // Clear past household claims on cloned potluck lists
    clonedCommunal.forEach((list) => {
      list.items.forEach((item) => {
        item.claimedBy = "";
      });
    });

    const newEvent = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: clonedCommunal
    };
    events.push(newEvent);
    activeEventId = newEvent.id;
  } else {
    const newEvent = {
      id: "evt-" + Date.now(),
      ...commonFields,
      communalLists: []
    };
    events.push(newEvent);
    activeEventId = newEvent.id;
  }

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
            <strong>${m.name}</strong>
            <span class="muted-text"> • ${m.householdName}</span>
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
              <h2 style="margin-bottom: 2px;">${h.name}</h2>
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
                  return `<button class="diet-tag ${isActive ? "active" : ""}" onclick="toggleDietary('${h.id}', '${m.id}', '${tag}')">${tag}</button>`;
                }).join("");

                return `
                  <div class="member-row">
                    <div class="member-main">
                      <div>
                        <div class="member-name">${m.name}</div>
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

          <button class="add-member-toggle" onclick="toggleAddMemberForm('${h.id}')">
            + Add Member to ${h.shortName}
          </button>

          <div class="add-member-form" id="add-form-${h.id}">
            <input type="text" id="new-name-${h.id}" placeholder="Full Name (e.g., Baby Wells)" />
            <input type="date" id="new-bday-${h.id}" />
            <select id="new-shirt-${h.id}">
              ${SHIRT_SIZES.map((s) => `<option value="${s}">Shirt Size: ${s}</option>`).join("")}
            </select>
            <button class="btn-primary" style="margin-top: 4px;" onclick="addFamilyMember('${h.id}')">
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