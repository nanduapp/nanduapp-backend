const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Bull.controller")
const { uploadS3BullImage } = require("../middlewares/s3-file-upload");
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

router.post("/create", protect, uploadS3BullImage.single("image"), Controller.createBull)
router.delete("/delete/:bullId", protectApi, Controller.deleteBull)
router.patch("/edit", protect, uploadS3BullImage.single("image"), Controller.editBull)
router.get("/get-all-isvip", protectApi, Controller.getIsvipbulls)
router.get("/get-all-bull", protectApi, Controller.getAllbull)
router.get("/search", Controller.searchBull)
router.get("/get-bull-by-id/:id", Controller.getBullbyId)

module.exports = router;