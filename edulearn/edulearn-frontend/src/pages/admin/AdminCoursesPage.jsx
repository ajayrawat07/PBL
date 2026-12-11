import React, { useEffect, useState } from 'react';
import { adminService, courseService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Layers, Globe, EyeOff, User, BookOpen, Users } from 'lucide-react';

const AdminCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const res = await adminService.getAllCourses();
      if (res?.data) {
        setCourses(res.data);
      }
    } catch (err) {
      console.error('Failed to load courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleTogglePublish = async (courseId) => {
    try {
      await courseService.togglePublish(courseId);
      setNotification({ type: 'success', message: 'Course publication status updated successfully.' });
      loadCourses();
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to update publication status' });
    }
  };

  if (loading) return <LoadingSpinner text="Loading courses..." />;

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Platform Course Directory</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Inspect all draft and published curricula across the entire EduLearn platform.
        </p>
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="card" style={{ padding: '24px' }}>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Course Details</th>
                <th>Instructor</th>
                <th>Category</th>
                <th>Metrics</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <img
                        src={c.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                        alt={c.title}
                        style={{ width: '64px', height: '44px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                      />
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--primary-900)' }}>{c.title}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created {new Date(c.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--primary-800)' }}>
                      {c.facultyName}
                    </span>
                  </td>

                  <td>
                    <span className="badge badge-neutral">{c.category}</span>
                  </td>

                  <td style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    {c.lessonCount} Lessons • {c.enrollmentCount} Students
                  </td>

                  <td>
                    <span className={`badge ${c.published ? 'badge-success' : 'badge-warning'}`}>
                      {c.published ? 'Published' : 'Draft'}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => handleTogglePublish(c.id)}
                      className={`btn btn-sm ${c.published ? 'btn-outline' : 'btn-primary'}`}
                    >
                      {c.published ? <EyeOff size={14} /> : <Globe size={14} />}
                      {c.published ? 'Unpublish' : 'Publish'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCoursesPage;
