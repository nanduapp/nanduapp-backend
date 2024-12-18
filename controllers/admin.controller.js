const Admin = require("../models/Admin.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendMail } = require("../utils/sendMail.helper");
const { sendOTPSMS, checkWalletBalance } = require("../utils/sms.helper");

// exports.createAdmin = async (req, res) => {
//   try {
//     let {
//       name,
//       email,
//       password,
//       isVerified,
//       isSuspended,
//       role,
//       branch,
//       address,
//       number,
//     } = req.body;
//     let adminExist = await Admin.findOne({ email: email });
//     if (adminExist)
//       return res.status(403).json({
//         errorcode: 2,
//         status: false,
//         message: "Email already use",
//         data: null,
//       });
//     const otp = Math.floor(100000 + Math.random() * 900000);
//     const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
//     let admin = new Admin({
//       profilepic: req.file && req.file.location ? req.file.location : null,
//       name,
//       email,
//       number,
//       password,
//       isVerified,
//       address,
//       verificationCode: otp,
//       otpExpiresAt: otpExpiresAt,
//       isSuspended,
//       role,
//       branch,
//     });
//     admin = await admin.save();
//     if (admin.isVerified === false) {
//       console.log("mail send ho sakti hai");
//       let html = `

//             <p>Varification OTP : ${otp}</p>

//             `;
//       const resp = await sendMail({
//         email: email,
//         name: name,
//         subject: "OTP Sent Successful",
//         html,
//       });
//       console.log("opt sent on mail", resp);
//     } else {
//       console.log("kuch to dikkt hai");
//     }
//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: `${adminExist.role} added successfully`,
//       data: admin,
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

exports.createAdmin = async (req, res) => {
  try {
    let { name, email, number, password } = req.body;
    let adminExist = await Admin.findOne({ email: email });
    if (adminExist)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Email already use",
        data: null,
      });
    const hashedPassword = bcrypt.hashSync(password);
    let admin = new Admin({
      profilepic: req.file && req.file.location ? req.file.location : null,
      name,
      email,
      number,
      password: hashedPassword,
    });
    admin = await admin.save();
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Admin added successfully",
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

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Admin Login body", req.body);
    let existingAdmin = await Admin.findOne({ email: email });
    if (!existingAdmin)
      return res.status(201).json({
        errorcode: 2,
        status: false,
        message: "Email doesn't exists",
        data: null,
      });
    let cmpPassword = bcrypt.compareSync(password, existingAdmin.password);
    if (!cmpPassword) {
      return res.status(202).json({
        errorcode: 3,
        status: false,
        message: "Incorrect Password",
        data: null,
      });
    } else {
      const token = jwt.sign({ adminid: existingAdmin }, process.env.JWT_SECRET, { expiresIn: "300d" });
      existingAdmin = { ...existingAdmin._doc, password: null, token };

      res.cookie(String(existingAdmin._id), token, {
        path: "/",
        expires: new Date(Date.now() + 1000 * 30),
        httpOnly: true,
        sameSite: "lax",
      });
      const loginMessage = `Admin login successful`;
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: loginMessage,
        data: existingAdmin,
      });
    }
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

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const admin = await Admin.findOne({ email: email });
//     console.log("admin", admin)
//     if (!admin)
//       return res.status(208).json({
//         errorcode: 2,
//         status: false,
//         message: "admin not found",
//         data: null,
//       });
//     let cmpPassword = bcrypt.compareSync(password, admin.password);
//     if (!cmpPassword) {
//       return res.status(208).json({
//         errorcode: 3,
//         status: false,
//         message: "Incorrect Password",
//         data: null,
//       });
//     }
//     const token = jwt.sign({ adminid: admin }, process.env.JWT_SECRET, {
//       expiresIn: "300d",
//     });
//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "admin Login Successfully",
//       data: { admin, token },
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     console.log("Login body", req.body);

//     const user = await Admin.findOne({ email });

//     if (!user) {
//       return res.status(403).json({
//         errorcode: 2,
//         status: false,
//         message: "Email doesn't exist",
//         data: null,
//       });
//     }

//     if (password !== user.password) {
//       return res.status(403).json({
//         errorcode: 3,
//         status: false,
//         message: "Incorrect Password",
//         data: null,
//       });
//     }

//     const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30s" });

//     const userData = { ...user._doc, password: null, token };

//     res.cookie(String(user._id), token, {
//       path: "/",
//       expires: new Date(Date.now() + 1000 * 30),
//       httpOnly: true,
//       sameSite: "lax",
//     });

//     let redirectPath = '/';
//     if (user.role === 'admin') {
//       redirectPath = '/admin-dashboard';
//     } else if (user.role === 'branch') {
//       redirectPath = '/branch-dashboard';
//     } else if (user.role === 'deliveryboy') {
//       redirectPath = '/deliveryboy-dashboard';
//     }

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: `${user.role} login successful`,
//       data: { userData, redirectPath },
//     });
//   } catch (error) {
//     console.error("Error:", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: null,
//     });
//   }

// }

exports.forgotPassword = async (req, res) => {
  try {
    const { number } = req.body;
    console.log("number", number);
    let admin = await Admin.findOne({ number: number });
    if (!admin) {
      return res.status(202).json({
        errorcode: 2,
        status: false,
        message: "Please Enter Valid Mobile Number",
        data: null,
      });
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000);
    const newOtpExpiresAt = new Date(Date.now() + 15 * 60 * 1000);

    admin.verificationCode = newOtp.toString();
    admin.otpExpiresAt = newOtpExpiresAt;
    admin = await admin.save();

    // let html = `
    //         <p>Your Forgot Password Email OTP: ${newOtp}</p>
    //     `;

    // const resp = await sendMail({
    //   number: number,
    //   subject: "OTP Sent Successful",
    //   html,
    // });

    const otpSMSResponse = await sendOTPSMS({
      otp: newOtp,
      numbers: number,
    });

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "otp sent successfully",
      data: admin.verificationCode,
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
    let existingUser = await Admin.findOne({ number });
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



    // if (existingUser.isVerified === false) {
    

    //   const otpSMSResponse = await sendOTPSMS({
    //     otp: newOtp,
    //     numbers: number,
    //   });
    // }

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "otp sent successfully",
      data: existingUser.verificationCode,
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
}

exports.verifyOtp = async (req, res) => {
  try {
    const { number, verificationCode } = req.body;

    const admin = await Admin.findOne({ number, verificationCode });

    if (!admin) {
      return res.status(202).json({
        errorcode: 2,
        status: false,
        message: " invalid verification code",
        data: null,
      });
    }

    admin.isVerified = true;
    admin.verificationCode = null;
    await admin.save();

    let html = `
            <p>Dear Admin, Your number has been verified using OTP</p>
        `;

    const resp = await sendMail({
      email: admin.email,
      name: admin.name,
      subject: "OTP Verified Successful",
      html,
    });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "OTP verified successfully",
      data: null,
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

// exports.updatePassword = async (req, res) => {
//   try {
//     const { number, password } = req.body;

//     // Find the admin by number
//     const admin = await Admin.findOne({ number });
//     if (!admin) {
//       return res.status(404).json({
//         errorcode: 2,
//         status: false,
//         message: "admin not found",
//         data: null,
//       });
//     }

//     const hashedPassword = bcrypt.hashSync(password);

//     // Update the password
//     admin.password = hashedPassword;
//     await admin.save();

//     let html = `
//             <p>Dear Admin, Your password has been changed successfully</p>
//         `;

//     const resp = await sendMail({
//       email: admin.email,
//       name: admin.name,
//       subject: "Password Changed Successful",
//       html,
//     });

//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: "Password Changed successfully",
//       data: null,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

exports.updatePassword = async (req, res) => {
  try {
    const { number, newPassword, confirmPassword } = req.body;


    if (newPassword !== confirmPassword) {
      return res.status(401).json({
        errorcode: 2,
        status: false,
        message: "New password and confirm password do not match",
        data: null,
      });
    }

    // Find the admin by phone number
    const admin = await Admin.findOne({ number });

    // Check if admin exists
    if (!admin) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Admin not found",
        data: null,
      });
    }

    // Hash the new password
    const hashedPassword = bcrypt.hashSync(newPassword);

    // Update admin's password in the database
    admin.password = hashedPassword;
    await admin.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Password updated successfully",
      data: null,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getAllAdmin = async (req, res) => {
  try {
    let adminList = await Admin.find({}).sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all admins successfully",
      data: adminList,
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

exports.verifyEmail = async (req, res) => {
  try {
    const { email, verificationCode } = req.body;

    const admin = await Admin.findOne({ email, verificationCode });

    if (!admin) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "admin not found or invalid verification code",
        data: null,
      });
    }

    admin.isVerified = true;
    admin.verificationCode = null;
    await admin.save();

    if (admin.isVerified === true) {
      console.log("mail send ho sakti hai");
      let html = `

            <p>OTP Verified Successfully</p>

            `;
      const resp = await sendMail({
        email: admin.email,
        name: admin.name,
        subject: "Account Created Successful",
        html,
      });
      console.log("account created", resp);
    } else {
      console.log("nhi ho sakti");
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Email verified successfully",
      data: admin,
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

exports.getAdminByToken = async (req, res) => {
  try {
    console.log("req", req);
    const id = req.adminData.adminid._id;
    console.log("req", req);
    if (!id) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "Admin Not Found",
        data: null,
      });
    }
    let adminData = await Admin.findById(id);

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get admin data successfully",
      data: adminData,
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
