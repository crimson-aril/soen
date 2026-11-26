# Backend

The backend is an Express API and Socket.IO server. It uses MongoDB for users,
groups, and messages, and Redis for session and presence data. Gemini provides
AI responses in group conversations when configured.

## Requirements

- Node.js 22 or later
- pnpm 12 or later
- MongoDB
- Redis
- A Gemini API key for AI replies

## Install and run

Start MongoDB and Redis, then create the local environment file:

```sh
cp env_example.txt .env
```

Edit `.env` with values for your local services and a strong JWT secret. Install
dependencies and start the server:

```sh
pnpm install
pnpm start
```

The API listens on port `3000` by default. Set `PORT` to use another port. The
root endpoint at `http://localhost:3000/` responds with `Hello World!`.

## Environment variables

Put these variables in `backend/.env`. Keep secrets out of source control.

| Variable | Example | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP and Socket.IO server port. |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/soen-db` | MongoDB connection string. Required at startup. |
| `REDIS_HOST` | `127.0.0.1` | Redis hostname. Defaults to `localhost`. |
| `REDIS_PORT` | `6379` | Redis port. Defaults to `6379`. |
| `REDIS_PASSWORD` | *(empty)* | Redis password, if authentication is enabled. |
| `JWT_SECRET` | *(choose a random value)* | Secret used to sign and verify login tokens. Required at startup. |
| `Gemini_API_Key` | *(your Gemini key)* | API key used for AI-assisted group replies. |

Generate a random JWT secret with Node.js:

```sh
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

The sample environment file contains placeholders. Replace them before
starting the service. MongoDB Atlas and hosted Redis can be used by setting the
connection values for those services.

## Commands

| Command | Description |
| --- | --- |
| `pnpm install` | Install backend dependencies from the lockfile. |
| `pnpm start` | Start the server with nodemon for local development. |
| `pnpm lint` | Check backend JavaScript with ESLint. |
| `pnpm lint:fix` | Apply automatic ESLint fixes where available. |

The `pnpm test` script is a placeholder and exits with an error because no
backend test suite is configured. The frontend package provides an API and
Socket.IO smoke script; see the [frontend guide](../frontend/README.md).

## HTTP API

All user, group, message, and AI routes are mounted under these prefixes:

| Prefix | Purpose |
| --- | --- |
| `/users` | Registration, login, profile, logout, user list, and presence. |
| `/groups` | Group creation, membership, settings, and file tree operations. |
| `/messages` | Direct and group message history. |
| `/ai` | AI-related HTTP endpoints. |

Most endpoints require a bearer token returned by registration or login.
Socket.IO connections also authenticate with that token. See the route files
under `routes/` for individual endpoints and accepted request fields.

## Docker Compose

From the repository root, copy and edit `backend/env_example.txt` to
`backend/.env`, then run:

```sh
docker compose up --build
```

Compose provides MongoDB and the application containers. The backend also
requires Redis; configure `REDIS_HOST` and `REDIS_PORT` in `backend/.env` to
point to a Redis service reachable from the backend container.
