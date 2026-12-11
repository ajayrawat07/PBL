import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService } from '../../services/api';
import CourseCard from '../../components/CourseCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { BookOpen, PlusCircle } from 'lucide-react';

const StudentCoursesPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyCourses = async () => {
      setLoading(true);
      try {
        const res = await enrollmentService.getMy();
        if (res?.data) {
          setEnrollments(res.data);
        }
      } catch (err) {
        console.error('Failed to load enrolled courses:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, []);

  if (loading) return <LoadingSpinner text="Loading your enrolled courses..." />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>My Enrolled Courses</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Continue your active courses and track your completion status.
          </p>
        </div>
        <Link to="/courses" className="btn btn-primary btn-sm">
          <PlusCircle size={16} /> Enroll in New Course
        </Link>
      </div>

      {enrollments.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {enrollments.map((enr) => (
            <CourseCard
              key={enr.id}
              course={{ ...enr.course, enrolled: true }}
              progress={enr.progressPercentage}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No Active Enrollments"
          description="Browse our course catalog to discover and enroll in new curricula."
          actionLabel="View Courses"
          onAction={() => window.location.href = '/courses'}
        />
      )}
    </div>
  );
};

export default StudentCoursesPage;
