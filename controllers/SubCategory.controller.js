const SubCategory = require("../models/SubCategory.model");

function generateSlug(name) {
  const cleanedName = name.replace(/\s+/g, '-').replace(/&/g, 'and').toLowerCase();
  return cleanedName;
}

exports.createSubCategory = async (req, res) => {
  try {
    let {

      mainCategory,
      category,
      name,
      isPopular,
    } = req.body;
    let defaultSlug = generateSlug(name);
    let subcategoryExist = await SubCategory.findOne({ name: name });
    if (subcategoryExist)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Sub Category already exists",
        data: null,
      });
    let subCategory = new SubCategory({

      mainCategory,
      category,
      image: req.file && req.file.location ? req.file.location : null,
      name,
      isPopular,
      slug: defaultSlug,
    });

    subCategory = await subCategory.save();

    return res.status(201).json({
      errorcode: 0,
      status: true,
      message: "Sub Category added successfully",
      data: subCategory,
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

exports.getAllSubCategory = async (req, res) => {
  try {
    let subCategoryList = await SubCategory.find({})
      .populate([

        {
          path: "mainCategory",
          model: "MainCategory",
          select: "superCategory name image isPopular",
        },
        {
          path: "category",
          model: "Category",
          select: "superCategory mainCategory name image isPopular",
        },
      ])
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get all sub category successfully",
      data: subCategoryList,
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

exports.getSubCategoryByCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const getData = await SubCategory.find({ category: id })
      .populate([


        {
          path: "mainCategory",
          model: "MainCategory",
          select: "superCategory name image isPopular",
        },
        {
          path: "category",
          model: "Category",
          select: "superCategory mainCategory name image isPopular",
        }
      ])
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved all Sub categories by main category",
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


exports.getSubCategoryByMainCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const getData = await SubCategory.find({ mainCategory: id })
      .populate([

        {
          path: "mainCategory",
          model: "MainCategory",
          select: "superCategory name image isPopular slug",
        },
        {
          path: "category",
          model: "Category",
          select: "superCategory mainCategory name image isPopular",
        },
      ])
      .sort({ created_ts: -1 });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Successfully retrieved all Sub Category by main category",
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

exports.deleteSubCategory = async (req, res) => {
  try {
    let { categoryId } = req.params;
    if (!categoryId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "sub category id should be present",
        data: null,
      });

    let categories = await SubCategory.findById({ _id: categoryId });
    if (!categories)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Sub Category not found",
        data: null,
      });

    await SubCategory.deleteOne({ _id: categoryId });
    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Sub Category deleted successfully",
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

exports.editSubCategory = async (req, res) => {
  try {
    let {
      categoryId,
      name,
      isPopular,
    } = req.body;
    if (!categoryId)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "sub category id should be present",
        data: null,
      });

    let editSubCategory = await SubCategory.findById(categoryId);
    if (!editSubCategory)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Sub Category not found",
        data: null,
      });
    editSubCategory.name = name ? name : editSubCategory.name;
    editSubCategory.isPopular = isPopular ? isPopular : editSubCategory.isPopular;
    editSubCategory.image =
      req.file && req.file.location ? req.file.location : editSubCategory.image;
    await editSubCategory.save();
    return res.status(200).json({
      errorcode: 0,
      status: false,
      message: "Category edit successfully",
      data: editSubCategory,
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

