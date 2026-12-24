// Flipkart Listing Auto Fill v2.0.0 — content script (seller.flipkart.com)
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

function injectTheme() {
  if (document.getElementById("fk-autofill-theme")) return;
  const style = document.createElement("style");
  style.id = "fk-autofill-theme";
  style.textContent = [
    "@keyframes fkShine{from{background-position:-200% 0}to{background-position:200% 0}}",
    "@keyframes fkPulseGlow{0%,100%{box-shadow:0 0 18px rgba(168,85,247,.55),0 0 44px rgba(124,58,237,.35)}50%{box-shadow:0 0 30px rgba(232,121,249,.85),0 0 70px rgba(168,85,247,.55)}}",
    "@keyframes fkFloatIn{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}",
    "#fk-autofill-btn{position:fixed;bottom:24px;right:20px;z-index:999999;border:1px solid rgba(232,121,249,.65);padding:14px 22px;border-radius:999px;font-size:15px;font-weight:800;cursor:pointer;color:#fff;font-family:'Segoe UI',Arial,sans-serif;letter-spacing:.2px;background:linear-gradient(110deg,#2e1065,#7c3aed,#c026d3,#a855f7,#2e1065);background-size:220% auto;animation:fkShine 3.2s linear infinite,fkPulseGlow 2.4s ease-in-out infinite,fkFloatIn .5s ease both;transition:transform .15s ease,filter .15s ease}",
    "#fk-autofill-btn:hover{transform:translateY(-2px) scale(1.03);filter:brightness(1.15)}",
    "#fk-autofill-btn:active{transform:scale(.98)}",
    "#fk-autofill-toast{position:fixed;bottom:92px;right:20px;z-index:999999;color:#fff;padding:13px 17px;border-radius:14px;font-size:14px;line-height:1.5;max-width:330px;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(155deg,rgba(59,7,100,.96),rgba(18,4,31,.97) 55%,rgba(8,2,18,.98));border:1px solid rgba(168,85,247,.6);box-shadow:0 10px 32px rgba(0,0,0,.6),0 0 24px rgba(168,85,247,.45);animation:fkFloatIn .45s ease both}",
  ].join("\n");
  (document.head || document.documentElement).appendChild(style);
}

function showToast(msg) {
  injectTheme();
  const old = document.getElementById("fk-autofill-toast");
  if (old) old.remove();
  const div = document.createElement("div");
  div.id = "fk-autofill-toast";
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 6000);
}

async function runAutofill(listing) {
  const data = listing || (await chrome.storage.local.get("listing")).listing;
  if (!data || !Object.values(data).some(Boolean)) {
    showToast("Listing nahi mili. Pehle tool mein photo/naam daalkar Generate dabaiye, listing khud extension mein aa jayegi.");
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
  injectTheme();
  if (document.getElementById("fk-autofill-btn")) return;
  const btn = document.createElement("button");
  btn.id = "fk-autofill-btn";
  btn.textContent = "⚡ Auto Fill Listing";
  btn.addEventListener("click", () => runAutofill(null));
  document.body.appendChild(btn);
}

addButton();
new MutationObserver(() => addButton()).observe(document.documentElement, { childList: true, subtree: false });
