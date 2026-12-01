const { check } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validatorMiddleware");

const getCategoryValidators = [
  check("categoryId").isMongoId().withMessage("Invalid category Id"),
  validatorMiddleware,
];

const createCategoryValidators = [
  check("name")
    .notEmpty()
    .withMessage("category name is required")
    .isLength({ min: 3 })
    .withMessage("Too short category name")
    .isLength({ max: 32 })
    .withMessage("Too long category name"),
  validatorMiddleware,
];

const updateCategoryValidators = [
  check("categoryId").isMongoId().withMessage("Invalid category Id"),
  check("name")
    .notEmpty()
    .withMessage("category name is required")
    .isLength({ min: 3 })
    .withMessage("Too short category name")
    .isLength({ max: 32 })
    .withMessage("Too long category name"),
  validatorMiddleware,
];

const deleteCategoryValidators = [
  check("categoryId").isMongoId().withMessage("Invalid category Id"),
  validatorMiddleware,
];
module.exports = {
  getCategoryValidators,
  createCategoryValidators,
  updateCategoryValidators,
  deleteCategoryValidators,
};
