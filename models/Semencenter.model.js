const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const semenCenterSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: {},
    default: null,
    require: true,
  },
  address: {
    type: String,
    required: true,
  },

 
//   breed: {
//     type: Schema.Types.ObjectId,
//     ref: "Breed",
//   },
//   bull: [{
//     type: Schema.Types.ObjectId,
//     ref: "Bull",
//   }],
// bull:{
//     type: Schema.Types.ObjectId,
//          ref: "Bull", 
// },
//   quantity: {
//     type: Number,
//     default: null,
//   },

  created_ts: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Semencenter", semenCenterSchema);
