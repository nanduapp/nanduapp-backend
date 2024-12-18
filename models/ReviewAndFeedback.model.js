const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const linkSchema = new Schema({
    link: {
      type: String,
      default: null,
    },
})
const reviewAndFeedbackSchema = new Schema({
  bull: {
    type: Schema.Types.ObjectId,
    ref: "Bull",
  },
  links: [linkSchema], 
  created_ts: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("ReviewAndFeedback", reviewAndFeedbackSchema);
