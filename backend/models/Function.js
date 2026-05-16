const mongoose = require("mongoose");

/**
 * Function = one ceremony event hosted by an owner.
 * All donations and paybacks are linked to a Function document.
 */
const functionSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  ownerName:    { type: String, required: true },
  ceremonyType: {
    type: String,
    enum: ["Marriage", "Puberty Ceremony", "Piercing Ceremony",
           "Birthday", "Housewarming", "Other"],
    required: true,
  },
  place:        { type: String, required: true },
  taluk:        { type: String, default: "" },
  district:     { type: String, default: "" },
  heldDate:     { type: String, required: true },   // "YYYY-MM-DD"
  bonusAmount:  { type: Number, default: 500 },      // traditional return bonus
}, { timestamps: true });

module.exports = mongoose.model("Function", functionSchema);
