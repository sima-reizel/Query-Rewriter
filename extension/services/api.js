import { BACKEND_URL } from '../config.js';

export const saveSettings = async (payload) => {
  const res = await fetch(`${BACKEND_URL}/api/settings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error('Failed to save settings');
  }

  return res.json();
};

export const buildSearchUrl = (query, engine) => {
  return `${BACKEND_URL}/search?q=${encodeURIComponent(query)}&engine=${encodeURIComponent(engine)}`;
};
