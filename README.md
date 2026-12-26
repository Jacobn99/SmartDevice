# Smart Assistant

A minimal React and Express scaffold for a privacy-focused smart home assistant. Both development servers listen on `127.0.0.1` by default.

## Install

Use Node.js 22 LTS (22.12 or later in the 22.x line) or Node.js 24 LTS, npm 10 or later, and Git. Run the commands from the repository root. npm workspaces install both projects using the shared `package-lock.json`.

```sh
npm ci
```

For local configuration, optionally create a root `.env` from `.env.example`.

```powershell
Copy-Item .env.example .env
```

On Linux, use `cp .env.example .env`. The default ports work without a `.env`. The API key variables are placeholders for future backend integrations. Keep real keys in the ignored `.env` file. Vite reads the two port settings from the root for its dev configuration.

## Develop

Run one command in each of two terminals at the repository root.

```sh
npm run dev:backend
```

```sh
npm run dev:frontend
```

Open `http://127.0.0.1:5173` for the React placeholder. Vite forwards `/api` requests to Express at `http://127.0.0.1:3000`, or to the configured `BACKEND_PORT`. Express currently returns its default HTTP 404 response for every path. The proxy is part of the Vite development server.

## Build and test

```sh
npm run typecheck
npm run build
npm test
```

Vite writes browser assets to `frontend/dist/`. TypeScript emits the backend to `backend/dist/`. Run `npm run start --workspace backend` to launch the compiled backend.

Vitest runs in both workspaces and exits successfully when the suites are empty. Frontend tests can live under `frontend/src/` and backend tests under `backend/tests/`. Name test files with `.test` or `.spec` before the TypeScript extension. Supertest is installed in the backend for future HTTP tests. Use `npm run test:watch --workspace frontend` or `npm run test:watch --workspace backend` to watch one suite.

## Project layout

- `frontend/` contains the React entry point and Vite configuration, with starter directories for components, pages, hooks, and services.
- `backend/` contains the Express entry point and Vitest configuration, with starter directories for routes, controllers, services, middleware, database code, and tests.
- `hardware/` is reserved for future Raspberry Pi setup and device code.
- `tsconfig.json` files define type checking for each workspace. The backend's `tsconfig.build.json` emits only `backend/src/`.
- `.env.example` documents local configuration. `.gitignore` excludes local environment files, generated output, and SQLite files and sidecars.

## Future Raspberry Pi setup

Use 64-bit Raspberry Pi OS and install dependencies on the Pi with `npm ci` so npm selects the Linux ARM64 binaries. The backend includes `better-sqlite3` and its TypeScript declarations. If a prebuilt SQLite binding is unavailable for the target, a source build requires Python and the platform's C/C++ build tools.

Future integrations include the OpenAI or Groq API, YouTube Data and IFrame Player APIs, Vosk and its speech recognition models, eSpeak NG, openWakeWord and its models, and Raspberry Pi camera and microphone support. Install and configure these when implementing the corresponding features.
