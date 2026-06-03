# 🎯 SETUP AUTOMATION - QUICK VISUAL GUIDE

## One Command Does Everything ⚡

```bash
./setup_and_launch.sh
```

---

## What Happens (Visual Flow)

```
YOU RUN:  ./setup_and_launch.sh
│
├─ ✅ Check Node.js
│  └─ Install if missing
│
├─ ✅ Check Python 3
│  └─ Install if missing
│
├─ ✅ Check Docker
│  └─ Install if missing
│
├─ ✅ Create .venv/
│  └─ Python virtual environment
│
├─ ✅ pip install (6 libraries)
│  ├─ numpy
│  ├─ requests
│  ├─ flask
│  ├─ flask-sock
│  ├─ pydub
│  └─ python-dotenv
│
├─ ✅ npm install (backend/)
│  └─ ~50 packages
│
├─ ✅ npm install (frontend/)
│  └─ ~100 packages
│
├─ ✅ Create .env files
│  ├─ backend/.env
│  ├─ frontend/.env
│  └─ .env.exotel
│
└─ ✅ Launch 4 Services
   ├─ PostgreSQL (5432)
   ├─ NestJS Backend (3000)
   ├─ React Frontend (3001)
   └─ Exotel Python (5000)

RESULT: 🎉 Everything Running!
```

---

## Services After Launch

```
┌─────────────────────────────────────────┐
│       YOUR PLATFORM IS RUNNING          │
├─────────────────────────────────────────┤
│                                         │
│  Frontend:  http://localhost:3001  ✅   │
│  Backend:   http://localhost:3000  ✅   │
│  Database:  localhost:5432         ✅   │
│  Exotel:    ws://localhost:5000    ✅   │
│                                         │
│  Login: admin@example.com               │
│  Pass:  password123                     │
│                                         │
└─────────────────────────────────────────┘
```

---

## Available Scripts

```
1️⃣  ./setup_and_launch.sh
    ├─ Complete setup
    ├─ Install dependencies
    ├─ Launch all services
    └─ Show logs
    
2️⃣  ./stop_services.sh
    ├─ Stop all services
    ├─ Clean shutdown
    └─ No data loss
    
3️⃣  ./service_menu.sh
    ├─ Interactive menu
    ├─ Check status
    ├─ View logs
    ├─ Restart services
    └─ Manage everything
```

---

## File Sizes

```
setup_and_launch.sh  ⭐ 450 lines   (15 KB)
service_menu.sh        160 lines    (8 KB)
stop_services.sh        60 lines    (2 KB)
make_executable.sh      20 lines    (0.5 KB)
────────────────────────────────────
Total:                 690 lines   (25 KB)
```

---

## Installation Time

```
First Run
├─ System checks:       ~10 seconds
├─ Dependencies:        ~2-3 minutes
├─ npm install:         ~2-3 minutes
├─ Docker startup:      ~30-60 seconds
└─ Total:              🕐 5-10 minutes

Subsequent Runs
└─ Just start services: 🕐 2-3 minutes
```

---

## What Gets Installed

```
SYSTEM LEVEL
├─ Node.js 18+
├─ Python 3.11+
├─ Docker
└─ Docker Compose

PYTHON (6 packages)
├─ numpy
├─ requests
├─ flask
├─ flask-sock
├─ pydub
└─ python-dotenv

BACKEND (50+ packages)
├─ NestJS framework
├─ TypeORM
├─ PostgreSQL driver
├─ JWT packages
└─ Stripe SDK

FRONTEND (100+ packages)
├─ React 18
├─ Redux
├─ Axios
├─ React Router
└─ Tailwind CSS
```

---

## Command Reference

```
🚀 START
./setup_and_launch.sh

🛑 STOP
./stop_services.sh

⚙️  MANAGE
./service_menu.sh

📊 STATUS
docker-compose ps

📋 LOGS
docker-compose logs -f

🔄 RESTART
docker-compose restart

🐍 PYTHON
source .venv/bin/activate
pip list
```

---

## Troubleshooting Quick Links

```
❌ Permission denied?
→ chmod +x setup_and_launch.sh

❌ Port in use?
→ lsof -i :3000 && kill -9 <PID>

❌ Docker not running?
→ open /Applications/Docker.app (macOS)

❌ Services won't start?
→ ./service_menu.sh → View logs

❌ Need help?
→ SETUP_SCRIPTS_GUIDE.md
```

---

## Documentation Files

```
📖 SETUP_SCRIPTS_GUIDE.md
   └─ Complete guide (this is your main reference)

📖 SHELL_SCRIPTS_README.md
   └─ Detailed documentation

📖 AUTOMATION_COMPLETE.md
   └─ What was created (summary)

📖 QUICKSTART.md
   └─ Quick start guide

📖 README.md
   └─ Full platform documentation
```

---

## Development Workflow

```
TERMINAL 1                    TERMINAL 2
═══════════════════════════   ════════════════════════
./setup_and_launch.sh         (wait for ready message)
(services starting)           
(showing logs)                nano backend/src/main.ts
(wait 30-60 seconds)          (make code changes)
(ready message shown)         
(keep running)                Changes auto-reload
                              in Docker containers
Ctrl+C to stop               
./stop_services.sh
```

---

## Success Indicators ✅

After running script, you'll see:

```
✓ Node.js is installed: v18.x.x
✓ Python 3 is installed: 3.11.x
✓ Docker is installed: 20.x.x
✓ Virtual environment created
✓ Python dependencies installed
✓ Backend dependencies installed
✓ Frontend dependencies installed
✓ PostgreSQL: listening on port 5432
✓ Backend running on port 3000
✓ Frontend running on port 3001
✓ Exotel service started

ALL SERVICES LAUNCHED SUCCESSFULLY!

📊 SERVICE URLS:
  • Frontend:        http://localhost:3001 ✓
  • Backend API:     http://localhost:3000 ✓
  • Database:        localhost:5432 ✓
  • Exotel Service:  ws://localhost:5000 ✓

🔑 DEFAULT CREDENTIALS:
  • Email:    admin@example.com
  • Password: password123
```

---

## Final Checklist

Before you start, have:
- [ ] macOS or Linux
- [ ] 4GB RAM available
- [ ] 10GB disk space
- [ ] Terminal/command line access
- [ ] Internet connection (for downloads)

Then just run:
```bash
./setup_and_launch.sh
```

---

## The Beautiful Part 🎉

### Without These Scripts
```
❌ Manually install Node.js
❌ Manually install Python
❌ Manually create venv
❌ Manually pip install (6 packages)
❌ Manually npm install (backend)
❌ Manually npm install (frontend)
❌ Manually create .env files
❌ Manually start services
❌ Manually check if everything works
⏱️  30-45 minutes of work
```

### With These Scripts
```
✅ One command does everything
✅ Automatic error handling
✅ Automatic service startup
✅ Automatic log display
✅ Automatic URL display
⏱️  5-10 minutes (first time)
⏱️  2-3 minutes (next times)
```

---

## How to Use This Guide

1. **Right now:** Read the "One Command Does Everything" section
2. **Ready to start?** Run: `./setup_and_launch.sh`
3. **Something wrong?** Check "Troubleshooting Quick Links"
4. **More details?** Read "SETUP_SCRIPTS_GUIDE.md"
5. **Full documentation?** Read "README.md"

---

## Your Commands Cheat Sheet

```
# SETUP & LAUNCH (do this first)
./setup_and_launch.sh

# DAILY USE (after first setup)
./setup_and_launch.sh     (starts everything)
./service_menu.sh          (manage services)
./stop_services.sh         (stop everything)

# CHECKING STATUS
docker-compose ps          (see running services)
docker-compose logs -f     (see real-time logs)

# DEBUGGING
docker-compose logs backend     (backend logs)
docker-compose logs frontend    (frontend logs)
docker-compose logs postgres    (database logs)
tail -f logs/exotel_service.log (Python service)
```

---

## What Comes Next

1. ✅ Run `./setup_and_launch.sh`
2. ✅ Wait 30-60 seconds
3. ✅ Open http://localhost:3001
4. ✅ Login with admin@example.com / password123
5. ✅ Explore the platform
6. ✅ Edit .env files with your API keys
7. ✅ Start building!

---

## 🎊 YOU'RE READY!

Everything is automated. Everything works together. Just run:

```bash
./setup_and_launch.sh
```

That's it. 🚀

---

**Version:** 1.0 Quick Visual Guide
**Date:** June 3, 2026
**Status:** Ready to Use ✅

**One command. Everything starts. Simple!** 🎯
