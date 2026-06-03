#!/bin/bash

# Make all shell scripts executable
chmod +x setup_and_launch.sh
chmod +x stop_services.sh
chmod +x service_menu.sh

echo "✓ Made all scripts executable"
echo ""
echo "Available scripts:"
echo "  1. ./setup_and_launch.sh  - Complete setup and launch all services"
echo "  2. ./stop_services.sh     - Stop all services"
echo "  3. ./service_menu.sh      - Interactive service management menu"
echo ""
