/* ==================== BIRTHDAY PHOTOS API ==================== */
app.get('/api/photos', async (req, res) => {
  try {
    const photos = await Photo.find().sort({ sortOrder: 1, createdAt: 1 });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/photos', async (req, res) => {
  try {
    const { dataUrl, caption, year } = req.body;
    if (!dataUrl) return res.status(400).json({ error: 'dataUrl is required' });
    const count = await Photo.countDocuments();
    const photo = await Photo.create({ dataUrl, caption, year, sortOrder: count });
    res.status(201).json(photo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/photos/reorder', async (req, res) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ error: 'orderedIds array is required' });
    }
    await Promise.all(
      orderedIds.map((id, index) => Photo.findByIdAndUpdate(id, { sortOrder: index }))
    );
    res.json({ reordered: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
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