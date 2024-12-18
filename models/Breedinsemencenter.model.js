const mongoose = require("mongoose");
const Schema=mongoose.Schema;

const BreedinsemencenterSchema=new Schema({
    semen: [{
        type: Schema.Types.ObjectId,
        ref: "Semencenter"
      }],
    breed: {
        type: Schema.Types.ObjectId,
        ref: "Breed",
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

module.exports=mongoose.model("Breedinsemencenter",BreedinsemencenterSchema);
