const express = require("express")
const router = express.Router()
const { uploadS3AdminProfile } = require("../middlewares/s3-file-upload")
const Controller = require("../controllers/admin.controller")
const protect = require("../middlewares/AdminAuthentication")

router.post("/create-admin", uploadS3AdminProfile.single("profilepic"), Controller.createAdmin)
router.post("/admin-login", Controller.login)
router.post("/forgot-password", Controller.forgotPassword)
router.post("/verify-otp", Controller.verifyOtp)
router.post("/resend-otp", Controller.resendOtp)
router.post("/verify-email", Controller.verifyEmail)
router.post("/update-password", Controller.updatePassword)
router.get("/get-all-admins", Controller.getAllAdmin)
router.get("/get-admin-by-token", protect, Controller.getAdminByToken)

module.exports = router