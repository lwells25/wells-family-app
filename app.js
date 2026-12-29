// Active Event Configuration (Theme is tied directly to the event)
const activeEvent = {
  title: "Thanksgiving 2026",
  theme: "thanksgiving",
  themeLabel: "🍂 Thanksgiving Theme",
  startDate: "2026-11-25",
  endDate: "2026-11-29",
  dateDisplay: "Wed, Nov 25 – Sun, Nov 29",
  locationName: "Capitol Reef Area Gathering",
  mapQuery: "Capitol+Reef+National+Park,+UT"
};

const STORAGE_KEY_HOUSEHOLD = "wells_selected_household";
const STORAGE_KEY_FAMILY_DATA = "wells_family_directory_v1";

let households = [];

// Load saved family directory (or seed from family-data.js on first run)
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

// Timezone-safe age calculation from "YYYY-MM-DD"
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
  const [y, m, d] = birthdateStr.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("en-US", {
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

// 1. Apply event header & dynamic family count
function loadActiveEvent() {
  const totalMembers = households.reduce((sum, h) => sum + h.members.length, 0);

  document.documentElement.setAttribute("data-theme", activeEvent.theme);
  document.getElementById("event-theme-badge").textContent = activeEvent.themeLabel;
  document.getElementById("event-title").textContent = activeEvent.title;
  document.getElementById("event-meta").textContent =
    `${activeEvent.dateDisplay} • ${households.length} Households (${totalMembers} Total)`;
  document.getElementById("location-name").textContent = activeEvent.locationName;
  document.getElementById("navigate-btn").href =
    `https://maps.google.com/?q=${activeEvent.mapQuery}`;
  document.getElementById("event-countdown").textContent =
    getCountdownText(activeEvent.startDate, activeEvent.endDate);
}

function getCountdownText(startStr, endStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(startStr + "T00:00:00");
  const end = new Date(endStr + "T23:59:59");

  if (today < start) {
    const diffDays = Math.ceil((start - today) / (1000 * 60 * 60 * 24));
    return `⏳ Starts in ${diffDays} day${diffDays === 1 ? "" : "s"}`;
  } else if (today <= end) {
    return "🎉 Happening right now!";
  } else {
    return "📋 Past Gathering • Ready to clone for next trip";
  }
}

// 2. Household picker synced with directory & roles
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
  if (match) {
    document.getElementById("role-badge").textContent = match.role;
  }
}

// 3. Render Family Directory (Headcounts, Birthdays, Shirt Totals, Households)
function renderFamilyDirectory(searchTerm = "") {
  const allMembers = households.flatMap((h) =>
    h.members.map((m) => ({
      ...m,
      householdName: h.shortName,
      age: calculateAge(m.birthdate)
    }))
  );

  // Headcount summary (Adults 18+, Kids 3-17, Toddlers under 3)
  const adults = allMembers.filter((m) => m.age >= 18).length;
  const kids = allMembers.filter((m) => m.age >= 3 && m.age < 18).length;
  const underThree = allMembers.filter((m) => m.age < 3).length;

  document.getElementById("family-stats-grid").innerHTML = `
    <div class="stat-box"><div class="stat-num">${allMembers.length}</div><div class="stat-label">Total</div></div>
    <div class="stat-box"><div class="stat-num">${adults}</div><div class="stat-label">Adults 18+</div></div>
    <div class="stat-box"><div class="stat-num">${kids}</div><div class="stat-label">Kids 3–17</div></div>
    <div class="stat-box"><div class="stat-num">${underThree}</div><div class="stat-label">Under 3</div></div>
  `;

  // Next 5 upcoming birthdays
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

  // Shirt size breakdown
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

  // Household cards (filtered by search box)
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

// 4. Interactive Directory Updates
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
  const form = document.getElementById(`add-form-${householdId}`);
  form.classList.toggle("open");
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
    loadActiveEvent();
    renderFamilyDirectory(document.getElementById("family-search").value);
  }
}

// 5. Switch between the 5 bottom tabs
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

// Run when app opens
document.addEventListener("DOMContentLoaded", () => {
  loadFamilyData();
  loadActiveEvent();
  setupHouseholdPicker();
  renderFamilyDirectory();
  setupTabNavigation();

  document.getElementById("family-search").addEventListener("input", (e) => {
    renderFamilyDirectory(e.target.value);
  });
});