import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseService, assignmentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  BookOpen,
  Users,
  FileText,
  Award,
  PlusCircle,
  Eye,
  CheckCircle,
  Edit,
  ArrowRight
} from 'lucide-react';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFacultyData = async () => {
      setLoading(true);
      try {
        const res = await courseService.getFacultyCourses();
        if (res?.data) {
          setCourses(res.data);
        }
      } catch (err) {
        console.error('Failed to load faculty courses:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFacultyData();
  }, []);

  if (loading) return <LoadingSpinner text="Loading faculty instructor dashboard..." />;

  const totalEnrollments = courses.reduce((acc, c) => acc + (c.enrollmentCount || 0), 0);
  const totalLessons = courses.reduce((acc, c) => acc + (c.lessonCount || 0), 0);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Faculty Control Hub</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Welcome, {user?.name}. Manage your courses, lesson modules, and student evaluations.
          </p>
        </div>
        <Link to="/faculty/courses/create" className="btn btn-primary">
          <PlusCircle size={18} /> Create New Course
        </Link>
      </div>

      {/* Metrics Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '36px'
      }}>
        <StatCard
          icon={BookOpen}
          label="My Courses"
          value={courses.length}
          subtext="Active curricula"
          iconColor="var(--accent-600)"
          iconBg="var(--accent-light)"
        />
        <StatCard
          icon={Users}
          label="Total Students"
          value={totalEnrollments}
          subtext="Enrolled students"
          iconColor="var(--indigo-600)"
          iconBg="var(--indigo-light)"
        />
        <StatCard
          icon={FileText}
          label="Total Lessons"
          value={totalLessons}
          subtext="Published learning items"
          iconColor="var(--success-600)"
          iconBg="var(--success-light)"
        />
        <StatCard
          icon={Award}
          label="Portal Role"
          value="FACULTY"
          subtext="Instructor Privileges"
          iconColor="var(--warning-600)"
          iconBg="var(--warning-light)"
        />
      </div>

      {/* Courses Table / Management Card */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Curriculum Management</h2>
          <Link to="/faculty/courses" style={{ fontSize: '0.85rem', fontWeight: 600 }}>View All Courses</Link>
        </div>

        {courses.length > 0 ? (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Category</th>
                  <th>Lessons</th>
                  <th>Students</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, color: 'var(--primary-900)' }}>
                      {c.title}
                    </td>
                    <td>
                      <span className="badge badge-neutral">{c.category}</span>
                    </td>
                    <td>{c.lessonCount}</td>
                    <td>{c.enrollmentCount}</td>
                    <td>
                      <span className={`badge ${c.published ? 'badge-success' : 'badge-warning'}`}>
                        {c.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Link to={`/faculty/courses/${c.id}/lessons`} className="btn btn-outline btn-sm">
                          Lessons
                        </Link>
                        <Link to={`/faculty/courses/edit/${c.id}`} className="btn btn-outline btn-sm">
                          <Edit size={14} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>You haven't authored any courses yet.</p>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
