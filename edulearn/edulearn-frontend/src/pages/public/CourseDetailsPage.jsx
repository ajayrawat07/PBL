import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courseService, lessonService, assignmentService, examService, enrollmentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  BookOpen,
  User,
  Users,
  Video,
  FileText,
  Award,
  CheckCircle2,
  Calendar,
  PlayCircle,
  Clock,
  ArrowLeft
} from 'lucide-react';

const CourseDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const [courseRes, lessonsRes, assignmentsRes, examsRes] = await Promise.all([
          courseService.getById(id),
          lessonService.getByCourse(id).catch(() => ({ data: [] })),
          assignmentService.getByCourse(id).catch(() => ({ data: [] })),
          examService.getByCourse(id).catch(() => ({ data: [] })),
        ]);

        if (courseRes?.data) setCourse(courseRes.data);
        if (lessonsRes?.data) setLessons(lessonsRes.data);
        if (assignmentsRes?.data) setAssignments(assignmentsRes.data);
        if (examsRes?.data) setExams(examsRes.data);
      } catch (err) {
        console.error('Error fetching course details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }

    if (role !== 'STUDENT') {
      setNotification({ type: 'danger', message: 'Only students can enroll in courses.' });
      return;
    }

    setEnrolling(true);
    try {
      const res = await enrollmentService.enroll(id);
      if (res?.success) {
        setNotification({ type: 'success', message: 'Successfully enrolled! Redirecting to classroom...' });
        setTimeout(() => {
          navigate(`/student/classroom/${id}`);
        }, 1200);
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to enroll' });
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading course curriculum..." fullScreen />;
  if (!course) return (
    <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>
      <h2>Course not found</h2>
      <Link to="/courses" className="btn btn-outline" style={{ marginTop: '16px' }}>Back to Courses</Link>
    </div>
  );

  return (
    <div style={{ backgroundColor: 'var(--bg-main)', minHeight: '80vh', paddingBottom: '60px' }}>
      {/* Course Banner */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-color)', padding: '40px 0' }}>
        <div className="container">
          <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <ArrowLeft size={16} /> Back to Course Catalog
          </Link>

          {notification && (
            <div className={`alert alert-${notification.type}`} style={{ marginBottom: '20px' }}>
              {notification.message}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '40px', alignItems: 'start' }}>
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '12px' }}>
                {course.category}
              </span>
              <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--primary-900)', marginBottom: '16px' }}>
                {course.title}
              </h1>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                {course.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', fontSize: '0.9rem', color: 'var(--primary-700)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={16} color="var(--accent-600)" /> Instructor: <strong>{course.facultyName}</strong>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <BookOpen size={16} color="var(--accent-600)" /> {lessons.length} Modules
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={16} color="var(--accent-600)" /> {course.enrollmentCount} Enrolled
                </span>
              </div>
            </div>

            {/* Quick Action Card */}
            <div className="card" style={{ padding: '24px', boxShadow: 'var(--shadow-md)' }}>
              <img
                src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                alt={course.title}
                style={{ width: '100%', height: '170px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}
              />

              {course.enrolled ? (
                <div>
                  <div className="alert alert-success" style={{ padding: '10px 14px', fontSize: '0.85rem' }}>
                    <CheckCircle2 size={16} /> You are actively enrolled!
                  </div>
                  <Link
                    to={`/student/classroom/${course.id}`}
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%' }}
                  >
                    <PlayCircle size={18} /> Continue Learning
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {enrolling ? 'Enrolling...' : 'Enroll in Course'}
                </button>
              )}

              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                <p>✔ Unlimited lifetime access</p>
                <p style={{ marginTop: '6px' }}>✔ Interactive assignments & auto-graded exams</p>
                <p style={{ marginTop: '6px' }}>✔ Verified learning progress tracking</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Syllabus & Evaluations */}
      <div className="container" style={{ marginTop: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
          {/* Lessons List */}
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '20px' }}>
              Course Syllabus ({lessons.length} Lessons)
            </h3>

            {lessons.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="card" style={{ padding: '18px 22px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: lesson.contentType === 'VIDEO' ? 'var(--accent-light)' : 'var(--indigo-light)',
                      color: lesson.contentType === 'VIDEO' ? 'var(--accent-600)' : 'var(--indigo-600)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      flexShrink: 0
                    }}>
                      {lesson.contentType === 'VIDEO' ? <Video size={18} /> : <FileText size={18} />}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>
                          Lesson {idx + 1}: {lesson.title}
                        </h4>
                        <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                          {lesson.contentType}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {lesson.description || 'Comprehensive module lecture and practical material.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No syllabus items added yet.</p>
            )}
          </div>

          {/* Evaluations Sidebar: Assignments & Exams */}
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '20px' }}>
              Graded Assessments
            </h3>

            {/* Assignments list */}
            <div className="card" style={{ marginBottom: '20px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <FileText size={18} color="var(--accent-600)" />
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Assignments ({assignments.length})</h4>
              </div>

              {assignments.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {assignments.map((a) => (
                    <div key={a.id} style={{ padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary-900)' }}>{a.title}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Max Marks: {a.maxMarks}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No assignments assigned yet.</p>
              )}
            </div>

            {/* Exams list */}
            <div className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Award size={18} color="var(--indigo-600)" />
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Examinations ({exams.length})</h4>
              </div>

              {exams.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {exams.map((e) => (
                    <div key={e.id} style={{ padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary-900)' }}>{e.title}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Duration: {e.durationMinutes} mins | Total Marks: {e.totalMarks}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No examinations scheduled yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
