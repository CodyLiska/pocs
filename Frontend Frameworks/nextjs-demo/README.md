# nextjs-demo

A minimal Next.js project scaffolded with create-next-app. This repository demonstrates a clean project layout, linting configuration, and a basic example app under `src/`.

## Requirements
- Node.js 18+ (or the version supported by your Next.js configuration)
- npm, pnpm, or yarn

## Getting Started

Install dependencies:
```bash
npm install
# or
yarn
# or
pnpm install
```

Run the development server:
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

- `dev` → `next dev --turbopack`
- `build` → `next build`
- `start` → `next start`
- `lint` → `next lint`

Common ones include:
```bash
# Start dev server
npm run dev

# Type-check (if configured)
npm run type-check

# Lint code
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure
```
nextjs-demo/
├── public/                 # Static assets
├── src/                    # Application source
│   ├── app/                # App Router pages/layouts
│   └── ...                 # Components, lib, styles as added
├── eslint.config.mjs       # ESLint configuration
├── jsconfig.json           # JS/TS path aliases or compiler settings
├── next.config.mjs         # Next.js config
├── package.json
└── README.md
```

## Environment Variables

Create a `.env.local` file for local development:
```
# Example
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

Do not commit real secrets. If you need to share variable names, add an `.env.example` with placeholder values.

## Linting and Formatting

Use the provided ESLint configuration:
```bash
npm run lint
```

You can add Prettier if desired and run it with your editor or a script.

## Building and Running in Production
```bash
npm run build
npm start
```
This runs a production build and starts the server.

## Deployment

Next.js can be deployed to many platforms. Vercel is a common choice. See the official docs:
https://nextjs.org/docs/app/building-your-application/deploying
