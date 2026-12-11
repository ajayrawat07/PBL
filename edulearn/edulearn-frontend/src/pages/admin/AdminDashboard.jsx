import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/api';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  Users,
  GraduationCap,
  Briefcase,
  BookOpen,
  Award,
  Layers,
  BarChart3,
  CheckCircle2,
  Shield,
  ArrowRight
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      setLoading(true);
      try {
        const res = await adminService.getStats();
        if (res?.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch admin stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  if (loading) return <LoadingSpinner text="Connecting to platform administrative console..." />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-primary">Administrator Superuser</span>
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Platform Administration</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Real-time platform metrics, user access management, and global course oversight.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/admin/users" className="btn btn-outline btn-sm">
            <Users size={16} /> Manage Users
          </Link>
          <Link to="/admin/courses" className="btn btn-primary btn-sm">
            <Layers size={16} /> Course Directory
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '36px'
      }}>
        <StatCard
          icon={Users}
          label="Total Users"
          value={stats?.totalUsers || 0}
          subtext="Registered accounts"
          iconColor="var(--accent-600)"
          iconBg="var(--accent-light)"
        />
        <StatCard
          icon={GraduationCap}
          label="Active Students"
          value={stats?.totalStudents || 0}
          subtext="Enrolled learners"
          iconColor="var(--success-600)"
          iconBg="var(--success-light)"
        />
        <StatCard
          icon={Briefcase}
          label="Faculty Members"
          value={stats?.totalFaculty || 0}
          subtext="Course authors"
          iconColor="var(--indigo-600)"
          iconBg="var(--indigo-light)"
        />
        <StatCard
          icon={BookOpen}
          label="Total Courses"
          value={stats?.totalCourses || 0}
          subtext={`${stats?.publishedCourses || 0} Published`}
          iconColor="var(--warning-600)"
          iconBg="var(--warning-light)"
        />
      </div>

      {/* Secondary Metrics & Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        <div className="card" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
            Academic Assessment Metrics
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Student Enrollments</span>
              <span style={{ fontWeight: 800, color: 'var(--primary-900)' }}>{stats?.totalEnrollments || 0}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Assignment Submissions</span>
              <span style={{ fontWeight: 800, color: 'var(--primary-900)' }}>{stats?.totalSubmissions || 0}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Online Examinations</span>
              <span style={{ fontWeight: 800, color: 'var(--primary-900)' }}>{stats?.totalExams || 0}</span>
            </div>
          </div>
        </div>

        {/* Administration Links */}
        <div className="card" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
            Management Operations
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link
              to="/admin/users"
              className="btn btn-outline"
              style={{ justifyContent: 'space-between', padding: '14px 18px', textAlign: 'left' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Users size={18} color="var(--accent-600)" />
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--primary-900)', fontSize: '0.9rem' }}>User Authorization & Roles</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Activate or deactivate accounts</p>
                </div>
              </div>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/admin/courses"
              className="btn btn-outline"
              style={{ justifyContent: 'space-between', padding: '14px 18px', textAlign: 'left' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Layers size={18} color="var(--indigo-600)" />
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--primary-900)', fontSize: '0.9rem' }}>Platform Course Catalog</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Inspect draft & published curricula</p>
                </div>
              </div>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/admin/stats"
              className="btn btn-outline"
              style={{ justifyContent: 'space-between', padding: '14px 18px', textAlign: 'left' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BarChart3 size={18} color="var(--success-600)" />
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--primary-900)', fontSize: '0.9rem' }}>Analytics & System Insights</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>System health & storage status</p>
                </div>
              </div>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
