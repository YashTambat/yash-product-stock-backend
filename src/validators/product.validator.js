const { body } = require("express-validator");

exports.createProductValidator = [
  body("sku").notEmpty(),
  body("name").notEmpty(),
  body("unitPrice").isNumeric()
];
