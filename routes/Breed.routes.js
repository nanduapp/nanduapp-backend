const express = require('express');
const router = express.Router();
const {uploadS3BreedImage} = require("../middlewares/s3-file-upload");
const Controller=require("../controllers/Breed.controller")
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

router.post("/create", protect, uploadS3BreedImage.single("image")
,Controller.createBreed)
router.get("/get-all-breed",protectApi,Controller.getAllBreed)
router.patch("/edit",protect,uploadS3BreedImage.single("image"),Controller.editBreed)
router.delete("/delete/:breedId",protectApi,Controller.deleteBreed)
router.get("/get-by-id/:id",protectApi,Controller.getBreedbyId)
router.get("/search",Controller.searchBreed)
module.exports = router;