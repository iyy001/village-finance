const express  = require("express");
const Function = require("../models/Function");
const { protect } = require("../middleware/auth");

const router = express.Router();

// GET /api/functions — all ceremonies for logged-in owner
router.get("/", protect, async (req, res) => {
  try {
    const fns = await Function
      .find({ owner: req.user._id })
      .sort({ createdAt: -1 });
    res.json(fns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/functions
router.post("/", protect, async (req, res) => {
  try {
    const fn = await Function.create({ owner: req.user._id, ...req.body });
    res.status(201).json(fn);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/functions/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const fn = await Function.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body, { new: true }
    );
    if (!fn) return res.status(404).json({ message: "Not found" });
    res.json(fn);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/functions/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    await Function.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
