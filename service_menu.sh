#!/bin/bash

################################################################################
# Service Management Menu
# Interactive menu to manage all services
################################################################################

set -e

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

PROJECT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Function to check service status
check_status() {
    echo -e "\n${CYAN}════════════════════════════════════════════════════════════${NC}"
    echo -e "${CYAN}SERVICE STATUS${NC}"
    echo -e "${CYAN}════════════════════════════════════════════════════════════${NC}\n"
    
    # Docker services
    echo -e "${YELLOW}Docker Services:${NC}"
    docker-compose -f "$PROJECT_DIR/docker-compose.yml" ps 2>/dev/null || echo -e "${RED}Docker services not running${NC}"
    
    # Exotel service
    echo -e "\n${YELLOW}Exotel Python Service:${NC}"
    EXOTEL_PID_FILE="$PROJECT_DIR/logs/exotel_service.pid"
    if [ -f "$EXOTEL_PID_FILE" ]; then
        PID=$(cat "$EXOTEL_PID_FILE")
        if kill -0 "$PID" 2>/dev/null; then
            echo -e "${GREEN}✓ Running (PID: $PID)${NC}"
            echo -e "  Logs: tail -f $PROJECT_DIR/logs/exotel_service.log"
        else
            echo -e "${RED}✗ Not running (PID file exists but process dead)${NC}"
        fi
    else
        echo -e "${RED}✗ Not running${NC}"
    fi
    
    echo ""
}

# Function to show logs
show_logs() {
    echo -e "\n${YELLOW}Select service to view logs:${NC}"
    echo "1) Backend (NestJS)"
    echo "2) Frontend (React)"
    echo "3) Database (PostgreSQL)"
    echo "4) Exotel (Python)"
    echo "5) All services (Docker)"
    echo "6) Back to menu"
    
    read -p "Choice [1-6]: " choice
    
    case $choice in
        1) docker-compose -f "$PROJECT_DIR/docker-compose.yml" logs -f backend ;;
        2) docker-compose -f "$PROJECT_DIR/docker-compose.yml" logs -f frontend ;;
        3) docker-compose -f "$PROJECT_DIR/docker-compose.yml" logs -f postgres ;;
        4) tail -f "$PROJECT_DIR/logs/exotel_service.log" ;;
        5) docker-compose -f "$PROJECT_DIR/docker-compose.yml" logs -f ;;
        6) return ;;
        *) echo -e "${RED}Invalid option${NC}" ;;
    esac
}

# Function to restart services
restart_services() {
    echo -e "\n${YELLOW}Restarting services...${NC}"
    cd "$PROJECT_DIR"
    
    # Restart Docker services
    echo -e "${YELLOW}Restarting Docker services...${NC}"
    docker-compose restart
    
    echo -e "${GREEN}✓ Docker services restarted${NC}"
    
    # Restart Exotel service
    EXOTEL_PID_FILE="$PROJECT_DIR/logs/exotel_service.pid"
    if [ -f "$EXOTEL_PID_FILE" ]; then
        PID=$(cat "$EXOTEL_PID_FILE")
        if kill -0 "$PID" 2>/dev/null; then
            echo -e "${YELLOW}Stopping Exotel service...${NC}"
            kill "$PID" 2>/dev/null || true
            sleep 2
        fi
    fi
    
    echo -e "${YELLOW}Starting Exotel service...${NC}"
    source "$PROJECT_DIR/.venv/bin/activate"
    nohup python3 "$PROJECT_DIR/exotel_calling.py" server > "$PROJECT_DIR/logs/exotel_service.log" 2>&1 &
    EXOTEL_PID=$!
    echo $EXOTEL_PID > "$EXOTEL_PID_FILE"
    
    echo -e "${GREEN}✓ Exotel service restarted (PID: $EXOTEL_PID)${NC}"
    echo -e "${GREEN}✓ All services restarted${NC}\n"
}

# Function to stop services
stop_services() {
    echo -e "\n${RED}Stopping all services...${NC}"
    cd "$PROJECT_DIR"
    
    # Stop Exotel
    EXOTEL_PID_FILE="$PROJECT_DIR/logs/exotel_service.pid"
    if [ -f "$EXOTEL_PID_FILE" ]; then
        PID=$(cat "$EXOTEL_PID_FILE")
        if kill -0 "$PID" 2>/dev/null; then
            kill "$PID" 2>/dev/null || true
        fi
        rm -f "$EXOTEL_PID_FILE"
    fi
    
    # Stop Docker
    docker-compose down
    
    echo -e "${GREEN}✓ All services stopped${NC}\n"
}

# Function to show URLs
show_urls() {
    echo -e "\n${CYAN}════════════════════════════════════════════════════════════${NC}"
    echo -e "${CYAN}SERVICE URLS & CREDENTIALS${NC}"
    echo -e "${CYAN}════════════════════════════════════════════════════════════${NC}\n"
    
    echo -e "${YELLOW}Platforms:${NC}"
    echo -e "${GREEN}  • Frontend:        http://localhost:3001${NC}"
    echo -e "${GREEN}  • Backend API:     http://localhost:3000${NC}"
    echo -e "${GREEN}  • Database:        localhost:5432${NC}"
    echo -e "${GREEN}  • Exotel Service:  ws://localhost:5000${NC}\n"
    
    echo -e "${YELLOW}Default Credentials:${NC}"
    echo -e "${GREEN}  • Email:    admin@example.com${NC}"
    echo -e "${GREEN}  • Password: password123${NC}\n"
    
    echo -e "${YELLOW}Database Credentials:${NC}"
    echo -e "${GREEN}  • User:     postgres${NC}"
    echo -e "${GREEN}  • Password: postgres${NC}\n"
}

# Function to open services in browser
open_browser() {
    echo -e "\n${YELLOW}Opening services in browser...${NC}"
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        open "http://localhost:3001"
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        xdg-open "http://localhost:3001" 2>/dev/null || echo "Please open http://localhost:3001 in your browser"
    fi
    
    echo -e "${GREEN}✓ Frontend opened in browser${NC}\n"
}

# Main menu
while true; do
    clear
    
    echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
    echo -e "${CYAN}   SaaS Platform Service Management${NC}"
    echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}\n"
    
    echo -e "${YELLOW}Main Menu:${NC}"
    echo "1) Show service status"
    echo "2) View logs"
    echo "3) Restart all services"
    echo "4) Stop all services"
    echo "5) Show URLs & credentials"
    echo "6) Open frontend in browser"
    echo "7) Show setup instructions"
    echo "8) Exit"
    echo ""
    
    read -p "Choice [1-8]: " choice
    
    case $choice in
        1) check_status ;;
        2) show_logs ;;
        3) restart_services ;;
        4) stop_services ;;
        5) show_urls ;;
        6) open_browser ;;
        7) 
            clear
            echo -e "${CYAN}════════════════════════════════════════════════════════════${NC}"
            echo -e "${CYAN}SETUP INSTRUCTIONS${NC}"
            echo -e "${CYAN}════════════════════════════════════════════════════════════${NC}\n"
            
            echo -e "${YELLOW}Quick Start:${NC}"
            echo "1. Run setup_and_launch.sh:"
            echo -e "   ${GREEN}./setup_and_launch.sh${NC}\n"
            
            echo -e "${YELLOW}Stop All Services:${NC}"
            echo "   ${GREEN}./stop_services.sh${NC}\n"
            
            echo -e "${YELLOW}Manage Services:${NC}"
            echo "   ${GREEN}./service_menu.sh${NC}\n"
            
            echo -e "${YELLOW}View Logs:${NC}"
            echo "   ${GREEN}docker-compose logs -f${NC}\n"
            
            echo -e "${YELLOW}Documentation:${NC}"
            echo "   • Quick Reference:   ${GREEN}QUICK_REFERENCE.md${NC}"
            echo "   • Full Docs:         ${GREEN}README.md${NC}"
            echo "   • Setup Help:        ${GREEN}SETUP_VERIFICATION.md{{NC}}"
            echo ""
            
            read -p "Press Enter to continue..."
            ;;
        8) 
            echo -e "${GREEN}Goodbye!${NC}\n"
            exit 0
            ;;
        *) 
            echo -e "${RED}Invalid option${NC}"
            sleep 2
            ;;
    esac
done
