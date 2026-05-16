# Codecamp Exercise: Cloud & Dockerization

## Learning Objectives

- Write a multi-stage Dockerfile for a Next.js application
- Create a `docker-compose.yml` for local development with multiple services
- Understand Docker image layers and caching for faster builds
- Configure environment variables in Docker
- Use health checks and restart policies

## Exercise Instructions

### Setup

1. **Fork** this repository and **clone** your fork
2. Install Docker Desktop (if not already installed)
3. Review the existing Next.js app in `src/`

### Step 1: Write a Dockerfile (`Dockerfile`)

Create a multi-stage Dockerfile:

1. **Stage 1: deps** — Install dependencies
   - Use `node:20-alpine` as base
   - Copy `package.json` and `package-lock.json`
   - Run `npm ci`

2. **Stage 2: builder** — Build the app
   - Copy source code from the project
   - Copy `node_modules` from deps stage
   - Run `npm run build`

3. **Stage 3: runner** — Production image
   - Use `node:20-alpine`
   - Set `NODE_ENV=production`
   - Copy the built `.next/` output and `public/` directory
   - Expose port 3000
   - Set the start command: `npm start`

### Step 2: Create docker-compose.yml (`docker-compose.yml`)

- Define a `web` service using the Dockerfile
- Map port `3000:3000`
- Add a `postgres` service using `postgres:16-alpine`
- Set environment variables for the database
- Add a health check for the web service
- Use a named volume for Postgres data persistence

### Step 3: Create a `.dockerignore` file

- Exclude `node_modules/`, `.next/`, `.git/`, `.env.local`

### Step 4: Build and Test

```bash
docker compose build
docker compose up -d
curl http://localhost:3000
```

## Acceptance Criteria

- [ ] Dockerfile uses multi-stage build (3 stages)
- [ ] `docker compose build` succeeds without errors
- [ ] `docker compose up` starts both web and postgres services
- [ ] Web service is accessible at `http://localhost:3000`
- [ ] Postgres data persists across container restarts (named volume)
- [ ] `.dockerignore` excludes `node_modules` and `.next`
- [ ] Health check is configured for the web service

## File Structure

```
codecamp-exercise-cloud-docker/
├── README.md
├── LICENSE
├── .gitignore
├── Dockerfile                    # TODO: Multi-stage build
├── docker-compose.yml            # TODO: Service definitions
├── .dockerignore                 # TODO: Exclude build artifacts
├── package.json
├── next.config.ts
├── tsconfig.json
├── src/
│   └── app/
│       ├── layout.tsx            # Root layout (provided)
│       └── page.tsx              # Home page (provided)
```

## Commands

```bash
docker compose build      # Build the Docker image
docker compose up -d      # Start services in background
docker compose logs -f    # View logs
docker compose down       # Stop and remove containers
docker compose down -v    # Also remove volumes
```

## Tips

- Use `COPY --from=deps /app/node_modules ./node_modules` to copy from a previous stage
- The `.next/standalone` output mode (set in `next.config.ts`) produces a minimal production bundle
- Use `depends_on` in docker-compose to ensure Postgres starts before the web service
- Health check: `curl -f http://localhost:3000 || exit 1`
