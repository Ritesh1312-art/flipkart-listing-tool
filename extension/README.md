# Flipkart Listing Auto Fill — Extension v2.0.0

Ye extension Flipkart Seller Hub ke listing form mein aapki listing (title, highlights, description, specifications, keywords, price, MRP) auto-fill kar deta hai. **Submit hamesha aap khud karenge** — extension kabhi submit nahi karta.

Tool: https://ritesh1312-art.github.io/flipkart-listing-tool/ (v4.0)

## Install karne ke steps (ek baar)

1. Zip file ko apne PC par kisi folder mein extract (unzip) kijiye.
2. Chrome mein address bar mein likhiye: `chrome://extensions`
3. Upar right side mein **Developer mode** ON kijiye.
4. **Load unpacked** button dabaiye aur extract kiya hua folder select kijiye (jisme `manifest.json` hai).
5. Extension icon dabakar popup kholiye — upar **v2.0.0** dikhna chahiye. Toolbar mein puzzle icon se use pin kar lijiye.

Purana extension pehle se laga hai to use **Remove** karke naya wala lagana sabse saaf rahega, taaki purana UI na dikhe.

## Istemaal — bas 3 step

1. Tool mein photo/naam daalkar **✨ Generate — Sab Kuch Auto Bharo** dabaiye. Listing **khud is extension mein aa jayegi** — copy-paste nahi hai. Tool par "✓ Extension mein bhej diya" dikhega.
2. Tool ka **🛒 Flipkart Seller Hub Kholo** button dabaiye, login karke nayi listing ka page kholiye.
3. Page ke neeche right side mein purple **⚡ Auto Fill Listing** button dabaiye. Ya extension popup kholkar **✨ Is page par Auto Fill karo** dabaiye. Form bhar jayega — **photo khud lagaiye**, check karke **Submit** aap dabaiye.

Backup: agar listing khud na aaye, to extension popup mein **Backup: JSON paste / clipboard** kholkar **📋 Clipboard se JSON lo** dabaiye (Generate par JSON khud copy ho jata hai).

## Bookmarklet (extension na lagana ho to)

`bookmarklet.js` file ke andar ka poora code copy karke Chrome mein ek naya bookmark banaiye aur uske URL mein paste kar dijiye. Seller Hub ke listing page par us bookmark ko dabane se JSON maangega aur form bhar dega.

## Sach / Limitations

- Flipkart ka form har category mein thoda alag hota hai. Extension label/placeholder padhkar field pehchanta hai — kuch fields (jaise category ke khaas attributes) haath se bharne pad sakte hain.
- Photo upload auto nahi hoga, wo aapko khud karna hai.
- Price/MRP wale fields kabhi-kabhi alag page/step par hote hain — wahan jaakar dobara **⚡ Auto Fill Listing** dabaiye.
- Extension sirf `seller.flipkart.com` aur tool wali site par chalta hai, kahin aur nahi. Aapka data sirf aapke browser mein save hota hai.
