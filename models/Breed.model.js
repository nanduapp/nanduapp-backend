const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const BreedSchema = new Schema({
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
  popular: {
    type: Boolean,
    
    default: false,
  },

  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Breed", BreedSchema);
