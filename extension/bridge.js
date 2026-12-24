// Flipkart Listing Tool bridge — tool page se listing seedha extension mein.
// Copy-paste khatm: tool Generate par {type:"FLT_LISTING", listing} bhejta hai,
// ye script chrome.storage.local mein save karke ack bhejta hai.
(function () {
  function handleMessage(event) {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.type !== "FLT_LISTING" || !data.listing || typeof data.listing !== "object") return;
    chrome.storage.local
      .set({ listing: data.listing, listingSavedAt: Date.now() })
      .then(() => {
        window.postMessage({ type: "FLT_LISTING_ACK", ok: true }, window.location.origin);
      })
      .catch(() => {
        window.postMessage({ type: "FLT_LISTING_ACK", ok: false }, window.location.origin);
      });
  }
  window.addEventListener("message", handleMessage);
  window.postMessage({ type: "FLT_BRIDGE_READY" }, window.location.origin);
})();
