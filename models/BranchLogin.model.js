const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const branchloginschema = new Schema({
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
    type: String,
    default: null,
  },
  password: {
    type: String,
    default: null,
    minlength: 6,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationCode: {
    type: String,
  },
  otpExpiresAt: {
    type: String,
  },
  isSuspended: {
    type: Boolean,
    default: false,
  },
  role: {
    type: String,
    enum: ["admin", "branch", "deliveryboy"],
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("branchlogin", branchloginschema);
