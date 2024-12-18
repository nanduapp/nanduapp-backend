const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Offer.controller");
const protect = require("../middlewares/UserAuthentication");
const protectApi = require("../middlewares/apiKeyMiddleware");

router.post("/create", protect, Controller.CreateOffer);
router.get("/get",protectApi, Controller.getAllOffers);
router.delete("/delete/:id", Controller.DeleteOffer);
router.patch("/edit", protect, Controller.editOffer);
module.exports = router;
