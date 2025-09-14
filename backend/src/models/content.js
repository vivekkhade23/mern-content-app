// src/models/Content.js
const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['Blog Post', 'Instagram Caption', 'Email', 'Product Description'], 
    required: true 
  },
  title: { type: String, required: true, maxlength: 60 },
  tone: { type: String, default: 'Friendly' },
  language: { type: String, default: 'English' },
  prompt: { type: String, required: true },
  result: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', ContentSchema);
