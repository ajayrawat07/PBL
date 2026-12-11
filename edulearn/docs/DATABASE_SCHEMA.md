# EduLearn — MongoDB Database Schema Specification

## 1. Overview

EduLearn uses MongoDB as its primary document-oriented database. The data model uses a hybrid approach of document referencing (for collections with unbounded growth) and embedded subdocuments (for closely coupled entities such as examination questions).

- **Database Name**: `edulearn_db`
- **Default Port**: `27017`
- **Driver**: Spring Data MongoDB 4.3.4 (Mongo Java Driver 5.0.1)

---

## 2. Collections & Documents

### 2.1. `users`
Stores user profile information, hashed credentials, and role authorizations.

```json
{
  "_id": "ObjectId",
  "name": "Abhay Jaraut",
  "email": "student@edulearn.com",
  "passwordHash": "$2a$10$e7xX/...",
  "role": "STUDENT",
  "active": true,
  "createdAt": "2026-10-20T07:44:50.172Z",
  "updatedAt": "2026-10-20T07:44:50.172Z"
}
```
**Indexes**:
- Unique index on `email`: `{ email: 1 }` (unique = true)

---

### 2.2. `courses`
Stores published and draft courses created by faculty or administrators.

```json
{
  "_id": "ObjectId",
  "title": "Mastering Full-Stack Web Development",
  "description": "A complete guide to building production-grade web applications...",
  "category": "Computer Science",
  "thumbnailUrl": "https://images.unsplash.com/...",
  "facultyId": "ObjectId",
  "published": true,
  "createdAt": "2026-10-20T07:44:50.172Z",
  "updatedAt": "2026-10-20T07:44:50.172Z"
}
```
**Indexes**:
- Index on `category`: `{ category: 1 }`
- Index on `facultyId`: `{ facultyId: 1 }`
- Index on `published`: `{ published: 1 }`

---

### 2.3. `lessons`
Stores curriculum modules, video embed URLs, reading notes, and presentation slides.

```json
{
  "_id": "ObjectId",
  "courseId": "ObjectId",
  "title": "Introduction to Full-Stack Architecture",
  "description": "Overview of client-server separation...",
  "contentType": "VIDEO",
  "contentUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "order": 1
}
```
**Indexes**:
- Compound index on `courseId` and `order`: `{ courseId: 1, order: 1 }`

---

### 2.4. `enrollments`
Represents a student's active enrollment in a course.

```json
{
  "_id": "ObjectId",
  "studentId": "ObjectId",
  "courseId": "ObjectId",
  "status": "ACTIVE",
  "enrolledAt": "2026-10-20T07:44:50.239Z"
}
```
**Indexes**:
- Compound Unique Index: `{ studentId: 1, courseId: 1 }` (unique = true, prevents duplicate enrollments)

---

### 2.5. `assignments`
Stores graded assignment milestones authored by instructors.

```json
{
  "_id": "ObjectId",
  "courseId": "ObjectId",
  "title": "Milestone 1: REST API Architecture",
  "description": "Design a MongoDB schema and build three REST endpoints...",
  "dueDate": "2026-10-27T07:44:50.206Z",
  "maxMarks": 100,
  "createdAt": "2026-10-20T07:44:50.206Z"
}
```
**Indexes**:
- Index on `courseId`: `{ courseId: 1 }`

---

### 2.6. `submissions`
Tracks student project deliverables, solutions, and instructor grades/feedback.

```json
{
  "_id": "ObjectId",
  "assignmentId": "ObjectId",
  "studentId": "ObjectId",
  "textAnswer": "Implemented Spring Boot RestControllers with custom exception handling...",
  "fileUrl": "https://github.com/student/assignment-1",
  "submittedAt": "2026-10-20T07:46:17.884Z",
  "marks": 95,
  "feedback": "Outstanding schema design and thorough unit tests.",
  "status": "GRADED"
}
```
**Indexes**:
- Compound Unique Index: `{ assignmentId: 1, studentId: 1 }` (unique = true)

---

### 2.7. `exams`
Stores timed multiple-choice assessments with embedded question documents.

```json
{
  "_id": "ObjectId",
  "courseId": "ObjectId",
  "title": "Full-Stack Certification Exam",
  "description": "Assess your knowledge in modern full-stack development...",
  "durationMinutes": 20,
  "totalMarks": 100,
  "published": true,
  "questions": [
    {
      "id": "uuid",
      "questionText": "Which HTTP status code represents a newly created resource?",
      "options": ["200 OK", "201 Created", "204 No Content", "202 Accepted"],
      "correctOptionIndex": 1,
      "marks": 25
    }
  ],
  "createdAt": "2026-10-20T07:44:50.222Z"
}
```
**Indexes**:
- Index on `courseId`: `{ courseId: 1 }`
- Index on `published`: `{ published: 1 }`

---

### 2.8. `examAttempts`
Records individual student assessment sessions, server-computed expiration timestamps, and calculated scores.

```json
{
  "_id": "ObjectId",
  "examId": "ObjectId",
  "studentId": "ObjectId",
  "startedAt": "2026-10-20T07:48:00.000Z",
  "expiresAt": "2026-10-20T08:08:00.000Z",
  "submittedAt": "2026-10-20T07:58:30.000Z",
  "answers": {
    "uuid-question-1": 1,
    "uuid-question-2": 1
  },
  "score": 100,
  "status": "SUBMITTED"
}
```
**Indexes**:
- Index on `studentId`: `{ studentId: 1 }`
- Compound Index on `examId` and `studentId`: `{ examId: 1, studentId: 1 }`

---

### 2.9. `progress`
Maintains real-time course completion percentages and sets of completed lesson IDs.

```json
{
  "_id": "ObjectId",
  "studentId": "ObjectId",
  "courseId": "ObjectId",
  "completedLessonIds": [
    "lesson-id-1",
    "lesson-id-2",
    "lesson-id-3"
  ],
  "completionPercentage": 75.0,
  "updatedAt": "2026-10-20T08:10:45.000Z"
}
```
**Indexes**:
- Compound Unique Index: `{ studentId: 1, courseId: 1 }` (unique = true)
