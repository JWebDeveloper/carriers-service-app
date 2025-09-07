const express = require('express');
const router = express.Router();
const Carrier = require('../Models/carrier.model');

// Get all carriers
router.get('/', async (req, res) => {
  try {
    const carriers = await Carrier.find();
    res.json(carriers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Search carriers by CARRIER name (optional)
router.get('/search/:name', async (req, res) => {
  try {
    const carriers = await Carrier.find({ CARRIER: new RegExp(req.params.name, 'i') });
    res.json(carriers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
