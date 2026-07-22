const Url = require('../models/Url');

exports.shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) return res.status(400).json({ error: 'originalUrl is required' });
    const shortCode = Math.random().toString(36).substring(2, 8);
    const newUrl = new Url({ originalUrl, shortCode });
    await newUrl.save();
    res.status(201).json(newUrl);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

