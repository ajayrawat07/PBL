import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Clock, PlayCircle } from 'lucide-react';

const CourseCard = ({ course, onEnroll, isEnrolling, progress }) => {
  const fallbackThumb = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800';

  return (
    <div className="card card-hoverable" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Thumbnail */}
      <div style={{ position: 'relative', height: '180px', overflow: 'hidden', backgroundColor: '#e2e8f0' }}>
        <img
          src={course.thumbnailUrl || fallbackThumb}
          alt={course.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.currentTarget.src = fallbackThumb;
          }}
        />
        <span
          className="badge badge-primary"
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(4px)',
            color: '#ffffff',
          }}
        >
          {course.category}
        </span>
        {course.enrolled && (
          <span
            className="badge badge-success"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              backgroundColor: 'var(--success-500)',
              color: '#ffffff',
            }}
          >
            Enrolled
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px', color: 'var(--primary-900)' }}>
          <Link to={`/courses/${course.id}`} style={{ color: 'inherit' }}>
            {course.title}
          </Link>
        </h4>

        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {course.description}
        </p>

        {/* Progress Bar (if enrolled / progress given) */}
        {progress !== undefined && (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, marginBottom: '4px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Progress</span>
              <span style={{ color: 'var(--accent-600)' }}>{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}

        {/* Metadata */}
        <div style={{
          marginTop: 'auto',
          paddingTop: '14px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <BookOpen size={14} /> {course.lessonCount || 0} Lessons
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Users size={14} /> {course.enrollmentCount || 0} Students
          </span>
        </div>

        {/* Action Button */}
        <div style={{ marginTop: '16px' }}>
          {course.enrolled ? (
            <Link
              to={`/student/classroom/${course.id}`}
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '0.875rem' }}
            >
              <PlayCircle size={16} /> Continue Learning
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link
                to={`/courses/${course.id}`}
                className="btn btn-outline"
                style={{ flex: 1, fontSize: '0.875rem' }}
              >
                Details
              </Link>
              {onEnroll && (
                <button
                  onClick={() => onEnroll(course.id)}
                  disabled={isEnrolling}
                  className="btn btn-primary"
                  style={{ flex: 1, fontSize: '0.875rem' }}
                >
                  {isEnrolling ? 'Enrolling...' : 'Enroll'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
