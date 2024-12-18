const Branch = require("../models/Branch.model");
const BullSemen = require("../models/BullSemen.model");
const User = require("../models/User.model");
const Category = require("../models/Category.model");
const BranchHead = require("../models/BranchHead.model");
const Deliveryboy = require("../models/Deliveryboy.model");
const Order = require("../models/Orders.model");
const ServiceArea = require("../models/ServiceArea.model");
const Semencenter = require("../models/Semencenter.model");
const Breed = require("../models/Breed.model");
const Bull = require("../models/Bull.model");
const Distributioncenter = require("../models/Distributioncenter.model");

// exports.getData = async (req, res) => {
//   try {
//     const Branchcount = await Branch.countDocuments();
//     const BullSemencount = await BullSemen.countDocuments();
//     const Userscount = await User.countDocuments()
//     const Categorycount = await Category.countDocuments()
//     const BranchHeadcount = await BranchHead.countDocuments()
//     const Deliveryboycount = await Deliveryboy.countDocuments()
//     const Ordercount = await Order.countDocuments()
//     const Earningcount = 0
//     const ReviewAndFeedbackcount = 0

//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: "Get Order Data Successfully",
//       data: {
//         Branchcount,
//         BullSemencount,
//         Userscount,
//         Categorycount,
//         BranchHeadcount,
//         Deliveryboycount,
//         Ordercount,
//         Earningcount,
//         ReviewAndFeedbackcount
//       },
//     });
//   } catch (error) {
//     return res.status(204).json({
//       errorcode: 5,
//       status: false,
//       message: error.message,
//       data: error,
//     });
//   }
// };

exports.getData = async (req, res) => {
  try {
    const BranchCount = await Branch.countDocuments();
    // const BullCount = await BullSemen.countDocuments();
    const UsersCount = await User.countDocuments();
    const CategoryCount = await Category.countDocuments();
    const BranchHeadCount = await BranchHead.countDocuments();
    const DeliveryboyCount = await Deliveryboy.countDocuments();
    const OrderCount = await Order.countDocuments();
    const ServiceAreaCount = await ServiceArea.countDocuments();
    const BreedCount = await Breed.countDocuments();
    const semenCentercount = await Semencenter.countDocuments();
    const BullCount = await Bull.countDocuments();
    const DistributionCount = await Distributioncenter.countDocuments();

    // Assuming that there's a field named 'activeQuantity' in BullSemen collection
    const SemenCount = await BullSemen.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$activeQuantity" },
        },
      },
    ]);

    const EarningCount = 0;
    const ReviewAndFeedbackCount = 0;

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Get Order Data Successfully",
      data: {
        BranchCount,

        UsersCount,
        CategoryCount,
        BranchHeadCount,
        DeliveryboyCount,
        OrderCount,
        EarningCount,
        ReviewAndFeedbackCount,
        SemenCount: SemenCount.length > 0 ? SemenCount[0].total : 0,
        ServiceAreaCount,
        semenCentercount,
        BreedCount,
        BullCount,
        DistributionCount,
      },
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
