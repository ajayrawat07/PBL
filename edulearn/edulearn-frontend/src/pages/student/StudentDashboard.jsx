import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService, progressService, assignmentService, examService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import CourseCard from '../../components/CourseCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import {
  BookOpen,
  TrendingUp,
  FileText,
  Award,
  PlayCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [progressList, setProgressList] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [enrRes, progRes, subRes, resRes] = await Promise.all([
          enrollmentService.getMy().catch(() => ({ data: [] })),
          progressService.getMyProgress().catch(() => ({ data: [] })),
          assignmentService.getMySubmissions().catch(() => ({ data: [] })),
          examService.getMyResults().catch(() => ({ data: [] })),
        ]);

        if (enrRes?.data) setEnrollments(enrRes.data);
        if (progRes?.data) setProgressList(progRes.data);
        if (subRes?.data) setSubmissions(subRes.data);
        if (resRes?.data) setResults(resRes.data);
      } catch (err) {
        console.error('Failed to load student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner text="Loading your student learning dashboard..." />;

  // Calculate real average progress
  const avgProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((acc, curr) => acc + (curr.progressPercentage || 0), 0) / enrollments.length)
    : 0;

  return (
    <div>
      {/* Welcome Greeting */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-900)', marginBottom: '6px' }}>
          Welcome back, {user?.name}! 👋
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Here is your learning summary and real-time academic progress.
        </p>
      </div>

      {/* Metric Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '36px'
      }}>
        <StatCard
          icon={BookOpen}
          label="Enrolled Courses"
          value={enrollments.length}
          subtext="Active curricula"
          iconColor="var(--accent-600)"
          iconBg="var(--accent-light)"
        />
        <StatCard
          icon={TrendingUp}
          label="Average Progress"
          value={`${avgProgress}%`}
          subtext="Across all courses"
          iconColor="var(--success-600)"
          iconBg="var(--success-light)"
        />
        <StatCard
          icon={FileText}
          label="Submissions"
          value={submissions.length}
          subtext="Assignments submitted"
          iconColor="var(--warning-600)"
          iconBg="var(--warning-light)"
        />
        <StatCard
          icon={Award}
          label="Exams Completed"
          value={results.filter(r => r.status !== 'IN_PROGRESS').length}
          subtext="Evaluated assessments"
          iconColor="var(--indigo-600)"
          iconBg="var(--indigo-light)"
        />
      </div>

      {/* Enrolled Courses Section */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>In-Progress Courses</h2>
          <Link to="/courses" className="btn btn-outline btn-sm">
            Browse More Courses <ArrowRight size={14} />
          </Link>
        </div>

        {enrollments.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}>
            {enrollments.map((enr) => (
              <CourseCard
                key={enr.id}
                course={{ ...enr.course, enrolled: true }}
                progress={enr.progressPercentage}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="You haven't enrolled in any courses yet"
            description="Explore our course catalog to start learning full-stack development, algorithms, and cloud technologies."
            actionLabel="Discover Courses"
            onAction={() => window.location.href = '/courses'}
          />
        )}
      </div>

      {/* Recent Exam Results */}
      {results.length > 0 && (
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Recent Examination Records</h3>
            <Link to="/student/exams" style={{ fontSize: '0.85rem', fontWeight: 600 }}>View All Exams</Link>
          </div>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Exam Title</th>
                  <th>Status</th>
                  <th>Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {results.slice(0, 4).map((att) => (
                  <tr key={att.id}>
                    <td style={{ fontWeight: 600 }}>{att.examTitle}</td>
                    <td>
                      <span className={`badge ${att.status === 'SUBMITTED' ? 'badge-success' : 'badge-warning'}`}>
                        {att.status}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--accent-600)' }}>
                      {att.score} / {att.totalMarks}
                    </td>
                    <td>
                      <Link to={`/student/exams/result/${att.id}`} className="btn btn-outline btn-sm">
                        View Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
