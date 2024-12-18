const mongoose = require("mongoose");
const Schema = mongoose.Schema;


// const childrenSchema = new Schema({
//   image: {
//     type: {},
//     default: null,
//   },
//   name: {
//     type: String,
//     default: null,
//   },
//   number: {
//     type: Number,
//     default: null,
//   },
//   description: {
//     type: String,
//     default: null,
//   },
// });

const bullSemenSchema = new Schema({
  profilepic: {
    type: String,
    default: null,
  },
  images: {
    image1: {
      type: {},
      default: null,
    },
    image2: {
      type: {},
      default: null,
    },
    image3: {
      type: {},
      default: null,
    },
    image4: {
      type: {},
      default: null,
    },
    image5: {
      type: {},
      default: null,
    },
  },
  name: {
    type: String,
    default: null,
  },
  bullNumber: {
    type: Number,
    default: null,
  },
  description: {
    type: String,
    default: null,
  },

  parentDetails: {
    father: {
      fatherImage: {
        type: {},
        default: null,
      },
      fatherName: {
        type: String,
        default: null,
      },
      fatherNumber: {
        type: Number,
        default: null,
      },
      fatherDescription: {
        type: String,
        default: null,
      },
    },
    mother: {
      motherImage: {
        type: {},
        default: null,
      },
      motherName: {
        type: String,
        default: null,
      },
      motherNumber: {
        type: Number,
        default: null,
      },
      motherDescription: {
        type: String,
        default: null,
      },
    }
  },
  children: [
    {
      type: Schema.Types.ObjectId,
      ref: "Branch",
    },
  ],
  quantity: {
    type: Number,
    default: 0,
  },
  activeQuantity: {
    type: Number,
    default: 0,
  },
  history: [{
    date: { type: Date },
    quantity: { type: Number },
    branch: {
      type: Schema.Types.ObjectId,
      ref: "Branch",
    },
    operation: { type: String }
  }],
  price: {
    type: Number,
    default: 0,
  },
  availability: {
    type: Boolean,
    detault: false
  },
  isVip: {
    type: Boolean,
    detault: false
  },
  isAdvertise: {
    type: Boolean,
    detault: false
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
  },

  created_ts: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("BullSemen", bullSemenSchema);
