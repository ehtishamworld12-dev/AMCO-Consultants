# AMCO Consultants

The AMCO Consultants website is a React application built with Vite. It includes pre-rendered pages for the company site and a Node.js server for the resource-library API and owner resource manager.

## Requirements

- Node.js 22 (the GitHub Pages workflow uses Node.js 22)
- npm

## Local development

Install dependencies:

```sh
npm ci
```

Run the website and API in separate terminals:

```sh
npm run dev:api
```

```sh
npm run dev
```

Open the Vite URL shown in the terminal. The development server proxies `/api` requests to the API server on port `8787`.

## Build and run in production

Build the static site and pre-render its pages:

```sh
npm run build
```

Then start the Node.js server:

```sh
npm start
```

By default, the server listens on port `8787`. Open `http://localhost:8787/AMCO/`. Set the `PORT` environment variable to use another port. The production server serves both the generated site and its `/api` endpoints.

To preview only the generated static files, run:

```sh
npm run preview
```

The static preview does not run the Node.js API.

## Resource manager setup

Create local owner credentials once:

```sh
npm run setup-owner
```

This creates a private `.env` file and prints the generated password once. Save it securely. Do not commit `.env`. The server also accepts `OWNER_USERNAME`, `OWNER_PASSWORD`, and `SESSION_SECRET` as environment variables; the password must be at least 16 characters and the session secret at least 32 characters to enable owner access.

Resource data is stored in `data/resources.json` by default. Set `DATA_DIR` to use a different storage directory. Back up this directory to preserve published resources.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when changes are pushed to `main`. The Vite base path is `/AMCO/`, matching this repository's Pages URL.

GitHub Pages serves static files only. The resource API and owner manager require the Node.js server; deploying the Pages workflow alone does not run those API endpoints. To use those features in production, host the Node.js server and make `/api` requests reach it on the same origin.

## Project structure

- `src/` — React application, page content, and styles
- `public/` — static brand assets
- `data/resources.json` — resource-library storage
- `server/index.js` — static-site and resource API server
- `scripts/prerender.mjs` — generates pre-rendered HTML pages during the build
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow
