const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const OfferSchema = mongoose.Schema({
  bullId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bull",
  },
  discount: {
    type: Number,
    default: 0,
  },
  PackQuantity: {
    type: Number,
    default: 0,
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Offer", OfferSchema);
