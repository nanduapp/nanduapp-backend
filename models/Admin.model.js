const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const adminSchema = new Schema({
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
  role: {
    type: String,
    enum: ["admin"],
    default: "admin",
  },
  password: {
    type: String,
    default: null,
    minlength: 6,
  },
  newPassword: {
    type: String,
    default: null,
    minlength: 6,
  },
  confirmPassword: {
    type: String,
    default: null,
    minlength: 6,
  },
  // isVerified: {
  //   type: Boolean,
  //   default: true,
  // },
  verificationCode: {
    type: String,
  },
  otpExpiresAt: {
    type: String,
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
});



module.exports = mongoose.model("admin", adminSchema);
