# Authentication System - Sign Up & Login Flow

## ✅ System Overview

Your backend already has a complete, secure authentication system:

### 1. **Sign Up (Register) - Stores User in Database**
**Endpoint:** `POST /api/auth/register`

**What happens:**
- User provides: name, email, password, phone
- System validates inputs (name required, valid email, password 6+ characters)
- Checks if email already exists in database
- **Hashes password securely using bcrypt** (not stored as plain text)
- Inserts user record into `users` table with hashed password
- Returns JWT token for immediate login

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Database stored:**
- id: 1
- name: "John Doe"
- email: "john@example.com" (UNIQUE - no duplicates)
- password: "$2a$10$..." (hashed with bcrypt, NOT plain text)
- phone: "+1234567890"
- role: "user" (default)
- created_at: current timestamp

---

### 2. **Login - Validates Credentials from Database**
**Endpoint:** `POST /api/auth/login`

**What happens:**
- User provides: email, password
- System queries database for user with that email
- **Compares provided password with stored hashed password** using bcrypt
- If credentials match, generates JWT token
- Returns token and user info

**Request:**
```json
{
  "email": "john@example.com",
  "password": "secure123"
}
```

**Success Response:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response (wrong password):**
```json
{
  "status": "error",
  "message": "Invalid email or password"
}
```

---

## 🔒 Security Features

✅ **Password Hashing:** bcryptjs with 10 salt rounds
✅ **No Plain Text:** Passwords never stored as plain text
✅ **Email Uniqueness:** UNIQUE constraint in database prevents duplicate emails
✅ **Input Validation:** All inputs validated before processing
✅ **JWT Authentication:** Secure token-based sessions
✅ **Password Comparison:** Safe bcrypt compare function (timing-safe)

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  name          VARCHAR(255) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password      VARCHAR(255) NOT NULL,
  phone         VARCHAR(20),
  role          ENUM('user', 'instructor', 'admin') DEFAULT 'user',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ...
);
```

---

## ✅ Testing the System

### Step 1: Start MySQL Server
```bash
# Windows - Start MySQL service or use:
# mysql.server start (if using Homebrew on Mac)
```

### Step 2: Run the server
```bash
npm run dev
```

You should see:
```
✓ Database "edu_learn" is ready
✓ MySQL Database Connected Successfully
✓ Schema applied successfully
```

### Step 3: Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Step 4: Login with those credentials
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Step 5: Verify in database
```bash
mysql -u root edu_learn
SELECT id, name, email, password, created_at FROM users;
```

You'll see the hashed password stored securely.

---

## 🐛 If Login Fails

**Most Common Issue:** MySQL is not running

**Solution:**
1. Make sure MySQL server is running
2. Check `.env` file has correct DB credentials
3. Check MySQL has the `edu_learn` database created
4. Check the `users` table exists

Check backend logs for specific error messages.
