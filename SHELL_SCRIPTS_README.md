# 🚀 Shell Scripts Guide

## Overview

This directory contains shell scripts to automate the complete setup and management of your SaaS platform and Python Exotel service.

---

## 📋 Scripts

### 1. **setup_and_launch.sh** ⭐ (Main Setup Script)
**What it does:**
- ✅ Checks and installs Node.js (if needed)
- ✅ Checks and installs Python 3 (if needed)
- ✅ Checks and installs Docker & Docker Compose (if needed)
- ✅ Creates Python virtual environment (.venv)
- ✅ Installs all Python dependencies
- ✅ Installs backend (NestJS) dependencies
- ✅ Installs frontend (React) dependencies
- ✅ Sets up environment configuration files
- ✅ Launches all services (Docker + Python Exotel)
- ✅ Shows startup information and logs

**Usage:**
```bash
./setup_and_launch.sh
```

**Time to Complete:** 5-10 minutes (first run), 2-3 minutes (subsequent runs)

**What it launches:**
- PostgreSQL Database (port 5432)
- NestJS Backend (port 3000)
- React Frontend (port 3001)
- Python Exotel Service (port 5000)

---

### 2. **stop_services.sh** 🛑 (Stop All Services)
**What it does:**
- Stops the Python Exotel service
- Stops all Docker services
- Removes containers

**Usage:**
```bash
./stop_services.sh
```

**Time to Complete:** 10-20 seconds

---

### 3. **service_menu.sh** 🎛️ (Interactive Management)
**What it does:**
- Interactive menu to manage services
- Check service status
- View logs for each service
- Restart services
- Stop services
- Show URLs and credentials
- Open frontend in browser
- Display setup instructions

**Usage:**
```bash
./service_menu.sh
```

**Available Options:**
1. Show service status
2. View logs (Backend/Frontend/Database/Exotel/All)
3. Restart all services
4. Stop all services
5. Show URLs & credentials
6. Open frontend in browser
7. Show setup instructions
8. Exit

---

### 4. **make_executable.sh** 🔧 (Make Scripts Executable)
**What it does:**
- Makes all shell scripts executable
- Shows available scripts

**Usage:**
```bash
bash make_executable.sh
```

---

## 🚀 Quick Start

### First Time Setup

```bash
# Step 1: Make scripts executable
bash make_executable.sh

# Step 2: Run complete setup and launch
./setup_and_launch.sh

# Wait for 30-60 seconds for full startup
```

Then open **http://localhost:3001** in your browser.

### Daily Usage

```bash
# Option 1: Simple start
./setup_and_launch.sh

# Option 2: Interactive menu
./service_menu.sh

# Option 3: If already running, use menu
./service_menu.sh
```

---

## 📊 Service URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3001 | SaaS Dashboard |
| Backend | http://localhost:3000 | REST API |
| Database | localhost:5432 | PostgreSQL |
| Exotel | ws://localhost:5000 | Python WebSocket |

---

## 🔑 Default Credentials

**Platform:**
- Email: admin@example.com
- Password: password123

**Database:**
- User: postgres
- Password: postgres

---

## 📝 Logs & Troubleshooting

### View Logs

```bash
# Option 1: Use interactive menu
./service_menu.sh
# Then select "View logs"

# Option 2: Direct commands
docker-compose logs -f              # All services
docker-compose logs -f backend      # Backend only
docker-compose logs -f frontend     # Frontend only
docker-compose logs -f postgres     # Database only
tail -f logs/exotel_service.log     # Exotel service
```

### Common Issues

**Port Already in Use:**
```bash
# Kill process on port
lsof -i :3000  # Check what's using port
kill -9 <PID>  # Kill the process
```

**Database Connection Failed:**
```bash
# Reset everything
docker-compose down -v
./setup_and_launch.sh
```

**Exotel Service Not Starting:**
```bash
# Check Python environment
source .venv/bin/activate
python3 exotel_calling.py server
```

---

## 🛠️ Manual Commands

### Start/Stop Individual Services

```bash
# Start specific service
docker-compose up -d backend
docker-compose up -d frontend
docker-compose up -d postgres

# Stop specific service
docker-compose stop backend

# View status
docker-compose ps

# Remove containers (keep data)
docker-compose down

# Remove everything (data too)
docker-compose down -v
```

### Python Virtual Environment

```bash
# Activate virtual environment
source .venv/bin/activate

# Install specific package
pip install package_name

# List installed packages
pip list

# Deactivate virtual environment
deactivate
```

---

## 📚 Environment Files

### .env Files Created

#### backend/.env
```
NODE_ENV=development
DB_HOST=postgres
DB_PORT=5432
JWT_SECRET=your-secret-key
STRIPE_API_KEY=sk_test_xxx
```

#### frontend/.env
```
REACT_APP_API_URL=http://localhost:3000
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_xxx
```

#### .env.exotel
```
EXOTEL_API_KEY=your_key
ELEVENLABS_API_KEY=your_key
```

**Edit these files** to add your actual API keys before using the services.

---

## 🔄 Workflow Examples

### Daily Development Workflow

```bash
# Start everything
./setup_and_launch.sh

# In another terminal, make code changes
nano backend/src/main.ts

# Changes auto-reload in Docker

# To stop
./stop_services.sh
```

### Restart Services

```bash
# Using menu
./service_menu.sh
# Select "Restart all services"

# Or direct command
docker-compose restart
```

### Check Status

```bash
# Using menu
./service_menu.sh
# Select "Show service status"

# Or direct command
docker-compose ps
```

---

## ✅ Verification Checklist

After running `setup_and_launch.sh`, verify:

- [ ] All Docker containers are running
- [ ] Frontend loads at http://localhost:3001
- [ ] Backend API responds at http://localhost:3000/health
- [ ] Can login with admin@example.com / password123
- [ ] Dashboard displays without errors
- [ ] Database connections work

---

## 📖 Additional Resources

### Documentation Files
- **QUICKSTART.md** - Quick start guide
- **README.md** - Complete documentation
- **SETUP_VERIFICATION.md** - Detailed setup help
- **QUICK_REFERENCE.md** - Command reference

### Useful Commands

```bash
# View Python dependencies
pip list

# Check Node.js version
node --version

# Check Docker
docker --version
docker-compose --version

# Check Python
python3 --version

# View system resources
docker stats
```

---

## 🎓 Script Details

### setup_and_launch.sh Flow

```
1. Check Node.js
   ├─ If missing → Install Node.js
   └─ If found → Verify version

2. Check Python 3
   ├─ If missing → Install Python 3
   └─ If found → Verify version

3. Check Docker
   ├─ If missing → Install Docker
   └─ If found → Verify version

4. Create Python venv
   ├─ If exists → Use existing
   └─ If new → Create new

5. Install Python dependencies
   ├─ numpy, requests, flask, etc.
   └─ Show progress

6. Setup environment files
   ├─ backend/.env
   ├─ frontend/.env
   └─ .env.exotel

7. Install backend deps
   ├─ npm install (backend)
   └─ npm install (frontend)

8. Launch services
   ├─ Start Docker Compose
   ├─ Start Exotel service
   └─ Show logs
```

---

## 🚨 Troubleshooting

### Script Won't Run
```bash
# Make executable first
chmod +x setup_and_launch.sh
./setup_and_launch.sh
```

### Permission Denied
```bash
# Run as user (not sudo)
./setup_and_launch.sh

# If still issues
bash setup_and_launch.sh
```

### Docker Issues
```bash
# Start Docker daemon
sudo systemctl start docker  # Linux
open /Applications/Docker.app  # macOS

# Check Docker status
docker ps
```

### Python Issues
```bash
# Use absolute path
/usr/bin/python3 --version

# Or install from Homebrew
brew install python@3.11
```

---

## 💡 Tips & Tricks

### Keep Services Running After Closing Terminal

Services run in Docker and Python background processes, so they continue even if you close the terminal.

```bash
# To attach to logs later
docker-compose logs -f

# To check if running
docker-compose ps
```

### Quick Restart

```bash
# One-liner to restart everything
./stop_services.sh && ./setup_and_launch.sh
```

### Save Logs

```bash
# Save Docker logs
docker-compose logs > docker_logs.txt

# Save Exotel logs
cp logs/exotel_service.log exotel_backup.log
```

---

## 📞 Getting Help

### If setup fails:
1. Check error messages in terminal
2. Review **SETUP_VERIFICATION.md**
3. Check individual service logs
4. Review **README.md** troubleshooting section

### If services won't start:
1. Use `./service_menu.sh` to check status
2. View logs for each service
3. Check ports: `lsof -i :3000`, `lsof -i :3001`, `lsof -i :5432`

### If unsure what to do:
1. Run `./service_menu.sh`
2. Select "Show setup instructions"
3. Follow the prompts

---

## 📋 Script Compatibility

- ✅ macOS (Intel & Apple Silicon)
- ✅ Linux (Ubuntu, CentOS, Debian, etc.)
- ⚠️ Windows (use WSL2 or Git Bash)

---

## 🎉 You're Ready!

```bash
# Everything is set up. Just run:
./setup_and_launch.sh

# Then open: http://localhost:3001
```

**Happy coding!** 🚀

---

**Version:** 1.0
**Last Updated:** June 2026
**Status:** Production Ready
