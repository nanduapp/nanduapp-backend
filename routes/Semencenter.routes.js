const express = require("express");
const router = express.Router();
const { uploadS3SemenCenterImage } = require("../middlewares/s3-file-upload");
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

const Controller = require("../controllers/Semencenter.controller");

router.post("/create",protect, uploadS3SemenCenterImage.single("image"), Controller.createSemenCenter);
router.patch("/edit",protect, uploadS3SemenCenterImage.single("image"), Controller.editSemencenter);
router.get("/get-by-id/:id",protectApi,Controller.getSemencenterbyId)
router.get("/get-all-semencenter",protectApi, Controller.getAllsemenCenter);
router.delete("/delete/:centerId", protectApi,Controller.deleteSemencenter);
router.get("/search",Controller.searchSemencenter)
module.exports = router;
