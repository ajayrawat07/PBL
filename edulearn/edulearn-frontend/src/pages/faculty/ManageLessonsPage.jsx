import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courseService, lessonService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';
import {
  Layers,
  PlusCircle,
  Video,
  FileText,
  Trash2,
  Edit,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';

const ManageLessonsPage = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    contentType: 'VIDEO',
    contentUrl: '',
    order: 1,
  });

  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [cRes, lRes] = await Promise.all([
        courseService.getById(courseId),
        lessonService.getByCourse(courseId),
      ]);
      if (cRes?.data) setCourse(cRes.data);
      if (lRes?.data) setLessons(lRes.data);
    } catch (err) {
      console.error('Failed to load lessons data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [courseId]);

  const handleOpenAdd = () => {
    setEditingLesson(null);
    setForm({
      title: '',
      description: '',
      contentType: 'VIDEO',
      contentUrl: '',
      order: lessons.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (lesson) => {
    setEditingLesson(lesson);
    setForm({
      title: lesson.title,
      description: lesson.description || '',
      contentType: lesson.contentType,
      contentUrl: lesson.contentUrl,
      order: lesson.order,
    });
    setModalOpen(true);
  };

  const handleSaveLesson = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingLesson) {
        await lessonService.update(editingLesson.id, form);
        setNotification({ type: 'success', message: 'Lesson updated successfully!' });
      } else {
        await lessonService.create(courseId, form);
        setNotification({ type: 'success', message: 'Lesson added to syllabus!' });
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to save lesson' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLesson = async (lessonId, title) => {
    if (!window.confirm(`Are you sure you want to delete lesson "${title}"?`)) return;

    try {
      await lessonService.delete(lessonId);
      setNotification({ type: 'success', message: 'Lesson removed from syllabus.' });
      loadData();
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to delete lesson' });
    }
  };

  if (loading) return <LoadingSpinner text="Loading curriculum syllabus..." fullScreen />;

  return (
    <div>
      <Link to="/faculty/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        <ArrowLeft size={16} /> Back to My Courses
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '6px' }}>{course?.category}</span>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Manage Lessons: {course?.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Structure the module sequence, embed video lectures, or attach reading documentation.
          </p>
        </div>
        <button onClick={handleOpenAdd} className="btn btn-primary">
          <PlusCircle size={18} /> Add Module
        </button>
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Lessons List */}
      {lessons.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {lessons.map((lesson, idx) => (
            <div key={lesson.id} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '260px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: lesson.contentType === 'VIDEO' ? 'var(--accent-light)' : 'var(--indigo-light)',
                  color: lesson.contentType === 'VIDEO' ? 'var(--accent-600)' : 'var(--indigo-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800
                }}>
                  {lesson.order || idx + 1}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                      {lesson.title}
                    </h3>
                    <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                      {lesson.contentType}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {lesson.description || 'Lecture material'}
                  </p>
                  <a
                    href={lesson.contentUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.775rem', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}
                  >
                    View Resource Link <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleOpenEdit(lesson)}
                  className="btn btn-outline btn-sm"
                  title="Edit Module"
                >
                  <Edit size={15} /> Edit
                </button>
                <button
                  onClick={() => handleDeleteLesson(lesson.id, lesson.title)}
                  className="btn btn-danger btn-sm"
                  title="Delete Module"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
          <Layers size={40} color="var(--text-light)" style={{ margin: '0 auto 12px auto' }} />
          <h3>No lessons added yet</h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '8px 0 20px 0' }}>
            Click the button below to add your first lecture video or article.
          </p>
          <button onClick={handleOpenAdd} className="btn btn-primary btn-sm">
            Add First Lesson
          </button>
        </div>
      )}

      {/* Add / Edit Lesson Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingLesson ? 'Edit Lesson Module' : 'Add New Lesson Module'}
      >
        <form onSubmit={handleSaveLesson}>
          <div className="form-group">
            <label className="form-label">Lesson Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Setting up Spring Boot with MongoDB"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Content Type</label>
              <select
                value={form.contentType}
                onChange={(e) => setForm({ ...form, contentType: e.target.value })}
                className="form-control"
              >
                <option value="VIDEO">Video Lecture (Embed / MP4)</option>
                <option value="ARTICLE">Article / Text Guide</option>
                <option value="PDF">PDF / Slide Documentation</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Module Sequence Order</label>
              <input
                type="number"
                min="1"
                required
                value={form.order}
                onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 1 })}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Content URL / Video Link</label>
            <input
              type="url"
              required
              placeholder="https://www.youtube.com/embed/... or document link"
              value={form.contentUrl}
              onChange={(e) => setForm({ ...form, contentUrl: e.target.value })}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Module Description & Notes</label>
            <textarea
              rows={4}
              placeholder="Summary of topics covered, code repository references..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ flex: 1 }}>
              {saving ? 'Saving...' : editingLesson ? 'Update Lesson' : 'Add Lesson'}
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

export default ManageLessonsPage;
