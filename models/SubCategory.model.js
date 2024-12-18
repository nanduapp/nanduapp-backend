const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const subCategorySchema = new Schema({
  mainCategory: {
    type: Schema.Types.ObjectId,
    ref: "MainCategory",
    required: true,
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },

  image: {
    type: {},
    default: null,
    require: true,
  },
  name: {
    type: String,
    require: true,
    default: null,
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

module.exports = mongoose.model("SubCategory", subCategorySchema);
