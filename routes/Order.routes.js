const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Order.controller");
const protect = require("../middlewares/UserAuthentication");
const protects=require("../middlewares/AdminAuthentication")

router.post("/create", protect, Controller.createOrder);
router.get("/get-all-order", Controller.getAllOrders);

router.get("/order-detail/:id", Controller.getOrderById);

router.get("/order-by-branch/:id", Controller.getOrderByBranchId);


router.post("/assign-branch", Controller.assignOrderToBranch);
router.post("/accept-reject-order-by-branch", protects,Controller.BranchAcceptRejectOrder);
router.post("/accept-and-reject-order", protects, Controller.acceptRejectOrder);
router.post("/reject-order",  Controller.rejectOrderByAdmin);
router.get("/get-currentOrders", Controller.getRecentOrders);
router.post("/user-order-rejection",protect, Controller.OrderRejectedbyUser);
router.get("/get-all-userOrders",protect,Controller.getUserOrders);
router.post("/assign-to-delivery-boy",Controller.assignOrderToDeliveryBoy);
router.post("/delivered-order",Controller.orderDeliverdByDeliveryBoy);
router.patch("/edit-order",  Controller.editOrderAssignment);
router.post("/order-accept-by-delivery-boy",Controller.orderAcceptByDeliveryboy)

module.exports = router;
