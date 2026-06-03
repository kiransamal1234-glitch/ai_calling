#!/bin/bash

################################################################################
# Stop All Services Script
# Stops Docker services and Exotel Python service
################################################################################

set -e

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PROJECT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${YELLOW}Stopping All Services${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

# Stop Exotel service
EXOTEL_PID_FILE="$PROJECT_DIR/logs/exotel_service.pid"
if [ -f "$EXOTEL_PID_FILE" ]; then
    PID=$(cat "$EXOTEL_PID_FILE")
    if kill -0 "$PID" 2>/dev/null; then
        echo -e "${YELLOW}Stopping Exotel service (PID: $PID)...${NC}"
        kill "$PID" 2>/dev/null || true
        sleep 2
        echo -e "${GREEN}✓ Exotel service stopped${NC}"
    else
        echo -e "${YELLOW}Exotel service is not running${NC}"
    fi
    rm -f "$EXOTEL_PID_FILE"
else
    echo -e "${YELLOW}Exotel service PID file not found${NC}"
fi

# Stop Docker services
echo -e "${YELLOW}Stopping Docker services...${NC}"
cd "$PROJECT_DIR"
docker-compose down

echo -e "${GREEN}✓ All Docker services stopped${NC}"
echo -e "${GREEN}✓ Containers removed${NC}\n"

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ ALL SERVICES STOPPED${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"

echo -e "${YELLOW}To restart services, run: ./setup_and_launch.sh${NC}\n"
