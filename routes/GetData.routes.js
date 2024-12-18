const express = require("express");
const router = express.Router();
const Controller = require("../controllers/GetData.controller");

router.get("/get", Controller.getData);

module.exports = router;
