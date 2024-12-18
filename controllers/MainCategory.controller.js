const MainCategory = require("../models/MainCategory.model");
// const SubCategory = require("../models/SubCategory.model")

function generateSlug(name) {
  const cleanedName = name.replace(/\s+/g, '-').replace(/&/g, 'and').toLowerCase();
  return cleanedName;
}


exports.createMainCategory = async (req, res) => {
  try {
    let { name, isPopular } = req.body;
    let defaultSlug = generateSlug(name);
    let categoryExist = await MainCategory.findOne({ name: name });
    if (categoryExist)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Main Category already exists",
        data: null,
      });
    let category = new MainCategory({
      image: req.file && req.file.location ? req.file.location : null,
      name,
      isPopular,
      slug: defaultSlug,
    });
    category = await category.save();

    console.log("category", category);
    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Main Category added successfully",
      data: category,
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

exports.getAllMainCategory = async (req, res) => {
  try {
    let categoryList = await MainCategory.find({})
      .sort({ created_ts: -1 });

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all category successfully",
      data: categoryList,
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

exports.deleteCategory = async (req, res) => {
  try {
    let { categoryId } = req.params;
    if (!categoryId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Maincategory id should be present",
        data: null,
      });

    let categories = await MainCategory.findById({ _id: categoryId });
    if (!categories)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Main Category not found",
        data: null,
      });

    await MainCategory.deleteOne({ _id: categoryId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Main Category deleted successfully",
      data: null,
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

exports.editCategory = async (req, res) => {
  try {
    let { categoryId, name, isPopular } = req.body;
    if (!categoryId)
      return res.status(403).json({
        errorcode: 1,
        status: false,
        message: "Main Category Id should be Present",
        data: null,
      });
    let editCategory = await MainCategory.findById(categoryId);
    if (!editCategory)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Main Category not found",
        data: null,
      });
    editCategory.name = name ? name : editCategory.name;
    editCategory.isPopular = isPopular ? isPopular : editCategory.isPopular;
    editCategory.image =
      req.file && req.file.location ? req.file.location : editCategory.image;
    await editCategory.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Main Category edit successfully",
      data: editCategory,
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


