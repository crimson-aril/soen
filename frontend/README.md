# Frontend

The frontend is a React 19 single-page application built with Vite. It
provides account screens, group and direct messaging, presence, and a
collaborative coding workspace.

## Requirements

- Node.js 22 or later
- pnpm 12 or later
- The backend running at the URL configured by `VITE_API_URL`

## Install and run

```sh
pnpm install
pnpm dev
```

Vite prints the local URL when it starts. The default application base path is
`/soen/`, so open `http://localhost:5173/soen/`.

## Environment variables

Create a local `.env` file in `frontend/` when you need to change the defaults.
The tracked `env_vite_example.txt` is a reference and is not loaded by Vite as
an environment file automatically.

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:3000` | Backend URL used for HTTP and Socket.IO connections. |
| `VITE_BASE_PATH` | `/soen/` | Public path for the client and its assets. |

For local development, Vite proxies the API paths to `VITE_API_URL`. For a
production build, the frontend needs a URL reachable from the user's browser.

## Commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm build` | Create the optimized production build in `dist/`. |
| `pnpm preview` | Serve the production build locally for review. |
| `pnpm lint` | Check dependencies and lint frontend source files. |
| `pnpm lint:fix` | Apply automatic ESLint fixes where available. |
| `pnpm test:api` | Run the API and Socket.IO smoke script against a live backend. |

Set `API_BASE` to target another backend when running the smoke script:

```sh
API_BASE=http://localhost:3000 pnpm test:api
```

The script creates test users, a group, and messages in the target database.
Use it with a development database.

## Production build

Vite build variables are embedded in the generated client at build time. Set
`VITE_API_URL` and `VITE_BASE_PATH` before building if the deployment uses
different values:

```sh
VITE_API_URL=https://api.example.com \
  VITE_BASE_PATH=/soen/ \
  pnpm build
```

The Docker image serves the built files through Nginx. From the repository
root, use `docker compose up --build` as described in the root README.
