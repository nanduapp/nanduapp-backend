const express = require("express");
const router = express.Router();
const { uploadS3BranchImage } = require("../middlewares/s3-file-upload");
const Controller = require("../controllers/BranchHead.controller");

router.post(
  "/create-branch-head",
  uploadS3BranchImage.single("profilepic"),
  Controller.createBranchHead
);
router.get("/get", Controller.getAllBranchHead);
router.get("/get-all-appointed-branch-head", Controller.getAllAppointedBranchHead);
router.get("/get-all-not-appointed-branch-head", Controller.getAllNotAppointedBranchHead);
router.delete("/delete/:id", Controller.deleteBranchHead);
router.get("/get/:id", Controller.getBranchHeadById);
router.get("/get-by-branch/:id", Controller.getBranchHeadByBranchId);
router.patch(
  "/edit",
  uploadS3BranchImage.single("profilepic"),
  Controller.editBranchHead
);

module.exports = router;
