const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const mainCategorySchema = new Schema({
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
  isPopular: {
    type: Boolean,
    default: false,
  },
  slug: {
    type: String,
    require: true,
    default: null,
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("MainCategory", mainCategorySchema);
