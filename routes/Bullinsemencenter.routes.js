const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Bullinsemencenter.controller");
const protect = require("../middlewares/UserAuthentication");

router.get("/get",Controller.getAll);
router.get("/get/:centerId",Controller.getBullsBysemencenterId);
module.exports=router;