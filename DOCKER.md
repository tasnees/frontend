# Docker Setup for Qubic Frontend

## Quick Start

### Development Mode (with Hot Reload)

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

The frontend will be available at: **http://localhost:5173**
The backend API will be available at: **http://localhost:8000**

### Production Mode

To run the frontend in production mode with nginx:

```bash
# Update docker-compose.yml to use production target
docker-compose -f docker-compose.prod.yml up --build
```

## Services

| Service | Port | Description |
|---------|------|-------------|
| frontend | 5173 | Vite dev server (development) or nginx (production) |
| autopilot-worker | 8000 | FastAPI backend |
| db | 5433 | PostgreSQL database |

## Development Features

- ✅ **Hot Reload**: File changes automatically update in the browser
- ✅ **Volume Mounting**: Code changes sync between host and container
- ✅ **API Proxy**: `/api` routes automatically proxy to backend
- ✅ **Environment Variables**: Configure via `.env` file

## Useful Commands

```bash
# View logs
docker-compose logs -f frontend

# Restart frontend only
docker-compose restart frontend

# Rebuild frontend
docker-compose up -d --build frontend

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Access frontend container shell
docker exec -it qubic-frontend sh
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://autopilot-worker:8000

# Node Environment
NODE_ENV=development
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, change it in `docker-compose.yml`:

```yaml
ports:
  - "3000:5173"  # Use port 3000 on host instead
```

### Hot Reload Not Working

The Vite config includes `usePolling: true` for Docker compatibility. If hot reload still doesn't work:

1. Check that volumes are mounted correctly
2. Ensure the container has proper file permissions
3. Try rebuilding: `docker-compose up --build`

### Cannot Connect to Backend

Ensure the backend service is running:

```bash
docker-compose ps
docker-compose logs autopilot-worker
```

## Production Deployment

For production deployment, create `docker-compose.prod.yml`:

```yaml
version: "3.9"

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      target: production
    container_name: qubic-frontend-prod
    restart: always
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    depends_on:
      - autopilot-worker
```

Then run:

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Architecture

```
┌─────────────────────────────────────────┐
│           Docker Network                │
│                                         │
│  ┌──────────────┐    ┌──────────────┐  │
│  │   Frontend   │───▶│   Backend    │  │
│  │  (Vite/Nginx)│    │   (FastAPI)  │  │
│  │  Port: 5173  │    │  Port: 8000  │  │
│  └──────────────┘    └──────┬───────┘  │
│                              │          │
│                       ┌──────▼───────┐  │
│                       │  PostgreSQL  │  │
│                       │  Port: 5432  │  │
│                       └──────────────┘  │
└─────────────────────────────────────────┘
```

## Next Steps

1. **API Integration**: Connect components to real backend endpoints
2. **Authentication**: Implement JWT token handling
3. **State Management**: Add Redux or Zustand for global state
4. **Testing**: Set up testing with Vitest
5. **CI/CD**: Configure GitHub Actions for automated deployment
