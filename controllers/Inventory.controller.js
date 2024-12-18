const Inventory = require("../models/Inventory.model");
const Branch = require("../models/Branch.model")
const BullSemen = require("../models/BullSemen.model")
const { Types: { ObjectId } } = require('mongoose');
const TransactionHistory = require("../models/TransactionHistory.model")



// exports.manageInventory = async (req, res) => {
//     try {
//         let { branch, product, quantity } = req.body;

//         let manage = new Inventory({
//             branch, product, quantity
//         });

//         const pushProductInBranch = await Branch.findByIdAndUpdate(
//             { _id: branch },
//             {
//                 $push: {
//                     totalProducts: {
//                         productId: new ObjectId(product),
//                         quantity: quantity
//                     }
//                 }
//             },
//             { new: true }
//         );

//         const productToUpdate = await Product.findById(product);

//         if (!productToUpdate) {
//             throw new Error("Product not found");
//         }

//         const activeQuantityInProduct = productToUpdate.activeQuantity;

//         // Subtract quantity from activeQuantity
//         const newActiveQuantity = activeQuantityInProduct - quantity;

//         // Update Product with new activeQuantity
//         await Product.findByIdAndUpdate(
//             { _id: product },
//             { $set: { activeQuantity: newActiveQuantity } },
//             { new: true }
//         );

//         manage = await manage.save();

//         return res.status(201).json({
//             errorcode: 0,
//             status: true,
//             message: "manage added successfully",
//             data: { manage, pushProductInBranch, activeQuantityInProduct: newActiveQuantity },
//         });
//     } catch (error) {
//         console.log("error", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: error.message,
//             data: error,
//         });
//     }
// };


// exports.manageInventory = async (req, res) => {
//     try {
//         let { branch, product, quantity } = req.body;

//         let manage = new Inventory({
//             branch, product, quantity
//         });

//         const pushProductInBranch = await Branch.findByIdAndUpdate(
//             { _id: branch },
//             {
//                 $push: {
//                     totalProducts: {
//                         productId: new ObjectId(product),
//                         quantity: quantity
//                     }
//                 }
//             },
//             { new: true }
//         );

//         const productToUpdate = await Product.findById(product);

//         if (!productToUpdate) {
//             throw new Error("Product not found");
//         }

//         const activeQuantityInProduct = productToUpdate.activeQuantity;

//         // Subtract quantity from activeQuantity
//         const newActiveQuantity = activeQuantityInProduct - quantity;

//         // Update Product with new activeQuantity
//         await Product.findByIdAndUpdate(
//             { _id: product },
//             { $set: { activeQuantity: newActiveQuantity } },
//             { new: true }
//         );

//         // Add the transaction to the history array
//         const transaction = {
//             date: new Date(),
//             quantity: -quantity, // Negative quantity indicates a deduction
//         };

//         await Product.findByIdAndUpdate(
//             { _id: product },
//             { $push: { history: transaction } },
//             {
//                 $push: {
//                     history: {
//                         branch: new ObjectId(branch),
//                         quantity: quantity
//                     }
//                 }
//             },
//             { new: true }
//         );

//         manage = await manage.save();

//         return res.status(201).json({
//             errorcode: 0,
//             status: true,
//             message: "manage added successfully",
//             data: { manage, pushProductInBranch, activeQuantityInProduct: newActiveQuantity },
//         });
//     } catch (error) {
//         console.log("error", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: error.message,
//             data: error,
//         });
//     }
// };

// exports.manageInventory = async (req, res) => {
//     try {
//         let { branch, product, quantity } = req.body;

//         let manage = new Inventory({
//             branch, product, quantity
//         });

//         const pushProductInBranch = await Branch.findByIdAndUpdate(
//             { _id: branch },
//             {
//                 $push: {
//                     totalProducts: {
//                         productId: new ObjectId(product),
//                         quantity: quantity
//                     }
//                 }
//             },
//             { new: true }
//         );

//         const productToUpdate = await BullSemen.findById(product);

//         if (!productToUpdate) {
//             throw new Error("Product not found");
//         }

//         const activeQuantityInProduct = productToUpdate.activeQuantity;

//         // Subtract quantity from activeQuantity
//         const newActiveQuantity = activeQuantityInProduct - quantity;

//         // Update Product with new activeQuantity
//         await BullSemen.findByIdAndUpdate(
//             { _id: product },
//             { $set: { activeQuantity: newActiveQuantity } },
//             { new: true }
//         );

//         // Add the transaction to the history array
//         const transaction = {
//             date: new Date(),
//             quantity: -quantity,
//             branch: branch,
//         };

//         await BullSemen.findByIdAndUpdate(
//             { _id: product },
//             { $push: { history: transaction } },
//             { new: true }
//         );

//         manage = await manage.save();

//         return res.status(201).json({
//             errorcode: 0,
//             status: true,
//             message: "manage added successfully",
//             data: { manage, pushProductInBranch, activeQuantityInProduct: newActiveQuantity },
//         });
//     } catch (error) {
//         console.log("error", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: error.message,
//             data: error,
//         });
//     }
// };

// exports.manageInventory = async (req, res) => {
//     try {
//         const { branch, product, quantity } = req.body;

//         // Validate input data
//         if (!branch || !product || !quantity || quantity <= 0) {
//             return res.status(400).json({
//                 errorcode: 1,
//                 status: false,
//                 message: "Invalid input data",
//                 data: null,
//             });
//         }

//         // Create Inventory entry
//         const manage = new Inventory({
//             branch,
//             product,
//             quantity,
//         });

//         // Update Branch collection
//         const updatedBranch = await Branch.findByIdAndUpdate(
//             { _id: branch },
//             {
//                 $push: {
//                     totalProducts: {
//                         productId: new ObjectId(product),
//                         quantity: quantity,
//                     },
//                 },
//             },
//             { new: true }
//         );

//         // Update Product Quantity
//         const productToUpdate = await BullSemen.findById(product);

//         if (!productToUpdate) {
//             throw new Error("Product not found");
//         }

//         const newActiveQuantity = productToUpdate.activeQuantity - quantity;

//         // Update Product with new activeQuantity
//         await BullSemen.findByIdAndUpdate(
//             { _id: product },
//             { $set: { activeQuantity: newActiveQuantity } },
//             { new: true }
//         );

//         // Add transaction to Product history
//         const transaction = {
//             date: new Date(),
//             quantity: -quantity,
//             branch: branch,
//             product: product
//         };

//         await BullSemen.findByIdAndUpdate(
//             { _id: product },
//             { $push: { history: transaction } },
//             { new: true }
//         );

//         // Save Manage entry
//         await manage.save();

//         return res.status(201).json({
//             errorcode: 0,
//             status: true,
//             message: "Manage added successfully",
//             data: {
//                 manage,
//                 pushProductInBranch: updatedBranch.totalProducts,
//                 activeQuantityInProduct: newActiveQuantity,
//             },
//         });
//     } catch (error) {
//         console.error("Error:", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: "Internal server error",
//             data: null,
//         });
//     }
// };

exports.manageInventory = async (req, res) => {
    try {
        const { branch, product, quantity, operation } = req.body;

        // Validate input data
        if (!branch || !product || !quantity || quantity <= 0 || !operation) {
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
                    productId: new ObjectId(product),
                    quantity: isAddOperation ? quantity : -quantity,
                    operation: isAddOperation ? 'add' : 'deduct',
                },
            },
        };

        // Update BullSemen collection
        const bullSemenUpdate = {
            $inc: { activeQuantity: isAddOperation ? +quantity : -quantity },
            $push: {
                history: {
                    date: new Date(),
                    quantity: isAddOperation ? -quantity : +quantity,
                    branch: branch,
                    product: product,
                    operation: isAddOperation ? 'deduct' : 'add',
                },
            },
        };

        // Perform updates based on the operation
        const updatedBranch = await Branch.findByIdAndUpdate({ _id: branch }, branchUpdate, { new: true });
        const updatedProduct = await BullSemen.findByIdAndUpdate({ _id: product }, bullSemenUpdate, { new: true });

        // Create Inventory entry
        const manage = new Inventory({
            branch,
            product,
            quantity,
            operation: isAddOperation ? 'add' : 'deduct',
        });

        // Save Manage entry
        await manage.save();

        // Create Inventory entry
        const saveBranchHistory = new TransactionHistory({
            branch,
            product,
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

// exports.manageInventory = async (req, res) => {
//     try {
//         const { branchId, productId, quantity, type } = req.body;
//         const branch = await Branch.findById(branchId);
//         const product = await BullSemen.findById(productId);

//         if (!branch || !product) {
//             return res.status(404).json({ success: false, message: 'Branch or Product not found' });
//         }

//         // Update product and branch quantities based on the type
//         if (type === 'add') {
//             branch.quantity += quantity;
//             product.quantity -= quantity;
//         } else if (type === 'reduce') {
//             branch.quantity -= quantity;
//             product.quantity += quantity;
//         } else {
//             return res.status(400).json({ success: false, message: 'Invalid operation type' });
//         }

//         // Save transaction history
//         const transaction = new TransactionHistory({
//             branch: branchId,
//             product: productId,
//             quantity,
//             type,
//         });

//         await branch.save();
//         await product.save();
//         await transaction.save();

//         return res.json({ success: true });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ success: false, message: 'Internal Server Error' });
//     }
// };


// exports.getInventoryByBranchId = async (req, res) => {
//     try {
//         const { id } = req.params;

//         // Check if branch exists
//         const branchExist = await Branch.findById(id);
//         if (!branchExist) {
//             return res.status(404).json({
//                 errorcode: 2,
//                 status: false,
//                 message: "Branch not found",
//                 data: null,
//             });
//         }

//         // Get inventory data for the specified branch, populating the product information
//         const getData = await Inventory.find({ branch: id })
//             .populate({
//                 path: "product",
//                 model: "BullSemen",
//                 select: "profilepic name category price isVip",
//                 populate: {
//                     path: "category",
//                     model: "Category",
//                     select: "name",
//                 },
//             })
//             .sort({ created_ts: -1 });

//         return res.status(200).json({
//             errorcode: 0,
//             status: true,
//             message: "Get Inventory By Branch ID",
//             data: getData,
//         });
//     } catch (error) {
//         console.error("Error:", error.message);
//         return res.status(500).json({
//             errorcode: 5,
//             status: false,
//             message: "Internal server error",
//             data: null,
//         });
//     }
// };

exports.getInventoryByBranchId = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if branch exists
        const branchExist = await Branch.findById(id);
        if (!branchExist) {
            return res.status(404).json({
                errorcode: 2,
                status: false,
                message: "Branch not found",
                data: null,
            });
        }

        // Get inventory data for the specified branch, populating the product information
        const getData = await Inventory.find({ branch: id })
            .populate({
                path: "product",
                model: "BullSemen",
                select: "profilepic name category price isVip",
                populate: {
                    path: "category",
                    model: "Category",
                    select: "name",
                },
            })
            .sort({ created_ts: -1 });

        // Calculate total number of unique products
        const totalBull = new Set(getData.map(item => item.product._id)).size;

        // Calculate quantity of products if operation is "add"
        const totalSemen = getData.reduce((totalQuantity, item) => {
            if (item.operation === "add") {
                totalQuantity += item.quantity;
            }
            return totalQuantity;
        }, 0);

        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Get Inventory By Branch ID",
            data: getData,
            totalBull,
            totalSemen,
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




exports.getHistoryByBranchId = async (req, res) => {
    try {
        const { id } = req.params;
        const getData = await TransactionHistory.find({ branch: id })
            .sort({ created_ts: -1 });
        return res.status(200).json({
            errorcode: 0,
            status: true,
            message: "Successfully retrieved all History by branch id",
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
}


