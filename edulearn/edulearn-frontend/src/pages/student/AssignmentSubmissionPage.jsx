import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { assignmentService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FileText, Calendar, CheckCircle, ArrowLeft, Send, Award, MessageSquare } from 'lucide-react';

const AssignmentSubmissionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [assignment, setAssignment] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const fetchSubmissionDetails = async () => {
      setLoading(true);
      try {
        const mySubsRes = await assignmentService.getMySubmissions();
        const foundSub = mySubsRes?.data?.find(s => s.assignmentId === id);
        if (foundSub) {
          setSubmission(foundSub);
          setTextAnswer(foundSub.textAnswer || '');
          setFileUrl(foundSub.fileUrl || '');
        }
      } catch (err) {
        console.error('Error loading submission details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissionDetails();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!textAnswer.trim() && !fileUrl.trim()) {
      setNotification({ type: 'danger', message: 'Please provide either a written solution or a file URL.' });
      return;
    }

    setSubmitting(true);
    setNotification(null);
    try {
      const res = await assignmentService.submit(id, { textAnswer, fileUrl });
      if (res?.success) {
        setSubmission(res.data);
        setNotification({ type: 'success', message: 'Assignment submitted successfully!' });
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Submission failed' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading assignment details..." />;

  const isGraded = submission?.status === 'GRADED';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/student/assignments" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        <ArrowLeft size={16} /> Back to Assignments
      </Link>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Submission Status Banner if Graded */}
      {isGraded && (
        <div className="card" style={{ backgroundColor: 'var(--success-light)', borderColor: '#86efac', marginBottom: '24px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <Award size={24} color="var(--success-600)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success-600)' }}>
              Graded: {submission.marks} / {submission.maxMarks} Marks
            </h3>
          </div>
          {submission.feedback && (
            <div style={{ marginTop: '12px', padding: '12px', backgroundColor: '#ffffff', borderRadius: 'var(--radius-sm)' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-800)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MessageSquare size={16} /> Instructor Feedback:
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--primary-700)', marginTop: '4px' }}>
                {submission.feedback}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Submission Input Card */}
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>
          {submission ? `Submission for: ${submission.assignmentTitle}` : 'Submit Your Solution'}
        </h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
          {submission?.submittedAt && `Submitted on ${new Date(submission.submittedAt).toLocaleString()}`}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Written Answer / Solution Notes</label>
            <textarea
              rows={6}
              disabled={isGraded}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              placeholder="Paste your source code explanation, project summary, or answers..."
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Attachment / Repository / Cloud Link URL (Optional)</label>
            <input
              type="url"
              disabled={isGraded}
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="https://github.com/username/project or PDF link"
              className="form-control"
            />
          </div>

          {!isGraded && (
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '12px' }}
            >
              <Send size={18} /> {submitting ? 'Submitting...' : submission ? 'Update Submission' : 'Submit Assignment'}
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default AssignmentSubmissionPage;
