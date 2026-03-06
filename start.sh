#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "========================================"
echo "Backend Developer Assignment - Quick Start"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Node.js is installed: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} npm is not installed!"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} npm is installed: $(npm --version)"

# Check if .env file exists
if [ ! -f .env ]; then
    echo ""
    echo -e "${YELLOW}[INFO]${NC} Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}[IMPORTANT]${NC} Please edit .env file with your configuration!"
    echo "Press Enter after editing .env file..."
    read
fi

echo ""
echo "========================================"
echo "Installing Dependencies..."
echo "========================================"
echo ""

# Install backend dependencies
echo "[1/2] Installing backend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}[ERROR]${NC} Failed to install backend dependencies!"
    exit 1
fi

# Install frontend dependencies
echo "[2/2] Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}[ERROR]${NC} Failed to install frontend dependencies!"
    exit 1
fi
cd ..

echo ""
echo -e "${GREEN}[OK]${NC} All dependencies installed successfully!"

echo ""
echo "========================================"
echo "Starting Services..."
echo "========================================"
echo ""

# Check if Docker is available
if command -v docker &> /dev/null; then
    echo -e "${YELLOW}[INFO]${NC} Docker found. Would you like to use Docker? (y/n)"
    read -r USE_DOCKER
    if [ "$USE_DOCKER" = "y" ] || [ "$USE_DOCKER" = "Y" ]; then
        echo "Starting services with Docker..."
        docker-compose up -d
        
        echo ""
        echo "========================================"
        echo -e "${GREEN}Services Started Successfully!${NC}"
        echo "========================================"
        echo ""
        echo "Backend API: http://localhost:5000"
        echo "Frontend: http://localhost:3000"
        echo "API Docs: http://localhost:5000/api-docs"
        echo ""
        echo "To view logs: docker-compose logs -f"
        echo "To stop: docker-compose down"
        echo ""
        exit 0
    fi
fi

echo ""
echo -e "${YELLOW}[INFO]${NC} Starting services manually..."
echo -e "${YELLOW}[INFO]${NC} Make sure MongoDB is running on port 27017"
echo ""

# Check if MongoDB is running
if ! nc -z localhost 27017 2>/dev/null; then
    echo -e "${YELLOW}[WARNING]${NC} MongoDB doesn't seem to be running on port 27017"
    echo "Please start MongoDB before continuing"
    echo "Press Enter to continue anyway..."
    read
fi

# Start backend in background
echo "Starting backend server..."
npm run dev > logs/backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}[OK]${NC} Backend started (PID: $BACKEND_PID)"

# Wait for backend to start
echo "Waiting for backend to initialize..."
sleep 5

# Start frontend in background
echo "Starting frontend..."
cd frontend
npm run dev > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..
echo -e "${GREEN}[OK]${NC} Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "========================================"
echo -e "${GREEN}Services Started Successfully!${NC}"
echo "========================================"
echo ""
echo "Backend API: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "API Docs: http://localhost:5000/api-docs"
echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "To stop services, run: ./stop.sh"
echo ""
echo "Logs:"
echo "  Backend: tail -f logs/backend.log"
echo "  Frontend: tail -f logs/frontend.log"
echo ""

# Save PIDs for stop script
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

echo "Press Ctrl+C to exit (services will continue running)"
