let userSettings = {
  negativeKeywords: [],
  searchEngine: 'google'
};

export const getSettings = (req, res) => {
  res.status(200).json(userSettings);
};

export const updateSettings = (req, res) => {
  try {
    const { negativeKeywords = [], searchEngine = 'google' } = req.body;

    userSettings = {
      negativeKeywords,
      searchEngine
    };

    res.status(200).json({ status: 'success' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save settings' });
  }
};

export const getUserSettings = () => userSettings;

