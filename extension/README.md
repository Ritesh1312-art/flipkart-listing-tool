# Flipkart Listing Auto Fill — Extension

Ye extension Flipkart Seller Hub ke listing form mein aapki listing (title, highlights, description, specifications, keywords, price, MRP) auto-fill kar deta hai. **Submit hamesha aap khud karenge** — extension kabhi submit nahi karta.

## Install karne ke steps (ek baar)

1. Zip file ko apne PC par kisi folder mein extract (unzip) kijiye.
2. Chrome mein address bar mein likhiye: `chrome://extensions`
3. Upar right side mein **Developer mode** ON kijiye.
4. **Load unpacked** button dabaiye aur extract kiye hue folder ke andar wala `extension` folder select kijiye.
5. Extension lag jayega. Toolbar mein puzzle icon se use pin kar lijiye taaki button dikhta rahe.

## Istemaal kaise karein

1. Listing Tool mein listing banaiye aur uska JSON copy kijiye (ya data haath se bhi bhar sakte hain).
2. Extension icon dabakar popup kholiye, **"Clipboard se JSON lo"** dabaiye — data apne aap bhar jayega aur save ho jayega.
3. Flipkart Seller Hub mein login karke nayi listing banane wala page kholiye.
4. Page ke neeche right side mein purple **"⚡ Auto Fill Listing"** button dikhega — use dabaiye. Ya popup se **"Is page par Auto Fill karo"** dabaiye.
5. Form bhar jayega. **Photo aapko khud lagani hogi** (browser security ke kaaran koi extension photo auto-upload nahi kar sakta).
6. Sab check karke **Submit** aap khud dabaiye.

## Bookmarklet (extension na lagana ho to)

`bookmarklet.js` file ke andar ka poora code copy karke Chrome mein ek naya bookmark banaiye aur uske URL mein paste kar dijiye. Seller Hub ke listing page par us bookmark ko dabane se JSON maangega aur form bhar dega.

## Sach / Limitations

- Flipkart ka form har category mein thoda alag hota hai. Extension label/placeholder padhkar field pehchanta hai — kuch fields (jaise category ke khaas attributes) haath se bharne pad sakte hain.
- Photo upload auto nahi hoga, wo aapko khud karna hai.
- Price/MRP wale fields kabhi-kabhi alag page/step par hote hain — wahan jaakar dobara Auto Fill dabaiye.
- Extension sirf `seller.flipkart.com` par chalta hai, kahin aur nahi. Aapka data sirf aapke browser mein save hota hai.
