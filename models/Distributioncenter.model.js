const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const DistributionCenterSchema = new Schema({
  bull: {
    type: Schema.Types.ObjectId,
    ref: "Bull",
  },
  branch: {
    type: Schema.Types.ObjectId,
    ref: "Branch",
  },
  quantity: {
    type: Number,
    default: null,
  },
  operation: String,
  created_ts: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("DistributionCenter", DistributionCenterSchema);
