const express = require("express");
const { getProducts } = require("../controllers/products.controller");

const router = express.Router();

// GET /api/products — returns all products
router.get("/", getProducts);

module.exports = router;
