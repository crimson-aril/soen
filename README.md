# SEON

SEON is a collaborative coding workspace built with React and Vite, an Express
API, MongoDB, Redis, and Socket.IO. It includes user accounts, direct and group
chat, live presence, typing indicators, and AI-assisted group conversations.

This repository is [crimson-aril/soen](https://github.com/crimson-aril/soen), a
fork of [ankurdotio/soen](https://github.com/ankurdotio/soen).

## Repository layout

- `frontend/` contains the React client.
- `backend/` contains the Express API and Socket.IO server.
- `compose.yaml` defines MongoDB and the application containers.
- `eslint-rules/` contains shared lint rules.

See the [frontend guide](frontend/README.md) and
[backend guide](backend/README.md) for package-specific setup and commands.

The [snippets](temp.md) include a small Express server and a sample
`package.json` for reference.

## Requirements

- Node.js 22 or later
- pnpm 12 or later (Corepack is included with Node.js)
- MongoDB
- Redis
- A Gemini API key for AI-assisted replies
- Docker Compose (optional, for containerized startup)

## Run locally

Start MongoDB and Redis using your preferred local installation. Then create
the backend environment file and configure its values:

```sh
cp backend/env_example.txt backend/.env
```

Set `MONGODB_URI`, `REDIS_HOST`, `REDIS_PORT`, `JWT_SECRET`, and
`Gemini_API_Key` in `backend/.env`. See the
[backend environment reference](backend/README.md#environment-variables).

Install and start the backend in one terminal:

```sh
cd backend
pnpm install
pnpm start
```

Install and start the frontend in another terminal:

```sh
cd frontend
pnpm install
pnpm dev
```

Open the URL printed by Vite, normally `http://localhost:5173/soen/`.

## Docker Compose

Compose starts MongoDB and the application containers. Redis still needs to be
available to the backend, and the backend environment file must exist first:

```sh
cp backend/env_example.txt backend/.env
```

Set `MONGODB_URI` to `mongodb://mongo:27017/soen-db` in that file, and set
`REDIS_HOST` to a Redis host reachable by the backend container. Then run:

```sh
docker compose up --build
```

The web client is served at `http://localhost:5173/soen/`, and the API is
available at `http://localhost:3000/`. Stop the containers with
`docker compose down`. Add `--volumes` to remove the MongoDB data volume.

## Useful commands

Run these commands from the relevant package directory:

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the frontend development server. |
| `pnpm build` | Build the frontend for production. |
| `pnpm preview` | Preview the production frontend build. |
| `pnpm lint` | Check package code with ESLint. |
| `pnpm start` | Start the backend with nodemon. |
| `pnpm test:api` | Run the frontend API and Socket.IO smoke script. |

The API smoke script creates users, a group, and messages in the configured
backend. Set `API_BASE` if the backend is not at `http://localhost:3000`.

## Contributing

Use the fork as your working repository and keep the original repository as
the upstream remote when syncing changes:

```sh
git remote add upstream https://github.com/ankurdotio/soen.git
git fetch upstream
```

The fork is already configured as `origin` when cloned from
`crimson-aril/soen`. Please open issues or pull requests against the repository
you intend to update.

## License and attribution

My modifications in this fork are licensed under the GNU General Public
License v3. I do not claim the original upstream code as my own; it remains
attributed to its original author. See the [LICENSE](LICENSE) file for the
license text.
