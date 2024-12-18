const Breedinsemencenter = require("../models/Breedinsemencenter.model");
const Bull = require("../models/Bull.model");
const Bullinsemencenter = require("../models/Bullinsemencenter.model");
const Offer = require("../models/Offer.model");
const User = require("../models/User.model");
const ReviewAndFeedback = require("../models/ReviewAndFeedback.model");
const Semencenter = require("../models/Semencenter.model");
const { sendNotification } = require("../firebase/notification");
const userNotification = require("../models/userNotification.model");

const getAllUserTokens = async () => {
  try {
    const users = await User.find({ fcmToken: { $exists: true, $ne: null } }).select("fcmToken");
    console.log("Users:", users); // Log the users to see their structure
    return users;
    // return userTokens;
  } catch (error) {
    console.error("Error fetching user tokens:", error);
    return [];
  }
};
exports.createBull = async (req, res) => {
  try {
    let { name, number, description, parentDetail, totalQuantity, price, childrendetail, isvip, isadvertise, breed, semen } = req.body;
    let bullexits = await Bull.findOne({ name: name });
    if (bullexits) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull already exists",
        data: null,
      });
    }
    let bull = new Bull({
      image: req.file && req.file.location ? req.file.location : null,

      name,
      number,
      description,
      parentDetail,
      totalQuantity,
      price,
      childrendetail,
      activeQuantity: totalQuantity,
      isvip,
      isadvertise,
      breed,
      semen,
    });
    bull = await bull.save();

    let breedInSemenCenter = await Breedinsemencenter.findOne({ breed: breed });

    if (breedInSemenCenter) {
      if (!breedInSemenCenter.semen.includes(semen)) {
        breedInSemenCenter.semen.push(semen);
      }

      if (!breedInSemenCenter.bulls.includes(bull._id)) {
        breedInSemenCenter.bulls.push(bull._id);
      }

      await breedInSemenCenter.save();
    } else {
      breedInSemenCenter = new Breedinsemencenter({
        breed: breed,
        semen: [semen],
        bulls: [bull._id],
      });
      await breedInSemenCenter.save();
    }

    let bullInSemenCenter = await Bullinsemencenter.findOne({ semen: semen });
    if (bullInSemenCenter) {
      if (!bullInSemenCenter.bulls.includes(bull._id)) {
        bullInSemenCenter.bulls.push(bull._id);
        await bullInSemenCenter.save();
      }
    } else {
      bullInSemenCenter = new Bullinsemencenter({
        semen: semen,
        bulls: [bull._id],
      });
      await bullInSemenCenter.save();
    }
    await bullInSemenCenter.save();

    const userTokens = await getAllUserTokens();
    console.log("User Tokenaas:", userTokens);
    const notificationPromises = userTokens.map(async (user) => {
      console.log("User:", user);
      console.log("User FCM Token:", user.fcmToken);
      await sendNotification(user.fcmToken, "YAY🤩🤩🥳!! New Bull Added 🐂 ", `A new bull named ${bull.name} has been added go and check it out.`, bull._id);

      const notification = {
        title: "New Bull Added",
        body: `A new bull named ${bull.name} has been added go and check it out.`,
        bullId: bull._id,
      };

      await User.findByIdAndUpdate(user.id, { $push: { notifications: notification } });
    });
    await Promise.all(notificationPromises);

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull  added successfully",
      data: bull,
    });
  } catch (error) {
    console.error("Error creating Bull Semen:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getAllbull = async (req, res) => {
  try {
    let bullist = await Bull.find({})
      .populate({
        path: "breed",
        select: "name",
      })
      .populate({
        path: "semen",
        select: "name",
      })
      .populate({
        path: "reviews",
        select: "links",
      })

      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all Bull successfully",
      data: bullist,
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

exports.getIsvipbulls = async (req, res) => {
  try {
    let bullist = await Bull.find({ isvip: "yes" })
      .populate({
        path: "breed",
        select: "name",
      })
      .populate({
        path: "semen",
        select: "name",
      })

      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all Bull successfully",
      data: bullist,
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
exports.deleteBull = async (req, res) => {
  try {
    let { bullId } = req.params;
    if (!bullId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "breed id should be present",
        data: null,
      });

    let bull = await Bull.findById({ _id: bullId });
    if (!bull)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "bull not found",
        data: null,
      });
    await ReviewAndFeedback.deleteMany({ bull: bullId });
    let offers = await Offer.find({ bull: bullId });
    if (offers.length > 0) {
      await Offer.deleteMany({ bull: bullId });
    }
    await Bull.deleteOne({ _id: bullId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull deleted successfully",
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
exports.getBullbyId = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log("id", id);

    const getData = await Bull.findById(id)
      .populate({
        path: "breed",
        select: "name",
      })
      .populate({
        path: "semen",
        select: "name",
      })
      .populate({
        path: "offer",
      });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved bull by id",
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
exports.editBull = async (req, res) => {
  try {
    let { bullId, name, number, description, parentDetail, totalQuantity, activeQuantity, price, childrendetail, isvip, isadvertise, breed, semen } = req.body;
    if (!bullId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "bull Id should be Present",
        data: null,
      });
    let editBull = await Bull.findById(bullId);
    if (!editBull)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Bull not found",
        data: null,
      });

    editBull.name = name ? name : editBull.name;
    editBull.number = number ? number : editBull.number;
    editBull.parentDetail = parentDetail || editBull.parentDetail;
    editBull.childrendetail = childrendetail || editBull.childrendetail;

    editBull.description = description || editBull.description;
    // editBull.totalQuantity = totalQuantity || editBull.totalQuantity;
    editBull.activeQuantity = totalQuantity || editBull.activeQuantity;
    editBull.price = price || editBull.price;
    editBull.isvip = isvip || editBull.isvip;
    editBull.isadvertise = isadvertise || editBull.isadvertise;
    editBull.breed = breed || editBull.breed;
    editBull.semen = semen || editBull.semen;

    editBull.image = req.file && req.file.location ? req.file.location : editBull.image;
    await editBull.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "breed edit successfully",
      data: editBull,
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

exports.searchBull = async (req, res) => {
  try {
    let { query } = req.query;
    const findBull = await Bull.find({
      $or: [{ name: { $regex: new RegExp(query, "i") } }, { number: { $regex: new RegExp(query, "i") } }],
    });
    console.log(req.query);
    //  const findBull = await Bull.findOne({ number: query });
    // const findBull = await Bull.findOne({ number: { $regex: new RegExp(`^${query}$`) } });
    console.log("Found Bull:", findBull);
    // const findBull=await Bull.findOne({name:query})
    if (!findBull) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Bull not found",
        data: null,
      });
    }
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull search successful",
      data: findBull,
    });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Error searching bull",
      data: error.message,
    });
  }
};
