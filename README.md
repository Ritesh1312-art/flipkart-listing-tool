# Flipkart Listing Tool + Auto-Fill Extension

Ek-ek Flipkart listing banane ka tool. Product ki jaankari bhariye, Google AI (Gemini) free-tier key se title, highlights, description, specifications aur keywords taiyaar milenge. Phir Chrome extension Flipkart Seller Hub ke form ko auto-fill kar deta hai — aapke haath mein bas **Submit** rehta hai.

Flipkart ki API nahi hai, isliye listing auto-post nahi hoti. Photo bhi khud lagani hoti hai (browser security ki wajah se extension photo upload nahi kar sakta).

## Files

- `index.html` — web tool (password protected, password change, Google AI API key field, Flipkart Seller Login button, listing generator, copy buttons, extension ke liye JSON export)
- `extension/` — Chrome extension (Manifest V3) jo seller.flipkart.com par form auto-fill karta hai

## GitHub Pages par publish kaise karein (URL banane ke liye)

1. GitHub par is repo ko kholiye: **Settings** tab par jaiye
2. Left side mein **Pages** par click kijiye
3. "Build and deployment" mein Source: **Deploy from a branch** chuniye
4. Branch: **main**, folder: **/ (root)** chuniye, **Save** dabaiye
5. 1-2 minute mein URL ban jayega, kuch is tarah ka:
   `https://<aapka-username>.github.io/flipkart-listing-tool/`
6. Ye URL kisi ko bhi bhej sakte hain. Tool khulne par pehli baar password banana hoga.

Dhyaan dein: password aur API key sirf usi browser mein save hote hain jisme tool khulta hai (localStorage). Code mein koi secret nahi hai.

## Tool ka istemal

1. Tool ka URL kholiye, pehli baar apna password banaiye (Settings se kabhi bhi badal sakte hain)
2. Settings mein apni Google AI API key daaliye aur "Key Test Kijiye" se check kijiye
   - Free key yahan se milti hai: https://aistudio.google.com/apikey
   - Key na ho to basic template se listing ban jayegi
3. Product ki photo daaliye ya sirf naam likhiye
4. **Generate — Sab Kuch Auto Bharo** dabaiye — brand, category, color, size, material, price, MRP, features aur title, highlights, description, specifications, keywords sab auto bhar jayega. Edit karna ho to kar lijiye
5. **Extension ke liye JSON Copy Kijiye** dabaiye

## Extension install kaise karein (ek baar)

1. Is repo ko download kijiye (Code → Download ZIP) aur extract kijiye
2. Chrome mein `chrome://extensions` kholiye
3. Upar right mein **Developer mode** ON kijiye
4. **Load unpacked** dabakar `extension` folder select kijiye

## Har listing ka process

1. Tool se listing banakar JSON copy kijiye (upar wale steps)
2. Extension icon par click karke **Clipboard se JSON lo** dabaiye, listing save ho jayegi
3. Tool ke **Flipkart Seller Login** button se seller panel mein login kijiye
4. Nayi listing ka page kholiye, category chuniye
5. Page par purple **Auto Fill Listing** button dabaiye — title, highlights, description, specifications, keywords, price, MRP auto-fill ho jayega
6. Product ki photo khud lagaiye
7. Sab check karke **Submit** dabaiye — bas yahi aapka kaam hai

Extension kabhi khud submit nahi karta. Price/MRP kabhi alag step par hote hain, wahan jaakar dobara Auto Fill dabaiye. Category ke khaas attributes haath se bharne pad sakte hain.
