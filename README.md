# Personal Website

[![Build and Deploy](https://github.com/alexberndt/bio/actions/workflows/deploy.yml/badge.svg)](https://github.com/alexberndt/bio/actions/workflows/deploy.yml)

A simple personal website built with [Vue 3](https://vuejs.org/) and [Vite](https://vite.dev/), deployed to [alexberndt.com](https://alexberndt.com).

---
## Run Locally

Run the production image (built with Node, served by nginx, same as on the server):

```bash
docker compose up --build
```

The site is served on http://localhost:8080.

## Deploy

Pushing to `main` deploys automatically via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): it builds the image, pushes it to [Docker Hub](https://hub.docker.com/r/lxberndt/cv) as `lxberndt/cv:latest` (plus a tag per commit SHA), then restarts the `cv` container on the server. The image and container keep the name `cv` from before this repo was renamed to `bio`.

To build and push by hand instead, target the server's architecture (`linux/amd64`, which differs from Apple Silicon):

```bash
docker login
docker buildx build --platform linux/amd64 -t lxberndt/cv:latest --push .
```

## On server

The `cv` container listens on `127.0.0.1:8080` only (never publish it on all interfaces, which would bypass TLS); the host's apache reverse proxy serves it on https://alexberndt.com. The image is public, so pulling needs no `docker login`. To redeploy by hand:

```bash
docker pull lxberndt/cv:latest
docker rm -f cv
docker run -d --name cv --restart unless-stopped -p 127.0.0.1:8080:80 lxberndt/cv:latest
docker image prune -f
```

---

## Development

Clone and install dependencies:

```bash
git clone git@github.com:alexberndt/bio.git
cd bio
npm install
```

Run the development server with hot reload on http://localhost:8080:

```bash
npm run dev
```

Lint, and build for production into `dist/`:

```bash
npm run lint
npm run build
npm run preview   # serve the production build locally
```

## Mac Setup

Install Node (20.19+ or 22.12+; the Docker build uses Node 26, which includes `npm`):

```bash
brew install node
```
