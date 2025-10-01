# Auth POC v2

A minimal Express/MongoDB JWT-auth proof of concept, organized into a clean MVC-style structure.

## Prerequisites

- Node.js ≥ 16
- A running MongoDB instance (local or Atlas)
- `.env` file at project root (see `.env.example` below)

## Environment Variables

Copy `.env.example` → `.env` and fill in:

```ini
MONGODB_URI=your_mongo_connection_string
JWT_SECRET=super-secret-key
ALLOWED_EMAILS=alice@example.com,bob@example.com
CORS_ORIGIN=http://localhost:8080
SALT_ROUNDS=10
PORT=3000
```

- **MONGODB_URI** — (required) MongoDB connection string
- **JWT_SECRET** — (required) Secret key for signing tokens
- **ALLOWED_EMAILS** — Comma-separated whitelist of signup emails
- **CORS_ORIGIN** — Frontend origin allowed for CORS (default `http://localhost:8080`)
- **SALT_ROUNDS** — bcrypt salt rounds (default `10`)
- **PORT** — Server port (default `3000`)

## Installation & Scripts

```bash
npm install
npm run dev    # nodemon server.js
npm start      # node server.js
```

## Project Structure

```
/my-auth-app
├── config
│   ├── db.js          # DB connection logic
│   └── index.js       # Centralized env-var parsing & validation
├── controllers
│   └── authController.js  # Signup & login handlers
├── middleware
│   ├── auth.js            # requireJwt
│   └── errorHandler.js    # global error catcher
├── models
│   └── User.js            # Mongoose model
├── routes
│   └── auth.js            # /auth/signup, /auth/login
├── utils
│   └── rateLimiter.js     # express-rate-limit config
├── app.js                 # Express app & middleware
├── server.js              # Start listening
└── .env.example           # Example env file
```

## Usage

1. Start your MongoDB.
2. `npm run dev`
3. **Signup**: `POST /auth/signup`
4. **Login**: `POST /auth/login`
5. Protect other routes by adding `requireJwt` middleware.

---

## Project Overview

This proof-of-concept demonstrates functionality in Node.js/JavaScript. The project entry point is server.js, app.js.

## Requirements
- Node.js 18 or later
- npm

## Installation

Install dependencies:
```bash
npm install
```

## Running the Project

Development mode:
```bash
npm run dev || npm start
```

Production mode:
```bash
npm run build || true
npm start
```

The service will start on the host and port defined by the environment variables. Defaults are typically http://localhost:3000.

## Available Scripts

- `start`: `cross-env NODE_ENV=deveopment node server.js`
- `dev`: `cross-env NODE_ENV=production nodemon server.js`

## Environment Variables
This project includes an `.env.example` file listing required variables with placeholder values. Copy it and update as needed:
```bash
cp .env.example .env
```
Do not commit the real `.env` file.


## Project Structure
```
Auth-poc-ABSTRACTED-OUT-v2/
├── server.js, app.js
├── package.json
├── .gitignore
└── README.md
```
