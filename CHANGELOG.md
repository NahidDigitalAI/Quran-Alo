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


## v75 — Offline Ruqyah Render Fix
- Fixed navigation so Ruqyah categories and resource cards render every time the section is opened.
- Ruqyah content remains bundled locally in `index.html`; category filtering and detail modal need no network request.
- Bumped Service Worker static cache to `quran-alo-static-v75` so deployed clients can receive the fix.
