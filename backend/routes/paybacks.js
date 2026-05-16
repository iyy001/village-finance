const express = require("express");
const Payback = require("../models/Payback");
const { protect } = require("../middleware/auth");

const router = express.Router();

// GET /api/paybacks/:functionId — full audit trail
router.get("/:functionId", protect, async (req, res) => {
  try {
    const paybacks = await Payback
      .find({ functionId: req.params.functionId })
      .sort({ createdAt: -1 });
    res.json(paybacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/paybacks — record a new payback transaction
router.post("/", protect, async (req, res) => {
  try {
    const payback = await Payback.create(req.body);
    res.status(201).json(payback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
