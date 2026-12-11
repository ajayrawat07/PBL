import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Shield, Calendar, CheckCircle2 } from 'lucide-react';

const StudentProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Account Profile</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Your verified credentials and platform role permissions.
        </p>
      </div>

      <div className="card" style={{ padding: '36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
          <div style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-light)',
            color: 'var(--accent-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.6rem',
            fontWeight: 800
          }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-900)' }}>
              {user?.name}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <span className="badge badge-primary">{user?.role}</span>
              <span className="badge badge-success">Active Account</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={14} /> Registered Email
            </p>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary-900)', marginTop: '4px' }}>
              {user?.email}
            </p>
          </div>

          <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Shield size={14} /> Security Status
            </p>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--success-600)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle2 size={16} /> JWT Authenticated
            </p>
          </div>
        </div>

        <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>
            User ID: <code>{user?.id}</code>
          </p>
          <p style={{ marginTop: '4px' }}>
            Account secured via stateless BCrypt hash authorization.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentProfilePage;
