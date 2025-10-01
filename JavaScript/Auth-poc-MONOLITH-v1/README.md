# Authentication POC Monolith v1

This repository contains a proof-of-concept (POC) for a simple, secure authentication service built with Node.js, Express, MongoDB (Mongoose), and JSON Web Tokens (JWT). It includes features such as:

- **User Registration & Login** with bcrypt password hashing
- **Email Allow-List** to restrict sign-ups to approved addresses
- **Rate Limiting** on auth endpoints
- **Security Middleware** (Helmet, CORS)
- **Async Error Handling** (express-async-handler)
- **JWT-Based Protected Routes**
- **Environment-Driven Configuration**

---

## Table of Contents

- [Authentication POC Monolith v1](#authentication-poc-monolith-v1)
  - [Table of Contents](#table-of-contents)
  - [Prerequisites](#prerequisites)
  - [Installation \& Setup](#installation--setup)
  - [Configuration](#configuration)
  - [Running the Service](#running-the-service)
  - [API Endpoints](#api-endpoints)
    - [1) Register a New User (Signup)](#1-register-a-new-user-signup)
    - [2) Login](#2-login)
    - [3) Protected Route Example](#3-protected-route-example)
  - [Allow-List Management](#allow-list-management)
  - [Code Structure](#code-structure)
  - [Security \& Best Practices](#security--best-practices)
  - [Suggestions for Improvement](#suggestions-for-improvement)
  - [Project Overview](#project-overview)
  - [Requirements](#requirements)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
  - [Available Scripts](#available-scripts)
  - [Environment Variables](#environment-variables)
  - [Project Structure](#project-structure)

---

## Prerequisites

- Node.js v14+ and npm
- MongoDB instance (local or Atlas)

---

## Installation & Setup

1. **Clone the repo**

   ```bash
   git clone <repo-url>
   cd auth-poc
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a `.env` file** (see [Configuration](#configuration))

---

## Configuration

Create a `.env` file in the project root with the following variables:

```ini
# Server
PORT=3000

# Security
SALT_ROUNDS=12         # bcrypt salt rounds
JWT_SECRET=<long_random_string>

# MongoDB connection URI
MONGODB_URI=mongodb://localhost:27017/simpleAuth

# CORS settings
CORS_ORIGIN=http://localhost:8080

# Comma-separated list of allowed emails for sign-up
ALLOWED_EMAILS=alice@example.com,bob@domain.com,carol@site.org
```

> **Note:** In production, use a secrets manager or vault instead of a plain `.env` file.

---

## Running the Service

Start the server:

```bash
npm start
```

The server listens on `http://localhost:<PORT>`.

---

## API Endpoints

### 1) Register a New User (Signup)

```
POST /signup
Content-Type: application/json
```

**Request Body**:

```json
{
  "email": "example@example.com",
  "password": "strongPassword123"
}
```

- **Checks**:

  - Email must be on the allow-list
  - Password must be at least 6 characters

- **Response (201 Created)**:

  ```json
  {
    "success": true,
    "message": "User created",
    "user": {
      "id": "<user-id>",
      "email": "example@example.com",
      "createdAt": "2025-07-xxTxx:xx:xx.xxxZ",
      "updatedAt": "2025-07-xxTxx:xx:xx.xxxZ"
    }
  }
  ```

### 2) Login

```
POST /login
Content-Type: application/json
```

**Request Body**:

```json
{
  "email": "example@example.com",
  "password": "strongPassword123"
}
```

- **Response (200 OK)**:

  ```json
  {
    "success": true,
    "message": "Logged in successfully",
    "token": "<JWT_TOKEN>"
  }
  ```

### 3) Protected Route Example

```
GET /api/data
Authorization: Bearer <JWT_TOKEN>
```

- **Response (200 OK)**:

  ```json
  {
    "success": true,
    "data": "Secret data for user <user-id>"
  }
  ```

---

## Allow-List Management

- Emails allowed to sign up are stored in the `ALLOWED_EMAILS` env var (comma-separated).
- To update the list at runtime, modify `.env` and restart the server.

---

## Code Structure

```
├── index.js              # Main server file
├── models
│   ├── User.js           # Mongoose User schema
│   └── AllowedEmail.js   # Mongoose Allow-list schema (if using DB approach)
├── middleware
│   └── requireJwt.js     # JWT verification middleware
├── routes
│   └── auth.js           # Modularized auth routes (optional)
├── scripts
│   └── seedAllowed.js    # Script to seed allow-list in DB
└── .env                  # Environment config (not in VCS)
```

---

## Security & Best Practices

- **Helmet** for secure HTTP headers
- **CORS** configured explicitly
- **Rate limiting** on auth endpoints to prevent brute-force
- **bcrypt** for password hashing
- **JWT** for stateless session handling
- **Async error handling** with `express-async-handler`
- **Global error handler** for consistent JSON errors

---

## Suggestions for Improvement

1. **Email format & password strength validation** (e.g., `validator` library)
2. **Structured logging** (Winston, Pino) instead of `console.log`
3. **Unit & integration tests** (Jest + Supertest)
4. **OAuth2 / social login** for extensibility
5. **Token refresh / revocation** flow with refresh tokens
6. **Account management**: password reset, email verification, role-based access
7. **Deployment**: Dockerize and deploy to AWS/GCP/Azure

---

> _This README documents the full setup and best practices for the Authentication POC._

---

## Project Overview

This proof-of-concept demonstrates functionality in Node.js/JavaScript. The project entry point is index.js.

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

- `test`: `echo "Error: no test specified" && exit 1`

## Environment Variables
See application code for any required environment variables.


## Project Structure
```
Auth-poc-MONOLITH-v1/
├── index.js
├── package.json
├── .gitignore
└── README.md
```
