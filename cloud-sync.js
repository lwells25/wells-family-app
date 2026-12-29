// Real-time Firebase Firestore Sync + Family PIN Access Gate
const STORAGE_KEY_SAVED_PIN = "wells_family_pin_v1";
const VAULT_COLLECTION = "wells_family_vault";
const CLIENT_SESSION_ID = "client_" + Math.random().toString(36).slice(2, 10);

let firestoreDb = null;
let activeVaultRef = null;
let unsubscribeVault = null;
let isApplyingRemoteUpdate = false;
let pendingRemoteSnapshot = null;
let syncSaveTimer = null;
let pendingNewPinCandidate = null;
let pinVisibleInAdmin = false;

// Deterministic 128-bit unsigned hex key (always 32 lowercase hex characters)
function deriveVaultDocId(rawPin) {
  const normalized = String(rawPin || "").trim();
  const seeds = [0x811c9dc5, 0x9e3779b9, 0x85ebca6b, 0xc2b2ae35];
  const parts = seeds.map((seed, idx) => {
    let h = seed >>> 0;
    const salted = `wells_v1_${idx}_${normalized}`;
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
      h = (h ^ (h >>> 13)) >>> 0;
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  });
  return "vault_" + parts.join("");
}

function setSyncStatus(state, message) {
  const dot = document.getElementById("sync-status-dot");
  const label = document.getElementById("admin-sync-status-text");
  if (dot) {
    dot.setAttribute("data-sync", state);
    dot.title = message;
  }
  if (label) {
    label.textContent = message;
  }
}

function showPinError(msg) {
  const errEl = document.getElementById("pin-gate-error");
  if (!errEl) return;
  errEl.textContent = msg;
  errEl.style.display = msg ? "block" : "none";
}

function initFirebaseConnection() {
  if (typeof firebase === "undefined") {
    setSyncStatus("offline", "Firebase scripts failed to load");
    showPinError("Check your internet connection — Firebase SDK did not load.");
    return false;
  }

  if (typeof firebaseConfig === "undefined" || !firebaseConfig.projectId) {
    setSyncStatus("offline", "Missing firebase-config.js");
    showPinError(
      "Could not find firebaseConfig. Check that firebase-config.js starts with: const firebaseConfig = { ... };"
    );
    return false;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    firestoreDb = firebase.firestore();
    return true;
  } catch (err) {
    setSyncStatus("offline", "Firebase config error");
    showPinError("Firebase error: " + err.message);
    return false;
  }
}

// Unlock existing vault or ask before creating a brand-new PIN workspace (prevents typos!)
async function attemptPinUnlock(rawPin, allowCreateNew = false) {
  const pin = String(rawPin || "").trim();
  if (pin.length < 4) {
    showPinError("Enter a PIN with at least 4 characters.");
    return;
  }

  if (!firestoreDb && !initFirebaseConnection()) return;

  const unlockBtn = document.getElementById("pin-unlock-btn");
  if (unlockBtn) {
    unlockBtn.disabled = true;
    unlockBtn.textContent = "Checking...";
  }
  showPinError("");

  const docId = deriveVaultDocId(pin);
  const docRef = firestoreDb.collection(VAULT_COLLECTION).doc(docId);

  try {
    const snap = await docRef.get();

    if (!snap.exists && !allowCreateNew) {
      // Typo safeguard: confirm before creating a brand-new cloud room
      pendingNewPinCandidate = pin;
      document.getElementById("pin-entry-step").style.display = "none";
      document.getElementById("pin-confirm-new-step").style.display = "block";
      return;
    }

    if (!snap.exists && allowCreateNew) {
      await docRef.set({
        households: JSON.parse(JSON.stringify(households)),
        events: JSON.parse(JSON.stringify(events)),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastClientId: CLIENT_SESSION_ID
      });
    }

    localStorage.setItem(STORAGE_KEY_SAVED_PIN, pin);
    pendingNewPinCandidate = null;
    closePinGate();
    startRealtimeListener(docRef);
    updateAdminPinCard();
  } catch (err) {
    showPinError("Could not connect to Firestore: " + err.message);
    setSyncStatus("offline", "Sync connection error");
  } finally {
    if (unlockBtn) {
      unlockBtn.disabled = false;
      unlockBtn.textContent = "Unlock";
    }
  }
}

function cancelNewPinCreation() {
  pendingNewPinCandidate = null;
  document.getElementById("pin-confirm-new-step").style.display = "none";
  document.getElementById("pin-entry-step").style.display = "block";
  document.getElementById("pin-gate-input").focus();
}

function confirmNewPinCreation() {
  if (!pendingNewPinCandidate) return;
  attemptPinUnlock(pendingNewPinCandidate, true);
}

function openPinGate() {
  document.getElementById("pin-entry-step").style.display = "block";
  document.getElementById("pin-confirm-new-step").style.display = "none";
  document.getElementById("pin-gate-overlay")?.classList.add("open");
}

function closePinGate() {
  document.getElementById("pin-gate-overlay")?.classList.remove("open");
}

// Subscribe to live cloud changes across all 7 households
function startRealtimeListener(docRef) {
  if (unsubscribeVault) unsubscribeVault();
  activeVaultRef = docRef;
  setSyncStatus("syncing", "Connecting live sync...");

  unsubscribeVault = docRef.onSnapshot(
    (snap) => {
      if (!snap.exists) return;
      const data = snap.data();
      setSyncStatus("online", "Live cloud sync active");

      // Skip re-rendering our own local write echo
      if (snap.metadata.hasPendingWrites && data.lastClientId === CLIENT_SESSION_ID) {
        return;
      }

      applyIncomingCloudData(data);
    },
    (err) => {
      setSyncStatus("offline", "Sync error: " + err.message);
    }
  );
}

function isUserTypingInForm() {
  const active = document.activeElement;
  if (!active) return false;
  const tag = active.tagName;
  if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") return false;
  if (active.id === "event-switcher" || active.id === "family-search") return false;
  return Boolean(active.closest(".container"));
}

function applyIncomingCloudData(data) {
  if (isUserTypingInForm()) {
    // Hold remote update briefly until user taps out of the text box
    pendingRemoteSnapshot = data;
    return;
  }

  pendingRemoteSnapshot = null;
  isApplyingRemoteUpdate = true;

  try {
    if (Array.isArray(data.households) && data.households.length > 0) {
      households = data.households;
      localStorage.setItem(STORAGE_KEY_FAMILY_DATA, JSON.stringify(households));
      if (!households.some((h) => h.name === selectedHouseholdName)) {
        selectedHouseholdName = households[0].name;
      }
    }

    if (Array.isArray(data.events) && data.events.length > 0) {
      events = data.events;
      events.forEach((ev) => ensureEventLogisticsFields(ev));
      localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
      if (!events.some((e) => e.id === activeEventId)) {
        activeEventId = events[0].id;
        localStorage.setItem(STORAGE_KEY_ACTIVE_EVENT_ID, activeEventId);
      }
    }

    renderActiveEvent();
    updateAdminPinCard();
  } finally {
    isApplyingRemoteUpdate = false;
  }
}

// Push local edits up to Firestore (debounced slightly so rapid taps batch cleanly)
function scheduleCloudPush(changedField) {
  if (!activeVaultRef || isApplyingRemoteUpdate) return;

  setSyncStatus("syncing", "Saving to cloud...");
  clearTimeout(syncSaveTimer);

  syncSaveTimer = setTimeout(async () => {
    try {
      const payload = {
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastClientId: CLIENT_SESSION_ID
      };
      if (changedField === "family" || changedField === "both") {
        payload.households = JSON.parse(JSON.stringify(households));
      }
      if (changedField === "events" || changedField === "both") {
        payload.events = JSON.parse(JSON.stringify(events));
      }

      await activeVaultRef.set(payload, { merge: true });
      setSyncStatus("online", "Live cloud sync active");
    } catch (err) {
      setSyncStatus("offline", "Offline — saved on device");
    }
  }, 180);
}

// Wrap existing app.js save functions so every meal claim, vote & checkbox syncs automatically
function hookAppSaveFunctions() {
  const originalSaveFamily = window.saveFamilyData;
  window.saveFamilyData = function () {
    originalSaveFamily();
    scheduleCloudPush("family");
  };

  const originalSaveEvents = window.saveEventsData;
  window.saveEventsData = function () {
    originalSaveEvents();
    scheduleCloudPush("events");
  };

  const originalReset = window.resetLocalDemoData;
  window.resetLocalDemoData = function () {
    originalReset();
    scheduleCloudPush("both");
  };
}

// Admin Controls: View, Lock, or Rotate the Family PIN
function updateAdminPinCard() {
  const pinDisplay = document.getElementById("admin-current-pin");
  if (!pinDisplay) return;
  const savedPin = localStorage.getItem(STORAGE_KEY_SAVED_PIN) || "";
  if (!savedPin) {
    pinDisplay.textContent = "Not unlocked";
    return;
  }
  pinDisplay.textContent = pinVisibleInAdmin ? savedPin : "•".repeat(savedPin.length);
}

function toggleAdminPinVisibility() {
  pinVisibleInAdmin = !pinVisibleInAdmin;
  const btn = document.getElementById("toggle-pin-vis-btn");
  if (btn) btn.textContent = pinVisibleInAdmin ? "Hide" : "Show";
  updateAdminPinCard();
}

function lockThisDevice() {
  if (unsubscribeVault) {
    unsubscribeVault();
    unsubscribeVault = null;
  }
  activeVaultRef = null;
  localStorage.removeItem(STORAGE_KEY_SAVED_PIN);
  setSyncStatus("offline", "Locked");
  document.getElementById("pin-gate-input").value = "";
  openPinGate();
}

async function rotateFamilyPin() {
  const input = document.getElementById("new-family-pin-input");
  const nextPin = String(input?.value || "").trim();
  if (nextPin.length < 4) {
    alert("Choose a new Family PIN with at least 4 characters.");
    return;
  }
  if (!firestoreDb) return;

  const newDocRef = firestoreDb.collection(VAULT_COLLECTION).doc(deriveVaultDocId(nextPin));
  try {
    setSyncStatus("syncing", "Moving data to new PIN...");
    await newDocRef.set({
      households: JSON.parse(JSON.stringify(households)),
      events: JSON.parse(JSON.stringify(events)),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      lastClientId: CLIENT_SESSION_ID
    });
    localStorage.setItem(STORAGE_KEY_SAVED_PIN, nextPin);
    input.value = "";
    startRealtimeListener(newDocRef);
    updateAdminPinCard();
    alert("Family PIN updated! Share the new PIN with your 7 households.");
  } catch (err) {
    alert("Could not update PIN: " + err.message);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hookAppSaveFunctions();

  // Apply any queued remote snapshot as soon as a user finishes typing in an input
  document.addEventListener("focusout", () => {
    if (pendingRemoteSnapshot && !isUserTypingInForm()) {
      applyIncomingCloudData(pendingRemoteSnapshot);
    }
  });

  const pinForm = document.getElementById("pin-gate-form");
  pinForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("pin-gate-input").value;
    attemptPinUnlock(val, false);
  });

  if (!initFirebaseConnection()) {
    openPinGate();
    return;
  }

  const savedPin = localStorage.getItem(STORAGE_KEY_SAVED_PIN);
  if (savedPin) {
    attemptPinUnlock(savedPin, false);
  } else {
    setSyncStatus("offline", "Waiting for Family PIN");
    openPinGate();
  }
});