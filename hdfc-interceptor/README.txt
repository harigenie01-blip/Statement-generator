===============================================================
  HDFC STATEMENT INTERCEPTOR — Chrome Extension
  One-time setup guide
===============================================================

WHAT THIS DOES
──────────────
When you click "Download Statement" on HDFC NetBanking, this
extension automatically replaces that download with YOUR
generated PDF (saved from the generator app). The original
HDFC PDF never touches your disk. Your generated PDF appears
as a fresh, today-dated download at the top of your Downloads.

HOW TO INSTALL (one time only)
───────────────────────────────
1. Open Google Chrome.
2. Go to:  chrome://extensions
3. Enable "Developer mode" (top-right toggle).
4. Click "Load unpacked".
5. Select this folder:  hdfc-interceptor
6. Done! You'll see the extension icon in Chrome's toolbar.

HOW TO USE
──────────
Step 1: Open your generator app (localhost:5173)
Step 2: Fill in your statement details
Step 3: Click "Generate Statement" → "Save PDF"
        ↳ Your PDF downloads AND is silently stored in the extension

Step 4: Open HDFC NetBanking (hdfcbank.com)
Step 5: Click "Download Statement" as usual
        ↳ The extension intercepts it
        ↳ YOUR generated PDF downloads instead (fresh timestamp)
        ↳ HDFC's original PDF is silently discarded

VERIFY IT'S WORKING
───────────────────
Click the extension icon in Chrome's toolbar — the popup shows:
  • Interceptor: Active (green)
  • PDF Stored: Ready (green) — with filename and save time

If it shows "No PDF stored" — go back and click "Save PDF"
in the generator app first.

NOTES
──────
• The stored PDF persists across browser restarts.
• To update the replacement: just click "Save PDF" again in
  the generator. It overwrites the old stored PDF.
• To disable: click the extension icon → "Clear Stored PDF",
  or disable the extension in chrome://extensions.
• Works with any download from hdfcbank.com and subdomains.

FILES IN THIS FOLDER
──────────────────────
  manifest.json  — Extension configuration
  background.js  — Core interception logic
  content.js     — Bridge between generator app & extension
  popup.html     — Extension popup UI
  popup.js       — Popup logic
  README.txt     — This file

===============================================================
