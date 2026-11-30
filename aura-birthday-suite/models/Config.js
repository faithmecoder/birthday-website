const mongoose = require('mongoose');

const ConfigSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'birthday_unlock' },
  unlockAt: { type: String, default: '2026-11-30T09:00:00+03:00' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Config', ConfigSchema);
