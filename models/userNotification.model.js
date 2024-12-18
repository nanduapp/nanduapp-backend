const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const userNotificationSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  title: {
    type: String,
    default: null,
  },
  body: {
    type: String,
    default: null,
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  },
  bullId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bull",
  },
});

module.exports = mongoose.model("UserNotification", userNotificationSchema);