# BookBridge

BookBridge is a full-stack MERN marketplace for second-hand student books. Sellers can list and manage books, buyers can browse and contact sellers, and every seller profile supports ratings and reviews.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Uploads: local image upload with Multer

## Project Structure

```text
backend/   Express API, MongoDB models, JWT auth, uploads
frontend/  React app with Tailwind UI
```

## Quick Start

1. Open [backend/.env](/c:/Users/ABC/Downloads/BookBuy/BookBuy/backend/.env) and add a real MongoDB connection string and JWT secret.
2. Install the root tooling:

```bash
npm install
```

3. Install the backend and frontend dependencies:

```bash
npm run install:all
```

4. Start the full project from the root folder:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` and the frontend runs on `http://127.0.0.1:5173`.

## Backend Setup

1. Open [backend/.env](/c:/Users/ABC/Downloads/BookBuy/BookBuy/backend/.env) and add your MongoDB connection string and JWT secret.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Start the API:

```bash
npm run dev
```

The API runs on `http://localhost:5000`.

## Frontend Setup

1. Review [frontend/.env](/c:/Users/ABC/Downloads/BookBuy/BookBuy/frontend/.env) if your API is running elsewhere.
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Start the React app:

```bash
npm run dev
```

The frontend runs on Vite's default local port.

## Core Features

- JWT register/login flow
- Protected create, update, and delete book listings
- Search, filter, sort, and pagination for books
- Seller profiles with ratings and review history
- Local image upload endpoint
- Responsive marketplace UI with loading states

## API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Books

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`
- `GET /api/books/mine/listings`

### Users

- `GET /api/users/:id`

### Reviews

- `POST /api/reviews`
- `GET /api/reviews/:sellerId`

### Upload

- `POST /api/upload`
