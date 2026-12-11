import React, { useEffect, useState } from 'react';
import { certificateService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { Award, Download, Calendar, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentCertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      setLoading(true);
      try {
        const res = await certificateService.getMyCertificates();
        if (res?.data) {
          setCertificates(res.data);
        }
      } catch (err) {
        console.error('Failed to load certificates:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  const handleDownload = async (cert) => {
    setDownloadingId(cert.id);
    try {
      await certificateService.downloadPdf(cert.id, `EduLearn-Certificate-${cert.certificateNumber}.pdf`);
    } catch (err) {
      alert('Failed to download certificate PDF. Please try again.');
    } finally {
      setDownloadingId(null);
    }
  };

  if (loading) return <LoadingSpinner text="Loading earned certificates..." />;

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>My E-Certificates</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Official, verifiable PDF certificates earned upon passing course assessments.
        </p>
      </div>

      {certificates.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="card card-hoverable"
              style={{
                display: 'flex',
                flexDirection: 'column',
                border: '1.5px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Top Accent Ribbon */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '5px',
                background: 'linear-gradient(90deg, #0056d2, #38bdf8)'
              }} />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', marginTop: '4px' }}>
                <span className="badge badge-primary">{cert.courseTitle}</span>
                <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={13} /> Verified
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#e5f0ff',
                  color: '#0056d2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Award size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-900)', margin: 0 }}>
                    {cert.examTitle}
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                    ID: {cert.certificateNumber}
                  </p>
                </div>
              </div>

              <div style={{
                padding: '12px 16px',
                backgroundColor: '#f8fafc',
                borderRadius: 'var(--radius-md)',
                marginBottom: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                fontSize: '0.85rem'
              }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block' }}>SCORE</span>
                  <strong>{cert.score} / {cert.totalMarks} ({cert.percentage}%)</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block' }}>HONORS GRADE</span>
                  <strong style={{ color: '#0056d2' }}>{cert.grade}</strong>
                </div>
                <div style={{ gridColumn: 'span 2', paddingTop: '4px', borderTop: '1px solid #e2e8f0', color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} /> Completed on {new Date(cert.issuedAt).toLocaleDateString()}
                </div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleDownload(cert)}
                  disabled={downloadingId === cert.id}
                  className="btn btn-primary"
                  style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <Download size={16} />
                  {downloadingId === cert.id ? 'Downloading...' : 'Download PDF Certificate'}
                </button>

                <Link
                  to={`/student/exams/results/${cert.attemptId}`}
                  className="btn btn-outline"
                  style={{ padding: '8px 12px' }}
                  title="View Exam Review"
                >
                  <FileText size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Award}
          title="No Certificates Earned Yet"
          description="Take and pass course examinations (>= 50%) to earn your verified EduLearn e-certificates."
          actionText="View Examinations"
          actionLink="/student/exams"
        />
      )}
    </div>
  );
};

export default StudentCertificatesPage;
