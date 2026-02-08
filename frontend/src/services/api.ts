import { Product } from "@/context/CartContext";

/**
 * In production, this would fetch from the Express backend at /api/products.
 * For the Lovable preview, we use in-memory mock data.
 */

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "Premium sound quality with noise cancellation.",
  },
  {
    id: 2,
    name: "Leather Backpack",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    description: "Durable, stylish backpack for everyday use.",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description: "Track fitness, notifications, and more.",
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Lightweight and comfortable for daily runs.",
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop",
    description: "Adjustable LED lamp with warm lighting.",
  },
  {
    id: 6,
    name: "Ceramic Mug Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop",
    description: "Set of 4 hand-crafted ceramic mugs.",
  },
];

const API_BASE = 'http://localhost:5000'; // store it in .env 

export async function fetchProducts(): Promise<Product[]> {
  if (!API_BASE) return MOCK_PRODUCTS;

  const res = await fetch(`${API_BASE}/api/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function addToCartAPI(productId: number, quantity: number) {
  if (!API_BASE) return { success: true };

  const res = await fetch(`${API_BASE}/api/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) throw new Error("Failed to add to cart");
  return res.json();
}
