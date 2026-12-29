# Quran Alo — Ultimate Premium v78

এটি পুরোনো পূর্ণাঙ্গ Quran Alo (v65) ফিচার-সেটকে ভিত্তি করে Premium visual refinement-সহ প্রস্তুত করা হয়েছে। নতুন simplified prototype দিয়ে পুরোনো ফিচার প্রতিস্থাপন করা হয়নি।

## GitHub Pages deploy
1. ZIP extract করুন।
2. এই ফোল্ডারের ভেতরের সব ফাইল repository root-এ upload/replace করুন।
3. GitHub → Settings → Pages থেকে branch/root deploy নিশ্চিত করুন।
4. পুরোনো ইনস্টল করা PWA-তে update না এলে app বন্ধ করে আবার খুলুন; প্রয়োজন হলে browser site data/cache refresh করুন।

## অন্তর্ভুক্ত
- ১১৪ সূরা, বাংলা/আরবি পাঠ, অনুবাদ ও ব্যাখ্যা
- অডিও তিলাওয়াত, compact/background player এবং আয়াত navigation/highlight sync
- Bookmark, Last Read, reading goal ও Hifz practice
- Global search, topic-based ayat, mood-based Quran comfort
- Salah timetable UI, district selector, prayer guides ও daily amal
- Tasbih, Duas, Asmaul Husna (device TTS ছাড়া), Ruqyah
- Stories, Prophets, quiz, ayah card/gallery, notebook/backup tools
- PWA manifest, service worker, offline app shell ও PDF cache
- `all-inline.js`-এ সম্পূর্ণ app interaction bundle; এটি `index.html`-এর পাশে একই root-এ রাখতে হবে
- Qibla Compass, Interactive Learning, Word-by-Word, Islamic Calendar, Masala Search, Offline Library, Islamic Quiz ও Saved Collection

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- কিছু Quran/audio/translation/prayer তথ্যের জন্য নেটওয়ার্ক/API প্রয়োজন হতে পারে।
- Prayer calculation/source-কে Islamic Foundation Bangladesh-এর অফিসিয়াল timetable ধরে নেবেন না, যতক্ষণ না নির্দিষ্ট জেলার অফিসিয়াল ডেটা যুক্ত ও যাচাই করা হয়।
- Local bookmarks/progress/notes browser/device-এ থাকতে পারে; cloud sync স্বয়ংক্রিয় নয়।
- এই প্যাকেজে source-level validation করা হয়েছে; সব Android/browser/device-এ live QA সম্পন্ন হয়েছে—এমন দাবি করা হচ্ছে না।


## v69 নেভিগেশন
মোবাইলে নিচে Home, Quran, Prayer, Duas ও More—এই পাঁচটি প্রধান সেকশন থাকবে। More-এর মধ্যে Discover ও My Journey-এর অতিরিক্ত ফিচারগুলো সাজানো হয়েছে। পুরোনো ফিচার সেকশনগুলোর ID ও মূল JavaScript handler অক্ষত রাখা হয়েছে।

### v72 আপডেট
Prayer সেকশনে প্রথমে জেলার নামাযের সময়সূচী, এরপর Daily Ayah, তারপর ছোট ছোট Learning Cards দেখাবে। যেকোনো কার্ডে চাপ দিলে আলাদা বিস্তারিত প্যানেলে বিষয়বস্তু খুলবে।


## v78 Button Reliability Fix
- `index.html` এখন `all-inline.js` একবার লোড করে; GitHub Pages-এ deploy করার সময় দুই ফাইল একই repository root-এ রাখুন।
- পুরোনো print-window template-এর মধ্যে ঢুকে যাওয়া script/style সরিয়ে সঠিক document structure পুনরুদ্ধার করা হয়েছে।
- Audio player/mobile scroll controls-এর HTML comment ঠিক করা হয়েছে।
- Prayer card refresh-এর invalid selector ঠিক করা হয়েছে।
- Service worker v78 app shell-এ `all-inline.js` precache করে এবং আগের Offline Library cache migrate করে।
- ২০টি tab, ২৮৫টি static HTML event handler এবং ৫৮টি generated-template handler source/runtime harness-এ যাচাই করা হয়েছে।


## v83: নতুন API ও PDF রিসোর্স
- QuranEnc English translation reader: Tools → QuranEnc Translations → অনুবাদ ও সূরা নির্বাচন → Load in Quran reader।
- Hadith Library: Tools → Hadith Library।
- IslamHouse Library: Tools → IslamHouse Library।
- তিনটি মূল PDF `resources/quran-translations/` ফোল্ডারে অপরিবর্তিতভাবে রাখা হয়েছে; ফোল্ডারের README-তে publisher/version তথ্য আছে।
- API content ছয় ঘণ্টা ডিভাইসে cache হয়; প্রথমবার ব্যবহার করতে internet প্রয়োজন।


## GitHub-এ v83 আপলোড
1. `Quran-Alo-Ultimate-Premium-v83.zip` Extract করুন।
2. GitHub repository `NahidDigitalAI/Quran-Alo`-এর `main` branch খুলে **Add file → Upload files** নির্বাচন করুন।
3. Extract করা ফোল্ডারের ভেতরের সব ফাইল/ফোল্ডার আপলোড করুন—বিশেষ করে `index.html`, `all-inline.js`, `sw.js` root-এ এবং `resources/quran-translations/` ফোল্ডারটি একই নামে রাখুন।
4. Commit changes দিন। GitHub Pages/Vercel repository-র সঙ্গে যুক্ত থাকলে deployment স্বয়ংক্রিয়ভাবে শুরু হবে।

**গুরুত্বপূর্ণ:** PDF ফাইলগুলো 25 MB-এর নিচে আলাদা আলাদা; ZIP-টিকে repository root-এ একটিমাত্র archive হিসেবে রাখলে ওয়েব অ্যাপের relative PDF links কাজ করবে না। ZIP Extract করে তার ভেতরের ফাইলগুলো repository root-এ upload করতে হবে।


## v84: আলাদা Library Menu ও বাংলা/ইংরেজি UI
- QuranEnc, HadeethEnc এবং IslamHouse-এর কনটেন্ট এখন আলাদা **Library** মেনুতে।
- তিনটি English Quran PDF একই Library থেকে খোলা যাবে।
- Header অথবা Settings থেকে English/বাংলা UI ভাষা বেছে নেওয়া যাবে; পছন্দটি এই ডিভাইসে সংরক্ষিত হয়।
- v84 ZIP Extract করে আগের মতো repository root-এ ফাইল upload করুন।
