const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const area = new mongoose.Schema(
  {
    office: {
      type: String,
      default: null,
    },
    taluk: {
      type: String,
      default: null,
    },
    district: {
      type: String,
      default: null,
    },
    division: {
      type: String,
      default: null,
    },
    circle: {
      type: String,
      default: null,
    },
  },
  { timestamps: false }
);

const serviceAreaSchema = new Schema({
  pincode: {
    type: Number,
    default: null,
  },
  // areas: {
  //     type: [area],
  //     default: []
  // },
  // name:{
  //     type: String,
  //     default: null
  // },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("ServiceArea", serviceAreaSchema);
