const express = require("express");
const cors = require("cors");
const productsRoutes = require("./routes/products.routes");
const cartRoutes = require("./routes/cart.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", productsRoutes);
app.use("/api/cart", cartRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
