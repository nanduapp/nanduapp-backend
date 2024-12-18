const express = require('express');
const router=express.Router();
const Controller=require('../controllers/Distributioncenter.controller');
const protectApi = require("../middlewares/apiKeyMiddleware");
const protect = require("../middlewares/UserAuthentication");

router.post('/create',protect,Controller.manageInventory);
router.get("/get",protectApi,Controller.getAlldistribution);
router.delete("/delete/:distributionId",protectApi,Controller.deleteDistribution);
router.patch("/edit",protect,Controller.editDistribution);

module.exports=router