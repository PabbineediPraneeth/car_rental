# Car Rental Management System - Docker Deployment

This guide explains how to deploy the full-stack Car Rental Management System using Docker and Docker Compose.

## Prerequisites

- Docker installed on your system
- Docker Compose installed
- At least 4GB of available RAM
- Ports 3000, 3306, and 8081 available

## Project Structure

```
Car-Rental-Management-System-main/
├── carrental-frontend/          # React frontend
├── carrental-backend/           # Spring Boot backend
├── docker-compose.yml           # Docker orchestration
├── Dockerfile.frontend          # Frontend Docker build
├── nginx.conf                   # Nginx configuration
└── DOCKER_DEPLOYMENT_README.md  # This file
```

## Quick Start

1. **Clone or navigate to the project directory**

2. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```

   For detached mode (runs in background):
   ```bash
   docker-compose up --build -d
   ```

3. **Wait for services to be healthy:**
   - MySQL database will initialize and run database migrations
   - Backend will start and connect to the database
   - Frontend will build and serve the React app

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8081
   - MySQL: localhost:3306

## Services Overview

### MySQL Database
- **Image:** mysql:8.0
- **Port:** 3306
- **Database:** carrental
- **Credentials:** carrental_user / carrental_pass
- **Root Password:** Praneeth@2006

### Spring Boot Backend
- **Port:** 8081
- **Health Check:** /actuator/health
- **API Endpoints:**
  - GET /api/dashboard/stats - Dashboard statistics

### React Frontend
- **Port:** 3000 (nginx serves on port 80 internally)
- **Build:** Multi-stage Docker build with Node.js and nginx

## Docker Commands

### Start services
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### Rebuild and restart
```bash
docker-compose down
docker-compose up --build -d
```

### Clean up
```bash
# Stop and remove containers, networks
docker-compose down

# Remove volumes (WARNING: deletes database data)
docker-compose down -v

# Remove images
docker-compose down --rmi all
```

## Environment Configuration

### Frontend Environment Variables
The frontend uses Vite environment variables:
- `VITE_API_URL`: Backend API URL (defaults to http://localhost:8081)

### Backend Environment Variables
Configured in docker-compose.yml:
- Database connection settings
- Server port (8081)
- JPA/Hibernate settings

## Database Initialization

The MySQL container automatically runs the `database_setup.sql` script on first startup, creating:
- `cars` table with sample data
- `bookings` table with sample data
- `users` table

## Troubleshooting

### Services won't start
1. Check if ports 3000, 3306, 8081 are available
2. Ensure Docker has enough memory (4GB+ recommended)
3. Check logs: `docker-compose logs`

### Frontend shows connection errors
1. Ensure backend is healthy: `docker-compose ps`
2. Check backend logs: `docker-compose logs backend`
3. Verify API endpoints are accessible

### Database connection issues
1. Check MySQL logs: `docker-compose logs mysql`
2. Verify database credentials in docker-compose.yml
3. Ensure MySQL container is healthy before backend starts

### Build failures
1. Clear Docker cache: `docker system prune -a`
2. Rebuild: `docker-compose build --no-cache`

## Production Considerations

For production deployment:

1. **Security:**
   - Change default database passwords
   - Use environment variables for secrets
   - Configure proper CORS settings
   - Add SSL/TLS certificates

2. **Performance:**
   - Increase container resource limits
   - Configure nginx caching
   - Use production database settings

3. **Monitoring:**
   - Add health checks
   - Configure logging
   - Set up monitoring tools

4. **Backup:**
   - Configure database backups
   - Use persistent volumes properly

## Development vs Production

- **Development:** Use `docker-compose up` for hot reloading
- **Production:** Use `docker-compose -f docker-compose.yml up -d` with optimized settings

The setup includes health checks and proper service dependencies to ensure reliable startup order.