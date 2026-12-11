import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { courseService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { ArrowLeft, Save, Sparkles } from 'lucide-react';

const categories = ['Computer Science', 'Algorithms', 'Cloud & DevOps', 'Engineering', 'Web Development', 'Artificial Intelligence'];

const CreateEditCoursePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Computer Science',
    thumbnailUrl: '',
    published: false,
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchCourse = async () => {
        try {
          const res = await courseService.getById(id);
          if (res?.data) {
            setForm({
              title: res.data.title || '',
              description: res.data.description || '',
              category: res.data.category || 'Computer Science',
              thumbnailUrl: res.data.thumbnailUrl || '',
              published: res.data.published || false,
            });
          }
        } catch (err) {
          setError('Failed to load course details');
        } finally {
          setLoading(false);
        }
      };
      fetchCourse();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.description.trim()) {
      setError('Course title and description are required.');
      return;
    }

    setSaving(true);
    try {
      if (isEdit) {
        await courseService.update(id, form);
      } else {
        await courseService.create(form);
      }
      navigate('/faculty/courses');
    } catch (err) {
      setError(err.message || 'Failed to save course.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading course details..." />;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/faculty/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        <ArrowLeft size={16} /> Back to My Courses
      </Link>

      <div className="card" style={{ padding: '36px' }}>
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-900)' }}>
            {isEdit ? 'Edit Course Curricula' : 'Create New Course'}
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Provide syllabus details, thumbnail visuals, and configure publication status.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger" style={{ padding: '10px 14px', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Course Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Advanced Microservice Architectures in Spring Boot"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Academic Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="form-control"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Thumbnail Image URL</label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800"
              value={form.thumbnailUrl}
              onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
              className="form-control"
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '4px' }}>
              Leave blank to use an automated high-resolution educational placeholder.
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Course Overview & Description</label>
            <textarea
              rows={5}
              required
              placeholder="Describe what students will master in this course, prerequisites, and learning outcomes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ margin: '20px 0', padding: '16px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--primary-900)' }}>
                Publish Immediately
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Published courses become visible in the public course catalog for student enrollment.
              </p>
            </div>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              style={{ width: '20px', height: '20px', accentColor: 'var(--accent-600)', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary btn-lg"
              style={{ flex: 1 }}
            >
              <Save size={18} /> {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Course'}
            </button>
            <Link to="/faculty/courses" className="btn btn-outline btn-lg">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditCoursePage;
