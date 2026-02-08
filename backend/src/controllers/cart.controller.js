const { products } = require("./products.controller");

// In-memory cart storage
const cart = [];

/**
 * POST /api/cart
 * Adds a product to the cart or updates quantity
 */
const addToCart = (req, res) => {
  const { productId, quantity } = req.body;

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  res.status(201).json({ message: "Item added to cart", cart });
};

module.exports = { addToCart };
