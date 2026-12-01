const express = require("express");
const categoryController = require("../controllers/categoryController");
const categoryValidators = require("../utils/validators/categoryValidator");
const router = express.Router();

router
  .route("/")
  .get(categoryController.getAllCategories)
  .post(
    categoryValidators.createCategoryValidators,
    categoryController.createCategory,
  );

router
  .route("/:categoryId")
  .get(categoryValidators.getCategoryValidators, categoryController.getCategory)
  .put(
    categoryValidators.updateCategoryValidators,
    categoryController.updateCategory,
  )
  .delete(
    categoryValidators.deleteCategoryValidators,
    categoryController.deleteCategory,
  );
module.exports = router;
