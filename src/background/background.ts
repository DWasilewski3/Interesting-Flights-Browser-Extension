chrome.runtime.onInstalled.addListener(() => {
  console.log('[Interesting Flights] Extension installed');
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_STATUS') {
    sendResponse({ active: true, version: chrome.runtime.getManifest().version });
  }
  return true;
});
