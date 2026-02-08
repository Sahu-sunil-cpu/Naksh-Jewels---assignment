/**
 * Validates POST /api/cart request body
 * Requires productId (number) and quantity (positive integer)
 */
const validateCart = (req, res, next) => {
  const { productId, quantity } = req.body;

  if (!productId || typeof productId !== "number") {
    return res.status(400).json({ error: "productId must be a number" });
  }

  if (!quantity || typeof quantity !== "number" || quantity < 1 || !Number.isInteger(quantity)) {
    return res.status(400).json({ error: "quantity must be a positive integer" });
  }

  next();
};

module.exports = validateCart;
