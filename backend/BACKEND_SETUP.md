# Backend Setup Guide

## Prerequisites
- Node.js installed
- PostgreSQL installed locally or access to a PostgreSQL database
- Postman (for testing API endpoints)

## 1. Database Setup

### Option A: Local PostgreSQL
```bash
# Create the database
createdb classroom_db

# Connect to PostgreSQL and run the schema
psql -U postgres -d classroom_db -f models/schema.sql
```

### Option B: Cloud Database (AWS RDS, Neon, etc.)
- Create a PostgreSQL database
- Update the `DATABASE_URL` in your `.env` file with your database connection string

## 2. Environment Setup

Update `.env` file with your database credentials:
```
DATABASE_URL=postgresql://username:password@localhost:5432/classroom_db
JWT_SECRET=your_super_secret_jwt_key_here
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will run on `http://localhost:5000`

## 5. API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - Login user

### Classrooms
- **GET** `/api/classrooms` - Get all classrooms
- **GET** `/api/classrooms/:id` - Get classroom details
- **POST** `/api/classrooms` - Create classroom
- **POST** `/api/classrooms/join` - Join classroom with code
- **PUT** `/api/classrooms/:id` - Update classroom
- **DELETE** `/api/classrooms/:id` - Delete classroom

### Announcements
- **GET** `/api/announcements/:classroomId` - Get announcements
- **POST** `/api/announcements` - Create announcement
- **PUT** `/api/announcements/:id` - Update announcement
- **DELETE** `/api/announcements/:id` - Delete announcement

### Assignments
- **GET** `/api/assignments/:classroomId` - Get assignments
- **POST** `/api/assignments` - Create assignment
- **PUT** `/api/assignments/:id` - Update assignment
- **DELETE** `/api/assignments/:id` - Delete assignment

### Attendance
- **GET** `/api/attendance/:classroomId` - Get attendance records
- **POST** `/api/attendance` - Mark attendance
- **POST** `/api/attendance/bulk` - Mark bulk attendance

### Grades
- **GET** `/api/grades` - Get all grades
- **GET** `/api/grades/student/:studentId` - Get student grades
- **POST** `/api/grades` - Create/update grade

## 6. Testing with Postman

### Import Collection
1. Open Postman
2. Create a new collection named "Classroom API"
3. Add requests for each endpoint

### Sample Requests

**Register**
```json
POST /api/auth/register
{
  "email": "teacher@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "role": "teacher"
}
```

**Login**
```json
POST /api/auth/login
{
  "email": "teacher@example.com",
  "password": "password123"
}
```

**Create Classroom**
```json
POST /api/classrooms
Headers: Authorization: Bearer {token}
{
  "name": "Mathematics 101",
  "description": "Intro to Algebra",
  "subject": "Math"
}
```

**Create Announcement**
```json
POST /api/announcements
Headers: Authorization: Bearer {token}
{
  "title": "Welcome to Class",
  "content": "Welcome everyone!",
  "classroomId": 1
}
```

## 7. Frontend Integration

Update your `src/services/apiClient.js` to point to the backend:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Make sure to include token in headers for authenticated requests
const authService = {
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  }
};
```

## Troubleshooting

- **Connection Refused**: Make sure PostgreSQL is running
- **Token Errors**: Verify JWT_SECRET is set correctly in .env
- **CORS Issues**: Check that CORS is enabled in server.js
- **Port Already in Use**: Change PORT in .env to another port (e.g., 5001)
