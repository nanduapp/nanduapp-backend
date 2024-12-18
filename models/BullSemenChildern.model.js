const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bullSemenChildernSchema = new Schema({
    bullSemenId: {
        type: Schema.Types.ObjectId,
        ref: "BullSemen",
    },
    image: {
        type: {},
        default: null,
    },
    name: {
        type: String,
        default: null,
    },
    number: {
        type: Number,
        default: null,
    },
    description: {
        type: String,
        default: null,
    },
    created_ts: {
        type: Date,
        default: Date.now,
    },
});


module.exports = mongoose.model("BullSemenChildern", bullSemenChildernSchema);
