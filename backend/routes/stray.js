const express = require('express');
const router = express.Router();
const StrayReport = require('../models/StrayReport');

// Submit new stray report
router.post('/', async (req, res) => {
  try {
    const report = new StrayReport({
      ...req.body,
      status: 'pending' // Explicitly set status
    });
    await report.save();
    res.status(201).json(report);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all reports (for admin)
router.get('/', async (req, res) => {
  try {
    const reports = await StrayReport.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get pending reports (for admin)
router.get('/pending', async (req, res) => {
  try {
    const reports = await StrayReport.find({ status: 'pending' });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update report status (approve/reject)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const report = await StrayReport.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        adminNotes,
        lastUpdated: Date.now()
      },
      { new: true }
    );
    res.json(report);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;