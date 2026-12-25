# Flipkart Listing Tool v6.1 SAARE BOXES + Auto-Fill Extension v3.0.0

Photo ya naam daaliye, Google AI (Gemini, sabse tez model race) Seller Hub ke **saare boxes** bhar deta hai aur listing **khud extension mein chali jati hai** — copy-paste nahi hai. Phir Chrome extension Flipkart Seller Hub ke har tab ka form auto-fill kar deta hai. Aapke haath mein bas **photo lagana aur Submit / Send to QC** rehta hai.

Tool live hai: https://ritesh1312-art.github.io/flipkart-listing-tool/

## Saare boxes jo AI bharta hai

1. **Vertical aur Brand** — Vertical, Brand, Category
2. **Images** — upar sirf **Main Image** (usi se AI pehchanta hai); Back / Side / Fabric / Pattern neeche **optional** collapsed section mein
3. **Price, Stock aur Shipping** — Seller SKU ID, Listing Status, MRP, Selling Price, Stock, Fulfilled By, Procurement SLA, Shipping Provider, Local/National Delivery Charge, HSN Code, Tax/GST, Country of Origin, Manufacturer Details, Packer Details
4. **Product Description** — Color, Ideal For, Sleeve, Type, Occasion, Size, Material/Fabric, Product Title, Features
5. **Additional Description** — Highlights, Specifications, Search Keywords, Description
6. **Variants** — Color + Size ke combination, har variant ka apna SKU, MRP, Price, Status, Stock

Manufacturer/Packer ek baar sahi likh dein to tool yaad rakh leta hai aur har listing mein wahi bharta hai (AI ke andaaze se upar).

## Pehli baar setup (sirf ek baar)

1. Tool kholiye, apna password banaiye
2. **⚙️ Settings** mein apni Google AI key daaliye — daalte hi khud save. Free key: https://aistudio.google.com/apikey
3. Extension: zip extract → Chrome `chrome://extensions` → **Developer mode** ON → **Load unpacked** → folder select. Popup mein **v3.0.0** dikhna chahiye. (Purana extension hai to use hata kar naya lagayein.)

## Har listing — bas 3 step

1. Tool mein upar **Main Image** aur **naam** (ek bhi chalega), phir **✨ Generate — Saare Boxes Auto Bharo**. Baaki photos optional hain. Saare boxes bhar jayenge, listing khud extension mein chali jayegi. Edit karna ho to kar lijiye, edits bhi khud update ho jate hain.
2. **🛒 Flipkart Seller Hub Kholo** → login → **Listings → Add a Single Listing** → Vertical/Brand chuniye.
3. Har tab par purple **⚡ Auto Fill Listing** dabaiye — us tab ke boxes bhar jayenge. Photo khud lagaiye, check karke **Send to QC** dabaiye.

## Imaandaar limits

- **Photo extension upload nahi kar sakta** (browser security) — main image + optional photos tool mein taiyaar rakhiye, Seller Hub mein wahi photo usi slot mein haath se lagaiye.
- **Dropdown** (Listing Status, Fulfilled By, Ideal For jaise) tabhi bharte hain jab option ka naam AI ke jawab se match kare; match na ho to extension toast mein bata deta hai kaun se boxes reh gaye — wo haath se chunne padenge.
- **Variant table** best-effort bharata hai (column naam se pehchankar); variant banana (color/size jodkar table generate karna) Seller Hub mein haath se hoga, phir Auto Fill dabaiye.
- **HSN / Tax / Manufacturer** AI ka andaaza hai — Submit se pehle check kar lena, galat HSN par QC reject ho sakta hai.
- Extension kabhi khud submit nahi karta. Flipkart ki API nahi hai, listing auto-post nahi hoti.

## Agar kuch atke

- **"Extension nahi mila"** — naya v3.0.0 extension lagaya hai ya nahi check kijiye. Backup: Generate par JSON khud copy ho jata hai — extension popup mein **📋 Clipboard se JSON lo** dabaiye.
- **Key error** — tool wajah saaf batata hai aur Google ka exact message bhi dikhata hai.
- Key na ho to Generate basic template se saare boxes bharega (HSN khaali rahega, wo haath se bharna hoga).

Password aur API key sirf usi browser mein save hote hain (localStorage). Code mein koi secret nahi hai.

## Files

- `index.html` — web tool v6.1 (password lock, API key auto-save, saare boxes, variants, extension bridge, ultra-fast model race)
- `extension/` — Chrome extension v3.0.0 (Manifest V3): `bridge.js` tool se listing leta hai, `content.js` seller.flipkart.com par saare boxes + dropdown + keywords tag-box + variant table auto-fill karta hai
