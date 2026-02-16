# NovaStore - Full Stack E-Commerce Template

## Project Structure

```txt
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── home/
│   │   │   ├── layout/
│   │   │   └── products/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Quick Start

1. Start MongoDB locally.
2. Copy env files:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.example frontend/.env`
3. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
4. Run both services:
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`

## Features delivered

- JWT auth + protected/admin routes
- Product/category/order/review Mongo schemas
- Modular Express API controllers/routes
- React + Vite pages for home/category/product/cart/checkout/auth/dashboard/admin
- Cart persistence via localStorage
- SEO tags, toasts, loading skeleton, reusable components
- Responsive modern UI baseline
