# hello-world

The Learning Place — a minimal hello-world web application used to demonstrate a
working Cloud Agent development environment.

## Stack

- Node.js (>= 20) with [Express](https://expressjs.com/)
- Zero-config tests via the built-in `node --test` runner

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server with live reload on http://localhost:3000
```

Then open http://localhost:3000 and use the form to request a personalised greeting.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the server |
| `npm run dev` | Start the server with `--watch` live reload |
| `npm test` | Run the test suite |

## API

| Endpoint | Description |
| --- | --- |
| `GET /` | Serves the web UI |
| `GET /api/health` | Health check returning `{ status, uptime }` |
| `GET /api/greeting?name=<name>` | Returns `{ message: "Hello, <name>!" }` (defaults to `World`) |

## Cloud Agent environment

The development environment is defined in [`.cursor/environment.json`](.cursor/environment.json):

- `install`: `npm ci` refreshes dependencies from the lockfile.
- `terminals`: a `dev-server` terminal runs `npm run dev`.
