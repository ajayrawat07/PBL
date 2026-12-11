import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { examService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Clock, AlertTriangle, CheckCircle, ArrowLeft, ArrowRight, Send } from 'lucide-react';

const ExamTakerPage = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    const initExam = async () => {
      setLoading(true);
      try {
        const res = await examService.startAttempt(examId);
        if (res?.data) {
          const attemptData = res.data;
          setAttempt(attemptData);
          setSecondsRemaining(attemptData.timeRemainingSeconds || 0);

          // initialize answers from server if resuming
          if (attemptData.answers) {
            setAnswers(attemptData.answers);
          }
        }
      } catch (err) {
        setNotification({ type: 'danger', message: err.message || 'Failed to start exam' });
      } finally {
        setLoading(false);
      }
    };

    initExam();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examId]);

  // Countdown timer hook
  useEffect(() => {
    if (secondsRemaining <= 0 || !attempt) return;

    timerRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [secondsRemaining, attempt]);

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = async () => {
    if (submitting || !attempt) return;
    setSubmitting(true);
    try {
      const res = await examService.submitAttempt(attempt.id, { answers });
      if (res?.success) {
        navigate(`/student/exams/result/${attempt.id}`);
      }
    } catch (err) {
      setNotification({ type: 'danger', message: err.message || 'Failed to submit exam' });
      setSubmitting(false);
    }
  };

  const handleAutoSubmit = async () => {
    if (submitting || !attempt) return;
    setSubmitting(true);
    setNotification({ type: 'warning', message: 'Time expired! Auto-submitting your examination...' });
    try {
      await examService.submitAttempt(attempt.id, { answers });
      navigate(`/student/exams/result/${attempt.id}`);
    } catch (err) {
      navigate(`/student/exams/result/${attempt.id}`);
    }
  };

  if (loading) return <LoadingSpinner text="Connecting to examination engine & loading questions..." fullScreen />;
  if (!attempt) return (
    <div className="container" style={{ padding: '60px', textAlign: 'center' }}>
      <h3>Failed to load examination</h3>
      <Link to="/student/exams" className="btn btn-outline" style={{ marginTop: '16px' }}>Back to Exams</Link>
    </div>
  );

  const questions = attempt.questions || [];
  const currentQuestion = questions[currentQIndex];

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const isTimeCritical = secondsRemaining < 300; // less than 5 minutes

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 0' }}>
      {/* Top Header & Countdown Timer Bar */}
      <div className="card" style={{
        marginBottom: '24px',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        backgroundColor: '#ffffff'
      }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '4px' }}>In Progress</span>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-900)' }}>
            {attempt.examTitle}
          </h2>
        </div>

        {/* Synchronized Timer Display */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 16px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: isTimeCritical ? 'var(--danger-light)' : 'var(--accent-light)',
          color: isTimeCritical ? 'var(--danger-600)' : 'var(--accent-600)',
          fontWeight: 800,
          fontSize: '1.15rem'
        }}>
          <Clock size={20} />
          <span>{formatTimer(secondsRemaining)}</span>
        </div>
      </div>

      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Main Examination Grid: Question + Navigator */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px', alignItems: 'start' }}>
        {/* Active Question Box */}
        <div className="card" style={{ padding: '32px' }}>
          {currentQuestion ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  Question {currentQIndex + 1} of {questions.length}
                </span>
                <span className="badge badge-neutral">
                  {currentQuestion.marks} Marks
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '24px', lineHeight: 1.5 }}>
                {currentQuestion.questionText}
              </h3>

              {/* Options Radio List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {currentQuestion.options.map((option, optIdx) => {
                  const isSelected = answers[currentQuestion.id] === optIdx;

                  return (
                    <label
                      key={optIdx}
                      onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid var(--accent-600)' : '1.5px solid var(--border-color)',
                        backgroundColor: isSelected ? 'var(--accent-light)' : '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${currentQuestion.id}`}
                        checked={isSelected}
                        onChange={() => {}}
                        style={{ accentColor: 'var(--accent-600)', width: '18px', height: '18px' }}
                      />
                      <span style={{ fontSize: '0.95rem', fontWeight: isSelected ? 600 : 400, color: 'var(--primary-900)' }}>
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Navigator Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                <button
                  type="button"
                  onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentQIndex === 0}
                  className="btn btn-outline"
                  style={{ opacity: currentQIndex === 0 ? 0.4 : 1 }}
                >
                  <ArrowLeft size={16} /> Previous
                </button>

                {currentQIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentQIndex(prev => Math.min(questions.length - 1, prev + 1))}
                    className="btn btn-primary"
                  >
                    Next Question <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn btn-primary"
                    style={{ backgroundColor: 'var(--success-600)' }}
                  >
                    <Send size={16} /> {submitting ? 'Submitting...' : 'Submit Examination'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <p>No questions found in this assessment.</p>
          )}
        </div>

        {/* Question Palette Sidebar */}
        <div className="card" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '14px' }}>
            Question Palette
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '24px' }}>
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = currentQIndex === idx;

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQIndex(idx)}
                  style={{
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    backgroundColor: isCurrent ? 'var(--primary-900)' : isAnswered ? 'var(--success-500)' : '#f1f5f9',
                    color: isCurrent || isAnswered ? '#ffffff' : 'var(--primary-700)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--success-500)', borderRadius: '2px' }} />
              Answered ({Object.keys(answers).length})
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '2px' }} />
              Unanswered ({questions.length - Object.keys(answers).length})
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px', backgroundColor: 'var(--success-600)' }}
          >
            <Send size={16} /> Finalize & Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamTakerPage;
