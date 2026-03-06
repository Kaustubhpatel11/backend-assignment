# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js v18+ installed (`node --version`)
- [ ] MongoDB v7+ OR Docker installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

## 5-Minute Setup

### 1. Clone & Install (2 min)

```bash
# Clone the repository
git clone <your-repo-url>
cd backend-intern-assignment

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Configure Environment (1 min)

```bash
# Copy environment template
cp .env.example .env

# Edit .env file (use your preferred editor)
# Minimum required:
# - MONGODB_URI=mongodb://localhost:27017/backend_assignment
# - JWT_SECRET=your_secret_key_here
```

### 3. Start Services (2 min)

#### Option A: Docker (Easiest)
```bash
docker-compose up -d
```

#### Option B: Manual
```bash
# Terminal 1: Start MongoDB (if not using Docker)
mongod

# Terminal 2: Start Backend
npm run dev

# Terminal 3: Start Frontend
cd frontend
npm run dev
```

### 4. Verify Installation

- Backend API: http://localhost:5000/health
- Frontend: http://localhost:3000
- API Docs: http://localhost:5000/api-docs

## Troubleshooting

### MongoDB Connection Error
```bash
# Error: connect ECONNREFUSED 127.0.0.1:27017

# Solution 1: Start MongoDB
mongod

# Solution 2: Use Docker
docker run -d -p 27017:27017 mongo:7.0

# Solution 3: Use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env to your Atlas connection string
```

### Port Already in Use
```bash
# Error: Port 5000 is already in use

# Solution 1: Kill the process
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:5000 | xargs kill -9

# Solution 2: Change port in .env
PORT=5001
```

### JWT Authentication Error
```bash
# Error: jwt malformed or jwt must be provided

# Solution: Check JWT_SECRET is set in .env
JWT_SECRET=your_secret_key_min_32_characters_long
```

### CORS Error
```bash
# Error: Access to fetch blocked by CORS policy

# Solution: Update CLIENT_URL in backend .env
CLIENT_URL=http://localhost:3000

# Or update VITE_API_URL in frontend
# frontend/.env:
VITE_API_URL=http://localhost:5000/api/v1
```

## Testing the API

### Using Postman
1. Import `postman_collection.json`
2. Register a new user
3. Login to get JWT token
4. Token auto-saves to collection variable
5. Test other endpoints

### Using Swagger UI
1. Go to http://localhost:5000/api-docs
2. Click "Authorize" button
3. Enter: `Bearer <your_jwt_token>`
4. Test endpoints directly

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"Test123","role":"user"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

## Seeding Demo Data

```bash
# Create seed script (optional)
node src/scripts/seed.js
```

Or manually register:
- Admin: admin@example.com / Admin123
- User: user@example.com / User123

## Next Steps

1. ✅ Explore API documentation at `/api-docs`
2. ✅ Test all endpoints with Postman collection
3. ✅ Check database with MongoDB Compass
4. ✅ Review code structure
5. ✅ Read SCALABILITY.md for architecture details
6. ✅ Deploy to Heroku/AWS (see README.md)

## Common Development Commands

```bash
# Backend
npm run dev          # Development with auto-reload
npm start            # Production mode
npm test            # Run tests (if configured)

# Frontend
cd frontend
npm run dev         # Development server
npm run build       # Production build
npm run preview     # Preview production build

# Docker
docker-compose up           # Start all services
docker-compose up -d        # Start in background
docker-compose logs -f      # View logs
docker-compose down         # Stop services
docker-compose ps           # List services

# Database
mongosh                     # MongoDB shell
mongodump                   # Backup database
mongorestore                # Restore database
```

## File Structure Overview

```
backend-intern-assignment/
├── src/
│   ├── config/          → Configuration files
│   ├── controllers/     → Business logic
│   ├── middleware/      → Auth, validation, error handling
│   ├── models/          → Database schemas
│   ├── routes/          → API endpoints
│   └── utils/           → Helper functions
├── frontend/
│   └── src/
│       ├── components/  → React components
│       └── services/    → API client
├── logs/                → Application logs
├── .env                 → Environment variables
├── server.js            → Entry point
└── README.md            → Documentation
```

## Need Help?

- 📚 Check README.md for detailed documentation
- 📖 Review API_DOCUMENTATION.md for API details
- 🔍 Look at code comments
- 🐛 Check logs/ directory for errors
- 💬 Review error messages carefully

## Production Deployment Checklist

- [ ] Update JWT_SECRET to strong random string
- [ ] Set NODE_ENV=production
- [ ] Use MongoDB Atlas or production database
- [ ] Configure proper CORS origins
- [ ] Set up SSL/HTTPS
- [ ] Configure proper logging
- [ ] Set up monitoring
- [ ] Test all endpoints
- [ ] Review security headers
- [ ] Set up backups

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [JWT Best Practices](https://jwt.io/introduction)
- [REST API Design](https://restfulapi.net/)
