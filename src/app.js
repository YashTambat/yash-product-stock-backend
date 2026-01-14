const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const stockRoutes = require("./routes/stock.routes");
const errorHandler = require("./middlewares/error.middleware");
const healthRoutes = require("./routes/health.routes");
const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://yash-product-stock-frontend.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use("/api", healthRoutes);
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/products", productRoutes);
app.use("/api/stocks", stockRoutes);

app.use(errorHandler);

module.exports = app;
