import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { assignmentService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';
import EmptyState from '../../components/EmptyState';
import { ArrowLeft, CheckCircle2, Clock, ExternalLink, Award } from 'lucide-react';

const GradeSubmissionsPage = () => {
  const { assignmentId } = useParams();

  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSubmission, setActiveSubmission] = useState(null);
  const [gradeModalOpen, setGradeModalOpen] = useState(false);

  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const res = await assignmentService.getSubmissions(assignmentId);
      if (res?.data) {
        setSubmissions(res.data);
      }
    } catch (err) {
      console.error('Error fetching submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, [assignmentId]);

  const handleOpenGradeModal = (sub) => {
    setActiveSubmission(sub);
    setMarks(sub.marks !== null && sub.marks !== undefined ? sub.marks : '');
    setFeedback(sub.feedback || '');
    setGradeModalOpen(true);
  };

  const handleSaveGrade = async (e) => {
    e.preventDefault();
    if (!activeSubmission) return;

    setSaving(true);
    try {
      await assignmentService.grade(activeSubmission.id, {
        marks: parseInt(marks),
        feedback,
      });
      setNotification({ type: 'success', message: 'Student submission graded successfully!' });
      setGradeModalOpen(false);
      loadSubmissions();
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to grade submission' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading student submissions..." />;

  const assignmentTitle = submissions.length > 0 ? submissions[0].assignmentTitle : 'Assignment';

  return (
    <div>
      <Link to="/faculty/assignments" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        <ArrowLeft size={16} /> Back to Assignments
      </Link>

      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Student Submissions</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Assignment: <strong>{assignmentTitle}</strong> ({submissions.length} total submissions)
        </p>
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {submissions.length > 0 ? (
        <div className="card" style={{ padding: '24px' }}>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Submitted At</th>
                  <th>Solution Content</th>
                  <th>Status</th>
                  <th>Marks</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => {
                  const isGraded = sub.status === 'GRADED';

                  return (
                    <tr key={sub.id}>
                      <td>
                        <p style={{ fontWeight: 600, color: 'var(--primary-900)' }}>{sub.studentName}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{sub.studentEmail}</p>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {new Date(sub.submittedAt).toLocaleString()}
                      </td>
                      <td>
                        <div style={{ maxWidth: '240px' }}>
                          {sub.textAnswer && (
                            <p style={{ fontSize: '0.8rem', color: 'var(--primary-800)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {sub.textAnswer}
                            </p>
                          )}
                          {sub.fileUrl && (
                            <a
                              href={sub.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                            >
                              Attachment Link <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${isGraded ? 'badge-success' : 'badge-warning'}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: isGraded ? 'var(--success-600)' : 'var(--text-muted)' }}>
                        {isGraded ? `${sub.marks} / ${sub.maxMarks}` : '—'}
                      </td>
                      <td>
                        <button
                          onClick={() => handleOpenGradeModal(sub)}
                          className="btn btn-outline btn-sm"
                        >
                          {isGraded ? 'Update Grade' : 'Assign Grade'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Clock}
          title="No student submissions yet"
          description="Enrolled students have not submitted work for this assignment yet."
        />
      )}

      {/* Grade Submission Modal */}
      <Modal
        isOpen={gradeModalOpen}
        onClose={() => setGradeModalOpen(false)}
        title={`Grade Submission: ${activeSubmission?.studentName}`}
      >
        <form onSubmit={handleSaveGrade}>
          <div style={{ padding: '14px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Student's Answer:</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--primary-800)', marginTop: '4px', whiteSpace: 'pre-wrap' }}>
              {activeSubmission?.textAnswer || 'No text answer provided.'}
            </p>
            {activeSubmission?.fileUrl && (
              <p style={{ marginTop: '8px' }}>
                <a href={activeSubmission.fileUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem' }}>
                  Open Submitted Attachment URL
                </a>
              </p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              Marks Awarded (Max: {activeSubmission?.maxMarks})
            </label>
            <input
              type="number"
              min="0"
              max={activeSubmission?.maxMarks || 100}
              required
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              className="form-control"
              placeholder={`0 - ${activeSubmission?.maxMarks}`}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Instructor Feedback</label>
            <textarea
              rows={4}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide constructive feedback and recommendations for the student..."
              className="form-control"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ flex: 1 }}>
              <Award size={16} /> {saving ? 'Saving...' : 'Save Grade & Feedback'}
            </button>
            <button type="button" onClick={() => setGradeModalOpen(false)} className="btn btn-outline">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GradeSubmissionsPage;
