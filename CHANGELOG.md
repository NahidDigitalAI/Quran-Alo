- v80: Fixed Islamic Tools navigation registration so the Tools section can actually open. Added guarded tool rendering, resilient Hijri calendar fallback, safe local-storage writes, and aligned offline-library cache version/migration.
- v79: Fixed Qibla flow: GPS bearing is calculated independently of compass permission; added secure-context checks, clearer permission/error states, screen-orientation compensation, sensor fallback, and listener cleanup.
## v77 — Selected Islamic Tools
- Added Qibla compass using device geolocation and optional orientation permission.
- Added Interactive Learning starter cards for wudu, prayer preparation, sajdah sahw and tayammum.
- Added Quran.com word-by-word lookup with local caching for previously viewed verses.
- Added Islamic calendar display using the device Islamic calendar locale, with moon-sighting caveat.
- Added searchable starter Masala library with Hanafi-oriented notes and scholarly caveats.
- Added Offline Library shell caching, Islamic knowledge quiz, and Saved Collection for daily ayah/dua.
- Reused existing Dua category filters; added save actions to dua cards.

## v76 — Global Card Design System
- Standardized the visual hierarchy across sections: Main Card → Sub-card → Details surface.
- Unified radius, border, elevation, spacing behavior, and long-label wrapping for mobile.
- Kept existing section IDs, content, and click handlers intact.
- Updated Service Worker cache key to quran-alo-static-v76.

# Quran Alo — v73

## Global card hierarchy
- Applied a consistent visual hierarchy across all app sections: large main cards, smaller nested sub-cards, and information inside those sub-cards.
- Added subtle borders, depth, responsive corner radii, dark-mode styling, and reduced-motion support.
- Existing buttons, navigation, detail panels, and feature-specific interactions are preserved; the styling layer does not turn non-interactive content into fake buttons.
- Service worker static cache bumped to v73.

# Quran Alo — Release 65

## Personal Quran Journey additions
- Added device-local ayah bookmarks with quick navigation from Home.
- Added a daily ayah reading goal card (5/10/20/50) with progress controls.
- Added Hifz practice mode to temporarily hide ayah text and reveal it for self-testing.
- Preserved existing Quran modes, player, prayer section, Ruqyah, search, and other existing sections.
- Bumped service-worker static cache to v65.

## Notes
- Bookmarks and daily goal are stored locally in the current browser/device; they are not cloud-synced.
- Daily progress is manually incremented with the + button; it does not automatically count ayahs read.
- Hifz mode is a simple hide/reveal aid, not an assessment or tajwid checker.


## v69 — More navigation icon
- Replaced the decorative sparkle symbol on desktop and mobile More navigation with a compass SVG icon.
- Kept the existing More label, tab IDs, click handlers, and navigation behavior unchanged.


## v69 — Stability & Experience Update
- Added a dedicated Settings & Accessibility page under More → My Journey.
- Added persisted text-size preference and Reduce Motion control.
- Added a seven-day reading activity summary based on manually logged daily progress; included it in JSON backup.
- Added clear prayer-time provenance and explicit offline-fallback warning; no claim of official Bangladesh Islamic Foundation timing.
- Preserved existing Quran, audio, bookmarks, Hifz, Duas, Ruqyah, prayer, and backup flows.


## v70 — Ruqyah Resources Expansion
- Expanded Ruqyah with sourced Quran and authentic Sunnah resources, Arabic text, Bangla pronunciation/meaning, practical reading guidance and source links.
- Added self-ruqyah routine and safety guidance; clarified that ruqyah does not replace medical care.
- Corrected several fixed-count and reference mismatches in existing cards.


## v71 — Prayer Learning Library
- Expanded Prayer → Practical Ibadah Guide with short surahs for salah (Arabic, Bangla pronunciation and meaning).
- Added Hanafi-oriented wudu nullifiers and common non-nullifiers with a madhhab-difference note and source links.
- Added fasting basics: common invalidators and situations that generally do not invalidate the fast, with qada/kaffara caution.
- Added common daily salah/purity questions and quick-jump chips for short surahs and fasting.
- Added a persistent fiqh scope note; content is educational and not a substitute for a personal fatwa.
- Bumped service-worker cache to v71.

## v72 — Prayer section layout refinement
- Moved the district prayer schedule to the very top of the Prayer section.
- Placed the Daily Ayah card directly below the prayer schedule.
- Reworked Salah learning topics into compact, responsive sub-cards.
- Added an on-click detail panel for each learning topic, including verses, Arabic, pronunciation, meaning, points and source links.
- Updated quick-jump chips to open the matching detail directly.
- Bumped the service-worker cache to `quran-alo-static-v72`.

## v74 — Explore card text layout & Ruqyah resource details
- Fixed the More to Explore feature tiles: icon, title and Bengali description now stack vertically with explicit wrapping and min-width handling to prevent split-side text on narrow phones.
- Reworked Ruqyah resources into compact, tappable sub-cards with category filters and a dedicated detail modal.
- Detail view presents Arabic text, Bengali pronunciation, meaning, method/steps, references, source links and Quran navigation where available.
- Updated the service-worker static cache key to v74.


## v75 — Ruqyah section rendering + offline resources
- Fixed the Ruqyah tab so its category filters and resource cards render when the tab is opened.
- Ruqyah text/data remains bundled inside index.html; category filtering and detail views do not require an API call or internet connection.
- Bumped the service-worker static cache to v75 so existing installs fetch the corrected app shell.
- Offline use still requires one successful online load/install so the service worker can cache the app shell.


## v78 — Button & Script Repair
- Repaired the broken print-notes script boundary and an unclosed HTML comment that had swallowed the audio player/mobile controls and stopped many controls from responding.
- Restored the complete app logic as `all-inline.js`, loaded once at the end of the document.
- Moved the button-system CSS into the document head.
- Audited 285 static HTML event handlers and 58 generated-template handlers: no unresolved function names found; all 20 navigation targets have matching sections.
- Fixed a malformed CSS class selector that threw at runtime during prayer-card refresh.
- Made Tailwind configuration safe when the CDN is unavailable, so the application JavaScript still loads offline.
- Updated the service-worker app-shell cache to v78, precaches `all-inline.js`, and migrates/preserves the user's offline-library cache across updates.
- Offline Library now saves the external app-interaction bundle as well as the core files.


## v81 — Premium Quran Study Foundation (2026-12-27)
- Added private, local-first notes attached to individual Surah/Ayah references.
- Added a My Study Notes library with Open Ayah and Edit actions.
- Added JSON export for user-created study notes.
- Added Note action to each loaded Ayah card.
- Notes remain on the current browser/device; they are not synced or backed up automatically.
- Preserved existing Quran reader, audio, bookmarks, Hifz practice, prayer, duas and Islamic Tools.
- Bumped the app-shell and user-library cache version to v81 and migrated v80 user-library cache.

## v82 — Premium Learning Expansion (2026-12-27)
- Added Quran Study Assistant: curated topic/keyword search with verse references and educational scope notes; it is not an AI fatwa service.
- Added Tajweed Learning: introductory rule cards, Arabic examples and practice tips; not a full color-coded Quran or automated recitation checker.
- Added Quran Knowledge Academy: Beginner, Intermediate and Advanced quiz tracks with feedback and device-local score history.
- Improved Offline Library: save core app shell assets, view cached item count and online/offline status; clarified that this does not download all translations, Tafsir or audio.
- Preserved previous Quran Reader, audio, Hifz, prayer, duas, Islamic Tools and v81 personal study notes.
- Bumped Service Worker app-shell and user-library caches to v82; migrate saved user-library cache from v81 before cleanup.
- Validation: JavaScript syntax checks and ZIP integrity check passed. Physical Android/browser interaction testing remains required.


## v83 — Islamic Content API Expansion
- Added QuranEnc English translation browser and Quran reader mode with source/version metadata and footnotes.
- Added HadeethEnc Bangla Hadith Library: categories, search, details, explanations, grade/reference fields.
- Added IslamHouse Books library using the public API.
- Added six-hour local content cache and service-worker API network-first fallback for QuranEnc, HadeethEnc and IslamHouse.
- Added three original English QuranEnc PDF files under `resources/quran-translations/` with source/version attribution.
- Preserved existing Bengali Quran reader as the default and kept previous study features.


## v86 — Hadith Detail Interaction Fix (2026-12-29)
- Fixed Hadith Library detail opening with delegated click handling so list buttons remain actionable after result re-renders.
- Added robust support for common HadeethEnc response shapes and ID fields.
- Improved detail view with Arabic text, translation, explanation, hints, narrator, grade and reference when supplied by the API.
- Added a visible close action and scroll-to-detail behavior.
- Improved empty/missing-ID and API error states.
- Bumped service-worker app-shell and user-library caches to v86; preserved/migrated earlier user-library caches.
- Validation: JavaScript syntax checks and ZIP integrity check passed. Live HadeethEnc API and physical Android interaction could not be tested in this environment.
