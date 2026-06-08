// ============================================================
// content.js — Runs on localhost (the generator app)
// Bridges window.postMessage from the web app to the
// Chrome extension background service worker.
// ============================================================

// Listen for messages FROM the generator web app
window.addEventListener('message', (event) => {
  if (event.source !== window) return;
  const data = event.data;

  // Only handle messages tagged for the interceptor
  if (!data || !data.__hdfcInterceptor) return;
  // Ignore response messages (prevent loopback)
  if (data.__hdfcInterceptorResponse) return;

  // Forward to background service worker
  chrome.runtime.sendMessage(
    { type: data.type, base64: data.base64, filename: data.filename },
    (response) => {
      if (chrome.runtime.lastError) return; // Extension context gone
      // Relay response back to the web app
      window.postMessage(
        { __hdfcInterceptorResponse: true, ...(response || {}) },
        '*'
      );
    }
  );
});

// On page load: check status and notify the web app
chrome.runtime.sendMessage({ type: 'GET_INTERCEPTOR_STATUS' }, (response) => {
  if (chrome.runtime.lastError) return;
  window.postMessage(
    { __hdfcInterceptorResponse: true, ...(response || {}) },
    '*'
  );
});
