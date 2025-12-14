import { updateStatus, parseNegativeKeywords } from '../utils/dom.js';
import { BACKEND_URL } from '../config.js';

const negativeKeywordsInput = document.getElementById('negative-keywords');
const saveButton = document.getElementById('save-settings-btn');
const searchTermInput = document.getElementById('search-term');
const searchButton = document.getElementById('direct-search-btn');
const statusMessage = document.getElementById('status-message');
const searchEngineSelect = document.getElementById('search-engine');

document.addEventListener('DOMContentLoaded', () => {
  negativeKeywordsInput.value = '';
  searchEngineSelect.value = 'google';
});

saveButton.addEventListener('click', async () => {
  saveButton.disabled = true;
  updateStatus(statusMessage, 'Saving...');

  const payload = {
    negativeKeywords: parseNegativeKeywords(negativeKeywordsInput.value),
    searchEngine: searchEngineSelect.value
  };

  try {
    const res = await fetch(`${BACKEND_URL}/api/settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok || data.status !== 'success') throw new Error('Request failed');

    updateStatus(statusMessage, 'Settings saved successfully');
    chrome.storage.sync.set({ searchEngine: searchEngineSelect.value });
  } catch (err) {
    console.error(err);
    updateStatus(statusMessage, 'Failed to save settings', true);
  } finally {
    saveButton.disabled = false;
  }
});

searchButton.addEventListener('click', async () => {
  const query = searchTermInput.value.trim();
  if (!query) return updateStatus(statusMessage, 'Enter search term', true);

  const engine = searchEngineSelect.value;
  const backendSearchUrl = `${BACKEND_URL}/search?q=${encodeURIComponent(query)}&engine=${encodeURIComponent(engine)}`;

  try {
    const response = await fetch(backendSearchUrl, { redirect: 'manual' });
    const redirectUrl = response.url || backendSearchUrl;

    if (chrome.tabs) {
      chrome.tabs.create({ url: redirectUrl });
      window.close();
    } else {
      window.open(redirectUrl, '_blank');
    }
  } catch (err) {
    console.error(err);
    updateStatus(statusMessage, 'Failed to perform search', true);
  }
});
