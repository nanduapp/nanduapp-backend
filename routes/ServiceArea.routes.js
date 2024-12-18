const express = require("express");
const router = express.Router();
const Controller = require("../controllers/ServiceArea.controller");
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

router.post("/add-pincode", Controller.addServiceArea);
router.get("/get-all-pincode", protectApi,Controller.getAllPincodes);
router.delete("/delete/:pincodeId", Controller.deletePincode);
router.patch("/edit", Controller.editServiceArea);
router.get("/search", Controller.searchPincode);

module.exports = router;
