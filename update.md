# Project Update & Task Tracker

## Status: Phase 1 Complete (Core Rebuild & Bug Fixes Done)

### Phase 1: Core Rebuild & Bug Fixes
- [x] Set up `src/styles/tokens.css` (colors, fonts, radius, shadows) and `src/styles/original.css` (preserving original layout/classes).
- [x] Create `src/data/pillars.js`, `src/data/questions.js`, and `src/data/programs.js` with all 27 questions, 5 pillars, and 5 Healthy Go programs.
- [x] Create `src/utils/calculations.js` (IMT Kemenkes RI, Lingkar Pinggang, BMR Mifflin-St Jeor, TDEE) and `src/utils/scoring.js` (pillar sums, total score 0–100, result labels).
- [x] Scaffold React + Vite app with `src/context/QuizContext.jsx` (replace global `state` & DOM manipulation).
- [x] Port all 7 screens into clean React components (`LandingScreen`, `ProfileFormScreen`, `SnapshotScreen`, `QuizScreen`, `ResultScreen`, `EnergyScreen`, `ProgramScreen`).
- [x] **Fix:** Connect `EnergyScreen` properly in the flow between `ResultScreen` and `ProgramScreen` (with `ResultFlowNav` step navigation).
- [x] **Fix:** Persist quiz progress in `localStorage` (`bahagia_score_state_v1`) so accidental page refreshes don't lose data.
- [x] **Fix:** Standardize program CTA links (`buildProgramWhatsAppUrl` without `localhost/cta` or `[gid]`/`[_gid_]` placeholders).
- [x] **Fix:** Install `html2canvas` via npm and build `ShareCard.jsx` for reliable 9:16 Story image generation.

### Phase 2: UI/UX Polish
- [ ] Add smooth screen transitions (fade/slide) between steps.
- [ ] Improve form validation feedback (inline field errors instead of a single bottom error message).
- [ ] Add loading/skeleton state for images and share card generation.
- [ ] Ensure mobile-first responsiveness (`max-width: 560px` centered container).

### Phase 3: New Features (WA & Google Sheets)
- [ ] Add `.env` support for `VITE_WA_URL` and `VITE_SHEETS_WEBHOOK_URL`.
- [ ] Build `utils/sheets.js` to send result summary automatically when reaching `ResultScreen` (with retry/silent fail so it doesn't block UI).
- [ ] Add "Chat via WhatsApp" button on `ResultScreen` & `ProgramScreen` using custom WA URL + pre-filled score summary.
