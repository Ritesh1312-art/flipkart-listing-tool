// Flipkart Listing Auto Fill v2.0.0 — popup
// Listing tool se bridge ke through khud aa jati hai. Ek hi main button: Auto Fill.
const FIELDS = ["title", "highlights", "description", "specifications", "keywords", "price", "mrp"];
const statusEl = document.getElementById("status");

function setStatus(msg) { statusEl.textContent = msg; }

function readForm() {
  const data = {};
  FIELDS.forEach((f) => { data[f] = document.getElementById(f).value.trim(); });
  return data;
}

function writeForm(data) {
  FIELDS.forEach((f) => {
    if (data && data[f] !== undefined && data[f] !== null) {
      const el = document.getElementById(f);
      el.value = Array.isArray(data[f]) ? data[f].join("\n") : String(data[f]);
      if (el.value) {
        el.classList.remove("filled");
        void el.offsetWidth;
        el.classList.add("filled");
      }
    }
  });
}

function applyJson(text) {
  const data = JSON.parse(text);
  writeForm(data);
  return data;
}

async function save() {
  const data = readForm();
  await chrome.storage.local.set({ listing: data, listingSavedAt: Date.now() });
  return data;
}

// Tool se aayi listing khud load karo
chrome.storage.local.get("listing").then((res) => {
  if (res.listing && Object.values(res.listing).some(Boolean)) {
    writeForm(res.listing);
    setStatus("✓ Listing mil gayi hai. Seller Hub ke listing page par \"✨ Is page par Auto Fill karo\" dabaiye.");
  } else {
    setStatus("Listing abhi nahi aayi. Tool mein photo/naam daalkar Generate dabaiye, listing yahan khud aa jayegi.");
  }
});

// Edits khud save
FIELDS.forEach((f) => {
  document.getElementById(f).addEventListener("input", () => { save(); });
});

document.getElementById("jsonInput").addEventListener("change", async (e) => {
  try {
    applyJson(e.target.value);
    await save();
    setStatus("JSON lag gaya aur save ho gaya. Ab Auto Fill dabaiye.");
  } catch (err) {
    setStatus("JSON samajh nahi aaya, dobara check kijiye.");
  }
});

document.getElementById("clipBtn").addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    document.getElementById("jsonInput").value = text;
    applyJson(text);
    await save();
    setStatus("Clipboard se listing lag gayi aur save ho gayi. Ab Auto Fill dabaiye.");
  } catch (err) {
    setStatus("Clipboard nahi padh paya. JSON yahan paste kar dijiye.");
  }
});

document.getElementById("fillBtn").addEventListener("click", async () => {
  const data = await save();
  if (!Object.values(data).some(Boolean)) {
    setStatus("Listing khaali hai. Pehle tool mein Generate dabaiye.");
    return;
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url || !tab.url.includes("seller.flipkart.com")) {
    setStatus("Pehle Flipkart Seller Hub ka listing page kholiye, phir Auto Fill dabaiye. Ya Seller Hub page par purple \"⚡ Auto Fill Listing\" button dabaiye.");
    return;
  }
  try {
    const res = await chrome.tabs.sendMessage(tab.id, { type: "AUTOFILL", listing: data });
    setStatus(res && res.message ? res.message : "Auto Fill ho gaya. Check karke submit kijiye.");
  } catch (err) {
    setStatus("Page par extension nahi mila. Page refresh karke dobara try kijiye.");
  }
});
