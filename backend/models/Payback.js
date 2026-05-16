const mongoose = require("mongoose");

/**
 * Payback = one return-payment transaction.
 * This is the AUDIT TRAIL — every payback is stored permanently.
 * Multiple paybacks per donor are supported (partial payments).
 *
 * Key design: we snapshot donorName, donorPlace, ceremonyType at the
 * time of payback so the audit trail is self-contained even if
 * the original donation is edited later.
 */
const paybackSchema = new mongoose.Schema({
  functionId:   { type: mongoose.Schema.Types.ObjectId, ref: "Function", required: true },
  donationId:   { type: mongoose.Schema.Types.ObjectId, ref: "Donation", required: true },
  donorName:    { type: String, required: true },   // snapshot
  donorPlace:   { type: String, required: true },   // snapshot
  ceremonyType: { type: String, required: true },   // snapshot
  amountPaid:   { type: Number, required: true },
  paidDate:     { type: String, required: true },   // "YYYY-MM-DD"
  notes:        { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Payback", paybackSchema);
