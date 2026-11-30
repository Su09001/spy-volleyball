# 間諜盃 SPY VOLLEY

A mobile-first weighted spy picker for volleyball social games. Pure HTML/CSS/JavaScript, no server/database required.

## Features
- Player roster management and S/A/B/C/D tiers
- Editable weighted draw probabilities
- Select current match participants
- Optional exclusion of last match's spy
- Animated draw and manual reveal
- Mission history stored in local browser storage
- JSON export/import backup

## Deploy on GitHub Pages
1. Create a GitHub repository named `spy-volleyball` (public is easiest for Pages).
2. Upload `index.html`, `style.css`, `app.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for Pages to finish; your site will be available at `https://YOUR-USERNAME.github.io/spy-volleyball/`.

## Usage
- Open the site on the host phone.
- Add players and assign levels in the Players tab.
- Adjust weights in Settings (defaults: S=2, A=3, B=4, C=5, D=7).
- Select the current match roster.
- Start draw; the identity remains hidden until tapping Reveal.
- Tap Save Mission to record the draw in history.

## Notes
- Data is saved in LocalStorage on the current browser/device. It does not sync between phones.
- Use Export Backup to download JSON and Import Backup to restore on another device.
- Last-spy exclusion is applied only when at least two eligible players remain. If exclusion leaves no candidates, the app falls back to the selected roster.
- The draw uses weighted random selection; zero-weight players cannot be selected.
