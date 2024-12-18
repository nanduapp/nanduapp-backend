const StaffManagement = require("../models/StaffManagement.model");
const Branch = require("../models/Branch.model");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const UserAddresses = require("../models/UserAddresses.model");
// exports.createStaffManagement = async (req, res) => {
//     try {
//         let { name, number, email, role, branch, startDate, status } = req.body;

//         let StaffMemberExist = await StaffManagement.findOne({ number: number });
//         if (StaffMemberExist)
//             return res.status(403).json({
//                 errorcode: 2,
//                 status: false,
//                 message: "Staff Member Already Exists",
//                 data: null,
//             });

//         let staffMember = new StaffManagement({
//             name,
//             number,
//             email,
//             role,
//             branch,
//             startDate,
//             status,
//         });

//         staffMember = await staffMember.save();
//         if (role === "branch head") {
//             let assignBranchHead = await Branch.findById(branch);

//             if (!assignBranchHead) {
//                 return res.status(404).json({
//                     errorcode: 2,
//                     status: false,
//                     message: "Branch not found",
//                     data: null,
//                 });
//             }

//             const pushBranchInBranchHead = await Branch.findByIdAndUpdate({ _id: staffMember?.branch }, { branchHead: staffMember?._id });

//             return res.status(201).json({
//                 errorcode: 0,
//                 status: true,
//                 message: "Staff Member Added Successfully",
//                 data: { staffMember, pushBranchInBranchHead },
//             });
//         }
//         else if (role === "delivery boy") {
//             const assignDeliveryBoy = await Branch.findById(branch);

//             if (!assignDeliveryBoy) {
//                 return res.status(404).json({
//                     errorCode: 2,
//                     status: false,
//                     message: "Branch not found",
//                     data: null,
//                 });
//             }

//             assignDeliveryBoy.deliveryboy = Array.isArray(staffMember._id) ? staffMember._id : assignDeliveryBoy.staffMember._id;
//             await assignDeliveryBoy.save();
//         }

//     } catch (error) {
//         console.log("error", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: "Internal server error",
//             data: error,
//         });
//     }
// };

exports.createStaffManagement = async (req, res) => {
  try {
    let { name, number, serviceAreas, email, role, branch, startDate, password, status } = req.body;

    let staffMemberExist = await StaffManagement.findOne({ number: number });
    if (staffMemberExist) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Staff Member Already Exists",
        data: null,
      });
    }

    let staffMember = new StaffManagement({
      image: req.file && req.file.location ? req.file.location : null,
      name,
      number,
      email,
      role,
      branch,
      password,
      startDate,
      status,
      serviceAreas: serviceAreas ? JSON.parse(serviceAreas) : [],
    });

    staffMember = await staffMember.save();

    if (role === "branch head") {
      let assignBranchHead = await Branch.findById(branch);

      if (!assignBranchHead) {
        return res.status(404).json({
          errorcode: 2,
          status: false,
          message: "Branch not found",
          data: null,
        });
      }

      assignBranchHead.branchHead = staffMember._id;
      await assignBranchHead.save();

      return res.status(201).json({
        errorcode: 0,
        status: true,
        message: "Branch Head Added Successfully",
        data: { staffMember, assignBranchHead },
      });
    } else if (role === "delivery boy") {
      let assignDeliveryBoy = await Branch.findById(branch);

      if (!assignDeliveryBoy) {
        return res.status(404).json({
          errorcode: 2,
          status: false,
          message: "Branch not found",
          data: null,
        });
      }

      // Ensure deliveryBoys array is initialized
      assignDeliveryBoy.deliveryboy = assignDeliveryBoy.deliveryboy || [];
      assignDeliveryBoy.deliveryboy.push({ deliveryBoyId: staffMember._id });
      await assignDeliveryBoy.save();

      return res.status(201).json({
        errorcode: 0,
        status: true,
        message: "Delivery Boy Added Successfully",
        data: { staffMember, assignDeliveryBoy },
      });
    }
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

exports.getAllStaffManagement = async (req, res) => {
  try {
    let staffManagement = await StaffManagement.find({}).sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      count: staffManagement?.length,
      message: "Get All Staff Management successfully",
      data: staffManagement,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.editStaffManagement = async (req, res) => {
  try {
    let { employeId, name, number, email, role, password, branch, status, serviceAreas } = req.body;

    if (!employeId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Employe Id should be present",
        data: null,
      });

    let updateStaffMemeber = await StaffManagement.findById({ _id: employeId });
    if (!updateStaffMemeber)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Staff member not found",
        data: null,
      });

    updateStaffMemeber.name = name ? name : updateStaffMemeber.name;
    updateStaffMemeber.number = number ? number : updateStaffMemeber.number;
    updateStaffMemeber.email = email ? email : updateStaffMemeber.email;
    updateStaffMemeber.role = role ? role : updateStaffMemeber.role;
    updateStaffMemeber.branch = branch ? branch : updateStaffMemeber.branch;
    updateStaffMemeber.status = status ? status : updateStaffMemeber.status;
    updateStaffMemeber.password = password ? password : updateStaffMemeber.password;
    updateStaffMemeber.serviceAreas = serviceAreas ? JSON.parse(serviceAreas) : updateStaffMemeber.serviceAreas;

    updateStaffMemeber.image = req.file && req.file.location ? req.file.location : updateStaffMemeber.image;

    await updateStaffMemeber.save();

    let assignBranchHead = await Branch.findById(branch);

    if (!assignBranchHead) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Branch not found",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Staff Member Updated Successfully",
      data: { updateStaffMemeber },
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

exports.deleteStaffManagement = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id)
      return res.status(403).json({
        errorCode: 2,
        status: false,
        message: "Employee id should be present",
        data: null,
      });

    const staffMember = await StaffManagement.findById(id);
    if (!staffMember)
      return res.status(404).json({
        errorCode: 2,
        status: false,
        message: "Staff member not found",
        data: null,
      });

    await StaffManagement.deleteOne({ _id: id });

    if (staffMember.role === "branch head") {
      await Branch.findByIdAndUpdate(staffMember.branch, { $unset: { branchHead: "" } });
    } else if (staffMember.role === "delivery boy") {
      const result = await Branch.findByIdAndUpdate(staffMember.branch, { $pull: { deliveryboy: { _id: staffMember._id } } });
      console.log("Update Result:", result);
    }

    return res.status(200).json({
      errorCode: 0,
      status: true,
      message: "Staff Member Deleted",
      data: null,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      errorCode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.LoginDeliveryBoy = async (req, res) => {
  try {
    let { email, password } = req.body;
    let deliveryboy = await StaffManagement.findOne({ email: email });

    if (!deliveryboy) {
      return res.status(200).json({
        errorcode: 2,
        status: false,
        message: "Email doesn't exist",
        data: null,
      });
    }

    if (deliveryboy.password !== password) {
      return res.status(200).json({
        errorcode: 3,
        status: false,
        message: "Incorrect Password",
        data: null,
      });
    }
    const token = jwt.sign({ deliveryBoyId: deliveryboy._id }, process.env.JWT_SECRET, { expiresIn: "300d" });
    const deliveryWithoutPassword = {
      _id: deliveryboy._id,
      // image: existingBranch.image,
      name: deliveryboy.name,
      token,
    };

    // Set cookie with token
    res.cookie(String(deliveryboy._id), token, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 30),
      httpOnly: true,
      sameSite: "lax",
    });

    // Respond with success message and branch data

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "login successful",
      data: deliveryWithoutPassword,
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

exports.getDeliveryBoybyId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Employee id should be present",
        data: null,
      });
    const getData = await StaffManagement.findById(id)
      .populate({
        path: "branch",
        populate: {
          path: "serviceAreas.pincode",
          model: "ServiceArea",
          select: "pincode",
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
        ],
        // options: { sort: { created_ts: -1 } }
      });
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
    const ServiceAreasCounts = getData.branch.serviceAreas.length;
    const ordersCounts = getData.orders.length;

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved delivery boy by id",
      data: {
        ...getData.toObject(),
        orders: populatedOrders,
        counts: {
          serviceAreas: ServiceAreasCounts,
          orders: ordersCounts,
        },
      },
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal Server Error",
      data: null,
    });
  }
};

exports.getStafbyId = async (req, res) => {
  try {
    let { id } = req.params;
    const getData = await StaffManagement.findById(id).populate({
      path: "branch",
      model: "Branch",
      select: "name",
    });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved staff by id",
      data: getData,
    });
  } catch (error) {
    if (error) {
      console.log("error", error.message);
      return res.status(500).json({
        errorcode: 5,
        status: false,
        message: "Internal Server Error",
        data: null,
      });
    }
  }
};

exports.getServiceAreaOfDeliveryBoy = async (req, res) => {
  try {
    let { id } = req.params;

    const getData = await StaffManagement.findById(id)
      .populate([
        {
          path: "serviceAreas",
          model: "ServiceArea",
          select: "pincode",
        },
        {
          path: "branch",
          model: "Branch",
          select: "name",
        },
      ])
      .select("name");

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Service Area of DeliveryBoy Successfully",
      data: getData,
    });
  } catch (error) {
    if (error) {
      console.log("error", error.message);
      return res.status(500).json({
        errorcode: 5,
        status: false,
        message: "Internal Server Error",
        data: null,
      });
    }
  }
};
