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
        void el.offsetWidth; // animation dobara chalane ke liye reflow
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
  await chrome.storage.local.set({ listing: data });
  return data;
}

// Pehle se save ki hui listing load karo
chrome.storage.local.get("listing").then((res) => {
  if (res.listing) writeForm(res.listing);
});

document.getElementById("jsonInput").addEventListener("change", (e) => {
  try {
    applyJson(e.target.value);
    setStatus("JSON lag gaya. Ab Save karke Auto Fill dabaiye.");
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
    setStatus("Clipboard se listing lag gayi aur save ho gayi.");
  } catch (err) {
    setStatus("Clipboard nahi padh paya. JSON yahan paste kar dijiye.");
  }
});

document.getElementById("saveBtn").addEventListener("click", async () => {
  await save();
  setStatus("Save ho gaya.");
});

document.getElementById("fillBtn").addEventListener("click", async () => {
  const data = await save();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url || !tab.url.includes("seller.flipkart.com")) {
    setStatus("Pehle Flipkart Seller Hub ka listing page kholiye, phir Auto Fill dabaiye.");
    return;
  }
  try {
    const res = await chrome.tabs.sendMessage(tab.id, { type: "AUTOFILL", listing: data });
    setStatus(res && res.message ? res.message : "Auto Fill ho gaya. Check karke submit kijiye.");
  } catch (err) {
    setStatus("Page par extension nahi mila. Page refresh karke dobara try kijiye.");
  }
});
