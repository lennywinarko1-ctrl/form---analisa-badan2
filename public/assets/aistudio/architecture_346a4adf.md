# Cek Skor BahaGIA — Architecture (React + Vite)

## 1. Tech Stack
- **Framework:** React 18+ with Vite (TypeScript or JSX)
- **Styling:** CSS Modules or Tailwind CSS (preserving existing brand tokens)
- **Share Card:** `html2canvas` (npm package, replacing CDN script)
- **State:** React Context (`AppContext`) or `useReducer` + `localStorage` persistence

## 2. Design Tokens
- **Colors:**
  - Cream BG: `#f7f2e7` | Card: `#ffffff`
  - Ink: `#22372b` | Ink Soft: `#5a6e5f`
  - Green Deep: `#1f5232` | Green: `#3e8e55` | Bright Green: `#22a05c`
  - GIA Red/Coral: `#f0472d` / `#ef6b5d`
- **Fonts:** `Baloo 2` (display/headings), `Plus Jakarta Sans` (body)

## 3. Folder Structure
```text
src/
├── assets/               # Local images or /public/bahagia-score/images/*
├── context/
│   └── QuizContext.jsx   # Global state, localStorage sync, navigation
├── data/
│   ├── pillars.js        # 5 pillars config (max scores, colors, tips)
│   ├── questions.js      # 27 questions + options + plate images
│   └── programs.js       # 5 Healthy Go programs + dynamic WA URL builder
├── utils/
│   ├── calculations.js   # IMT (Kemenkes RI), Lingkar Pinggang, BMR (Mifflin-St Jeor), TDEE
│   ├── scoring.js        # Pillar sums, total score (0-100), result labels
│   └── sheets.js         # (Phase 3) Google Apps Script webhook sender
├── components/
│   ├── Topbar.jsx
│   ├── ProgressBar.jsx
│   ├── ScoreRing.jsx     # Animated SVG ring
│   └── ShareCard.jsx     # Offscreen 9:16 (540x960) story card for html2canvas
└── screens/
    ├── LandingScreen.jsx
    ├── ProfileFormScreen.jsx
    ├── SnapshotScreen.jsx
    ├── QuizScreen.jsx
    ├── ResultScreen.jsx  # Score ring, pillar bars, IG share, Strengths/Improve
    ├── EnergyScreen.jsx  # BMR/TDEE breakdown (merged or linked properly)
    └── ProgramScreen.jsx # Program recommendations + WA CTA