const express = require("express");
const { addToCart } = require("../controllers/cart.controller");
const validateCart = require("../middleware/validateCart");

const router = express.Router();

// POST /api/cart — add item to cart
router.post("/", validateCart, addToCart);

module.exports = router;
