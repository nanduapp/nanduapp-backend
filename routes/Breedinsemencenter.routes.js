const express = require("express");
const router = express.Router();
const Controller = require("../controllers/Breedinsemencenter.controller");
const protect = require("../middlewares/UserAuthentication");

router.get("/get",Controller.getAll);
router.get("/get/:breedId",Controller.getSemencentersByBreedId);
router.get("/search",Controller.SearchSemencenter)
module.exports=router;