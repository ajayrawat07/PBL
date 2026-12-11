import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService, examService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { Award, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const StudentExamsPage = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentExams = async () => {
      setLoading(true);
      try {
        const enrollmentsRes = await enrollmentService.getMy();
        const enrollments = enrollmentsRes?.data || [];

        const allExams = [];
        for (const enr of enrollments) {
          try {
            const exRes = await examService.getByCourse(enr.courseId);
            if (exRes?.data) {
              allExams.push(...exRes.data);
            }
          } catch (e) {
            console.error(e);
          }
        }
        setExams(allExams);
      } catch (err) {
        console.error('Failed to load examinations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentExams();
  }, []);

  if (loading) return <LoadingSpinner text="Loading examinations..." />;

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Online Examinations</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Take timed assessments, test your knowledge, and inspect instant automatic evaluations.
        </p>
      </div>

      {exams.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {exams.map((exam) => {
            const hasScore = exam.lastScore !== null && exam.lastScore !== undefined;

            return (
              <div key={exam.id} className="card card-hoverable" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span className="badge badge-primary">{exam.courseTitle}</span>
                  {hasScore ? (
                    <span className="badge badge-success">Completed</span>
                  ) : (
                    <span className="badge badge-neutral">Ready to Take</span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '8px' }}>
                  {exam.title}
                </h3>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px', flex: 1 }}>
                  {exam.description || 'Comprehensive evaluation assessment.'}
                </p>

                <div style={{
                  padding: '12px 14px',
                  backgroundColor: '#f8fafc',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.825rem',
                  color: 'var(--text-muted)',
                  marginBottom: '20px'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={15} color="var(--accent-600)" /> {exam.durationMinutes} Minutes
                  </span>
                  <span>{exam.questionCount} Questions</span>
                  <span>Total: {exam.totalMarks} Marks</span>
                </div>

                {hasScore ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Latest Score</p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--success-600)' }}>
                        {exam.lastScore} / {exam.totalMarks}
                      </p>
                    </div>
                    <Link to={`/student/exams/take/${exam.id}`} className="btn btn-outline btn-sm">
                      Retake Exam
                    </Link>
                  </div>
                ) : (
                  <Link to={`/student/exams/take/${exam.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                    Start Examination <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Award}
          title="No Examinations Scheduled"
          description="There are currently no active examinations for your enrolled courses."
        />
      )}
    </div>
  );
};

export default StudentExamsPage;
