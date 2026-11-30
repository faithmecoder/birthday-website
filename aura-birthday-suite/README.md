# AURA // Taste Index + Happy 52nd Birthday Suite

A unified, phone-first web application built with **Node.js, Express, and MongoDB** featuring:
1. **Stage 1 — AURA // Taste Index:** 18-tap pairwise preference discovery (6 curated categories, Swiss tournament + adaptive Top-3 drill-down) with zero mention of gifts or birthdays.
2. **Stage 2 — 3D Glass & Chrome Envelope:** Automatically transitions after submission, locked by a live countdown timer (default: **November 30, 2026 at 9:00 AM EAT**, manipulable anytime from MongoDB).
3. **Stage 3 — Happy 52nd Birthday, Dad:** Live chronometer from November 30, 1974, interactive appreciation cards, cloud-synced **Captured Moments** photo gallery with swipeable lightbox, birthday letter, and interactive "Make a Wish" candle.
4. **Hidden Creator Studio (`faith2026`):** Tap **`AURA // v3.0`** in the bottom-right footer **4 times within 3 seconds** to view his saved gift rankings/blueprints, change the envelope opening time, or upload/manage birthday photos.

## Quick Setup in VS Code

1. Unzip the folder and open `aura-birthday-suite` in **VS Code**.
2. Open the VS Code terminal (`Ctrl + ~`) and install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` and rename the copy to `.env`.
4. Paste your **MongoDB Atlas** connection string into `MONGODB_URI` inside `.env`.
5. Start the server:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser.
