const express = require("express");
const router = express.Router();
const { uploadS3BranchImage } = require("../middlewares/s3-file-upload");
const Controller = require("../controllers/Branch.controller");
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

router.post("/create-branch", protect, uploadS3BranchImage.single("image"), Controller.createBranch);
router.get("/get-all-branch", protectApi, Controller.getAllBranch);
router.get("/get/:id", protectApi, Controller.getBranchById);
router.patch("/edit", protect, uploadS3BranchImage.single("image"), Controller.editBranch);
router.post("/assign-branch-head", Controller.assignBranchHead);
router.patch("/assign-delivery-boy", Controller.assignDeliveryBoy);
router.post("/remove-delivery-boy", Controller.removeDeliveryBoy);
router.post("/remove-branch-head", Controller.removeBranchHead);
router.delete("/delete/:branchId", protectApi, Controller.deleteBranch);
router.post("/branch-login", Controller.loginBranch);
router.post("/manage-branch-head", Controller.manageBranchHead);
router.post("/manage-delivery-boy", Controller.manageDeliveryBoys);
router.get("/search", Controller.searchBranch);
router.get("/get-deliveryboy/:deliveryBoyId", Controller.getDeliveryBoyById);
router.get("/get-service-area-by-branchid/:branchId", Controller.getServiceAreasByBranchId);

module.exports = router;
