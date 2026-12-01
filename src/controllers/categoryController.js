const slugify = require("slugify");
const Category = require("../models/categoryModel");
const AppError = require("../utils/appError")

const getAllCategories = async (req, res, next) => {
    const limit = req.query.limit || 3
    const page = req.query.page || 1
    const skip = ( page - 1 ) * limit
    const categories = await Category.find({},{"__v": false}).limit(limit).skip(skip)
    res.status(200).json({results: categories.length, page, data: categories });

};

const getCategory =  async (req, res, next) => {
  const category = await Category.findById(req.params.categoryId)
  if(!category){
    return next( new AppError("Category Not Found", 404))
  }
  res.status(200).json({ message: "category found", data: category });

}

const createCategory = async (req, res, next) => {
  const name  = req.body.name;
  const newCategory = await Category.create({
    name,
    slug: slugify(name),
  })
  res.status(201).json({ message: "category created", data: newCategory });
};

const updateCategory = async (req, res, next) => {
  const name = req.body.name
  const category = await Category.findByIdAndUpdate(req.params.categoryId, {name, slug: slugify(name)},{returnDocument: 'after'})
  if(!category){
    return next( new AppError("Category Not Found", 404))
  }else{
    res.status(201).json({ message: "category found", data: category });
  }

}

const deleteCategory = async (req, res, next) => {
  const category = await Category.findByIdAndDelete(req.params.categoryId)
  if(!category){
    return next( new AppError("Category Not Found", 404))
  }else{
    res.status(200).json({ message: "category deleted", data: null });
  }
}


module.exports = { 
  getAllCategories, 
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory
};
