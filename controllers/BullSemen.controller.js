const BullSemen = require("../models/BullSemen.model");
const BullSemenChildern = require("../models/BullSemenChildern.model");

// exports.createBullSemen = async (req, res) => {
//   try {
//     const {
//       name,
//       bullNumber,
//       description,
//       fatherName,
//       fatherNumber,
//       fatherDescription,
//       motherName,
//       motherNumber,
//       motherDescription,
//       quantity,
//       price,
//       availability,
//       category,
//       isVip,
//       isAdvertise,
//       children
//     } = req.body;

//     if (children && children.length > 5) {
//       return res.status(400).json({
//         errorcode: 3,
//         status: false,
//         message: "Number of children cannot exceed 5",
//         data: null,
//       });
//     }

//     let bullSemenExist = await BullSemen.findOne({ bullNumber });
//     if (bullSemenExist) {
//       return res.status(403).json({
//         errorcode: 2,
//         status: false,
//         message: "Bull Semen Number already used",
//         data: null,
//       });
//     }

//     const childrenData = children.map((child, index) => ({
//       image: req.files?.[`children[${index}][image]`]?.[0]?.location || null,
//       name: child.name || null,
//       number: child.number || null,
//       description: child.description || null,
//     }));

//     let bullSemen = new BullSemen({
//       profilepic: req.files?.profilepic?.[0]?.location || null,
//       images: {
//         image1: req.files?.image1?.[0]?.location || null,
//         image2: req.files?.image2?.[0]?.location || null,
//         image3: req.files?.image3?.[0]?.location || null,
//         image4: req.files?.image4?.[0]?.location || null,
//         image5: req.files?.image5?.[0]?.location || null,
//       },
//       name,
//       bullNumber,
//       description,
//       parentDetails: {
//         father: {
//           fatherImage: req.files?.fatherImage?.[0]?.location || null,
//           fatherName,
//           fatherNumber,
//           fatherDescription,
//         },
//         mother: {
//           motherImage: req.files?.motherImage?.[0]?.location || null,
//           motherName,
//           motherNumber,
//           motherDescription,
//         }
//       },
//       children: childrenData,
//       quantity,
//       activeQuantity: quantity,
//       price,
//       availability,
//       category,
//       isVip,
//       isAdvertise
//     });

//     bullSemen = await bullSemen.save();

//     return res.status(201).json({
//       errorcode: 0,
//       status: true,
//       message: "Bull Semen added successfully",
//       data: bullSemen,
//     });
//   } catch (error) {
//     console.error("Error creating Bull Semen:", error);
//     return res.status(500).json({
//       errorcode: 5,
//       status: false,
//       message: "Internal server error",
//       data: error.message,
//     });
//   }
// };

exports.createBullSemen = async (req, res) => {
  try {
    const {
      name,
      bullNumber,
      description,
      quantity,
      price,
      availability,
      category,
      isVip,
      isAdvertise,
    } = req.body;



    let bullSemenExist = await BullSemen.findOne({ bullNumber });
    if (bullSemenExist) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Number already used",
        data: null,
      });
    }



    let bullSemen = new BullSemen({
      profilepic: req.files?.profilepic?.[0]?.location || null,
      images: {
        image1: req.files?.image1?.[0]?.location || null,
        image2: req.files?.image2?.[0]?.location || null,
        image3: req.files?.image3?.[0]?.location || null,
        image4: req.files?.image4?.[0]?.location || null,
        image5: req.files?.image5?.[0]?.location || null,
      },
      name,
      bullNumber,
      description,
      quantity,
      activeQuantity: quantity,
      price,
      availability,
      category,
      isVip,
      isAdvertise
    });

    bullSemen = await bullSemen.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen added successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error creating Bull Semen:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.addFather = async (req, res) => {
  try {
    const {
      bullSemenId,
      fatherName,
      fatherNumber,
      fatherDescription,
    } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }
    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }
    bullSemen.parentDetails.father = {
      fatherImage: req.file && req.file.location ? req.file.location : null,
      fatherName,
      fatherNumber,
      fatherDescription,
    };
    bullSemen = await bullSemen.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen father added successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error updating Bull Semen father details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.addMother = async (req, res) => {
  try {
    const {
      bullSemenId,
      motherName,
      motherNumber,
      motherDescription,
    } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }
    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }
    bullSemen.parentDetails.mother = {
      motherImage: req.file && req.file.location ? req.file.location : null,
      motherName,
      motherNumber,
      motherDescription,
    };
    bullSemen = await bullSemen.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen mother added successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error updating Bull Semen mother details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.editFather = async (req, res) => {
  try {
    const { bullSemenId, fatherName, fatherNumber, fatherDescription } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }

    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }

    if (fatherName) {
      bullSemen.parentDetails.father.fatherName = fatherName;
    }
    if (fatherNumber) {
      bullSemen.parentDetails.father.fatherNumber = fatherNumber;
    }
    if (fatherDescription) {
      bullSemen.parentDetails.father.fatherDescription = fatherDescription;
    }

    if (req.file && req.file.location) {
      bullSemen.parentDetails.father.fatherImage = req.file.location;
    }

    bullSemen = await bullSemen.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen father details updated successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error editing Bull Semen father details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.editMother = async (req, res) => {
  try {
    const { bullSemenId, motherName, motherNumber, motherDescription } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }

    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }

    if (motherName) {
      bullSemen.parentDetails.mother.motherName = motherName;
    }
    if (motherNumber) {
      bullSemen.parentDetails.mother.motherNumber = motherNumber;
    }
    if (motherDescription) {
      bullSemen.parentDetails.mother.motherDescription = motherDescription;
    }

    if (req.file && req.file.location) {
      bullSemen.parentDetails.mother.motherImage = req.file.location;
    }

    bullSemen = await bullSemen.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen mother details updated successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error editing Bull Semen mother details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.deleteFather = async (req, res) => {
  try {
    const { bullSemenId } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }

    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }

    bullSemen.parentDetails.father = null;

    bullSemen = await bullSemen.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen father details deleted successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error deleting Bull Semen father details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.deleteMother = async (req, res) => {
  try {
    const { bullSemenId } = req.body;

    if (!bullSemenId) {
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Bull Semen Id Not Present",
        data: null,
      });
    }

    let bullSemen = await BullSemen.findById(bullSemenId);

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Bull Semen not found",
        data: null,
      });
    }

    bullSemen.parentDetails.mother = null;

    bullSemen = await bullSemen.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen father details deleted successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error deleting Bull Semen father details:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getAllsemen = async (req, res) => {
  try {
    const allSemen = await BullSemen.find({}).populate([
      {
        path: "category",
        model: "Category",
        select: "image name status",
      }
    ])
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "get all bull semen entries successfully",
      data: allSemen,
    });
  } catch (error) {
    console.error("Error retrieving bull semen entries:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getAllSemenByCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const allSemen = await BullSemen.find({ category: id }).populate([
      {
        path: "category",
        model: "Category",
        select: "image name status",
      }
    ])
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "get all bull semen entries by category successfully",
      data: allSemen,
    });
  } catch (error) {
    console.error("Error retrieving bull semen entries:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.deleteSemen = async (req, res) => {
  try {
    let { id } = req.params;
    if (!id)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Semen id should be present",
        data: null,
      });
    let semen = await BullSemen.findById({ _id: id });
    if (!semen)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Semen not found",
        data: null,
      });
    await semen.deleteOne({ _id: id });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Semen deleted successfully",
      data: null,
    });
  } catch (error) {
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.editBullSemen = async (req, res) => {
  try {
    const {
      id,
      name,
      description,
      quantity,
      price,
      availability,
      category,
      isVip,
      isAdvertise,
    } = req.body;

    let bullSemen = await BullSemen.findById(id);
    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 4,
        status: false,
        message: "Bull Semen Record not found",
        data: null,
      });
    }

    bullSemen.name = name || bullSemen.name;
    bullSemen.description = description || bullSemen.description;

    bullSemen.images = {
      image1: req.files?.image1?.[0]?.location || bullSemen.images.image1,
      image2: req.files?.image2?.[0]?.location || bullSemen.images.image2,
      image3: req.files?.image3?.[0]?.location || bullSemen.images.image3,
      image4: req.files?.image4?.[0]?.location || bullSemen.images.image4,
      image5: req.files?.image5?.[0]?.location || bullSemen.images.image5,
    };



    bullSemen.quantity = quantity || bullSemen.quantity;
    bullSemen.price = price || bullSemen.price;
    bullSemen.availability = availability || bullSemen.availability;
    bullSemen.category = category || bullSemen.category;
    bullSemen.isVip = isVip || bullSemen.isVip;
    bullSemen.isAdvertise = isAdvertise || bullSemen.isAdvertise;

    bullSemen = await bullSemen.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Bull Semen updated successfully",
      data: bullSemen,
    });
  } catch (error) {
    console.error("Error editing Bull Semen:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getBullSemenById = async (req, res) => {
  try {
    const { id } = req.params;
    const getData = await BullSemen.findById(id)
      .populate([
        {
          path: "category",
          model: "Category",
          select: "name image status",
        }
      ])
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved all bull semen by id",
      data: getData,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
}

exports.addChildern = async (req, res) => {
  try {
    const {
      bullSemenId,
      name,
      number,
      description,
    } = req.body;

    let childernExist = await BullSemenChildern.findOne({ number: number });
    if (childernExist)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "childern already exists",
        data: null,
      });
    let childern = new BullSemenChildern({

      image: req.file && req.file.location ? req.file.location : null,
      bullSemenId,
      name,
      number,
      description,
    });
    childern = await childern.save();

    const bullSemen = await BullSemen.findByIdAndUpdate(
      bullSemenId,
      { $push: { children: childern._id } },
      { new: true }
    );

    if (!bullSemen) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Parent BullSemen not found",
        data: null,
      });
    }

    console.log("childern", childern);
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "childern added successfully",
      data: childern,
    });
  } catch (error) {
    console.error("Error creating Bull Semen Child:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
}

exports.deleteChildren = async (req, res) => {
  try {
    const { childernId, bullSemenId } = req.body;

    const childern = await BullSemenChildern.findById(childernId);

    if (!childern) {
      return res.status(404).json({
        errorcode: 3,
        status: false,
        message: "Childern not found",
        data: null,
      });
    }

    await BullSemenChildern.findByIdAndRemove(childernId);

    const updatedBullSemen = await BullSemen.findByIdAndUpdate(
      bullSemenId,
      { $pull: { children: childernId } },
      { new: true }
    );

    if (!updatedBullSemen) {
      return res.status(404).json({
        errorcode: 4,
        status: false,
        message: "Parent BullSemen not found",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Childern deleted successfully",
      data: { deletedChildern: childern, updatedBullSemen },
    });
  } catch (error) {
    console.error("Error deleting Bull Semen Child:", error);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};


exports.editChildren = async (req, res) => {
  try {
    let { childernId, name,
      number,
      description, } = req.body;
    if (!childernId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "children Id should be Present",
        data: null,
      });
    let editChildren = await BullSemenChildern.findById(childernId);
    if (!editChildren)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Children not found",
        data: null,
      });
    editChildren.name = name ? name : editChildren.name;
    editChildren.number = number ? number : editChildren.number;
    editChildren.description = description ? description : editChildren.description;
    editChildren.image =
      req.file && req.file.location ? req.file.location : editChildren.image;
    await editChildren.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Children edit successfully",
      data: editChildren,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(204).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};
