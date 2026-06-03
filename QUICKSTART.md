# Quick Start Guide

## 5-Minute Setup

### Option 1: Docker Compose (Recommended)

```bash
# 1. Navigate to project root
cd /Users/kiran/Music/ai_calling

# 2. Copy env files
cp backend/.env.example backend/.env

# 3. Start everything
docker-compose up --build

# 4. Access application
# Frontend: http://localhost:3001
# Backend API: http://localhost:3000
```

### Option 2: Local Development

#### Backend
```bash
cd backend
npm install
npm run start:dev
```

#### Frontend (in another terminal)
```bash
cd frontend
npm install
npm start
```

## Default Credentials

Create a default admin user after first run:
```bash
# Via API
POST /auth/signup
{
  "email": "admin@company.com",
  "password": "InitialPassword123!",
  "firstName": "Admin",
  "lastName": "User",
  "role": "admin",
  "organizationId": "default-org"
}
```

## Verify Installation

- ✅ Backend running: `curl http://localhost:3000/health`
- ✅ Frontend running: `http://localhost:3001`
- ✅ Database connected: Check backend logs
- ✅ API endpoints working: Try `curl http://localhost:3000/agents` (will require auth token)

## Next Steps

1. **Configure Providers**
   - Add Exotel credentials in Settings
   - Add Stripe keys for billing
   - Configure email provider

2. **Create Your First Organization**
   - Set up agents
   - Import leads
   - Configure workflows

3. **Customize**
   - Upload company logo
   - Configure email templates
   - Set AI prompts
   - Define dispositions

## Useful Commands

```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down

# Rebuild after code changes
docker-compose up --build

# Run database migrations
docker-compose exec backend npm run migration:run

# Access database
docker-compose exec postgres psql -U postgres -d call_center_saas
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `lsof -i :3000` then `kill -9 <PID>` |
| Database error | Check PostgreSQL is running: `docker-compose ps postgres` |
| API not responding | Check backend logs: `docker-compose logs backend` |
| CORS errors | Verify `FRONTEND_URL` in backend `.env` |

## Support

- Check README.md for detailed documentation
- Review deployment/ folder for AWS setup
- Check backend logs for debugging

---

**You now have a complete SaaS platform ready to use!**
