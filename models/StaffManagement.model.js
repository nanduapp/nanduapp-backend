const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const staffManagementSchema = new Schema({
  image: {
    type: {},
    default: null,
  },
  name: {
    type: String,
    default: null,
  },
  number: {
    type: Number,
    default: null,
  },
  email: {
    type: String,
    default: null,
  },
  role: {
    type: String,
    enum: ["branch head", "delivery boy"],
    default: null,
  },
  branch: {
    type: Schema.Types.ObjectId,
    ref: "Branch",
  },
  startDate: {
    type: Date,
    default: null,
  },
  status: {
    type: String,
    enum: ["active", "deactive"],
    default: "active",
  },
  serviceAreas: [
    {
      // pincode: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceArea",
      // },
    },
  ],
  password: {
    type: String,
    default: null,
  },
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("StaffManagement", staffManagementSchema);
