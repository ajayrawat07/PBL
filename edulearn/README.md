# EduLearn — Full-Stack Learning Management System

EduLearn is a modern, enterprise-grade Learning Management System (LMS) built from scratch for an MCA academic project. It provides complete role-based workflows for **Students**, **Faculty**, and **Administrators** with real database-backed progress tracking, timed examinations, assignment evaluations, and interactive multimedia curricula.

---

## 1. Technology Stack

### Frontend
- **Framework**: React 19 with Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios (centralized interceptors for JWT Bearer authentication)
- **State Management**: React Context API (`AuthContext`)
- **Icons**: Lucide React
- **Styling**: Vanilla CSS3 design system with CSS custom properties (responsive, sleek light-mode aesthetics, custom card elevation, rounded layouts)

### Backend
- **Language & Runtime**: Java 17 / 21 LTS
- **Framework**: Spring Boot 3.3.4
- **Security**: Spring Security 6 with stateless JWT Bearer filters & BCrypt hashing
- **Database Access**: Spring Data MongoDB 4.3.4
- **Validation**: Spring Boot Starter Validation (Hibernate Validator / JSR-380)
- **Build Tool**: Apache Maven (with `mvnw.cmd` wrapper)
- **Testing**: JUnit 5 & Mockito

### Database
- **Engine**: MongoDB Server (Local or MongoDB Atlas)
- **Database Name**: `edulearn_db`
- **Default Port**: `27017`

---

## 2. Project Directory Structure

```text
edulearn/
├── edulearn-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/       # Reusable Navbar, Sidebar, Footer, Card, Modal, StatCard, etc.
│   │   ├── layouts/          # PublicLayout and DashboardLayout
│   │   ├── pages/
│   │   │   ├── public/       # Landing, Catalog, Details, Login, Register, About, Contact
│   │   │   ├── student/      # Dashboard, Classroom, Exams, Assignments, Progress, Profile
│   │   │   ├── faculty/      # Dashboard, Course CRUD, Lessons, Assignments, Exams
│   │   │   └── admin/        # Dashboard, Users Management, Courses, Platform Telemetry
│   │   ├── services/         # Central Axios client and typed API service modules
│   │   ├── context/          # AuthContext for session management
│   │   ├── App.jsx           # Master route configuration with RBAC
│   │   ├── index.css         # Custom design system tokens and responsive styles
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── edulearn-backend/
│   ├── src/main/java/com/edulearn/
│   │   ├── EduLearnApplication.java
│   │   ├── config/           # CORS, MongoDB, and initial DataSeeder
│   │   ├── security/         # JWT Utils, Filter, UserDetailsService, SecurityConfig
│   │   ├── auth/             # Login, Register, Current User controllers and DTOs
│   │   ├── user/             # User Document, Role Enum, and Repository
│   │   ├── course/           # Course entity, service, controller, and DTOs
│   │   ├── lesson/           # Lesson entity, order management, and endpoints
│   │   ├── enrollment/       # Student enrollments with duplicate guards
│   │   ├── assignment/       # Assignment and Submission lifecycle with grading
│   │   ├── exam/             # Examination engine, timers, attempts, and scoring
│   │   ├── progress/         # Dynamic percentage calculation from completed lessons
│   │   ├── admin/            # Administrative stats and user status controls
│   │   ├── common/           # Standard ApiResponse envelope and HealthController
│   │   └── exception/        # GlobalExceptionHandler and custom exceptions
│   ├── src/main/resources/
│   │   └── application.yml   # MongoDB URI, JWT secret, and port configuration
│   ├── src/test/java/        # JUnit 5 automated test suite
│   ├── mvnw.cmd              # Maven wrapper
│   └── pom.xml
├── docs/
│   ├── ARCHITECTURE.md       # High-level architecture and tier breakdown
│   ├── DATABASE_SCHEMA.md    # MongoDB collections, indexes, and document structures
│   └── API_DOCUMENTATION.md  # Detailed REST endpoint contract and payload formats
├── .gitignore
└── README.md
```

---

## 3. Demo Credentials for Evaluation

The application includes an automated `DataSeeder` that seeds default test users and sample courses with lessons, assignments, and exams on initial launch:

| Role | Email | Password | Pre-seeded Data |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@edulearn.com` | `Admin@123` | Platform analytics, user activation controls, all courses |
| **Faculty** | `faculty@edulearn.com` | `Faculty@123` | 2 authored courses, lessons, assignment, and exam |
| **Student** | `student@edulearn.com` | `Student@123` | Enrolled in Course 1 with active learning progress |

> **Tip for Evaluators**: On the Login screen, click the **"Student"**, **"Faculty"**, or **"Admin"** quick-fill buttons to sign in with one click without manually typing credentials!

---

## 4. Setup & Execution Instructions

### Prerequisites
1. **Java Development Kit (JDK 17 or 21 LTS)** installed and configured on `PATH`.
2. **Node.js (v18+)** and `npm` installed.
3. **MongoDB Server (v6.0+)** running locally on port `27017` (or provide a remote MongoDB Atlas URI).

### Step 1: Start MongoDB
Ensure your MongoDB service is running:
```powershell
# Windows PowerShell
Start-Service -Name MongoDB
```

### Step 2: Run the Backend
Navigate to `edulearn/edulearn-backend`:
```powershell
cd edulearn/edulearn-backend

# Set a per-session JWT secret, then run the backend on port 8089
$env:JWT_SECRET = ([guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N'))
.\mvnw.cmd spring-boot:run
```
Verify the backend is healthy:
- Open your browser or run: `GET http://localhost:8089/api/health`
- Expected output:
  ```json
  {
    "success": true,
    "message": "System healthy",
    "data": {
      "status": "UP",
      "database": "CONNECTED",
      "databaseName": "edulearn_db"
    }
  }
  ```

### Step 3: Run the Frontend
In a separate terminal, navigate to `edulearn/edulearn-frontend`:
```powershell
cd edulearn/edulearn-frontend

# Install dependencies (if not already installed)
npm install

# Start Vite development server
npm run dev
```
Open your browser at `http://localhost:5173/`.

---

## 5. Key Functional Modules

### 1. Authentication & Role-Based Access Control
- Public registration allows choosing between **Student** and **Faculty**.
- Direct registration as **Admin** is blocked; administrative privileges are securely managed through superuser provisioning or admin role assignment.
- Passwords are encrypted with BCrypt (10 rounds).
- Stateless JWT authentication headers (`Authorization: Bearer <token>`).

### 2. Course Syllabus & Immersive Classroom
- Instructors publish video lectures, markdown articles, and slide documentation.
- Students view the media in a dedicated, distraction-free classroom player.
- Clicking **"Mark as Complete"** updates progress on the backend and increments the course percentage in real time.

### 3. Assignment Lifecycle & Grading
- Faculty publish assignment milestones with deadlines and maximum marks.
- Students submit written answers or repository links before deadlines.
- Faculty review submissions in a dedicated grading interface, enter numerical marks and feedback, which immediately appear in the student's portal.

### 4. Online Examination Engine
- Multiple-choice questions with dynamic option builders.
- Configurable examination duration.
- **Server-Authoritative Clock**: Starts timestamps on backend and validates against expiration timestamps.
- **Answer Concealment**: Answer keys are never transmitted to students before submission.
- **Automatic Scoring**: Computed on the server immediately upon submission.
- Detailed score report with per-question breakdown and correct answer explanation.

### 5. Administrative Console
- Live platform statistics directly queried from MongoDB.
- User management table with instant account activation/deactivation and role elevation.
- Global course catalog oversight with instant publication toggling.

---

## 6. Running Automated Tests

Run the backend JUnit 5 test suite:
```powershell
cd edulearn/edulearn-backend
.\mvnw.cmd test
```

Build the production frontend bundle:
```powershell
cd edulearn/edulearn-frontend
npm run build
```
