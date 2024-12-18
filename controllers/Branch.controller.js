const Branch = require("../models/Branch.model");
const BranchHead = require("../models/BranchHead.model");
const BullSemen = require("../models/BullSemen.model");
const Deliveryboy = require("../models/Deliveryboy.model");
const ServiceArea = require("../models/ServiceArea.model");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const UserAddresses = require("../models/UserAddresses.model");

exports.getAllBranch = async (req, res) => {
  try {
    let branchList = await Branch.find({})
      .populate({
        path: "serviceAreas",
        populate: {
          path: "pincode",
          model: "ServiceArea",
          select: "pincode",
        },
      })
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all Branches successfully",
      data: branchList,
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

exports.createBranch = async (req, res) => {
  try {
    const { name, address, pincode, area, city, state, country, status, email, password, number, serviceAreas } = req.body;

    let branchExist = await Branch.findOne({ name: name });
    if (branchExist)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Branch Name already in use",
        data: null,
      });

    const branch = new Branch({
      image: req.file && req.file.location ? req.file.location : null,
      name,
      address,
      pincode,
      area,
      city,
      state,
      country,
      email,
      password,
      number,
      //  serviceAreas: serviceAreas || [],
      // serviceAreas,
      serviceAreas: serviceAreas ? JSON.parse(serviceAreas) : [],
      status,
    });

    await branch.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Branch added successfully",
      data: branch,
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

// exports.getAllBranch = async (req, res) => {
//   try {
//     let branchList = await Branch.find({}).lean();

//     for (let i = 0; i < branchList.length; i++) {
//       const branch = branchList[i];

//       branch.branchHead = await BranchHead.findById(branch.branchHead);

//       const deliveryboyCount = await Deliveryboy.countDocuments({
//         branch: branch._id,
//       });
//       const bullSemenCount = await BullSemen.countDocuments({
//         branch: branch._id,
//       });

//       branch.deliveryboyCount = deliveryboyCount;
//       branch.bullSemenCount = bullSemenCount;
//     }

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "Get all Branch successfully",
//       data: branchList,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

// exports.getAllBranch = async (req, res) => {
//   try {
//     const branchList = await Branch.find({}).lean();

//     for (let i = 0; i < branchList.length; i++) {
//       const branch = branchList[i];

//       branch.branchHead = await BranchHead.findById(branch.branchHead);

//       // const deliveryboyCount = await Deliveryboy.countDocuments({
//       //   branch: branch._id,
//       // });
//       // const bullSemenCount = await BullSemen.countDocuments({
//       //   branch: branch._id,
//       // });

//       // branch.deliveryboyCount = deliveryboyCount;
//       // branch.bullSemenCount = bullSemenCount;

//       // for total deliveryBoy
//       const deliveryBoy = branch.deliveryboy.map((db) => ({
//         deliveryBoyId: db.deliveryBoyId,
//       }));

//       const deliveryBoyId = deliveryBoy.map((db) => db.deliveryBoyId);

//       const populatedTotalDeliveryBoy = await Deliveryboy.find({ _id: { $in: deliveryBoyId } })
//         .lean()
//         .select("profilepic name email number address dateofjoining status");

//       branch.deliveryboy = populatedTotalDeliveryBoy.map((db) => ({
//         deliveryboyDetail: db,
//       }));

//       // for total inventory
//       const productDetails = branch.totalProducts.map((product) => ({
//         productId: product.productId,
//         quantity: product.quantity,
//       }));

//       const productIds = productDetails.map((product) => product.productId);

//       const populatedTotalProducts = await BullSemen.find({ _id: { $in: productIds } })
//         .lean()
//         .select("profilepic images name bullNumber description parentDetails price availability isVip isAdvertise children category")
//         .populate({
//           path: "category",
//           select: "name description",
//           options: { lean: true },
//         });

//       branch.totalProducts = populatedTotalProducts.map((product) => ({
//         bullSemenDetail: product,
//         quantity: productDetails.find((item) => item.productId.toString() === product._id.toString()).quantity,
//       }));
//     }

//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "Get all Branch successfully",
//       data: branchList,
//     });
//   } catch (error) {
//     console.log("error", error.message);
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

exports.getBranchById = async (req, res) => {
  try {
    const { id } = req.params;

    const getData = await Branch.findById(id)
      .populate({
        path: "serviceAreas",
        populate: {
          path: "pincode",
          model: "ServiceArea",
          select: "pincode areas",
        },
      })
      .populate({
        path: "deliveryboy",
        populate: {
          path: "deliveryBoyId",
          model: "StaffManagement",
          select: "name number email startDate",
        },
      })
      .populate({
        path: "totalProducts",
        populate: {
          path: "bullId",
          model: "Bull",
          select: "name number",
        },
      })
      .populate({
        path: "orders",
        populate: [
          {
            path: "user",
            model: "User",
            select: "name email number",
          },
          {
            path: "products.bullId",
            model: "Bull",
            select: "name number",
          },
          {
            path: "products.offer",
            model: "Offer",
            select: "discount PackQuantity",
          },
          {
            path: "deliveryboy",
            model: "StaffManagement",
            select: "name",
          },
        ],
      });

    // Populate the address for each order
    const populatedOrders = await Promise.all(
      getData.orders.map(async (order) => {
        // Check if the order has an address
        if (order.address) {
          // Find the specific address for the order
          const userAddress = await UserAddresses.findOne({ "addresses._id": order.address }, { "addresses.$": 1 }).exec();

          // Check if the address exists
          const address = userAddress ? userAddress.addresses[0] : null;

          return {
            ...order.toObject(),
            address: address ? address.toObject() : null,
          };
        } else {
          return order.toObject();
        }
      })
    );
    const serviceAreaCount = getData.serviceAreas.length;
    const totalProductCount = getData.totalProducts.length;
    const deliveryboyCount = getData.deliveryboy.length;
    const ordersCount = getData.orders.length;

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved Branch by id",
      data: {
        ...getData.toObject(),
        orders: populatedOrders,
        counts: {
          serviceAreas: serviceAreaCount,
          totalProducts: totalProductCount,
          deliveryboy: deliveryboyCount,
          orders: ordersCount,
        },
      },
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
exports.editBranch = async (req, res) => {
  try {
    let { branchId, name, address, pincode, area, city, state, country, status, email, password, serviceAreas } = req.body;
    if (!branchId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "branch id should be present",
        data: null,
      });
    let editBranch = await Branch.findById(branchId);
    if (!editBranch)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "branch not found",
        data: null,
      });
    editBranch.name = name ? name : editBranch.name;
    editBranch.address = address ? address : editBranch.address;
    editBranch.pincode = pincode ? pincode : editBranch.pincode;
    editBranch.area = area ? area : editBranch.area;
    editBranch.city = city ? city : editBranch.city;
    editBranch.state = state ? state : editBranch.state;
    editBranch.country = country ? country : editBranch.country;
    editBranch.status = status ? status : editBranch.status;
    editBranch.email = email ? email : editBranch.email;
    editBranch.password = password ? password : editBranch.password;
    editBranch.serviceAreas = serviceAreas ? JSON.parse(serviceAreas) : editBranch.serviceAreas;
    editBranch.image = req.file && req.file.location ? req.file.location : editBranch.image;
    await editBranch.save();

    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "branch edit successfully",
      data: editBranch,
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

exports.deleteBranch = async (req, res) => {
  try {
    let { branchId } = req.params;
    if (!branchId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Branch id should be present",
        data: null,
      });

    let branch = await Branch.findById({ _id: branchId });
    if (!branch)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });

    await Branch.deleteOne({ _id: branchId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Branch deleted successfully",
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

exports.assignBranchHead = async (req, res) => {
  try {
    const { branchId, branchHeadId } = req.body;

    if (!branchId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Branch id should be present",
        data: null,
      });
    }

    let editBranch = await Branch.findById(branchId);

    if (!editBranch) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    editBranch.branchHead = branchHeadId ? branchHeadId : editBranch.branchHead;
    await editBranch.save();

    if (editBranch.branchHead) {
      const pushBranchInBranchHead = await BranchHead.findByIdAndUpdate({ _id: editBranch.branchHead }, { branch: editBranch._id, status: "appointed", dateofjoining: Date.now() });

      return res.status(201).json({
        errorcode: 0,
        status: true,
        message: "Branch assigned to branch head successfully",
        data: { editBranch, pushBranchInBranchHead },
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Branch edited successfully",
      data: editBranch,
    });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.assignDeliveryBoy = async (req, res) => {
  try {
    const { branchId, deliveryboy } = req.body;

    if (!branchId) {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Branch ID should be present",
        data: null,
      });
    }

    const editBranch = await Branch.findById(branchId);

    if (!editBranch) {
      return res.status(404).json({
        errorCode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    editBranch.deliveryboy = Array.isArray(deliveryboy) ? deliveryboy : editBranch.deliveryboy;
    await editBranch.save();

    if (editBranch.deliveryboy.length > 0) {
      const deliveryBoyIds = editBranch.deliveryboy.map((obj) => obj.deliveryBoyId);
      const pushBranchInDeliveryboy = await Deliveryboy.updateMany({ _id: { $in: deliveryBoyIds } }, { branch: editBranch._id, status: "appointed", dateofjoining: Date.now() });

      return res.status(201).json({
        errorCode: 0,
        status: true,
        message: "Branch assigned to delivery boys successfully",
        data: { editBranch, pushBranchInDeliveryboy },
      });
    }

    return res.status(200).json({
      errorCode: 0,
      status: false,
      message: "Branch edited successfully",
      data: editBranch,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.removeDeliveryBoy = async (req, res) => {
  try {
    const { branchId, deliveryBoyIds } = req.body;

    if (!branchId || !deliveryBoyIds || !Array.isArray(deliveryBoyIds) || deliveryBoyIds.length === 0) {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Branch ID and an array of Delivery Boy IDs should be present",
        data: null,
      });
    }

    const editBranch = await Branch.findById(branchId);

    if (!editBranch) {
      return res.status(404).json({
        errorCode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    const updatedDeliveryBoys = editBranch.deliveryboy.filter((obj) => !deliveryBoyIds.includes(obj.deliveryBoyId.toString()));
    editBranch.deliveryboy = updatedDeliveryBoys;
    await editBranch.save();

    const removedDeliveryBoys = await Deliveryboy.updateMany({ _id: { $in: deliveryBoyIds } }, { branch: null, status: "not appointed", dateofjoining: null });

    return res.status(200).json({
      errorCode: 0,
      status: true,
      message: "Delivery boys removed from branch successfully",
      data: { editBranch, removedDeliveryBoys },
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.removeBranchHead = async (req, res) => {
  try {
    const { branchId, branchHeadId } = req.body;

    if (!branchId || !branchHeadId) {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Both Branch ID and Branch Head ID should be present",
        data: null,
      });
    }

    const editBranch = await Branch.findById(branchId);

    if (!editBranch) {
      return res.status(404).json({
        errorCode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    // Check if the provided branchHeadId matches the actual branch head
    if (branchHeadId !== editBranch.branchHead.toString()) {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Provided Branch Head ID does not match the current branch head",
        data: null,
      });
    }

    // Remove the branch head from the branch
    editBranch.branchHead = null;
    await editBranch.save();

    // Update the branch head's details
    const removedBranchHead = await BranchHead.findByIdAndUpdate(branchHeadId, { branch: null, status: "not appointed", dateofjoining: null });

    return res.status(200).json({
      errorCode: 0,
      status: true,
      message: "Branch head removed from branch successfully",
      data: null,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.manageBranchHead = async (req, res) => {
  try {
    const { branchId, branchHeadId, action } = req.body;

    if (!branchId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Branch id should be present",
        data: null,
      });
    }

    let branch = await Branch.findById(branchId);

    if (!branch) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    if (action === "assign") {
      // Assign Branch Head
      branch.branchHead = branchHeadId ? branchHeadId : branch.branchHead;
      await branch.save();

      if (branch.branchHead) {
        const pushBranchInBranchHead = await BranchHead.findByIdAndUpdate({ _id: branch.branchHead }, { branch: branch._id, status: "appointed", dateofjoining: Date.now() });

        return res.status(201).json({
          errorcode: 0,
          status: true,
          message: "Branch assigned to branch head successfully",
          data: [branch],
        });
      }
    } else if (action === "remove") {
      // Remove Branch Head
      const removedBranchHeadId = branch.branchHead;

      branch.branchHead = null;
      await branch.save();

      if (removedBranchHeadId) {
        const resetBranchHead = await BranchHead.findByIdAndUpdate({ _id: removedBranchHeadId }, { branch: null, status: "not appointed", dateofjoining: null });

        return res.status(200).json({
          errorcode: 0,
          status: true,
          message: "Branch head removed successfully",
          data: [branch],
        });
      }
    } else {
      return res.status(400).json({
        errorcode: 2,
        status: false,
        message: "Invalid action. Use 'assign' or 'remove'",
        data: null,
      });
    }
    // Populate branchHead in the response for the "Branch edited successfully" case
    branch = await branch.populate("branchHead").execPopulate();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Branch edited successfully",
      data: [branch],
    });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.manageDeliveryBoys = async (req, res) => {
  try {
    const { branchId, deliveryboy, action } = req.body;

    if (!branchId) {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Branch ID should be present",
        data: null,
      });
    }

    const branch = await Branch.findById(branchId);

    if (!branch) {
      return res.status(404).json({
        errorCode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    if (action === "assign") {
      // Assign Delivery Boys
      branch.deliveryboy = Array.isArray(deliveryboy) ? deliveryboy.map((id) => new mongoose.Types.ObjectId(id)) : branch.deliveryboy;
      await branch.save();

      if (branch.deliveryboy.length > 0) {
        const pushBranchInDeliveryboy = await Deliveryboy.updateMany({ _id: { $in: branch.deliveryboy } }, { branch: branch._id, status: "appointed", dateofjoining: Date.now() });

        return res.status(201).json({
          errorCode: 0,
          status: true,
          message: "Branch assigned to delivery boys successfully",
          data: branch,
        });
      }
    } else if (action === "remove") {
      // Remove Delivery Boys
      const { deliveryboy } = req.body;

      if (!deliveryboy || !Array.isArray(deliveryboy) || deliveryboy.length === 0) {
        return res.status(400).json({
          errorCode: 2,
          status: false,
          message: "An array of Delivery Boy IDs should be present for removal",
          data: null,
        });
      }

      const updatedDeliveryBoys = branch.deliveryboy.filter((obj) => !deliveryboy.includes(obj.toString()));
      branch.deliveryboy = updatedDeliveryBoys;
      await branch.save();

      const removedDeliveryBoys = await Deliveryboy.updateMany({ _id: { $in: deliveryboy.map((id) => new mongoose.Types.ObjectId(id)) } }, { branch: null, status: "not appointed", dateofjoining: null });

      return res.status(200).json({
        errorCode: 0,
        status: true,
        message: "Delivery boys removed from branch successfully",
        data: branch,
      });
    } else {
      return res.status(400).json({
        errorCode: 2,
        status: false,
        message: "Invalid action. Use 'assign' or 'remove'",
        data: null,
      });
    }

    return res.status(200).json({
      errorCode: 0,
      status: false,
      message: "Branch edited successfully",
      data: branch,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.loginBranch = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Branch Login body", req.body);

    // Find the branch with the given email
    let existingBranch = await Branch.findOne({ email: email });

    // If branch with the given email doesn't exist, return error
    if (!existingBranch) {
      return res.status(200).json({
        errorcode: 2,
        status: false,
        message: "Email doesn't exist",
        data: null,
      });
    }

    // Check if the provided password matches the stored password
    if (existingBranch.password !== password) {
      return res.status(200).json({
        errorcode: 3,
        status: false,
        message: "Incorrect Password",
        data: null,
      });
    }

    // Generate JWT token
    const token = jwt.sign({ branchid: existingBranch._id }, process.env.JWT_SECRET, { expiresIn: "300d" });

    // Remove password from the branch object and add token
    const branchWithoutPassword = {
      _id: existingBranch._id,
      image: existingBranch.image,
      name: existingBranch.name,
      token,
    };

    // Set cookie with token
    res.cookie(String(existingBranch._id), token, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 30),
      httpOnly: true,
      sameSite: "lax",
    });

    // Respond with success message and branch data
    const loginMessage = `Branch login successful`;
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: loginMessage,
      data: branchWithoutPassword,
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

exports.searchBranch = async (req, res) => {
  try {
    let { query } = req.query;

    // Find the breed by its name (case-insensitive)
    const findBranch = await Branch.findOne({ name: { $regex: new RegExp(query, "i") } });

    // const findBranch=await Branch.findOne({name:query})
    if (!findBranch) {
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Branch search successful",
      data: findBranch,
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

exports.getDeliveryBoyById = async (req, res) => {
  try {
    const { deliveryBoyId } = req.params;

    // Find the branch containing the delivery boy by their ID
    const branch = await Branch.findOne({ "deliveryboy.deliveryBoyId": deliveryBoyId });

    if (!branch) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Delivery boy not found",
        data: null,
      });
    }

    // Find the delivery boy within the branch
    const deliveryBoy = branch.deliveryboy.find((db) => db.deliveryBoyId.toString() === deliveryBoyId);

    if (!deliveryBoy) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Delivery boy not found in this branch",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Delivery boy found",
      data: deliveryBoy,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.getServiceAreasByBranchId = async (req, res) => {
  try {
    let { branchId } = req.params;

    let branchList = await Branch.findById(branchId)
      .populate({
        path: "serviceAreas",
        populate: {
          path: "pincode",
          model: "ServiceArea",
          select: "pincode",
        },
      })
      .select("name email")
      .lean();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get  Service Areas By Branch Id successfully",
      data: branchList,
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};
