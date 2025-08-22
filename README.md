# Daily GK/GS App

Stack: HTML/CSS/JS frontend, Node.js API, MySQL, PHP admin, Nginx, Docker.

## Run locally

- Prereqs: Docker and Docker Compose
- Start: `docker compose up -d --build`
- App: http://localhost/
- Admin: http://localhost/admin (password from ADMIN_PASSWORD in compose)
- API health: http://localhost/api/health
- phpMyAdmin: http://localhost:8080/

## Environment

Configured in docker-compose.yml. Change passwords/secrets before production.

## Deploy

- Provision a VM with Docker
- Set DNS A record to the VM IP
- Use a reverse proxy with SSL (e.g., Caddy or Nginx + Certbot) or replace the provided Nginx with one configured for TLS.
- Run `docker compose up -d` on the server.
