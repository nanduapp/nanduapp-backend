const Bull = require("../models/Bull.model");
const Offer = require("../models/Offer.model");

exports.CreateOffer = async (req, res) => {
  try {
    let { bullId, discount, PackQuantity } = req.body;

    // Check if the bull exists
    let bulldata = await Bull.findById(bullId);
    if (!bulldata) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Bull not found",
        data: null,
      });
    }

    // Check if an offer with the same PackQuantity already exists for this bull
    const existingOffer = await Offer.findOne({ bullId, PackQuantity });
    if (existingOffer) {
      return res.status(201).json({
        errorcode: 2,
        status: false,
        message: "An offer with the same PackQuantity already exists for this bull",
        data: null,
      });
    }

    // Create the offer
    let offer = new Offer({ bullId, discount, PackQuantity });
    offer = await offer.save();

    // Update the bull data with the new offer
    bulldata.offer.push(offer._id);
    await bulldata.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Offer added successfully",
      data: offer,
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

exports.getAllOffers = async (req, res) => {
  try {
    let list = await Offer.find({})
      .populate({
        path: "bullId",
        model: Bull,
        select: "name number",
      })
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all offers successfully",
      data: list,
    });
  } catch (error) {
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: null,
    });
  }
};

exports.DeleteOffer = async (req, res) => {
  try {
    let { id } = req.params;
    if (!id)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "offer id should be present",
        data: null,
      });

    let data = await Offer.findByIdAndDelete(id);
    if (!data)
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Offer not found",
        data: null,
      });
    await data.deleteOne({ _id: id });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Offer deleted successfully",
      data: null,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.editOffer = async (req, res) => {
  try {
    let { bullId, offerId, discount, PackQuantity } = req.body;
    if (!offerId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "offer Id should be Present",
        data: null,
      });
    let editDisount = await Offer.findById(offerId);
    if (!editDisount)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "offer not found",
        data: null,
      });
    editDisount.bullId = bullId ? bullId : editDisount.bullId;
    editDisount.discount = discount ? discount : editDisount.discount;
    editDisount.PackQuantity = PackQuantity ? PackQuantity : editDisount.PackQuantity;
    await editDisount.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "offer edit successfully",
      data: editDisount,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};
