#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "========================================"
echo "Stopping Services..."
echo "========================================"
echo ""

# Check if PID files exist
if [ -f .backend.pid ]; then
    BACKEND_PID=$(cat .backend.pid)
    echo "Stopping backend (PID: $BACKEND_PID)..."
    kill $BACKEND_PID 2>/dev/null
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}[OK]${NC} Backend stopped"
    else
        echo -e "${YELLOW}[INFO]${NC} Backend process not found"
    fi
    rm .backend.pid
else
    echo -e "${YELLOW}[INFO]${NC} No backend PID file found"
fi

if [ -f .frontend.pid ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    echo "Stopping frontend (PID: $FRONTEND_PID)..."
    kill $FRONTEND_PID 2>/dev/null
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}[OK]${NC} Frontend stopped"
    else
        echo -e "${YELLOW}[INFO]${NC} Frontend process not found"
    fi
    rm .frontend.pid
else
    echo -e "${YELLOW}[INFO]${NC} No frontend PID file found"
fi

# Stop Docker if running
if command -v docker &> /dev/null; then
    if docker-compose ps | grep -q "Up"; then
        echo ""
        echo "Docker containers are running. Stop them? (y/n)"
        read -r STOP_DOCKER
        if [ "$STOP_DOCKER" = "y" ] || [ "$STOP_DOCKER" = "Y" ]; then
            docker-compose down
            echo -e "${GREEN}[OK]${NC} Docker containers stopped"
        fi
    fi
fi

echo ""
echo -e "${GREEN}All services stopped${NC}"
