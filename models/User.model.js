const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const billingAddressSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            default: null,
        },
        email: {
            type: String,
            default: null,
        },
        phone: {
            type: String,
            default: null,
        },
        streetAddress: {
            type: String,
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
        landmark: {
            type: String,
            default: null,
        },
        zipCode: {
            type: String,
            default: null,
        },
    },
    { timestamps: false }
);

const shippingAddressSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            default: null,
        },
        email: {
            type: String,
            default: null,
        },
        phone: {
            type: String,
            default: null,
        },
        streetAddress: {
            type: String,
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
        landmark: {
            type: String,
            default: null,
        },
        zipCode: {
            type: String,
            default: null,
        },
    },
    { timestamps: false }
);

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
const userSchema = new Schema({
    profilepic: {
        type: String,
        default: null,
        require: false
    },
    name: {
        type: String,
        default: null,
        require: true
    },
    // username: {
    //     type: String,
    //     default: null,
    //     require: true
    // },
    email: {
        type: String,
        default: null,
        require: true,
        unique: true
    },
    number: {
        type: String,
        default: null,
        require: true
    },
    // country: {
    //     type: String,
    //     default: false,
    // },
    // state: {
    //     type: String,
    //     default: false,
    // },
    // city: {
    //     type: String,
    //     default: false,
    // },
    // pincode: {
    //     type: String,
    //     default: false,
    // },
    language: {
        type: String,
        enum: ["hi", "en"],
    },
    // billingAddress: {
    //     type: [billingAddressSchema],
    //     default: undefined
    // },
    // shippingAddress: {
    //     type: [shippingAddressSchema],
    //     default: undefined
    // },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationCode: {
        type: String
    },
    status: {
        type: String,
        enum: ["active", "deactive"],
        default: "active"
    },
    otpExpiresAt: {
        type: String
    },
    fcmToken:{
        type: String,
        default: null
    },
    notifications: [userNotificationSchema],
    created_ts: {
        type: Date,
        default: Date.now,
    },
})

module.exports = mongoose.model("User", userSchema)