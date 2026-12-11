# EduLearn Backend API

Backend server for the EduLearn - Online Course Learning & Assessment Platform built with Node.js, Express, and MySQL.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Routes](#api-routes)
- [Database Setup](#database-setup)
- [Project Structure](#project-structure)

## ✨ Features

- **User Authentication**: Registration, login, JWT-based token authentication
- **Course Management**: Browse, view details, search courses
- **Enrollment System**: Enroll in courses, track enrollment status
- **Payment Gateway Integration**: Initiate and verify payments with GST calculation
- **Learning Tracking**: Progress tracking, lesson completion, course progress
- **Quiz/Assessment**: Take quizzes, anti-cheating mechanisms (tab switching detection)
- **Results & Certificates**: Certificate generation for completed courses
- **User Profiles**: Update profile, change password
- **Error Handling**: Comprehensive error handling and validation
- **Security**: CORS, helmet for security headers, bcrypt for password hashing
- **Logging**: Request logging middleware for debugging

## 🔧 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MySQL** (v5.7 or higher)

## 📦 Installation

### 1. Clone and Navigate to Backend Directory

```bash
cd path/to/EduLearn-Backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- `express` - Web framework
- `mysql2` - MySQL database driver
- `dotenv` - Environment configuration
- `cors` - Cross-Origin Resource Sharing
- `body-parser` - Parse request bodies
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `express-validator` - Request validation
- `helmet` - Security headers
- `nodemon` - Development auto-reload (dev dependency)

## ⚙️ Configuration

### 1. Update `.env` File

The `.env` file is already created in the root directory. Update it with your MySQL credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=edulearn_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

### 2. Create MySQL Database

Make sure MySQL is running and create the database:

```bash
mysql -u root -p
```

Then in MySQL console:

```sql
CREATE DATABASE IF NOT EXISTS edulearn_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE edulearn_db;
```

**Note**: Database schema creation will be done in the next phase. For now, the tables need to be created with the SQL scripts provided separately.

## 🚀 Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start with nodemon and auto-reload on file changes.

### Production Mode

```bash
npm start
```

### Expected Output

```
╔════════════════════════════════════════════════════════════╗
║                  EduLearn Backend Server                   ║
╠════════════════════════════════════════════════════════════╣
║ ✓ Server running on: http://localhost:5000
║ ✓ Environment: development
║ ✓ Database: localhost:3306/edulearn_db
║ ✓ CORS enabled for: http://localhost:3000
╚════════════════════════════════════════════════════════════╝
```

## 🌐 API Routes

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | Login user | ❌ |
| POST | `/auth/logout` | Logout user | ✅ |
| GET | `/auth/me` | Get current user profile | ✅ |
| POST | `/auth/verify-token` | Verify token validity | ✅ |

### Users Routes (`/api/users`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/users/profile` | Get user profile | ✅ |
| PUT | `/users/profile` | Update user profile | ✅ |
| PUT | `/users/change-password` | Change password | ✅ |
| GET | `/users/:id` | Get user by ID | ✅ |

### Courses Routes (`/api/courses`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/courses` | Get all active courses | ❌ |
| GET | `/courses/:id` | Get course details with topics | ❌ |
| GET | `/courses/:id/check-enrollment` | Check enrollment status | ✅ |
| GET | `/courses/user/my-courses` | Get user's enrolled courses | ✅ |
| GET | `/courses/:id/topics` | Get course topics | ❌ |
| GET | `/courses/:courseId/topics/:topicId/lessons` | Get lessons in topic | ❌ |
| GET | `/courses/:courseId/topics/:topicId/lessons/:lessonId` | Get single lesson | ❌ |

### Enrollment Routes (`/api/enrollment`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/enrollment/enroll` | Enroll in course | ✅ |
| GET | `/enrollment/status/:courseId` | Get enrollment status | ✅ |
| GET | `/enrollment/list` | Get all user enrollments | ✅ |
| DELETE | `/enrollment/:enrollmentId` | Unenroll from course | ✅ |

### Payment Routes (`/api/payment`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/payment/initiate` | Initiate payment | ✅ |
| POST | `/payment/verify` | Verify payment | ✅ |
| GET | `/payment/history` | Get payment history | ✅ |
| GET | `/payment/:paymentId` | Get payment details | ✅ |

### Learning Routes (`/api/learning`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/learning/course/:courseId/progress` | Get course progress | ✅ |
| POST | `/learning/lesson/:lessonId/mark-complete` | Mark lesson complete | ✅ |
| GET | `/learning/course/:courseId/completed-lessons` | Get completed lessons | ✅ |
| POST | `/learning/upload-assignment` | Upload assignment | ✅ |
| GET | `/learning/course/:courseId/assignment` | Get assignment | ✅ |

### Quiz Routes (`/api/quiz`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/quiz/course/:courseId` | Get course quizzes | ✅ |
| GET | `/quiz/:quizId` | Get quiz with questions | ✅ |
| POST | `/quiz/:quizId/submit` | Submit quiz attempt | ✅ |
| GET | `/quiz/:quizId/result` | Get quiz result | ✅ |
| GET | `/quiz/:quizId/attempts` | Get all quiz attempts | ✅ |

### Results Routes (`/api/results`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/results/course/:courseId` | Get course completion result | ✅ |
| GET | `/results/quiz/:quizId` | Get quiz result details | ✅ |
| GET | `/results/my-results` | Get all user results | ✅ |
| GET | `/results/certificate/:courseId` | Check certificate eligibility | ✅ |
| POST | `/results/generate-certificate` | Generate certificate | ✅ |
| GET | `/results/certificates` | Get all user certificates | ✅ |

## 🗄️ Database Setup

The database schema needs to be created separately. The tables required are:

### Main Tables

1. **users** - User accounts and authentication
2. **courses** - Course information
3. **course_topics** - Course modules/topics
4. **lessons** - Individual lessons/content
5. **enrollments** - User course enrollments
6. **payments** - Payment transactions
7. **user_progress** - Course progress tracking
8. **lesson_progress** - Individual lesson completion
9. **quizzes** - Quiz/assessment definitions
10. **quiz_questions** - Quiz questions
11. **quiz_results** - User quiz attempts
12. **assignments** - Course assignments
13. **certificates** - Issued certificates

**Note**: Database schema design will be done in the next phase.

## 📁 Project Structure

```
EduLearn-Backend/
├── config/
│   └── database.js           # MySQL connection pool & helpers
├── middleware/
│   ├── auth.js               # JWT token verification
│   ├── errorHandler.js       # Error handling middleware
│   └── requestLogger.js      # Request logging middleware
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── users.js              # User profile routes
│   ├── courses.js            # Course listing routes
│   ├── enrollment.js         # Enrollment management routes
│   ├── payment.js            # Payment processing routes
│   ├── learning.js           # Learning progress routes
│   ├── quiz.js               # Quiz/assessment routes
│   └── results.js            # Results & certificates routes
├── public/                   # Static files (if needed)
├── .env                      # Environment variables
├── .gitignore                # Git ignore file
├── package.json              # Dependencies & scripts
├── server.js                 # Main server entry point
└── README.md                 # This file
```

## 🔐 Security Notes

- JWT tokens expire after 7 days (configurable via JWT_EXPIRE)
- Passwords are hashed using bcryptjs with 10 salt rounds
- CORS is restricted to CORS_ORIGIN (default: localhost:3000)
- Helmet.js adds security headers to all responses
- All inputs are validated using express-validator
- Environment variables should not be committed to version control

## 📝 Example Usage

### Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get User Profile (with token)

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🐛 Debugging

Enable detailed logging by setting LOG_LEVEL in `.env`:

```env
LOG_LEVEL=debug    # Shows all requests
LOG_LEVEL=error    # Shows only errors
LOG_LEVEL=silent   # No logging
```

## 🚨 Troubleshooting

### MySQL Connection Error

- Ensure MySQL server is running
- Check database credentials in `.env`
- Verify database exists: `SHOW DATABASES;`

### CORS Error

- Make sure CORS_ORIGIN in `.env` matches your frontend URL
- Restart the server after changing `.env`

### Port Already in Use

- Change PORT in `.env` to an available port
- Or kill the process using the port

## 🔄 Next Steps

1. **Design Database Schema** - Create SQL scripts for all tables
2. **Insert Sample Data** - Populate courses, quizzes, lessons
3. **Payment Gateway Integration** - Integrate with Razorpay/Stripe
4. **Connect Frontend** - Update frontend API endpoints
5. **Testing** - Add unit and integration tests
6. **Deployment** - Deploy to production server

## 📧 Support

For issues or questions, refer to the project documentation or contact the development team.

---

**Happy Learning! 🎓**
