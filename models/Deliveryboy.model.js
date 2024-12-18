const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const devliveryboySchema = new Schema({
  profilepic: {
    type: String,
    default: null,
    require: false,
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
    default: null,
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
  // isVerified: {
  //   type: Boolean,
  //   default: false,
  // },
  status: {
    type: String,
    enum: ["not appointed", "appointed"],
    default: "not appointed",
  },
});
module.exports = mongoose.model("Deliveryboy", devliveryboySchema);
