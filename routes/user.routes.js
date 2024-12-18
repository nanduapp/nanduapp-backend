const express = require("express");
const router = express.Router();
const { uploadS3UserProfile } = require("../middlewares/s3-file-upload");
const Controller = require("../controllers/User.controller");
const protect = require("../middlewares/UserAuthentication");

router.post("/create-user", Controller.createUser);
// router.post("/verify-email", Controller.verifyEmail)
router.post("/verify-number", Controller.verifyNumber);
router.post("/resend-otp", Controller.resendOtp);
router.post("/forgot-password", Controller.forgotPassword);
router.post("/update-password", Controller.updatePassword);
router.post("/user-login", Controller.login);
router.get("/get-all-users", Controller.getAllUsers);
router.get("/get-user/:id", Controller.getUserById);
router.get("/get-user-detail/:username", Controller.getUserByUsername);
router.get("/get-user-by-token", protect, Controller.getUserByToken);
router.patch("/edit-user", Controller.editUser);
router.delete("/delete/:id", Controller.deleteUser);
router.post("/update-user", protect, uploadS3UserProfile.single("profilepic"), Controller.UpdateUserprofile);
router.post("/add-user-fcmtoken", protect, Controller.AddFcmToken);
router.get("/get-userNotification", protect, Controller.getUserNotifications);
router.patch("/update-notification/:notificationId", protect, Controller.UpadateuserNotifications);
router.patch("/update-allnotifications",protect, Controller.updateAllUserNotifications)

module.exports = router;
