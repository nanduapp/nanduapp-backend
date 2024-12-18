const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const AddressSchema = new Schema({
  name: {
    type: String,
    default: null,
  },
  number: {
    type: Number,
    default: null,
  },
  houseNumber: {
    type: String,
    default: null,
  },
  nearLocation: {
    type: String,
    default: null,
  },
  pincode: {
    type: Number,
    default: null,
  },
  city: {
    type: String,
    default: null,
  },
  state: {
    type: String,
    default: null,
  },
  district: {
    type: String,
    default: null,
  },
  lattitude: {
    type: Number,
    default: null,
  },
  longitude: {
    type: Number,
    default: null,
  },

});

const UserAddressSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  addresses: [AddressSchema],
});

module.exports = mongoose.model("UserAddress", UserAddressSchema);
