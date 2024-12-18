const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  products: [
    {
      bullId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bull",
        required: true,
      },
      offer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Offer",
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ],
  // quantity: {
  //     type: Number,
  //     default: 0
  // },
  // cost: {
  //     type: Number,
  //     default: 0
  // },
  branch: {
    type: Schema.Types.ObjectId,
    ref: "Branch",
  },

  deliveryboy: {
    type: Schema.Types.ObjectId,
    ref: "StaffManagement",
  },

  paymentMode: {
    type: String,
    enum: ["cod", "online"],
    default: "cod",
  },
  orderRejectionreason: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ["pending", "active", "completed", "cancelled", "rejected", "returned"],
    default: "pending",
  },
  isAdminAccept: {
    type: Boolean,
    default: false,
  },
  isDeliveryBoyAccepted: {
    type: Boolean,
    default: false,
  },
  deliveredStatus: {
    type: String,
    enum: ["confirmed", "assigned to branch", "assigned to delivery boy", "out for delivery", "delivered"],

    default: "confirmed",
  },

  isAdminReject: {
    type: Boolean,
    default: false,
  },
  actualDeliveredDate: {
    type: Date,
    default: null,
  },
  isBranchAccept: {
    type: Boolean,
    default: false,
  },
  
  assignedToBranchDate:{
    type: Date,
    default:null
  },
  assignedToDeliveryboyDate:{
    type: Date,
    default:null
  },

  isBranchReject: {
    type: Boolean,
    default: false,
  },
  response: {
    type: String,
    default: null,
  },
  responseBy: {
    type: String,
    default: null,
  },
  productQuantity: {
    type: Number,
    default: 0,
  },
  orderId: {
    type: String,
    default: null,
  },
  orderDate: {
    type: Date,
    default: Date.now,
  },
  deliveryDate: {
    type: Date,
    default: null,
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },
  address: {
    type: Schema.Types.ObjectId,
    ref: "UserAddress.addresses",
  },
  totalAmount: {
    type: Number,
    default: 0,
  },
  discountAmount: {
    type: Number,
    default: 0,
  },
  orderRejectedbyUser: {
    type: Boolean,
    default: false,
  },
  userOrderRejectionReason: {
    type: String,
    enum: ["Expected lower delivery time.", "Placed order by mistake", "Item rate seems high / Price higher then others.", "Selected wrong address.", "Selected wrong payment mode.", "No free home delivery in my area.", "other"],
    default: "other",
  },
  walletPoints: {
    type: Number,
    default: 0,
  },
  actualAmountPaid: {
    type: Number,
    default: 0,
  },
  couponDiscountAmount: {
    type: Number,
    default: 0,
  },
  razorpay_payment_id: {
    type: String,
    default: null,
  },
  razorpay_order_id: {
    type: String,
    default: null,
  },
  razorpay_signature: {
    type: String,
    default: null,
  },
});

module.exports = mongoose.model("Order", orderSchema);
