# Docker Quick Start Guide

## Prerequisites

- Docker Desktop installed and running
- Docker Compose v2.0+

## First Time Setup

1. **Copy the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file with your configuration:**
   - Update database credentials if needed
   - Set your backend API URL
   - Configure any additional services

## Development Mode

### Start All Services

```bash
docker-compose up -d
```

This will start:
- **PostgreSQL** on port 5433
- **Backend API** on port 8000
- **Frontend** on port 5173 (with hot reload)

### Access Services

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f autopilot-worker
docker-compose logs -f db
```

### Stop Services

```bash
docker-compose down
```

### Rebuild After Changes

```bash
# Rebuild specific service
docker-compose up -d --build frontend

# Rebuild all services
docker-compose up -d --build
```

## Production Mode

### Start Production Services

```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

This will:
- Build optimized frontend with nginx
- Use production database settings
- Serve frontend on port 80

### Access Production

- Frontend: http://localhost (port 80)
- Backend API: http://localhost:8000

## Common Commands

```bash
# Check service status
docker-compose ps

# Restart a service
docker-compose restart frontend

# Execute command in container
docker exec -it qubic-frontend sh

# View database
docker exec -it qubic-db psql -U qubic -d qubic_db

# Remove everything including volumes
docker-compose down -v
```

## Troubleshooting

### Port Already in Use

Edit `docker-compose.yaml` and change the port mapping:
```yaml
ports:
  - "3000:5173"  # Use port 3000 instead
```

### Hot Reload Not Working

1. Check that volumes are mounted: `docker-compose ps`
2. Rebuild: `docker-compose up -d --build frontend`
3. Check logs: `docker-compose logs -f frontend`

### Backend Connection Issues

1. Verify backend is running: `docker-compose ps autopilot-worker`
2. Check logs: `docker-compose logs -f autopilot-worker`
3. Ensure database is healthy: `docker-compose ps db`

### Database Connection Failed

1. Check database logs: `docker-compose logs -f db`
2. Verify environment variables in `.env`
3. Ensure database is healthy: `docker exec -it qubic-db pg_isready -U qubic`

### Clean Start

```bash
# Stop and remove everything
docker-compose down -v

# Remove all images
docker-compose down --rmi all -v

# Start fresh
docker-compose up -d --build
```

## Development Workflow

1. **Make code changes** in your editor
2. **Changes auto-reload** in the browser (frontend)
3. **Backend changes** may require restart: `docker-compose restart autopilot-worker`
4. **Install new packages:**
   ```bash
   # Frontend
   docker exec -it qubic-frontend npm install <package-name>
   
   # Backend (if Node.js)
   docker exec -it qubic-backend npm install <package-name>
   ```

## Environment Variables

Key variables in `.env`:

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_USER` | Database username | qubic |
| `POSTGRES_PASSWORD` | Database password | qubic123 |
| `POSTGRES_DB` | Database name | qubic_db |
| `VITE_API_URL` | Backend API URL | http://localhost:8000 |
| `NODE_ENV` | Node environment | development |
| `ENVIRONMENT` | App environment | development |

## Docker Network

All services run in the `qubic-network` Docker network:
- Services can communicate using service names
- Frontend → Backend: `http://autopilot-worker:8000`
- Backend → Database: `postgresql://qubic:qubic123@db:5432/qubic_db`

## Volume Mounts

### Development Mode
- Source code is mounted for hot reload
- `node_modules` is preserved in container

### Production Mode
- No volumes mounted
- Built files copied into image

## Health Checks

All services have health checks:
- **Database**: `pg_isready` command
- **Backend**: HTTP check to `/health` endpoint
- **Frontend**: HTTP check to root endpoint (production only)

## Next Steps

1. ✅ Services running
2. 🔧 Configure environment variables
3. 🗄️ Run database migrations (if needed)
4. 🧪 Test API endpoints
5. 🎨 Start developing!
