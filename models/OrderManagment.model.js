const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderManagementSchema = new Schema({
    order: {
        type: Schema.Types.ObjectId,
        ref: "Order",
        required: true,
    },
    branch: {
        type: Schema.Types.ObjectId,
        ref: 'Branch',
        required: true,
    },

    deliveryBoy: {
        type: Schema.Types.ObjectId,
        ref: 'Deliveryboy',
    },
    created_ts: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("OrderManagement", orderManagementSchema);
