const express = require("express");
const { uploadS3AdminProfile } = require("../middlewares/s3-file-upload");
const router = express.Router();
const Controller = require("../controllers/DeliveryBoy.controller");

router.post(
  "/create-delivery-boy",
  uploadS3AdminProfile.single("profilepic"),
  Controller.createDeliveryBoy
);
router.get("/get-all-delivery-boy", Controller.getAllDeliveryBoy);
router.get("/get-all-appointed-delivery-boy", Controller.getAllAppointedDeliveryboy);
router.get("/get-all-not-appointed-delivery-boy", Controller.getAllNotAppointedDeliveryboy);
router.delete("/delete/:id", Controller.deleteDeliveryBoy);
router.get("/get/:id", Controller.getDeliveryBoyId);
router.get("/get-by-branch/:id", Controller.getDeliveryBoyBranchId);
router.post("/get-appointed-not-appointed-delivery-boys", Controller.getAllAppointedAndNotAppointedDeliveryboys);

router.patch(
  "/edit",
  uploadS3AdminProfile.single("profilepic"),
  Controller.editDeliveryBoy
);
module.exports = router;
