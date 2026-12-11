import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import CourseCatalogPage from './pages/public/CourseCatalogPage';
import CourseDetailsPage from './pages/public/CourseDetailsPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentCoursesPage from './pages/student/StudentCoursesPage';
import CourseClassroomPage from './pages/student/CourseClassroomPage';
import StudentAssignmentsPage from './pages/student/StudentAssignmentsPage';
import AssignmentSubmissionPage from './pages/student/AssignmentSubmissionPage';
import StudentExamsPage from './pages/student/StudentExamsPage';
import StudentCertificatesPage from './pages/student/StudentCertificatesPage';
import ExamTakerPage from './pages/student/ExamTakerPage';
import ExamResultsPage from './pages/student/ExamResultsPage';
import StudentProgressPage from './pages/student/StudentProgressPage';
import StudentProfilePage from './pages/student/StudentProfilePage';

// Faculty Pages
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyCoursesPage from './pages/faculty/FacultyCoursesPage';
import CreateEditCoursePage from './pages/faculty/CreateEditCoursePage';
import ManageLessonsPage from './pages/faculty/ManageLessonsPage';
import FacultyAssignmentsPage from './pages/faculty/FacultyAssignmentsPage';
import GradeSubmissionsPage from './pages/faculty/GradeSubmissionsPage';
import FacultyExamsPage from './pages/faculty/FacultyExamsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminStatsPage from './pages/admin/AdminStatsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes with standard Navbar & Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/courses" element={<CourseCatalogPage />} />
            <Route path="/courses/:id" element={<CourseDetailsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Dedicated Immersive Classroom Viewer (No sidebar distraction) */}
          <Route
            path="/student/classroom/:courseId"
            element={
              <ProtectedRoute allowedRoles={['STUDENT', 'FACULTY', 'ADMIN']}>
                <CourseClassroomPage />
              </ProtectedRoute>
            }
          />

          {/* Dedicated Timed Exam Taker & Results */}
          <Route
            path="/student/exams/take/:examId"
            element={
              <ProtectedRoute allowedRoles={['STUDENT']}>
                <ExamTakerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/exams/result/:attemptId"
            element={
              <ProtectedRoute allowedRoles={['STUDENT', 'FACULTY', 'ADMIN']}>
                <ExamResultsPage />
              </ProtectedRoute>
            }
          />

          {/* Student Dashboard & Portal */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={['STUDENT']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StudentDashboard />} />
            <Route path="courses" element={<StudentCoursesPage />} />
            <Route path="assignments" element={<StudentAssignmentsPage />} />
            <Route path="assignments/:id" element={<AssignmentSubmissionPage />} />
            <Route path="exams" element={<StudentExamsPage />} />
            <Route path="certificates" element={<StudentCertificatesPage />} />
            <Route path="progress" element={<StudentProgressPage />} />
            <Route path="profile" element={<StudentProfilePage />} />
          </Route>

          {/* Faculty Dashboard & Portal */}
          <Route
            path="/faculty"
            element={
              <ProtectedRoute allowedRoles={['FACULTY', 'ADMIN']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<FacultyDashboard />} />
            <Route path="courses" element={<FacultyCoursesPage />} />
            <Route path="courses/create" element={<CreateEditCoursePage />} />
            <Route path="courses/edit/:id" element={<CreateEditCoursePage />} />
            <Route path="courses/:courseId/lessons" element={<ManageLessonsPage />} />
            <Route path="assignments" element={<FacultyAssignmentsPage />} />
            <Route path="assignments/:assignmentId/submissions" element={<GradeSubmissionsPage />} />
            <Route path="exams" element={<FacultyExamsPage />} />
          </Route>

          {/* Admin Dashboard & Portal */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="courses" element={<AdminCoursesPage />} />
            <Route path="stats" element={<AdminStatsPage />} />
          </Route>

          {/* Fallback Catch-All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
