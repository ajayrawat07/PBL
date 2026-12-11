import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseService, assignmentService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';
import EmptyState from '../../components/EmptyState';
import { FileText, PlusCircle, Calendar, Users, ArrowRight } from 'lucide-react';

const FacultyAssignmentsPage = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    maxMarks: 100,
  });

  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await courseService.getFacultyCourses();
        if (res?.data && res.data.length > 0) {
          setCourses(res.data);
          setSelectedCourseId(res.data[0].id);
        }
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const fetchAssignments = async (cId) => {
    if (!cId) return;
    try {
      const res = await assignmentService.getByCourse(cId);
      if (res?.data) {
        setAssignments(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch assignments:', err);
    }
  };

  useEffect(() => {
    if (selectedCourseId) {
      fetchAssignments(selectedCourseId);
    }
  }, [selectedCourseId]);

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!selectedCourseId) return;

    setSaving(true);
    try {
      const payload = {
        ...form,
        dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : new Date().toISOString(),
      };
      await assignmentService.create(selectedCourseId, payload);
      setNotification({ type: 'success', message: 'Assignment created successfully!' });
      setModalOpen(false);
      setForm({ title: '', description: '', dueDate: '', maxMarks: 100 });
      fetchAssignments(selectedCourseId);
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to create assignment' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading courses..." />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Manage Assignments</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Publish project deliverables, review student submissions, and award grades.
          </p>
        </div>

        {courses.length > 0 && (
          <button onClick={() => setModalOpen(true)} className="btn btn-primary">
            <PlusCircle size={18} /> New Assignment
          </button>
        )}
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Course Selection Dropdown */}
      {courses.length > 0 ? (
        <div className="card" style={{ padding: '16px 20px', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--primary-800)', whiteSpace: 'nowrap' }}>
            Select Course:
          </label>
          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="form-control"
            style={{ maxWidth: '400px' }}
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No Courses Created"
          description="You need to create a course before publishing assignments."
          actionLabel="Create Course"
          onAction={() => window.location.href = '/faculty/courses/create'}
        />
      )}

      {/* Assignments List */}
      {assignments.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {assignments.map((a) => (
            <div key={a.id} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                  {a.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0 10px 0' }}>
                  {a.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> Due: {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : 'N/A'}
                  </span>
                  <span>Max Marks: {a.maxMarks}</span>
                </div>
              </div>

              <Link
                to={`/faculty/assignments/${a.id}/submissions`}
                className="btn btn-primary btn-sm"
              >
                <Users size={16} /> Review Submissions <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      ) : selectedCourseId ? (
        <EmptyState
          icon={FileText}
          title="No assignments in this course"
          description="Click the button above to publish your first assignment."
        />
      ) : null}

      {/* Create Assignment Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create New Assignment"
      >
        <form onSubmit={handleCreateAssignment}>
          <div className="form-group">
            <label className="form-label">Assignment Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Milestone 2: Spring Boot Integration"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Submission Due Date</label>
              <input
                type="date"
                required
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Maximum Marks</label>
              <input
                type="number"
                min="1"
                required
                value={form.maxMarks}
                onChange={(e) => setForm({ ...form, maxMarks: parseInt(e.target.value) || 100 })}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Assignment Instructions</label>
            <textarea
              rows={4}
              required
              placeholder="Provide explicit grading criteria and instructions for students..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ flex: 1 }}>
              {saving ? 'Creating...' : 'Publish Assignment'}
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default FacultyAssignmentsPage;
