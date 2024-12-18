const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const transactionHistorySchema = new Schema({
    bull: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bull',
    },
    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Branch',
    },
    quantity: Number,
    operation: String, // 'add' or 'deduct'
    createdAt: {
        type: Date,
        default: Date.now,
    },
});



module.exports = mongoose.model("TransactionHistory", transactionHistorySchema);
