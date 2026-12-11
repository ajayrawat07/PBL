# EduLearn — RESTful API Documentation

## Base URL
```text
http://localhost:8088/api
```

## Standard Response Format
All REST responses adhere to a consistent JSON envelope:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-10-20T07:44:50.172Z"
}
```

---

## 1. Authentication Endpoints

### 1.1. Register User
- **Method & Path**: `POST /api/auth/register`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "name": "Alex Mercer",
    "email": "alex@example.com",
    "password": "Password@123",
    "role": "STUDENT"
  }
  ```
  *(Note: `role` must be `STUDENT` or `FACULTY`. Direct registration as `ADMIN` is rejected.)*
- **Response**: `201 Created` with JWT access token and user profile summary.

### 1.2. Login User
- **Method & Path**: `POST /api/auth/login`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "email": "student@edulearn.com",
    "password": "Student@123"
  }
  ```
- **Response**: `200 OK` with JWT token and user details.

### 1.3. Current User Session
- **Method & Path**: `GET /api/auth/me`
- **Access**: Authenticated (`Authorization: Bearer <token>`)
- **Response**: `200 OK` with user profile.

### 1.4. Logout
- **Method & Path**: `POST /api/auth/logout`
- **Access**: Authenticated
- **Response**: `200 OK`.

---

## 2. Course Endpoints

### 2.1. Get Published Courses (Catalog)
- **Method & Path**: `GET /api/courses`
- **Access**: Public
- **Query Parameters**:
  - `category` (optional, string)
  - `search` (optional, title keyword string)
- **Response**: `200 OK` with array of CourseResponse items.

### 2.2. Get Course by ID
- **Method & Path**: `GET /api/courses/{id}`
- **Access**: Public
- **Response**: `200 OK` with course metadata, lesson count, and enrollment count.

### 2.3. Create Course
- **Method & Path**: `POST /api/courses`
- **Access**: `FACULTY` or `ADMIN`
- **Request Body**:
  ```json
  {
    "title": "Machine Learning Fundamentals",
    "description": "Comprehensive introduction to ML algorithms...",
    "category": "Computer Science",
    "thumbnailUrl": "https://images.unsplash.com/...",
    "published": true
  }
  ```
- **Response**: `201 Created`.

### 2.4. Update Course
- **Method & Path**: `PUT /api/courses/{id}`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

### 2.5. Delete Course
- **Method & Path**: `DELETE /api/courses/{id}`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

### 2.6. Toggle Publish Status
- **Method & Path**: `PATCH /api/courses/{id}/publish`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

### 2.7. Get Faculty's Courses
- **Method & Path**: `GET /api/courses/faculty/my`
- **Access**: `FACULTY` or `ADMIN`
- **Response**: `200 OK`.

---

## 3. Lesson Endpoints

### 3.1. Get Lessons by Course
- **Method & Path**: `GET /api/courses/{courseId}/lessons`
- **Access**: Public or Authenticated (if student, returns `completed` status)
- **Response**: `200 OK` with ordered list of lessons.

### 3.2. Add Lesson
- **Method & Path**: `POST /api/courses/{courseId}/lessons`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Request Body**:
  ```json
  {
    "title": "Spring Data MongoDB Indexing",
    "description": "Detailed guide to unique and compound indexes.",
    "contentType": "VIDEO",
    "contentUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "order": 1
  }
  ```
- **Response**: `201 Created`.

### 3.3. Update Lesson
- **Method & Path**: `PUT /api/lessons/{id}`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

### 3.4. Delete Lesson
- **Method & Path**: `DELETE /api/lessons/{id}`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

---

## 4. Enrollment & Progress Endpoints

### 4.1. Enroll in Course
- **Method & Path**: `POST /api/courses/{id}/enroll`
- **Access**: `STUDENT`
- **Response**: `201 Created` with enrollment data and initialized 0% progress.

### 4.2. My Enrollments
- **Method & Path**: `GET /api/enrollments/my`
- **Access**: `STUDENT`
- **Response**: `200 OK` with enrolled courses and current progress percentage.

### 4.3. Mark Lesson as Complete
- **Method & Path**: `POST /api/progress/{courseId}/lessons/{lessonId}/complete`
- **Access**: `STUDENT`
- **Response**: `200 OK` with updated `completionPercentage` and completed lesson set.

### 4.4. Get My Learning Progress
- **Method & Path**: `GET /api/progress/my`
- **Access**: `STUDENT`
- **Response**: `200 OK` with course-by-course completion rates.

---

## 5. Assignment & Submission Endpoints

### 5.1. Get Course Assignments
- **Method & Path**: `GET /api/courses/{courseId}/assignments`
- **Access**: Authenticated
- **Response**: `200 OK` with assignments list.

### 5.2. Create Assignment
- **Method & Path**: `POST /api/courses/{courseId}/assignments`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Request Body**:
  ```json
  {
    "title": "Milestone 1: Database Architecture",
    "description": "Create MongoDB documents and compound indexes.",
    "dueDate": "2026-10-30T18:00:00Z",
    "maxMarks": 100
  }
  ```
- **Response**: `201 Created`.

### 5.3. Submit Assignment
- **Method & Path**: `POST /api/assignments/{id}/submissions`
- **Access**: Enrolled `STUDENT`
- **Request Body**:
  ```json
  {
    "textAnswer": "Here is the GitHub repository and architecture explanation...",
    "fileUrl": "https://github.com/student/my-project"
  }
  ```
- **Response**: `201 Created`.

### 5.4. Get Submissions for Assignment
- **Method & Path**: `GET /api/assignments/{id}/submissions`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Response**: `200 OK`.

### 5.5. Grade Submission
- **Method & Path**: `PATCH /api/submissions/{id}/grade`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Request Body**:
  ```json
  {
    "marks": 95,
    "feedback": "Great implementation! Excellent unit test coverage."
  }
  ```
- **Response**: `200 OK`.

---

## 6. Examination Engine Endpoints

### 6.1. Get Course Examinations
- **Method & Path**: `GET /api/courses/{courseId}/exams`
- **Access**: Authenticated
- **Response**: `200 OK`. (Student responses omit answer keys).

### 6.2. Create Examination
- **Method & Path**: `POST /api/courses/{courseId}/exams`
- **Access**: Course Owner (`FACULTY`) or `ADMIN`
- **Request Body**:
  ```json
  {
    "title": "Midterm MCQ Examination",
    "description": "Timed evaluation on Spring Boot and React.",
    "durationMinutes": 30,
    "totalMarks": 100,
    "published": true,
    "questions": [
      {
        "questionText": "What does BCrypt provide?",
        "options": ["Compression", "Password hashing", "Encryption", "Routing"],
        "correctOptionIndex": 1,
        "marks": 25
      }
    ]
  }
  ```
- **Response**: `201 Created`.

### 6.3. Start Exam Attempt
- **Method & Path**: `POST /api/exams/{id}/attempts`
- **Access**: Enrolled `STUDENT`
- **Response**: `201 Created` with attempt ID, `startedAt`, server `expiresAt`, `timeRemainingSeconds`, and question list without answers.

### 6.4. Get Attempt Details
- **Method & Path**: `GET /api/attempts/{id}`
- **Access**: Attempt Owner (`STUDENT`), Course Faculty, or `ADMIN`
- **Response**: `200 OK`.

### 6.5. Submit Exam Attempt
- **Method & Path**: `POST /api/attempts/{id}/submit`
- **Access**: Attempt Owner (`STUDENT`)
- **Request Body**:
  ```json
  {
    "answers": {
      "question-uuid-1": 1,
      "question-uuid-2": 0
    }
  }
  ```
- **Response**: `200 OK` with server-calculated score and full question review.

### 6.6. My Exam Results History
- **Method & Path**: `GET /api/results/my`
- **Access**: `STUDENT`
- **Response**: `200 OK`.

---

## 7. Administrative Endpoints

### 7.1. Get All Users
- **Method & Path**: `GET /api/admin/users`
- **Access**: `ADMIN`
- **Response**: `200 OK`.

### 7.2. Update User Account Status
- **Method & Path**: `PATCH /api/admin/users/{id}/status`
- **Access**: `ADMIN`
- **Request Body**:
  ```json
  {
    "active": false
  }
  ```
- **Response**: `200 OK`.

### 7.3. Update User Role
- **Method & Path**: `PATCH /api/admin/users/{id}/role`
- **Access**: `ADMIN`
- **Request Body**:
  ```json
  {
    "role": "FACULTY"
  }
  ```
- **Response**: `200 OK`.

### 7.4. Platform Statistics
- **Method & Path**: `GET /api/admin/stats`
- **Access**: `ADMIN`
- **Response**: `200 OK` with metrics on users, students, faculty, courses, enrollments, submissions, and exams.

### 7.5. System Health Check
- **Method & Path**: `GET /api/health`
- **Access**: Public
- **Response**: `200 OK` with backend service status, version, and MongoDB connection state.
