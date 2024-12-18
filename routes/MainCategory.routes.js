const express = require("express");
const router = express.Router();
const Controller = require("../controllers/MainCategory.controller");
const { uploadS3MainCategoryImage } = require("../middlewares/s3-file-upload");
const protect = require("../middlewares/UserAuthentication")

router.post(
  "/add",
  uploadS3MainCategoryImage.single("image"),
  Controller.createMainCategory
);

router.get("/get-all-main-category", Controller.getAllMainCategory);
router.delete("/delete/:categoryId", Controller.deleteCategory);
router.patch(
  "/edit",
  uploadS3MainCategoryImage.single("image"),
  Controller.editCategory
);

module.exports = router;
