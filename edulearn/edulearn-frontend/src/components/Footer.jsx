import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, Shield, Code, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid var(--border-color)',
      padding: '48px 0 24px 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
          marginBottom: '40px'
        }}>
          {/* Brand info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <BookOpen size={18} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-900)' }}>
                Edu<span style={{ color: 'var(--accent-600)' }}>Learn</span>
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              A full-stack, enterprise-grade Learning Management System engineered with React, Spring Boot 3, and MongoDB.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', color: 'var(--primary-900)' }}>Platform</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><Link to="/courses" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Course Catalog</Link></li>
              <li><Link to="/about" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Architecture & Stack</Link></li>
              <li><Link to="/contact" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Contact & Support</Link></li>
            </ul>
          </div>

          {/* Academic Project Info */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', color: 'var(--primary-900)' }}>Academic Project</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Code size={14} color="var(--accent-600)" /> MCA Capstone Project
              </li>
              <li style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Shield size={14} color="var(--success-600)" /> Role-Based Security
              </li>
              <li style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={14} color="var(--indigo-600)" /> Timed Examination Engine
              </li>
            </ul>
          </div>

          {/* Technology Highlights */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', color: 'var(--primary-900)' }}>Technologies</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <span className="badge badge-neutral">React 19</span>
              <span className="badge badge-neutral">Spring Boot 3</span>
              <span className="badge badge-neutral">MongoDB</span>
              <span className="badge badge-neutral">JWT & BCrypt</span>
              <span className="badge badge-neutral">REST API</span>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} EduLearn LMS. Built for MCA Academic Project Demonstration.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Developed with <Heart size={14} color="var(--danger-500)" fill="var(--danger-500)" /> using Java & React
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
