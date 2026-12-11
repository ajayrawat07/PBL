import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { examService, certificateService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Award, CheckCircle2, XCircle, ArrowLeft, RefreshCw, BarChart2, Download, FileText } from 'lucide-react';

const ExamResultsPage = () => {
  const { attemptId } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [certificate, setCertificate] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchResult = async () => {
      setLoading(true);
      try {
        const res = await examService.getAttempt(attemptId);
        if (res?.data) {
          setResult(res.data);
          // If passed, attempt to load e-certificate
          const totalMarks = res.data.totalMarks > 0 ? res.data.totalMarks : 1;
          const passed = Math.round((res.data.score / totalMarks) * 100) >= 50;
          if (passed) {
            try {
              const certRes = await certificateService.getByAttemptId(attemptId);
              if (certRes?.data) {
                setCertificate(certRes.data);
              }
            } catch (certErr) {
              console.log('Certificate fetch error:', certErr);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load result:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [attemptId]);

  const handleDownloadCertificate = async () => {
    if (!certificate) return;
    setDownloading(true);
    try {
      await certificateService.downloadPdf(certificate.id, `EduLearn-Certificate-${certificate.certificateNumber}.pdf`);
    } catch (err) {
      alert('Failed to download certificate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Computing assessment results..." fullScreen />;
  if (!result) return <div className="container" style={{ padding: '40px' }}>Result record not found</div>;

  const percentage = result.totalMarks > 0 ? Math.round((result.score / result.totalMarks) * 100) : 0;
  const isPassed = percentage >= 50;

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', paddingBottom: '60px' }}>
      <Link to="/student/exams" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        <ArrowLeft size={16} /> Back to All Exams
      </Link>

      {/* Score Summary Card */}
      <div className="card" style={{
        textAlign: 'center',
        padding: '40px 24px',
        marginBottom: '32px',
        backgroundColor: '#ffffff',
        border: '1.5px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: isPassed ? 'var(--success-light)' : 'var(--danger-light)',
          color: isPassed ? 'var(--success-600)' : 'var(--danger-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <Award size={36} />
        </div>

        <span className={`badge ${isPassed ? 'badge-success' : 'badge-danger'}`} style={{ marginBottom: '8px' }}>
          {isPassed ? 'Assessment Passed' : 'Needs Improvement'}
        </span>

        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-900)', marginBottom: '6px' }}>
          {result.examTitle}
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
          Submitted on {new Date(result.submittedAt || result.startedAt).toLocaleString()}
        </p>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '36px',
          padding: '20px 40px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: '#f8fafc',
          border: '1px solid var(--border-color)'
        }}>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Score</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-900)' }}>
              {result.score} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ {result.totalMarks}</span>
            </h2>
          </div>

          <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--border-color)' }} />

          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Percentage</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: isPassed ? 'var(--success-600)' : 'var(--danger-600)' }}>
              {percentage}%
            </h2>
          </div>
        </div>

        {/* E-Certificate Download Banner */}
        {isPassed && certificate && (
          <div style={{
            marginTop: '28px',
            padding: '24px',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #0056d2 0%, #1e3a8a 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: '0 8px 24px rgba(0, 86, 210, 0.25)'
          }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileText size={22} color="#fbbf24" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: '#ffffff' }}>
                  Official EduLearn E-Certificate
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#e0e7ff' }}>
                Certificate ID: <strong>{certificate.certificateNumber}</strong> • Honors Grade: <strong>{certificate.grade}</strong>
              </p>
            </div>

            <button
              onClick={handleDownloadCertificate}
              disabled={downloading}
              className="btn"
              style={{
                backgroundColor: '#ffffff',
                color: '#0056d2',
                fontWeight: 700,
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: downloading ? 'not-allowed' : 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}
            >
              <Download size={18} />
              {downloading ? 'Generating PDF...' : 'Download E-Certificate (PDF)'}
            </button>
          </div>
        )}
      </div>

      {/* Question by Question Review */}
      <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px', color: 'var(--primary-900)' }}>
        Detailed Question Breakdown
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {result.questions?.map((q, idx) => {
          const selectedIdx = q.selectedOptionIndex;
          const correctIdx = q.correctOptionIndex;
          const isCorrect = selectedIdx !== null && selectedIdx !== undefined && selectedIdx === correctIdx;

          return (
            <div key={q.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  Question {idx + 1}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={`badge ${isCorrect ? 'badge-success' : 'badge-danger'}`}>
                    {isCorrect ? `+${q.marks} Marks` : '0 Marks'}
                  </span>
                </div>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--primary-900)', marginBottom: '18px' }}>
                {q.questionText}
              </h4>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {q.options?.map((opt, optIdx) => {
                  const isStudentChoice = selectedIdx === optIdx;
                  const isAnswer = correctIdx === optIdx;

                  let borderColor = 'var(--border-color)';
                  let bgColor = '#ffffff';
                  let icon = null;

                  if (isAnswer) {
                    borderColor = 'var(--success-500)';
                    bgColor = 'var(--success-light)';
                    icon = <CheckCircle2 size={16} color="var(--success-600)" />;
                  } else if (isStudentChoice && !isCorrect) {
                    borderColor = 'var(--danger-500)';
                    bgColor = 'var(--danger-light)';
                    icon = <XCircle size={16} color="var(--danger-600)" />;
                  }

                  return (
                    <div
                      key={optIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        border: `1.5px solid ${borderColor}`,
                        backgroundColor: bgColor,
                        fontSize: '0.9rem'
                      }}
                    >
                      <span style={{ fontWeight: isStudentChoice || isAnswer ? 600 : 400 }}>
                        {opt}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isStudentChoice && (
                          <span style={{ fontSize: '0.75rem', color: isCorrect ? 'var(--success-600)' : 'var(--danger-600)', fontWeight: 600 }}>
                            Your Answer
                          </span>
                        )}
                        {icon}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExamResultsPage;
