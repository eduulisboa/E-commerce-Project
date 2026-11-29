# Art Supply Shop: Full-Stack E-commerce

Final project from my software development bootcamp: an online shop built with
**React + TypeScript + Redux Toolkit + Material UI** on the frontend and
**Node.js + Express + MongoDB (Mongoose) + JWT auth** on the backend.

## Features

- Browse products with live search (by name or category)
- Product detail pages that work with direct links and refreshes
- Favorites and a shopping cart that survive page refreshes
- Sign up, log in, edit profile, stay logged in after refresh
- Checkout with prices calculated on the server, and an order history page
- Admin-only endpoint for adding products

## Project structure

```
api/      Express REST API (TypeScript)
client/   React app (Create React App, TypeScript)
```

## Running it locally

You need **Node.js 18 or newer** and a **MongoDB** database. The easiest option
is a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas). A local
MongoDB works too.

### 1. Backend

```bash
cd api
cp .env.example .env      # then edit .env: MONGODB_URI and JWT_SECRET
npm install
npm run seed              # adds sample products (+ admin user from .env)
npm run dev               # http://localhost:8000
```

Check it works: open http://localhost:8000/products

### 2. Frontend

In a second terminal:

```bash
cd client
cp .env.example .env      # points to http://localhost:8000 by default
npm install
npm start                 # http://localhost:3000
```

## API

| Method | Route              | Auth          | Description                    |
| ------ | ------------------ | ------------- | ------------------------------ |
| GET    | `/products`        |               | List products                  |
| GET    | `/products/:id`    |               | Get one product                |
| POST   | `/products`        | admin         | Create a product               |
| POST   | `/users`           |               | Register                       |
| POST   | `/users/login`     |               | Log in, returns `{ userData, token }` |
| GET    | `/users/me`        | logged in     | Current user                   |
| PUT    | `/users/:id`       | same user     | Update first/last name         |
| POST   | `/orders/:userId`  | same user     | Place an order `{ productList: [{ productId, quantity }] }` |
| GET    | `/orders/:userId`  | same user     | Order history                  |
| GET    | `/health`          |               | Health check                   |

Authenticated requests send `Authorization: Bearer <token>`.

## Deploying

**Backend** (Render, Railway, Fly.io...):
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variables: `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN` (your frontend URL)

**Frontend** (Netlify, Vercel...):
- Build command: `npm run build`, publish directory: `build`
- Environment variable: `REACT_APP_API_URL` = your backend URL
- Add a rewrite so all routes serve `index.html` (on Netlify, a `_redirects`
  file with `/* /index.html 200`)

> Note: free hosting tiers often put apps to sleep, so the first request after
> a while can take 30-60 seconds.
