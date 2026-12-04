# Cricket Fantasy Team Picker

A free, mobile-first fantasy XI picker for cricket fans. Built for Kishore (@cricketpulseai). **For fun only. Not affiliated with any fantasy app. No betting.**

Live: https://gunu99.github.io/cricket-fantasy-picker/

## How to use

1. Choose two teams (India, other internationals or IPL squads). Squads are plain name lists: edit credits and roles, add or remove players.
2. Tap names to build an XI: 1-4 WK, 3-6 BAT, 1-4 AR, 3-6 BOWL, max 7 per team, 100 credits.
3. Pick Captain (2x) and Vice-captain (1.5x), or tap **Auto-pick balanced team**.
4. Tap **Download team as image** for a 1080x1350 PNG (optional @cricketpulseai watermark).

Player names only: no photos or official logos. Squads are approximate and may be out of date. Pure HTML/CSS/JS, no build step. Anton and DM Sans come from Google Fonts (SIL OFL).

Test: `node render-sample.js` (needs playwright-core and Chrome) rewrites `sample.png`.
