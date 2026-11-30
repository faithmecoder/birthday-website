const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  name: { type: String, default: 'Guest' },
  archetype: { type: String, required: true },
  rankings: [
    {
      id: String,
      name: String,
      wins: Number
    }
  ],
  top3Blueprints: [
    {
      category: String,
      specs: [
        {
          q: String,
          a: String
        }
      ]
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', SessionSchema);
