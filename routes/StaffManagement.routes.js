const express = require("express");
const router = express.Router();
const protect = require("../middlewares/UserAuthentication");
const Controller = require("../controllers/StaffManagement.controller");
const { uploadS3StaffManagement } = require("../middlewares/s3-file-upload");

router.post("/create", uploadS3StaffManagement.single("image"), Controller.createStaffManagement);
router.patch("/edit", uploadS3StaffManagement.single("image"), Controller.editStaffManagement);
router.get("/get", Controller.getAllStaffManagement);
router.delete("/delete/:id", Controller.deleteStaffManagement);
router.post("/login-delivery-boy", Controller.LoginDeliveryBoy);
router.get("/get/:id", Controller.getDeliveryBoybyId);
router.get("/get-staf/:id", Controller.getStafbyId);
router.get("/get-service-area/:id", Controller.getServiceAreaOfDeliveryBoy);

module.exports = router;
