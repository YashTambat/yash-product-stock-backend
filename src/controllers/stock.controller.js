const StockTransaction = require("../models/StockTransaction");
const Product = require("../models/Product");

exports.recordTransaction = async (req, res, next) => {
  try {
    const { productId, type, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const transaction = await StockTransaction.create({
      product: productId,
      type,
      quantity
    });

    res.status(201).json({
      success: true,
      message: "Stock updated successfully",
      data: transaction
    });
  } catch (err) {
    next(err);
  }
};

exports.getStockLevels = async (req, res, next) => {
  try {
    const stock = await StockTransaction.aggregate([
      {
        $group: {
          _id: "$product",
          total: {
            $sum: {
              $cond: [
                { $eq: ["$type", "IN"] },
                "$quantity",
                { $multiply: ["$quantity", -1] }
              ]
            }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: stock
    });
  } catch (err) {
    next(err);
  }
};
