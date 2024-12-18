const mongoose = require("mongoose");
const Schema=mongoose.Schema;

const BullinsemencenterSchema=new Schema({
    semen: {
        type: Schema.Types.ObjectId,
        ref: "Semencenter",
      },
      bulls: [{
        type: Schema.Types.ObjectId,
        ref: "Bull"
      }],
      created_ts: {
        type: Date,
        default: Date.now,
      },
})

module.exports=mongoose.model("Bullinsemencenter",BullinsemencenterSchema);