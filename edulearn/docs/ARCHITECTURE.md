# EduLearn — Architecture & Design Document

## 1. Executive Summary

**EduLearn** is a full-stack, enterprise-grade Learning Management System (LMS) designed for academic institutions, online training organizations, and enterprise learning portals. Built to demonstrate full-stack software engineering excellence for an MCA project, it implements real-time progress calculations, role-based access control, timed examination engines, and interactive multimedia curricula.

---

## 2. System Architecture

EduLearn is architected as a decoupled, multi-tier client-server application adhering to REST architectural constraints and clean domain-driven separation of concerns.

```
+-------------------------------------------------------------------------+
|                              PRESENTATION TIER                           |
|  React 19 + Vite SPA | React Router v7 | Vanilla CSS Custom Properties   |
|  Role-Specific Portals: Student Portal | Faculty Hub | Admin Console     |
+-------------------------------------------------------------------------+
                                    |
                            HTTP/REST (JSON)
                      JWT Bearer Authorization
                                    |
                                    v
+-------------------------------------------------------------------------+
|                              APPLICATION TIER                            |
|                     Java 17/21 LTS + Spring Boot 3.3.4                   |
|                                                                         |
|  +--------------------+  +---------------------+  +------------------+  |
|  | Spring Security 6  |  | RestControllers     |  | Validation Layer |  |
|  | - JwtAuthFilter    |  | - Auth, Course,     |  | - Hibernate      |  |
|  | - BCrypt Hashing   |  |   Lesson, Exam,     |  |   Validator      |  |
|  | - @PreAuthorize    |  |   Progress, Admin   |  |                  |  |
|  +--------------------+  +---------------------+  +------------------+  |
|                                   |                                     |
|  +-------------------------------------------------------------------+  |
|  |                          Service Layer                            |  |
|  |  - Exam Engine (Server Timing & Scoring)                          |  |
|  |  - Progress Calculator (Lesson Completion %)                      |  |
|  |  - Enrollment Manager (Duplicate Guard)                           |  |
|  +-------------------------------------------------------------------+  |
+-------------------------------------------------------------------------+
                                    |
                         Spring Data MongoDB
                                    |
                                    v
+-------------------------------------------------------------------------+
|                                DATA TIER                                |
|                        MongoDB Document Store                            |
|  Collections: users, courses, lessons, enrollments,                     |
|               assignments, submissions, exams, examAttempts, progress   |
+-------------------------------------------------------------------------+
```

---

## 3. Technology Stack Justification

| Layer | Technology | Key Capabilities |
| :--- | :--- | :--- |
| **Frontend Framework** | **React.js 19 (Vite)** | Lightning-fast HMR, declarative component-driven UI, zero bundle bloat. |
| **Client Routing** | **React Router v7** | Client-side routing, protected routes based on authenticated role. |
| **State & HTTP** | **React Context API + Axios** | Centralized JWT token interceptor, global user state without Redux overhead. |
| **Design System** | **Vanilla CSS 3** | Pure CSS custom properties, responsive grid/flexbox, zero third-party CSS lock-in. |
| **Backend Framework** | **Spring Boot 3.3.4 (Java 17/21)** | Enterprise standard, high throughput, robust IoC container, embedded Tomcat. |
| **Security & Auth** | **Spring Security 6 + JJWT** | Stateless session management, BCrypt password hashing, JWT claims verification. |
| **Data Persistence** | **MongoDB Server 9.x + Spring Data** | Flexible document modeling, fast embedded subdocuments, unique compound indexing. |

---

## 4. Key Subsystems & Design Decisions

### 4.1. Role-Based Access Control (RBAC)
- **Three Roles**: `STUDENT`, `FACULTY`, `ADMIN`.
- **Enforcement**: Method-level security via `@PreAuthorize("hasRole('ADMIN')")` and `@PreAuthorize("hasAnyRole('FACULTY', 'ADMIN')")`.
- **Public Registration**: Strictly restricted to `STUDENT` or `FACULTY`. Direct registration as `ADMIN` is rejected at the service boundary.
- **Initial Admin Provisioning**: Bootstrapped deterministically on first application startup via `DataSeeder`.

### 4.2. Online Examination Engine
- **Server-Authoritative Clock**: The exam start timestamp and expiration timestamp (`startedAt` + `durationMinutes * 60s`) are computed strictly on the backend.
- **Answer Concealment**: Correct answers (`correctOptionIndex`) are completely stripped from responses sent to students during active attempts.
- **Automated Server Scoring**: Scores are calculated on the server upon submission or automatic expiration.
- **Post-Submission Review**: Comprehensive question-by-question review with student's choice vs. answer key is unlocked only after evaluation.

### 4.3. Progress Tracking Engine
- **Independent Progress Collection**: Stores completed lesson IDs in a `Set<String>` with unique compound indexing on `(studentId, courseId)`.
- **Dynamic Percentage Computation**: Percentage is calculated via `(completedLessonIds.size() / totalCourseLessons) * 100`, providing truthful progress metrics.

---

## 5. Security Architecture

1. **Stateless JWT Sessions**: No server memory consumed by sessions; tokens validated on every request via `JwtAuthenticationFilter`.
2. **Password Protection**: Passwords salted and hashed with BCrypt (strength 10). Hashes are never returned in DTOs.
3. **CORS Security**: Configured to restrict origins, allowed methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and headers.
4. **Input Validation**: Request bodies validated via `@Valid` and JSR-380 annotations.
