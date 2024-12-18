const express = require("express");
const router = express.Router();

const Controller = require("../controllers/BullSemen.controller");
const {
  uploadS3BullSemenImage,
  uploadS3BullSemenVideo,
} = require("../middlewares/s3-file-upload");

router.post(
  "/add",
  uploadS3BullSemenImage.fields([
    { name: "profilepic", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
  ]),
  Controller.createBullSemen
);
router.post(
  "/add-father",
  uploadS3BullSemenImage.single("fatherImage"),
  Controller.addFather
);

router.post(
  "/add-mother",
  uploadS3BullSemenImage.single("motherImage"),
  Controller.addMother
);

router.put(
  "/edit-father",
  uploadS3BullSemenImage.single("fatherImage"),
  Controller.editFather
);

router.put(
  "/edit-mother",
  uploadS3BullSemenImage.single("motherImage"),
  Controller.editMother
);
router.delete("/delete-father", Controller.deleteFather);
router.delete("/delete-mother", Controller.deleteMother);

router.get("/get", Controller.getAllsemen);
router.post("/add-children", uploadS3BullSemenImage.single("image"), Controller.addChildern);
router.delete("/delete-children", Controller.deleteChildren);
router.delete("/delete/:id", Controller.deleteSemen);

router.patch(
  "/edit",
  uploadS3BullSemenImage.fields([
    { name: "profilepic", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
  ]),
  Controller.editBullSemen
);

router.patch(
  "/edit-children",
  uploadS3BullSemenImage.single("image"),
  Controller.editChildren
);
router.get("/get/:id", Controller.getBullSemenById);
router.get("/get-by-category/:id", Controller.getAllSemenByCategory);
module.exports = router;
