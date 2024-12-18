const express = require('express');
const router=express.Router();
const Controller=require('../controllers/ReviewAndFeedback.controller');
const protect = require("../middlewares/UserAuthentication");

router.post("/create",protect,Controller.CreateReviewAndFeedBack);
router.get("/get-all",Controller.getReviewAndFeedBack);
router.delete("/delete/:id",Controller.deleteReviewAndFeedBack);
router.delete('/:reviewId/delete/:linkId', Controller.deleteLinkFromReviewAndFeedback);
router.get("/get/:id",Controller.getReviewById);
module.exports=router