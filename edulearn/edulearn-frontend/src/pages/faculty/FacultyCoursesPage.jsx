import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { BookOpen, PlusCircle, Edit, Trash2, Globe, EyeOff, Layers } from 'lucide-react';

const FacultyCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await courseService.getFacultyCourses();
      if (res?.data) {
        setCourses(res.data);
      }
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleTogglePublish = async (id) => {
    try {
      const res = await courseService.togglePublish(id);
      if (res?.success) {
        setNotification({ type: 'success', message: 'Course publication status updated!' });
        fetchCourses();
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to update publish state' });
    }
  };

  const handleDeleteCourse = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete course "${title}"? This will also remove its lessons.`)) {
      return;
    }

    try {
      const res = await courseService.delete(id);
      if (res?.success) {
        setNotification({ type: 'success', message: 'Course deleted successfully!' });
        fetchCourses();
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to delete course' });
    }
  };

  if (loading) return <LoadingSpinner text="Loading courses..." />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Manage My Courses</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Publish, edit syllabus modules, and manage student curricula.
          </p>
        </div>
        <Link to="/faculty/courses/create" className="btn btn-primary">
          <PlusCircle size={18} /> New Course
        </Link>
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {courses.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {courses.map((course) => (
            <div key={course.id} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, minWidth: '280px' }}>
                <img
                  src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                  alt={course.title}
                  style={{ width: '84px', height: '60px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                />

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span className="badge badge-neutral">{course.category}</span>
                    <span className={`badge ${course.published ? 'badge-success' : 'badge-warning'}`}>
                      {course.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                    {course.title}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {course.lessonCount || 0} Lessons • {course.enrollmentCount || 0} Enrolled Students
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => handleTogglePublish(course.id)}
                  className={`btn btn-sm ${course.published ? 'btn-outline' : 'btn-primary'}`}
                  title={course.published ? 'Unpublish Course' : 'Publish Course'}
                >
                  {course.published ? <EyeOff size={15} /> : <Globe size={15} />}
                  {course.published ? 'Unpublish' : 'Publish'}
                </button>

                <Link
                  to={`/faculty/courses/${course.id}/lessons`}
                  className="btn btn-outline btn-sm"
                >
                  <Layers size={15} /> Lessons ({course.lessonCount || 0})
                </Link>

                <Link
                  to={`/faculty/courses/edit/${course.id}`}
                  className="btn btn-outline btn-sm"
                  title="Edit Course Information"
                >
                  <Edit size={15} />
                </Link>

                <button
                  onClick={() => handleDeleteCourse(course.id, course.title)}
                  className="btn btn-danger btn-sm"
                  title="Delete Course"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No courses created yet"
          description="Create your first academic course to begin structuring lesson modules."
          actionLabel="Create Course"
          onAction={() => window.location.href = '/faculty/courses/create'}
        />
      )}
    </div>
  );
};

export default FacultyCoursesPage;
