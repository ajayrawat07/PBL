import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService, assignmentService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { FileText, Calendar, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

const StudentAssignmentsPage = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      setLoading(true);
      try {
        const enrollmentsRes = await enrollmentService.getMy();
        const enrollments = enrollmentsRes?.data || [];

        // Fetch assignments for each enrolled course
        const allAssignments = [];
        for (const enr of enrollments) {
          try {
            const aRes = await assignmentService.getByCourse(enr.courseId);
            if (aRes?.data) {
              allAssignments.push(...aRes.data);
            }
          } catch (e) {
            console.error(e);
          }
        }
        setAssignments(allAssignments);
      } catch (err) {
        console.error('Failed to load assignments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  if (loading) return <LoadingSpinner text="Loading your course assignments..." />;

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Course Assignments</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Review upcoming deadlines, submit project milestones, and inspect graded instructor feedback.
        </p>
      </div>

      {assignments.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {assignments.map((assignment) => {
            const isSubmitted = assignment.submitted;
            const submission = assignment.mySubmission;
            const isGraded = submission?.status === 'GRADED';

            return (
              <div key={assignment.id} className="card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ flex: 1, minWidth: '260px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="badge badge-primary">{assignment.courseTitle}</span>
                    <span className={`badge ${isGraded ? 'badge-success' : isSubmitted ? 'badge-warning' : 'badge-neutral'}`}>
                      {isGraded ? 'Graded' : isSubmitted ? 'Submitted' : 'Pending Submission'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '6px' }}>
                    {assignment.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    {assignment.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> Due: {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : 'No date'}
                    </span>
                    <span>Max Marks: {assignment.maxMarks}</span>
                    {isGraded && (
                      <span style={{ fontWeight: 700, color: 'var(--success-600)' }}>
                        Score: {submission.marks} / {assignment.maxMarks}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <Link
                    to={`/student/assignments/${assignment.id}`}
                    className={`btn ${isSubmitted ? 'btn-outline' : 'btn-primary'}`}
                  >
                    {isSubmitted ? 'View Submission' : 'Submit Assignment'} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No assignments due"
          description="Your enrolled courses currently do not have any published assignments."
        />
      )}
    </div>
  );
};

export default StudentAssignmentsPage;
