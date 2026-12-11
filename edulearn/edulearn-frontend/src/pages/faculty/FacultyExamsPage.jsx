import React, { useEffect, useState } from 'react';
import { courseService, examService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';
import EmptyState from '../../components/EmptyState';
import { Award, PlusCircle, Trash2, Clock, CheckCircle2 } from 'lucide-react';

const FacultyExamsPage = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    durationMinutes: 30,
    totalMarks: 100,
    published: true,
    questions: [
      {
        questionText: '',
        options: ['', '', '', ''],
        correctOptionIndex: 0,
        marks: 25,
      },
    ],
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

  const fetchExams = async (cId) => {
    if (!cId) return;
    try {
      const res = await examService.getByCourse(cId);
      if (res?.data) {
        setExams(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch exams:', err);
    }
  };

  useEffect(() => {
    if (selectedCourseId) {
      fetchExams(selectedCourseId);
    }
  }, [selectedCourseId]);

  const handleAddQuestion = () => {
    setForm((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          questionText: '',
          options: ['', '', '', ''],
          correctOptionIndex: 0,
          marks: 25,
        },
      ],
    }));
  };

  const handleRemoveQuestion = (idx) => {
    if (form.questions.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== idx),
    }));
  };

  const handleQuestionChange = (idx, field, value) => {
    setForm((prev) => {
      const updated = [...prev.questions];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, questions: updated };
    });
  };

  const handleOptionChange = (qIdx, optIdx, value) => {
    setForm((prev) => {
      const updated = [...prev.questions];
      const opts = [...updated[qIdx].options];
      opts[optIdx] = value;
      updated[qIdx].options = opts;
      return { ...prev, questions: updated };
    });
  };

  const handleCreateExam = async (e) => {
    e.preventDefault();
    if (!selectedCourseId) return;

    // Validate
    for (let i = 0; i < form.questions.length; i++) {
      const q = form.questions[i];
      if (!q.questionText.trim()) {
        setNotification({ type: 'danger', message: `Please enter text for question ${i + 1}.` });
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          setNotification({ type: 'danger', message: `Please fill option ${j + 1} for question ${i + 1}.` });
          return;
        }
      }
    }

    setSaving(true);
    try {
      await examService.create(selectedCourseId, form);
      setNotification({ type: 'success', message: 'Examination created and questions saved successfully!' });
      setModalOpen(false);
      fetchExams(selectedCourseId);
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to create exam' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading examinations..." />;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Exams & Quizzes Authoring</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Design multiple-choice assessments, configure durations, and manage question answer keys.
          </p>
        </div>

        {courses.length > 0 && (
          <button onClick={() => setModalOpen(true)} className="btn btn-primary">
            <PlusCircle size={18} /> New Examination
          </button>
        )}
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Course Dropdown */}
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
          icon={Award}
          title="No Courses Created"
          description="Create a course before scheduling examinations."
        />
      )}

      {/* Exams List */}
      {exams.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {exams.map((exam) => (
            <div key={exam.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className="badge badge-primary">{exam.courseTitle}</span>
                <span className={`badge ${exam.published ? 'badge-success' : 'badge-warning'}`}>
                  {exam.published ? 'Published' : 'Draft'}
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '8px' }}>
                {exam.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px', flex: 1 }}>
                {exam.description}
              </p>

              <div style={{ padding: '12px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', fontSize: '0.825rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                <span><Clock size={14} style={{ verticalAlign: 'middle' }} /> {exam.durationMinutes} mins</span>
                <span>{exam.questionCount} Questions</span>
                <span>{exam.totalMarks} Marks</span>
              </div>
            </div>
          ))}
        </div>
      ) : selectedCourseId ? (
        <EmptyState
          icon={Award}
          title="No exams in this course"
          description="Click above to author your first timed MCQ examination."
        />
      ) : null}

      {/* Create Exam Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Author Examination & Questions"
        maxWidth="760px"
      >
        <form onSubmit={handleCreateExam}>
          <div className="form-group">
            <label className="form-label">Exam Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Midterm Assessment: Algorithms & Data Structures"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Duration (Minutes)</label>
              <input
                type="number"
                min="1"
                required
                value={form.durationMinutes}
                onChange={(e) => setForm({ ...form, durationMinutes: parseInt(e.target.value) || 30 })}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Total Marks</label>
              <input
                type="number"
                min="1"
                required
                value={form.totalMarks}
                onChange={(e) => setForm({ ...form, totalMarks: parseInt(e.target.value) || 100 })}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Exam Instructions</label>
            <textarea
              rows={2}
              placeholder="Exam guidelines, rules, and topics covered..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-control"
            />
          </div>

          {/* Dynamic Question Builder Section */}
          <div style={{ marginTop: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                Questions ({form.questions.length})
              </h4>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="btn btn-outline btn-sm"
              >
                <PlusCircle size={15} /> Add Another Question
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '380px', overflowY: 'auto', paddingRight: '6px' }}>
              {form.questions.map((q, qIdx) => (
                <div key={qIdx} style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary-800)' }}>
                      Question #{qIdx + 1}
                    </span>
                    {form.questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(qIdx)}
                        style={{ background: 'none', border: 'none', color: 'var(--danger-500)', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Enter question statement..."
                    value={q.questionText}
                    onChange={(e) => handleQuestionChange(qIdx, 'questionText', e.target.value)}
                    className="form-control"
                    style={{ marginBottom: '12px' }}
                  />

                  {/* Options */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Options & Correct Answer Key (Select radio button for the correct answer):
                    </span>
                    {q.options.map((opt, optIdx) => (
                      <div key={optIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                          type="radio"
                          name={`correct-${qIdx}`}
                          checked={q.correctOptionIndex === optIdx}
                          onChange={() => handleQuestionChange(qIdx, 'correctOptionIndex', optIdx)}
                          style={{ accentColor: 'var(--success-600)', width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <input
                          type="text"
                          required
                          placeholder={`Option ${optIdx + 1}`}
                          value={opt}
                          onChange={(e) => handleOptionChange(qIdx, optIdx, e.target.value)}
                          className="form-control"
                          style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ flex: 1 }}>
              <Award size={16} /> {saving ? 'Saving...' : 'Save & Publish Exam'}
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

export default FacultyExamsPage;
