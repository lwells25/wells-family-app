// Active Event Configuration (Theme is tied directly to the event)
const activeEvent = {
  title: "Thanksgiving 2026",
  theme: "thanksgiving", // Options: "thanksgiving", "christmas", "summer", "camping"
  themeLabel: "🍂 Thanksgiving Theme",
  startDate: "2026-11-25",
  endDate: "2026-11-29",
  dateDisplay: "Wed, Nov 25 – Sun, Nov 29",
  locationName: "Capitol Reef Area Gathering",
  mapQuery: "Capitol+Reef+National+Park,+UT"
};

const STORAGE_KEY_HOUSEHOLD = "wells_selected_household";

// 1. Apply event details & event-tied holiday theme
function loadActiveEvent() {
  document.documentElement.setAttribute("data-theme", activeEvent.theme);
  document.getElementById("event-theme-badge").textContent = activeEvent.themeLabel;
  document.getElementById("event-title").textContent = activeEvent.title;
  document.getElementById("event-meta").textContent =
    `${activeEvent.dateDisplay} • 7 Households (38 Total)`;
  document.getElementById("location-name").textContent = activeEvent.locationName;
  document.getElementById("navigate-btn").href =
    `https://maps.google.com/?q=${activeEvent.mapQuery}`;
  document.getElementById("event-countdown").textContent =
    getCountdownText(activeEvent.startDate, activeEvent.endDate);
}

// 2. Smart countdown badge (handles upcoming, in-progress, and past template events)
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

// 3. Remember selected household on this phone/browser
function setupHouseholdPicker() {
  const select = document.getElementById("household-select");
  const savedHousehold = localStorage.getItem(STORAGE_KEY_HOUSEHOLD);

  if (savedHousehold) {
    select.value = savedHousehold;
  }

  updateHouseholdHeading(select.value);

  select.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_HOUSEHOLD, select.value);
    updateHouseholdHeading(select.value);
  });
}

function updateHouseholdHeading(householdName) {
  document.getElementById("commitments-title").textContent =
    `${householdName} Commitments`;
}

// 4. Switch between the 5 bottom tabs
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
  loadActiveEvent();
  setupHouseholdPicker();
  setupTabNavigation();
});