import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseService } from '../../services/api';
import CourseCard from '../../components/CourseCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  BookOpen,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Layers,
  GraduationCap
} from 'lucide-react';

const LandingPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await courseService.getAll();
        if (res?.data) {
          setCourses(res.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to load featured courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
        borderBottom: '1px solid var(--border-color)',
        padding: '72px 0 80px 0',
      }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '860px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--accent-light)',
            color: 'var(--accent-600)',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '24px'
          }}>
            <Sparkles size={16} /> Next-Generation Learning Management System
          </div>

          <h1 style={{
            fontSize: '3rem',
            fontWeight: 800,
            color: 'var(--primary-900)',
            lineHeight: 1.15,
            marginBottom: '20px',
            letterSpacing: '-0.03em'
          }}>
            Master New Skills with Guided Courses, Practical Assignments & Timed Exams
          </h1>

          <p style={{
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '36px',
            maxWidth: '680px',
            margin: '0 auto 36px auto'
          }}>
            EduLearn delivers an academic-grade LMS platform featuring role-based portals for students, faculty, and administrators, powered by Spring Boot and MongoDB.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary btn-lg">
              Explore Courses <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-outline btn-lg">
              Create Free Account
            </Link>
          </div>

          {/* Quick Metrics */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '48px',
            marginTop: '60px',
            paddingTop: '32px',
            borderTop: '1px solid var(--border-color)',
            flexWrap: 'wrap'
          }}>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-900)' }}>100%</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Real-Time Scoring</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-900)' }}>3</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Specialized Portals</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-900)' }}>Full-Stack</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>React + Spring + Mongo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="badge badge-primary" style={{ marginBottom: '10px' }}>Platform Capabilities</span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-900)' }}>
              Engineered for Complete Academic Excellence
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px'
          }}>
            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'var(--accent-light)',
                color: 'var(--accent-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <GraduationCap size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Student Learning Journey</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Interactive video and text lessons, instant lesson completion tracking, real-time course progress bars, and personal exam result history.
              </p>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'var(--indigo-light)',
                color: 'var(--indigo-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <Award size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Timed Examination Engine</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Secure server-side countdown timers, tamper-proof MCQ scoring, answer validation, and immediate performance insights.
              </p>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'var(--success-light)',
                color: 'var(--success-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <Layers size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Faculty & Admin Hub</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Curate rich multimedia curricula, publish assignments, grade student submissions with feedback, and review platform-wide analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-main)' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '8px' }}>Curated Courses</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Explore Featured Courses</h2>
            </div>
            <Link to="/courses" className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading featured courses..." />
          ) : courses.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px'
            }}>
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No courses published yet.</p>
          )}
        </div>
      </section>

      {/* Demo Credentials Helper Box */}
      <section style={{ padding: '40px 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="card" style={{
            backgroundColor: '#f8fafc',
            border: '1.5px solid #cbd5e1',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <CheckCircle size={18} color="var(--accent-600)" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Quick Academic Evaluation Logins</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Test any role immediately: <strong>Admin</strong> (admin@edulearn.com / Admin@123), <strong>Faculty</strong> (faculty@edulearn.com / Faculty@123), <strong>Student</strong> (student@edulearn.com / Student@123)
              </p>
            </div>
            <Link to="/login" className="btn btn-primary btn-sm">
              Sign In to Test
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
