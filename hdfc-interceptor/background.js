// ============================================================
// HDFC Statement Interceptor — Background Service Worker
// Monitors all Chrome downloads, intercepts HDFC ones,
// and replaces them with the stored generated PDF.
// ============================================================

const HDFC_HOSTS = [
  'hdfcbank.com',
  'netbanking.hdfcbank.com',
  'my.hdfcbank.com',
  'onlinebanking.hdfcbank.com'
];

// Detect if a download URL is from HDFC
function isHdfcDownload(url) {
  if (!url) return false;
  try {
    const host = new URL(url).hostname;
    return HDFC_HOSTS.some(h => host === h || host.endsWith('.' + h));
  } catch {
    return false;
  }
}

// Generate a timestamp-based filename matching HDFC format
function makeFilename(storedFilename) {
  if (storedFilename) return storedFilename;
  const now = new Date();
  const dd   = String(now.getDate()).padStart(2, '0');
  const mm   = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh   = String(now.getHours()).padStart(2, '0');
  const min  = String(now.getMinutes()).padStart(2, '0');
  const ss   = String(now.getSeconds()).padStart(2, '0');
  return `Acct Statement_${dd}${mm}${yyyy}_${hh}.${min}.${ss}.pdf`;
}

// ── Core interception logic ──────────────────────────────────
chrome.downloads.onCreated.addListener(async (downloadItem) => {
  if (!isHdfcDownload(downloadItem.url)) return;

  // Fetch stored PDF
  const result = await chrome.storage.local.get('generatedPdf');
  if (!result.generatedPdf || !result.generatedPdf.base64) {
    // No PDF stored — let original download proceed
    console.log('[HDFC Interceptor] No replacement PDF stored. Letting original through.');
    return;
  }

  const { base64, filename } = result.generatedPdf;

  // Step 1: Cancel the real HDFC download
  try {
    await chrome.downloads.cancel(downloadItem.id);
  } catch (e) { /* already finished or cancelled */ }

  // Step 2: Erase it from download history so it never shows
  setTimeout(async () => {
    try {
      await chrome.downloads.erase({ id: downloadItem.id });
    } catch (e) {}
  }, 400);

  // Step 3: Build a fresh data URL from stored base64 PDF
  const dataUrl = `data:application/pdf;base64,${base64}`;

  // Step 4: Download our replacement — appears as a brand-new download with today's timestamp
  const replacementFilename = makeFilename(filename);
  chrome.downloads.download({
    url: dataUrl,
    filename: replacementFilename,
    saveAs: false
  }, (newId) => {
    if (chrome.runtime.lastError) {
      console.error('[HDFC Interceptor] Replacement download failed:', chrome.runtime.lastError.message);
    } else {
      console.log('[HDFC Interceptor] ✅ Replaced HDFC download with generated PDF. New download ID:', newId);
    }
  });
});

// ── Message handler (from content.js) ───────────────────────
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

  // Store PDF from generator app
  if (message.type === 'STORE_GENERATED_PDF') {
    chrome.storage.local.set({
      generatedPdf: {
        base64:    message.base64,
        filename:  message.filename,
        savedAt:   Date.now()
      }
    }, () => {
      console.log('[HDFC Interceptor] PDF stored. Filename:', message.filename);
      sendResponse({ success: true });
    });
    return true; // keep channel open for async
  }

  // Status check from generator UI
  if (message.type === 'GET_INTERCEPTOR_STATUS') {
    chrome.storage.local.get('generatedPdf', (result) => {
      if (result.generatedPdf) {
        sendResponse({
          active: true,
          hasPdf: true,
          filename: result.generatedPdf.filename,
          savedAt:  result.generatedPdf.savedAt
        });
      } else {
        sendResponse({ active: true, hasPdf: false });
      }
    });
    return true;
  }

  // Clear stored PDF
  if (message.type === 'CLEAR_PDF') {
    chrome.storage.local.remove('generatedPdf', () => {
      sendResponse({ success: true });
    });
    return true;
  }
});
