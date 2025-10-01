# todo-mvc-auth-microsoft

---

## Project Overview

This proof-of-concept demonstrates functionality in Node.js/JavaScript. The project entry point is server.js.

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

- `start`: `nodemon server.js`
- `test`: `echo "Error: no test specified" && exit 1`

## Environment Variables
See application code for any required environment variables.


## Project Structure
```
todo-mvc-auth-microsoft/
├── server.js
├── package.json
├── .gitignore
└── README.md
```
