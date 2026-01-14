const express = require("express");
const router = express.Router();
const controller = require("../controllers/stock.controller");
const { stockTransactionValidator } = require("../validators/stock.validator");
const validate = require("../middlewares/validate.middleware");

router.post("/", stockTransactionValidator,validate, controller.recordTransaction);
router.get("/levels", controller.getStockLevels);

module.exports = router;
