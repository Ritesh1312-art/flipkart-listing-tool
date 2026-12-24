# Flipkart Listing Tool v4.0 + Auto-Fill Extension v2.0.0

Ek-ek Flipkart listing banane ka tool. Photo ya naam daaliye, Google AI (Gemini 3.8) free-tier key se poori listing taiyaar milti hai aur **khud extension mein chali jati hai** — copy-paste nahi hai. Phir Chrome extension Flipkart Seller Hub ke form ko auto-fill kar deta hai. Aapke haath mein bas **Submit** rehta hai.

Tool live hai: https://ritesh1312-art.github.io/flipkart-listing-tool/

Flipkart ki API nahi hai, isliye listing auto-post nahi hoti. Photo bhi khud lagani hoti hai (browser security ki wajah se extension photo upload nahi kar sakta).

## Pehli baar setup (sirf ek baar)

1. Tool kholiye, apna password banaiye (ek baar kholne par is tab mein dobara nahi lagega)
2. **⚙️ Settings — Google AI Key aur Password** kholkar apni Google AI key daaliye — daalte hi khud save ho jati hai. Free key: https://aistudio.google.com/apikey
3. Extension lagana: zip extract kijiye → Chrome mein `chrome://extensions` → **Developer mode** ON → **Load unpacked** → extract kiya hua folder select kijiye. Popup mein **v2.0.0** dikhna chahiye.

## Har listing — bas 3 step

1. Tool mein **photo daaliye** ya **naam likhiye**, phir **✨ Generate — Sab Kuch Auto Bharo** dabaiye. Listing taiyaar hokar khud extension mein chali jayegi ("✓ Extension mein bhej diya" dikhega). Edit karna ho to kar lijiye, edits bhi khud extension mein update ho jate hain.
2. **🛒 Flipkart Seller Hub Kholo** dabaiye, login karke nayi listing ka page kholiye, category chuniye.
3. Page par purple **⚡ Auto Fill Listing** button dabaiye — title, highlights, description, specifications, keywords, price, MRP auto-fill ho jayega. Photo khud lagaiye, check karke **Submit** dabaiye.

Extension kabhi khud submit nahi karta. Price/MRP kabhi alag step par hote hain, wahan jaakar dobara **⚡ Auto Fill Listing** dabaiye. Category ke khaas attributes haath se bharne pad sakte hain.

## Agar kuch atke

- **"Extension nahi mila"** aaye to naya v2.0.0 extension lagaya hai ya nahi check kijiye. Backup: Generate par JSON khud copy ho jata hai — extension popup mein **📋 Clipboard se JSON lo** dabaiye.
- **Key error** aaye to tool wajah saaf batata hai (key galat / quota khatm / server busy) aur Google ka exact message bhi dikhata hai.
- Key na ho to Generate basic template se bharega.

Dhyaan dein: password aur API key sirf usi browser mein save hote hain jisme tool khulta hai (localStorage). Code mein koi secret nahi hai.

## Files

- `index.html` — web tool v4.0 (password lock, Google AI key auto-save, Generate, extension bridge)
- `extension/` — Chrome extension v2.0.0 (Manifest V3): `bridge.js` tool se listing leta hai, `content.js` seller.flipkart.com par auto-fill karta hai, popup mein ek **✨ Is page par Auto Fill karo** button hai
