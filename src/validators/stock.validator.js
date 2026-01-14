const { body } = require("express-validator");

exports.stockTransactionValidator = [
  body("productId").notEmpty(),
  body("type").isIn(["IN", "OUT"]),
  body("quantity").isInt({ min: 1 })
];
