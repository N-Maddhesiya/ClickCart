# ClickKart

ClickKart is a full-stack MERN e-commerce platform that enables users to browse products, manage shopping carts and wishlists, place orders, and securely authenticate. It also provides an admin dashboard for managing products, orders, users, and platform analytics.
![Alt text](Screenshot(320).png)
![Alt text](Screenshot(320).png)

## Problem Statement

Many beginner e-commerce projects only demonstrate frontend design without complete backend functionality or secure authentication. ClickKart addresses this by implementing a production-inspired architecture with RESTful APIs, JWT authentication, role-based access control, and a scalable MERN stack.

---

## Features

### Customer Features

- JWT Signup and Login
- Secure Authentication
- Browse Products
- Search Products
- Filter Products
- Product Details
- Shopping Cart
- Wishlist
- Checkout
- Payment-ready Workflow
- Order Success Page
- Order History
- Order Tracking
- User Profile

### Admin Features

- Admin Dashboard
- Product Management (Add, Update, Delete)
- Order Management
- User Management
- Dashboard Analytics
- Product Image Upload

### Backend Features

- RESTful APIs
- JWT Authentication
- Password Encryption (bcrypt)
- Role-Based Authorization
- Input Validation
- Error Handling
- Modular Architecture

### Frontend Features

- Responsive UI
- React Router
- Dynamic Product Pages
- API Integration using Axios
- Reusable Components

---
![Alt text](Screenshot(321).png)
![Alt text](Screenshot(322).png)
![Alt text](Screenshot(323).png)

## Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS / Tailwind CSS

### Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt

### Database

- MongoDB
- Mongoose

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Project Architecture

```text
React Frontend
        │
      Axios
        │
Node.js + Express REST API
        │
    MongoDB Atlas
```

---

## Folder Structure

```text
ClickKart/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── assets/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── uploads/
│
└── README.md
```

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <your-github-repository-url>
cd ClickKart
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Update `.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start Backend

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal

```bash
cd client
npm install
npm run dev
```

---

## API Modules

### Authentication

- POST /api/auth/register
- POST /api/auth/login

### Products

- GET /api/products
- GET /api/products/:id
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id

### Cart

- Add to Cart
- Update Cart
- Remove from Cart

### Orders

- Create Order
- Get Orders
- Track Order

### Users

- User Profile
- Update Profile

---

## Future Scope

- Stripe / Razorpay Integration
- Coupon System
- Product Reviews & Ratings
- Email Notifications
- Inventory Management
- AI Product Recommendation
- Sales Reports

---

## Resume Project Description

**ClickKart** is a full-stack MERN e-commerce platform featuring secure JWT authentication, product and order management, shopping cart, wishlist, checkout workflow, and an admin dashboard built using RESTful APIs and MongoDB.

---

## Notes

- Frontend runs on **http://localhost:5173**
- Backend runs on **http://localhost:5000**
- Uses MongoDB Atlas (or local MongoDB)
- Designed with a modular MERN architecture for scalability and maintainability.
