const Breed = require("../models/Breed.model");
// const Category = require("../models/Category.model");


exports.createBreed = async (req, res) => {
  try {
    let { name, popular } = req.body;
    let breedExist = await Breed.findOne({ name: name });
    if (breedExist)
      return res.status(203).json({
        errorcode: 2,
        status: false,
        message: "Breed  already exists",
        data: null,
      });
    let breed = new Breed({

      image: req.file && req.file.location ? req.file.location : null,
      name,
      popular,
    });
    breed = await breed.save();

    console.log("breed", breed);
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "breed added successfully",
      data: breed,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: error,
    });
  }
};

exports.getAllBreed = async (req, res) => {
  try {
    let BreedList = await Breed.find({})
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all breeds successfully",
      data: BreedList,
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

exports.deleteBreed = async (req, res) => {
  try {
    let { breedId } = req.params;
    if (!breedId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "breed id should be present",
        data: null,
      });

    let breeds = await Breed.findById({ _id: breedId });
    if (!breeds)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "breed not found",
        data: null,
      });

    await Breed.deleteOne({ _id: breedId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Breed deleted successfully",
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
exports.getBreedbyId = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log("id", id);

    const getData = await Breed.findById(id)
   
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved breed by id",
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

exports.editBreed = async (req, res) => {
  try {
    let { breedId, name, popular } = req.body;
    if (!breedId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "breed Id should be Present",
        data: null,
      });
    let editBreed = await Breed.findById(breedId);
    if (!editBreed)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "breed not found",
        data: null,
      });
    //   if (name && name !== editBreed.name) {
    //     const existingBreed = await Breed.findOne({ name: name });
    //     if (existingBreed) {
    //       return res.status(204).json({
    //         errorcode: 3,
    //         status: false,
    //         message: "Breed name already exists",
    //         data: null,
    //       });
    //     }
    //   }
      editBreed.name = name ? name : editBreed.name;
      editBreed.popular = popular ? popular : editBreed.popular;
      editBreed.image =
      req.file && req.file.location ? req.file.location : editBreed.image;
    await editBreed.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "breed edit successfully",
      data: editBreed,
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


exports.searchBreed=async(req,res)=>{

  try{
    let {query}=req.query

    // const findBreed=await Breed.findOne({name:query})
  

    // Find the breed by its name (case-insensitive)
    const findBreed = await Breed.findOne({ name: { $regex: new RegExp(query, "i") } });

    if(!findBreed){
      return res.status(404).json({
        errorcode: 1,
        status: false,
        message: "Breed not found",
        data: null,
      });
    }
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Breed search successful",
      data: findBreed,

    })
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Error searching bull",
      data: error.message,
    })
  }

}