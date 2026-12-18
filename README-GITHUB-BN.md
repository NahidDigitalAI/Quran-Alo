# Quran Alo — GitHub Pages Deployment

এই প্যাকেজটি সম্পূর্ণ static web/PWA build। GitHub-এ ZIP ফাইলটি সরাসরি ওয়েবসাইট হিসেবে চালু হবে না; ZIP extract করে এর **ভেতরের সব ফাইল ও `icons/` folder** repository-র root-এ upload করতে হবে।

## GitHub-এ আপলোড

1. GitHub-এ `Quran-Alo` repository খুলুন।
2. ZIP extract করুন।
3. Extract করা ফোল্ডারের `index.html`, `sw.js`, `manifest.json`, `surah-pdfs.json`, `favicon.ico`, `icons/`, `sync_pdfs_json.py` এবং `REDESIGN-NOTES.txt` repository-র root-এ upload করুন।
4. Commit changes করুন।
5. Repository → **Settings → Pages** খুলুন।
6. **Deploy from a branch** নির্বাচন করুন; branch `main`, folder `/ (root)` দিয়ে Save করুন।
7. GitHub Pages-এর দেওয়া HTTPS URL দিয়ে ওয়েবসাইট খুলুন।

## এই release-এ কী আপডেট

- Compact Home header: শিরোনাম সর্বোচ্চ দুই লাইনে রাখার জন্য সর্বশেষ UI build অন্তর্ভুক্ত।
- Home date/header-এর নিচে Prayer Times একই কার্ডে রাখা হয়েছে।
- Service Worker static cache `quran-alo-static-v50` করা হয়েছে, যাতে আগের v49 app-shell cache নতুন release-এর পর বাদ যায়।
- `icons/` ও `favicon.ico` যোগ করা হয়েছে; manifest ও Service Worker-এর asset paths এখন প্যাকেজে উপস্থিত।
- Offline PDF cache আলাদা রাখা হয়েছে, তাই app-shell upgrade-এর সময় সংরক্ষিত PDF cache মুছে যাবে না।

## Web/PWA update করার নিয়ম

প্রতিবার নতুন build প্রকাশের সময় শুধু `index.html` নয়—এই release-এর সব ফাইল একসাথে update করুন। Service Worker-এর app-shell পরিবর্তন হলে `sw.js`-এর `STATIC_CACHE` নামের version বাড়ান (যেমন v50 → v52)। একই cache name রেখে দিলে কিছু ব্যবহারকারীর ডিভাইসে পুরোনো ফাইল দেখা যেতে পারে।

## গুরুত্বপূর্ণ

- GitHub Pages-এ HTTPS ব্যবহার করুন; Service Worker/PWA-এর জন্য HTTPS প্রয়োজন (localhost ব্যতিক্রম)।
- প্রথমবার online অবস্থায় ওয়েবসাইট খুলুন, যাতে app shell ও প্রয়োজনীয় assets cache হয়।
- Quran/prayer API, remote audio এবং external CDN-এর কিছু feature internet-এর ওপর নির্ভরশীল। Offline অবস্থায় সব online feature কাজ করবে না।
- GitHub Pages publish হওয়ার পর Chrome/Android-এ একবার reload করুন। পুরোনো installed PWA আপডেট নিতে কিছু সময় লাগতে পারে; প্রয়োজন হলে app বন্ধ করে আবার খুলুন।
- GitHub Pages-এর URL যদি `https://username.github.io/repository/` হয়, root-level custom-domain URL-এর মতো নয়; সব internal asset path relative (`./`) রাখা হয়েছে।


## Language and title convention
- App/website name: **Quran Alo** (English).
- Main Arabic identity/title: **القرآن الكريم** and **نور القرآن**.
- Quranic verses and duas: Arabic script.
- Translation, tafsir-style explanations, instructions and detailed resources: Bengali.
- On every new release, update `index.html`, `manifest.json` and the `STATIC_CACHE` version in `sw.js` together.
