const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Inventory.controller");
const protect = require("../middlewares/UserAuthentication");

router.post(
    "/manage",
   protect, Controller.manageInventory
);
router.get("/get/:id", Controller.getInventoryByBranchId);
router.get("/get-history-by-branch/:id", Controller.getHistoryByBranchId);
module.exports = router;
