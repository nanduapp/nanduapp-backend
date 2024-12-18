const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Category.controller");
const { uploadS3CategoryImage } = require("../middlewares/s3-file-upload");
const protect = require("../middlewares/UserAuthentication")

router.post(
  "/add",
  uploadS3CategoryImage.single("image"),
  Controller.createCategory
);

router.get("/get-all-category", Controller.getAllCategory);
router.delete("/delete/:categoryId", Controller.deleteCategory);
router.patch(
  "/edit",
  uploadS3CategoryImage.single("image"),
  Controller.editCategory
);

module.exports = router;
