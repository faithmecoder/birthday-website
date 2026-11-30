require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const Session = require('./models/Session');
const Config = require('./models/Config');
const Photo = require('./models/Photo');

const app = express();
const PORT = process.env.PORT || 3000;
const DEFAULT_UNLOCK = '2026-11-30T09:00:00+03:00';

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* ==================== CACHED MONGODB CONNECTION ==================== */
let cached = global._mongoose;
if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing in environment variables.');
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI, {
      bufferCommands: false
    }).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

// Ensure DB is connected before any /api request runs
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

/* ==================== AURA SESSIONS API ==================== */
app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await Session.find().sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/sessions', async (req, res) => {
  try {
    const { name, archetype, rankings, top3Blueprints } = req.body;
    const saved = await Session.create({ name, archetype, rankings, top3Blueprints });
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/sessions/:id', async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ==================== UNLOCK TIMER CONFIG API ==================== */
app.get('/api/config', async (req, res) => {
  try {
    let cfg = await Config.findOne({ key: 'birthday_unlock' });
    if (!cfg) {
      cfg = await Config.create({ key: 'birthday_unlock', unlockAt: DEFAULT_UNLOCK });
    }
    res.json({ unlockAt: cfg.unlockAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/config', async (req, res) => {
  try {
    const { unlockAt } = req.body;
    if (!unlockAt) return res.status(400).json({ error: 'unlockAt is required' });
    const cfg = await Config.findOneAndUpdate(
      { key: 'birthday_unlock' },
      { unlockAt, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    res.json({ unlockAt: cfg.unlockAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ==================== BIRTHDAY PHOTOS API ==================== */
app.get('/api/photos', async (req, res) => {
  try {
    const photos = await Photo.find().sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/photos', async (req, res) => {
  try {
    const { dataUrl, caption, year } = req.body;
    if (!dataUrl) return res.status(400).json({ error: 'dataUrl is required' });
    const photo = await Photo.create({ dataUrl, caption, year });
    res.status(201).json(photo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/photos/:id', async (req, res) => {
  try {
    await Photo.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Local fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Listen only when running locally (Vercel handles invocation via api/index.js)
if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`AURA // Birthday Suite running at http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = app;