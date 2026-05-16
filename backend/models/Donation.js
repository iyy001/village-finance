const mongoose = require("mongoose");

/**
 * Donation = one person's contribution at a ceremony.
 * Stores place hierarchy (village → taluk → district) for smart search.
 */
const donationSchema = new mongoose.Schema({
  functionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Function",
    required: true,
  },
  donorName:  { type: String, required: true },   // e.g. "S. Arumugam"
  donorPlace: { type: String, required: true },   // e.g. "Kurinjipadi"
  taluk:      { type: String, default: "" },      // e.g. "Kurinjipadi Taluk"
  district:   { type: String, default: "" },      // e.g. "Cuddalore"
  amount:     { type: Number, required: true },   // e.g. 3000
  notes:      { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);
