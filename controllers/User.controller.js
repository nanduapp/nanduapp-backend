const User = require("../models/User.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendMail } = require("../utils/sendMail.helper");
const Bull = require("../models/Bull.model");
const { sendOTPSMS, checkWalletBalance } = require("../utils/sms.helper");

function generateDefaultUsername(name) {
  // Remove spaces and convert to lowercase
  const cleanedFullName = name.replace(/\s+/g, "").toLowerCase();
  return cleanedFullName;
}

// Function to check if a username already exists in the database
async function isUsernameTaken(username) {
  const existingUser = await User.findOne({ username });
  return existingUser !== null;
}

exports.createUser = async (req, res) => {
  try {
    let { language, number, fcmToken } = req.body;
    let existingUser = await User.findOne({ number });

    if (existingUser) {
      const otp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
      const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now
      existingUser.verificationCode = otp;
      existingUser.otpExpiresAt = otpExpiresAt;
      existingUser = await existingUser.save();

      const otpSMSResponse = await sendOTPSMS({
        otp: otp,
        numbers: number,
      });

      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "OTP sent successfully",
        data: existingUser,
      });
    } else {
      const otp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
      const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now

      let user = new User({
        number,
        language,

        verificationCode: otp,
        otpExpiresAt: otpExpiresAt,
      });

      user = await user.save();
      const otpSMSResponse = await sendOTPSMS({
        otp: otp,
        numbers: number,
      });

      return res.status(201).json({
        errorcode: 0,
        status: true,
        message: "User added successfully",
        data: user,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: null,
    });
  }
};

exports.verifyNumber = async (req, res) => {
  try {
    const { number, verificationCode } = req.body;

    const user = await User.findOne({ number, verificationCode });

    if (!user) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "User not found or invalid verification code",
        data: null,
      });
    }

    user.isVerified = true;
    user.verificationCode = null;
    await user.save();

    const token = jwt.sign({ userid: user }, process.env.JWT_SECRET, {
      expiresIn: "300d",
    });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "user Login Successfully",
      data: { user, token },
    });
  } catch (error) {
    console.log(error);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.resendOtp = async (req, res) => {
  try {
    const { number } = req.body;
    let existingUser = await User.findOne({ number });
    if (!existingUser) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "User not found",
        data: null,
      });
    }
    const newOtp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
    const newOtpExpiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now

    existingUser.verificationCode = newOtp.toString();
    existingUser.otpExpiresAt = newOtpExpiresAt;
    existingUser = await existingUser.save();

    if (existingUser.isVerified === false) {
      let html = `
            <p>Your Email OTP: ${newOtp}</p>
        `;

      const resp = await sendMail({
        number: number,
        subject: "OTP Sent Successful",
        html,
      });

      const otpSMSResponse = await sendOTPSMS({
        otp: newOtp,
        numbers: number,
      });
      console.log("opt sent on mail");
    } else {
      console.log("kuch to dikkt hai");
    }

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "otp sent successfully",
      data: existingUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { number } = req.body;

    // Find user by number
    let user = await User.findOne({ number });
    if (!user) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "User not found",
        data: null,
      });
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
    const newOtpExpiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now

    user.verificationCode = newOtp.toString();
    user.otpExpiresAt = newOtpExpiresAt;
    user = await user.save();

    if (user.isVerified === true) {
      let html = `
            <p>Your Forgot Password Email OTP: ${newOtp}</p>
        `;

      const resp = await sendMail({
        number: number,
        subject: "OTP Sent Successful",
        html,
      });

      const otpSMSResponse = await sendOTPSMS({
        otp: newOtp,
        numbers: number,
      });
    } else {
      console.log("kuch to dikkt hai");
    }

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "otp sent successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const { number, password } = req.body;

    // Find the user by number
    const user = await User.findOne({ number });
    if (!user) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "User not found",
        data: null,
      });
    }

    const hashedPassword = bcrypt.hashSync(password);

    // Update the password
    user.password = hashedPassword;
    await user.save();

    if (user.isVerified === true) {
      let html = `
            <p>Dear Student, Your password has been changed successfully</p>
        `;

      const resp = await sendMail({
        number: number,
        subject: "Password Changed Successful",
        html,
      });
    } else {
      console.log("kuch to dikkt hai");
    }

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Password Changed successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    const user = await User.findOne({
      $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
    });
    console.log("user", user);
    if (!user)
      return res.status(208).json({
        errorcode: 2,
        status: false,
        message: "User not found",
        data: null,
      });
    let cmpPassword = bcrypt.compareSync(password, user.password);
    if (!cmpPassword) {
      return res.status(208).json({
        errorcode: 3,
        status: false,
        message: "Incorrect Password",
        data: null,
      });
    }
    if (!user.isVerified) {
      return res.status(208).json({
        errorcode: 4,
        status: false,
        message: "User not verified",
        data: null,
      });
    } else {
      const token = jwt.sign({ userid: user }, process.env.JWT_SECRET, {
        expiresIn: "300d",
      });
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "user Login Successfully",
        data: { user, token },
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    let users = await User.find({}).sort({ created_ts: -1 }).select("-password -fcmToken -notifications");
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all users successfully",
      data: users,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findOne({ _id: id }).select("-password -fcmToken -notifications");
    if (!user)
      return res.status(404).json({
        errorcode: 2,
        status: true,
        message: "user not found",
        data: null,
      });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "user data found",
      data: user,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.getUserByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({
        errorcode: 2,
        status: true,
        message: "User not found",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "User data found",
      data: user,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};

exports.getUserByToken = async (req, res) => {
  try {
    console.log("req", req);
    const id = req.userData.userid._id;
    console.log("req", req);
    if (!id) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "User Not Found",
        data: null,
      });
    }
    let userData = await User.findById(id).select("-password -fcmToken -notifications");

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get user data successfully",
      data: userData,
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

exports.editUser = async (req, res) => {
  try {
    let { userId, status } = req.body;

    if (!userId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "User Id should be Present",
        data: null,
      });

    let editUser = await User.findById({ _id: userId });

    if (!editUser)
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "User not found",
        data: null,
      });

    if (status === "active") {
      editUser.status = "active";
    } else {
      editUser.status = "deactive";
    }

    await editUser.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "User Edit Successfully",
      data: editUser,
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

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(201).json({
        errorcode: 2,
        status: true,
        message: "Id Need to Provide",
        data: null,
      });
    }
    const user = await User.findByIdAndDelete({ _id: id });
    if (!user)
      return res.status(404).json({
        errorcode: 2,
        status: true,
        message: "User Not Found",
        data: null,
      });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "User Deleted Successfuly",
      data: null,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.UpdateUserprofile = async (req, res) => {
  try {
    let { userId, name, profilepic, email } = req.body;
    if (!userId) {
      return res.status(201).json({
        errorcode: 2,
        status: false,
        message: "UserId Need to Provide",
        data: null,
      });
    }
    let editUser = await User.findById(userId);
    if (!editUser) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "user not found",
        data: null,
      });
    }
    editUser.name = name ? name : editUser.name;
    editUser.email = email ? email : editUser.email;
    editUser.profilepic = req.file && req.file.location ? req.file.location : editUser.profilepic;
    await editUser.save();
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "User Updated Successfuly",
      data: editUser,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};
exports.AddFcmToken = async (req, res) => {
  try {
    const userId = req.userData.userid._id;
    let { fcmToken } = req.body;
    if (!userId) {
      return res.status(201).json({
        errorcode: 2,
        status: false,
        message: "UserId Need to Provide",
        data: null,
      });
    }
    let user = await User.findById(userId).select("-password -fcmToken -notifications");
    if (!user)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "user not found",
        data: null,
      });
    user.fcmToken = fcmToken;
    await user.save();
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "fcm token added successfully",
      data: user,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

// exports.getUserNotifications = async (req, res) => {
//   try {
//     const userId = req.userData.userid._id;

//     const user = await User.findById(userId).select("notifications");


//     if (!user) {
//       return res.status(404).json({
//         errorcode: 1,
//         status: false,
//         message: "User not found",
//         data: null,
//       });
//     }
//     const bullIds = user.notifications.map((notification) => notification.bullId).filter((id) => id);
//     const bulls = await Bull.find({ _id: { $in: bullIds } });

//     console.log("bullIds:", bullIds);
//     user.notifications.forEach((notification) => {
//       const bull = bulls.find((b) => b._id.equals(notification.bullId));
//       if (bull) {
//         notification.bullId = bull;
//       }
//     });

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "Notifications retrieved successfully",
//       data: user.notifications,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

exports.getUserNotifications = async (req, res) => {
  try {
    const userId = req.userData.userid._id;

    const user = await User.findById(userId).select("notifications");

    if (!user) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "User not found",
        data: null,
      });
    }

    const bullIds = user.notifications.map((notification) => notification.bullId).filter((id) => id);
    const bulls = await Bull.find({ _id: { $in: bullIds } });

    user.notifications.forEach((notification) => {
      const bull = bulls.find((b) => b._id.equals(notification.bullId));
      if (bull) {
        notification.bullId = bull;
      }
    });

    // Sort notifications by the created_at field
    user.notifications.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Notifications retrieved successfully",
      data: user.notifications,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.UpadateuserNotifications = async (req, res) => {
  try {
    const userId = req.userData.userid._id;
    const notificationId = req.params.notificationId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "User not found",
        data: null,
      });
    }
    const notification = user.notifications.id(notificationId);
    if (!notification) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Notification not found",
        data: null,
      });
    }

    notification.isRead = true;

    await user.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Notification marked as read successfully",
      data: notification,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.updateAllUserNotifications = async (req, res) => {
  try {
    const userId = req.userData.userid._id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "User not found",
        data: null,
      });
    }

    user.notifications.forEach((notification) => {
      notification.isRead = true;
    });

    await user.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "All notifications marked as read successfully",
      data: user.notifications,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: null,
    });
  }
};
