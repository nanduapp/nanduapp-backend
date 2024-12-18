const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const branchHeadSchema = new Schema({
  profilepic: {
    type: String,
    default: null,
  },
  name: {
    type: String,
    default: null,
  },
  email: {
    type: String,
    default: null,
  },
  number: {
    type: Number,
    default: 0,
  },
  address: {
    type: String,
    default: null,
  },
  dateofjoining: {
    type: Date,
    default: null,
  },
  branch: {
    type: Schema.Types.ObjectId,
    ref: "Branch",
  },
  status: {
    type: String,
    enum: ["appointed", "not appointed"],
    default: "not appointed",
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("BranchHead", branchHeadSchema);
