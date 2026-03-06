# Backend Developer Intern Assignment

## 🚀 Scalable REST API with Authentication & Role-Based Access Control

A full-stack application featuring a Node.js/Express backend with JWT authentication, role-based access control, and a React frontend for task management.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Security Features](#security-features)
- [Scalability Considerations](#scalability-considerations)

## ✨ Features

### Backend (Primary Focus)

- ✅ **User Authentication**
  - User registration with password hashing (bcrypt)
  - JWT-based authentication
  - Login/logout functionality
  - Password change capability

- ✅ **Role-Based Access Control (RBAC)**
  - User roles: `user` and `admin`
  - Protected routes with middleware
  - Role-specific endpoints

- ✅ **Task Management (CRUD)**
  - Create, Read, Update, Delete tasks
  - Task filtering (status, priority)
  - Pagination support
  - Task statistics

- ✅ **API Features**
  - RESTful API design
  - API versioning (`/api/v1`)
  - Input validation & sanitization
  - Comprehensive error handling
  - Request logging
  - Rate limiting

- ✅ **Database**
  - MongoDB with Mongoose ODM
  - Optimized schemas with indexes
  - Proper data relationships

- ✅ **Documentation**
  - Swagger/OpenAPI documentation
  - Postman collection included

### Frontend (Supportive)

- ✅ **React Application**
  - User registration and login pages
  - Protected dashboard with JWT
  - Task management interface
  - Admin panel for user management
  - Responsive design

### Security & Scalability

- ✅ **Security**
  - Password hashing with bcrypt
  - JWT token authentication
  - Helmet.js for security headers
  - Rate limiting
  - Input validation
  - CORS configuration

- ✅ **Scalability**
  - Modular project structure
  - Docker containerization
  - Environment-based configuration
  - Logging system (Winston)
  - Database indexing

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Documentation**: Swagger (swagger-ui-express, swagger-jsdoc)
- **Logging**: Winston, Morgan
- **Security**: Helmet, CORS, express-rate-limit

### Frontend
- **Framework**: React
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: CSS3

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose

## 📁 Project Structure

```
backend-intern-assignment/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.js
│   │   └── swagger.js
│   ├── controllers/     # Request handlers
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middleware/      # Custom middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── rateLimiter.js
│   │   └── validation.js
│   ├── models/          # Database models
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/          # API routes
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   └── utils/           # Utility functions
│       └── logger.js
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── logs/                # Application logs
├── server.js            # Entry point
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v7.0 or higher) OR Docker
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd backend-intern-assignment
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### 4. Set Up Environment Variables
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
# Required variables:
# - MONGODB_URI
# - JWT_SECRET
# - PORT (optional)
```

## ⚙️ Configuration

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/backend_assignment

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

# API
API_VERSION=v1

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:3000
```

## 🏃 Running the Application

### Option 1: Local Development

#### Start MongoDB
```bash
# If using local MongoDB
mongod
```

#### Start Backend
```bash
npm run dev
# Server runs on http://localhost:5000
```

#### Start Frontend
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:3000
```

### Option 2: Docker (Recommended)

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services will be available at:
- Backend API: http://localhost:5000
- Frontend: http://localhost:3000
- API Docs: http://localhost:5000/api-docs

## 📚 API Documentation

### Interactive API Documentation

Access Swagger UI at: http://localhost:5000/api-docs

### Postman Collection

Import `postman_collection.json` into Postman for testing.

### API Endpoints

#### Authentication
```
POST   /api/v1/auth/register      # Register new user
POST   /api/v1/auth/login         # Login user
GET    /api/v1/auth/me            # Get current user
PUT    /api/v1/auth/me            # Update profile
PUT    /api/v1/auth/change-password # Change password
```

#### Tasks
```
GET    /api/v1/tasks              # Get all tasks (with filters)
GET    /api/v1/tasks/stats        # Get task statistics
GET    /api/v1/tasks/:id          # Get single task
POST   /api/v1/tasks              # Create task
PUT    /api/v1/tasks/:id          # Update task
DELETE /api/v1/tasks/:id          # Delete task
```

#### Users (Admin Only)
```
GET    /api/v1/users              # Get all users
GET    /api/v1/users/stats/system # Get system statistics
GET    /api/v1/users/:id          # Get user by ID
PUT    /api/v1/users/:id          # Update user
DELETE /api/v1/users/:id          # Delete user
```

### Example Requests

#### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "role": "user"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

#### Create Task (with JWT token)
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Complete documentation",
    "description": "Write comprehensive README",
    "status": "pending",
    "priority": "high"
  }'
```

## 🧪 Testing

### Manual Testing

1. Use Postman collection provided
2. Access Swagger UI at http://localhost:5000/api-docs
3. Use the React frontend at http://localhost:3000

### Demo Credentials

After seeding or manual registration:
- **Admin**: admin@example.com / Admin123
- **User**: user@example.com / User123

## 🚢 Deployment

### Heroku Deployment

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### AWS/DigitalOcean Deployment

1. Set up a Linux server (Ubuntu recommended)
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Configure environment variables
6. Use PM2 for process management
7. Set up Nginx as reverse proxy
8. Configure SSL with Let's Encrypt

### Docker Deployment

```bash
# Production build
docker-compose -f docker-compose.yml up -d

# With custom configuration
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 🔒 Security Features

1. **Password Security**
   - Bcrypt hashing with salt rounds
   - Password complexity requirements
   - No plain text storage

2. **JWT Authentication**
   - Secure token generation
   - Token expiration
   - Bearer token authorization

3. **Input Validation**
   - express-validator for all inputs
   - Sanitization of user inputs
   - Type checking and constraints

4. **Rate Limiting**
   - General API: 100 requests/15min
   - Auth endpoints: 10 requests/15min

5. **Security Headers**
   - Helmet.js middleware
   - CORS configuration
   - XSS protection

6. **Error Handling**
   - No sensitive data in error messages
   - Proper HTTP status codes
   - Centralized error handling

## 📈 Scalability Considerations

### Architecture

1. **Modular Structure**
   - Separation of concerns (MVC pattern)
   - Reusable middleware
   - Easy to add new features

2. **Database Optimization**
   - Indexed fields for fast queries
   - Efficient schema design
   - Connection pooling

3. **Caching Strategy** (Future Enhancement)
   - Redis for session management
   - API response caching
   - Database query caching

4. **Horizontal Scaling**
   - Stateless API design
   - Docker containerization
   - Load balancer ready

5. **Microservices Ready**
   - Independent modules
   - API versioning
   - Service-oriented architecture potential

### Performance Improvements

- **Pagination**: All list endpoints support pagination
- **Filtering**: Efficient query filtering
- **Indexing**: Database indexes on frequently queried fields
- **Connection Pooling**: MongoDB connection optimization
- **Logging**: Structured logging for monitoring

### Future Enhancements

1. **Caching Layer**
   - Implement Redis for caching
   - Cache frequently accessed data
   - Reduce database load

2. **Message Queue**
   - RabbitMQ/Kafka for async processing
   - Email notifications
   - Background tasks

3. **Monitoring & Analytics**
   - Application Performance Monitoring (APM)
   - Error tracking (Sentry)
   - Usage analytics

4. **Load Balancing**
   - Nginx load balancer
   - Multiple API instances
   - Session affinity

5. **CDN Integration**
   - Static asset delivery
   - Global content distribution
   - Reduced latency

## 📝 Database Schema

### User Schema
```javascript
{
  name: String (required, 2-50 chars)
  email: String (required, unique, validated)
  password: String (required, hashed, min 6 chars)
  role: String (enum: ['user', 'admin'], default: 'user')
  isActive: Boolean (default: true)
  lastLogin: Date
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

### Task Schema
```javascript
{
  title: String (required, 3-100 chars)
  description: String (max 500 chars)
  status: String (enum: ['pending', 'in-progress', 'completed'])
  priority: String (enum: ['low', 'medium', 'high'])
  dueDate: Date (optional)
  userId: ObjectId (ref: User, required)
  tags: [String]
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

## 🤝 Contributing

This is an assignment project. For the actual job application, follow the submission guidelines provided.

## 📧 Submission

Send your completed assignment to:
- joydip@primetrade.ai
- hello@primetrade.ai
- chetan@primetrade.ai
- sonika@primetrade.ai

**Subject Line**: `<Your Name> Backend Developer Task`

**Include**:
1. GitHub repository link
2. Deployed application link (if available)
3. Brief video walkthrough or screenshots
4. Any additional documentation

## 📄 License

This project is created for the Backend Developer Intern assignment.

## 👨‍💻 Author

[Your Name]
- GitHub: [your-github]
- Email: [your-email]
- LinkedIn: [your-linkedin]

---

**Note**: This project demonstrates proficiency in building scalable, secure backend systems with proper authentication, authorization, and best practices. The architecture supports future growth and enterprise-level features.
