const Banner = require("../models/Banners.model");

exports.createBanner = async (req, res) => {
  try {
    let { bull } = req.body;
    let newBanner = new Banner({
      image: req.file && req.file.location ? req.file.location : null,
      bull
    });
    newBanner = await newBanner.save();
    console.log("newBanner", newBanner);
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Banner created successfully",
      data: newBanner,
    });
  } catch (error) {
    console.log("error", error);

    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.getAllBanner = async (req, res) => {
  try {
    let banners = await Banner.find({}).populate({
        path: "bull",
        model:"Bull",
        select:"name number"
    }).sort({ created_ts: -1 }).limit(5)

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Banner list retrived successfully",
      data: banners,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      errocode: 5,
      status: false,
      message: "internal server error",
      data: null,
    });
  }
};

exports.editBanner = async (req, res) => {
  try {
    let { bull, bannerId } = req.body;
    if (!bannerId) {
      return res.status(400).json({
        errocode: 4,
        status: false,
        message: "bannerId is required",
        data: null,
      });
    }

    let editbanner = await Banner.findById(bannerId);
    if (!editbanner) {
      return res.status(400).json({
        errocode: 4,
        status: false,
        message: "banner not found",
        data: null,
      });
    }
    editbanner.bull = bull ? bull : editbanner.bull;
    editbanner.image = req.file && req.file.location ? req.file.location : editbanner.image;

    await editbanner.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "breed edit successfully",
      data: editbanner,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      errocode: 5,
      status: false,
      message: "internal server error",
      data: null,
    });
  }
};

exports.DeleteBanner = async (req, res) => {
  try {
    let { bannerId } = req.params;
    if (!bannerId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Banner id should be present",
        data: null,
      });
    let banner = await Banner.findById({ _id: bannerId });
    if (!banner)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Banner not found",
        data: null,
      });
    await Banner.deleteOne({ _id: bannerId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Banner deleted successfully",
      data: null,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.getBannerById = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log("id", id);

    const getData = await Banner.findById(id).populate({
        path: "bull",
        model:"Bull",
        select:"name number"
    })
    

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved banner by id",
      data: getData,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};
