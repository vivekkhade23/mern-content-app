const express = require('express');
const router = express.Router();
const Content = require('../models/content'); 

router.get('/', async (req, res) => {
  try {
    const contents = await Content.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, data: contents });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, type, tone, language, prompt, result } = req.body;

    if (!title || !type || !prompt || !result) {
      return res.status(400).json({
        success: false,
        message: 'title, type, prompt, and result are required'
      });
    }

    const content = new Content({
      title,
      type,
      tone: tone || 'Friendly',
      language: language || 'English',
      prompt,
      result
    });

    const saved = await content.save();
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
