const express=require("express");
const router=express.Router();
const Controller=require("../controllers/UserAddress.controller");
const protect = require("../middlewares/UserAuthentication")


router.post("/create",protect,Controller.CreateUserAddress);
router.get("/get/:id",Controller.GetAllAddressofUser);
router.delete("/:userId/delete/:addressId",Controller.DeleteAddressByID);
router.patch("/:userId/edit/:addressId",Controller.EditAddressByID);
module.exports=router