const express=require('express');
const router=express.Router();
const {uploadS3Banner}=require("../middlewares/s3-file-upload")

const controller=require("../controllers/Banner.controller")
const protectApi = require("../middlewares/apiKeyMiddleware");

router.post("/create-banner",uploadS3Banner.single('image'),controller.createBanner)
router.get("/get-all",protectApi,controller.getAllBanner)
router.patch("/edit",uploadS3Banner.single('image'),controller.editBanner)
router.delete("/delete/:bannerId",protectApi,controller.DeleteBanner)
router.get("/get-banner/:id",controller.getBannerById)
module.exports=router; 