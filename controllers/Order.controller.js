const Order = require("../models/Orders.model");
const OrderManagement = require("../models/OrderManagment.model");
const Branch = require("../models/Branch.model");
const Razorpay = require("razorpay");
const { validationResult } = require("express-validator");
const shortid = require("shortid");
const crypto = require("crypto");
const AddTocart = require("../models/AddTocart.model");
const mongoose = require("mongoose");
const UserAddresses = require("../models/UserAddresses.model");
const StaffManagement = require("../models/StaffManagement.model");
const { sendNotification } = require("../firebase/notification");
const User = require("../models/User.model");
// const Vonage = require('@vonage/server-sdk')
// require("dotenv").config();
// const vonage = new Vonage({
//   apiKey: "10162f38",
//   apiSecret: "Apb1cPYUDnPymp7E",
// });

// exports.createOrder = async (req, res) => {
//   try {
//     const { products, user, status, isAdminAccept,address, isBranchAccept, orderDate, deliveryDate, paymentMode } = req.body;
//     // console.log(req.userData.userid,"userData")
//     const userId = req.userData.userid._id;
//     console.log(userId, "userId");
//     console.log("body", req.body);
//     // console.log("userId", userId)
//     if (!userId) {
//       return res.status(204).json({
//         errorcode: 2,
//         status: false,
//         message: "User Not Found",
//         data: null,
//       });
//     }

//     let newOrder = new Order({
//       user: userId,
//       products,
//       status,
//       isAdminAccept,
//       isBranchAccept,
//       orderDate,
//       deliveryDate,
//       paymentMode,
//       address,
//     });
//     newOrder = await newOrder.save();

//     console.log("newOrder", newOrder);
//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: " new Order placed successfully",
//       data: newOrder,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error,
//     });
//   }
// };

var instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});

// exports.createOrder = async (req, res) => {
//   try {
//     // Validate the request
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       const errs = errors.errors.map((err) => err.msg);
//       return res.status(200).json({ errorcode: 1, status: false, msg: errs, data: null });
//     }

//     // Extract data from the request body
//     const { products, status, address, paymentMode,deliveredStatus, paymentDetails, totalAmount, productQuantity, discountAmount, walletPoints, actualAmountPaid, couponDiscountAmount } = req.body;

//     // Validate user ID
//     const userId = req.userData.userid._id;
//     if (!userId) {
//       return res.status(204).json({
//         errorcode: 2,
//         status: false,
//         message: "User Not Found",
//         data: null,
//       });
//     }

//     // Variables to store Razorpay payment details
//     let razorpay_order_id = null;
//     let razorpay_payment_id = null;
//     let razorpay_signature = null;

//     // Handle online payment
//     if (paymentMode === "online") {
//       const options = {
//         amount: actualAmountPaid * 100,
//         currency: "INR",
//         receipt: `receipt_order_${Date.now()}`,
//       };

//       const razorpayOrder = await instance.orders.create(options);
//       razorpay_order_id = razorpayOrder.id;

//       // Here you should receive payment details from the client side
//       if (!paymentDetails || !paymentDetails.razorpay_payment_id || !paymentDetails.razorpay_signature) {
//         return res.status(400).json({
//           errorcode: 3,
//           status: false,
//           message: "Payment details are missing",
//           data: null,
//         });
//       }

//       razorpay_payment_id = paymentDetails.razorpay_payment_id;
//       razorpay_signature = paymentDetails.razorpay_signature;

//       const generated_signature = crypto.createHmac("sha256", process.env.RAZORPAY_API_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");

//       if (generated_signature !== razorpay_signature) {
//         return res.status(400).json({
//           errorcode: 4,
//           status: false,
//           message: "Invalid payment signature",
//           data: null,
//         });
//       }
//     } else if (paymentMode !== "cod") {
//       return res.status(400).json({
//         errorcode: 5,
//         status: false,
//         message: "Invalid payment mode",
//         data: null,
//       });
//     }

//     const randomString = crypto.randomBytes(3).toString("hex").toUpperCase().substr(0, 5);

//     // Create the order in the database
//     let newOrder = new Order({
//       user: userId,
//       products,
//       status,
//       paymentMode,
//       address,
//       productQuantity,
//       totalAmount,
//       discountAmount,
//       walletPoints,
//       deliveredStatus,
//       actualAmountPaid,
//       couponDiscountAmount,

//       razorpay_order_id,
//       razorpay_payment_id,
//       // razorpay_signature,
//     });

//     // Set the delivery date to 7 days after the order date
//     const deliveryDate = new Date();
//     deliveryDate.setDate(deliveryDate.getDate() + 7);
//     newOrder.deliveryDate = deliveryDate;

//     newOrder = await newOrder.save();
//     const orderId = `${randomString}-${newOrder._id.toString().slice(-5)}`;
//     newOrder.orderId = orderId;
//     newOrder = await newOrder.save();

//     // Clear the cart
//     await AddTocart.deleteMany({ user: userId });

//     console.log("All data deleted from AddToCart collection");
//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: "New order placed successfully",
//       data: newOrder,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(500).json({
//       errorcode: 6,
//       status: false,
//       message: "Internal server error",
//       data: error,
//     });
//   }
// };

exports.createOrder = async (req, res) => {
  try {
    // Validate the request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errs = errors.errors.map((err) => err.msg);
      return res.status(200).json({ errorcode: 1, status: false, msg: errs, data: null });
    }

    // Extract data from the request body
    const { products, status, address, paymentMode, deliveredStatus, paymentDetails, totalAmount, productQuantity, discountAmount, walletPoints, actualAmountPaid, couponDiscountAmount } = req.body;

    // Validate user ID
    const userId = req.userData.userid._id;
    if (!userId) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "User Not Found",
        data: null,
      });
    }

    // Variables to store Razorpay payment details
    let razorpay_order_id = null;
    let razorpay_payment_id = null;

    // Handle online payment
    if (paymentMode === "online") {
      const options = {
        amount: actualAmountPaid * 100, // Amount is in paise, so multiply by 100
        currency: "INR",
        receipt: `receipt_order_${Date.now()}`,
      };

      try {
        const razorpayOrder = await instance.orders.create(options);
        razorpay_order_id = razorpayOrder.id;
        console.log("Razorpay order created:", razorpayOrder);

        // Here you should receive payment details from the client side
        if (!paymentDetails || !paymentDetails.razorpay_payment_id) {
          return res.status(400).json({
            errorcode: 3,
            status: false,
            message: "Payment details are missing",
            data: null,
          });
        }

        razorpay_payment_id = paymentDetails.razorpay_payment_id;
      } catch (error) {
        console.error("Error creating Razorpay order:", error);
        return res.status(500).json({
          errorcode: 6,
          status: false,
          message: "Error creating Razorpay order",
          data: error.message,
        });
      }
    } else if (paymentMode !== "cod") {
      return res.status(400).json({
        errorcode: 5,
        status: false,
        message: "Invalid payment mode",
        data: null,
      });
    }

    const randomString = crypto.randomBytes(3).toString("hex").toUpperCase().substr(0, 5);

    // Create the order in the database
    let newOrder = new Order({
      user: userId,
      products,
      status,
      paymentMode,
      address,
      productQuantity,
      totalAmount,
      discountAmount,
      walletPoints,
      deliveredStatus,
      actualAmountPaid,
      couponDiscountAmount,
      razorpay_order_id,
      razorpay_payment_id,
    });

    // Set the delivery date to 7 days after the order date
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 7);
    newOrder.deliveryDate = deliveryDate;

    newOrder = await newOrder.save();
    const orderId = `${randomString}-${newOrder._id.toString().slice(-5)}`;
    newOrder.orderId = orderId;
    newOrder = await newOrder.save();
    const user = await User.findById(userId);
    if (user && user.fcmToken) {
      const title = "Order Placed Successfully";
      const body = `Your order ${orderId} has been placed successfully.`;
      console.log("Sending notification to user:", user.fcmToken);
      await sendNotification(user.fcmToken, title, body, newOrder._id);

      const notification = {
        title: "Order Placed Successfully",
        body: `Your order ${orderId} has been placed successfully.`,
        orderId: newOrder._id,
      };
      console.log("Updating user notifications:", notification);
      await User.findByIdAndUpdate(userId, { $push: { notifications: notification } });
    }else {
      console.log("User not found or fcmToken not available");
    }
    // Clear the cart
    await AddTocart.deleteMany({ user: userId });

    console.log("All data deleted from AddToCart collection");
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "New order placed successfully",
      data: newOrder,
    });
  } catch (error) {
    console.log("Internal server error:", error.message);
    return res.status(500).json({
      errorcode: 6,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};
exports.acceptRejectOrder = async (req, res) => {
  try {
    const { orderId, action } = req.body;

    if (!orderId || !action) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "Please Provide all the Details",
        data: null,
      });
    }

    const order = await Order.findById({ _id: orderId });

    if (!order) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Order Id Not Found",
        data: null,
      });
    }

    if (action === "accept") {
      order.isAdminAccept = true;
      order.status = "active";
      order.deliveredStatus = "assigned to branch";
    } else if (action === "rejected") {
      order.isAdminReject = true;
      order.status = "rejected";
    } else {
      return res.status(400).json({ error: "Invalid action. Must be 'accept' or 'cancel'" });
    }

    await order.save();

    res.json({ message: `Order ${action}ed successfully`, order });
  } catch (error) {
    console.error(`Error ${action}ing order:`, error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    // Fetch orders with user and product population
    let orderList = await Order.find({})
      .populate({
        path: "products.bullId",
        model: "Bull",
        select: " price image description number name price  deliveryTime",
      })
      .populate({
        path: "products.offer",
        model: "Offer",
        select: "discount PackQuantity",
      })
      .populate({
        path: "user",
        model: "User",
        select: "name email number",
      })
      .populate({
        path: "branch",
        model: "Branch",
        select: "name",
      })
      .sort({ created_ts: -1 });

    // Populate address field manually
    const populatedOrders = await Promise.all(
      orderList.map(async (order) => {
        // Find the specific address for the order
        const userAddress = await UserAddresses.findOne({ "addresses._id": order.address }, { "addresses.$": 1 }).exec();

        // Check if the address exists
        const address = userAddress ? userAddress.addresses.id(order.address) : null;

        return {
          ...order.toObject(),
          address: address ? address.toObject() : null,
        };
      })
    );

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all orders successfully",
      data: populatedOrders,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

// exports.getAllOrders = async (req, res) => {
//   try {
//     // Fetch orders with user and product population
//     let orderList = await Order.find({})
//       .populate({
//         path: "user",
//         model: "User",
//         select: "name email number",
//       })
//       .sort({ created_ts: -1 });
//         console.log(orderList.map(order => order.products),"products");
//       for (let order of orderList) {
//         // console.log("Order:", order);

//         if (order.products instanceof mongoose.Types.ObjectId) {
//           console.log("Order Product ObjectId:", order.products);

//           const populatedProduct = await AddTocart.findById(order.products)
//             .populate({
//               path: "bullId",
//               model: "Bull",
//               select: "name price",
//             })
//             .exec();

//           console.log("Populated Product:", populatedProduct);

//           if (populatedProduct) {
//             order.products = populatedProduct;
//           }
//         }
//       }
//       // Step 6: Log orderList after population
//       // console.log("Order List After Population:", orderList)

//       //  console.log(orderList.map(order => order.products),"products");

//     const populatedOrders = await Promise.all(
//       orderList.map(async (order) => {
//         const userAddress = await UserAddresses.findOne({ "addresses._id": order.address }, { "addresses.$": 1 }).exec();
//         const address = userAddress ? userAddress.addresses.id(order.address) : null;

//         return {
//           ...order.toObject(),
//           address: address ? address.toObject() : null,
//         };
//       })
//     );

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "Get all orders successfully",
//       data: populatedOrders,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error,
//     });
//   }
// };

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    let order = await Order.findById(id)
      .populate({
        path: "products.bullId",
        model: "Bull",
        select: " price image description number name price  deliveryTime",
      })
      .populate({
        path: "products.offer",
        model: "Offer",
        select: "discount PackQuantity",
      })
      .populate({
        path: "user",
        model: "User",
        select: "name email number",
      })
      .populate({
        path: "branch",
        model: "Branch",
        select: "name",
      })
      .populate({
        path: "deliveryboy",
        model: "StaffManagement",
        select: "name number ",
      })
      .sort({ created_ts: -1 });

    if (!order) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Order not found",
      });
    }

    const userAddress = await UserAddresses.findOne({ "addresses._id": order.address }, { "addresses.$": 1 });

    if (!userAddress || !userAddress.addresses.length) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "order not found",
      });
    }

    const address = userAddress.addresses[0];

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get order successfully",
      data: {
        ...order.toObject(),
        address,
      },
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};
exports.getOrderByBranchId = async (req, res) => {
  try {
    const { id } = req.params;
    let orderList = await Order.find({ branch: id })
      .populate([
        {
          path: "user",
          model: "User",
          select: "profilepic name email number country state city pincode billingAddress shippingAddress isVerified",
        },
        {
          path: "product",
          model: "BullSemen",
          select: "images name bullNumber description branch parentDetails quantity price availability bullType",
        },
        {
          path: "branch",
          model: "Branch",
          select: "image name address pincode area city state country branchHead BullSemen",
        },
        {
          path: "deliveryboy",
          model: "Deliveryboy",
          select: "profilepic name email number address dateofjoining branch branchhead branchHead isVerified status",
        },
      ])
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all order successfully",
      data: orderList,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

// exports.assignOrderToBranch = async (req, res) => {
//   try {
//     const { orderId, branchId } = req.body;
//     console.log("req.body", req.body);

//     // let orderExist = await OrderManagement.findOne({ order: orderId });

//     const order = await Order.findById(orderId);
//     console.log("orderPrem", order);

//     if (order) {
//       const orderManagement = await OrderManagement.findOne({
//         order: orderId,
//         branch: branchId,
//       });

//       const branch = await Order.findOneAndUpdate({ _id: orderId }, { branch: branchId, status: "active" }, { new: true });

//       console.log("branch", branch);

//       let newOrder;

//       if (!orderManagement) {
//         newOrder = new OrderManagement({
//           order: orderId,
//           branch: branchId,
//         });
//         newOrder = await newOrder.save();
//       }

//       return res.status(200).json({
//         errorcode: 0,
//         status: true,
//         message: "Assign branch Successfully",
//         data: branch,
//       });
//     } else {
//       return res.status(404).json({
//         errorcode: 2,
//         status: false,
//         message: "Order not found",
//         data: null,
//       });
//     }
//   } catch (error) {
//     console.error("Error:", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error,
//     });
//   }
// };
exports.assignOrderToBranch = async (req, res) => {
  try {
    const { orderId, branchId } = req.body;
    console.log(req.body, "req.body");

    const order = await Order.findById(orderId);
    console.log(order, "order");

    const branch = await Branch.findById(branchId);

    console.log(branch, "branch");

    if (!order || !branch) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found or invalid branchid",
        data: null,
      });
    }

    //   if (!branch) {
    //     return res.status(400).json({
    //       errorcode: 3,
    //       status: false,
    //       message: "Invalid branchId",
    //       data: null,
    //     });
    //   }

    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { branch: branchId, status: "active", deliveredStatus: "assigned to branch", assignedToBranchDate: new Date() }, { new: true });

    await Branch.findOneAndUpdate({ _id: branchId }, { $addToSet: { orders: orderId } });
    const orderManagement = await OrderManagement.findOne({
      order: orderId,
      branch: branchId,
    });
    // If order management does not exist, create a new one
    if (!orderManagement) {
      const newOrderManagement = new OrderManagement({
        order: orderId,
        branch: branchId,
      });
      await newOrderManagement.save();
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Assign branch successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};

exports.BranchAcceptRejectOrder = async (req, res) => {
  let action; // Declare action in the outer scope
  try {
    const { orderId } = req.body;
    action = req.body.action; // Assign action from request body

    if (!orderId || !action) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "Please Provide all the Details",
        data: null,
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Order Id Not Found",
        data: null,
      });
    }

    if (action === "accept") {
      order.isBranchAccept = true;
      order.status = "active";
      order.deliveredStatus = "assigned to delivery boy";
    } else if (action === "reject") {
      // Changed from "rejected" to "reject" to match the error message below
      order.isBranchReject = true;
      order.status = "rejected";
    } else {
      return res.status(400).json({ error: "Invalid action. Must be 'accept' or 'reject'" });
    }

    await order.save();

    res.json({ message: `Order ${action}ed successfully`, order });
  } catch (error) {
    console.error(`Error ${action ? action + "ing" : ""} order:`, error); // Check if action is defined before using it
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// exports.rejectOrderByAdmin=async(req,res)=>{
// try{  let {orderRejectionreason,orderId}=req.body
// const order = await Order.findById(orderId);
// if (!order ) {
//   return res.status(404).json({
//     errorcode: 2,
//     status: false,
//     message: "Order not found or invalid branchid",
//     data: null,
//   });
// }
// const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { status: "rejected", rejectionReason:orderRejectionreason }, { new: true });
// return res.status(200).json({
//   errorcode: 0,
//   status: true,
//   message: "Order rejected successfully",
//   data: updatedOrder,
// })
// }catch(error){
//   console.error("Error:", error.message);
//   return res.status(500).json({
//     errorcode: 5,
//     status: false,
//     message: "Internal server error",
//     data: error,
//   });
// }
// }

exports.rejectOrderByAdmin = async (req, res) => {
  try {
    const { orderRejectionreason, orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found or invalid orderId",
        data: null,
      });
    }

    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { status: "rejected", orderRejectionreason: orderRejectionreason }, { new: true });

    // Get the user's phone number from the order
    // const userPhoneNumber = order.user.number; // Ensure this is the correct path to the user's phone number

    // Send WhatsApp message
    // const message = `Your order with ID ${orderId} has been rejected. Reason: ${orderRejectionreason}`;
    // const from = "Vonage APIs";
    // const to = `whatsapp:+${+91}${userPhoneNumber}`;

    // vonage.message.sendSms(from, to, message, (err, responseData) => {
    //   if (err) {
    //     console.log("Error:", err);
    //   } else {
    //     if (responseData.messages[0]["status"] === "0") {
    //       console.log("Message sent successfully.");
    //     } else {
    //       console.log(`Message failed with error: ${responseData.messages[0]["error-text"]}`);
    //     }
    //   }
    // });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Order rejected successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.rejectOrderByBranch = async (req, res) => {
  try {
  } catch (error) {}
};

exports.OrderRejectedbyUser = async (req, res) => {
  try {
    let { orderId, userOrderRejectionReason } = req.body;
    console.log(orderId);
    const userId = req.userData.userid._id;
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found or invalid orderId",
        data: null,
      });
    }
    if (order.user.toString() !== userId.toString()) {
      return res.status(403).json({
        errorcode: 3,
        status: false,
        message: "Unauthorized action",
        data: null,
      });
    }
    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { status: "cancelled", userOrderRejectionReason: userOrderRejectionReason, orderRejectedbyUser: true }, { new: true });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Order cancelled successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};
exports.assignOrderToDeliveryBoy = async (req, res) => {
  try {
    const { orderId, deliveryboyId } = req.body;
    console.log("req.body", req.body);

    // Check if the order exists
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found",
        data: null,
      });
    }

    // Update the order with the delivery boy ID and status
    const updatedOrder = await Order.findByIdAndUpdate(orderId, { deliveryboy: deliveryboyId, status: "active", deliveredStatus: "assigned to delivery boy", assignedToDeliveryboyDate: new Date() }, { new: true });

    console.log("updatedOrder", updatedOrder);

    // Add the order to the delivery boy's orders array
    // await StaffManagement.findByIdAndUpdate({_id:deliveryboyId}  , { $addToSet: { orders: orderId } });
    const updateDeliveryBoy = await StaffManagement.findByIdAndUpdate(deliveryboyId, { $addToSet: { orders: orderId } }, { new: true });
    console.log(updateDeliveryBoy, "dev");
    // Check if an OrderManagement entry already exists
    // let orderManagement = await OrderManagement.findOne({
    //   order: orderId,
    //   deliveryboy: deliveryboyId,
    // });

    // If not, create a new OrderManagement entry
    // if (!orderManagement) {
    //   orderManagement = new OrderManagement({
    //     order: orderId,
    //     deliveryboy: deliveryboyId,
    //   });
    //   await orderManagement.save();
    // }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Assigned delivery boy successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.getRecentOrders = async (req, res) => {
  try {
    let { limit = 10 } = req.query;
    let orderList = await Order.find({})
      .populate({
        path: "products",
        populate: {
          path: "products",
          model: "Addtocart",
          select: "bullId",
          populate: {
            path: "bullId",
            model: "Bull",
          },
        },
      })
      .populate({
        path: "user",
        model: "User",
        select: "name email number",
      })
      // .populate({
      //   path:"address",
      //   model: "UserAddress",
      //   // select: "addresses",
      // })
      .sort({ created_ts: -1 })
      .limit(limit);

    const populatedOrders = await Promise.all(
      orderList.map(async (order) => {
        // Find the specific address for the order
        const userAddress = await UserAddresses.findOne({ "addresses._id": order.address }, { "addresses.$": 1 }).exec();

        // Check if the address exists
        const address = userAddress ? userAddress.addresses.id(order.address) : null;

        return {
          ...order.toObject(),
          address: address ? address.toObject() : null,
        };
      })
    );
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Orders fetched successfully",
      data: populatedOrders,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.userData.userid._id;

    if (!userId) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "User Not Found",
        data: null,
      });
    }

    const userOrders = await Order.find({ user: userId })
      .populate({
        path: "branch",
        model: "Branch",
        select: "name",
      })
      .populate({
        path: "deliveryboy",
        model: "StaffManagement",
        select: "name number ",
      });

    if (!userOrders || userOrders.length === 0) {
      return res.status(200).json({
        errorcode: 3,
        status: false,
        message: "No orders found for this user",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Orders retrieved successfully",
      data: userOrders,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 6,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.orderDeliverdByDeliveryBoy = async (req, res) => {
  try {
    let { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found or invalid orderId",
        data: null,
      });
    }
    
    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { status: "completed", deliveredStatus: "delivered", actualDeliveredDate: new Date() }, { new: true });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Order delivered successfully",
      data: updatedOrder,
    });

  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

// exports.assignOrderToBranch = async (req, res) => {
//   try {
//     const { orderId, branchId } = req.body;
//     console.log("req.body", req.body);

//     // let orderExist = await OrderManagement.findOne({ order: orderId });

//     const order = await Order.findById(orderId);
//     console.log("orderPrem", order);

//     if (order) {
//       const orderManagement = await OrderManagement.findOne({
//         order: orderId,
//         branch: branchId,
//       });

//       const branch = await Order.findOneAndUpdate({ _id: orderId }, { branch: branchId, status: "active" }, { new: true });

//       console.log("branch", branch);

//       let newOrder;

//       if (!orderManagement) {
//         newOrder = new OrderManagement({
//           order: orderId,
//           branch: branchId,
//         });
//         newOrder = await newOrder.save();
//       }

//       return res.status(200).json({
//         errorcode: 0,
//         status: true,
//         message: "Assign branch Successfully",
//         data: branch,
//       });
//     } else {
//       return res.status(404).json({
//         errorcode: 2,
//         status: false,
//         message: "Order not found",
//         data: null,
//       });
//     }
//   } catch (error) {
//     console.error("Error:", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error,
//     });
//   }
// };
exports.editOrderAssignment = async (req, res) => {
  try {
    const { orderId, newBranchId } = req.body;
    console.log(req.body, "req.body");

    const order = await Order.findById(orderId);
    console.log(order, "order");

    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found",
        data: null,
      });
    }

    const newBranch = await Branch.findById(newBranchId);
    console.log(newBranch, "newBranch");

    if (!newBranch) {
      return res.status(400).json({
        errorcode: 3,
        status: false,
        message: "Invalid new branchId",
        data: null,
      });
    }

    const oldBranchId = order.branch;
    console.log(oldBranchId, "oldBranchId");

    // Update the order with the new branch
    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { branch: newBranchId, status: "active", deliveredStatus: "dispatched" }, { new: true });

    // Remove the order from the old branch
    if (oldBranchId) {
      await Branch.findOneAndUpdate({ _id: oldBranchId }, { $pull: { orders: orderId } });
    }

    // Add the order to the new branch
    await Branch.findOneAndUpdate({ _id: newBranchId }, { $addToSet: { orders: orderId } });

    // Update or create the OrderManagement record
    const orderManagement = await OrderManagement.findOne({
      order: orderId,
    });

    if (orderManagement) {
      // Update the existing order management
      await OrderManagement.findOneAndUpdate({ _id: orderManagement._id }, { branch: newBranchId });
    } else {
      // Create a new order management
      const newOrderManagement = new OrderManagement({
        order: orderId,
        branch: newBranchId,
      });
      await newOrderManagement.save();
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Order reassigned to new branch successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};

exports.orderAcceptByDeliveryboy = async (req, res) => {
  try {
    let { orderId } = req.body;
    let order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Order not found",
        data: null,
      });
    }

    const updatedOrder = await Order.findOneAndUpdate({ _id: orderId }, { status: "active", deliveredStatus: "out for delivery", isDeliveryBoyAccepted: true }, { new: true });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Order accepted successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};
