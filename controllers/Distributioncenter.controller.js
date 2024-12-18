const Branch = require("../models/Branch.model");
// const Bull = require("../models/Bull.model");
const Bull = require("../models/Bull.model");
// const DistributioncenterModel = require("../models/Distributioncenter.model");
const Distributioncenter = require("../models/Distributioncenter.model");
const { Types: { ObjectId } } = require('mongoose');
const TransactionHistory = require("../models/TransactionHistory.model");
// exports.createDistribution = async (req, res) => {
//   try {
//     let { bull, branch, quantity } = req.body;
//     if (!bull || !branch) {
//       return res.status(404).json({
//         errorcode: 1,
//         status: false,
//         message: "bull and branch should be present",
//         data: null,
//       });
//     }
//     // let selectedBull = await Bull.findById(bull);
//     // if (!selectedBull) {
//     //   return res.status(404).json({
//     //     errorcode: 2,
//     //     status: false,
//     //     message: "Bull not found",
//     //     data: null,
//     //   });
//     // }

//     // if (selectedBull.quantity < quantity) {
//     //   return res.status(400).json({
//     //     errorcode: 3,
//     //     status: false,
//     //     message: "Quantity exceeds available quantity for the bull",
//     //     data: null,
//     //   });
//     // }

//     // selectedBull.quantity -= quantity;
//     // await selectedBull.save();

//     let distributioncenter = new Distributioncenter({
//       bull,
//       branch,
//       quantity,
//     });
//     distributioncenter = await distributioncenter.save();
//     return res.status(200).json({
//       errorcode: 0,
//       status: true,
//       message: "distribution center created successfully",
//       data: distributioncenter,
//     });
//   } catch (error) {
//     console.error("Error :", error);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error.message,
//     });
//   }
// };
exports.manageInventory = async (req, res) => {
  try {
      const { branch, bull, quantity, operation } = req.body;
console.log(req.body,"ree")
      // Validate input data
      if (!branch || !bull || !quantity || quantity <= 0 || !operation) {
          return res.status(400).json({
              errorcode: 1,
              status: false,
              message: "Invalid input data",
              data: null,
          });
      }

      // Determine the operation to perform
      const isAddOperation = operation.toLowerCase() === "add";
      const isDeductOperation = operation.toLowerCase() === "deduct";

      if (!isAddOperation && !isDeductOperation) {
          return res.status(400).json({
              errorcode: 2,
              status: false,
              message: "Invalid operation. Supported operations are 'add' and 'deduct'.",
              data: null,
          });
      }

      // Update Branch collection
      const branchUpdate = {
          $push: {
              totalProducts: {
                  bullId: new ObjectId(bull),
                  quantity: isAddOperation ? quantity : -quantity,
                  operation: isAddOperation ? 'add' : 'deduct',
              },
          },
      };
      const updatedActiveQuantity = isAddOperation ? -quantity : +quantity;

      // Update BullSemen collection
      const bullSemenUpdate = {
        $inc: { activeQuantity: updatedActiveQuantity },
          $push: {
              history: {
                  date: new Date(),
                  quantity: isAddOperation ? -quantity : +quantity,
                  branch: branch,
                  bull: bull,
                  operation: isAddOperation ? 'deduct' : 'add',
              },
          },
      };

      // Perform updates based on the operation
      const updatedBranch = await Branch.findByIdAndUpdate({ _id: branch }, branchUpdate, { new: true });
      const updatedProduct = await Bull.findByIdAndUpdate({ _id: bull }, bullSemenUpdate, { new: true });

      // Create Inventory entry
      const manage = new Distributioncenter({
          branch,
          bull,
          quantity,
          operation: isAddOperation ? 'add' : 'deduct',
      });

      // Save Manage entry
      await manage.save();
      console.log(manage,"manage")

      // Create Inventory entry
      const saveBranchHistory = new TransactionHistory({
          branch,
          bull,
          quantity,
          operation,
      });

      // Save Manage entry
      await saveBranchHistory.save();

      return res.status(201).json({
          errorcode: 0,
          status: true,
          message: "Manage added successfully",
          data: saveBranchHistory,
      });
  } catch (error) {
      console.error("Error:", error.message);
      return res.status(500).json({
          errorcode: 5,
          status: false,
          message: "Internal server error",
          data: null,
      });
  }
};
exports.getAlldistribution = async (req, res) => {
  try {
    let distributioncenters = await Distributioncenter.find({})
      .populate({
        path: "bull",
        select: "name",
      })
      .populate({
        path: "branch",
        select: "name",
      })
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all distribution centers",
      data: distributioncenters,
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

exports.deleteDistribution = async (req, res) => {
  try {
    let { distributionId } = req.params;
    if (!distributionId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "distribution id should be present",
        data: null,
      });

    let distribution = await Distributioncenter.findById({ _id: distributionId });
    if (!distribution)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "distribution not found",
        data: null,
      });

    await Distributioncenter.deleteOne({ _id: distributionId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "distribution deleted successfully",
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

exports.editDistribution = async (req, res) => {
  try {
    let { distributionId, bull, branch, quantity, operation } = req.body;
    if (!distributionId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "distribution Id should be Present",
        data: null,
      });
    let editDistribution = await Distributioncenter.findById(distributionId);
    if (!editDistribution)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Distribution not found",
        data: null,
      });

    editDistribution.branch = branch ? branch : editDistribution.branch;
    editDistribution.bull = bull ? bull : editDistribution.bull;
    if (quantity && operation) {
      quantity = Number(quantity);
      if (operation === "add") {
        editDistribution.quantity += quantity;
      } else if (operation === "deduct") {
        editDistribution.quantity -= quantity;
      }
    }
    // let selectedBull = await Bull.findById(editDistribution.bull);
    // if (!selectedBull) {
    //   return res.status(404).json({
    //     errorcode: 4,
    //     status: false,
    //     message: "Bull not found",
    //     data: null,
    //   });
    // }
    // if (operation === "add") {
    //   selectedBull.quantity += quantity;
    // } else if (operation === "deduct") {
    //   selectedBull.quantity -= quantity;
    // }
    // await selectedBull.save();
    await editDistribution.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "breed edit successfully",
      data: editDistribution,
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
