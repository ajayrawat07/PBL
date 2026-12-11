import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courseService, lessonService, progressService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  CheckCircle2,
  Circle,
  PlayCircle,
  FileText,
  Video,
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronRight,
  ExternalLink,
  BookOpen
} from 'lucide-react';

const getEmbedUrl = (url) => {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split('?')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes('watch?v=')) {
    const id = url.split('watch?v=')[1]?.split('&')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
};

const CourseClassroomPage = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [notification, setNotification] = useState(null);

  const loadClassroomData = async () => {
    try {
      const [cRes, lRes, pRes] = await Promise.all([
        courseService.getById(courseId),
        lessonService.getByCourse(courseId),
        progressService.getCourseProgress(courseId).catch(() => ({ data: null }))
      ]);

      if (cRes?.data) setCourse(cRes.data);
      if (lRes?.data) {
        setLessons(lRes.data);
        if (lRes.data.length > 0 && !activeLesson) {
          // select first incomplete or first lesson
          const firstIncomplete = lRes.data.find(l => !l.completed);
          setActiveLesson(firstIncomplete || lRes.data[0]);
        }
      }
      if (pRes?.data) setProgress(pRes.data);
    } catch (err) {
      console.error('Failed to load classroom data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClassroomData();
  }, [courseId]);

  const handleMarkComplete = async () => {
    if (!activeLesson) return;
    setCompleting(true);
    try {
      const res = await progressService.completeLesson(courseId, activeLesson.id);
      if (res?.success) {
        setProgress(res.data);
        // update lesson list local state
        setLessons(prev => prev.map(l => l.id === activeLesson.id ? { ...l, completed: true } : l));
        setNotification({ type: 'success', message: 'Lesson completed! Progress updated.' });
        setTimeout(() => setNotification(null), 3000);
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to update progress' });
    } finally {
      setCompleting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading your course learning classroom..." fullScreen />;
  if (!course) return <div className="container" style={{ padding: '40px' }}>Course not found</div>;

  const currentIndex = lessons.findIndex(l => l.id === activeLesson?.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < lessons.length - 1;

  const completionPercentage = progress?.completionPercentage || 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 68px)' }}>
      {/* Classroom Top Bar */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-color)',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/student/courses" className="btn btn-outline btn-sm">
            <ArrowLeft size={16} /> My Courses
          </Link>
          <span style={{ color: 'var(--text-light)' }}>|</span>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-900)' }}>
            {course.title}
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Progress Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              Course Progress: {Math.round(completionPercentage)}%
            </span>
            <div className="progress-bar-bg" style={{ width: '120px' }}>
              <div className="progress-bar-fill" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>

          <Link to="/student/exams" className="btn btn-outline btn-sm">
            <Award size={16} color="var(--indigo-600)" /> Exams
          </Link>
        </div>
      </div>

      {/* Main Classroom Grid */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Main Lesson Content Canvas */}
        <div style={{ flex: 1, padding: '28px 36px', overflowY: 'auto', backgroundColor: '#f8fafc' }}>
          {notification && (
            <div className={`alert alert-${notification.type}`} style={{ marginBottom: '20px' }}>
              {notification.message}
            </div>
          )}

          {activeLesson ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span className="badge badge-primary">
                  Module {currentIndex + 1} of {lessons.length} • {activeLesson.contentType}
                </span>

                <button
                  onClick={handleMarkComplete}
                  disabled={completing || activeLesson.completed}
                  className={`btn btn-sm ${activeLesson.completed ? 'btn-outline' : 'btn-primary'}`}
                >
                  <CheckCircle2 size={16} color={activeLesson.completed ? 'var(--success-600)' : '#fff'} />
                  {activeLesson.completed ? 'Completed' : completing ? 'Saving...' : 'Mark as Complete'}
                </button>
              </div>

              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '16px', color: 'var(--primary-900)' }}>
                {activeLesson.title}
              </h1>

              {/* Media & Content Viewer */}
              <div className="card" style={{ padding: '24px', marginBottom: '24px', backgroundColor: '#ffffff' }}>
                {activeLesson.contentType === 'VIDEO' ? (
                  <div>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius-md)', backgroundColor: '#0f172a', marginBottom: '24px' }}>
                      <iframe
                        src={getEmbedUrl(activeLesson.contentUrl)}
                        title={activeLesson.title}
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>

                    {/* Dedicated Lecture Notes & Study Guide */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <BookOpen size={20} color="var(--primary-600)" />
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-900)', margin: 0 }}>
                          Lecture Notes & Key Concepts
                        </h3>
                      </div>

                      <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--primary-800)', whiteSpace: 'pre-wrap', marginBottom: '16px' }}>
                        {activeLesson.description || 'Comprehensive study notes for this module.'}
                      </p>

                      {/* Complete Notes & Official Documentation Resource Card */}
                      {activeLesson.notesUrl && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '14px',
                          padding: '16px 20px',
                          backgroundColor: '#f0fdf4',
                          border: '1px solid #bbf7d0',
                          borderRadius: 'var(--radius-md)',
                          marginBottom: '18px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '8px',
                              backgroundColor: '#dcfce7',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#15803d'
                            }}>
                              <FileText size={22} />
                            </div>
                            <div>
                              <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#166534' }}>
                                Complete Module Notes & Documentation
                              </h4>
                              <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#15803d' }}>
                                Official reference notes and complete documentation for Module {currentIndex + 1}
                              </p>
                            </div>
                          </div>
                          <a
                            href={activeLesson.notesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            style={{
                              backgroundColor: '#16a34a',
                              color: '#ffffff',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontWeight: 600,
                              textDecoration: 'none',
                              padding: '8px 16px',
                              borderRadius: '6px'
                            }}
                          >
                            Open Complete Notes <ExternalLink size={14} />
                          </a>
                        </div>
                      )}

                      {/* Supplementary Structured Notes Box */}
                      <div style={{ padding: '16px 20px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          📌 Study Takeaways:
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.8 }}>
                          <li>Understand the core principles and architectural separation demonstrated in this lecture.</li>
                          <li>Review the practical implementation patterns and industry standards.</li>
                          <li>Prepare for the upcoming course examination by retaining the definitions and workflows explained above.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: '16px 8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <FileText size={20} color="var(--primary-600)" />
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-900)', margin: 0 }}>
                        Reading Notes & Documentation
                      </h3>
                    </div>
                    <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--primary-800)', whiteSpace: 'pre-wrap' }}>
                      {activeLesson.description || 'Welcome to this lesson module.'}
                    </p>
                    <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#f1f5f9', borderRadius: 'var(--radius-md)' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                        Lesson Reference & Documentation:
                      </p>
                      <a
                        href={activeLesson.contentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm"
                        style={{ display: 'inline-flex', gap: '6px' }}
                      >
                        Open Reference Material <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Between Lessons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '32px' }}>
                <button
                  onClick={() => hasPrevious && setActiveLesson(lessons[currentIndex - 1])}
                  disabled={!hasPrevious}
                  className="btn btn-outline"
                  style={{ opacity: hasPrevious ? 1 : 0.5 }}
                >
                  <ArrowLeft size={16} /> Previous Lesson
                </button>

                <button
                  onClick={() => hasNext && setActiveLesson(lessons[currentIndex + 1])}
                  disabled={!hasNext}
                  className="btn btn-primary"
                  style={{ opacity: hasNext ? 1 : 0.5 }}
                >
                  Next Lesson <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <p>Select a lesson from the syllabus sidebar to begin.</p>
          )}
        </div>

        {/* Syllabus Sidebar */}
        <div style={{
          width: '320px',
          backgroundColor: '#ffffff',
          borderLeft: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto'
        }}>
          <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Course Content</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {lessons.filter(l => l.completed).length} / {lessons.length} lessons completed
            </p>
          </div>

          <div style={{ flex: 1, padding: '12px' }}>
            {lessons.map((lesson, idx) => {
              const isSelected = activeLesson?.id === lesson.id;
              return (
                <div
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: isSelected ? 'var(--accent-light)' : 'transparent',
                    color: isSelected ? 'var(--accent-600)' : 'var(--primary-800)',
                    cursor: 'pointer',
                    marginBottom: '6px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {lesson.completed ? (
                    <CheckCircle2 size={18} color="var(--success-600)" style={{ flexShrink: 0 }} />
                  ) : (
                    <Circle size={18} color="var(--text-light)" style={{ flexShrink: 0 }} />
                  )}

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: isSelected ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {idx + 1}. {lesson.title}
                    </p>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {lesson.contentType}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseClassroomPage;
