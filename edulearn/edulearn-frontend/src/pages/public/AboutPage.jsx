import React from 'react';
import { Shield, Database, Server, Smartphone, CheckCircle, Code, Layers } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <span className="badge badge-primary" style={{ marginBottom: '12px' }}>MCA Academic Project</span>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '14px', color: 'var(--primary-900)' }}>
          About EduLearn LMS
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto' }}>
          An enterprise-grade, full-stack Learning Management System engineered to demonstrate robust architectural principles, secure authentication, and real-time assessment engines.
        </p>
      </div>

      {/* Tech Stack Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginBottom: '60px'
      }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div style={{ background: 'var(--accent-light)', padding: '10px', borderRadius: '10px', color: 'var(--accent-600)' }}>
              <Smartphone size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Modern React Frontend</h3>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <li>• Built on React 19 & Vite tooling</li>
            <li>• Client-side routing via React Router v7</li>
            <li>• Centralized Axios interceptor with automatic token renewal</li>
            <li>• Context API for authentication and session state</li>
            <li>• Mobile-responsive vanilla CSS design system</li>
          </ul>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div style={{ background: 'var(--indigo-light)', padding: '10px', borderRadius: '10px', color: 'var(--indigo-600)' }}>
              <Server size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>Java Spring Boot 3 API</h3>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <li>• Java 17/21 LTS runtime with Spring Boot 3.3</li>
            <li>• Spring Security 6 with stateless JWT Bearer filters</li>
            <li>• One-way BCrypt cryptographic password hashing</li>
            <li>• Strict DTO validation with Hibernate Validator</li>
            <li>• Global REST exception advice and unified responses</li>
          </ul>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div style={{ background: 'var(--success-light)', padding: '10px', borderRadius: '10px', color: 'var(--success-600)' }}>
              <Database size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem' }}>MongoDB Database</h3>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <li>• Spring Data MongoDB repository layer</li>
            <li>• Unique compound indexes preventing double enrollments</li>
            <li>• Embedded document structures for high-performance exams</li>
            <li>• Auditing support with `@CreatedDate` & `@LastModifiedDate`</li>
            <li>• Dynamic progress tracking collection</li>
          </ul>
        </div>
      </div>

      {/* Key Architectural Highlights */}
      <div className="card" style={{ padding: '36px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '20px' }}>
          Key System Capabilities
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>
              <CheckCircle size={18} color="var(--accent-600)" /> Role-Based Access Control
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Three distinct actors (Student, Faculty, Admin) governed by `@PreAuthorize` method security and React protected routes.
            </p>
          </div>
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>
              <CheckCircle size={18} color="var(--accent-600)" /> Timed Examination Engine
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Server-authoritative timers with automatic submission on expiration, secure answer concealment, and instant grading.
            </p>
          </div>
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>
              <CheckCircle size={18} color="var(--accent-600)" /> Complete Assignment Lifecycle
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Due-date enforcement, text/file URL submissions, faculty grading interfaces, and instant feedback delivery.
            </p>
          </div>
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>
              <CheckCircle size={18} color="var(--accent-600)" /> Dynamic Progress Calculation
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Calculates real percentage completion from verified database lesson completions rather than static mocks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
