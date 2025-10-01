# todos-express-starter

This is a starter kit for building a todo app with sign in functionality using
[Express](https://expressjs.com/), [Passport](https://www.passportjs.org/) and
[SQLite](https://www.sqlite.org/).

The following is a list of complete, working example apps that have been built
using this kit as a starting point.

* [todos-express-password](https://github.com/passport/todos-express-password)

  Illustrates how to sign in with a username and password.

* [todos-express-password-flash](https://github.com/passport/todos-express-password-flash)

  Illustrates how to sign in with a username and password and use the flash for
  informative messages.

* [todos-express-google](https://github.com/passport/todos-express-google)

  Illustrates how to sign in with Google via OpenID Connect.

* [todos-express-google-oauth2](https://github.com/passport/todos-express-google-oauth2)

  Illustrates how to sign in with Google via OAuth 2.0.

* [todos-express-email](https://github.com/passport/todos-express-email)

  Illustrates how to sign in with email via magic link.

* [todos-express-auth0](https://github.com/passport/todos-express-auth0)

  Illustrates how to implement sign in by integrating with Auth0 via OpenID Connect.

* [todos-express-openidconnect](https://github.com/passport/todos-express-openidconnect)

  Illustrates how to implement sign in by integrating with an identity provider (IdP) via OpenID Connect.

## License

[The Unlicense](https://opensource.org/licenses/unlicense)

## Credit

Created by [Jared Hanson](https://www.jaredhanson.me/)

---

## Project Overview

This proof-of-concept demonstrates functionality in Node.js/JavaScript. The project entry point is app.js.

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

- `start`: `node ./bin/www`

## Environment Variables
See application code for any required environment variables.


## Project Structure
```
username-password-tutorial/
├── app.js
├── package.json
├── .gitignore
└── README.md
```
