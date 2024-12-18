const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Bullschema = new Schema({
  image: {
    type: {},
    default: null,
    require: true,
  },

  name: {
    type: String,
    default: null,
    require: true,
  },
  number: {
    type: String,
    default: null,
    require: true,
  },
  description: {
    type: String,
    default: null,
    require: true,
  },
  totalQuantity: {
    type: Number,
    default: 0,
    // require: true,
  },
  activeQuantity: {
    type: Number,
    default: 0,
  },
  price: {
    type: Number,
    default: null,
  },
  parentDetail: {
    type: String,
    default: null,
  },
  childrendetail: {
    type: String,
    default: null,
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "ReviewAndFeedback",
    },
  ],
  breed: {
    type: Schema.Types.ObjectId,
    ref: "Breed",
  },
  semen: {
    type: Schema.Types.ObjectId,
    ref: "Semencenter",
  },
  isvip: {
    type: String,
    enum: ["yes", "no"],
    default: "no",
  },
  isadvertise: {
    type: String,
    enum: ["yes", "no"],
    default: "no",
  },
  created_ts: {
    type: Date,
    default: Date.now,
  },

  offer: [
    {
      type: Schema.Types.ObjectId,
      ref: "Offer",
    },
  ],
  isSexsualSorted:{
    type:Boolean,
    default:false
  },
  
  history: [
    {
      date: { type: Date },
      quantity: { type: Number },
      branch: {
        type: Schema.Types.ObjectId,
        ref: "Branch",
      },
      operation: { type: String },
    },
  ],
});

module.exports = mongoose.model("Bull", Bullschema);
