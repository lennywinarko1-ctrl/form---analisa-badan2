---

### `update.md`

```markdown
# Project Update & Task Tracker

## Status: Phase 1 (Ready to Build)

### Phase 1: Core Rebuild & Bug Fixes
- [ ] Scaffold React + Vite app with `QuizContext` (replace global `state` & DOM manipulation).
- [ ] Port all 7 screens into clean React components.
- [ ] **Fix:** Connect `EnergyScreen` properly in the flow (currently skipped between `ResultScreen` and `ProgramScreen` in the old code).
- [ ] **Fix:** Persist quiz progress in `localStorage` so accidental page refreshes don't lose data.
- [ ] **Fix:** Standardize program CTA links (remove `localhost/cta` and inconsistent `[gid]`/`[_gid_]` placeholders).
- [ ] **Fix:** Install `html2canvas` via npm for reliable 9:16 Story image generation.

### Phase 2: UI/UX Polish
- [ ] Add smooth screen transitions (fade/slide) between steps.
- [ ] Improve form validation feedback (inline field errors instead of a single bottom error message).
- [ ] Add loading/skeleton state for images and share card generation.
- [ ] Ensure mobile-first responsiveness (`max-width: 560px` centered container).

### Phase 3: New Features (WA & Google Sheets)
- [ ] Add `.env` support for `VITE_WA_URL` and `VITE_SHEETS_WEBHOOK_URL`.
- [ ] Build `utils/sheets.js` to send result summary automatically when reaching `ResultScreen` (with retry/silent fail so it doesn't block UI).
- [ ] Add "Chat via WhatsApp" button on `ResultScreen` & `ProgramScreen` using custom WA URL + pre-filled score summary.