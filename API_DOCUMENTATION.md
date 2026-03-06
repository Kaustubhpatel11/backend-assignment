# API Documentation

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "status": "success",
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## HTTP Status Codes

- `200 OK`: Successful GET, PUT request
- `201 Created`: Successful POST request
- `400 Bad Request`: Validation error
- `401 Unauthorized`: Missing or invalid token
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "user"
}
```

**Response**:
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "64abc123def456",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /auth/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated"
}
```

#### Change Password
```http
PUT /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

### Tasks

#### Get All Tasks
```http
GET /tasks?status=pending&priority=high&page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters**:
- `status`: Filter by status (pending, in-progress, completed)
- `priority`: Filter by priority (low, medium, high)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `sort`: Sort field (default: -createdAt)

**Response**:
```json
{
  "status": "success",
  "data": {
    "tasks": [
      {
        "id": "64abc123def456",
        "title": "Complete documentation",
        "description": "Write comprehensive README",
        "status": "pending",
        "priority": "high",
        "userId": "64abc789ghi012",
        "createdAt": "2024-03-06T10:00:00Z",
        "updatedAt": "2024-03-06T10:00:00Z"
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

#### Get Task Statistics
```http
GET /tasks/stats
Authorization: Bearer <token>
```

**Response**:
```json
{
  "status": "success",
  "data": {
    "total": 25,
    "byStatus": [
      { "_id": "pending", "count": 10 },
      { "_id": "in-progress", "count": 8 },
      { "_id": "completed", "count": 7 }
    ],
    "byPriority": [
      { "_id": "low", "count": 5 },
      { "_id": "medium", "count": 12 },
      { "_id": "high", "count": 8 }
    ]
  }
}
```

#### Get Single Task
```http
GET /tasks/:id
Authorization: Bearer <token>
```

#### Create Task
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete documentation",
  "description": "Write comprehensive README",
  "status": "pending",
  "priority": "high",
  "tags": ["documentation", "important"]
}
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "priority": "medium"
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer <token>
```

### Admin - Users

**Note**: All user management endpoints require admin role.

#### Get All Users
```http
GET /users?role=user&page=1&limit=10
Authorization: Bearer <admin_token>
```

**Query Parameters**:
- `role`: Filter by role (user, admin)
- `page`: Page number
- `limit`: Items per page

#### Get System Statistics
```http
GET /users/stats/system
Authorization: Bearer <admin_token>
```

**Response**:
```json
{
  "status": "success",
  "data": {
    "users": {
      "total": 150,
      "active": 142,
      "byRole": [
        { "_id": "user", "count": 145 },
        { "_id": "admin", "count": 5 }
      ]
    },
    "tasks": {
      "total": 1250,
      "byStatus": [
        { "_id": "pending", "count": 450 },
        { "_id": "in-progress", "count": 380 },
        { "_id": "completed", "count": 420 }
      ]
    }
  }
}
```

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <admin_token>
```

#### Update User
```http
PUT /users/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "role": "admin",
  "isActive": false
}
```

#### Delete User
```http
DELETE /users/:id
Authorization: Bearer <admin_token>
```

## Validation Rules

### User Registration
- `name`: Required, 2-50 characters
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters, must contain uppercase, lowercase, and number
- `role`: Optional, enum: [user, admin]

### Task Creation
- `title`: Required, 3-100 characters
- `description`: Optional, max 500 characters
- `status`: Optional, enum: [pending, in-progress, completed]
- `priority`: Optional, enum: [low, medium, high]
- `dueDate`: Optional, valid ISO date
- `tags`: Optional, array of strings

## Rate Limiting

- **General API**: 100 requests per 15 minutes
- **Auth Endpoints**: 10 requests per 15 minutes

Response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1678125600
```

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| AUTH001 | Invalid credentials | Wrong email or password |
| AUTH002 | Token expired | JWT token has expired |
| AUTH003 | Invalid token | Malformed or invalid JWT |
| AUTH004 | Unauthorized | Missing authentication |
| AUTH005 | Forbidden | Insufficient permissions |
| VAL001 | Validation failed | Input validation error |
| RES001 | Resource not found | Requested resource doesn't exist |
| RES002 | Resource already exists | Duplicate resource (e.g., email) |
| RATE001 | Rate limit exceeded | Too many requests |
| SYS001 | Server error | Internal server error |

## Webhooks (Future Feature)

```http
POST /webhooks/tasks
Content-Type: application/json
X-Webhook-Secret: <your_secret>

{
  "event": "task.created",
  "data": {
    "taskId": "64abc123def456",
    "userId": "64abc789ghi012",
    "title": "New Task"
  },
  "timestamp": "2024-03-06T10:00:00Z"
}
```

## SDK Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Get tasks
const tasks = await api.get('/tasks', {
  params: { status: 'pending' }
});

// Create task
const newTask = await api.post('/tasks', {
  title: 'New Task',
  priority: 'high'
});
```

### Python
```python
import requests

BASE_URL = 'http://localhost:5000/api/v1'
headers = {'Authorization': f'Bearer {token}'}

# Get tasks
response = requests.get(
    f'{BASE_URL}/tasks',
    headers=headers,
    params={'status': 'pending'}
)

# Create task
response = requests.post(
    f'{BASE_URL}/tasks',
    headers=headers,
    json={'title': 'New Task', 'priority': 'high'}
)
```

### cURL
```bash
# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Password123"}'

# Create task
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"New Task","priority":"high"}'
```

## Best Practices

1. **Always use HTTPS in production**
2. **Store JWT tokens securely** (httpOnly cookies or secure storage)
3. **Refresh tokens before expiry**
4. **Handle rate limiting gracefully** (exponential backoff)
5. **Validate input on client side** before API calls
6. **Use pagination** for list endpoints
7. **Implement proper error handling**
8. **Log API errors** for debugging

## Versioning

Current version: v1

API versioning is implemented in the URL path:
- `/api/v1/...` - Current version
- `/api/v2/...` - Future version

Breaking changes will result in a new version. Non-breaking changes will be added to the current version.
