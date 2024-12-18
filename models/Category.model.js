const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const categorySchema = new Schema({
  image: {
    type: {},
    default: null,
    require: true,
  },
  name: {
    type: String,
    default: null,
    require: true,
  },
  status: {
    type: String,
    enum: ["advertised", "coming soon"],
    detault: "advertised"
  },

  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Category", categorySchema);
