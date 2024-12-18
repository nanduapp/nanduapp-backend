const ServiceArea = require("../models/ServiceArea.model");

// exports.addServiceArea = async (req, res) => {
//   try {
//     const { pincode, areas } = req.body;
//     let pincodeExist = await ServiceArea.findOne({ pincode: pincode });
//     if (pincodeExist) {
//       return res.status(202).json({
//         errorcode: 2,
//         status: false,
//         message: "Pincode already exists",
//         data: null,
//       });
//     }
//     let serviceArea = new ServiceArea({
//       pincode,
//       // name,
//       areas: areas ? areas : [],
//     });
//     serviceArea = await serviceArea.save();
//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: "Service area added successfully",
//       data: serviceArea,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error.message,
//     });
//   }
// };

exports.addServiceArea = async (req, res) => {
  try {
    const { pincode } = req.body;
    let pincodeExist = await ServiceArea.findOne({ pincode: pincode });
    if (pincodeExist) {
      return res.status(202).json({
        errorcode: 2,
        status: false,
        message: "Pincode already exists",
        data: null,
      });
    }
    let serviceArea = new ServiceArea({
      pincode,
      // name,
      // areas: areas ? areas : [],
    });
    serviceArea = await serviceArea.save();
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Service area added successfully",
      data: serviceArea,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};
exports.getAllPincodes = async (req, res) => {
  try {
    let pincodeList = await ServiceArea.find({}).sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all pincode successfully",
      data: pincodeList,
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


// Assuming you already have your ServiceArea model imported

// Define your search endpoint


exports.deletePincode = async (req, res) => {
  try {
    let { pincodeId } = req.params;
    console.log(req.params, "req.params");
    if (!pincodeId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "pincode id should be present",
        data: null,
      });

    let pincodes = await ServiceArea.findById({ _id: pincodeId });
    console.log(pincodes, "pin");
    if (!pincodes)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "pincode not found",
        data: null,
      });

    await ServiceArea.deleteOne({ _id: pincodeId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "pincode deleted successfully",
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

exports.editServiceArea = async (req, res) => {
  try {
    let { id, areas } = req.body;
    if (!id)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "area Id should be Present",
        data: null,
      });
    let editArea = await ServiceArea.findById(id);
    if (!editArea)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "area not found",
        data: null,
      });
    editArea.areas = areas ? areas : editArea.areas;
    await editArea.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "area edit successfully",
      data: editArea,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

// exports.editServiceArea = async (req, res) => {
//   try {
//     const { pincodeId, areas } = req.body;

//     if (!pincodeId)
//       return res.status(400).json({
//         errorcode: 1,
//         status: false,
//         message: "Pincode ID should be provided",
//         data: null,
//       });

//     let editAreas = await ServiceArea.findById(pincodeId);
//     if (!editAreas) {
//       return res.status(404).json({
//         errorcode: 2,
//         status: false,
//         message: "Service area not found",
//         data: null,
//       });
//     }

//     if (!areas || !Array.isArray(areas)) {
//       return res.status(400).json({
//         errorcode: 3,
//         status: false,
//         message: "Areas should be provided as an array",
//         data: null,
//       });
//     }

//     editAreas.areas.push(...areas);
//     editAreas = await editAreas.save();

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "New areas added to the service area successfully",
//       data: editAreas,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error.message,
//     });
//   }
// };

// exports.searchPincode = async (req, res) => {
//   try {
//     let { query } = req.query;
//     // Convert query to a number if it's not already
//     query = parseInt(query);

//     const foundPincode = await ServiceArea.find({
//       pincode: query
//     })

//     const searchData = {
//       pincode: foundPincode
//     };

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "Pincode search successful",
//       data: searchData
//     });
//   } catch (error) {
//     console.log("Error:", error.message);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Error searching pincode",
//       data: error.message
//     });
//   }
// };

exports.searchPincode = async (req, res) => {
  try {
    let { query } = req.query;

    query = parseInt(query);

    const foundPincode = await ServiceArea.findOne({
      pincode: query,
    });

    if (!foundPincode) {
      return res.status(200).json({
        errorcode: 1,
        status: false,
        message: "Pincode not found",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Pincode search successful",
      data: foundPincode, 
    });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Error searching pincode",
      data: error.message,
    });
  }
};
