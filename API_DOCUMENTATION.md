# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Response Format

All responses follow a consistent JSON format:

### Success Response (2xx)

```json
{
  "status": "success",
  "message": "Operation successful",
  "data": { /* response data */ },
  "timestamp": "2024-04-29T10:30:00.000Z"
}
```

### Error Response (4xx, 5xx)

```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Error message",
  "errors": [ /* validation errors if applicable */ ],
  "timestamp": "2024-04-29T10:30:00.000Z"
}
```

## Authentication

Include JWT token in the Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🔐 Authentication Endpoints

### Register User

**Request:**
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+919876543210"
}
```

**Response (201):**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `400` - Validation failed (invalid email, short password, etc.)
- `409` - Email already registered

---

### Login User

**Request:**
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `401` - Invalid email or password

---

### Get Current User Profile

**Request:**
```http
GET /auth/me
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+919876543210",
    "role": "user",
    "created_at": "2024-04-29T10:00:00.000Z"
  }
}
```

---

### Verify Token

**Request:**
```http
POST /auth/verify-token
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Token is valid",
  "data": {
    "userId": 1,
    "user": {
      "userId": 1,
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

---

## 👤 User Profile Endpoints

### Update Profile

**Request:**
```http
PUT /users/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "+919876543210",
  "bio": "I love learning new things"
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+919876543210",
    "bio": "I love learning new things"
  }
}
```

---

### Change Password

**Request:**
```http
PUT /users/change-password
Authorization: Bearer {token}
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456"
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Password changed successfully"
}
```

**Errors:**
- `401` - Current password is incorrect
- `400` - New password too short

---

## 📚 Course Endpoints

### Get All Courses

**Request:**
```http
GET /courses
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "Python Basics",
      "description": "Learn Python programming from scratch",
      "category": "Programming",
      "instructor": "John Smith",
      "price": 999,
      "duration": "4 weeks",
      "lessons": 20,
      "image_url": "https://...",
      "badge": "beginner"
    }
  ],
  "total": 5
}
```

---

### Get Course Details

**Request:**
```http
GET /courses/1
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Python Basics",
    "description": "Learn Python programming from scratch",
    "topics": [
      {
        "id": 1,
        "title": "Introduction to Python",
        "description": "Get started with Python",
        "lessons": [
          {
            "id": 1,
            "title": "What is Python?",
            "description": "Overview of Python",
            "video_url": "https://..."
          }
        ]
      }
    ]
  }
}
```

---

### Get User's Courses

**Request:**
```http
GET /courses/user/my-courses
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "Python Basics",
      "enrollment_status": "active",
      "payment_status": "completed",
      "progress": 45
    }
  ],
  "total": 1
}
```

---

## 📝 Enrollment Endpoints

### Enroll in Course

**Request:**
```http
POST /enrollment/enroll
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1
}
```

**Response (201):**
```json
{
  "status": "success",
  "message": "Enrollment initiated. Please proceed with payment.",
  "data": {
    "enrollmentId": 5,
    "courseId": 1,
    "userId": 1,
    "status": "pending",
    "paymentStatus": "pending"
  }
}
```

---

### Check Enrollment Status

**Request:**
```http
GET /enrollment/status/1
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "enrolled": true,
    "enrollment": {
      "id": 5,
      "status": "active",
      "payment_status": "completed",
      "enrolled_at": "2024-04-29T10:00:00.000Z"
    }
  }
}
```

---

## 💳 Payment Endpoints (PayPal Sandbox)

### Initiate Payment (Create PayPal Order)

Creates a PayPal order and initializes a payment record in the database.

**Request:**
```http
POST /api/payment/initiate
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1
}
```

**Response (201):**
```json
{
  "status": "success",
  "message": "PayPal order created",
  "data": {
    "paymentId": 10,
    "enrollmentId": 5,
    "courseId": 1,
    "paypalOrderId": "5O190127TN364715T",
    "totalAmountUSD": "70.24",
    "baseAmountINR": 5900,
    "gstINR": 900,
    "totalAmountINR": 5900,
    "clientId": "Ab9lF9VcgF_rYgkABNqcfVyjIBwx_D5FwglpL7uyW3W3oz2RBNdGFmkZCryBbbEz4hp_5NcLbx4VZ7rv"
  }
}
```

**Errors:**
- `400` - Enrollment not found or already paid
- `500` - Failed to create PayPal order

---

### Verify Payment (Capture PayPal Order)

Captures the PayPal order and marks the course enrollment as paid.

**Request:**
```http
POST /api/payment/verify
Authorization: Bearer {token}
Content-Type: application/json

{
  "paymentId": 10,
  "paypalOrderId": "5O190127TN364715T"
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Payment verified successfully. Course access granted.",
  "data": {
    "paymentId": 10,
    "transactionId": "45M85436LH8274321",
    "paypalOrderId": "5O190127TN364715T",
    "paymentStatus": "completed",
    "payerEmail": "buyer@sandbox.paypal.com",
    "amount": "70.24",
    "currency": "USD"
  }
}
```

**Errors:**
- `400` - Payment capture failed or already processed
- `403` - Payment does not belong to user

---

### Get Payment History

**Request:**
```http
GET /api/payment/history
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": 10,
      "course_id": 1,
      "title": "Python Basics",
      "amount": "70.24",
      "gst": "12.64",
      "total_amount": "82.88",
      "currency": "USD",
      "payment_method": "paypal",
      "status": "success",
      "transaction_id": "45M85436LH8274321",
      "gateway": "paypal",
      "gateway_order_id": "5O190127TN364715T",
      "gateway_payment_id": "45M85436LH8274321",
      "created_at": "2024-04-29T10:00:00.000Z"
    }
  ],
  "total": 1
}
```

---

### Get Payment Details

**Request:**
```http
GET /api/payment/{paymentId}
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": 10,
    "enrollment_id": 5,
    "user_id": 1,
    "course_id": 1,
    "amount": "70.24",
    "gst": "12.64",
    "total_amount": "82.88",
    "currency": "USD",
    "payment_method": "paypal",
    "status": "success",
    "transaction_id": "45M85436LH8274321",
    "gateway": "paypal",
    "gateway_order_id": "5O190127TN364715T",
    "verified_at": "2024-04-29T10:05:00.000Z",
    "created_at": "2024-04-29T10:00:00.000Z"
  }
}
```

---

## 📖 Learning Endpoints

### Get Course Progress

**Request:**
```http
GET /learning/course/1/progress
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "user_id": 1,
    "course_id": 1,
    "progress": 45,
    "completed": false,
    "created_at": "2024-04-29T10:00:00.000Z"
  }
}
```

---

### Mark Lesson Complete

**Request:**
```http
POST /learning/lesson/1/mark-complete
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Lesson marked as complete",
  "data": {
    "lessonId": 1,
    "completed": true,
    "courseProgress": 50
  }
}
```

---

### Upload Assignment

**Request:**
```http
POST /learning/upload-assignment
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1,
  "fileUrl": "https://storage.example.com/files/assignment.pdf",
  "fileName": "assignment.pdf"
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Assignment submitted successfully",
  "data": {
    "assignmentId": 3,
    "courseId": 1,
    "fileName": "assignment.pdf"
  }
}
```

---

## 🎯 Quiz Endpoints

### Get Course Quizzes

**Request:**
```http
GET /quiz/course/1
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "Python Basics Quiz",
      "description": "Test your knowledge",
      "total_questions": 10,
      "time_limit": 30,
      "passing_score": 70
    }
  ],
  "total": 1
}
```

---

### Get Quiz with Questions

**Request:**
```http
GET /quiz/1
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Python Basics Quiz",
    "total_questions": 2,
    "time_limit": 30,
    "passing_score": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is Python?",
        "type": "multiple_choice",
        "options": ["A language", "A snake", "Both", "None"],
        "order": 1
      },
      {
        "id": 2,
        "question": "True or False: Python is case-sensitive",
        "type": "true_false",
        "options": ["True", "False"],
        "order": 2
      }
    ]
  }
}
```

---

### Submit Quiz

**Request:**
```http
POST /quiz/1/submit
Authorization: Bearer {token}
Content-Type: application/json

{
  "answers": [
    {"questionId": 1, "answer": "Both"},
    {"questionId": 2, "answer": "True"}
  ],
  "timeSpent": 15,
  "tabSwitchCount": 0
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Quiz passed! Congratulations!",
  "data": {
    "resultId": 5,
    "score": 100,
    "correctAnswers": 2,
    "totalQuestions": 2,
    "passed": true,
    "passingScore": 70
  }
}
```

---

## 🏆 Results & Certificate Endpoints

### Get Course Result

**Request:**
```http
GET /results/course/1
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "courseId": 1,
    "courseProgress": 100,
    "courseCompleted": true,
    "completedAt": "2024-04-29T12:00:00.000Z",
    "quizzes": [
      {
        "score": 85,
        "passed": true,
        "submitted_at": "2024-04-29T11:50:00.000Z"
      }
    ]
  }
}
```

---

### Check Certificate Eligibility

**Request:**
```http
GET /results/certificate/1
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "eligible": true,
    "certificate": null,
    "message": "Eligible for certificate"
  }
}
```

---

### Generate Certificate

**Request:**
```http
POST /results/generate-certificate
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1
}
```

**Response (201):**
```json
{
  "status": "success",
  "message": "Certificate generated successfully",
  "data": {
    "certificateId": 1,
    "certificateNumber": "CERT-1619784000000-ABC123DEF",
    "courseId": 1,
    "issuedAt": "2024-04-29T12:05:00.000Z"
  }
}
```

---

### Get All Certificates

**Request:**
```http
GET /results/certificates
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "certificate_number": "CERT-1619784000000-ABC123DEF",
      "issued_at": "2024-04-29T12:05:00.000Z",
      "title": "Python Basics"
    }
  ],
  "total": 1
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid/missing token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error |

---

## Error Examples

### Validation Error
```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### Authentication Error
```json
{
  "status": "error",
  "statusCode": 401,
  "message": "Invalid or expired token",
  "code": "INVALID_TOKEN"
}
```

### Not Found
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Course not found"
}
```

---

**Last Updated**: April 29, 2024
