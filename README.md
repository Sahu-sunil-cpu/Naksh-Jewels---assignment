# 🛍️ Naksh Jewels – Mini E-Commerce Module

This project is a mini e-commerce application built as part of the Naksh Jewels Full-Stack Internship Assessment. It demonstrates real-world full-stack development skills using React, Node.js, and Docker, with a focus on clean code, structure, and practical implementation.

---

## ✨ Features

### Frontend (React)
- Product listing page
- Product cards with image, name, price, and Add to Cart button
- Cart page with quantity update and remove item option
- Global state management
- Responsive design
- Functional components only
- No external UI libraries

### Backend (Node.js + Express)
- GET /products – Fetch product list
- POST /cart – Add or update cart items
- Validation middleware
- Centralized error handling
- In-memory data storage (no database)

### DevOps
- Dockerized frontend and backend
- Single-command startup using docker-compose

---

## 🧱 Tech Stack

Frontend:
- React
- TypeScript
- Context API / Zustand
- Axios

Backend:
- Node.js
- Express.js

DevOps:
- Docker
- Docker Compose

---

## 📁 Project Structure

Naksh-Jewels-Assignment/
├─ frontend/
│ ├─ Dockerfile
│ ├─ src/
│ └─ package.json
│
├─ backend/
│ ├─ Dockerfile
│ ├─ src/
│ │ ├─ routes/
│ │ ├─ controllers/
│ │ └─ index.js
│ └─ package.json
│
├─ docker-compose.yml
└─ README.md

---

## 🚀 Running the Project (Without Docker)

### Run Backend

cd backend
npm install
npm start

Backend runs on:
http://localhost:5000

### Run Frontend

cd frontend
npm install
npm run dev

## 🚀 Running the Project (With Docker)
docker-compose up --build


Application URLs

Frontend: http://localhost:8080

Backend: http://localhost:5000

