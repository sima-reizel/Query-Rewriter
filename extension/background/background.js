import { BACKEND_URL } from '../config.js';

chrome.webRequest.onBeforeRequest.addListener(
  async function (details) {
    try {
      const url = new URL(details.url);
      const query = url.searchParams.get('q');
      if (!query) return;

      const result = await chrome.storage.sync.get('searchEngine');
      const engine = result.searchEngine || 'google';

      const redirectUrl = `${BACKEND_URL}/search?q=${encodeURIComponent(query)}&engine=${encodeURIComponent(engine)}`;

      return { redirectUrl };
    } catch (err) {
      console.error('Error intercepting search request:', err);
    }
  },
  { urls: [
      '*://www.google.com/*',
      '*://www.bing.com/*',
      '*://duckduckgo.com/*'
    ] },
  ['blocking']
);

chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});
