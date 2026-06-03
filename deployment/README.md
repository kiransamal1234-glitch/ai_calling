# Deployment Guides

## AWS Deployment

### Prerequisites
- AWS Account with ECR access
- AWS CLI configured
- CloudFormation/Terraform (optional)

### Architecture
- ECS Fargate for containerized services
- RDS PostgreSQL for database
- ALB for load balancing
- CloudFront for CDN
- S3 for static assets

### Deployment Steps

1. **Push Docker Images to ECR**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com
   
   docker build -t call-center-backend:latest ./backend
   docker tag call-center-backend:latest <account>.dkr.ecr.us-east-1.amazonaws.com/call-center-backend:latest
   docker push <account>.dkr.ecr.us-east-1.amazonaws.com/call-center-backend:latest
   ```

2. **Create RDS PostgreSQL Instance**
   ```bash
   aws rds create-db-instance \
     --db-instance-identifier call-center-db \
     --engine postgres \
     --db-instance-class db.t3.micro \
     --allocated-storage 20
   ```

3. **Deploy to ECS**
   - Create ECS cluster
   - Create task definitions
   - Create services

### Environment Configuration

Update RDS endpoint in `.env`:
```
DB_HOST=<rds-endpoint>
DB_PORT=5432
DB_NAME=call_center_saas
```

### Monitoring

- CloudWatch for logs
- CloudWatch alarms for metrics
- X-Ray for tracing

## Docker Local Deployment

See main README.md for `docker-compose` setup.

## Manual Server Deployment

### Requirements
- Linux server (Ubuntu 20.04+)
- Node.js 18+
- PostgreSQL 13+
- Nginx (reverse proxy)

### Steps

1. Install dependencies
2. Clone repository
3. Configure environment variables
4. Run database migrations
5. Start services with PM2
6. Configure Nginx

## CI/CD Pipeline

Recommended: GitHub Actions

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build and push
        run: |
          docker build -t backend:${{ github.sha }} ./backend
          # Push to registry
      - name: Deploy
        run: |
          # Deploy commands
```
