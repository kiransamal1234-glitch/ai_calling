#!/bin/bash

################################################################################
# Complete Setup & Launch Script for SaaS Platform + Python Exotel Service
# This script:
# 1. Checks and installs Node.js (required for backend/frontend)
# 2. Checks and installs Python 3 (required for Exotel service)
# 3. Creates Python virtual environment
# 4. Installs Python dependencies
# 5. Installs backend (NestJS) dependencies
# 6. Installs frontend (React) dependencies
# 7. Launches all services together
################################################################################

set -e  # Exit on any error

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$SCRIPT_DIR"

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}   SaaS Platform + Exotel Service Setup & Launch${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

################################################################################
# 1. CHECK & INSTALL NODE.JS
################################################################################
echo -e "${YELLOW}[1/8] Checking Node.js installation...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js not found. Installing Node.js 18...${NC}"
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if ! command -v brew &> /dev/null; then
            echo -e "${RED}Homebrew not found. Please install Homebrew first.${NC}"
            echo "Visit: https://brew.sh"
            exit 1
        fi
        brew install node@18
        brew link node@18
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        if command -v apt-get &> /dev/null; then
            sudo apt-get update
            sudo apt-get install -y nodejs npm
        elif command -v yum &> /dev/null; then
            sudo yum install -y nodejs npm
        else
            echo -e "${RED}Unsupported package manager. Please install Node.js manually.${NC}"
            exit 1
        fi
    else
        echo -e "${RED}Unsupported OS. Please install Node.js manually.${NC}"
        exit 1
    fi
else
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VERSION${NC}"
fi

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}npm not found. Please install npm manually.${NC}"
    exit 1
fi
NPM_VERSION=$(npm -v)
echo -e "${GREEN}✓ npm is installed: $NPM_VERSION${NC}\n"

################################################################################
# 2. CHECK & INSTALL PYTHON 3
################################################################################
echo -e "${YELLOW}[2/8] Checking Python 3 installation...${NC}"

if ! command -v python3 &> /dev/null; then
    echo -e "${YELLOW}Python 3 not found. Installing Python 3...${NC}"
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if ! command -v brew &> /dev/null; then
            echo -e "${RED}Homebrew not found. Please install Homebrew first.${NC}"
            exit 1
        fi
        brew install python@3.11
        ln -sf /usr/local/opt/python@3.11/bin/python3.11 /usr/local/bin/python3
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        if command -v apt-get &> /dev/null; then
            sudo apt-get update
            sudo apt-get install -y python3 python3-pip python3-venv
        elif command -v yum &> /dev/null; then
            sudo yum install -y python3 python3-pip
        else
            echo -e "${RED}Unsupported package manager. Please install Python 3 manually.${NC}"
            exit 1
        fi
    else
        echo -e "${RED}Unsupported OS. Please install Python 3 manually.${NC}"
        exit 1
    fi
else
    PYTHON_VERSION=$(python3 --version)
    echo -e "${GREEN}✓ Python 3 is installed: $PYTHON_VERSION${NC}"
fi

# Check pip
if ! command -v pip3 &> /dev/null; then
    echo -e "${RED}pip3 not found. Please install pip3 manually.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ pip3 is available${NC}\n"

################################################################################
# 3. CHECK & INSTALL DOCKER (for database)
################################################################################
echo -e "${YELLOW}[3/8] Checking Docker installation...${NC}"

if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}Docker not found. Installing Docker...${NC}"
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS - install Docker Desktop
        echo -e "${YELLOW}Please install Docker Desktop from https://www.docker.com/products/docker-desktop${NC}"
        echo "After installation, run this script again."
        exit 1
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        curl -fsSL https://get.docker.com -o get-docker.sh
        sudo sh get-docker.sh
        rm get-docker.sh
    fi
else
    DOCKER_VERSION=$(docker --version)
    echo -e "${GREEN}✓ Docker is installed: $DOCKER_VERSION${NC}"
fi

# Check docker-compose
if ! command -v docker-compose &> /dev/null; then
    echo -e "${YELLOW}Installing Docker Compose...${NC}"
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install docker-compose
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
    fi
else
    COMPOSE_VERSION=$(docker-compose --version)
    echo -e "${GREEN}✓ Docker Compose is installed: $COMPOSE_VERSION${NC}"
fi

echo ""

################################################################################
# 4. CREATE PYTHON VIRTUAL ENVIRONMENT
################################################################################
echo -e "${YELLOW}[4/8] Setting up Python virtual environment...${NC}"

VENV_DIR="$PROJECT_DIR/.venv"

if [ -d "$VENV_DIR" ]; then
    echo -e "${GREEN}✓ Virtual environment already exists${NC}"
else
    echo -e "${YELLOW}Creating virtual environment...${NC}"
    python3 -m venv "$VENV_DIR"
    echo -e "${GREEN}✓ Virtual environment created${NC}"
fi

# Activate virtual environment
source "$VENV_DIR/bin/activate"
echo -e "${GREEN}✓ Virtual environment activated${NC}\n"

################################################################################
# 5. INSTALL PYTHON DEPENDENCIES
################################################################################
echo -e "${YELLOW}[5/8] Installing Python dependencies...${NC}"

# Upgrade pip
pip install --upgrade pip setuptools wheel -q

# Python dependencies for Exotel calling
PYTHON_DEPS=(
    "numpy>=1.21.0"
    "requests>=2.28.0"
    "flask>=2.0.0"
    "flask-sock>=0.2.9"
    "pydub>=0.25.1"
    "python-dotenv>=0.20.0"
)

for dep in "${PYTHON_DEPS[@]}"; do
    echo "Installing $dep..."
    pip install "$dep" -q
done

echo -e "${GREEN}✓ Python dependencies installed${NC}\n"

################################################################################
# 6. SETUP ENVIRONMENT FILES
################################################################################
echo -e "${YELLOW}[6/8] Setting up environment files...${NC}"

# Backend .env
if [ ! -f "$PROJECT_DIR/backend/.env" ]; then
    echo -e "${YELLOW}Creating backend/.env from template...${NC}"
    if [ -f "$PROJECT_DIR/backend/.env.example" ]; then
        cp "$PROJECT_DIR/backend/.env.example" "$PROJECT_DIR/backend/.env"
        echo -e "${GREEN}✓ Backend .env created${NC}"
    fi
fi

# Frontend .env
if [ ! -f "$PROJECT_DIR/frontend/.env" ]; then
    echo -e "${YELLOW}Creating frontend/.env...${NC}"
    cat > "$PROJECT_DIR/frontend/.env" << 'EOF'
REACT_APP_API_URL=http://localhost:3000
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_key_here
EOF
    echo -e "${GREEN}✓ Frontend .env created${NC}"
fi

# Python .env for Exotel
if [ ! -f "$PROJECT_DIR/.env.exotel" ]; then
    echo -e "${YELLOW}Creating .env.exotel...${NC}"
    cat > "$PROJECT_DIR/.env.exotel" << 'EOF'
# Exotel Configuration
EXOTEL_API_KEY=your_exotel_api_key
EXOTEL_API_TOKEN=your_exotel_api_token
EXOTEL_ACCOUNT_SID=your_account_sid

# ElevenLabs Configuration
ELEVENLABS_API_KEY=your_elevenlabs_api_key

# Claude Configuration
CLAUDE_API_KEY=your_claude_api_key

# Application Settings
DEFAULT_CUSTOMER_NUMBER=+91XXXXXXXXXX
WEBSOCKET_PORT=5000
EOF
    echo -e "${GREEN}✓ Exotel .env created${NC}"
fi

echo ""

################################################################################
# 7. INSTALL BACKEND & FRONTEND DEPENDENCIES
################################################################################
echo -e "${YELLOW}[7/8] Installing backend and frontend dependencies...${NC}"

# Backend dependencies
if [ -f "$PROJECT_DIR/backend/package.json" ]; then
    echo -e "${YELLOW}Installing backend dependencies (this may take 2-3 minutes)...${NC}"
    cd "$PROJECT_DIR/backend"
    npm install -q
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
    cd "$PROJECT_DIR"
else
    echo -e "${YELLOW}Backend package.json not found. Skipping backend setup.${NC}"
fi

# Frontend dependencies
if [ -f "$PROJECT_DIR/frontend/package.json" ]; then
    echo -e "${YELLOW}Installing frontend dependencies (this may take 2-3 minutes)...${NC}"
    cd "$PROJECT_DIR/frontend"
    npm install -q
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
    cd "$PROJECT_DIR"
else
    echo -e "${YELLOW}Frontend package.json not found. Skipping frontend setup.${NC}"
fi

echo ""

################################################################################
# 8. LAUNCH ALL SERVICES
################################################################################
echo -e "${YELLOW}[8/8] Starting all services...${NC}"

# Create logs directory
mkdir -p "$PROJECT_DIR/logs"

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}LAUNCHING SERVICES${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

# Start Docker services (PostgreSQL, Backend, Frontend)
echo -e "${YELLOW}Starting Docker services (PostgreSQL, NestJS Backend, React Frontend)...${NC}"
cd "$PROJECT_DIR"

# Check if docker-compose is running
docker-compose ps 2>/dev/null | grep -q "Up" && echo -e "${YELLOW}Stopping existing services...${NC}" && docker-compose down

# Start Docker Compose in the background
docker-compose up --build -d

echo -e "${GREEN}✓ Docker services starting (please wait 30-60 seconds for full startup)${NC}"

# Start Python Exotel service
echo -e "${YELLOW}Starting Python Exotel service on port 5000...${NC}"

EXOTEL_LOG="$PROJECT_DIR/logs/exotel_service.log"
EXOTEL_PID_FILE="$PROJECT_DIR/logs/exotel_service.pid"

# Kill any existing Exotel service
if [ -f "$EXOTEL_PID_FILE" ]; then
    OLD_PID=$(cat "$EXOTEL_PID_FILE")
    if kill -0 "$OLD_PID" 2>/dev/null; then
        echo -e "${YELLOW}Stopping existing Exotel service (PID: $OLD_PID)...${NC}"
        kill "$OLD_PID" 2>/dev/null || true
        sleep 2
    fi
fi

# Start Exotel service
source "$VENV_DIR/bin/activate"
nohup python3 "$PROJECT_DIR/exotel_calling.py" server > "$EXOTEL_LOG" 2>&1 &
EXOTEL_PID=$!
echo $EXOTEL_PID > "$EXOTEL_PID_FILE"

echo -e "${GREEN}✓ Exotel service started (PID: $EXOTEL_PID)${NC}"
echo -e "${GREEN}✓ Logs: $EXOTEL_LOG${NC}\n"

################################################################################
# DISPLAY STARTUP INFORMATION
################################################################################

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ ALL SERVICES LAUNCHED SUCCESSFULLY!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

echo -e "${YELLOW}📊 SERVICE URLS:${NC}"
echo -e "${GREEN}  • Frontend:        http://localhost:3001${NC}"
echo -e "${GREEN}  • Backend API:     http://localhost:3000${NC}"
echo -e "${GREEN}  • Database:        localhost:5432${NC}"
echo -e "${GREEN}  • Exotel Service:  ws://localhost:5000${NC}\n"

echo -e "${YELLOW}🔑 DEFAULT CREDENTIALS:${NC}"
echo -e "${GREEN}  • Email:    admin@example.com${NC}"
echo -e "${GREEN}  • Password: password123${NC}\n"

echo -e "${YELLOW}📝 LOGS LOCATION:${NC}"
echo -e "${GREEN}  • Docker logs:     docker-compose logs [service]${NC}"
echo -e "${GREEN}  • Exotel service:  $EXOTEL_LOG${NC}\n"

echo -e "${YELLOW}🛠️ USEFUL COMMANDS:${NC}"
echo -e "${GREEN}  • View all logs:          docker-compose logs -f${NC}"
echo -e "${GREEN}  • View backend logs:      docker-compose logs -f backend${NC}"
echo -e "${GREEN}  • View frontend logs:     docker-compose logs -f frontend${NC}"
echo -e "${GREEN}  • View database logs:     docker-compose logs -f postgres${NC}"
echo -e "${GREEN}  • View Exotel logs:       tail -f logs/exotel_service.log${NC}"
echo -e "${GREEN}  • Stop all services:      docker-compose down${NC}"
echo -e "${GREEN}  • Stop Exotel service:    kill $(cat logs/exotel_service.pid)${NC}\n"

echo -e "${YELLOW}📚 DOCUMENTATION:${NC}"
echo -e "${GREEN}  • Quick Reference:   QUICK_REFERENCE.md${NC}"
echo -e "${GREEN}  • Full Docs:         README.md${NC}"
echo -e "${GREEN}  • Setup Help:        SETUP_VERIFICATION.md${NC}"
echo -e "${GREEN}  • Documentation:     TABLE_OF_CONTENTS.md${NC}\n"

echo -e "${YELLOW}⏳ WAIT FOR STARTUP:${NC}"
echo -e "${BLUE}  Backend and Frontend services are starting. Please wait 30-60 seconds.${NC}"
echo -e "${BLUE}  You can monitor progress with:  docker-compose logs -f${NC}\n"

echo -e "${YELLOW}✨ NEXT STEPS:${NC}"
echo -e "${BLUE}  1. Open http://localhost:3001 in your browser${NC}"
echo -e "${BLUE}  2. Login with admin@example.com / password123${NC}"
echo -e "${BLUE}  3. Explore the platform${NC}"
echo -e "${BLUE}  4. Configure .env.exotel with your API keys${NC}\n"

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}🚀 SETUP COMPLETE! Your platform is running!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

# Show real-time logs
echo -e "${YELLOW}Showing Docker logs (Ctrl+C to stop):${NC}\n"
docker-compose logs -f --tail=50
