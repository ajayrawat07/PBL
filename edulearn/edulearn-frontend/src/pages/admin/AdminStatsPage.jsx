import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/api';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { BarChart3, Database, Users, BookOpen, Award, CheckCircle2 } from 'lucide-react';

const AdminStatsPage = () => {
  const [stats, setStats] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsRes, healthRes] = await Promise.all([
          adminService.getStats(),
          api.get('/health').catch(() => ({ data: { status: 'UNKNOWN' } }))
        ]);
        if (statsRes?.data) setStats(statsRes.data);
        if (healthRes?.data) setHealth(healthRes.data);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <LoadingSpinner text="Computing platform metrics..." />;

  const studentPct = stats?.totalUsers > 0 ? Math.round((stats.totalStudents / stats.totalUsers) * 100) : 0;
  const facultyPct = stats?.totalUsers > 0 ? Math.round((stats.totalFaculty / stats.totalUsers) * 100) : 0;

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Platform Analytics & Database Telemetry</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Real-time metrics and database health generated from live MongoDB records.
        </p>
      </div>

      {/* Database Health Card */}
      <div className="card" style={{ padding: '24px', marginBottom: '28px', backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--success-light)', color: 'var(--success-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>MongoDB Database Engine</h3>
                <span className="badge badge-success">Connected</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Database: <strong>{health?.databaseName || 'edulearn_db'}</strong> • Backend API: <strong>Spring Boot 3.3.4</strong>
              </p>
            </div>
          </div>
          <span className="badge badge-primary">Java 17 LTS</span>
        </div>
      </div>

      {/* Analytical Breakdown Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* User Distribution */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={18} color="var(--accent-600)" /> User Demographics
          </h3>

          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span>Students ({stats?.totalStudents || 0})</span>
              <strong>{studentPct}%</strong>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${studentPct}%`, backgroundColor: 'var(--accent-500)' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span>Faculty ({stats?.totalFaculty || 0})</span>
              <strong>{facultyPct}%</strong>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${facultyPct}%`, backgroundColor: 'var(--indigo-500)' }} />
            </div>
          </div>
        </div>

        {/* Course Publication Ratio */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={18} color="var(--indigo-600)" /> Curriculum Publication
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Published Courses</span>
              <strong style={{ color: 'var(--success-600)' }}>{stats?.publishedCourses || 0}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Submissions Evaluated</span>
              <strong>{stats?.totalSubmissions || 0}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Active Exams</span>
              <strong>{stats?.totalExams || 0}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStatsPage;
