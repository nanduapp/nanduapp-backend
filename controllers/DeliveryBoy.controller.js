const Deliveryboy = require("../models/Deliveryboy.model");
// const Branch = require("../models/Branch.model");

// const Deliveryboy= require("../models/DeliveryBoy.model");

exports.createDeliveryBoy = async (req, res) => {
  try {
    let { name, email, number, address } = req.body;

    let newDeliveryboy = new Deliveryboy({
      profilepic: req.file && req.file.location ? req.file.location : null,
      name,
      email,
      number,
      address,
    });

    newDeliveryboy = await newDeliveryboy.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Delivery Boy Added Successfully",
      data: newDeliveryboy,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal Server Error",
      data: error.message,
    });
  }
};

exports.getAllDeliveryBoy = async (req, res) => {
  try {
    const deliveryboys = await Deliveryboy.find()
      .populate([
        {
          path: "branch",
          model: "Branch",
          select: "image name address pincode area city state country totalProducts status",
        },
      ])
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Get All Delivery boys list Sucessfully",
      data: deliveryboys,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: true,
      message: error.message,
      data: error,
    });
  }
};

exports.deleteDeliveryBoy = async (req, res) => {
  try {
    let { id } = req.params;
    if (!id)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "DeliveryBoy id should be present",
        data: null,
      });

    let deliveryBoy = await Deliveryboy.findById({ _id: id });
    if (!deliveryBoy)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "DeliveryBoy not found",
        data: null,
      });

    await Deliveryboy.deleteOne({ _id: id });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "DeliveryBoy deleted successfully",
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

exports.editDeliveryBoy = async (req, res) => {
  try {
    const { deliveryBoyId, name, email, number, address } = req.body;

    if (!deliveryBoyId) {
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "BranchHead Id should be present",
        data: null,
      });
    }

    const editDeliveryBoy = await Deliveryboy.findById(deliveryBoyId);

    if (!editDeliveryBoy) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "DeliveryBoy not found",
        data: null,
      });
    }

    editDeliveryBoy.name = name || editDeliveryBoy.name;
    editDeliveryBoy.profilepic = req.file && req.file.location ? req.file.location : editDeliveryBoy.profilepic;
    editDeliveryBoy.number = number || editDeliveryBoy.number;
    editDeliveryBoy.email = email || editDeliveryBoy.email;
    editDeliveryBoy.address = address || editDeliveryBoy.address;

    await editDeliveryBoy.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Profile edited successfully",
      data: editDeliveryBoy,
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

exports.getDeliveryBoyId = async (req, res) => {
  try {
    const { id } = req.params;
    const getData = await Deliveryboy.findById(id)
      .populate([
        {
          path: "branch",
          model: "Branch",
          select: "image name address pincode area city state country totalProducts status",
        },
      ])
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved all branch head by id",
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

exports.getDeliveryBoyBranchId = async (req, res) => {
  try {
    const { id } = req.params;
    const getData = await Deliveryboy.find({ branch: id }).sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved all delivery boy by branch id",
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

exports.getAllAppointedDeliveryboy = async (req, res) => {
  try {
    let deliveryboyList = await Deliveryboy.find({ status: "appointed" })
      .populate([
        {
          path: "branch",
          model: "Branch",
          select: "image name address pincode area city state country totalProducts deliveryboy status",
        },
      ])
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all delivery Boy List List successfully",
      data: deliveryboyList,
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

exports.getAllNotAppointedDeliveryboy = async (req, res) => {
  try {
    let deliveryBoyList = await Deliveryboy.find({ status: "not appointed" }).sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all delivery Boy List List successfully",
      data: deliveryBoyList,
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

exports.getAllAppointedAndNotAppointedDeliveryboys = async (req, res) => {
  try {
    const { status } = req.body;
    let deliveryboyList;

    if (status === "appointed") {
      deliveryboyList = await Deliveryboy.find({ status: "appointed" })
        .populate([
          {
            path: "branch",
            model: "Branch",
            select: "image name address pincode area city state country totalProducts deliveryboy status",
          },
        ])
        .sort({ created_ts: -1 });
    } else if (status === "not appointed") {
      deliveryboyList = await Deliveryboy.find({ status: "not appointed" }).sort({ created_ts: -1 });
    } else {
      return res.status(400).json({
        errorcode: 1,
        status: false,
        message: "Invalid status provided",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: `Get all ${status} delivery Boy List successfully`,
      data: deliveryboyList,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};
