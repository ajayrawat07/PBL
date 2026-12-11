import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { progressService, enrollmentService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { TrendingUp, BookOpen, CheckCircle, PlayCircle } from 'lucide-react';

const StudentProgressPage = () => {
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      setLoading(true);
      try {
        const res = await progressService.getMyProgress();
        if (res?.data) {
          setProgressList(res.data);
        }
      } catch (err) {
        console.error('Failed to load progress list:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) return <LoadingSpinner text="Computing learning progress..." />;

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Learning Progress Tracker</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Inspect completed modules and track your milestone progress across all enrolled courses.
        </p>
      </div>

      {progressList.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {progressList.map((prog) => {
            const pct = Math.round(prog.completionPercentage || 0);

            return (
              <div key={prog.id} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                      {prog.courseTitle}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Completed {prog.completedLessonsCount} of {prog.totalLessons} lessons
                    </p>
                  </div>

                  <Link to={`/student/classroom/${prog.courseId}`} className="btn btn-primary btn-sm">
                    <PlayCircle size={16} /> Open Classroom
                  </Link>
                </div>

                {/* Progress Bar */}
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Completion Rate</span>
                    <span style={{ color: 'var(--accent-600)' }}>{pct}%</span>
                  </div>
                  <div className="progress-bar-bg" style={{ height: '10px' }}>
                    <div className="progress-bar-fill" style={{ width: `${pct}%`, backgroundColor: pct === 100 ? 'var(--success-500)' : 'var(--accent-500)' }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={TrendingUp}
          title="No Progress Recorded"
          description="Enroll in a course and begin watching lessons to start tracking your completion rate."
          actionLabel="Explore Courses"
          onAction={() => window.location.href = '/courses'}
        />
      )}
    </div>
  );
};

export default StudentProgressPage;
