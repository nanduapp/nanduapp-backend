const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bannerSchema = new Schema({
  image: {
    type: {},
    default: null,
  },
  bull: {
    type: Schema.Types.ObjectId,

    ref: "Bull",
  },

  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Banner", bannerSchema);
