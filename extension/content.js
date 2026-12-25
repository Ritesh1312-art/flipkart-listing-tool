// Flipkart Listing Auto Fill v3.0.0 — content script (seller.flipkart.com)
// Seller Hub ke SAARE listing boxes bhar deta hai (jo tab khula ho uske).
// Submit / Send to QC KABHI nahi karta. Photo upload nahi kar sakta (browser security).

const FIELD_RULES = [
  // Order zaroori hai: khaas naam pehle, aam naam baad mein, taaki galat box na bhare.
  { key: "sku", patterns: [/seller\s*sku/i, /sku\s*id/i, /^sku$/i] },
  { key: "listing_status", patterns: [/listing\s*status/i] },
  { key: "mrp", patterns: [/mrp/i, /maximum\s*retail/i, /list\s*price/i] },
  { key: "price", patterns: [/selling\s*price/i, /your\s*(selling\s*)?price/i, /^price$/i, /flipkart\s*price/i] },
  { key: "fulfilled_by", patterns: [/fulfilled\s*by/i, /fulfilment/i] },
  { key: "procurement_sla", patterns: [/procurement\s*sla/i, /dispatch\s*(time|sla)/i, /sla/i] },
  { key: "stock", patterns: [/^stock/i, /stock\s*count/i, /inventory/i, /quantity/i] },
  { key: "shipping_provider", patterns: [/shipping\s*provider/i, /logistics\s*provider/i, /courier/i] },
  { key: "local_delivery_charge", patterns: [/local.*(delivery|shipping|charge)/i, /zonal.*charge/i] },
  { key: "national_delivery_charge", patterns: [/national.*(delivery|shipping|charge)/i] },
  { key: "hsn", patterns: [/hsn/i] },
  { key: "tax_gst", patterns: [/tax/i, /gst/i] },
  { key: "country_of_origin", patterns: [/country\s*of\s*origin/i, /origin\s*country/i] },
  { key: "manufacturer_details", patterns: [/manufacturer/i] },
  { key: "packer_details", patterns: [/packer/i] },
  { key: "vertical", patterns: [/vertical/i, /select\s*category/i] },
  { key: "brand", patterns: [/^brand$/i, /select\s*brand/i, /brand\s*name/i] },
  { key: "color", patterns: [/brand\s*color/i, /^color$/i, /colour/i] },
  { key: "ideal_for", patterns: [/ideal\s*for/i] },
  { key: "sleeve", patterns: [/sleeve/i] },
  { key: "occasion", patterns: [/occasion/i] },
  { key: "size", patterns: [/^size$/i, /brand\s*size/i] },
  { key: "material", patterns: [/material/i, /fabric/i] },
  { key: "type", patterns: [/^type$/i, /product\s*type/i] },
  { key: "category", patterns: [/^category$/i] },
  { key: "title", patterns: [/product\s*title/i, /listing\s*title/i, /^title$/i, /product\s*name/i] },
  { key: "highlights", patterns: [/highlight/i, /key\s*feature/i, /bullet/i] },
  { key: "keywords", patterns: [/search\s*keyword/i, /keyword/i, /search\s*term/i] },
  { key: "specifications", patterns: [/specification/i, /specs/i] },
  { key: "description", patterns: [/^description/i, /product\s*description/i, /additional\s*description/i] },
  { key: "features", patterns: [/^features?$/i, /khaas/i] },
];

const VARIANT_RULES = [
  { key: "sku", patterns: [/sku/i] },
  { key: "listing_status", patterns: [/status/i] },
  { key: "mrp", patterns: [/mrp/i] },
  { key: "price", patterns: [/price/i] },
  { key: "fulfilled_by", patterns: [/fulfil/i] },
  { key: "stock", patterns: [/stock/i] },
  { key: "color", patterns: [/color|colour/i] },
  { key: "size", patterns: [/size/i] },
];

function labelTextFor(el) {
  const parts = [];
  if (el.placeholder) parts.push(el.placeholder);
  if (el.getAttribute && el.getAttribute("aria-label")) parts.push(el.getAttribute("aria-label"));
  if (el.name) parts.push(el.name);
  if (el.id) {
    const lab = document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
    if (lab) parts.push(lab.textContent);
  }
  // Table cell hai to column header bhi label hai (variant table)
  const td = el.closest && el.closest("td,th");
  if (td && td.cellIndex !== undefined) {
    const table = el.closest("table");
    if (table) {
      const headRow = table.querySelector("thead tr") || table.querySelector("tr");
      const th = headRow && headRow.children[td.cellIndex];
      if (th) parts.push(th.textContent);
    }
  }
  let node = el;
  for (let i = 0; i < 4 && node; i++) {
    node = node.parentElement;
    if (!node) break;
    const lab = node.querySelector && node.querySelector(":scope > label, :scope > div > label");
    if (lab) parts.push(lab.textContent);
    const prev = node.previousElementSibling;
    if (prev && prev.textContent && prev.textContent.length < 80) parts.push(prev.textContent);
  }
  return parts.join(" | ").replace(/\s+/g, " ").trim();
}

function setNativeValue(el, value) {
  const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype
    : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
  setter.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
}

// Dropdown (select): option ka text value se match ho tabhi bharo, warna haath se chunna padega.
function fillSelect(el, value) {
  const want = String(value).trim().toLowerCase();
  const opts = Array.from(el.options || []);
  const match = opts.find((o) => o.text.trim().toLowerCase() === want || String(o.value).trim().toLowerCase() === want)
    || opts.find((o) => o.text.trim().toLowerCase().includes(want) && want.length > 2)
    || opts.find((o) => want.includes(o.text.trim().toLowerCase()) && o.text.trim().length > 2);
  if (!match) return false;
  el.focus();
  setNativeValue(el, match.value);
  el.blur();
  return true;
}

// Search Keywords tag-box: "press Enter" wala box ho to har keyword alag tag banao.
function fillKeywords(el, value, label) {
  if (el.tagName !== "INPUT" || !/enter|multiple|add/i.test(label)) {
    el.focus(); setNativeValue(el, value); el.blur(); return true;
  }
  const tags = String(value).split(",").map((s) => s.trim()).filter(Boolean).slice(0, 10);
  for (const tag of tags) {
    el.focus();
    setNativeValue(el, tag);
    el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
    el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
  }
  el.blur();
  return true;
}

function fillElement(el, key, value, label) {
  if (el.tagName === "SELECT") return fillSelect(el, value);
  if (key === "keywords") return fillKeywords(el, value, label);
  el.focus();
  setNativeValue(el, value);
  el.blur();
  return true;
}

function visibleInputs() {
  return Array.from(document.querySelectorAll("input, textarea, select")).filter((el) => {
    const t = (el.type || "").toLowerCase();
    return !["hidden", "file", "checkbox", "radio", "submit", "button"].includes(t) && el.offsetParent !== null;
  });
}

function fillListing(listing) {
  const inputs = visibleInputs();
  const filled = [], missed = [];
  const used = new Set();
  for (const rule of FIELD_RULES) {
    const value = listing[rule.key];
    if (value === undefined || value === null || String(value).trim() === "") continue;
    const text = Array.isArray(value) ? value.join("\n") : String(value);
    let done = false;
    for (const el of inputs) {
      if (used.has(el)) continue;
      const label = labelTextFor(el);
      if (rule.patterns.some((p) => p.test(label))) {
        if (fillElement(el, rule.key, text, label)) {
          used.add(el); filled.push(rule.key); done = true;
        }
        break; // sahi box mila par dropdown match nahi hua to bhi wahi box hai — galat box nahi bharenge
      }
    }
    if (!done) missed.push(rule.key);
  }
  return { filled, missed };
}

// Variant table: har row ke boxes column-header se pehchankar bharo (best-effort).
function fillVariants(variants) {
  if (!Array.isArray(variants) || !variants.length) return 0;
  const rows = Array.from(document.querySelectorAll("table tbody tr, table tr"))
    .filter((tr) => tr.querySelector("input, select"));
  let count = 0;
  rows.slice(0, variants.length).forEach((tr, i) => {
    const v = variants[i];
    const els = Array.from(tr.querySelectorAll("input, select")).filter((el) => {
      const t = (el.type || "").toLowerCase();
      return !["hidden", "file", "checkbox", "radio"].includes(t);
    });
    const used = new Set();
    let rowFilled = 0;
    for (const rule of VARIANT_RULES) {
      const value = v[rule.key];
      if (value === undefined || String(value).trim() === "") continue;
      for (const el of els) {
        if (used.has(el)) continue;
        if (rule.patterns.some((p) => p.test(labelTextFor(el)))) {
          if (fillElement(el, rule.key, String(value), labelTextFor(el))) { used.add(el); rowFilled++; }
          break;
        }
      }
    }
    if (rowFilled) count++;
  });
  return count;
}

function injectTheme() {
  if (document.getElementById("fk-autofill-theme")) return;
  const style = document.createElement("style");
  style.id = "fk-autofill-theme";
  style.textContent = [
    "@keyframes fkShine{from{background-position:-200% 0}to{background-position:200% 0}}",
    "@keyframes fkPulseGlow{0%,100%{box-shadow:0 0 18px rgba(168,85,247,.55),0 0 44px rgba(124,58,237,.35)}50%{box-shadow:0 0 30px rgba(232,121,249,.85),0 0 70px rgba(168,85,247,.55)}}",
    "@keyframes fkFloatIn{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}",
    "#fk-autofill-btn{position:fixed;bottom:24px;right:20px;z-index:999999;border:1px solid rgba(232,121,249,.65);padding:14px 22px;border-radius:999px;font-size:15px;font-weight:800;cursor:pointer;color:#fff;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(110deg,#2e1065,#7c3aed,#c026d3,#a855f7,#2e1065);background-size:220% auto;animation:fkShine 3.2s linear infinite,fkPulseGlow 2.4s ease-in-out infinite,fkFloatIn .5s ease both}",
    "#fk-autofill-toast{position:fixed;bottom:92px;right:20px;z-index:999999;color:#fff;padding:13px 17px;border-radius:14px;font-size:14px;line-height:1.55;max-width:360px;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(155deg,rgba(59,7,100,.96),rgba(18,4,31,.97) 55%,rgba(8,2,18,.98));border:1px solid rgba(168,85,247,.6);box-shadow:0 10px 32px rgba(0,0,0,.6),0 0 24px rgba(168,85,247,.45);animation:fkFloatIn .45s ease both}",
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
  setTimeout(() => div.remove(), 9000);
}

async function runAutofill(listing) {
  const data = listing || (await chrome.storage.local.get("listing")).listing;
  if (!data || !Object.values(data).some(Boolean)) {
    showToast("Listing nahi mili. Pehle tool mein photo/naam daalkar Generate dabaiye, listing khud extension mein aa jayegi.");
    return { message: "Listing data khaali hai." };
  }
  const { filled, missed } = fillListing(data);
  const variantRows = fillVariants(data.variants);
  if (filled.length === 0 && variantRows === 0) {
    showToast("Is page par listing form nahi mila. Listing banane wala page kholiye, phir Auto Fill dabaiye.");
    return { message: "Form nahi mila." };
  }
  let msg = "Auto Fill ho gaya (" + filled.length + " boxes): " + filled.join(", ") + ".";
  if (variantRows) msg += " Variant rows bhare: " + variantRows + ".";
  msg += " Photo khud lagaiye";
  if (missed.length) msg += ", ye boxes is tab par nahi mile/dropdown match nahi hua — dusre tab par Auto Fill dabaiye ya haath se chuniye: " + missed.join(", ");
  msg += ". Check karke Send to QC aap dabaiye.";
  showToast(msg);
  return { message: msg };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "AUTOFILL") {
    runAutofill(msg.listing).then(sendResponse);
    return true;
  }
});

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
