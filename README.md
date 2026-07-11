# ClickCart

ClickCart is a complete full-stack MERN e-commerce project designed for interviews and portfolio presentation. It includes a polished storefront, cart and wishlist flows, checkout, a payment-ready experience, admin screens, and a scalable folder structure.

## What is included
- Landing page, home page, product listing, product details, search, cart, checkout, payment, order success, order history, order tracking, wishlist, and profile pages
- Admin dashboard with products, orders, users, analytics, and upload flows
- JWT authentication, protected routes, and admin-only access
- Secure backend API with validation and clean modular routes
- Demo-ready payment flow with server-side verification logic

## Run locally
1. Install client dependencies
   ```bash
   cd client && npm install
   ```
2. Install server dependencies
   ```bash
   cd ../server && npm install
   ```
3. Start the backend
   ```bash
   npm run dev
   ```
4. Start the frontend in another terminal
   ```bash
   cd ../client && npm run dev
   ```

## Project structure
```text
clickcart/
├── client/
├── server/
└── README.md
```

## Notes
- The frontend runs on Vite at http://localhost:5173
- The API runs on http://localhost:5000
- The server uses a local MongoDB connection if available; otherwise it keeps the app runnable in demo mode