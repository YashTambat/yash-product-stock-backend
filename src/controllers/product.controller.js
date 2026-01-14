const Product = require("../models/Product");

exports.createProduct = async (req, res, next) => {
  try {
    const existing = await Product.findOne({ sku: req.body.sku });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "SKU already exists"
      });
    }

    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      data: product
    });
  } catch (err) {
    next(err);
  }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      data: products
    });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      data: product
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (err) {
    next(err);
  }
};
