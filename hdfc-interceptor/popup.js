// popup.js — drives the extension popup UI

chrome.runtime.sendMessage({ __hdfcInterceptor: true, type: 'GET_INTERCEPTOR_STATUS' }, (response) => {
  const pdfStatus  = document.getElementById('pdf-status');
  const pdfInfo    = document.getElementById('pdf-info');
  const savedAt    = document.getElementById('saved-at');
  const filename   = document.getElementById('filename');
  const clearBtn   = document.getElementById('clear-btn');

  if (response && response.hasPdf) {
    pdfStatus.textContent = '● Ready';
    pdfStatus.className   = 'value green';
    pdfInfo.style.display = 'block';
    clearBtn.style.display = 'block';

    const d = new Date(response.savedAt);
    savedAt.textContent = d.toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
    filename.textContent = response.filename || '';
  } else {
    pdfStatus.textContent = '○ No PDF stored';
    pdfStatus.className   = 'value amber';
  }
});

document.getElementById('clear-btn').addEventListener('click', () => {
  chrome.runtime.sendMessage({ __hdfcInterceptor: true, type: 'CLEAR_PDF' }, () => {
    window.location.reload();
  });
});
