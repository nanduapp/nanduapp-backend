const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const inventorySchema = new Schema({
    branch: {
        type: Schema.Types.ObjectId,
        ref: "Branch",
    },
    product: {
        type: Schema.Types.ObjectId,
        ref: "BullSemen",
    },
    quantity: {
        type: Number,
        default: 0,
    },
    operation: String,
    created_ts: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Inventory", inventorySchema);
