# 🛒 MiniShop — Mini E-Commerce Application

A clean, production-ready mini e-commerce module built as a full-stack internship assessment project.

## Tech Stack

| Layer    | Technology              |
| -------- | ----------------------- |
| Frontend | React + Vite + Tailwind |
| Backend  | Node.js + Express       |
| State    | React Context API       |
| Database | In-memory (no DB)       |
| Docker   | Dockerfile + Compose    |

## Features

- **Product Listing** — Browse products fetched from the backend API
- **Shopping Cart** — Add, remove, and update item quantities
- **Responsive Design** — Works on mobile and desktop
- **Docker Ready** — Start with a single command

## Folder Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── products.controller.js
│   │   │   └── cart.controller.js
│   │   ├── middleware/
│   │   │   ├── validateCart.js
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   ├── products.routes.js
│   │   │   └── cart.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── Dockerfile
│   └── nginx.conf
│
├── src/                    # React frontend source
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── ProductCard.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── pages/
│   │   ├── Products.tsx
│   │   └── Cart.tsx
│   ├── services/
│   │   └── api.ts
│   └── App.tsx
│
├── docker-compose.yml
└── README.md
```

## Running Locally

### Frontend only (development)

```bash
npm install
npm run dev
```

The frontend runs with mock data when no backend URL is configured.

### Backend only

```bash
cd backend
npm install
npm run dev
```

Server starts at `http://localhost:5000`.

### Full stack (local)

1. Start backend: `cd backend && npm run dev`
2. Start frontend with API URL:
   ```bash
   VITE_API_URL=http://localhost:5000 npm run dev
   ```

## Running with Docker

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

The frontend container proxies `/api/*` requests to the backend service automatically via nginx.

## API Endpoints

### `GET /api/products`

Returns all available products.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Wireless Headphones",
    "price": 79.99,
    "image": "https://...",
    "description": "Premium sound quality..."
  }
]
```

### `POST /api/cart`

Adds a product to the cart.

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Validation:**
- `productId` — required, must be a number
- `quantity` — required, must be a positive integer

**Response (201):**
```json
{
  "message": "Item added to cart",
  "cart": [{ "productId": 1, "quantity": 2 }]
}
```

## Design Decisions

- **No authentication or payment** — kept scope focused per requirements
- **In-memory data** — no database dependency for simplicity
- **React Context API** — lightweight state management without Redux overhead
- **Mock data fallback** — frontend works standalone when backend is unavailable
- **Clean separation** — controllers, routes, and middleware are properly separated
