const Semencenter = require("../models/Semencenter.model");

exports.createSemenCenter = async (req, res) => {
  try {
    let { name, address } = req.body;

    let semenCenterExits = await Semencenter.findOne({ name: name });
    if (semenCenterExits) {
      return res.status(203).json({
        errorcode: 2,
        status: false,
        message: "semen center already exists",
        data: null,
      });
    }
    let semencenter = new Semencenter({
      image: req.file && req.file.location ? req.file.location : null,
    //   quantity,
    //   breed,
    //   //   bull: bull ? JSON.parse(bull) : [],
    //   bull,
      name,
      address
    });
    semencenter = await semencenter.save();
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Semen center  added successfully",
      data: semencenter,
    });
  } catch (error) {
    console.error("Error creating  Semen center:", error);

    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error.message,
    });
  }
};

exports.getAllsemenCenter = async (req, res) => {
  try {
    const allSemenCenter = await Semencenter.find({})
     

      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all Semen centers successfully",
      data: allSemenCenter,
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

exports.deleteSemencenter = async (req, res) => {
  try {
    let { centerId } = req.params;
    if (!centerId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "center id should be present",
        data: null,
      });

    let center = await Semencenter.findById({ _id: centerId });
    if (!center)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "center not found",
        data: null,
      });

    await Semencenter.deleteOne({ _id: centerId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "center deleted successfully",
      data: null,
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

exports.getSemencenterbyId = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log("id", id);

    const getData = await Semencenter.findById(id)
   
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved semencenter by id",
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
};
exports.editSemencenter = async (req, res) => {
  try {
    let { centerId, name,address } = req.body;
    if (!centerId) {
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "center id should be Present",
        data: null,
      });
    }
    let editcenter = await Semencenter.findById(centerId);
    if (!editcenter) {
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "semen not found",
        data: null,
      });
    }

    editcenter.name = name ? name : editcenter.name;
    // editcenter.breed = breed || editcenter.breed;
    editcenter.address = address ? address : editcenter.address;
    editcenter.image = req.file && req.file.location ? req.file.location : editcenter.image;
    // editcenter.bull = bull ? JSON.parse(bull) :editcenter.bull;
    // editcenter.bull = bull || editcenter.bull;
    // editcenter.quantity = quantity || editcenter.quantity;

    await editcenter.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "center edit successfully",
      data: editcenter,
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
};


exports.searchSemencenter=async(req,res)=>{

  try{
    let {query}=req.query
    const findcenter = await Semencenter.findOne({ name: { $regex: new RegExp(query, "i") } });

    // const findBull=await Bull.findOne({name:query})
    if(!findcenter){
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "center not found",
        data: null,
      });
    }
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Semen center search successful",
      data: findcenter, 
    })
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Error searching center",
      data: error.message,
    })
  }

}
