const express = require("express");
const router = express.Router();
const Controller = require("../controllers/SubCategory.controller");
const { uploadS3SubCategoryImage } = require("../middlewares/s3-file-upload");
const protect = require("../middlewares/UserAuthentication")

router.post(
  "/add",
  uploadS3SubCategoryImage.single("image"),
  Controller.createSubCategory
);

router.get("/get-sub-category-by-category/:id", Controller.getSubCategoryByCategory);
router.get("/get-sub-category-by-main-category/:id", Controller.getSubCategoryByMainCategory);
router.get("/get-all-sub-category", Controller.getAllSubCategory);
router.delete("/delete/:categoryId", Controller.deleteSubCategory);

router.patch(
  "/edit",
  uploadS3SubCategoryImage.single("image"),
  Controller.editSubCategory
);





module.exports = router;
