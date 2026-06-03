# Call Center SaaS Platform

A complete SaaS platform for managing call center operations, built with **NestJS**, **React**, **PostgreSQL**, and **Stripe** integration. Includes features for agent management, lead assignment, ticket tracking, analytics, and more.

## Features

### Core Features
- ✅ **Manage Agents** - Create and manage call center agents with performance metrics
- ✅ **Assign Leads** - Intelligent lead assignment to agents
- ✅ **View All Tickets** - Comprehensive ticket management system
- ✅ **Configure Providers** - Integrate multiple communication providers (Exotel, Twilio, etc.)
- ✅ **View Analytics** - Real-time analytics and reporting
- ✅ **Export Reports** - Generate and export detailed reports
- ✅ **Manage Dispositions** - Define call outcomes and dispositions
- ✅ **Manage AI Prompts** - Configure AI assistant prompts and scripts
- ✅ **Manage Email Templates** - Create and manage email templates
- ✅ **View Audit Logs** - Track all system changes
- ✅ **Manage Role Permissions** - Fine-grained role-based access control
- ✅ **Manage Callback Rules** - Set up automatic callback rules
- ✅ **Manage SLA Rules** - Define and track SLA compliance
- ✅ **Billing & Subscriptions** - Stripe integration for billing

## Architecture

```
call_center_saas/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── entities/          # Database entities
│   │   ├── modules/           # Feature modules
│   │   ├── auth/              # Authentication
│   │   ├── config/            # Configuration
│   │   ├── common/            # Common utilities
│   │   └── main.ts            # Bootstrap
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── pages/             # Page components
│   │   ├── components/        # Reusable components
│   │   ├── services/          # API services
│   │   ├── store/             # Redux store
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── public/
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── database/                   # Database migrations
├── deployment/                 # AWS deployment configs
├── docker-compose.yml          # Docker compose for local dev
└── README.md
```

## Prerequisites

- **Node.js** 18+ 
- **Docker** & **Docker Compose** (for containerized setup)
- **PostgreSQL** 13+ (or use Docker)
- **Git**
- **Stripe Account** (for billing)
- **Exotel Account** (for calling features)

## Quick Start with Docker

### 1. Clone and Setup Environment

```bash
# Navigate to project root
cd /Users/kiran/Music/ai_calling

# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Configure Environment Variables

Edit `backend/.env`:

```env
NODE_ENV=development
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=call_center_saas
PORT=3000

JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRATION=3600

STRIPE_API_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_test_secret

EXOTEL_API_KEY=your_api_key
EXOTEL_API_TOKEN=your_token
EXOTEL_ACCOUNT_SID=your_sid

PUBLIC_BASE_URL=http://localhost:3000
ELEVENLABS_API_KEY=your_key
ANTHROPIC_API_KEY=your_key

FRONTEND_URL=http://localhost:3001
```

### 3. Start with Docker Compose

```bash
docker-compose up --build
```

This will start:
- **PostgreSQL** on port 5432
- **Backend API** on port 3000
- **Frontend** on port 3001

### 4. Access the Application

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Docs**: http://localhost:3000/api/docs (when implemented)

## Local Development (Without Docker)

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your local database credentials
# DB_HOST=localhost (instead of postgres)

# Run migrations
npm run migration:run

# Start development server
npm run start:dev
```

Backend will be available at: `http://localhost:3000`

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:3000" > .env

# Start development server
npm start
```

Frontend will be available at: `http://localhost:3001`

## Database Schema

### Main Entities

1. **User** - Platform users with roles (admin, manager, agent)
2. **Organization** - Multi-tenant organizations
3. **Agent** - Call center agents
4. **Lead** - Prospects/customers
5. **Ticket** - Support tickets
6. **CallRecording** - Call recordings and transcriptions
7. **Disposition** - Call outcomes
8. **AIPrompt** - AI assistant configurations
9. **EmailTemplate** - Email templates
10. **Provider** - External service providers
11. **Subscription** - Billing subscriptions
12. **AuditLog** - System audit trail
13. **CallbackRule** - Automated callback rules
14. **SLARule** - SLA configurations
15. **Analytics** - Analytics data

## API Endpoints

### Users
- `GET /users` - List users
- `POST /users` - Create user
- `GET /users/:id` - Get user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Agents
- `GET /agents` - List agents
- `POST /agents` - Create agent
- `GET /agents/:id` - Get agent
- `GET /agents/:id/stats` - Get agent statistics
- `PUT /agents/:id` - Update agent
- `DELETE /agents/:id` - Delete agent

### Leads
- `GET /leads` - List leads
- `POST /leads` - Create lead
- `GET /leads/:id` - Get lead
- `PUT /leads/:id` - Update lead
- `DELETE /leads/:id` - Delete lead

### Tickets
- `GET /tickets` - List tickets
- `POST /tickets` - Create ticket
- `GET /tickets/:id` - Get ticket
- `PUT /tickets/:id` - Update ticket
- `POST /tickets/:id/assign/:agentId` - Assign ticket

### Billing
- `GET /billing/plans` - Get subscription plans
- `GET /billing/subscription` - Get current subscription
- `POST /billing/subscribe` - Create subscription
- `PUT /billing/subscription/:id` - Update subscription
- `DELETE /billing/subscription/:id` - Cancel subscription

### Analytics
- `GET /analytics/dashboard` - Get dashboard stats
- `GET /analytics/agent/:id` - Get agent analytics
- `POST /analytics/export` - Export reports

## Authentication

The platform uses JWT authentication:

1. **Login** - Get JWT token via login endpoint
2. **Token Storage** - Token stored in localStorage
3. **Protected Routes** - All endpoints require valid JWT token (except login/signup)
4. **Token Refresh** - Tokens expire in 1 hour (configurable)

### Headers
```
Authorization: Bearer <jwt_token>
```

## Deployment to AWS

### Prerequisites
- AWS Account
- AWS CLI configured
- Docker image built and pushed to ECR

### Steps

1. **Build and Push Docker Images**

```bash
# Build images
docker build -t call-center-backend:latest ./backend
docker build -t call-center-frontend:latest ./frontend

# Tag for ECR
docker tag call-center-backend:latest <aws_account>.dkr.ecr.<region>.amazonaws.com/call-center-backend:latest
docker tag call-center-frontend:latest <aws_account>.dkr.ecr.<region>.amazonaws.com/call-center-frontend:latest

# Push to ECR
docker push <aws_account>.dkr.ecr.<region>.amazonaws.com/call-center-backend:latest
docker push <aws_account>.dkr.ecr.<region>.amazonaws.com/call-center-frontend:latest
```

2. **Deploy to ECS**

See deployment configurations in `deployment/` folder.

3. **Configure RDS PostgreSQL**

Create RDS PostgreSQL instance and update connection strings.

4. **Setup CloudFront**

For frontend static hosting and CDN.

## Stripe Integration

### Setup

1. Get Stripe API keys from dashboard
2. Add to `.env`:
   ```
   STRIPE_API_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

3. Set up webhook endpoint:
   ```
   POST /billing/webhook
   ```

### Payment Plans

- **Starter** - $99/month (5 agents, 1000 calls/month)
- **Professional** - $299/month (20 agents, 10k calls/month)
- **Enterprise** - $999/month (100 agents, 100k calls/month)

## Exotel Integration

### Configuration

1. Add credentials to `.env`:
   ```
   EXOTEL_API_KEY=...
   EXOTEL_API_TOKEN=...
   EXOTEL_ACCOUNT_SID=...
   ```

2. Configure callback URL in Exotel dashboard:
   ```
   https://your-domain.com/exotel/callback
   ```

3. Map existing exotel_calling.py functionality into `/calling` module

## Development Guidelines

### Code Structure

- **Services**: Business logic
- **Controllers**: HTTP endpoints
- **DTOs**: Data validation
- **Entities**: Database models
- **Guards**: Authentication/Authorization
- **Interceptors**: Request/Response transformation

### Creating New Features

1. Create DTOs in `modules/<feature>/dtos/`
2. Create Service in `modules/<feature>/<feature>.service.ts`
3. Create Controller in `modules/<feature>/<feature>.controller.ts`
4. Create Module in `modules/<feature>/<feature>.module.ts`
5. Import Module in `app.module.ts`

## Testing

### Backend Tests

```bash
cd backend

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

## Monitoring & Logging

The platform includes:
- Request/Response logging
- Error tracking
- Database query logging (development mode)
- Audit logs for all changes

## Troubleshooting

### Database Connection Error

```bash
# Ensure PostgreSQL is running
docker-compose ps

# Check connection string in .env
```

### Port Already in Use

```bash
# Change ports in docker-compose.yml or .env
# Or kill existing process using port
lsof -i :3000
kill -9 <PID>
```

### CORS Issues

Update `FRONTEND_URL` in backend `.env` to match your frontend URL.

## Performance Optimization

- Database indexing on frequently queried fields
- Redis caching (optional)
- API rate limiting
- Connection pooling
- Frontend code splitting

## Security Considerations

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ HTTPS in production
- ✅ Environment variables for secrets
- ✅ SQL injection prevention (TypeORM)
- ✅ CORS configuration
- ✅ Role-based access control

## Next Steps

1. **Complete Module Implementation**
   - Add full services for all features
   - Create advanced filtering and search
   - Implement real-time updates with WebSockets

2. **Frontend Enhancements**
   - Add more detailed components
   - Implement animations
   - Add error boundaries
   - Real-time notifications

3. **Advanced Features**
   - AI-powered insights
   - Predictive analytics
   - Sentiment analysis
   - Voicebot integration

4. **DevOps**
   - CI/CD pipeline (GitHub Actions)
   - Automated testing
   - Blue-green deployments
   - Infrastructure as Code

## Support & Documentation

- API Documentation: (Add Swagger docs when ready)
- Architecture Docs: See `deployment/` folder
- Setup Guide: This README

## License

MIT License - See LICENSE file for details

## Contact

For questions or support, please create an issue in the repository.

---

**Last Updated**: June 2026
**Version**: 1.0.0
**Status**: Active Development
