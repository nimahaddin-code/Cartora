# Cartora

Cartora is a commerce operations dashboard for online stores. It helps teams manage customers, products, orders, payment status, fulfillment status, and low-stock inventory from one clean workspace.

This project is designed as a portfolio-ready full-stack application for remote developer applications.

## Features

- SaaS-style landing page
- Commerce operations dashboard
- Customer CRUD API
- Product CRUD API
- Product detail, update, and delete API
- Order creation and listing API
- Order item relationship
- Payment status tracking
- Fulfillment status tracking
- Revenue summary
- Low-stock product alerts
- PostgreSQL database with Prisma schema
- Zod validation
- Seed data for realistic demo
- Responsive UI for desktop and mobile
- Mock authentication concept using a demo admin

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Zod
- Docker Compose
- npm

## Database Schema Overview

Main models:

- `Customer`: buyer profile with segment and orders
- `Product`: catalog item with SKU, price, category, and stock
- `Order`: customer order with status, payment status, subtotal, shipping, and total
- `OrderItem`: relation between orders and products

Enums:

- `OrderStatus`: PENDING, PAID, FULFILLING, SHIPPED, CANCELLED
- `PaymentStatus`: UNPAID, PAID, REFUNDED

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

```bash
cp .env.example .env
```

### 3. Start PostgreSQL

```bash
docker compose up -d
```

### 4. Run database migration

```bash
npm run prisma:migrate
```

### 5. Seed demo data

```bash
npm run prisma:seed
```

### 6. Start development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Demo Login

```text
Email: admin@cartora.dev
Password: demo1234
```

## API Routes

```text
GET    /api/customers
POST   /api/customers

GET    /api/products
POST   /api/products
GET    /api/products/:id
PATCH  /api/products/:id
DELETE /api/products/:id

GET    /api/orders
POST   /api/orders
```

## Folder Structure

```text
cartora/
├── app/
│   ├── api/
│   ├── dashboard/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
├── prisma/
├── docker-compose.yml
├── package.json
└── README.md
```

## GitHub Repository Description

Commerce operations dashboard built with Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and API Routes.

## First Commit Message

```text
Initial commit: add Cartora commerce operations dashboard
```

## Setup with GitHub Desktop

1. Download and unzip this project.
2. Open GitHub Desktop.
3. Click **File > Add Local Repository**.
4. Choose the `cartora` folder.
5. If prompted, create a new repository from the folder.
6. Commit with: `Initial commit: add Cartora commerce operations dashboard`.
7. Click **Publish repository**.
8. Choose **Public** visibility.
9. Pin the repo on your GitHub profile.

## Future Improvements

- Add cart and checkout flow
- Add Stripe test checkout
- Add product image upload
- Add customer segmentation filters
- Add analytics charts
- Add CSV export
- Add role-based admin authentication
