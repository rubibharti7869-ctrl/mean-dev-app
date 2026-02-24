# MEAN Task App — Full Project (minimal, ready-to-run)

This repository contains a minimal MEAN-style (MongoDB, Express, Angular-like) task app with Dockerfiles, docker-compose, nginx reverse-proxy and a sample GitHub Actions CI/CD workflow.

> NOTE: The frontend provided here is a lightweight vanilla-JS static SPA that calls the backend API. This keeps the project small and runnable without a full Angular CLI build step. If you prefer a real Angular CLI project, replace the `frontend/src` folder with an Angular project and update the Dockerfile accordingly.

## Contents

- `backend/` — Express + Mongoose API
- `frontend/` — Lightweight static SPA (in `src/`) to interact with backend
- `Dockerfile`s for both backend and frontend
- `docker-compose.yml` — runs backend, frontend, mongo, nginx
- `nginx.conf` — reverse proxy configuration
- `.github/workflows/deploy.yml` — CI/CD sample pipeline (Docker Hub + SSH deploy)

## Quick local run (docker-compose)

1. Ensure Docker & docker-compose are installed.
2. From project root:
```bash
docker-compose up --build -d
```
3. Open `http://localhost` (nginx listens on port 80 and proxies frontend; frontend also exposed on port 8080).

## Backend

- Base URL for API: `/api/tasks`
- Example:
  - GET `/api/tasks`
  - POST `/api/tasks` with JSON `{ "title": "Buy milk", "description": "2 liters" }`

## CI/CD (GitHub Actions)

The included workflow builds and pushes Docker images to Docker Hub and SSHs into your VM to pull & restart containers.

You need to add these repository secrets:
- `DOCKER_USER` — Docker Hub username
- `DOCKER_PASS` — Docker Hub password (or access token)
- `VM_IP` — Public IP of the Ubuntu VM
- `SSH_KEY` — Private SSH key with access to `ubuntu@VM_IP`

The workflow assumes there is a `docker-compose.yml` on the VM at `~/deploy/docker-compose.yml`. You may copy the project's `docker-compose.yml` to that location.

## Notes & Next steps

- For a full Angular app, scaffold with Angular CLI and replace `frontend/src` files. Update `frontend/Dockerfile` to run `ng build` and serve `dist` via nginx.
- Secure your VM (firewall, SSH keys).
- Persist MongoDB data (docker-compose already mounts `mongo_data` volume).

