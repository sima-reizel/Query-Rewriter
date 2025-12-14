import searchEngines from '../config/searchEngines.js';
import { getUserSettings } from './settings.controller.js';

export const search = (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.status(400).json({ message: 'Missing query parameter' });

    const { negativeKeywords = [] } = getUserSettings();
    const engine = req.query.engine || getUserSettings().searchEngine || 'google';

    const filteredWords = query
      .toLowerCase()
      .split(/\s+/)
      .filter(word => !negativeKeywords.includes(word));

    if (!filteredWords.length) {
      return res.status(400).json({ message: 'Query fully filtered' });
    }

    const engineUrl = searchEngines[engine] || searchEngines.google;
    const redirectUrl = engineUrl + encodeURIComponent(filteredWords.join(' '));

    res.redirect(302, redirectUrl);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

