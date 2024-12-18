const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const deliveryBoySchema = new Schema({
  deliveryBoyId: {
    type: Schema.Types.ObjectId,
    ref: "StaffManagement",
  },
});

const area = new mongoose.Schema({
  pincode: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ServiceArea",
  },
  areas: [mongoose.Schema.Types.ObjectId],
});

const branchSchema = new Schema({
  image: String,
  name: { type: String, required: true },
  address: String,
  pincode: String,
  area: String,
  city: String,
  state: String,
  country: String,
  email: { type: String, required: true },
  branchHead: {
    type: Schema.Types.ObjectId,
    ref: "StaffManagement",
  },
  BullSemen: {
    type: Schema.Types.ObjectId,
    ref: "Bull",
  },
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
  // deliveryboy: [deliveryBoySchema],
  deliveryboy: [
    {
      deliveryBoyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "StaffManagement",
      },
    },
  ],
  password: String,
  number: String,
  serviceAreas: [
    {
      pincode: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ServiceArea",
      },
    },
  ],
  totalProducts: [
    {
      bullId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bull",
      },
      quantity: {
        type: Number,
      },
      operation: String,
      created_ts: { type: Date, default: Date.now },
    },
  ],
  status: {
    type: String,
    enum: ["active", "inactive", "coming soon"],
    default: "active",
  },
  created_ts: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Branch", branchSchema);
