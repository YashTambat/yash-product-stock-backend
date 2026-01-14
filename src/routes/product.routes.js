const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");
const { createProductValidator } = require("../validators/product.validator");
const validate= require("../middlewares/validate.middleware");

router.post("/", createProductValidator,validate, controller.createProduct);
router.get("/", controller.getProducts);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;
