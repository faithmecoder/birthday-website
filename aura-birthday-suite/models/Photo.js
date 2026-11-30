const mongoose = require('mongoose');

const PhotoSchema = new mongoose.Schema({
  dataUrl: { type: String, required: true },
  caption: { type: String, default: '' },
  year: { type: String, default: '' },
  sortOrder: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Photo', PhotoSchema);