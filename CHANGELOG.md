## Release 52 — Surah List Mobile Layout Fix
- Fixed invisible/low-contrast Surah number badges.
- Kept Arabic Surah names on one line with RTL-safe sizing.
- Improved mobile card alignment, spacing, and keyboard accessibility.
- Bumped service-worker static cache to v52.

# Changelog

## GitHub Full Build — 2026-12-18
- Included latest compact home header and merged prayer-time card UI.
- Updated service-worker static cache to v50.
- Added PWA icon assets and favicon required by the manifest/app shell.
- Preserved the separate offline PDF cache.

## Release 51 — Bilingual branding
- App and browser title now use the English brand name **Quran Alo** with the Arabic title **القرآن الكريم**.
- Home hero uses an English headline with an Arabic phrase and Bengali supporting line.
- Arabic Quranic text and Bengali translations/explanations remain unchanged.
- PWA manifest metadata updated and service-worker static cache bumped to v51.

## Release 53
- Rebuilt Quran Notes library search, offline/online status and filter controls for mobile clarity.
- Added inline SVG icons, visible labels/counts, responsive layout and reduced-motion-aware micro-interactions.
- Bumped service-worker static cache to v53.


## Release 54 — Smart Quran Player
- Added ayah-by-ayah Qari playback using EveryAyah individual verse audio files.
- Automatically advances to the next ayah and highlights the currently recited ayah.
- Added per-ayah play buttons, previous/next ayah controls, and a Surah-audio fallback mode.
- Existing full-Surah audio playback and Qari selection remain available.
- Service worker static cache bumped to v54.


## Release 55 — Premium Smart Quran Player UI
- Reworked the persistent player into a compact Spotify-inspired mini player with artwork, live progress and play/pause.
- Added an animated expanded player sheet with seek bar, previous/next ayah, Qari selector, playback speed and sleep timer.
- Kept the existing audio element, Qari URLs, Ayah Sync sequence, Media Session and existing controls/handlers.
- Bumped static service-worker cache to v55.


## v56 — Simple Surah-first playback UI
- Replaced expanded player-first interaction with a compact inline playback dock.
- Full transport controls (previous/next ayah, play/pause, speed, sleep timer, stop) appear only while a Surah detail page is open.
- Leaving the Surah page keeps audio playing and reduces the dock to a small background player.
- Close button stops playback and hides the dock.
- Preserved the existing Qari audio and ayah-sync engine.


## Release 57 — Player visibility and Ayah sync fixes
- Force-hide the expanded player overlay when its hidden state is set (fixes CSS display override).
- Keep background playback as a compact dock without large reserved page spacing or extra controls.
- Smooth-scroll to the active Ayah only while the Surah reader is visible.
- Preserve background audio when navigating to notes, PDFs, and other sections.
- Bumped service-worker static cache to v57.


## Release 58 — Compact Surah Player
- Removed the expanded multi-row controls from the bottom dock while reading a Surah.
- Kept the compact player row with Surah/Ayah status, Play/Pause, and Close.
- Reduced reserved bottom space so the player covers less Quran reading content.
- Bumped the service-worker static cache to v58.


## Release 59 — Tap mini-player to return to current Ayah
- Tapping the mini-player Surah/Ayah title from Home or any other tab opens the Surah reader directly.
- Opens the Ayahs pane, highlights the currently playing Ayah, and scrolls it into view.
- Playback continues uninterrupted; Play/Pause and Close controls retain their original actions.
\n\n## Release 60 — Smooth player navigation\n- Smoothly transitions from any tab to the current Surah reader.\n- Waits for the Ayah list to render and the detail transition to settle before scrolling.\n- Highlights and centers the currently playing Ayah without restarting or pausing audio.\n

## Release 61 — Script-aware typography
- Sets Inter as the English/Latin UI font, Noto Sans Bengali for Bengali text, and Amiri for Arabic Quran text.
- Adds consistent font inheritance for controls and improves text rendering.
- Updates the service-worker cache version.
- Fonts continue to load from Google Fonts; font binaries are not bundled in this release because the build environment could not retrieve the font files.
