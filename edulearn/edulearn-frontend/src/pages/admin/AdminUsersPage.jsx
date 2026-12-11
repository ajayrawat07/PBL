import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Users, CheckCircle, XCircle, Shield, UserCheck, UserX } from 'lucide-react';

const AdminUsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers();
      if (res?.data) {
        setUsers(res.data);
      }
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleStatus = async (user) => {
    const newStatus = !user.active;
    try {
      await adminService.updateStatus(user.id, newStatus);
      setNotification({
        type: 'success',
        message: `Account for ${user.name} has been ${newStatus ? 'activated' : 'deactivated'}.`,
      });
      loadUsers();
    } catch (err) {
      setNotification({
        type: 'danger',
        message: err.message || 'Failed to update user status.',
      });
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    try {
      await adminService.updateRole(userId, newRole);
      setNotification({
        type: 'success',
        message: `Role updated to ${newRole} successfully.`,
      });
      loadUsers();
    } catch (err) {
      setNotification({
        type: 'danger',
        message: err.message || 'Failed to update role.',
      });
    }
  };

  if (loading) return <LoadingSpinner text="Loading user directory..." />;

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>User Management & Security</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Control account statuses, manage administrative permissions, and assign faculty privileges.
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
                <th>User Details</th>
                <th>Current Role</th>
                <th>Account Status</th>
                <th>Joined Date</th>
                <th>Assign Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = u.id === currentUser?.id;

                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--accent-light)',
                          color: 'var(--accent-600)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '0.85rem'
                        }}>
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, color: 'var(--primary-900)' }}>
                            {u.name} {isSelf && <span style={{ fontSize: '0.75rem', color: 'var(--accent-600)' }}>(You)</span>}
                          </p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`badge ${u.role === 'ADMIN' ? 'badge-primary' : u.role === 'FACULTY' ? 'badge-warning' : 'badge-neutral'}`}>
                        {u.role}
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${u.active ? 'badge-success' : 'badge-danger'}`}>
                        {u.active ? 'Active' : 'Deactivated'}
                      </span>
                    </td>

                    <td style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                    </td>

                    <td>
                      <select
                        disabled={isSelf}
                        value={u.role}
                        onChange={(e) => handleChangeRole(u.id, e.target.value)}
                        style={{
                          padding: '6px 10px',
                          fontSize: '0.8rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-color)',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <option value="STUDENT">STUDENT</option>
                        <option value="FACULTY">FACULTY</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>

                    <td>
                      {!isSelf && (
                        <button
                          onClick={() => handleToggleStatus(u)}
                          className={`btn btn-sm ${u.active ? 'btn-outline' : 'btn-primary'}`}
                          style={{
                            color: u.active ? 'var(--danger-600)' : '#ffffff',
                            borderColor: u.active ? 'var(--danger-500)' : 'transparent',
                            backgroundColor: u.active ? 'transparent' : 'var(--success-600)',
                          }}
                        >
                          {u.active ? <UserX size={14} /> : <UserCheck size={14} />}
                          {u.active ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersPage;
