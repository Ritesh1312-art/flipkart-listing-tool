// Flipkart Listing Auto Fill — content script
// Seller Hub ke listing form mein data bhar deta hai. Submit KABHI nahi karta.

const FIELD_RULES = [
  { key: "title", patterns: [/product\s*title/i, /listing\s*title/i, /^title$/i, /product\s*name/i] },
  { key: "highlights", patterns: [/highlight/i, /key\s*feature/i, /bullet/i] },
  { key: "description", patterns: [/description/i, /product\s*detail/i] },
  { key: "specifications", patterns: [/specification/i, /specs/i] },
  { key: "keywords", patterns: [/keyword/i, /search\s*term/i, /search\s*keyword/i] },
  { key: "mrp", patterns: [/mrp/i, /maximum\s*retail/i, /list\s*price/i] },
  { key: "price", patterns: [/selling\s*price/i, /your\s*price/i, /^price$/i, /flipkart\s*price/i] },
];

function labelTextFor(el) {
  const parts = [];
  if (el.placeholder) parts.push(el.placeholder);
  if (el.getAttribute("aria-label")) parts.push(el.getAttribute("aria-label"));
  if (el.name) parts.push(el.name);
  if (el.id) {
    const lab = document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
    if (lab) parts.push(lab.textContent);
  }
  let node = el;
  for (let i = 0; i < 4 && node; i++) {
    node = node.parentElement;
    if (!node) break;
    const lab = node.querySelector(":scope > label, :scope > div > label");
    if (lab) parts.push(lab.textContent);
    const prev = node.previousElementSibling;
    if (prev && prev.textContent && prev.textContent.length < 80) parts.push(prev.textContent);
  }
  return parts.join(" | ");
}

function setNativeValue(el, value) {
  const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
  setter.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
  el.blur();
}

function fillListing(listing) {
  const inputs = Array.from(document.querySelectorAll("input, textarea")).filter((el) => {
    const t = (el.type || "").toLowerCase();
    return !["hidden", "file", "checkbox", "radio", "submit", "button"].includes(t) && el.offsetParent !== null;
  });
  const filled = [];
  const used = new Set();
  for (const rule of FIELD_RULES) {
    const value = listing[rule.key];
    if (!value) continue;
    const text = Array.isArray(value) ? value.join("\n") : String(value);
    for (const el of inputs) {
      if (used.has(el)) continue;
      const label = labelTextFor(el);
      if (rule.patterns.some((p) => p.test(label))) {
        el.focus();
        setNativeValue(el, text);
        used.add(el);
        filled.push(rule.key);
        break;
      }
    }
  }
  return filled;
}

function showToast(msg) {
  const old = document.getElementById("fk-autofill-toast");
  if (old) old.remove();
  const div = document.createElement("div");
  div.id = "fk-autofill-toast";
  div.textContent = msg;
  div.style.cssText = "position:fixed;bottom:90px;right:20px;z-index:999999;background:#222;color:#fff;padding:12px 16px;border-radius:10px;font-size:14px;max-width:320px;box-shadow:0 4px 16px rgba(0,0,0,.3)";
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 6000);
}

async function runAutofill(listing) {
  const data = listing || (await chrome.storage.local.get("listing")).listing;
  if (!data || !Object.values(data).some(Boolean)) {
    showToast("Pehle extension popup mein listing data bhariye.");
    return { message: "Listing data khaali hai." };
  }
  const filled = fillListing(data);
  if (filled.length === 0) {
    showToast("Is page par listing form nahi mila. Listing banane wala page kholiye.");
    return { message: "Form nahi mila." };
  }
  showToast("Auto Fill ho gaya: " + filled.join(", ") + ". Photo khud lagakar check kijiye, phir submit kijiye.");
  return { message: "Auto Fill ho gaya: " + filled.join(", ") + ". Check karke submit kijiye." };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "AUTOFILL") {
    runAutofill(msg.listing).then(sendResponse);
    return true;
  }
});

// Floating button
function addButton() {
  if (document.getElementById("fk-autofill-btn")) return;
  const btn = document.createElement("button");
  btn.id = "fk-autofill-btn";
  btn.textContent = "⚡ Auto Fill Listing";
  btn.style.cssText = "position:fixed;bottom:24px;right:20px;z-index:999999;background:#ffe500;color:#222;border:0;padding:14px 20px;border-radius:999px;font-size:15px;font-weight:bold;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.3)";
  btn.addEventListener("click", () => runAutofill(null));
  document.body.appendChild(btn);
}

addButton();
new MutationObserver(() => addButton()).observe(document.documentElement, { childList: true, subtree: false });
