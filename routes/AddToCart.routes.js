const express = require("express");
const router = express.Router();
const Controller = require("../controllers/AddToCart.controller");
const protect = require("../middlewares/UserAuthentication");
router.post("/add", protect,Controller.addProductInCart);
router.get("/get-by-user/:userid",Controller.getCartByUser);
router.delete("/delete/:id",protect,Controller.removeBullFromCart);


module.exports = router;
