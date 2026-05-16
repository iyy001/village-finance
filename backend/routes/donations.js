const express  = require("express");
const Donation = require("../models/Donation");
const Payback  = require("../models/Payback");
const { protect } = require("../middleware/auth");

const router = express.Router();

// GET /api/donations/:functionId
// Returns donations enriched with totalPaidBack for each donor
router.get("/:functionId", protect, async (req, res) => {
  try {
    const donations = await Donation.find({ functionId: req.params.functionId });

    const enriched = await Promise.all(
      donations.map(async (d) => {
        const paybacks = await Payback.find({ donationId: d._id });
        const totalPaidBack = paybacks.reduce((sum, p) => sum + p.amountPaid, 0);
        return { ...d.toObject(), totalPaidBack };
      })
    );

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/donations
router.post("/", protect, async (req, res) => {
  try {
    const donation = await Donation.create(req.body);
    res.status(201).json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/donations/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!donation) return res.status(404).json({ message: "Not found" });
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/donations/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
